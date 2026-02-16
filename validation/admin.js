const { body } = require("express-validator");

const adminValidation = [
  body("email")
    .trim()                
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format") 
    .normalizeEmail(),      

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long") 
];

module.exports = adminValidation;