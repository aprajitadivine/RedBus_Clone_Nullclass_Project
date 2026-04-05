const Review = require('../models/review');
const Route = require('../models/route');

const recomputeRouteRating = async (routeId) => {
    const reviews = await Review.find({ routeId });

    const avg = reviews.length
        ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        : 0;

    await Route.findByIdAndUpdate(routeId, {
        averageRating: Number(avg.toFixed(2)),
        totalReviews: reviews.length
    });
};

// Add Review
exports.addReview = async (req, res) => {
    try {
        const { routeId, rating, comment, userId, username, photos } = req.body;

        const review = new Review({
            routeId,
            rating,
            comment,
            userId,
            username,
            photos: Array.isArray(photos) ? photos : []
        });

        await review.save();

        await recomputeRouteRating(routeId);

        res.status(200).json(review);

    } catch (err) {
        res.status(500).json(err);
    }
};

// Get Reviews for a Route
exports.getReviews = async (req, res) => {
    try {
        const sortBy = req.query.sortBy;
        const sort = sortBy === 'most-helpful'
            ? { helpfulVotes: -1, createdAt: -1 }
            : { createdAt: -1 };

        const reviews = await Review.find({
            routeId: req.params.routeId
        }).sort(sort);

        res.status(200).json(reviews);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.voteHelpful = async (req, res) => {
    try {
        const review = await Review.findByIdAndUpdate(
            req.params.reviewId,
            { $inc: { helpfulVotes: 1 } },
            { new: true }
        );

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        return res.status(200).json(review);
    } catch (err) {
        return res.status(500).json(err);
    }
};

exports.replyToReview = async (req, res) => {
    try {
        const { userId, username, message } = req.body;

        const review = await Review.findById(req.params.reviewId);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        review.replies.push({ userId, username, message });
        await review.save();

        return res.status(200).json(review);
    } catch (err) {
        return res.status(500).json(err);
    }
};

exports.flagReview = async (req, res) => {
    try {
        const { reason } = req.body;

        const review = await Review.findById(req.params.reviewId);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        review.moderation = {
            isFlagged: true,
            flagReason: reason || 'inappropriate_content'
        };

        await review.save();
        return res.status(200).json(review);
    } catch (err) {
        return res.status(500).json(err);
    }
};
