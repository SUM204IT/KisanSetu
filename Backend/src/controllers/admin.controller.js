const Admin = require("../models/Admin.model");
const Operator = require("../models/operator.model");
const ProcurementCentre = require("../models/procurementCentre.model");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const adminLogin = async (req, res) => {
  try {
    // Fetch details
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

    // Check if admin is active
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

    // Send token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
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

const createOperator = async (req, res) => {
  try {
    if(req.user.role !== "Admin"){
      return res.status(403).json({
        success: false,
        message: "Unauthorized access"
      })
    };

    const {
      operatorId,
      name,
      mobile,
      password,
      assignedCentre
      //assigned center is just the id of the procurement centers database
    } = req.body;

    //validate input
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
  } 
  catch (error) {
  console.error("CREATE OPERATOR ERROR =>", error);

  return res.status(500).json({
    success: false,
    message: error.message
  });
}
}

const getAllOperators = async (req, res) => {
  try {
    const allOperators = await Operator.find()
      .select("-password")
      .populate("assignedCentre", "centreId name");

    return res.status(200).json({
      success: true,
      message: "Successfully fetched all operators.",
      operators: allOperators,
    });

  } catch (error) {
    console.error("GET ALL OPERATORS ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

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
    const existingCentre = await ProcurementCentre.findOne({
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
    console.error("CREATE CENTRE ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getAllProcurementCentres = async (req, res) => {
  try {
    const centres = await ProcurementCentre.find();

    return res.status(200).json({
      success: true,
      message: "Successfully fetched all procurement centres.",
      centres,
    });

  } catch (error) {
    console.error("GET ALL CENTRES ERROR =>", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

module.exports = {
  adminLogin,
  createOperator,
  getAllOperators,
  createProcureMentCenter,
  getAllProcurementCentres
};