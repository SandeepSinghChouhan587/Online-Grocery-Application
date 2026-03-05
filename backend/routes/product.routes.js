const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const { addProduct, getProducts, getSingleProduct, updateProductStock,getInStockProducts } = require('../controllers/product.controller.js');
const { authSeller } = require('../middleware/authSeller');



router.post('/add-product',authSeller,upload.array("images",4), addProduct);
router.get('/list', getProducts);
router.get('/user/list', getInStockProducts);
router.get('/id', getSingleProduct);
router.post('/stock', authSeller, updateProductStock);


module.exports = router