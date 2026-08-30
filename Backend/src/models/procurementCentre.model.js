const mongoose = require("mongoose");

const procurementCentreSchema = new mongoose.Schema(
  {
    centreCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    village: {
      type: String,
      required: true,
      trim: true,
    },

    district: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      latitude: {
        type: Number,
        required: true,
      },

      longitude: {
        type: Number,
        required: true,
      },
    },

    // Number of farmers that can be processed in one day
    dailyCapacity: {
      type: Number,
      required: true,
      min: 1,
    },

    // Number of active procurement counters
    totalCounters: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },

    workingHours: {
      start: {
        type: String,
        required: true,
        default: "09:00",
      },

      end: {
        type: String,
        required: true,
        default: "17:00",
      },
    },

    supportedCrops: [
      {
        type: String,
        trim: true,
      },
    ],

    averageProcessingTime: {
      type: Number,
      default: 10,
      min: 1,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "ProcurementCentre",
  procurementCentreSchema
);
