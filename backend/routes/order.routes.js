const express = require('express');
const { authUser } = require('../middleware/authUser');
const {placeOrderCOD, getUserOrders, getAllOrders} = require('../controllers/order.controller');
const { authSeller } = require('../middleware/authSeller');
const router = express.Router();

router.post("/placeOrder",authUser,placeOrderCOD);
router.post("/user",authUser,getUserOrders);
router.post("/seller",authSeller,getAllOrders);

module.exports = router;
