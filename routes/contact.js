const express = require('express')
const router = express.Router()

const contactInfo = [
  {
    icon: '/source/img/icons/phone.svg',
    alt: 'Телефон',
    title: 'Телефон',
    lines: ['+7-800-999-8000', '+7-800-999-8001']
  },
  {
    icon: '/source/img/icons/email.svg',
    alt: 'Електронна пошта',
    title: 'Електронна пошта',
    lines: ['info@relvise.com', 'support@relvise.com']
  },
  {
    icon: '/source/img/icons/location.svg',
    alt: 'Адреса',
    title: 'Адреса',
    lines: ['3891 Ranchview Dr.', 'Richardson, California 62639']
  }
]

const footerColumns = [
  { title: 'Про компанію', links: ['Про нас', 'Кар\'єра', 'Ми наймаємо', 'Блог'] },
  { title: 'Правова інформація', links: ['Про нас', 'Кар\'єра', 'Ми наймаємо', 'Блог'] },
  { title: 'Можливості', links: ['Маркетинг для бізнесу', 'Аналітика користувачів', 'Онлайн-чат', 'Необмежена підтримка'] },
  { title: 'Ресурси', links: ['iOS та Android', 'Дивитися демо', 'Клієнти', 'API'] }
]

router.get('/', (req, res) => {
  res.render('contact', {
    title: 'Контакти — Relvise',
    contactInfo,
    footerColumns
  })
})

module.exports = router
