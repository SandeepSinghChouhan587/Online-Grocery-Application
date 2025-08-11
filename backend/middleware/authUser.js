const JWT = require('jsonwebtoken');

const authUser = (req, res, next) => {
    try {
        const {token} = req.cookies;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized", succes: false });
        }
        const decoded = JWT.verify(token, process.env.JWT_SECRET);
        req.user = decoded.id;
        next();
    } catch (error) {
      //  console.error("Authentication error", error);
        return res.status(401).json({ message: "Unauthorized", success: false })
    }
}

module.exports = {authUser}