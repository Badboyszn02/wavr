import type { Context, Next } from "hono";
import { verifyJwt } from "./jwt";
import type { Bindings, Variables } from "../types";

export async function requireAuth(
  c: Context<{ Bindings: Bindings; Variables: Variables }>,
  next: Next,
) {
  const header = c.req.header("Authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return c.json({ error: "missing_token" }, 401);

  const payload = await verifyJwt(token, c.env.JWT_SECRET);
  if (!payload) return c.json({ error: "invalid_token" }, 401);

  c.set("walletAddress", payload.sub);
  await next();
}
