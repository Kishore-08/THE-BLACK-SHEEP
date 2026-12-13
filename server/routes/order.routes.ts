import { Router } from 'express';
import { db } from '../db/store.ts';
import { ShiprocketService } from '../services/shiprocket.service.ts';

export const orderRouter = Router();

// GET /api/orders/:orderNumber
orderRouter.get('/:orderNumber', (req, res) => {
  const { orderNumber } = req.params;
  const order = db.orders.find(o => o.orderNumber === orderNumber || o.id === orderNumber);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  // Refresh live tracking milestones if AWB exists
  if (order.shiprocketAwb) {
    const liveEvents = ShiprocketService.getLiveTracking(
      order.createdAt,
      order.orderStatus,
      order.shiprocketAwb
    );
    order.trackingHistory = liveEvents;
  }

  return res.json({ order });
});

// GET /api/orders/user/:email
orderRouter.get('/user/:email', (req, res) => {
  const { email } = req.params;
  const userOrders = db.orders.filter(o => o.customerEmail.toLowerCase() === email.toLowerCase());
  return res.json({ orders: userOrders });
});
