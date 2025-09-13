const Bookmark = require("../models/bookmarks");

// Toggle bookmark (add/remove)
exports.toggleBookmark = async (req, res) => {
  const { userId, domain } = req.body;

  if (!userId || !domain) {
    return res.status(400).json({ message: "userId and domain are required" });
  }

  try {
    // Find the bookmark doc for the user
    let bookmark = await Bookmark.findOne({ userId });

    let bookmarked = false;

    if (!bookmark) {
      // Create a new bookmark record
      bookmark = new Bookmark({
        userId,
        bookmarkedDomains: [domain],
      });
      bookmarked = true;
    } else {
      const index = bookmark.bookmarkedDomains.indexOf(domain);

      if (index > -1) {
        // Domain already bookmarked → remove it
        bookmark.bookmarkedDomains.splice(index, 1);
        bookmarked = false;
      } else {
        // Add new bookmark
        bookmark.bookmarkedDomains.push(domain);
        bookmarked = true;
      }
    }

    await bookmark.save();

    res.json({
      success: true,
      bookmarked,
      bookmarkedDomains: bookmark.bookmarkedDomains,
    });
  } catch (err) {
    console.error("Toggle error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all bookmarked domains for a user
exports.getUserBookmarks = async (req, res) => {
  try {
    const bookmark = await Bookmark.findOne({ userId: req.params.userId });
    res.json({
      success: true,
      bookmarkedDomains: bookmark?.bookmarkedDomains || [],
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookmarks" });
  }
};

// Get all users who bookmarked a domain
exports.getUsersByDomain = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({
      bookmarkedDomains: req.params.domain,
    }).populate("userId", "name email profileImageUrl");

    res.json({
      success: true,
      users: bookmarks.map((b) => ({
        id: b.userId._id,
        name: b.userId.name,
        email: b.userId.email,
        profileImageUrl: b.userId.profileImageUrl,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};
