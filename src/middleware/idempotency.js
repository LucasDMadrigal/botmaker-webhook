// Cache simple en memoria (para prod: Redis con TTL)
const seen = new Map(); // key -> timestamp
const TTL_MS = 10 * 60 * 1000; // 10 min

function cleanup() {
  const now = Date.now();
  for (const [k, t] of seen.entries()) if (now - t > TTL_MS) seen.delete(k);
}
setInterval(cleanup, TTL_MS).unref();

export function idempotency(req, res, next) {
  const id = req.body?.messageId || req.body?.eventId || req.body?.id;
  if (!id) return next(); // si no hay ID, dejamos pasar (pero logueá en el controller)

  if (seen.has(id)) {
    // ya lo procesamos; respondemos OK para que Botmaker no reintente
    return res.sendStatus(200);
  }
  seen.set(id, Date.now());
  next();
}
