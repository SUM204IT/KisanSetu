const farmerOnly = (req, res, next) => {
  if (req.user.role !== "Farmer") {
    return res.status(403).json({
      success: false,
      message: "Admin access required.",
    });
  }

  next();
};

module.exports = { farmerOnly };