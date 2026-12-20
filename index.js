const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Bozorlik backend ishlayapti!' });
});

app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'Olma', price: 12000 },
    { id: 2, name: 'Banan', price: 25000 }
  ]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server ' + PORT + ' portda ishlayapti');
});
