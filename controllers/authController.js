const Admin = require("../models/Admin");
const createToken = require("../utils/createToken");


const authController = {
  register: async (req, res) => {
    try {
      const { email, password } = req.body;
      const admin = await Admin.register(email, password);
      const adminObject = admin.toObject();
      delete adminObject.password;
       const token = await createToken(admin._id);
      res.cookie("jwt", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
      res.json({ message: "Registration successful", admin: adminObject });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const admin = await Admin.login(email, password);
      const adminObject = admin.toObject();
      delete adminObject.password;
      const token = await createToken(admin._id);
      res.cookie("jwt", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
      res.json({ message: "Login successful", admin: adminObject });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  },
  getMe: async (req, res) => {
    try {
      const admin = await Admin.findById(req.admin._id);
      if (!admin) {
        return res.status(404).json({ message: "Admin not found" });
      }
      res.json({ data: admin });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = authController;
