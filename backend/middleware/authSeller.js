const JWT = require('jsonwebtoken');

const authSeller = (req, res, next) => {
    try {
        const {sellerToken} = req.cookies;
        if (!sellerToken) {
            return res.status(401).json({ message: "Unauthorized", succes: false });
        }
        const decoded = JWT.verify(sellerToken, process.env.JWT_SECRET);
        if(decoded.email === process.env.SELLER_EMAIL){
                  next();
        }
    } catch (error) {
      //  console.error("Authentication error", error);
        return res.status(401).json({ message: "Unauthorized", success: false })
    }
}

module.exports = {authSeller}