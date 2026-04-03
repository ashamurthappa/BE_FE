const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
} = profileController;
const {
  validateProfileId,
  validateProfileCreation,
} = require("../middlewares/validation");

// Routes
router.get("/", getAllProfiles);
router.get("/:id", validateProfileId, getProfileById);
router.post("/", validateProfileCreation, createProfile);
router.put("/:id", validateProfileId, updateProfile);
router.delete("/:id", validateProfileId, deleteProfile);

module.exports = router;
