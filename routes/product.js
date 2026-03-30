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

router.get('/', (req, res) => {
  res.render('product', {
    title: 'Продукти — Relvise',
    products
  })
})

module.exports = router
