import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "cancelled", "disputed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

transactionSchema.index({ buyerId: 1 });
transactionSchema.index({ sellerId: 1 });

export default mongoose.model("Transaction", transactionSchema);
