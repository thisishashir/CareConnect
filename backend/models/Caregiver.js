import mongoose from "mongoose";

const caregiverSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    qualification: String,
    experience: Number,
    languages: [String],
    specializations: [String],
    certifications: [String],
    bio: String,
    photo: String,
    pricePerDay: { type: Number, default: 1500 },
    availability: {
      type: String,
      enum: ["Available", "Busy"],
      default: "Available"
    },
    verified: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: 4.5
    },
    reviewCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Caregiver", caregiverSchema);
