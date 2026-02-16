const { body } = require("express-validator");

const projectValidation = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ max: 100 }).withMessage("Title is too long"),

  body("description")
    .trim()
    .notEmpty().withMessage("Description is required"),

  body("tags")
    .isArray({ min: 1 }).withMessage("Tags must be an array and contain at least one tag"),

  body("category")
    .trim()
    .notEmpty().withMessage("Category is required"),

  body("image")
    .trim()
    .notEmpty().withMessage("Image URL is required"),

  body("demo_link")
    .trim()
    .notEmpty().withMessage("Demo link is required")
    .isURL().withMessage("Invalid Demo URL format"),

  body("github_link")
    .trim()
    .notEmpty().withMessage("GitHub link is required")
    .isURL().withMessage("Invalid GitHub URL format"),
];

module.exports = projectValidation;