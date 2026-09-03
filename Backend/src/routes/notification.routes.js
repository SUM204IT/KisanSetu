const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const notificationController = require("../controllers/notification.controller");

router.get(
  "/",
  authMiddleware.authMiddleware,
  notificationController.getMyNotifications
);

router.patch(
  "/:notificationId/read",
  authMiddleware.authMiddleware,
  notificationController.markNotificationAsRead
);

router.patch(
  "/read-all",
  authMiddleware.authMiddleware,
  notificationController.markAllNotificationsAsRead
);

module.exports = router;