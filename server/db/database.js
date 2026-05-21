const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'relvise.db');

const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS pricing_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    features TEXT NOT NULL,
    is_featured INTEGER DEFAULT 0
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Seed products
  db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
    if (row && row.count === 0) {
      const products = [
        ['Financial Services Consulting', 'Product 1 description with detailed information about its features and benefits.', '/source/img/products/product1.jpeg'],
        ['Finance & Consulting', 'Product 2 description with detailed information about its features and benefits.', '/source/img/products/product2.jpeg'],
        ['Environmental Consulting', 'Product 3 description with detailed information about its features and benefits.', '/source/img/products/product3.jpeg'],
      ];
      const stmt = db.prepare('INSERT INTO products (title, description, image) VALUES (?, ?, ?)');
      products.forEach(p => stmt.run(p));
      stmt.finalize();
    }
  });

  // Seed pricing plans
  db.get('SELECT COUNT(*) as count FROM pricing_plans', (err, row) => {
    if (row && row.count === 0) {
      const plans = [
        ['Basic', 29, JSON.stringify(['Basic financial analysis', '10 hours of consulting', 'Email support', 'Basic reporting']), 0],
        ['Standard', 59, JSON.stringify(['Advanced financial analysis', '25 hours of consulting', 'Priority email support', 'Detailed reporting', 'Quarterly reviews']), 1],
        ['Premium', 99, JSON.stringify(['Comprehensive financial solutions', 'Unlimited consulting', '24/7 phone support', 'Custom reports', 'Monthly reviews', 'Strategic planning']), 0],
      ];
      const stmt = db.prepare('INSERT INTO pricing_plans (name, price, features, is_featured) VALUES (?, ?, ?, ?)');
      plans.forEach(p => stmt.run(p));
      stmt.finalize();
    }
  });
});

module.exports = db;
