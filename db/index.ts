import { env } from "cloudflare:workers";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export function getDb() {
  const url = (env as { DATABASE_URL?: string }).DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .dev.vars locally, or run `npx wrangler secret put DATABASE_URL` for the deployed Worker."
    );
  }

  return drizzle(neon(url), { schema });
}
