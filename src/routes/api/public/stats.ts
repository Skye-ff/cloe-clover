import { createFileRoute } from "@tanstack/react-router";

/**
 * ============================================================
 *  CLOE CLOVER · ENDPOINT DE ESTADÍSTICAS EN TIEMPO REAL
 * ============================================================
 *
 *  Este endpoint devuelve { servers, users, commands } y es
 *  consultado por el frontend cada 15 segundos.
 *
 *  TIENES 3 FORMAS DE CONECTARLO A TU BOT (elige UNA):
 *
 *  ── OPCIÓN A · Endpoint HTTP propio del bot (RECOMENDADO) ──
 *  En tu bot crea una ruta tipo:
 *      GET https://tu-bot.com/stats
 *      → { "servers": 2500, "users": 180000 }
 *  Luego añade en Lovable Cloud el secret BOT_STATS_URL con esa URL.
 *
 *  ── OPCIÓN B · Discord API directa con el token del bot ──
 *  Añade el secret DISCORD_BOT_TOKEN (token de tu aplicación de Discord).
 *  Se consultará GET https://discord.com/api/v10/users/@me/guilds
 *  y se sumarán los miembros aproximados.
 *  ⚠️ Discord limita esto a 200 servidores por request.
 *
 *  ── OPCIÓN C · Valores manuales (fallback) ──
 *  Si no hay ningún secret configurado, se devuelven los valores
 *  de FALLBACK_STATS más abajo. Edítalos a mano cuando quieras.
 * ============================================================
 */

// 👇 EDITA ESTOS VALORES si quieres usar el modo manual
const FALLBACK_STATS = {
  servers: 2500,
  users: 180000,
  commands: 100,
};

// Caché en memoria para no spammear al bot/Discord
let cache: { data: typeof FALLBACK_STATS; at: number } | null = null;
const CACHE_TTL_MS = 10_000;

async function fetchFromBotEndpoint(url: string) {
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Bot endpoint ${res.status}`);
  const json = (await res.json()) as { servers?: number; users?: number; commands?: number };
  return {
    servers: Number(json.servers ?? FALLBACK_STATS.servers),
    users: Number(json.users ?? FALLBACK_STATS.users),
    commands: Number(json.commands ?? FALLBACK_STATS.commands),
  };
}

async function fetchFromDiscord(token: string) {
  const res = await fetch(
    "https://discord.com/api/v10/users/@me/guilds?with_counts=true&limit=200",
    {
      headers: { Authorization: `Bot ${token}` },
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!res.ok) throw new Error(`Discord API ${res.status}`);
  const guilds = (await res.json()) as Array<{ approximate_member_count?: number }>;
  const users = guilds.reduce((acc, g) => acc + (g.approximate_member_count ?? 0), 0);
  return {
    servers: guilds.length,
    users,
    commands: FALLBACK_STATS.commands,
  };
}

async function getStats() {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.data;

  let data = FALLBACK_STATS;
  try {
    const botUrl = process.env.BOT_STATS_URL;
    const token = process.env.DISCORD_BOT_TOKEN;
    if (botUrl) data = await fetchFromBotEndpoint(botUrl);
    else if (token) data = await fetchFromDiscord(token);
  } catch (err) {
    console.error("[stats] fallback used:", err);
  }

  cache = { data, at: Date.now() };
  return data;
}

export const Route = createFileRoute("/api/public/stats")({
  server: {
    handlers: {
      GET: async () => {
        const data = await getStats();
        return new Response(JSON.stringify(data), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=10",
            "Access-Control-Allow-Origin": "*",
          },
        });
      },
    },
  },
});
