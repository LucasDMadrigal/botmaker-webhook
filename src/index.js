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

// Importamos Express
import express from "express";

// Creamos la app
const app = express();

// Middleware para que Express entienda JSON en el body
app.use(express.json());

// Puerto donde vamos a escuchar (puede ser 3000 local o el que Render/Ngrok te dé)
const PORT = process.env.PORT || 3000;

/**
 * Ruta para que Botmaker mande notificaciones de eventos/mensajes.
 * 
 * Cada vez que Botmaker procese un envío o reciba un mensaje de WhatsApp,
 * va a hacer un POST a esta URL con un JSON en el body.
 */
app.post("/botmaker/webhook", (req, res) => {
  // Mostramos en consola todo lo que llega
  console.log("📩 Nueva notificación de Botmaker:");
  console.log(JSON.stringify(req.body, null, 2));

  // Siempre respondemos 200 OK para que Botmaker sepa que recibimos el mensaje
  res.sendStatus(200);
});

/**
 * Ruta de prueba para ver si nuestro server está online
 */
app.get("/", (req, res) => {
  res.send("✅ Webhook de Botmaker está funcionando");
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
