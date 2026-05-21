const express = require('express');
const router = express.Router();
const db = require('../db/database');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// GET all messages
router.get('/', (req, res) => {
  db.all('SELECT * FROM messages ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST send message
router.post('/', (req, res) => {
  const { full_name, email, subject, message } = req.body;
  const errors = {};

  if (!full_name || full_name.trim().length < 2)
    errors.full_name = 'Name must be at least 2 characters';
  if (!email || !EMAIL_REGEX.test(email))
    errors.email = 'Please enter a valid email address';
  if (!subject || subject.trim().length < 3)
    errors.subject = 'Subject must be at least 3 characters';
  if (!message || message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters';

  if (Object.keys(errors).length > 0)
    return res.status(400).json({ errors });

  db.run(
    'INSERT INTO messages (full_name, email, subject, message) VALUES (?, ?, ?, ?)',
    [full_name.trim(), email.trim(), subject.trim(), message.trim()],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: 'Message sent successfully', id: this.lastID });
    }
  );
});

module.exports = router;
