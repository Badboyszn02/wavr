import { Hono } from "hono";
import type { Bindings, Variables } from "../types";
import { signJwt } from "../lib/jwt";
import { verifyWalletSignature } from "../lib/verify";

const auth = new Hono<{ Bindings: Bindings; Variables: Variables }>();

auth.post("/verify", async (c) => {
  const body = (await c.req.json().catch(() => null)) as
    | { wallet_address?: string; message?: string; signature?: string }
    | null;

  if (!body?.wallet_address || !body?.message || !body?.signature) {
    return c.json({ error: "missing_fields" }, 400);
  }

  const ok = verifyWalletSignature(
    body.wallet_address,
    body.message,
    body.signature,
  );
  if (!ok) return c.json({ error: "invalid_signature" }, 401);

  const wallet = body.wallet_address.toLowerCase();

  await c.env.DB.prepare(
    "INSERT OR IGNORE INTO users (wallet_address) VALUES (?)",
  )
    .bind(wallet)
    .run();

  const token = await signJwt({ sub: wallet }, c.env.JWT_SECRET);
  return c.json({ token, wallet_address: wallet });
});

export default auth;
