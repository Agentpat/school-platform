const express = require("express");

const {
  createSchool,
  getSchools,
  getMySchool,
  updateSchool,
} = require("../controllers/schoolController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public
router.post("/", createSchool);

router.get("/", getSchools);

// Protected Dashboard Routes

router.get("/me", protect, getMySchool);

router.put("/me", protect, updateSchool);

module.exports = router;
