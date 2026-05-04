import { Hono } from "hono";
import type { Bindings, Variables, SongRow, PayoutRow, UserRow } from "../types";
import { requireAuth } from "../lib/auth";
import { newId } from "../lib/id";

const artists = new Hono<{ Bindings: Bindings; Variables: Variables }>();

artists.get("/:address", async (c) => {
  const addr = c.req.param("address").toLowerCase();

  const user = await c.env.DB.prepare(
    "SELECT * FROM users WHERE wallet_address = ?",
  )
    .bind(addr)
    .first<UserRow>();
  if (!user) return c.json({ error: "not_found" }, 404);

  const totals = await c.env.DB.prepare(
    `SELECT
        COALESCE(SUM(s.amount_susd), 0) AS earned,
        COUNT(s.id) AS streams
       FROM streams s
       JOIN songs g ON g.id = s.song_id
      WHERE g.artist_address = ?`,
  )
    .bind(addr)
    .first<{ earned: number; streams: number }>();

  const { results: songs } = await c.env.DB.prepare(
    "SELECT * FROM songs WHERE artist_address = ? ORDER BY created_at DESC",
  )
    .bind(addr)
    .all<SongRow>();

  return c.json({
    wallet_address: user.wallet_address,
    display_name: user.display_name,
    total_streams: totals?.streams ?? 0,
    total_earned_susd: totals?.earned ?? 0,
    songs,
  });
});

artists.get("/:address/earnings", async (c) => {
  const addr = c.req.param("address").toLowerCase();

  const { results: bySong } = await c.env.DB.prepare(
    `SELECT g.id AS song_id, g.title,
            COALESCE(SUM(s.amount_susd), 0) AS earned,
            COUNT(s.id) AS streams
       FROM songs g
       LEFT JOIN streams s ON s.song_id = g.id
      WHERE g.artist_address = ?
      GROUP BY g.id
      ORDER BY earned DESC`,
  )
    .bind(addr)
    .all<{ song_id: string; title: string; earned: number; streams: number }>();

  const { results: byDate } = await c.env.DB.prepare(
    `SELECT date(s.created_at, 'unixepoch') AS day,
            COALESCE(SUM(s.amount_susd), 0) AS earned,
            COUNT(s.id) AS streams
       FROM streams s
       JOIN songs g ON g.id = s.song_id
      WHERE g.artist_address = ?
      GROUP BY day
      ORDER BY day DESC
      LIMIT 60`,
  )
    .bind(addr)
    .all<{ day: string; earned: number; streams: number }>();

  const totals = await c.env.DB.prepare(
    `SELECT COALESCE(SUM(s.amount_susd), 0) AS earned
       FROM streams s
       JOIN songs g ON g.id = s.song_id
      WHERE g.artist_address = ?`,
  )
    .bind(addr)
    .first<{ earned: number }>();

  const paidOut = await c.env.DB.prepare(
    `SELECT COALESCE(SUM(amount_susd), 0) AS amount
       FROM payouts
      WHERE artist_address = ? AND status IN ('confirmed','pending')`,
  )
    .bind(addr)
    .first<{ amount: number }>();

  const earned = totals?.earned ?? 0;
  const withdrawable = Math.max(0, earned - (paidOut?.amount ?? 0));

  return c.json({
    by_song: bySong,
    by_date: byDate,
    total_earned_susd: earned,
    withdrawable_susd: withdrawable,
  });
});

artists.post("/:address/withdraw", requireAuth, async (c) => {
  const wallet = c.get("walletAddress")!;
  const addr = c.req.param("address").toLowerCase();
  if (wallet !== addr) return c.json({ error: "forbidden" }, 403);

  const totals = await c.env.DB.prepare(
    `SELECT COALESCE(SUM(s.amount_susd), 0) AS earned
       FROM streams s
       JOIN songs g ON g.id = s.song_id
      WHERE g.artist_address = ?`,
  )
    .bind(addr)
    .first<{ earned: number }>();

  const paidOut = await c.env.DB.prepare(
    `SELECT COALESCE(SUM(amount_susd), 0) AS amount
       FROM payouts
      WHERE artist_address = ? AND status IN ('confirmed','pending')`,
  )
    .bind(addr)
    .first<{ amount: number }>();

  const withdrawable = (totals?.earned ?? 0) - (paidOut?.amount ?? 0);
  if (withdrawable <= 0) {
    return c.json({ error: "nothing_to_withdraw" }, 400);
  }

  const id = newId("pay");
  await c.env.DB.prepare(
    `INSERT INTO payouts (id, artist_address, amount_susd, status)
       VALUES (?, ?, ?, 'pending')`,
  )
    .bind(id, addr, withdrawable)
    .run();

  const row = await c.env.DB.prepare("SELECT * FROM payouts WHERE id = ?")
    .bind(id)
    .first<PayoutRow>();

  return c.json(row, 202);
});

export default artists;
