import { betterAuth } from "better-auth";
import { hashPassword, verifyPassword } from "better-auth/crypto";
import { APIError } from "@better-auth/core/error";
import { jwt } from "better-auth/plugins";
import { after } from "next/server";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sendPasswordResetEmail } from "./email";

const MIN_PASSWORD_LENGTH = 6;
const MAX_PASSWORD_LENGTH = 128;

/**
 * Brief password rule: at least 6 characters, one uppercase, one lowercase.
 * Better Auth only exposes min/max length natively, so strength is enforced
 * through the hash hook, which runs before any credential is written.
 */
function assertPasswordStrength(password: string) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new APIError("BAD_REQUEST", {
      message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
    });
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    throw new APIError("BAD_REQUEST", {
      message: `Password must be at most ${MAX_PASSWORD_LENGTH} characters long.`,
    });
  }
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    throw new APIError("BAD_REQUEST", {
      message:
        "Password must contain at least one uppercase letter (A-Z) and one lowercase letter (a-z).",
    });
  }
}

const passwordHash = async (password: string) => {
  assertPasswordStrength(password);
  return hashPassword(password);
};

const configuredDbUrl = process.env.BETTER_AUTH_DB_URL;
// Step 1 skeleton runs before the Atlas URI is wired into this project:
// auth then stays disabled (routes answer, sign-in unavailable) instead of
// crashing the placeholder page. Set BETTER_AUTH_DB_URL (same Atlas cluster
// as the API server) to activate — required from the auth slice (Step 2).
const hasDatabase = Boolean(
  configuredDbUrl &&
    /^mongodb(\+srv)?:\/\//.test(configuredDbUrl) &&
    !configuredDbUrl.includes("[SENSITIVE]") &&
    !configuredDbUrl.includes("USER:PASSWORD"),
);
if (!hasDatabase) {
  console.warn(
    "[auth] BETTER_AUTH_DB_URL is missing or invalid — auth disabled until it is set. " +
      "The API server still verifies JWTs via JWKS once accounts exist.",
  );
}
const dbUrl: string = configuredDbUrl ?? "";

// Canonical client origin. The API server verifies JWTs with
// issuer = audience = its CLIENT_URL, so in production the server's
// CLIENT_URL must be exactly this value (no trailing slash).
const baseURL = (process.env.BETTER_AUTH_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

function topologyIsClosed(client: MongoClient | undefined): boolean {
  if (!client) return false;
  // Driver internals are not part of the public typings; check every
  // supported shape so a dead pool is rebuilt instead of reused forever.
  const topology = (
    client as unknown as {
      topology?: {
        isDestroyed?: () => boolean;
        isClosed?: () => boolean;
        s?: { state?: string };
      };
    }
  ).topology;
  if (!topology) return false;
  if (typeof topology.isDestroyed === "function") return topology.isDestroyed();
  if (typeof topology.isClosed === "function") return topology.isClosed();
  return topology.s?.state === "closed";
}

function createClient(): MongoClient {
  return new MongoClient(dbUrl, {
    maxPoolSize: 10,
    minPoolSize: 1,
    maxIdleTimeMS: 30_000,
    serverSelectionTimeoutMS: 10_000,
    connectTimeoutMS: 10_000,
    retryReads: true,
    retryWrites: true,
  });
}

function buildAuth() {
  let client = hasDatabase ? globalThis._greenbasketAuthClient : undefined;
  if (hasDatabase && (!client || topologyIsClosed(client))) {
    client = createClient();
    globalThis._greenbasketAuthClient = client;
  }
  const db = client?.db(process.env.DB_NAME || "greenbasketDB");

  return betterAuth({
    emailAndPassword: {
      enabled: true,
      minPasswordLength: MIN_PASSWORD_LENGTH,
      password: {
        hash: passwordHash,
        verify: verifyPassword,
      },
      // Delivered through Resend when RESEND_API_KEY is set; otherwise the
      // link is logged so the flow stays testable. after() keeps the send
      // alive past the response on serverless without delaying the reply
      // (same response time whether or not the account exists).
      sendResetPassword: async ({ user, url }) => {
        const send = () => sendPasswordResetEmail({ to: user.email, url, name: user.name });
        try {
          after(send);
        } catch {
          await send();
        }
      },
    },
    user: {
      additionalFields: {
        // Brief: registration lets users pick Store Manager or Normal User.
        // Google sign-ups always land on the customer default (hook below).
        // NOTE: the API server re-reads role/store from the DB row on every
        // request — this claim is UX routing only, never authority.
        role: {
          type: "string",
          required: true,
          defaultValue: "customer",
          input: true,
        },
        phone: {
          type: "string",
          required: false,
          input: true,
        },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const role = String((user as { role?: unknown }).role ?? "customer");
            const safeRole = role === "manager" ? "manager" : "customer";
            return { data: { ...user, role: safeRole } };
          },
        },
      },
    },
    session: {
      cookieCache: {
        enabled: true,
        strategy: "jwt",
        maxAge: 5 * 24 * 60 * 60,
      },
    },
    plugins: [
      jwt({
        sessionCookieCache: true,
        // Routes only need a JWT when calling the API explicitly, not on
        // every /get-session response.
        disableSettingJwtHeader: true,
        jwt: {
          issuer: baseURL,
          audience: baseURL,
          definePayload: ({ user }) => ({
            sub: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          }),
        },
      }),
    ],
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL,
    socialProviders: {
      ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
        ? {
            google: {
              clientId: process.env.GOOGLE_CLIENT_ID,
              clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            },
          }
        : {}),
    },
    database: db && client ? mongodbAdapter(db, { client }) : undefined,
  });
}

type AuthInstance = ReturnType<typeof buildAuth>;

declare global {
  // Shared across warm serverless invocations; rebuilt whenever the cached
  // Mongo topology has closed (idle Atlas connection, cold-start race).
  var _greenbasketAuthClient: MongoClient | undefined;
  var _greenbasketAuth: AuthInstance | undefined;
}

export function getAuth(): AuthInstance {
  if (
    !globalThis._greenbasketAuth ||
    (hasDatabase &&
      (!globalThis._greenbasketAuthClient ||
        topologyIsClosed(globalThis._greenbasketAuthClient)))
  ) {
    globalThis._greenbasketAuth = buildAuth();
  }
  return globalThis._greenbasketAuth;
}

export type Auth = AuthInstance;
