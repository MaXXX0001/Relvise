const express = require('express')
const router = express.Router()

const services = [
  {
    img: '/source/img/services/cards/environmental.svg',
    title: 'Екологічний консалтинг',
    text: 'Зосереджуємося на ергономіці та підлаштовуємося під ваші робочі процеси.'
  },
  {
    img: '/source/img/services/cards/finance.svg',
    title: 'Фінанси та консалтинг',
    text: 'Просто скажіть, що у вас на думці, і ми допоможемо дійти до результату.'
  },
  {
    img: '/source/img/services/cards/services.svg',
    title: 'Консалтинг у сфері фінансових послуг',
    text: 'Швидке рішення для складних задач.',
    modifier: 'blue'
  }
]

const statistics = [
  { img: '/source/img/statistik/1.png', number: '972 +', text: 'Споживчі продукти' },
  { img: '/source/img/statistik/2.png', number: '181 +', text: 'Фінансові послуги' },
  { img: '/source/img/statistik/3.png', number: '98%',   text: 'Екологія' },
  { img: '/source/img/statistik/4.png', number: '746 +', text: 'Бізнес і фінанси' }
]

const practice = [
  {
    title: 'Єдине джерело правди',
    text: 'Ньютон вважав, що світло складається з частинок, але згодом це спростували.',
    img: '/source/img/practice/1.jpg'
  },
  {
    title: 'Найшвидший спосіб організувати',
    text: '«Квантова механіка» описує поведінку матерії.',
    img: '/source/img/practice/2.jpg'
  },
  {
    title: 'Найшвидший спосіб діяти',
    text: 'Це опис всесвіту, що складається з тіл, які рухаються.',
    img: '/source/img/practice/3.jpg'
  },
  {
    title: 'Працюйте разом ефективніше',
    text: 'Зрештою вони отримали узгоджений опис поведінки.',
    img: '/source/img/practice/4.jpg'
  }
]

const characteristics = [
  {
    img: '/source/img/aboutwe/1.svg',
    text: 'Швидке рішення для вашої команди',
    suptext: 'Деталі, що важливі на малому масштабі…'
  },
  {
    img: '/source/img/aboutwe/2.svg',
    text: 'Підхід, якому можна довіряти',
    suptext: 'Деталі, що важливі на малому масштабі…'
  }
]

const companies = [
  { img: '/source/img/companies/1.svg', alt: '1' },
  { img: '/source/img/companies/2.svg', alt: '2' },
  { img: '/source/img/companies/3.svg', alt: '3' },
  { img: '/source/img/companies/4.svg', alt: '4' },
  { img: '/source/img/companies/5.svg', alt: '5' },
  { img: '/source/img/companies/6.svg', alt: '6' }
]

const support = [
  {
    img: '/source/img/support/phone.svg',
    alt: 'Телефон',
    email1: 'georgia.young@example.com',
    email2: 'georgia.young@ple.com',
    modifier: ''
  },
  {
    img: '/source/img/support/location.svg',
    alt: 'Локація',
    email1: 'georgia.young@example.com',
    email2: 'georgia.young@ple.com',
    modifier: 'blue'
  },
  {
    img: '/source/img/support/message.svg',
    alt: 'Повідомлення',
    email1: 'georgia.young@example.com',
    email2: 'georgia.young@ple.com',
    modifier: ''
  }
]

const footerColumns = [
  {
    title: 'Про компанію',
    links: ['Про нас', 'Кар\'єра', 'Ми наймаємо', 'Блог']
  },
  {
    title: 'Правова інформація',
    links: ['Про нас', 'Кар\'єра', 'Ми наймаємо', 'Блог']
  },
  {
    title: 'Можливості',
    links: ['Маркетинг для бізнесу', 'Аналітика користувачів', 'Онлайн-чат', 'Необмежена підтримка']
  },
  {
    title: 'Ресурси',
    links: ['iOS та Android', 'Дивитися демо', 'Клієнти', 'API']
  }
]

router.get('/', (req, res) => {
  res.render('index', {
    title: 'Relvise',
    services,
    statistics,
    practice,
    characteristics,
    companies,
    support,
    footerColumns
  })
})

module.exports = router
