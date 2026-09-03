const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true,
    },

    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      default: null,
    },

    type: {
      type: String,
      enum: [
        "booking_confirmed",
        "check_in",
        "turn_called",
        "procurement_completed",
        "general",
      ],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

notificationSchema.index({ farmer: 1, createdAt: -1 });
notificationSchema.index({ farmer: 1, isRead: 1 });

module.exports = mongoose.model("Notification", notificationSchema);