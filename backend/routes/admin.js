import { Router } from "express";
import User from "../models/User.js";
import Listing from "../models/Listing.js";
import Transaction from "../models/Transaction.js";
import Report from "../models/Report.js";
import { authMiddleware, adminMiddleware } from "../middleware/auth.js";

const router = Router();

router.use(authMiddleware, adminMiddleware);

// GET /api/admin/stats
router.get("/stats", async (req, res) => {
  try {
    const [users, listings, transactions, pendingReports] = await Promise.all([
      User.countDocuments(),
      Listing.countDocuments(),
      Transaction.countDocuments(),
      Report.countDocuments({ status: "pending" }),
    ]);
    const revenue = await Transaction.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$price" } } },
    ]);
    res.json({
      users,
      listings,
      transactions,
      pendingReports,
      revenue: revenue[0]?.total || 0,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// GET /api/admin/users
router.get("/users", async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const filter = {};
    if (search) {
      filter.$or = [
        { username: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    const [users, total] = await Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit)),
      User.countDocuments(filter),
    ]);
    res.json({ users, total, pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// PUT /api/admin/users/:id/ban
router.put("/users/:id/ban", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBanned: req.body.ban },
      { new: true }
    );
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ message: req.body.ban ? "User banned" : "User unbanned", user });
  } catch (err) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

// GET /api/admin/listings
router.get("/listings", async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const [listings, total] = await Promise.all([
      Listing.find(filter)
        .sort({ createdAt: -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit))
        .populate("sellerId", "username email"),
      Listing.countDocuments(filter),
    ]);
    res.json({ listings, total, pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch listings" });
  }
});

// PUT /api/admin/listings/:id/approve
router.put("/listings/:id/approve", async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!listing) return res.status(404).json({ error: "Listing not found" });
    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: "Failed to update listing" });
  }
});

// DELETE /api/admin/listings/:id
router.delete("/listings/:id", async (req, res) => {
  try {
    await Listing.findByIdAndUpdate(req.params.id, { status: "removed" });
    res.json({ message: "Listing removed" });
  } catch (err) {
    res.status(500).json({ error: "Failed to remove listing" });
  }
});

// GET /api/admin/reports
router.get("/reports", async (req, res) => {
  try {
    const { page = 1, limit = 20, status = "pending" } = req.query;
    const filter = { status };
    const [reports, total] = await Promise.all([
      Report.find(filter)
        .sort({ createdAt: -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit))
        .populate("reporterId", "username"),
      Report.countDocuments(filter),
    ]);
    res.json({ reports, total, pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});

// PUT /api/admin/reports/:id
router.put("/reports/:id", async (req, res) => {
  try {
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: "Failed to update report" });
  }
});

// GET /api/admin/transactions
router.get("/transactions", async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const [transactions, total] = await Promise.all([
      Transaction.find()
        .sort({ createdAt: -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit))
        .populate("buyerId", "username")
        .populate("sellerId", "username")
        .populate("listingId", "title game price"),
      Transaction.countDocuments(),
    ]);
    res.json({ transactions, total, pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});

export default router;
