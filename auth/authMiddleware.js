const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: 'Token tidak ditemukan, silakan login'
        });
    }

    const bearerToken = token.split(' ')[1];

    jwt.verify(bearerToken, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                message: 'Token tidak valid atau sudah kedaluwarsa'
            });
        }

        req.user = decoded;
        next();
    });
};

module.exports = verifyToken;