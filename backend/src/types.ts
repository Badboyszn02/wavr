export type PriceModel = "per_stream" | "pay_once" | "free";

export type Bindings = {
  DB: D1Database;
  JWT_SECRET: string;
  SHELBY_API_BASE: string;
  SHELBY_API_KEY: string;
};

export type Variables = {
  walletAddress?: string;
};

export type SongRow = {
  id: string;
  title: string;
  artist_address: string;
  artist_name: string;
  genre: string;
  price_model: PriceModel;
  price_amount: number;
  shelby_url: string;
  cover_art_url: string | null;
  description: string | null;
  duration_sec: number;
  stream_count: number;
  status: "live" | "draft";
  created_at: number;
};

export type StreamRow = {
  id: string;
  song_id: string;
  listener_address: string;
  amount_susd: number;
  shelby_payment_ref: string | null;
  created_at: number;
};

export type PayoutRow = {
  id: string;
  artist_address: string;
  amount_susd: number;
  status: "pending" | "confirmed" | "failed";
  tx_ref: string | null;
  created_at: number;
};

export type UserRow = {
  wallet_address: string;
  display_name: string | null;
  created_at: number;
};
