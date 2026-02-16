const expres = require("express");
const router = expres.Router();
const { login, register }  = require("../controllers/authController")
const adminValidation = require("../validation/admin");
const errorMessage = require("../middlewares/errorMessage");

router.post('/register', adminValidation, errorMessage, register)
router.post('/login', adminValidation, errorMessage, login)


module.exports = router;