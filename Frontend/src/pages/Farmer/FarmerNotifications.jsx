import { useEffect, useState } from "react";
import {
  getMyNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../../services/notification.api";

const FarmerNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyNotifications();

      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (error) {
      console.error("FETCH NOTIFICATIONS ERROR =>", error);
      setError(
        error.response?.data?.message || "Unable to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification._id === notificationId
            ? { ...notification, isRead: true }
            : notification
        )
      );
    } catch (error) {
      console.error("MARK READ ERROR =>", error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllNotificationsAsRead();

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );
    } catch (error) {
      console.error("MARK ALL READ ERROR =>", error);
    }
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "booking_confirmed":
        return "📅";
      case "check_in":
        return "✅";
      case "turn_called":
        return "🔔";
      case "procurement_completed":
        return "🌾";
      default:
        return "📢";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading notifications...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Notifications 🔔
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                {unreadCount > 0
                  ? `${unreadCount} unread notification${
                      unreadCount > 1 ? "s" : ""
                    }`
                  : "You're all caught up!"}
              </p>
            </div>

            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition"
              >
                Mark all as read
              </button>
            )}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-4">
            {error}
          </div>
        )}

        {/* Empty State */}
        {notifications.length === 0 && !error && (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <div className="text-5xl mb-4">🔔</div>

            <h2 className="text-lg font-semibold text-gray-800">
              No notifications
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Your booking and procurement updates will appear here.
            </p>
          </div>
        )}

        {/* Notification List */}
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification._id}
              onClick={() =>
                !notification.isRead &&
                handleMarkAsRead(notification._id)
              }
              className={`bg-white rounded-2xl shadow-sm border p-4 cursor-pointer transition hover:shadow-md ${
                !notification.isRead
                  ? "border-green-300 bg-green-50/40"
                  : "border-gray-100"
              }`}
            >
              <div className="flex gap-4">
                {/* Icon */}
                <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-xl shrink-0">
                  {getNotificationIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-gray-800">
                      {notification.title}
                    </h3>

                    {!notification.isRead && (
                      <span className="w-2.5 h-2.5 bg-green-600 rounded-full mt-2 shrink-0" />
                    )}
                  </div>

                  <p className="text-sm text-gray-600 mt-1">
                    {notification.message}
                  </p>

                  <p className="text-xs text-gray-400 mt-2">
                    {formatDate(notification.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FarmerNotifications;