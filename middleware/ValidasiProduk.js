
module.exports = (req, res, next) => {
    const { nama_barang, harga_jual } = req.body;

    if (!nama_barang || !harga_jual) {
        return res.status(400).json({
            message: 'Nama barang dan harga jual wajib diisi'
        });
    }

    next();
};
