const Farmer = require("../models/farmer.model");
const ProcurementCentre = require("../models/procurementCentre.model");
const Slot = require("../models/slot.model");
const Booking = require("../models/booking.model");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

//frontend integration done
const farmerRegistration = async (req, res) => {
  try {
    const {
      farmerId,
      name,
      mobile,
      village,
      district,
      state,
      password,
      confirmPassword,
      preferredLanguage,
    } = req.body;

    // Validate input
    if (
      !farmerId ||
      !name ||
      !mobile ||
      !village ||
      !district ||
      !state ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required details.",
      });
    }

    // Check password confirmation
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match.",
      });
    }

    // Check if farmer already exists
    const existingFarmer = await Farmer.findOne({
      $or: [{ farmerId }, { mobile }],
    });

    if (existingFarmer) {
      return res.status(409).json({
        success: false,
        message: "Farmer already registered. Please login.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create farmer
    const newFarmer = await Farmer.create({
      farmerId,
      name,
      mobile,
      village,
      district,
      state,
      password: hashedPassword,
      preferredLanguage: preferredLanguage || "hindi",
    });

    return res.status(201).json({
      success: true,
      message: "Farmer registered successfully.",
      farmer: {
        id: newFarmer._id,
        farmerId: newFarmer.farmerId,
        name: newFarmer.name,
        mobile: newFarmer.mobile,
        village: newFarmer.village,
        district: newFarmer.district,
        state: newFarmer.state,
        preferredLanguage: newFarmer.preferredLanguage,
      },
    });
  } catch (error) {
    console.log("FARMER REGISTER ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
//frontend integration done
const farmerLogin = async (req, res) => {
  try {
    const { farmerId, password } = req.body;

    // Validate input
    if (!farmerId || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide farmer ID and password.",
      });
    }

    // Find farmer and explicitly select password
    const farmer = await Farmer.findOne({ farmerId }).select("+password");

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found. Please register first.",
      });
    }

    // Check if account is active
    if (!farmer.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive.",
      });
    }

    // Verify password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      farmer.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Incorrect farmer ID or password.",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: farmer._id,
        farmerId: farmer.farmerId,
        name: farmer.name,
        mobile: farmer.mobile,
        role: "farmer"
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // Remove password before sending response
    farmer.password = undefined;

    return res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({
        success: true,
        message: "Farmer logged in successfully.",
        farmer,
      });
  } catch (error) {
    console.log("FARMER LOGIN ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const farmerProfile = async (req, res) => {
    try {
        const farmer = await Farmer.findById(req.user.id)
            .select("-password");

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message: "Farmer profile not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Farmer details fetched successfully.",
            farmer
        });

    } catch (error) {
        console.error("FARMER PROFILE ERROR =>", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
          });
        }
};

const getAvailableCentres = async (req, res) => {
  try {
    const centres = await ProcurementCentre.find({
      isActive: true,
    });

    return res.status(200).json({
      success: true,
      message: "Available procurement centres fetched successfully.",
      centres,
    });

  } catch (error) {
    console.error("GET AVAILABLE CENTRES ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getAvailableSlots = async (req, res) => {
  try {
    const { centreId } = req.params;

    // Validate centre ID
    if (!mongoose.Types.ObjectId.isValid(centreId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid centre ID.",
      });
    }

    // Get today's date range
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const slots = await Slot.find({
      centre: centreId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
      status: {
        $ne: "closed",
      },
    })
      .sort({ startTime: 1 })
      .select(
        "centre date startTime endTime capacity bookedCount status"
      );

    return res.status(200).json({
      success: true,
      message: "Available slots fetched successfully.",
      slots,
    });

  } catch (error) {
    console.error("GET AVAILABLE SLOTS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const bookSlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const { crop, expectedQty } = req.body;

    // -----------------------------
    // 1. Validate input
    // -----------------------------

    if (!slotId || !crop || expectedQty === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide slot, crop and expected quantity.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(slotId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid slot ID.",
      });
    }

    if (expectedQty <= 0) {
      return res.status(400).json({
        success: false,
        message: "Expected quantity must be greater than 0.",
      });
    }

    // -----------------------------
    // 2. Find logged-in farmer
    // -----------------------------

    const farmer = await Farmer.findById(req.user.id);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found.",
      });
    }

    // -----------------------------
    // 3. Find selected slot
    // -----------------------------

    const slot = await Slot.findById(slotId);

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Slot not found.",
      });
    }

    // -----------------------------
    // 4. Check slot status
    // -----------------------------

    if (slot.status !== "open") {
      return res.status(400).json({
        success: false,
        message: "This slot is not available for booking.",
      });
    }

    // -----------------------------
    // 5. Check capacity
    // -----------------------------

    if (slot.bookedCount >= slot.capacity) {
      return res.status(400).json({
        success: false,
        message: "This slot is full.",
      });
    }

    // -----------------------------
    // 6. Check duplicate booking
    // -----------------------------

    const existingBooking = await Booking.findOne({
      farmer: farmer._id,
      slot: slot._id,
      status: {
        $nin: ["cancelled", "no_show"],
      },
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: "You have already booked this slot.",
        booking: existingBooking,
      });
    }

    // -----------------------------
    // 7. Generate next token
    // -----------------------------

    const lastBooking = await Booking.findOne({
      centre: slot.centre,
      date: slot.date,
    }).sort({ createdAt: -1 });

    let tokenNumber = 1;

    if (lastBooking) {
      const lastTokenNumber = parseInt(
        lastBooking.token.replace(/\D/g, "")
      );

      tokenNumber = lastTokenNumber + 1;
    }

    const token = `A${String(tokenNumber).padStart(3, "0")}`;

    // -----------------------------
    // 8. Create booking
    // -----------------------------

    const booking = await Booking.create({
      farmer: farmer._id,
      centre: slot.centre,
      slot: slot._id,
      date: slot.date,
      token,
      crop,
      expectedQty,
      status: "booked",
    });

    // -----------------------------
    // 9. Update slot
    // -----------------------------

    slot.bookedCount += 1;

    if (slot.bookedCount >= slot.capacity) {
      slot.status = "full";
    }

    await slot.save();

    // -----------------------------
    // 10. Return response
    // -----------------------------

    return res.status(201).json({
      success: true,
      message: "Slot booked successfully.",
      booking,
    });

  } catch (error) {
    console.error("BOOK SLOT ERROR =>", error);

    // Duplicate token protection
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Unable to generate booking token. Please try again.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      farmer: req.user.id,
    })
      .populate("centre", "name village district state")
      .populate("slot", "date startTime endTime")
      .sort({ date: -1, createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully.",
      bookings,
    });

  } catch (error) {
    console.error("GET MY BOOKINGS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

module.exports = {
    farmerRegistration,
    farmerLogin,
    farmerProfile,
    getAvailableCentres,
    getAvailableSlots,
    bookSlot,
    getMyBookings
}