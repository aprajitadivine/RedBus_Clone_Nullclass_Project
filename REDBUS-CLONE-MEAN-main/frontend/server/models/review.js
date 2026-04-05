const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    routeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Route'
    },
    userId: String,
    username: String,
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    comment: String,
    photos: {
        type: [String],
        default: []
    },
    helpfulVotes: {
        type: Number,
        default: 0
    },
    replies: [
        {
            userId: String,
            username: String,
            message: String,
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ],
    moderation: {
        isFlagged: {
            type: Boolean,
            default: false
        },
        flagReason: {
            type: String,
            default: ''
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Review', reviewSchema);
