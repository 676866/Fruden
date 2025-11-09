import express from "express";
import { initiateMpesaPayment, initiateStripePayment, stripeWebhook, mpesaCallback } from "../controllers/paymentController";

const router = express.Router();

// ---- Initiation Endpoints ----
router.post("/mpesa", initiateMpesaPayment);
router.post("/stripe", initiateStripePayment);

// ---- Callback/Webhook Endpoints ----
router.post("/stripe/webhook", express.raw({ type: "application/json" }), stripeWebhook);
router.post("/mpesa/callback", mpesaCallback);

export default router;
