const mongoose = require("mongoose");
const { createNotification } = require("../services/notification.service");

const Operator = require("../models/operator.model");
const ProcurementCentre = require("../models/procurementCentre.model");
const Booking = require("../models/booking.model");
const Slot = require("../models/slot.model");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const getDayRange = () => {
  const now = new Date();

  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

const operatorLogin = async (req, res) => {
  try {
    // Fetch details
    const { operatorId, password } = req.body;
    
    // Validate input
    if (!operatorId || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide all the details.",
        });
    }
    
    // Check operator exists
    const operator = await Operator.findOne({ operatorId })
                                    .select("+password");
    
    if (!operator) {
        return res.status(404).json({
            success: false,
            message: "Operator not found.",
        });
    }
    
    // Check if operator is active
    if (!operator.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive. Please contact admin.",
      });
    }

    // Verify password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      operator.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password.",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: operator._id,
        operatorId: operator.operatorId,
        name: operator.name,
        assignedCentre: operator.assignedCentre,
        role: "Operator",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // Set cookie
    return res
      .cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({
        success: true,
        message: "Operator logged in successfully.",
        operator: {
          id: operator._id,
          operatorId: operator.operatorId,
          name: operator.name,
          mobile: operator.mobile,
          assignedCentre: operator.assignedCentre,
          role: operator.role,
        },
      });
  } catch (error) {
    console.error("OPERATOR LOGIN ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const logoutOperator = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  return res.status(200).json({
    success: true,
    message: "Operator logged out successfully.",
  });
};

const getMyCentre = async (req, res) => {
  try {
    const operator = await Operator.findById(req.user.id);

    if (!operator) {
      return res.status(404).json({
        success: false,
        message: "Operator not found.",
      });
    }

    const centre = await ProcurementCentre.findById(
      operator.assignedCentre
    );

    if (!centre) {
      return res.status(404).json({
        success: false,
        message: "Assigned centre not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Centre details fetched successfully.",
      centre,
    });

  } catch (error) {
    console.error("GET MY CENTRE ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const createSlot = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const operatorId = req.user.id;

    const { startTime, endTime, capacity } = req.body;

    // ---------------------------------------
    // 1. Required fields validation
    // ---------------------------------------
    if (!startTime || !endTime || capacity === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide start time, end time and capacity.",
      });
    }

    // ---------------------------------------
    // 2. Time format validation
    // Expected format: HH:mm
    // ---------------------------------------
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

    if (!timeRegex.test(startTime) || !timeRegex.test(endTime)) {
      return res.status(400).json({
        success: false,
        message: "Time must be in valid HH:mm format.",
      });
    }

    // ---------------------------------------
    // 3. Convert time into minutes
    // ---------------------------------------
    const [startHour, startMinute] = startTime.split(":").map(Number);
    const [endHour, endMinute] = endTime.split(":").map(Number);

    const startMinutes = startHour * 60 + startMinute;
    const endMinutes = endHour * 60 + endMinute;

    // ---------------------------------------
    // 4. End time must be after start time
    // ---------------------------------------
    if (endMinutes <= startMinutes) {
      return res.status(400).json({
        success: false,
        message: "End time must be after start time.",
      });
    }

    // ---------------------------------------
    // 5. Capacity validation
    // ---------------------------------------
    const numericCapacity = Number(capacity);

    if (
      !Number.isFinite(numericCapacity) ||
      !Number.isInteger(numericCapacity) ||
      numericCapacity < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Capacity must be a positive whole number.",
      });
    }

    // ---------------------------------------
    // 6. Get assigned procurement centre
    // ---------------------------------------
    const centre = await ProcurementCentre.findById(centreId);

    if (!centre) {
      return res.status(404).json({
        success: false,
        message: "Assigned procurement centre not found.",
      });
    }

    // ---------------------------------------
    // 7. Validate centre operating hours
    // ---------------------------------------
    const centreOpeningMinutes =
      Number(centre.openingTime.split(":")[0]) * 60 +
      Number(centre.openingTime.split(":")[1]);

    const centreClosingMinutes =
      Number(centre.closingTime.split(":")[0]) * 60 +
      Number(centre.closingTime.split(":")[1]);

    if (
      startMinutes < centreOpeningMinutes ||
      endMinutes > centreClosingMinutes
    ) {
      return res.status(400).json({
        success: false,
        message: `Slot must be within centre operating hours (${centre.openingTime} - ${centre.closingTime}).`,
      });
    }

    // ---------------------------------------
    // 8. Get today's date range
    // ---------------------------------------
    const { start, end } = getDayRange();

    // ---------------------------------------
    // 9. Check overlapping slots
    // ---------------------------------------
    const existingSlot = await Slot.findOne({
      centre: centreId,
      date: {
        $gte: start,
        $lte: end,
      },
      startTime: { $lt: endTime },
      endTime: { $gt: startTime },
    });

    if (existingSlot) {
      return res.status(400).json({
        success: false,
        message: `Slot overlaps with existing slot (${existingSlot.startTime} - ${existingSlot.endTime}).`,
      });
    }

    // ---------------------------------------
    // 10. Create slot
    // ---------------------------------------
    const slot = await Slot.create({
      centre: centreId,
      date: start,
      startTime,
      endTime,
      capacity: numericCapacity,
      createdBy: operatorId,
      status: "open",
    });

    // ---------------------------------------
    // 11. Success response
    // ---------------------------------------
    return res.status(201).json({
      success: true,
      message: "Slot created successfully.",
      slot,
    });
  } catch (error) {
    console.error("CREATE SLOT ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getTodaySlots = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { start, end } = getDayRange();

    // ---------------------------------------
    // 1. Fetch today's slots
    // ---------------------------------------
    const slots = await Slot.find({
      centre: centreId,
      date: { $gte: start, $lte: end },
    }).sort({ startTime: 1 });

    // ---------------------------------------
    // 2. Add booking counts and status
    // ---------------------------------------
    const slotsWithCounts = await Promise.all(
      slots.map(async (slot) => {
        const booked = await Booking.countDocuments({
          slot: slot._id,
          status: { $ne: "cancelled" },
        });

        // ---------------------------------------
        // 3. Calculate remaining seats
        // ---------------------------------------
        const remainingSeats = Math.max(
          slot.capacity - booked,
          0
        );

        // ---------------------------------------
        // 4. Determine slot status
        // ---------------------------------------
        let slotStatus = "open";

        if (booked >= slot.capacity) {
          slotStatus = "full";
        }

        // ---------------------------------------
        // 5. Sync status and bookedCount in DB
        // ---------------------------------------
        if (
          slot.bookedCount !== booked ||
          slot.status !== slotStatus
        ) {
          await Slot.findByIdAndUpdate(
            slot._id,
            {
              bookedCount: booked,
              status: slotStatus,
            },
            {
              returnDocument: "after",
            }
          );
        }

        // ---------------------------------------
        // 6. Return slot information
        // ---------------------------------------
        return {
          _id: slot._id,
          startTime: slot.startTime,
          endTime: slot.endTime,
          capacity: slot.capacity,
          booked,
          remainingSeats,
          status: slotStatus,
        };
      })
    );

    // ---------------------------------------
    // 7. Success response
    // ---------------------------------------
    return res.status(200).json({
      success: true,
      message: "Today's slots fetched successfully.",
      slots: slotsWithCounts,
    });
  } catch (error) {
    console.error("GET TODAY SLOTS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getTodayOverview = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { start, end } = getDayRange();

    const baseQuery = {
      centre: centreId,
      date: { $gte: start, $lte: end },
    };

    const [
      total,
      booked,
      waiting,
      processing,
      completed,
      noShow,
      cancelled,
    ] = await Promise.all([
      Booking.countDocuments(baseQuery),

      Booking.countDocuments({
        ...baseQuery,
        status: "booked",
      }),

      Booking.countDocuments({
        ...baseQuery,
        status: "waiting",
      }),

      Booking.countDocuments({
        ...baseQuery,
        status: "processing",
      }),

      Booking.countDocuments({
        ...baseQuery,
        status: "completed",
      }),

      Booking.countDocuments({
        ...baseQuery,
        status: "no_show",
      }),

      Booking.countDocuments({
        ...baseQuery,
        status: "cancelled",
      }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Today's overview fetched successfully.",
      overview: {
        total,
        booked,
        waiting,
        processing,
        completed,
        noShow,
        cancelled,
      },
    });
  } catch (error) {
    console.error("GET TODAY OVERVIEW ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const checkInFarmer = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { slotId } = req.params;
    const { start, end } = getDayRange();
    const { token } = req.body;

    if (!slotId) {
      return res.status(400).json({
        success: false,
        message: "Slot ID is required.",
      });
    }

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Please provide a booking token.",
      });
    }

    // Verify selected slot belongs to operator's centre and is for today
    const slot = await Slot.findOne({
      _id: slotId,
      centre: centreId,
      date: { $gte: start, $lte: end },
    });

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Today's slot not found.",
      });
    }

    const booking = await Booking.findOneAndUpdate(
      {
        centre: centreId,
        slot: slotId,
        date: { $gte: start, $lte: end },
        token: token.trim().toUpperCase(),
        status: "booked",
      },
      {
        status: "waiting",
        checkInAt: new Date(),
      },
      {
        returnDocument: "after",
      }
    )
      .populate("farmer", "farmerId name mobile")
      .populate("slot", "startTime endTime");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found in this slot, already checked in, or not for today.",
      });
    }

    await createNotification({
  farmer: booking.farmer._id,
  booking: booking._id,
  type: "check_in",
  title: "Check-In Successful",
  message: `You have been checked in successfully. Your token is ${booking.token}. Please wait for your turn.`,
});
    return res.status(200).json({
      success: true,
      message: "Farmer checked in successfully.",
      booking,
    });
  } catch (error) {
    console.error("CHECK IN FARMER ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getCurrentQueue = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { slotId } = req.params;
    const { start, end } = getDayRange();

    // ---------------------------------------
    // 1. Validate slotId
    // ---------------------------------------
    if (!slotId) {
      return res.status(400).json({
        success: false,
        message: "Slot ID is required.",
      });
    }

    // ---------------------------------------
    // 2. Check slot belongs to operator's centre
    // ---------------------------------------
    const slot = await Slot.findOne({
      _id: slotId,
      centre: centreId,
      date: { $gte: start, $lte: end },
    });

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Today's slot not found.",
      });
    }

    // ---------------------------------------
    // 3. Get currently processing farmer
    // ---------------------------------------
    const processing = await Booking.findOne({
      centre: centreId,
      slot: slotId,
      date: { $gte: start, $lte: end },
      status: "processing",
    })
      .populate("farmer", "farmerId name mobile")
      .populate("slot", "startTime endTime");

    // ---------------------------------------
    // 4. Get waiting farmers
    // ---------------------------------------
    const waiting = await Booking.find({
      centre: centreId,
      slot: slotId,
      date: { $gte: start, $lte: end },
      status: "waiting",
    })
      .sort({ checkInAt: 1 })
      .populate("farmer", "farmerId name mobile")
      .populate("slot", "startTime endTime");

    // ---------------------------------------
    // 5. Get slot booking count
    // ---------------------------------------
    const totalBooked = await Booking.countDocuments({
      slot: slotId,
      status: { $ne: "cancelled" },
    });

    const waitingCount = waiting.length;
    const processingCount = processing ? 1 : 0;

    // ---------------------------------------
    // 6. Success response
    // ---------------------------------------
    return res.status(200).json({
      success: true,
      message: "Slot queue fetched successfully.",

      slot: {
        _id: slot._id,
        startTime: slot.startTime,
        endTime: slot.endTime,
        capacity: slot.capacity,
        booked: totalBooked,
        remainingSeats: Math.max(slot.capacity - totalBooked, 0),
        status: totalBooked >= slot.capacity ? "full" : slot.status,
      },

      processing,
      waiting,

      counts: {
        totalBooked,
        waiting: waitingCount,
        processing: processingCount,
      },
    });
  } catch (error) {
    console.error("GET SLOT QUEUE ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


const completeCurrentFarmer = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { slotId } = req.params;
    const { start, end } = getDayRange();
    const { recordedQty } = req.body;

    if (!slotId) {
      return res.status(400).json({
        success: false,
        message: "Slot ID is required.",
      });
    }

    if (
      recordedQty === undefined ||
      recordedQty === null ||
      Number(recordedQty) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid recorded quantity.",
      });
    }

    const numericQty = Number(recordedQty);

    if (!Number.isFinite(numericQty) || numericQty <= 0) {
      return res.status(400).json({
        success: false,
        message: "Recorded quantity must be a valid positive number.",
      });
    }

    // Verify selected slot belongs to operator's centre and is for today
    const slot = await Slot.findOne({
      _id: slotId,
      centre: centreId,
      date: { $gte: start, $lte: end },
    });

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Today's slot not found.",
      });
    }

    const current = await Booking.findOneAndUpdate(
      {
        centre: centreId,
        slot: slotId,
        date: { $gte: start, $lte: end },
        status: "processing",
      },
      {
        status: "completed",
        recordedQty: numericQty,
        completedAt: new Date(),
      },
      {
        returnDocument: "after",
      }
    )
      .populate("farmer", "farmerId name mobile")
      .populate("slot", "startTime endTime");

    if (!current) {
      return res.status(404).json({
        success: false,
        message: "No farmer is currently being processed in this slot.",
      });
    }

    await createNotification({
  farmer: booking.farmer,
  booking: booking._id,
  type: "procurement_completed",
  title: "Procurement Completed",
  message: `Your procurement for token ${booking.token} has been completed successfully. Recorded quantity: ${recordedQty}.`,
});
    return res.status(200).json({
      success: true,
      message: "Procurement completed successfully.",
      booking: current,
    });
  } catch (error) {
    console.error("COMPLETE CURRENT FARMER ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const callNextFarmer = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { slotId } = req.params;
    const { token } = req.body;
    const { start, end } = getDayRange();

    if (!slotId) {
      return res.status(400).json({
        success: false,
        message: "Slot ID is required.",
      });
    }

    // Verify selected slot belongs to operator's centre and is for today
    const slot = await Slot.findOne({
      _id: slotId,
      centre: centreId,
      date: { $gte: start, $lte: end },
    });

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Today's slot not found.",
      });
    }

    // Check if someone is already being processed in this slot
    const alreadyProcessing = await Booking.findOne({
      centre: centreId,
      slot: slotId,
      date: { $gte: start, $lte: end },
      status: "processing",
    });

    if (alreadyProcessing) {
      return res.status(409).json({
        success: false,
        message:
          "A farmer is already being processed in this slot. Complete that farmer first.",
      });
    }

    const query = {
      centre: centreId,
      slot: slotId,
      date: { $gte: start, $lte: end },
      status: "waiting",
    };

    // Optional token
    if (token) {
      query.token = token.trim().toUpperCase();
    }

    const next = await Booking.findOneAndUpdate(
      query,
      {
        status: "processing",
        calledAt: new Date(),
        processingAt: new Date(),
      },
      {
        returnDocument: "after",
        sort: { checkInAt: 1 },
      }
    )
      .populate("farmer", "farmerId name mobile")
      .populate("slot", "startTime endTime");

    if (!next) {
      return res.status(404).json({
        success: false,
        message: token
          ? "That token is not waiting in this slot."
          : "No farmers waiting in this slot.",
      });
    }

    await createNotification({
  farmer: booking.farmer,
  booking: booking._id,
  type: "turn_called",
  title: "Your Turn",
  message: `Token ${booking.token} has been called. Please proceed to the procurement counter.`,
});

    return res.status(200).json({
      success: true,
      message: "Farmer called successfully.",
      processing: next,
    });
  } catch (error) {
    console.error("CALL NEXT FARMER ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const markNoShow = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { slotId } = req.params;
    const { start, end } = getDayRange();
    const { token } = req.body;

    if (!slotId) {
      return res.status(400).json({
        success: false,
        message: "Slot ID is required.",
      });
    }

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Please provide a booking token.",
      });
    }

    // Verify selected slot belongs to operator's centre and is for today
    const slot = await Slot.findOne({
      _id: slotId,
      centre: centreId,
      date: { $gte: start, $lte: end },
    });

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Today's slot not found.",
      });
    }

    const booking = await Booking.findOneAndUpdate(
      {
        centre: centreId,
        slot: slotId,
        date: { $gte: start, $lte: end },
        token: token.trim().toUpperCase(),
        status: "booked",
      },
      {
        status: "no_show",
        cancellationReason: "Farmer did not arrive.",
      },
      {
        returnDocument: "after",
      }
    )
      .populate("farmer", "farmerId name mobile")
      .populate("slot", "startTime endTime");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found in this slot, already checked in, or not eligible for no-show.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Farmer marked as no-show successfully.",
      booking,
    });
  } catch (error) {
    console.error("MARK NO SHOW ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getTodayProcurementSummary = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { start, end } = getDayRange();

    const summary = await Booking.aggregate([
      {
        $match: {
          centre: new mongoose.Types.ObjectId(centreId),
          date: { $gte: start, $lte: end },
          status: "completed",
        },
      },
      {
        $group: {
          _id: "$crop",
          totalQty: {
            $sum: { $ifNull: ["$recordedQty", 0] },
          },
          completedFarmers: { $sum: 1 },
        },
      },
    ]);

    const totalQty = summary.reduce(
      (sum, item) => sum + item.totalQty,
      0
    );

    const totalCompletedFarmers = summary.reduce(
      (sum, item) => sum + item.completedFarmers,
      0
    );

    return res.status(200).json({
      success: true,
      message: "Today's procurement summary fetched successfully.",
      breakdown: summary.map((item) => ({
        crop: item._id,
        quantity: item.totalQty,
        completedFarmers: item.completedFarmers,
      })),
      totalQty,
      totalCompletedFarmers,
    });
  } catch (error) {
    console.error("GET PROCUREMENT SUMMARY ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

module.exports = {
  operatorLogin,
  getMyCentre,
  createSlot,
  getTodaySlots,
  getTodayOverview,
  checkInFarmer,
  getCurrentQueue,
  completeCurrentFarmer,
  callNextFarmer,
  markNoShow,
  getTodayProcurementSummary,
  logoutOperator
};
 
