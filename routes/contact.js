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

router.get('/', (req, res) => {
  res.render('contact', {
    title: 'Контакти — Relvise',
    contactInfo
  })
})

module.exports = router
