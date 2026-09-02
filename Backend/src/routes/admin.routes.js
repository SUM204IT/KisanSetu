const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { adminOnly } = require("../middlewares/adminOnly.middleware");

router.post("/login", adminController.adminLogin);
router.post("/register/operator", authMiddleware.authMiddleware, adminOnly,  adminController.createOperator);
router.get("/all/operators", authMiddleware.authMiddleware, adminOnly, adminController.getAllOperators);
router.post("/create/procurementCenter", authMiddleware.authMiddleware, adminOnly, adminController.createProcureMentCenter);
router.get("/getAll/procurementCenters", authMiddleware.authMiddleware, adminOnly, adminController.getAllProcurementCentres);
router.get("/profile", authMiddleware.authMiddleware, adminOnly, adminController.getAdminProfile);
router.post("/logout", adminController.logoutAdmin);
router.patch("/operator/:operatorId/status", authMiddleware.authMiddleware, adminOnly, adminController.toggleOperatorStatus);
router.patch("/procurementCenter/:centreId", authMiddleware.authMiddleware, adminOnly, adminController.updateProcurementCentre);
router.patch("/procurementCenter/:centreId/status", authMiddleware.authMiddleware, adminOnly, adminController.toggleProcurementCentreStatus);
router.get("/dashboard/stats", authMiddleware.authMiddleware, adminOnly, adminController.getDashboardStats);
router.get("/booking/overview", authMiddleware.authMiddleware, adminOnly, adminController.getBookingOverview);
router.get("/procurement/report", authMiddleware.authMiddleware, adminOnly, adminController.getProcurementReport);
router.get("/bookings", authMiddleware.authMiddleware, adminOnly, adminController.getAdminBookings);
router.get("/analytics/centre-wise", authMiddleware.authMiddleware, adminOnly, adminController.getCentreWiseAnalytics);

module.exports = router;