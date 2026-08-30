const Farmer = require("../models/farmer.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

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


module.exports = {
    farmerRegistration,
    farmerLogin,
    farmerProfile
}