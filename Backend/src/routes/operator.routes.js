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
router.get("/slots/:slotId/queue", authMiddleware.authMiddleware, operatorOnly, operatorController.getCurrentQueue);
router.get("/today-procurement-summary", authMiddleware.authMiddleware, operatorOnly, operatorController.getTodayProcurementSummary);
router.post("/logout", operatorController.logoutOperator);
router.post("/slots/:slotId/check-in", authMiddleware.authMiddleware, operatorOnly, operatorController.checkInFarmer);
router.post("/slots/:slotId/call-next", authMiddleware.authMiddleware, operatorOnly, operatorController.callNextFarmer);
router.patch("/slots/:slotId/complete-current", authMiddleware.authMiddleware, operatorOnly, operatorController.completeCurrentFarmer);
router.patch("/slots/:slotId/no-show", authMiddleware.authMiddleware, operatorOnly, operatorController.markNoShow);


module.exports = router;