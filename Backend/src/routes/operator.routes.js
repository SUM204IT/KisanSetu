const express = require("express");
const router = express.Router();

const operatorController = require("../controllers/operator.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { operatorOnly } = require("../middlewares/operatorOnly.middleware");

router.post("/login", operatorController.operatorLogin);
router.get("/my-centre", authMiddleware.authMiddleware, operatorOnly, operatorController.getMyCentre);

module.exports = router;