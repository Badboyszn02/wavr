DROP TABLE IF EXISTS payouts;
DROP TABLE IF EXISTS streams;
DROP TABLE IF EXISTS songs;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  wallet_address TEXT PRIMARY KEY,
  display_name   TEXT,
  created_at     INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE songs (
  id              TEXT PRIMARY KEY,
  title           TEXT NOT NULL,
  artist_address  TEXT NOT NULL REFERENCES users(wallet_address),
  artist_name     TEXT NOT NULL,
  genre           TEXT NOT NULL,
  price_model     TEXT NOT NULL CHECK (price_model IN ('per_stream','pay_once','free')),
  price_amount    REAL NOT NULL DEFAULT 0,
  shelby_url      TEXT NOT NULL,
  cover_art_url   TEXT,
  description     TEXT,
  duration_sec    INTEGER NOT NULL DEFAULT 0,
  stream_count    INTEGER NOT NULL DEFAULT 0,
  status          TEXT NOT NULL DEFAULT 'live' CHECK (status IN ('live','draft')),
  created_at      INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX idx_songs_artist     ON songs (artist_address);
CREATE INDEX idx_songs_streams    ON songs (stream_count DESC);
CREATE INDEX idx_songs_status     ON songs (status);

CREATE TABLE streams (
  id                  TEXT PRIMARY KEY,
  song_id             TEXT NOT NULL REFERENCES songs(id),
  listener_address    TEXT NOT NULL,
  amount_susd         REAL NOT NULL DEFAULT 0,
  shelby_payment_ref  TEXT,
  created_at          INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX idx_streams_song     ON streams (song_id);
CREATE INDEX idx_streams_listener ON streams (listener_address);
CREATE INDEX idx_streams_time     ON streams (created_at);

CREATE TABLE payouts (
  id              TEXT PRIMARY KEY,
  artist_address  TEXT NOT NULL REFERENCES users(wallet_address),
  amount_susd     REAL NOT NULL,
  status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','failed')),
  tx_ref          TEXT,
  created_at      INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX idx_payouts_artist   ON payouts (artist_address);
CREATE INDEX idx_payouts_status   ON payouts (status);
