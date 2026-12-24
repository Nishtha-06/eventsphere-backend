//// Creates notifications in MongoDB and sends them instantly through Socket.IO.

const Notification = require('../models/notificationModel');
const { getIO } = require("../sockets/socket");

//Creates a notification for one user.
const createNotification = async ({
    user,
    title,
    message,
    type = "SYSTEM",
    relatedEvent
}) => {
    try {
        const notification = await Notification.create({
            user,
            title,
            message,
            type,
            relatedEvent,
        })
        // Send real-time notification to the user's room.
        getIO().to(user.toString()).emit("notification", notification);

        return notification;
    }
    catch (error) {
        throw new Error("Failed to create notification");
    }
}

//Creates notifications for multiple users at once.
const createBulkNotifications = async (notifications) => {
  try {
    const createdNotifications = await Notification.insertMany(notifications);
   
    // Send each notification to its respective user.
    const io = getIO();

    createdNotifications.forEach((notification) => {
      io.to(notification.user.toString()).emit("notification", notification);
    });

    return createdNotifications;
  } catch (error) {
    throw new Error("Failed to create bulk notifications");
  }
};

module.exports = {
  createNotification,
  createBulkNotifications,
};