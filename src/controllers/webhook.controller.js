import logger from "../utils/logger.js";
import { processEvent } from "../services/event-processor.js";

export async function handleWebhook(req, res) {
  // 1) ACK rápido
  res.sendStatus(200);

  // 2) Validación mínima y proceso asíncrono
  const payload = req.body;
  if (!payload || !payload.event) {
    return logger.warn("Payload sin 'event' (ignorado)");
  }

  // Ejecutar fuera del ciclo de respuesta
  setImmediate(async () => {
    try {
      await processEvent(payload);
    } catch (err) {
      logger.error(err, "Error procesando evento");
    }
  });
}
