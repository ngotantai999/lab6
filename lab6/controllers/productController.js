const Product = require("../models/productModel");
const { v4: uuidv4 } = require("uuid");

// hiển thị danh sách sản phẩm
exports.index = async(req, res) => {
    const products = await Product.getAll();
    res.render("index", { products });
};

// thêm sản phẩm
exports.create = async(req, res) => {

    let imagePath = "";

    if (req.file) {
        imagePath = "/images/" + req.file.filename;
    }

    const product = {
        id: uuidv4(),
        name: req.body.name,
        price: req.body.price,
        unit_in_stock: req.body.unit_in_stock,
        url_image: imagePath
    };

    await Product.create(product);

    res.redirect("/");
};

// xóa sản phẩm
exports.delete = async(req, res) => {

    const id = req.params.id;

    await Product.delete(id);

    res.redirect("/");
};

// xem chi tiết sản phẩm
exports.detail = async(req, res) => {

    const id = req.params.id;

    const product = await Product.getById(id);

    res.render("detail", { product });

};