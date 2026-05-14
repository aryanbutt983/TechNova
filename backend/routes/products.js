const express = require('express');
const router = express.Router();
const { Product } = require('../models');
const { Op } = require('sequelize');
const { protect, admin } = require('../middleware/authMiddleware');

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const whereClause = {};
    if (req.query.search) {
      whereClause.name = { [Op.like]: `%${req.query.search}%` };
    }
    if (req.query.category) {
      whereClause.category = req.query.category;
    }

    const products = await Product.findAll({ where: whereClause });
    const responseProducts = products.map(p => {
      const obj = p.toJSON();
      obj._id = obj.id;
      return obj;
    });
    res.json(responseProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) {
      const obj = product.toJSON();
      obj._id = obj.id;
      res.json(obj);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/products
router.post('/', protect, admin, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    const obj = product.toJSON();
    obj._id = obj.id;
    res.status(201).json(obj);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/products/:id
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (product) {
      await product.update(req.body);
      const obj = product.toJSON();
      obj._id = obj.id;
      res.json(obj);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/products/:id
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (product) {
      await product.destroy();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
