const express = require('express');
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// multer setup (store in /uploads)
const storage = multer.diskStorage({
  destination(req, file, cb) { cb(null, 'uploads/'); },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// GET all
router.get('/', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// GET by id
router.get('/:id', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Product not found' });
  res.json(p);
});

// upload image
router.post('/upload', upload.single('image'), (req, res) => {
  res.json({ image: `/uploads/${req.file.filename}` });
});

// create product (admin)
router.post('/', protect, admin, async (req, res) => {
  const { name, category, description, image, price, stock } = req.body;
  const product = await Product.create({
    name, category, description, image, price, stock, createdBy: req.user._id
  });
  res.status(201).json(product);
});

// update (admin)
router.put('/:id', protect, admin, async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  Object.assign(product, req.body);
  await product.save();
  res.json(product);
});

// delete (admin)
router.delete('/:id', protect, admin, async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
});

// get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// update stock directly (for cart increment/decrement)
router.put('/:id/stock', protect, async (req, res) => {
  const { qtyChange } = req.body; // +1 (increase stock) or -1 (decrease stock)
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });

  product.stock += qtyChange;
  if (product.stock < 0) product.stock = 0; // prevent negative stock
  await product.save();

  res.json(product);
});

module.exports = router;
