const Product = require("../models/product.model.js");
const cloudinary = require("cloudinary");

// add products /api/product/add-product
const addProduct = async (req, res) => {
    try {
        const { name, description, price, offerPrice, category } = req.body;
        const images = req.files;

        let imageUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, {
                    resource_type: "image",
                });
                return result.secure_url;
            })
        );
        await Product.create({
            name,
            description,
            price,
            offerPrice,
            category,
            image: imageUrl,
        });

        res.status(200).json({ message: "Product added successfully" });
    } catch (error) {
        res
            .status(500)
            .json({ message: "inernal server error", error: error.messsage });
    }
};

//get products api/product/list
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({}).sort({ createdAr: -1 });
        res.status(200).json({ products, success: true });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.messsage });
    }
};

//get single product: api/product/id
const getSingleProduct = async (req, res) => {
    const { id } = req.body;
    try {
        const singleProduct = await Product.findById(id);
        if (!singleProduct) {
            res.statusq(404).json({ message: "product not found", success: false });
        }
        res.status(200).json({ singleProduct, success: true });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.messsage });
    }
};

//change stock :/api/product/stock
const changeStock = async (req, res) => {
    try {
        const { id, inStock } = req.body;
        const product = await Product.findByIdAndUpdate(
            id,
            { inStock },
            { new: true }
        );
        if (!product) {
            res.statusq(404).json({ message: "product not found", success: false });
        }
        res.status(200).json({ message: "product updated successfully", success: true });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.messsage });
    }
};

module.exports = { addProduct, getProducts, getSingleProduct, changeStock };
