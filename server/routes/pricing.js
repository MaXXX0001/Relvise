const express = require('express');
const router = express.Router();
const db = require('../db/database');

// GET all plans
router.get('/', (req, res) => {
  db.all('SELECT * FROM pricing_plans', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const plans = rows.map(r => ({ ...r, features: JSON.parse(r.features) }));
    res.json(plans);
  });
});

// POST create plan
router.post('/', (req, res) => {
  const { name, price, features, is_featured } = req.body;
  if (!name || name.trim().length < 2)
    return res.status(400).json({ error: 'Name must be at least 2 characters' });
  if (!price || isNaN(price) || price < 0)
    return res.status(400).json({ error: 'Please enter a valid price' });
  if (!features || !Array.isArray(features) || features.length === 0)
    return res.status(400).json({ error: 'Add at least one feature' });

  db.run(
    'INSERT INTO pricing_plans (name, price, features, is_featured) VALUES (?, ?, ?, ?)',
    [name.trim(), Number(price), JSON.stringify(features), is_featured ? 1 : 0],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM pricing_plans WHERE id = ?', [this.lastID], (err, row) => {
        res.status(201).json({ ...row, features: JSON.parse(row.features) });
      });
    }
  );
});

// PUT update plan
router.put('/:id', (req, res) => {
  const { name, price, features, is_featured } = req.body;
  if (!name || name.trim().length < 2)
    return res.status(400).json({ error: 'Name must be at least 2 characters' });
  if (!price || isNaN(price) || price < 0)
    return res.status(400).json({ error: 'Please enter a valid price' });
  if (!features || !Array.isArray(features) || features.length === 0)
    return res.status(400).json({ error: 'Add at least one feature' });

  db.run(
    'UPDATE pricing_plans SET name = ?, price = ?, features = ?, is_featured = ? WHERE id = ?',
    [name.trim(), Number(price), JSON.stringify(features), is_featured ? 1 : 0, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Plan not found' });
      db.get('SELECT * FROM pricing_plans WHERE id = ?', [req.params.id], (err, row) => {
        res.json({ ...row, features: JSON.parse(row.features) });
      });
    }
  );
});

// DELETE plan
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM pricing_plans WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Plan not found' });
    res.json({ message: 'Plan deleted' });
  });
});

module.exports = router;
