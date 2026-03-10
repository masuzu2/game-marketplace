import { Router } from "express";
import { body } from "express-validator";
import User from "../models/User.js";
import Listing from "../models/Listing.js";
import Review from "../models/Review.js";
import Report from "../models/Report.js";
import { authMiddleware } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";

const router = Router();

// GET /api/users/me
router.get("/me", authMiddleware, async (req, res) => {
  res.json(req.user);
});

// PUT /api/users/me
router.put("/me", authMiddleware, upload.single("avatar"), async (req, res) => {
  try {
    const updates = {};
    if (req.body.username) updates.username = req.body.username;
    if (req.body.bio) updates.bio = req.body.bio;
    if (req.file) updates.avatar = `/uploads/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to update profile" });
  }
});

// GET /api/users/:id - Public profile
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user.toPublicJSON());
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

// GET /api/users/:id/listings
router.get("/:id/listings", async (req, res) => {
  try {
    const listings = await Listing.find({
      sellerId: req.params.id,
      status: "approved",
    }).sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user listings" });
  }
});

// GET /api/users/:id/reviews
router.get("/:id/reviews", async (req, res) => {
  try {
    const reviews = await Review.find({ sellerId: req.params.id })
      .sort({ createdAt: -1 })
      .populate("userId", "username avatar");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

// POST /api/users/:id/reviews
router.post(
  "/:id/reviews",
  authMiddleware,
  [body("rating").isInt({ min: 1, max: 5 }), body("comment").optional().trim().isLength({ max: 1000 })],
  validate,
  async (req, res) => {
    try {
      if (req.params.id === req.user._id.toString()) {
        return res.status(400).json({ error: "Cannot review yourself" });
      }

      const review = await Review.create({
        userId: req.user._id,
        sellerId: req.params.id,
        rating: req.body.rating,
        comment: req.body.comment || "",
        listingId: req.body.listingId,
      });

      // Update seller's average rating
      const allReviews = await Review.find({ sellerId: req.params.id });
      const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
      await User.findByIdAndUpdate(req.params.id, {
        rating: Math.round(avgRating * 10) / 10,
        totalReviews: allReviews.length,
      });

      res.status(201).json(review);
    } catch (err) {
      if (err.code === 11000) {
        return res.status(409).json({ error: "You already reviewed this seller" });
      }
      res.status(500).json({ error: "Failed to create review" });
    }
  }
);

// POST /api/users/favorites/:listingId
router.post("/favorites/:listingId", authMiddleware, async (req, res) => {
  try {
    const user = req.user;
    const listingId = req.params.listingId;
    const index = user.favorites.indexOf(listingId);

    if (index > -1) {
      user.favorites.splice(index, 1);
      await Listing.findByIdAndUpdate(listingId, { $inc: { favorites: -1 } });
    } else {
      user.favorites.push(listingId);
      await Listing.findByIdAndUpdate(listingId, { $inc: { favorites: 1 } });
    }

    await user.save();
    res.json({ favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ error: "Failed to update favorites" });
  }
});

// GET /api/users/me/favorites
router.get("/me/favorites", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: "favorites",
      populate: { path: "sellerId", select: "username avatar rating" },
    });
    res.json(user.favorites);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
});

// POST /api/users/report
router.post(
  "/report",
  authMiddleware,
  [
    body("targetType").isIn(["listing", "user"]),
    body("targetId").isMongoId(),
    body("reason").trim().notEmpty().isLength({ max: 500 }),
  ],
  validate,
  async (req, res) => {
    try {
      const report = await Report.create({
        reporterId: req.user._id,
        ...req.body,
      });
      res.status(201).json({ message: "Report submitted" });
    } catch (err) {
      res.status(500).json({ error: "Failed to submit report" });
    }
  }
);

// POST /api/users/block/:userId
router.post("/block/:userId", authMiddleware, async (req, res) => {
  try {
    const user = req.user;
    const targetId = req.params.userId;
    const index = user.blockedUsers.indexOf(targetId);

    if (index > -1) {
      user.blockedUsers.splice(index, 1);
    } else {
      user.blockedUsers.push(targetId);
    }

    await user.save();
    res.json({ blocked: index === -1 });
  } catch (err) {
    res.status(500).json({ error: "Failed to update block list" });
  }
});

export default router;
