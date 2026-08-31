const express = require("express");
const router = express.Router();

const farmerController = require("../controllers/farmer.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { farmerOnly } = require("../middlewares/farmerOnly.middleware");

router.post("/register", farmerController.farmerRegistration);
router.post("/login", farmerController.farmerLogin);
router.get("/my-profile", authMiddleware.authMiddleware, farmerOnly, farmerController.farmerProfile);

module.exports = router;