const cron = require('node-cron');
const Booking = require('../models/booking');
const notificationService = require('../services/notificationService');

cron.schedule('0 * * * *', async () => {
    const bookings = await Booking.find();

    bookings.forEach(async (b) => {
        await notificationService.sendNotification(
            {
                email: b.email,
                phone: b.phone
            },
            'Reminder: Your journey is coming soon!'
        );
    });
});
