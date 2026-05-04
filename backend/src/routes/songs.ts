import { Hono } from "hono";
import type { Bindings, Variables, SongRow, PriceModel } from "../types";
import { requireAuth } from "../lib/auth";
import { newId } from "../lib/id";

const songs = new Hono<{ Bindings: Bindings; Variables: Variables }>();

songs.get("/", async (c) => {
  const page = Math.max(1, Number(c.req.query("page") ?? "1"));
  const limit = Math.min(100, Math.max(1, Number(c.req.query("limit") ?? "20")));
  const offset = (page - 1) * limit;

  const { results } = await c.env.DB.prepare(
    `SELECT * FROM songs WHERE status = 'live'
       ORDER BY stream_count DESC, created_at DESC
       LIMIT ? OFFSET ?`,
  )
    .bind(limit, offset)
    .all<SongRow>();

  const total = await c.env.DB.prepare(
    "SELECT COUNT(*) AS n FROM songs WHERE status = 'live'",
  ).first<{ n: number }>();

  return c.json({
    page,
    limit,
    total: total?.n ?? 0,
    songs: results.map(serializeSong),
  });
});

songs.get("/:id", async (c) => {
  const id = c.req.param("id");
  const song = await c.env.DB.prepare("SELECT * FROM songs WHERE id = ?")
    .bind(id)
    .first<SongRow>();
  if (!song) return c.json({ error: "not_found" }, 404);

  const totals = await c.env.DB.prepare(
    `SELECT COALESCE(SUM(amount_susd), 0) AS earned, COUNT(*) AS streams
       FROM streams WHERE song_id = ?`,
  )
    .bind(id)
    .first<{ earned: number; streams: number }>();

  return c.json({
    ...serializeSong(song),
    total_earned_susd: totals?.earned ?? 0,
    total_streams: totals?.streams ?? 0,
  });
});

songs.post("/", requireAuth, async (c) => {
  const wallet = c.get("walletAddress")!;
  const body = (await c.req.json().catch(() => null)) as {
    title?: string;
    artist_name?: string;
    genre?: string;
    price_model?: PriceModel;
    price_amount?: number;
    shelby_url?: string;
    cover_art_url?: string;
    description?: string;
    duration_sec?: number;
  } | null;

  if (!body?.title || !body.artist_name || !body.genre || !body.price_model || !body.shelby_url) {
    return c.json({ error: "missing_fields" }, 400);
  }
  if (!["per_stream", "pay_once", "free"].includes(body.price_model)) {
    return c.json({ error: "invalid_price_model" }, 400);
  }

  const id = newId("song");
  await c.env.DB.prepare(
    `INSERT INTO songs
      (id, title, artist_address, artist_name, genre, price_model,
       price_amount, shelby_url, cover_art_url, description, duration_sec)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      id,
      body.title,
      wallet,
      body.artist_name,
      body.genre,
      body.price_model,
      body.price_amount ?? 0,
      body.shelby_url,
      body.cover_art_url ?? null,
      body.description ?? null,
      body.duration_sec ?? 0,
    )
    .run();

  const song = await c.env.DB.prepare("SELECT * FROM songs WHERE id = ?")
    .bind(id)
    .first<SongRow>();

  return c.json(serializeSong(song!), 201);
});

songs.post("/:id/stream", async (c) => {
  const id = c.req.param("id");
  const body = (await c.req.json().catch(() => ({}))) as {
    listener_address?: string;
    shelby_payment_ref?: string;
  };

  const song = await c.env.DB.prepare("SELECT * FROM songs WHERE id = ?")
    .bind(id)
    .first<SongRow>();
  if (!song) return c.json({ error: "not_found" }, 404);

  const amount =
    song.price_model === "per_stream" ? song.price_amount : 0;
  const streamId = newId("strm");
  const listener = (body.listener_address ?? "anonymous").toLowerCase();

  await c.env.DB.batch([
    c.env.DB.prepare(
      `INSERT INTO streams (id, song_id, listener_address, amount_susd, shelby_payment_ref)
         VALUES (?, ?, ?, ?, ?)`,
    ).bind(streamId, id, listener, amount, body.shelby_payment_ref ?? null),
    c.env.DB.prepare(
      "UPDATE songs SET stream_count = stream_count + 1 WHERE id = ?",
    ).bind(id),
  ]);

  const updated = await c.env.DB.prepare(
    "SELECT stream_count FROM songs WHERE id = ?",
  )
    .bind(id)
    .first<{ stream_count: number }>();

  return c.json({
    stream_id: streamId,
    song_id: id,
    amount_susd: amount,
    new_stream_count: updated?.stream_count ?? 0,
  });
});

function serializeSong(s: SongRow) {
  return {
    id: s.id,
    title: s.title,
    artist_address: s.artist_address,
    artist_name: s.artist_name,
    genre: s.genre,
    price_model: s.price_model,
    price_amount: s.price_amount,
    shelby_url: s.shelby_url,
    cover_art_url: s.cover_art_url,
    description: s.description,
    duration_sec: s.duration_sec,
    stream_count: s.stream_count,
    status: s.status,
    created_at: s.created_at,
  };
}

export default songs;
