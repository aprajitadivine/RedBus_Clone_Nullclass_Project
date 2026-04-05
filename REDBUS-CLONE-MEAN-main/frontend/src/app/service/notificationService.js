const emailService = require('./emailService');
const smsService = require('./smsService');
const pushService = require('./pushService');

exports.sendNotification = async (user, message) => {
    try {
        // Email
        if (user.email) {
            await emailService.sendEmail(
                user.email,
                'TedBus Notification',
                message
            );
        }

        // SMS
        if (user.phone) {
            await smsService.sendSMS(
                user.phone,
                message
            );
        }

        // Push
        await pushService.sendPush({
            title: 'TedBus',
            body: message
        });

    } catch (err) {
        console.log('Notification Error:', err);
    }
};
