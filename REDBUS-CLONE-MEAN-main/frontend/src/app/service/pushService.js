const webpush = require('web-push');

webpush.setVapidDetails(
    'mailto:test@test.com',
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
);

let subscriptions = [];

exports.subscribe = (req, res) => {
    subscriptions.push(req.body);
    res.status(201).json({});
};

exports.sendPush = async (payload) => {
    subscriptions.forEach(sub => {
        webpush.sendNotification(sub, JSON.stringify(payload));
    });
};
const pushService = require('./services/pushService');

app.post('/api/subscribe', pushService.subscribe);
