const { body, param, validationResult } = require("express-validator");

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation Error",
      errors: errors.array(),
    });
  }
  next();
};

// Validation rules for profile creation (for future use)
const validateProfileCreation = [
  body("name").isLength({ min: 1 }).withMessage("Name is required").trim(),
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),
  body("age")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Age must be a positive integer"),
  body("bio")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Bio must be less than 500 characters")
    .trim(),
  handleValidationErrors,
];

// Validation for profile ID
const validateProfileId = [
  param("id").isMongoId().withMessage("Invalid profile ID"),
  handleValidationErrors,
];

module.exports = {
  validateProfileCreation,
  validateProfileId,
};
