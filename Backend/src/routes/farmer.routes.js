const express = require("express");
const router = express.Router();

const farmerController = require("../controllers/farmer.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { farmerOnly } = require("../middlewares/farmerOnly.middleware");

router.post("/register", farmerController.farmerRegistration);
router.post("/login", farmerController.farmerLogin);
router.get("/my-profile", authMiddleware.authMiddleware, farmerOnly, farmerController.farmerProfile);
router.get("/centres", authMiddleware.authMiddleware, farmerOnly, farmerController.getAvailableCentres);
router.get("/slots/:centreId", authMiddleware.authMiddleware, farmerOnly, farmerController.getAvailableSlots);
router.post("/book-slot/:slotId", authMiddleware.authMiddleware, farmerOnly, farmerController.bookSlot);
router.get("/my-bookings", authMiddleware.authMiddleware, farmerOnly, farmerController.getMyBookings);

module.exports = router;