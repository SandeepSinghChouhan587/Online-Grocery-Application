const express = require('express');
const { authUser } = require('../middleware/authUser');
const { addAddress, getAddress } = require('../controllers/address.controller');
const router = express.Router();

router.post("/add",authUser,addAddress);
router.post("/user",authUser,getAddress);


module.exports = router;