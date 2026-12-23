require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});
console.log('JWT_SECRET terbaca:', Boolean(process.env.JWT_SECRET));
const express = require('express');
const bodyParser = require('body-parser');
const barangController = require('./controllers/barangController');
const logging = require('./middleware/logging');
const authController = require('./auth/authController');


const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Logging Middleware
app.use(logging);

// Endpoint Login
app.post('/login', authController.login);

// Endpoint untuk barang
app.use('/barang', barangController);

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
