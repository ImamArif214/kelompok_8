const express = require('express');
const router = express.Router();
const db = require('../models/db');
const ValidasiProduk = require('../middleware/ValidasiProduk');
const auth = require('../auth/authMiddleware');
const cekRole = require('../auth/cekRole');

// GET semua data barang
router.get('/', auth, (req, res) => {
    db.query('SELECT * FROM barang', (error, results) => {
        if (error) {
            console.error('Error mengambil data barang:', error);
            res.status(500).json({
                message: 'Internal Server Error'
            });
        } else {
            res.json(results);
        }
    });
});

// GET barang berdasarkan ID
router.get('/:id', auth, (req, res) => {
    const idBarang = req.params.id;

    db.query(
        'SELECT * FROM barang WHERE id_barang = ?',
        [idBarang],
        (error, results) => {
            if (error) {
                console.error('Error mengambil barang:', error);
                res.status(500).json({
                    message: 'Internal Server Error'
                });
            } else if (results.length === 0) {
                res.status(404).json({
                    message: 'Barang tidak ditemukan'
                });
            } else {
                res.json(results[0]);
            }
        }
    );
});


// PUT mengubah data barang
router.put('/:id', auth, cekRole('admin'), (req, res) => {    const idBarang = req.params.id;

    const {
        id_kategori,
        kode_barang,
        nama_barang,
        harga_beli,
        harga_jual,
        stok,
        stok_minimum,
        satuan
    } = req.body;

    db.query(
        `UPDATE barang SET
        id_kategori = ?,
        kode_barang = ?,
        nama_barang = ?,
        harga_beli = ?,
        harga_jual = ?,
        stok = ?,
        stok_minimum = ?,
        satuan = ?
        WHERE id_barang = ?`,
        [
            id_kategori,
            kode_barang,
            nama_barang,
            harga_beli,
            harga_jual,
            stok,
            stok_minimum,
            satuan,
            idBarang
        ],
        (error, results) => {
            if (error) {
                console.error('Error mengubah barang:', error);
                res.status(500).json({
                    message: 'Internal Server Error'
                });
            } else if (results.affectedRows === 0) {
                res.status(404).json({
                    message: 'Barang tidak ditemukan'
                });
            } else {
                res.json({
                    message: 'Data barang berhasil diubah'
                });
            }
        }
    );
});

// POST menambahkan data barang
router.post('/', auth, cekRole('admin'), ValidasiProduk, (req, res) => {
    const {
        id_kategori,
        kode_barang,
        nama_barang,
        harga_beli,
        harga_jual,
        stok,
        stok_minimum,
        satuan
    } = req.body;

    const sql = `INSERT INTO barang
    (id_kategori, kode_barang, nama_barang, harga_beli,
    harga_jual, stok, stok_minimum, satuan)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [
        id_kategori,
        kode_barang,
        nama_barang,
        harga_beli,
        harga_jual,
        stok,
        stok_minimum,
        satuan
    ], (error, results) => {
        if (error) {
            console.error('Error menambahkan barang:', error);
            return res.status(500).json({
                message: 'Gagal menambahkan barang'
            });
        }

        res.status(201).json({
            message: 'Barang berhasil ditambahkan',
            id_barang: results.insertId
        });
    });
});

// DELETE menghapus data barang
router.delete('/:id', auth, cekRole('admin'), (req, res) => {
    const idBarang = req.params.id;

    db.query(
        'DELETE FROM barang WHERE id_barang = ?',
        [idBarang],
        (error, results) => {
            if (error) {
                console.error('Error menghapus barang:', error);
                return res.status(500).json({
                    message: 'Gagal menghapus barang'
                });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({
                    message: 'Barang tidak ditemukan'
                });
            }

            res.json({
                message: 'Barang berhasil dihapus'
            });
        }
    );
});

module.exports = router;