import axios from "axios";
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import Stripe from "stripe";

const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);


// ---- M-PESA STK Push ----
export const initiateMpesaPayment = async (req: Request, res: Response) => {
  try {
    const { phone, amount, bookingId } = req.body;

    // 1️⃣ Get Access Token
    const auth = Buffer.from(
      `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
    ).toString("base64");

    const tokenResponse = await axios.get(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      { headers: { Authorization: `Basic ${auth}` } }
    );

    const access_token = tokenResponse.data.access_token;

    // 2️⃣ Generate Password
    const timestamp = new Date()
      .toISOString()
      .replace(/[^0-9]/g, "")
      .slice(0, 14);
    const password = Buffer.from(
      `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
    ).toString("base64");

    // 3️⃣ Make STK Push Request
    const stkResponse = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: process.env.MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phone,
        PartyB: process.env.MPESA_SHORTCODE,
        PhoneNumber: phone,
        CallBackURL: process.env.MPESA_CALLBACK_URL,
        AccountReference: "BookingPayment",
        TransactionDesc: "Booking payment",
      },
      { headers: { Authorization: `Bearer ${access_token}` } }
    );

    // 4️⃣ Save Payment Record
    await prisma.payment.create({
      data: {
        bookingId,
        amount,
        method: "mpesa",
        status: "initiated",
        transactionId: stkResponse.data.CheckoutRequestID,
      },
    });

    res.status(200).json({
      success: true,
      message: "STK Push initiated successfully",
      data: stkResponse.data,
    });
  } catch (error: any) {
    console.error("M-Pesa Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to initiate M-Pesa payment" });
  }
};

// ---- STRIPE Payment Intent ----
export const initiateStripePayment = async (req: Request, res: Response) => {
  try {
    const { amount, bookingId } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // convert to cents
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });

    await prisma.payment.create({
      data: {
        bookingId,
        amount,
        method: "stripe",
        status: "initiated",
        transactionId: paymentIntent.id,
      },
    });

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
      message: "Stripe payment initialized",
    });
  } catch (error: any) {
    console.error("Stripe Error:", error.message);
    res.status(500).json({ error: "Failed to create Stripe payment" });
  }
};
// ---- STRIPE Webhook ----
export const stripeWebhook = async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig as string, webhookSecret);
  } catch (err: any) {
    console.error("Stripe Webhook Error:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    const bookingId = paymentIntent.metadata?.bookingId;

    if (bookingId) {
      await prisma.payment.updateMany({
        where: { bookingId: Number(bookingId), method: "stripe" },
        data: { status: "completed", transactionId: paymentIntent.id },
      });

      await prisma.booking.update({
        where: { id: Number(bookingId) },
        data: { status: "confirmed" },
      });
    }
  }

  res.status(200).json({ received: true });
};
// ---- M-PESA Callback ----
export const mpesaCallback = async (req: Request, res: Response) => {
  try {
    const callback = req.body;
    const resultCode = callback.Body.stkCallback.ResultCode;
    const metadata = callback.Body.stkCallback.CallbackMetadata;
    const merchantRequestID = callback.Body.stkCallback.MerchantRequestID;

    if (resultCode === 0) {
      // Extract payment details
      const amount = metadata.Item.find((i: any) => i.Name === "Amount")?.Value;
      const transactionId = metadata.Item.find((i: any) => i.Name === "MpesaReceiptNumber")?.Value;
      const bookingId = parseInt(callback.Body.stkCallback.MerchantRequestID);

      // Update payment record
      await prisma.payment.updateMany({
        where: { bookingId, method: "mpesa" },
        data: { status: "completed", transactionId },
      });

      await prisma.booking.update({
        where: { id: bookingId },
        data: { status: "confirmed" },
      });

      return res.status(200).json({ message: "Payment confirmed successfully" });
    } else {
      return res.status(400).json({ message: "Payment failed or cancelled" });
    }
  } catch (err) {
    console.error("M-Pesa Callback Error:", err);
    return res.status(500).json({ error: "Failed to process M-Pesa callback" });
  }
};
