const Operator = require("../models/operator.model");
const ProcurementCentre = require("../models/procurementCentre.model");
const Booking = require("../models/booking.model");
const Slot = require("../models/slot.model");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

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
 
    if (!startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Please provide both start and end time.",
      });
    }
 
    const { start } = getDayRange();
 
    const slot = await Slot.create({
      centre: centreId,
      date: start,
      startTime,
      endTime,
      capacity: capacity || 20,
      createdBy: operatorId
    });
 
    return res.status(201).json({
      success: true,
      message: "Slot created successfully.",
      slot,
    });
  } catch (error) {
    console.error("CREATE SLOT ERROR =>", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

const getTodaySlots = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { start, end } = getDayRange();
 
    const slots = await Slot.find({
      centre: centreId,
      date: { $gte: start, $lte: end },
    }).sort({ startTime: 1 });
 
    const slotsWithCounts = await Promise.all(
      slots.map(async (slot) => {
        const booked = await Booking.countDocuments({
          slot: slot._id,
          status: { $ne: "cancelled" },
        });
        return {
          _id: slot._id,
          startTime: slot.startTime,
          endTime: slot.endTime,
          capacity: slot.capacity,
          booked,
        };
      })
    );
 
    return res.status(200).json({
      success: true,
      message: "Today's slots fetched successfully.",
      slots: slotsWithCounts,
    });
  } catch (error) {
    console.error("GET TODAY SLOTS ERROR =>", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

const getTodayOverview = async (req, res) => {
  try {
    const centreId = req.user.assignedCentre;
    const { start, end } = getDayRange();
 
    const bookings = await Booking.find({
      centre: centreId,
      date: { $gte: start, $lte: end },
    }).select("status");
 
    const total = bookings.length;
    const completed = bookings.filter((b) => b.status === "completed").length;
    const waiting = bookings.filter((b) => b.status === "waiting").length;
    const processing = bookings.filter((b) => b.status === "processing").length;
    // "Checked In" = anyone who has physically arrived: waiting + processing + completed
    const checkedIn = waiting + processing + completed;
 
    return res.status(200).json({
      success: true,
      message: "Today's overview fetched successfully.",
      overview: { total, checkedIn, waiting, completed },
    });
  } catch (error) {
    console.error("GET TODAY OVERVIEW ERROR =>", error);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

module.exports = {
  operatorLogin,
  getMyCentre,
  createSlot,
  getTodaySlots,
  getTodayOverview
};
 
// const getCurrentQueue = async (req, res) => {
//   try {
//     const centreId = req.user.assignedCentre;
//     const { start, end } = getDayRange();
 
//     const processing = await Booking.findOne({
//       centre: centreId,
//       date: { $gte: start, $lte: end },
//       status: "processing",
//     }).populate("slot", "startTime endTime");
 
//     const waiting = await Booking.find({
//       centre: centreId,
//       date: { $gte: start, $lte: end },
//       status: "waiting",
//     })
//       .sort({ checkInAt: 1 }) // first checked in, first served
//       .populate("slot", "startTime endTime");
 
//     return res.status(200).json({
//       success: true,
//       message: "Current queue fetched successfully.",
//       processing,
//       waiting,
//     });
//   } catch (error) {
//     console.error("GET CURRENT QUEUE ERROR =>", error);
//     return res.status(500).json({ success: false, message: "Internal server error." });
//   }
// };

// Calls the next waiting farmer (FIFO), or a specific token if provided
// in the body — used both by "Call Next Farmer" and the per-row "Call" button.
// const callNextFarmer = async (req, res) => {
//   try {
//     const centreId = req.user.assignedCentre;
//     const { start, end } = getDayRange();
//     const { token } = req.body; // optional
 
//     const alreadyProcessing = await Booking.findOne({
//       centre: centreId,
//       date: { $gte: start, $lte: end },
//       status: "processing",
//     });
 
//     if (alreadyProcessing) {
//       return res.status(409).json({
//         success: false,
//         message: "A farmer is already being processed. Complete that one first.",
//       });
//     }
 
//     const query = {
//       centre: centreId,
//       date: { $gte: start, $lte: end },
//       status: "waiting",
//     };
//     if (token) query.token = token.trim().toUpperCase();
 
//     const next = await Booking.findOneAndUpdate(
//       query,
//       { status: "processing", calledAt: new Date() },
//       { returnDocument: "after", sort: { checkInAt: 1 } }
//     );
 
//     if (!next) {
//       return res.status(404).json({
//         success: false,
//         message: token
//           ? "That token is not in the waiting queue."
//           : "No farmers waiting in the queue.",
//       });
//     }
 
//     return res.status(200).json({
//       success: true,
//       message: "Farmer called successfully.",
//       processing: next,
//     });
//   } catch (error) {
//     console.error("CALL NEXT FARMER ERROR =>", error);
//     return res.status(500).json({ success: false, message: "Internal server error." });
//   }
// };
 
// Marks the currently-processing farmer as completed and records the weighed quantity
// const completeCurrentFarmer = async (req, res) => {
//   try {
//     const centreId = req.user.assignedCentre;
//     const { start, end } = getDayRange();
//     const { recordedQty } = req.body;
 
//     if (!recordedQty || recordedQty <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Please provide a valid recorded quantity.",
//       });
//     }
 
//     const current = await Booking.findOneAndUpdate(
//       {
//         centre: centreId,
//         date: { $gte: start, $lte: end },
//         status: "processing",
//       },
//       { status: "completed", recordedQty, completedAt: new Date() },
//       { returnDocument: "after", }
//     );
 
//     if (!current) {
//       return res.status(404).json({
//         success: false,
//         message: "No farmer is currently being processed.",
//       });
//     }
 
//     return res.status(200).json({
//       success: true,
//       message: "Procurement completed successfully.",
//       booking: current,
//     });
//   } catch (error) {
//     console.error("COMPLETE CURRENT FARMER ERROR =>", error);
//     return res.status(500).json({ success: false, message: "Internal server error." });
//   }
// };
 
// ---------- check-in ----------
 
// // const checkInFarmer = async (req, res) => {
//   try {
//     const centreId = req.user.assignedCentre;
//     const { start, end } = getDayRange();
//     const { token } = req.body;
 
//     if (!token) {
//       return res.status(400).json({
//         success: false,
//         message: "Please provide a booking token.",
//       });
//     }
 
//     const booking = await Booking.findOneAndUpdate(
//       {
//         centre: centreId,
//         date: { $gte: start, $lte: end },
//         token: token.trim().toUpperCase(),
//         status: "booked",
//       },
//       { status: "waiting", checkInAt: new Date() },
//       { returnDocument: "after" }
//     );
 
//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found, already checked in, or not for today.",
//       });
//     }
 
//     return res.status(200).json({
//       success: true,
//       message: "Farmer checked in successfully.",
//       booking,
//     });
//   } catch (error) {
//     console.error("CHECK IN FARMER ERROR =>", error);
//     return res.status(500).json({ success: false, message: "Internal server error." });
//   }
// // };
 
 
// ---------- procurement summary ----------
 
// // const getTodayProcurementSummary = async (req, res) => {
//   try {
//     const centreId = req.user.assignedCentre;
//     const { start, end } = getDayRange();
 
//     const summary = await Booking.aggregate([
//       {
//         $match: {
//           centre: new mongoose.Types.ObjectId(centreId),
//           date: { $gte: start, $lte: end },
//           status: "completed",
//         },
//       },
//       {
//         $group: {
//           _id: "$crop",
//           totalQty: { $sum: "$recordedQty" },
//         },
//       },
//     ]);
 
//     const totalQty = summary.reduce((sum, s) => sum + s.totalQty, 0);
 
//     return res.status(200).json({
//       success: true,
//       message: "Today's procurement summary fetched successfully.",
//       breakdown: summary.map((s) => ({ crop: s._id, quantity: s.totalQty })),
//       totalQty,
//     });
//   } catch (error) {
//     console.error("GET PROCUREMENT SUMMARY ERROR =>", error);
//     return res.status(500).json({ success: false, message: "Internal server error." });
//   }
// // };