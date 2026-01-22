import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    caregiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Caregiver",
      required: true
    },
    startDate: String,
    duration: Number,
    totalAmount: Number,
    status: {
      type: String,
      enum: ["Active", "Completed", "Cancelled"],
      default: "Active"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
