const express = require('express');
const router = express.Router();
const productService = require('../services/ProductService');
const ABCEngine = require('../services/ABCEngine');
const { Category } = require('../models');
const { logCalculation } = require('../utils/logger');

/* ---------- HOME: dashboard klasifikasi ABC dari database ---------- */
router.get('/', async (req, res, next) => {
  try {
    const products = await productService.findAllWithCategory();   // async #1: query DB
    const classified = new ABCEngine().classify(products);
    const countBy = k => classified.filter(c => c.kelas === k).length;
    res.render('home', {
      title: 'Dashboard ABC', classified, engineInfo: new ABCEngine().describe(),
      countA: countBy('A'), countB: countBy('B'), countC: countBy('C')
    });
  } catch (err) { next(err); }
});

/* ---------- KALKULATOR ABC (4 input) ---------- */
router.get('/calculator', (req, res) => {
  res.render('calculator', { title: 'Kalkulator ABC', result: null, raw: '', error: null, batasA: 80, batasB: 95 });
});

router.post('/calculator', async (req, res, next) => {
  try {
    const batasA = Number(req.body.batasA) || 80;
    const batasB = Number(req.body.batasB) || 95;
    const raw = req.body.items || '';
    const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);

    let error = null;
    const items = [];
    lines.forEach((line, i) => {
      const [name, demand, price] = line.split(',').map(s => s && s.trim());
      const d = Number(demand), c = Number(price);
      if (!name || !Number.isFinite(d) || !Number.isFinite(c) || d <= 0 || c < 0) {
        error = `Baris ${i + 1} tidak valid: "${line}" (format: Nama, Demand, Harga)`;
      }
      items.push({ name: name || `Item ${i + 1}`, demand: d || 0, unitPrice: c || 0 });
    });

    let result = null;
    if (!error && items.length) {
      result = new ABCEngine({ A: batasA, B: batasB }).classify(items);
      await logCalculation({ jenis: 'kalkulator-abc', jumlahItem: items.length, batasA, batasB }); // async #2: tulis file
    }
    res.render('calculator', { title: 'Kalkulator ABC', result, raw, error, batasA, batasB });
  } catch (err) { next(err); }
});

/* ---------- CRUD PRODUK ---------- */
router.get('/products', async (req, res, next) => {
  try {
    res.render('products/index', { title: 'Kelola Produk', products: await productService.findAllWithCategory() });
  } catch (err) { next(err); }
});

router.get('/products/create', async (req, res, next) => {
  try {
    res.render('products/form', { title: 'Tambah Produk', product: null, categories: await Category.findAll(), errors: null });
  } catch (err) { next(err); }
});

router.post('/products', async (req, res, next) => {
  try {
    await productService.create({
      name: req.body.name, stock: Number(req.body.stock),
      demand: Number(req.body.demand), unitPrice: Number(req.body.unitPrice),
      categoryId: Number(req.body.categoryId)
    });
    res.redirect('/products');
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.render('products/form', { title: 'Tambah Produk', product: req.body, categories: await Category.findAll(), errors: err.errors });
    }
    next(err);
  }
});

router.get('/products/:id/edit', async (req, res, next) => {
  try {
    const product = await productService.findById(req.params.id);
    if (!product) return res.status(404).render('404', { title: '404' });
    res.render('products/form', { title: 'Edit Produk', product, categories: await Category.findAll(), errors: null });
  } catch (err) { next(err); }
});

router.put('/products/:id', async (req, res, next) => {
  try {
    await productService.update(req.params.id, {
      name: req.body.name, stock: Number(req.body.stock),
      demand: Number(req.body.demand), unitPrice: Number(req.body.unitPrice),
      categoryId: Number(req.body.categoryId)
    });
    res.redirect('/products');
  } catch (err) { next(err); }
});

router.delete('/products/:id', async (req, res, next) => {
  try {
    await productService.delete(req.params.id);
    res.redirect('/products');
  } catch (err) { next(err); }
});

/* ---------- DETAIL: posisi produk dalam klasifikasi ABC ---------- */
router.get('/products/:id', async (req, res, next) => {
  try {
    const product = await productService.findById(req.params.id);
    if (!product) return res.status(404).render('404', { title: '404' });
    const all = await productService.findAll();          // async #1
    const me = new ABCEngine().classify(all).find(c => c.product.id === product.id);
    await logCalculation({ jenis: 'detail-produk', produk: product.name, kelas: me.kelas }); // async #2
    res.render('products/detail', { title: product.name, product, me });
  } catch (err) { next(err); }
});

module.exports = router;