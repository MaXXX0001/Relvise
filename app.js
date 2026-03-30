const express = require('express')
const app = express()
const PORT = 3000

app.set('view engine', 'pug')
app.set('views', './views')

app.use(express.static('.'))

app.use('/', require('./routes/index'))
app.use('/product', require('./routes/product'))
app.use('/pricing', require('./routes/pricing'))
app.use('/contact', require('./routes/contact'))

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`)
})
