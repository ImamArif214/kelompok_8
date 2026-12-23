module.exports = (req, res, next) => {
    const { nama_barang, harga_beli, harga_jual, stok, stok_minimum } = req.body;

    // Validasi data wajib
    if (
        !nama_barang ||
        harga_jual === undefined ||
        harga_jual === null ||
        harga_jual === ''
    ) {
        return res.status(400).json({
            message: 'Nama barang dan harga jual wajib diisi'
        });
    }

    // Validasi harga harus berupa angka
    if (isNaN(harga_beli) || isNaN(harga_jual)) {
        return res.status(400).json({
            message: 'Harga harus berupa angka'
        });
    }

    // Validasi harga tidak boleh negatif
    if (Number(harga_beli) < 0 || Number(harga_jual) < 0) {
        return res.status(400).json({
            message: 'Harga beli dan harga jual tidak boleh negatif'
        });
    }

    // Validasi stok tidak boleh negatif
    if (Number(stok) < 0 || Number(stok_minimum) < 0) {
        return res.status(400).json({
            message: 'Stok dan stok minimum tidak boleh negatif'
        });
    }

    next();
};