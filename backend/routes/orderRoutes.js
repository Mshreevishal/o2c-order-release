const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { runDecisionEngine } = require('../services/decisionEngine');

// Create Order
router.post('/', async (req, res) => {
  console.log('Received order data:', req.body);
  try {
    const decisionResult = runDecisionEngine(req.body);
    console.log('Decision result:', decisionResult);
    
    const order = new Order({
      ...req.body,
      decision: decisionResult.decision,
      status: decisionResult.status,
      reason: decisionResult.reason
    });
    const savedOrder = await order.save();
    console.log('Order saved successfully:', savedOrder.orderId);
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error('Error saving order:', err.message);
    res.status(400).json({ message: err.message });
  }
});

// Get All Orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Single Order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Order
router.put('/:id', async (req, res) => {
  try {
    const { decision, status, reason } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { $set: { decision, status, reason } },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete Order
router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
