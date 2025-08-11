const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const { addProduct, getProducts, getSingleProduct, changeStock } = require('../controllers/product.controller.js');
const { authSeller } = require('../middleware/authSeller');



router.post('/add-product',upload.array("images"),authSeller, addProduct);
router.get('/list', getProducts);
router.get('/id', getSingleProduct);
router.post('/stock', authSeller, changeStock);

module.exports = router