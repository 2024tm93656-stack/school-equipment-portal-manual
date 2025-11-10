import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: "General" },
  condition: { type: String, default: "Good" },
  quantity: { type: Number, required: true, default: 1 },
  availableQty: { type: Number, required: true, default: 1 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Equipment", equipmentSchema);
