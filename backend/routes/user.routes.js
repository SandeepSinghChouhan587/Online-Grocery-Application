const express = require('express');
const router = express.Router();
const { loginController, registerController, logOut, isAuthUser } = require('../controllers/user.controller.js');
const { authUser } = require('../middleware/authUser');



router.post('/register', registerController);
router.post('/login', loginController);
router.get('/logout', authUser, logOut);
router.get('/is-auth', authUser, isAuthUser);

module.exports = router