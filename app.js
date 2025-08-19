require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });
const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/db.js');
// import db from './models/index.js';

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.json());

// Routes
const productRoutes = require('./routes/productRoutes');
const merekRoutes = require('./routes/merekRoutes');
app.use('/api/products', productRoutes);
app.use('/api/merek', merekRoutes);

// db.sequelize.sync().then(() => {
//   app.listen(process.env.PORT || 3000, () => {
//     console.log(`Server running on port ${process.env.PORT}`);
//   });
// });

// Middleware untuk menangani error
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Koneksi ke database
sequelize.authenticate()
    .then(() => console.log('Database connected!'))
    .catch(err => console.error('Database connection failed:', err));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
