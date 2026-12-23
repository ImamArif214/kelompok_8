const db = require('../models/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = (req, res) => {
    const { username, password } = req.body;

    // Memeriksa apakah username dan password diisi
    if (!username || !password) {
        return res.status(400).json({
            message: 'Username dan password wajib diisi'
        });
    }

    // Mencari pengguna berdasarkan username
    const sql = 'SELECT * FROM users WHERE username = ?';

    db.query(sql, [username], async (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Terjadi kesalahan server'
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: 'Username atau password salah'
            });
        }

        const user = results[0];

        // Memeriksa password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'Username atau password salah'
            });
        }

        // Membuat token JWT
        const token = jwt.sign(
            {
                id_user: user.id_user,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Login berhasil',
            token: token,
            user: {
                id_user: user.id_user,
                nama: user.nama,
                username: user.username,
                role: user.role
            }
        });
    });
};

module.exports = { login };