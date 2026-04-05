const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    userId: String,
    username: String,
    title: String,
    content: String,
    imageUrl: String,
    likes: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', postSchema);
