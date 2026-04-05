const express = require('express');
const router = express.Router();
const reviewController = require('../controller/reviewController');

router.post('/add', reviewController.addReview);
router.get('/:routeId', reviewController.getReviews);
router.patch('/:reviewId/helpful', reviewController.voteHelpful);
router.post('/:reviewId/reply', reviewController.replyToReview);
router.patch('/:reviewId/flag', reviewController.flagReview);

module.exports = router;
