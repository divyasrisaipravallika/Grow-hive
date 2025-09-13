const express = require("express");
const router = express.Router();
const {
  toggleBookmark,
  getUserBookmarks,
  getUsersByDomain,
} = require("../controllers/bookmarkcontroller");

// Toggle domain bookmark for a user
router.post("/toggle", toggleBookmark);

// Get all bookmarked domains for a user
router.get("/user/:userId", getUserBookmarks);

// Get all users who bookmarked a specific domain
router.get("/domain/:domain", getUsersByDomain);

module.exports = router;
