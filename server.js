const express = require('express');
const bodyParser = require('body-parser');
const barangController = require('./controllers/barangController');
const logging = require('./middleware/logging');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Logging Middleware
app.use(logging);

// Endpoint untuk barang
app.use('/barang', barangController);

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});