const bcrypt = require('bcryptjs');
const JWT = require('jsonwebtoken');

const sellerLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (
            email === process.env.SELLER_EMAIL &&
            password === process.env.SELLER_PASSWORD
        ) {
            const token = JWT.sign({ email }, process.env.JWT_SECRET, {
                expiresIn: "7d",
            });
            res.cookie("sellerToken", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production", //use secure cookies in production
                sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict", //helps prevent CSRF attacks
                maxAge: 7 * 24 * 60 * 60 * 1000 //7days
            });
            res.status(200).json({ message: "Login succesful", success: true });
        }else{
            res.status(200).json({ message: "Invalid Username or Password", success: false });
        }
    } catch (error) {
        console.log("Error in seller login ", error)
        res.status(500).json({ message: "server error", success: false })
    }
}


const sellerLogout = async (req, res) => {
    try {
        res.clearCookie("sellerToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", //use secure cookies in production
            sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict", //helps prevent CSRF attacks
            maxAge: 7 * 24 * 60 * 60 * 1000 //7days
        });
        res.status(201).json({ message: 'seller logged out successfully', success: true });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error", error })
    }
}

const isAuthSeller = (req, res) => {
    try {
        res.status(200).json({
            success: true,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error", error })
    }
}

module.exports = { sellerLogin, sellerLogout, isAuthSeller }