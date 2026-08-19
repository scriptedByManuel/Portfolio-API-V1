const expres = require("express");
const router = expres.Router();
const { login, register, getMe } = require("../controllers/authController");
const adminValidation = require("../validation/admin");
const errorMessage = require("../middlewares/errorMessage");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/me", authMiddleware, getMe);
router.post('/register', adminValidation, errorMessage, register)
router.post('/login', adminValidation, errorMessage, login)


module.exports = router;