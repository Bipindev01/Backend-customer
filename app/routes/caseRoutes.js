const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  createCase,
  getCases,
  updateCase
} = require("../controllers/caseController");

router.post("/", protect, createCase);
router.get("/", protect, getCases);
router.patch("/:id", protect, updateCase);

module.exports = router;