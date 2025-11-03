const express = require("express");
const router = express.Router();
const {
  createCV,
  getUserCVs,
  getCVById,
  updateCV,
  deleteCV,
} = require("../controllers/cv-controller");

// Create new CV
router.post("/", createCV);

// Get all CVs for a user
router.get("/user/:userId", getUserCVs);

// Get a single CV
router.get("/:id", getCVById);

//  Update CV
router.put("/:id", updateCV);

// Delete CV
router.delete("/:id", deleteCV);

module.exports = router;
