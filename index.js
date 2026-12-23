require('dotenv').config();
const axios = require('axios');

async function hapusBarang() {
    try {
        const hapus17 = await axios.delete('http://localhost:3000/barang/17');
        console.log('ID 17:', hapus17.data);

        const hapus20 = await axios.delete('http://localhost:3000/barang/20');
        console.log('ID 20:', hapus20.data);

    } catch (error) {
        console.error(error.response?.data || error.message);
    }
}

hapusBarang();
