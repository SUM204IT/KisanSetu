const Admin = require("../models/Admin.model");
const Farmer = require("../models/farmer.model");
const Operator = require("../models/operator.model");
const ProcurementCentre = require("../models/procurementCentre.model");
const Booking = require("../models/booking.model");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==========================================
// ADMIN LOGIN
// ==========================================
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password.",
      });
    }

    // Find admin
    const admin = await Admin.findOne({ email }).select("+password");

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found.",
      });
    }

    // Check active status
    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Admin account is inactive.",
      });
    }

    // Verify password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      admin.password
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
        id: admin._id,
        adminId: admin.adminId,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // Save JWT in HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? "none"
          : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Admin logged in successfully.",
      admin: {
        id: admin._id,
        adminId: admin.adminId,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("ADMIN LOGIN ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


// ==========================================
// GET ADMIN PROFILE
// ==========================================
const getAdminProfile = async (req, res) => {
  try {
    // req.user.id comes from auth middleware
    const admin = await Admin.findById(req.user.id).select(
      "-password"
    );

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found.",
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Admin account is inactive.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Admin profile fetched successfully.",
      admin,
    });
  } catch (error) {
    console.error("GET ADMIN PROFILE ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


// ==========================================
// ADMIN LOGOUT
// ==========================================
const logoutAdmin = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? "none"
          : "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Admin logged out successfully.",
    });
  } catch (error) {
    console.error("ADMIN LOGOUT ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Logout failed.",
    });
  }
};


// ==========================================
// CREATE OPERATOR
// ==========================================
const createOperator = async (req, res) => {
  try {
    // Check admin
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized access.",
      });
    }

    const {
      operatorId,
      name,
      mobile,
      password,
      assignedCentre,
    } = req.body;

    // Validate input
    if (
      !operatorId ||
      !name ||
      !mobile ||
      !password ||
      !assignedCentre
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the details.",
      });
    }

    // Check existing operator
    const existingOperator = await Operator.findOne({
      $or: [{ operatorId }, { mobile }],
    });

    if (existingOperator) {
      return res.status(409).json({
        success: false,
        message: "Operator already exists.",
      });
    }

    // Check centre exists
    const centre = await ProcurementCentre.findById(
      assignedCentre
    );

    if (!centre) {
      return res.status(404).json({
        success: false,
        message: "Procurement centre not found.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create operator
    const operator = await Operator.create({
      operatorId,
      name,
      mobile,
      password: hashedPassword,
      assignedCentre,
      role: "Operator",
    });

    return res.status(201).json({
      success: true,
      message: "Operator created successfully.",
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
    console.error("CREATE OPERATOR ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// GET ALL OPERATORS
// ==========================================
const getAllOperators = async (req, res) => {
  try {
    const allOperators = await Operator.find()
      .select("-password")
      .populate(
        "assignedCentre",
        "centreId name"
      );

    return res.status(200).json({
      success: true,
      message: "Successfully fetched all operators.",
      operators: allOperators,
    });
  } catch (error) {
    console.error(
      "GET ALL OPERATORS ERROR =>",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


// ==========================================
// CREATE PROCUREMENT CENTRE
// ==========================================
const createProcureMentCenter = async (req, res) => {
  try {
    const {
      centreId,
      name,
      address,
      village,
      district,
      state,
      supportedCrops,
      dailyCapacity,
      totalCounters,
      openingTime,
      closingTime,
    } = req.body;

    // Validate input
    if (
      !centreId ||
      !name ||
      !address ||
      !village ||
      !district ||
      !state ||
      !supportedCrops ||
      !dailyCapacity ||
      !totalCounters ||
      !openingTime ||
      !closingTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the details.",
      });
    }

    // Check duplicate centre
    const existingCentre =
      await ProcurementCentre.findOne({
        centreId,
      });

    if (existingCentre) {
      return res.status(409).json({
        success: false,
        message: "Procurement centre already exists.",
      });
    }

    // Create centre
    const centre = await ProcurementCentre.create({
      centreId,
      name,
      address,
      village,
      district,
      state,
      supportedCrops,
      dailyCapacity,
      totalCounters,
      openingTime,
      closingTime,
    });

    return res.status(201).json({
      success: true,
      message: "Procurement centre created successfully.",
      centre,
    });
  } catch (error) {
    console.error(
      "CREATE CENTRE ERROR =>",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


// ==========================================
// GET ALL PROCUREMENT CENTRES
// ==========================================
const getAllProcurementCentres = async (req, res) => {
  try {
    const centres = await ProcurementCentre.find();

    return res.status(200).json({
      success: true,
      message:
        "Successfully fetched all procurement centres.",
      centres,
    });
  } catch (error) {
    console.error(
      "GET ALL CENTRES ERROR =>",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const toggleOperatorStatus = async (req, res) => {
  try {
    const { operatorId } = req.params;

    const operator = await Operator.findById(operatorId);

    if (!operator) {
      return res.status(404).json({
        success: false,
        message: "Operator not found.",
      });
    }

    const updatedOperator = await Operator.findByIdAndUpdate(
      operatorId,
      {
        $set: {
          isActive: !operator.isActive,
        },
      },
      {
        returnDocument: "after",
        runValidators: false,
      }
    );

    return res.status(200).json({
      success: true,
      message: updatedOperator.isActive
        ? "Operator activated successfully."
        : "Operator deactivated successfully.",
      operator: {
        _id: updatedOperator._id,
        operatorId: updatedOperator.operatorId,
        name: updatedOperator.name,
        mobile: updatedOperator.mobile,
        assignedCentre: updatedOperator.assignedCentre,
        role: updatedOperator.role,
        isActive: updatedOperator.isActive,
      },
    });
  } catch (error) {
    console.error("TOGGLE OPERATOR STATUS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const updateProcurementCentre = async (req, res) => {
  try {
    const { centreId } = req.params;

    const {
      name,
      address,
      village,
      district,
      state,
      supportedCrops,
      dailyCapacity,
      totalCounters,
      openingTime,
      closingTime,
    } = req.body;

    const centre = await ProcurementCentre.findById(centreId);

    if (!centre) {
      return res.status(404).json({
        success: false,
        message: "Procurement centre not found.",
      });
    }

    // Update only fields that are provided
    if (name !== undefined) centre.name = name.trim();
    if (address !== undefined) centre.address = address.trim();
    if (village !== undefined) centre.village = village.trim();
    if (district !== undefined) centre.district = district.trim();
    if (state !== undefined) centre.state = state.trim();

    if (supportedCrops !== undefined) {
      centre.supportedCrops = supportedCrops;
    }

    if (dailyCapacity !== undefined) {
      centre.dailyCapacity = Number(dailyCapacity);
    }

    if (totalCounters !== undefined) {
      centre.totalCounters = Number(totalCounters);
    }

    if (openingTime !== undefined) {
      centre.openingTime = openingTime;
    }

    if (closingTime !== undefined) {
      centre.closingTime = closingTime;
    }

    await centre.save();

    return res.status(200).json({
      success: true,
      message: "Procurement centre updated successfully.",
      centre,
    });
  } catch (error) {
    console.error("UPDATE PROCUREMENT CENTRE ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const toggleProcurementCentreStatus = async (req, res) => {
  try {
    const { centreId } = req.params;

    const centre = await ProcurementCentre.findById(centreId);

    if (!centre) {
      return res.status(404).json({
        success: false,
        message: "Procurement centre not found.",
      });
    }

    const updatedCentre = await ProcurementCentre.findByIdAndUpdate(
      centreId,
      {
        $set: {
          isActive: !centre.isActive,
        },
      },
      {
        returnDocument: "after",
        runValidators: false,
      }
    );

    return res.status(200).json({
      success: true,
      message: updatedCentre.isActive
        ? "Procurement centre activated successfully."
        : "Procurement centre deactivated successfully.",
      centre: updatedCentre,
    });
  } catch (error) {
    console.error(
      "TOGGLE PROCUREMENT CENTRE STATUS ERROR =>",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalFarmers,
      totalOperators,
      activeOperators,
      totalCentres,
      activeCentres,
      inactiveCentres,
    ] = await Promise.all([
      Farmer.countDocuments(),
      Operator.countDocuments(),
      Operator.countDocuments({ isActive: true }),
      ProcurementCentre.countDocuments(),
      ProcurementCentre.countDocuments({ isActive: true }),
      ProcurementCentre.countDocuments({ isActive: false }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Dashboard stats fetched successfully.",
      stats: {
        totalFarmers,
        totalOperators,
        activeOperators,
        totalCentres,
        activeCentres,
        inactiveCentres,
      },
    });
  } catch (error) {
    console.error("GET DASHBOARD STATS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getBookingOverview = async (req, res) => {
  try {
    const today = new Date();

    const startOfToday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    const endOfToday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1
    );

    const [
      totalBookings,
      todayBookings,
      completedBookings,
      pendingBookings,
      waitingBookings,
      cancelledBookings,
    ] = await Promise.all([
      Booking.countDocuments(),

      Booking.countDocuments({
        date: {
          $gte: startOfToday,
          $lt: endOfToday,
        },
      }),

      Booking.countDocuments({
        status: "completed",
      }),

      Booking.countDocuments({
        status: {
          $in: ["booked", "called", "processing"],
        },
      }),

      Booking.countDocuments({
        status: "waiting",
      }),

      Booking.countDocuments({
        status: "cancelled",
      }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Booking overview fetched successfully.",
      overview: {
        totalBookings,
        todayBookings,
        completedBookings,
        pendingBookings,
        waitingBookings,
        cancelledBookings,
      },
    });
  } catch (error) {
    console.error("GET BOOKING OVERVIEW ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getProcurementReport = async (req, res) => {
  try {
    const { date } = req.query;

    const selectedDate = date ? new Date(date) : new Date();

    if (isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid date.",
      });
    }

    const startOfDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate()
    );

    const endOfDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate() + 1
    );

    // =========================
    // BASIC BOOKING STATS
    // =========================

    const [
      totalBookings,
      completedBookings,
      pendingBookings,
      cancelledBookings,
    ] = await Promise.all([
      Booking.countDocuments({
        date: {
          $gte: startOfDay,
          $lt: endOfDay,
        },
      }),

      Booking.countDocuments({
        date: {
          $gte: startOfDay,
          $lt: endOfDay,
        },
        status: "completed",
      }),

      Booking.countDocuments({
        date: {
          $gte: startOfDay,
          $lt: endOfDay,
        },
        status: {
          $in: ["booked", "waiting", "called", "processing"],
        },
      }),

      Booking.countDocuments({
        date: {
          $gte: startOfDay,
          $lt: endOfDay,
        },
        status: "cancelled",
      }),
    ]);

    // =========================
    // EXPECTED CROP
    // =========================

    const expectedCropResult = await Booking.aggregate([
      {
        $match: {
          date: {
            $gte: startOfDay,
            $lt: endOfDay,
          },
        },
      },
      {
        $group: {
          _id: null,
          totalExpectedQty: {
            $sum: "$expectedQty",
          },
        },
      },
    ]);

    // =========================
    // ACTUAL PROCURED CROP
    // =========================

    const procuredCropResult = await Booking.aggregate([
      {
        $match: {
          date: {
            $gte: startOfDay,
            $lt: endOfDay,
          },
          recordedQty: {
            $ne: null,
          },
        },
      },
      {
        $group: {
          _id: null,
          totalProcuredQty: {
            $sum: "$recordedQty",
          },
        },
      },
    ]);

    // =========================
    // CROP-WISE REPORT
    // =========================

    const cropWise = await Booking.aggregate([
      {
        $match: {
          date: {
            $gte: startOfDay,
            $lt: endOfDay,
          },
        },
      },
      {
        $group: {
          _id: "$crop",

          expectedQty: {
            $sum: "$expectedQty",
          },

          procuredQty: {
            $sum: {
              $ifNull: ["$recordedQty", 0],
            },
          },

          bookings: {
            $sum: 1,
          },
        },
      },
      {
        $project: {
          _id: 0,
          crop: "$_id",
          expectedQty: 1,
          procuredQty: 1,
          bookings: 1,
        },
      },
      {
        $sort: {
          expectedQty: -1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      message: "Procurement report fetched successfully.",

      report: {
        date: startOfDay,

        totalBookings,

        completedBookings,

        pendingBookings,

        cancelledBookings,

        totalExpectedQty:
          expectedCropResult[0]?.totalExpectedQty || 0,

        totalProcuredQty:
          procuredCropResult[0]?.totalProcuredQty || 0,

        cropWise,
      },
    });
  } catch (error) {
    console.error(
      "GET PROCUREMENT REPORT ERROR =>",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// ==========================================
// GET ALL BOOKINGS FOR ADMIN
// ==========================================
const getAdminBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate(
        "farmer",
        "farmerId name mobile village district state"
      )
      .populate(
        "centre",
        "centreId name village district state"
      )
      .populate(
        "slot",
        "date startTime endTime"
      )
      .populate(
        "processedBy",
        "operatorId name mobile"
      )
      .sort({ date: -1, createdAt: -1 });

      console.log(
  "BOOKING REFERENCES =>",
  bookings.map((booking) => ({
    id: booking._id,
    farmer: booking.farmer,
    centre: booking.centre,
    slot: booking.slot,
    processedBy: booking.processedBy,
  }))
);
    return res.status(200).json({
      success: true,
      message: "Admin bookings fetched successfully.",
      bookings,
    });
  } catch (error) {
    console.error("GET ADMIN BOOKINGS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getCentreWiseAnalytics = async (req, res) => {
  try {
    const analytics = await Booking.aggregate([
      {
        $group: {
          _id: "$centre",

          totalBookings: {
            $sum: 1,
          },

          completedBookings: {
            $sum: {
              $cond: [{ $eq: ["$status", "completed"] }, 1, 0],
            },
          },

          pendingBookings: {
            $sum: {
              $cond: [
                {
                  $in: [
                    "$status",
                    ["booked", "waiting", "called", "processing"],
                  ],
                },
                1,
                0,
              ],
            },
          },

          cancelledBookings: {
            $sum: {
              $cond: [
                {
                  $in: ["$status", ["cancelled", "no_show"]],
                },
                1,
                0,
              ],
            },
          },

          totalExpectedQty: {
            $sum: "$expectedQty",
          },

          totalProcuredQty: {
            $sum: {
              $cond: [
                { $ne: ["$recordedQty", null] },
                "$recordedQty",
                0,
              ],
            },
          },
        },
      },
    ]);

    const centreIds = analytics.map((item) => item._id);

    const centres = await ProcurementCentre.find({
      _id: { $in: centreIds },
    }).select("centreId name village district");

    const centreMap = new Map(
      centres.map((centre) => [
        String(centre._id),
        centre,
      ])
    );

    const result = analytics.map((item) => {
      const centre = centreMap.get(String(item._id));

      return {
        centreId: centre?.centreId || "N/A",
        centreName: centre?.name || "Unknown Centre",
        village: centre?.village || "N/A",
        district: centre?.district || "N/A",

        totalBookings: item.totalBookings,
        completedBookings: item.completedBookings,
        pendingBookings: item.pendingBookings,
        cancelledBookings: item.cancelledBookings,

        totalExpectedQty: item.totalExpectedQty,
        totalProcuredQty: item.totalProcuredQty,
      };
    });

    return res.status(200).json({
      success: true,
      message: "Centre-wise analytics fetched successfully.",
      analytics: result,
    });
  } catch (error) {
    console.error("GET CENTRE WISE ANALYTICS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// ==========================================
// EXPORTS
// ==========================================
module.exports = {
  adminLogin,
  getAdminProfile,
  logoutAdmin,
  createOperator,
  getAllOperators,
  createProcureMentCenter,
  getAllProcurementCentres,
  toggleOperatorStatus,
  updateProcurementCentre,
  toggleProcurementCentreStatus,
  getDashboardStats,
  getBookingOverview,
  getProcurementReport,
  getAdminBookings,
  getCentreWiseAnalytics
};