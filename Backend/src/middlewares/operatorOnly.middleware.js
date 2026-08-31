const operatorOnly = (req, res, next) => {
  if (req.user.role !== "Operator") {
    return res.status(403).json({
      success: false,
      message: "Operator access required.",
    });
  }

  next();
};

module.exports = { operatorOnly };