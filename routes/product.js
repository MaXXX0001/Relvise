const express = require('express')
const router = express.Router()

const products = [
  {
    img: '/source/img/products/product1.jpeg',
    title: 'Консалтинг у сфері фінансових послуг',
    description: 'Опис продукту 1 з детальнішою інформацією про його можливості та переваги.'
  },
  {
    img: '/source/img/products/product2.jpeg',
    title: 'Фінанси та консалтинг',
    description: 'Опис продукту 2 з детальнішою інформацією про його можливості та переваги.'
  },
  {
    img: '/source/img/products/product3.jpeg',
    title: 'Екологічний консалтинг',
    description: 'Опис продукту 3 з детальнішою інформацією про його можливості та переваги.'
  }
]

const footerColumns = [
  { title: 'Про компанію', links: ['Про нас', 'Кар\'єра', 'Ми наймаємо', 'Блог'] },
  { title: 'Правова інформація', links: ['Про нас', 'Кар\'єра', 'Ми наймаємо', 'Блог'] },
  { title: 'Можливості', links: ['Маркетинг для бізнесу', 'Аналітика користувачів', 'Онлайн-чат', 'Необмежена підтримка'] },
  { title: 'Ресурси', links: ['iOS та Android', 'Дивитися демо', 'Клієнти', 'API'] }
]

router.get('/', (req, res) => {
  res.render('product', {
    title: 'Продукти — Relvise',
    products,
    footerColumns
  })
})

module.exports = router
