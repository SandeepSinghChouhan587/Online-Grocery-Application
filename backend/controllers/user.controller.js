const bcrypt = require('bcryptjs');
const JWT = require('jsonwebtoken');
const User = require('../models/user.model.js');

//register controller

const registerController = async (req, res) => {
   const { name, email, password } = req.body;
   try {
      if (!name || !email || !password) {
         return res.status(400).json({ message: 'All fields are required', success: false });
      }
      if (name.includes("!@#$%^&*)>?/,")) {
         return res.status(400).json({ message: 'name should not contain special caractors', success: false });
      }

      const checkUser = await User.findOne({ email });
      if (checkUser) {
         return res.status(400).json({ message: 'User Already exists!', success: false });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
         name,
         email,
         "password": hashedPassword
      })
      const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      res.cookie("token", token, {
         httpOnly: true,
         secure: process.env.NODE_ENV === "production", //use secure cookies in production
         sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict", //helps prevent CSRF attacks
         maxAge: 7 * 24 * 60 * 60 * 1000 //7days
      });
      res.json({
         message: 'User registered successfully',
         success: true,
         user: {
            name: user.name,
            email: user.email
         }
      });
   }
   catch (error) {
      return res.status(500).json({data:{ msg: 'server error', err: error}, success: false })
   }
}

//login controller

const loginController = async (req, res) => {
   try {
   const { email, password } = req.body;
   if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required', success: false });
   }

   const user = await User.findOne({ email });
   if (!user) {
      return res.status(400).json({ message: 'Incorrect email please enter valid email', success: false });
   }

   const isMatched = await bcrypt.compare(password, user.password);
   if (!isMatched) {
      return res.status(400).json({ message: 'Invalid password!', success: false });
   }
   const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
   res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", //use secure cookies in production
      sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict", //helps prevent CSRF attacks
      maxAge: 7 * 24 * 60 * 60 * 1000 //7days
   });
   res.json({
      message: 'User logedIn successfully',
      success: true,
      user: {
         name: user.name,
         email: user.email
      }
   });
    } catch (error) {
       return res.status(500).json({data:{ msg: 'server error', err: error}, success: false })
   }
}

const logOut = async (req, res) => {
   try {
      res.clearCookie("token", {
         httpOnly: true,
         secure: process.env.NODE_ENV === "production", //use secure cookies in production
         sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict", //helps prevent CSRF attacks
         maxAge: 7 * 24 * 60 * 60 * 1000 //7days
      });
      res.status(201).json({ message: 'user logged out successfully', success: true });
   } catch (error) {
      console.log(error);
      res.status(500).json({ message: "server error", error })
   }
}

const isAuthUser = async (req, res) => {
   try {
      const userId = req.user;

      if (!userId) {
         return res.status(401).json({ message: "Unauthorized", success: false });
      }
      const user = await User.findById(userId).select("-password");
      res.json({
         success: true,
         user,
      });
   } catch (error) {
      console.log(error);
      res.status(500).json({ message: "server error" });
   }
}

module.exports = { registerController, loginController, logOut, isAuthUser }
