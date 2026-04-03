const Profile = require("../models/Profile");

// Get all profiles
const getAllProfiles = async (req, res, next) => {
  const profiles = await Profile.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, data: profiles });
};

// Get profile by ID
const getProfileById = async (req, res, next) => {
  const profile = await Profile.findById(req.params.id);
  if (!profile) {
    return res
      .status(404)
      .json({ success: false, message: "Profile not found" });
  }
  res.status(200).json({ success: true, data: profile });
};

const updateProfile = async (req, res, next) => {
  const { id } = req.params;
  const updates = req.body;

  const profile = await Profile.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!profile) {
    return res
      .status(404)
      .json({ success: false, message: "Profile not found" });
  }

  res.status(200).json({ success: true, data: profile });
};

const deleteProfile = async (req, res, next) => {
  const { id } = req.params;
  const profile = await Profile.findByIdAndDelete(id);
  if (!profile) {
    return res
      .status(404)
      .json({ success: false, message: "Profile not found" });
  }
  res.status(204).json({ success: true, data: null });
};

// Create a new profile
const createProfile = async (req, res) => {
  try {
    const profile = await Profile.create(req.body);
    res.status(201).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((e) => ({
        path: e.path,
        msg: e.message,
      }));

      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors,
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ path: "email", msg: "Email already exists" }],
      });
    }

    res.status(400).json({
      success: false,
      message: "Validation Error",
      error: error.message,
    });
  }
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};
