const Notification = require('../models/notificationModel');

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
    return createdNotifications;
  } catch (error) {
    throw new Error("Failed to create bulk notifications");
  }
};

module.exports = {
  createNotification,
  createBulkNotifications,
};