import { Router } from "express";
import { body, query } from "express-validator";
import Listing from "../models/Listing.js";
import User from "../models/User.js";
import { authMiddleware, optionalAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import rateLimit from "express-rate-limit";

const router = Router();

const createLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { error: "Too many listings created, try again later" },
});

// GET /api/listings - Browse all listings
router.get("/", async (req, res) => {
  try {
    const {
      game,
      minPrice,
      maxPrice,
      rank,
      level,
      sort = "newest",
      page = 1,
      limit = 20,
      search,
      status = "approved",
    } = req.query;

    const filter = { status };
    if (game) filter.game = game;
    if (rank) filter.rank = rank;
    if (level) filter.level = { $gte: Number(level) };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$text = { $search: search };
    }

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      popular: { views: -1 },
    };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [listings, total] = await Promise.all([
      Listing.find(filter)
        .sort(sortMap[sort] || sortMap.newest)
        .skip(skip)
        .limit(limitNum)
        .populate("sellerId", "username avatar rating isVerified"),
      Listing.countDocuments(filter),
    ]);

    res.json({
      listings,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch listings" });
  }
});

// GET /api/listings/featured
router.get("/featured", async (req, res) => {
  try {
    const listings = await Listing.find({ status: "approved", featured: true })
      .sort({ createdAt: -1 })
      .limit(8)
      .populate("sellerId", "username avatar rating isVerified");
    res.json(listings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch featured listings" });
  }
});

// GET /api/listings/games - Get list of available games
router.get("/games", async (req, res) => {
  try {
    const games = await Listing.distinct("game", { status: "approved" });
    res.json(games);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch games" });
  }
});

// GET /api/listings/:id
router.get("/:id", optionalAuth, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate(
      "sellerId",
      "username avatar rating totalReviews totalSales isVerified createdAt"
    );

    if (!listing) return res.status(404).json({ error: "Listing not found" });

    // Increment views
    listing.views += 1;
    await listing.save();

    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch listing" });
  }
});

// POST /api/listings
router.post(
  "/",
  authMiddleware,
  createLimiter,
  upload.array("images", 6),
  [
    body("game").trim().notEmpty().isLength({ max: 100 }),
    body("title").trim().notEmpty().isLength({ max: 120 }),
    body("rank").optional().trim(),
    body("level").optional().isInt({ min: 1 }),
    body("price").isFloat({ min: 0.01 }),
    body("description").trim().notEmpty().isLength({ max: 5000 }),
  ],
  validate,
  async (req, res) => {
    try {
      const { game, title, rank, level, price, description, skins } = req.body;
      const images = req.files ? req.files.map((f) => `/uploads/${f.filename}`) : [];

      const listing = await Listing.create({
        game,
        title,
        rank: rank || "",
        level: level || 1,
        price: Number(price),
        description,
        skins: skins ? JSON.parse(skins) : [],
        images,
        sellerId: req.user._id,
      });

      res.status(201).json(listing);
    } catch (err) {
      res.status(500).json({ error: "Failed to create listing" });
    }
  }
);

// PUT /api/listings/:id
router.put("/:id", authMiddleware, upload.array("images", 6), async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: "Listing not found" });
    if (listing.sellerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Not authorized" });
    }

    const updates = {};
    const fields = ["game", "title", "rank", "level", "price", "description", "skins"];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        updates[field] = field === "skins" ? JSON.parse(req.body[field]) : req.body[field];
      }
    }
    if (req.files && req.files.length > 0) {
      updates.images = req.files.map((f) => `/uploads/${f.filename}`);
    }

    const updated = await Listing.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update listing" });
  }
});

// DELETE /api/listings/:id
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: "Listing not found" });

    if (listing.sellerId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ error: "Not authorized" });
    }

    listing.status = "removed";
    await listing.save();
    res.json({ message: "Listing removed" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete listing" });
  }
});

export default router;
