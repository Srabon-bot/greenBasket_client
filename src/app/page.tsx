import Link from "next/link";
import { fetchApiHealth, serverApiUrl } from "@/lib/server-api";

export const dynamic = "force-dynamic";

/**
 * Step 1 skeleton placeholder — not the final home page.
 * Proves fragile-first: deployed client -> production API health over a
 * real origin, with a friendly error state instead of a crash when the
 * API is unreachable. The full hero/shop home lands in later slices.
 */
export default async function HomePage() {
  const health = await fetchApiHealth();

  return (
    <main className="page wrap">
      <section className="hero">
        <div className="signboard">
          <p className="sign-kicker">From Dhaka neighbourhood stores, delivered today</p>
          <h1>
            Fresh groceries, <span className="hl">straight from the bazar.</span>
          </h1>
          <p className="lead">
            Skeleton build — the full shop arrives in the next slices. This page
            already proves the deployed client can reach the production API.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn btn-solid" href="/shop">
              Shop now
            </Link>
            <Link className="btn btn-line" href="/dashboard">
              Dashboard preview
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <b>3 stores</b>
              <span>Dhanmondi · Uttara · Mirpur</span>
            </div>
            <div>
              <b>API-first</b>
              <span>catalogue, cart &amp; orders</span>
            </div>
            <div>
              <b>Cash on delivery</b>
              <span>or pay online</span>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="corner-motif cl" src="/pattern/kalka-corner.svg" alt="" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="corner-motif cr" src="/pattern/kalka-corner.svg" alt="" aria-hidden />
        </div>
      </section>

      <section className="stack" aria-label="System status">
        <div className={`panel ${health.ok ? "health-ok" : "health-bad"}`} role="status">
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>
            <span className="health-dot dot" aria-hidden />{" "}
            {health.ok ? "API connected" : "API unreachable"}
          </h2>
          {health.ok ? (
            <p className="muted" style={{ margin: 0 }}>
              <code>{serverApiUrl()}</code> · status <b>{health.status}</b> · database{" "}
              <b>{health.db}</b>
              {typeof health.uptime === "number" ? ` · uptime ${health.uptime}s` : ""} — CORS,
              origin parity and serverless cold start verified from the deployed client.
            </p>
          ) : (
            <p className="muted" style={{ margin: 0 }}>
              Could not reach <code>{serverApiUrl()}</code> ({health.error}). Check the
              server deployment and <code>SERVER_URL</code> — the page stays usable either way.
            </p>
          )}
        </div>

        <div>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>Coming next</h2>
          <div className="grid-3" aria-hidden="true">
            <div className="skel" style={{ height: 150 }} />
            <div className="skel" style={{ height: 150 }} />
            <div className="skel" style={{ height: 150 }} />
          </div>
          <p className="muted" style={{ marginTop: 10 }}>
            Skeleton loaders above preview the Step 3 catalogue grid.
          </p>
        </div>
      </section>
    </main>
  );
}
