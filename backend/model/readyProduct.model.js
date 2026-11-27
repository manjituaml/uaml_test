import mongoose from "mongoose";

const readySchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "PurchaseOrder" },
    quantity: { type: Number, required: true },
    itemType: {
      type: String,
      enum: ["Domestic", "Export"],
      default: "Domestic",
    },
    readyBoxSize: { type: String },
    noOfPackage: { type: String },
    grossWeight: { type: Number },
  },
  { timestamps: true },
);

export default mongoose.model("Ready", readySchema);
