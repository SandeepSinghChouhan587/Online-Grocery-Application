const express = require('express');
const { authUser } = require('../middleware/authUser');
const {placeOrderCOD, getUserOrders, getAllOrders} = require('../controllers/order.controller');
const { authSeller } = require('../middleware/authSeller');
const router = express.Router();

router.post("/cod",authUser,placeOrderCOD);
router.post("/user",authUser,getUserOrders);
router.post("/cod",authSeller,getAllOrders);

module.exports = router;
