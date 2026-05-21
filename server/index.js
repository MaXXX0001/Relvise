const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const productsRouter = require('./routes/products');
const pricingRouter = require('./routes/pricing');
const messagesRouter = require('./routes/messages');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/products', productsRouter);
app.use('/api/pricing', pricingRouter);
app.use('/api/messages', messagesRouter);

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
