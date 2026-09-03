const Notification = require("../models/Notification");

const createNotification = async ({
  farmer,
  booking = null,
  type,
  title,
  message,
}) => {
  try {
    const notification = await Notification.create({
      farmer,
      booking,
      type,
      title,
      message,
    });

    return notification;
  } catch (error) {
    console.error("CREATE NOTIFICATION ERROR =>", error);
    throw error;
  }
};

module.exports = {
  createNotification,
};