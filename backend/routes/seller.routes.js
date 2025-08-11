const express = require('express');
const router = express.Router();
const { sellerLogin, sellerLogout, isAuthSeller } = require('../controllers/seller.controller.js');
const { authSeller } = require('../middleware/authSeller');


router.post('/login', sellerLogin)
router.get('/is-auth', authSeller, isAuthSeller)
router.get('/logout', authSeller, sellerLogout)


module.exports = router