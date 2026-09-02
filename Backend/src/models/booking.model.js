const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // Farmer who made the booking
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true,
    },

    // Procurement centre
    centre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProcurementCentre",
      required: true,
    },

    // Selected slot
    slot: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Slot",
      required: true,
    },

    // Procurement date
    date: {
      type: Date,
      required: true,
    },

    // Queue token
    // Example: A001, A002, A003
    token: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    // Crop farmer wants to sell
    crop: {
      type: String,
      required: true,
      enum: ["Wheat", "Rice", "Other"],
    },

    // Quantity farmer expects to bring
    expectedQty: {
      type: Number,
      required: true,
      min: 0,
    },

    // Actual quantity measured at centre
    recordedQty: {
      type: Number,
      default: null,
      min: 0,
    },

    // Booking status
    status: {
      type: String,
      enum: [
        "booked",
        "waiting",
        "called",
        "processing",
        "completed",
        "cancelled",
        "no_show",
      ],
      default: "booked",
    },

    // Farmer checked in at centre
    checkInAt: {
      type: Date,
      default: null,
    },

    // Operator called farmer
    calledAt: {
      type: Date,
      default: null,
    },

    // Procurement started
    processingAt: {
      type: Date,
      default: null,
    },

    // Procurement completed
    completedAt: {
      type: Date,
      default: null,
    },

    // If booking is cancelled
    cancellationReason: {
      type: String,
      default: null,
      trim: true,
    },

    // Operator who processed the farmer
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Operator",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Same token cannot exist twice
// at the same centre on the same date
bookingSchema.index(
  {
    centre: 1,
    date: 1,
    token: 1,
  },
  {
    unique: true,
  }
);

// Useful for operator queue
bookingSchema.index({
  centre: 1,
  date: 1,
  status: 1,
});

// Useful for farmer booking history
bookingSchema.index({
  farmer: 1,
  date: -1,
});

module.exports = mongoose.model("Booking", bookingSchema);