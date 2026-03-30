const express = require('express')
const router = express.Router()

const plans = [
  {
    title: 'Базовий',
    price: '$29',
    period: '/місяць',
    features: [
      'Базовий фінансовий аналіз',
      '10 годин консультацій',
      'Підтримка електронною поштою',
      'Базова звітність'
    ],
    featured: false
  },
  {
    title: 'Стандарт',
    price: '$59',
    period: '/місяць',
    features: [
      'Розширений фінансовий аналіз',
      '25 годин консультацій',
      'Пріоритетна підтримка електронною поштою',
      'Детальна звітність',
      'Квартальні огляди'
    ],
    featured: true
  },
  {
    title: 'Преміум',
    price: '$99',
    period: '/місяць',
    features: [
      'Комплексні фінансові рішення',
      'Необмежені консультації',
      'Телефонна підтримка 24/7',
      'Звіти під ваші потреби',
      'Щомісячні огляди',
      'Стратегічне планування'
    ],
    featured: false
  }
]

router.get('/', (req, res) => {
  res.render('pricing', {
    title: 'Тарифи — Relvise',
    plans
  })
})

module.exports = router
