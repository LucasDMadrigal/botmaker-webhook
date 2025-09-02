import "dotenv/config";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import logger from "./utils/logger.js";
import router from "./routes/webhook.routes.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json({ limit: "1mb" }));

// Rate limit básico del webhook
app.use("/webhooks/botmaker", rateLimit({ windowMs: 60_000, max: 120 }));

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use(router);

// Error handler mínimo
app.use((err, _req, res, _next) => {
  logger.error(err);
  res.sendStatus(500);
});

app.listen(port, () => {
  logger.info(`Servidor escuchando en http://localhost:${port}`);
});
