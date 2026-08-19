const express = require('express');
const uploadImg = require('../middlewares/uploadMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const errorMessage = require('../middlewares/errorMessage');
const { upload } = require('../controllers/uploadController');
const { check } = require('express-validator');

const router = express.Router();

router.post('/upload', authMiddleware, uploadImg.single('image'), check("image").custom((value, { req }) => {
    if (!req.file) {
      throw new Error("Image is required");
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(req.file.mimetype)) {
      throw new Error("Only JPEG, PNG and WEBP images are allowed");
    }

    return true;
  }),
  errorMessage, upload)

module.exports = router;