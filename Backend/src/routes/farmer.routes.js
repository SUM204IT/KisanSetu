const express = require("express");
const router = express.Router();

const farmerController = require("../controllers/farmer.controller");
const farmerAuthMiddleware = require("../middlewares/farmer.middleware");

router.post("/register", farmerController.farmerRegistration);
router.post("/login", farmerController.farmerLogin);
router.get("/my-profile", farmerAuthMiddleware.farmerAuthMiddleware, farmerController.farmerProfile);

module.exports = router;