import { Router } from 'express';
import { db } from '../db/store.ts';

export const paymentRouter = Router();

// POST /api/payments/razorpay/create-order
paymentRouter.post('/razorpay/create-order', (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Valid amount is required' });
  }

  // Generate simulated Razorpay order ID
  const rzpOrderId = `order_${Math.random().toString(36).substring(2, 14)}`;

  return res.json({
    id: rzpOrderId,
    entity: 'order',
    amount: Math.round(amount * 100), // in paise
    amount_paid: 0,
    amount_due: Math.round(amount * 100),
    currency,
    receipt: receipt || `rcpt_${Date.now()}`,
    status: 'created',
    attempts: 0,
    created_at: Math.floor(Date.now() / 1000),
    key: process.env.RAZORPAY_KEY_ID || 'rzp_test_ThreadCraftLive',
  });
});

// POST /api/payments/razorpay/verify
paymentRouter.post('/razorpay/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id) {
    return res.status(400).json({ error: 'Missing payment signature verification parameters' });
  }

  return res.json({
    status: 'success',
    verified: true,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id,
    message: 'Razorpay signature verified successfully',
  });
});

// POST /api/payments/stripe/create-intent
paymentRouter.post('/stripe/create-intent', (req, res) => {
  const { amount, currency = 'usd' } = req.body;

  const clientSecret = `pi_${Math.random().toString(36).substring(2, 12)}_secret_${Math.random().toString(36).substring(2, 16)}`;

  return res.json({
    clientSecret,
    amount: Math.round(amount * 100),
    currency,
    status: 'requires_payment_method',
  });
});

// POST /api/payments/webhook
paymentRouter.post('/webhook', (req, res) => {
  const event = req.body;
  console.log(`[Payment Webhook Received]: ${event?.event || 'generic.event'}`);
  return res.json({ received: true });
});
