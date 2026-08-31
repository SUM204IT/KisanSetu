const mongoose = require("mongoose");

const procurementCentreSchema = new mongoose.Schema(
  {
    centreId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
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

    supportedCrops: {
      type: [String],
      required: true,
    },

    dailyCapacity: {
      type: Number,
      required: true,
      min: 1,
    },

    totalCounters: {
      type: Number,
      required: true,
      min: 1,
    },

    openingTime: {
      type: String,
      required: true,
    },

    closingTime: {
      type: String,
      required: true,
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