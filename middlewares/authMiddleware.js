const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const authMiddleware = (req, res, next) => {
  const token = req.cookies.jwt;
  if (token) {
    jwt.verify(token, process.env.JWT_SECRET_KEY, async (err, decodedToken) => {
      if (err) {
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
      } else {
        const admin = await Admin.findById(decodedToken.id);
        if (!admin) {
          return res
            .status(401)
            .json({ message: "Unauthorized: Admin not found" });
        }
        req.admin = admin;
        next();
      }
    });
  } else {
    return res.status(400).json({ message: "Please provide a token" });
  }
};

module.exports = authMiddleware;
