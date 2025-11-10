import mongoose from "mongoose";

const loanRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  equipment: { type: mongoose.Schema.Types.ObjectId, ref: "Equipment", required: true },
  quantity: { type: Number, default: 1, required: true },
  status: { type: String, enum: ["pending", "approved", "rejected", "returned"], default: "pending" },
  requestDate: { type: Date, default: Date.now },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  approvedAt: Date,
  returnedAt: Date
});

export default mongoose.model("LoanRequest", loanRequestSchema);
