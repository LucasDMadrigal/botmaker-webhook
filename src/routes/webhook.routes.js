import { Router } from "express";
import { handleWebhook } from "../controllers/webhook.controller.js";
import { verifyWebhookAuth } from "../middleware/auth.js";
import { idempotency } from "../middleware/idempotency.js";

const router = Router();

// Ruta con secreto en path (alternativa: sin :secret y validar solo header)
router.post("/webhooks/botmaker/:secret", verifyWebhookAuth, idempotency, handleWebhook);

export default router;
