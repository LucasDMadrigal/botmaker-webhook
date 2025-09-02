import logger from "../utils/logger.js";

/**
 * Procesa eventos de Botmaker.
 * En prod: mover a una cola y persistir en DB.
 */
export async function processEvent(evt) {
  const { event, messageId, platform, from, to, text, timestamp } = evt || {};

  switch (event) {
    case "MESSAGE_RECEIVED":
      logger.info({ messageId, from, to, platform }, "Mensaje recibido");
      // TODO: guardar en BD, enrutar a otro servicio, etc.
      break;

    case "MESSAGE_SENT":
      logger.info({ messageId, to, platform, timestamp }, "Mensaje enviado");
      break;

    case "MESSAGE_DELIVERED":
      logger.info({ messageId, to, platform, timestamp }, "Mensaje entregado");
      break;

    case "MESSAGE_FAILED":
      logger.error({ messageId, to, platform, timestamp, error: evt?.error }, "Fallo de envío");
      break;

    default:
      logger.info({ event }, "Evento no mapeado (revisar doc y agregar caso)");
  }
}
