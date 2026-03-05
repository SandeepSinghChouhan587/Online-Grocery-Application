
const Product = require("../models/product.model");

const addProduct = async (req, res) => {
  try {

    const { name, description, price, offerPrice, category } = req.body;

    if (!name || !description || !price || !offerPrice || !category) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Images are required",
      });
    }

    // ✅ Extract S3 URLs (already uploaded)
    const imageUrls = req.files.map(file => file.location);

    const product = await Product.create({
      name,
      description,
      price,
      offerPrice,
      category,
      image: imageUrls, // array of S3 URLs
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });

  } catch (error) {
    console.error("ADD PRODUCT ERROR 🔥:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


//get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
   
    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

//get inStock products

const getInStockProducts = async (req, res) => {
  try {
    const products = await Product.find({ inStock: true}).sort({ createdAt: -1 });
    products.forEach(element => {
      console.log(element.name)
    });
    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

//update instock producuts
const updateProductStock = async (req, res) => {
  try {
    const { id } = req.body;
    const { inStock } = req.body;
    console.log(id);
    console.log(inStock);
    await Product.findByIdAndUpdate(id, { inStock:inStock });

    res.status(200).json({
      success: true,
      message: "Stock status updated",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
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



module.exports = { addProduct, getProducts, getSingleProduct,updateProductStock,getInStockProducts };
