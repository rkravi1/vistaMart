import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    products: [
      {
        type: mongoose.ObjectId,
        ref: "Products", // ✅ Fix: Referencing correct model name
      },
    ],
    payment: {
      type: Object,
      required: true,
    },
    buyer: {
      type: mongoose.ObjectId,
      ref: "Users",
      required: true,
    },
    status: {
      type: String,
      default: "Not Processed",
      enum: [
        "Not Processed",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ], // ✅ Cleaned enum
    },
  },
  {
    timestamps: true, // ✅ Adds createdAt and updatedAt fields
  }
);

export default mongoose.model("Order", orderSchema);
