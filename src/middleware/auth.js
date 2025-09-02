import logger from "../utils/logger.js";

export function verifyWebhookAuth(req, res, next) {
  const expected = process.env.WEBHOOK_SECRET;
  if (!expected) return res.sendStatus(500);

  // 1) Opción por URL: /webhooks/botmaker/:secret
  const pathSecret = req.params?.secret;

  // 2) Opción por header Authorization: Bearer <secret>
  const auth = req.headers["authorization"];
  const headerSecret = auth?.startsWith("Bearer ") ? auth.slice(7) : null;

  if (pathSecret === expected || headerSecret === expected) {
    return next();
  }

  logger.warn({ ip: req.ip }, "Auth webhook inválida");
  return res.sendStatus(401);
}
