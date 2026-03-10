import { Router } from "express";
import { body } from "express-validator";
import Message from "../models/Message.js";
import User from "../models/User.js";
import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

// GET /api/messages/conversations - List all conversations
router.get("/conversations", authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const messages = await Message.aggregate([
      {
        $match: {
          $or: [{ senderId: req.user._id }, { receiverId: req.user._id }],
        },
      },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$conversationId",
          lastMessage: { $first: "$$ROOT" },
          unread: {
            $sum: {
              $cond: [
                { $and: [{ $eq: ["$receiverId", req.user._id] }, { $eq: ["$read", false] }] },
                1,
                0,
              ],
            },
          },
        },
      },
      { $sort: { "lastMessage.createdAt": -1 } },
    ]);

    // Populate other user info
    const conversations = await Promise.all(
      messages.map(async (conv) => {
        const otherUserId =
          conv.lastMessage.senderId.toString() === userId
            ? conv.lastMessage.receiverId
            : conv.lastMessage.senderId;
        const otherUser = await User.findById(otherUserId).select("username avatar isVerified");
        return {
          conversationId: conv._id,
          lastMessage: conv.lastMessage,
          unread: conv.unread,
          otherUser,
        };
      })
    );

    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch conversations" });
  }
});

// GET /api/messages/:userId - Get messages with a specific user
router.get("/:userId", authMiddleware, async (req, res) => {
  try {
    const conversationId = Message.getConversationId(req.user._id.toString(), req.params.userId);
    const { page = 1, limit = 50 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const messages = await Message.find({ conversationId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    // Mark messages as read
    await Message.updateMany(
      { conversationId, receiverId: req.user._id, read: false },
      { read: true }
    );

    res.json(messages.reverse());
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// POST /api/messages
router.post(
  "/",
  authMiddleware,
  [body("receiverId").isMongoId(), body("text").trim().notEmpty().isLength({ max: 2000 })],
  validate,
  async (req, res) => {
    try {
      const { receiverId, text } = req.body;

      if (receiverId === req.user._id.toString()) {
        return res.status(400).json({ error: "Cannot message yourself" });
      }

      // Check if blocked
      const receiver = await User.findById(receiverId);
      if (!receiver) return res.status(404).json({ error: "User not found" });
      if (receiver.blockedUsers.includes(req.user._id)) {
        return res.status(403).json({ error: "You are blocked by this user" });
      }

      const conversationId = Message.getConversationId(req.user._id.toString(), receiverId);

      const message = await Message.create({
        senderId: req.user._id,
        receiverId,
        text,
        conversationId,
      });

      res.status(201).json(message);
    } catch (err) {
      res.status(500).json({ error: "Failed to send message" });
    }
  }
);

export default router;
