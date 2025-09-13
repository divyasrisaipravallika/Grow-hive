const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bookmarkedDomains: {
    type: [String], // Array of domain names (e.g., ["Web Development", "AI"])
    default: [],
  },
});

bookmarkSchema.index({ userId: 1 }, { unique: true }); // One document per user

module.exports = mongoose.model("Bookmark", bookmarkSchema);
