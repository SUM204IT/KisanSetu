const mongoose = require("mongoose");

const operatorSchema = new mongoose.Schema(
  {
    operatorId: {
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

    mobile: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    assignedCentre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProcurementCentre",
      required: true,
    },

    role: {
      type: String,
      enum: ["Operator"],
      default: "Operator",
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

module.exports = mongoose.model("Operator", operatorSchema);