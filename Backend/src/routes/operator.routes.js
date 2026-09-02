const express = require("express");
const router = express.Router();

const operatorController = require("../controllers/operator.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { operatorOnly } = require("../middlewares/operatorOnly.middleware");

router.post("/login", operatorController.operatorLogin);
router.get("/my-centre", authMiddleware.authMiddleware, operatorOnly, operatorController.getMyCentre);
router.post("/create-slot", authMiddleware.authMiddleware, operatorOnly, operatorController.createSlot);
router.get("/today-slots", authMiddleware.authMiddleware, operatorOnly, operatorController.getTodaySlots);
router.get("/today-overview", authMiddleware.authMiddleware, operatorOnly, operatorController.getTodayOverview);

module.exports = router;