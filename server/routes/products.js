const express = require('express');
const router = express.Router();
const db = require('../db/database');

// GET all products
router.get('/', (req, res) => {
  db.all('SELECT * FROM products ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST create product
router.post('/', (req, res) => {
  const { title, description, image } = req.body;
  if (!title || title.trim().length < 2)
    return res.status(400).json({ error: 'Title must be at least 2 characters' });
  if (!description || description.trim().length < 10)
    return res.status(400).json({ error: 'Description must be at least 10 characters' });

  db.run(
    'INSERT INTO products (title, description, image) VALUES (?, ?, ?)',
    [title.trim(), description.trim(), image || ''],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM products WHERE id = ?', [this.lastID], (err, row) => {
        res.status(201).json(row);
      });
    }
  );
});

// PUT update product
router.put('/:id', (req, res) => {
  const { title, description, image } = req.body;
  if (!title || title.trim().length < 2)
    return res.status(400).json({ error: 'Title must be at least 2 characters' });
  if (!description || description.trim().length < 10)
    return res.status(400).json({ error: 'Description must be at least 10 characters' });

  db.run(
    'UPDATE products SET title = ?, description = ?, image = ? WHERE id = ?',
    [title.trim(), description.trim(), image || '', req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Product not found' });
      db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
        res.json(row);
      });
    }
  );
});

// DELETE product
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  });
});

module.exports = router;
