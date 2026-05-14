const express = require('express');
const router = express.Router();
const { Order, User } = require('../models');
const { protect, admin } = require('../middleware/authMiddleware');

// POST /api/orders
router.post('/', protect, async (req, res) => {
  const { items, total } = req.body;

  if (items && items.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  try {
    const order = await Order.create({
      userId: req.user.id,
      items,
      total
    });

    // Frontend compatibility
    const responseOrder = order.toJSON();
    responseOrder._id = responseOrder.id;

    res.status(201).json(responseOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/orders/my
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.findAll({ where: { userId: req.user.id } });
    
    // Frontend compatibility
    const responseOrders = orders.map(o => {
      const obj = o.toJSON();
      obj._id = obj.id;
      return obj;
    });

    res.json(responseOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/orders
router.get('/', protect, admin, async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: User, attributes: ['id', 'name'] }]
    });

    // Frontend compatibility
    const responseOrders = orders.map(o => {
      const obj = o.toJSON();
      obj._id = obj.id;
      if (obj.User) {
        obj.user = obj.User;
      }
      return obj;
    });

    res.json(responseOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/orders/:id
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (order) {
      order.status = req.body.status || order.status;
      await order.save();
      
      const responseOrder = order.toJSON();
      responseOrder._id = responseOrder.id;

      res.json(responseOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
