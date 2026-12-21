import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth";

const handler = () => toNextJsHandler(getAuth().handler);

export const GET = async (request: Request) => handler().GET(request);
export const POST = async (request: Request) => handler().POST(request);
