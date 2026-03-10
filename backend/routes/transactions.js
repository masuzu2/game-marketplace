import { Router } from "express";
import Transaction from "../models/Transaction.js";
import Listing from "../models/Listing.js";
import User from "../models/User.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

// POST /api/transactions/buy
router.post("/buy", authMiddleware, async (req, res) => {
  try {
    const { listingId } = req.body;
    const listing = await Listing.findById(listingId);

    if (!listing) return res.status(404).json({ error: "Listing not found" });
    if (listing.status !== "approved") return res.status(400).json({ error: "Listing not available" });
    if (listing.sellerId.toString() === req.user._id.toString()) {
      return res.status(400).json({ error: "Cannot buy your own listing" });
    }

    const transaction = await Transaction.create({
      buyerId: req.user._id,
      sellerId: listing.sellerId,
      listingId: listing._id,
      price: listing.price,
    });

    listing.status = "sold";
    await listing.save();

    await User.findByIdAndUpdate(listing.sellerId, { $inc: { totalSales: 1 } });

    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ error: "Purchase failed" });
  }
});

// GET /api/transactions/purchases
router.get("/purchases", authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ buyerId: req.user._id })
      .sort({ createdAt: -1 })
      .populate("listingId")
      .populate("sellerId", "username avatar");
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch purchases" });
  }
});

// GET /api/transactions/sales
router.get("/sales", authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ sellerId: req.user._id })
      .sort({ createdAt: -1 })
      .populate("listingId")
      .populate("buyerId", "username avatar");
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch sales" });
  }
});

export default router;
