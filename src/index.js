/*import "dotenv/config";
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
*/
import express from "express";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Ruta para recibir notificaciones de Botmaker
app.post("/botmaker/webhook", (req, res) => {
  console.log("📩 Notificación de Botmaker:");
  console.log(JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("✅ Webhook de Botmaker funcionando en Render");
});

app.listen(PORT, () => {
  console.log(`🚀 Server corriendo en puerto ${PORT}`);
});
