const Operator = require("../models/operator.model");
const ProcurementCentre = require("../models/procurementCentre.model");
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


module.exports = {
  operatorLogin,
  getMyCentre
};