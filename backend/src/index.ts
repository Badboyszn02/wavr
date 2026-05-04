import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Bindings, Variables } from "./types";
import auth from "./routes/auth";
import songs from "./routes/songs";
import artists from "./routes/artists";

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>();

app.use("*", cors({ origin: "*", maxAge: 600 }));

app.get("/", (c) =>
  c.json({
    name: "wavr-api",
    status: "ok",
    routes: [
      "POST /auth/verify",
      "GET  /songs",
      "GET  /songs/:id",
      "POST /songs",
      "POST /songs/:id/stream",
      "GET  /artists/:address",
      "GET  /artists/:address/earnings",
      "POST /artists/:address/withdraw",
    ],
  }),
);

app.route("/auth", auth);
app.route("/songs", songs);
app.route("/artists", artists);

app.notFound((c) => c.json({ error: "not_found" }, 404));
app.onError((err, c) => {
  console.error(err);
  return c.json({ error: "internal_error", message: err.message }, 500);
});

export default app;
