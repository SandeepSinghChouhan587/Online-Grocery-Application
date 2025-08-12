const express = require("express");
const router = express.Router();
const {updateCart} = require('../controllers/cart.controller');
const {authUser} = require('../middleware/authUser');

router.post('/update',authUser,updateCart);

module.exports = router