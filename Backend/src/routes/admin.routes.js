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

module.exports = router;