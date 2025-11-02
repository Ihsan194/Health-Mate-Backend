import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bloodPressure: { type: String },
    sugarLevel: { type: String },
    weight: { type: String },
    notes: { type: String },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Vital", vitalSchema);
