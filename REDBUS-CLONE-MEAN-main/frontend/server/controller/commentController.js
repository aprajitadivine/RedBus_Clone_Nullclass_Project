const Comment = require('../models/comment');

// Add Comment
exports.addComment = async (req, res) => {
    try {
        const comment = new Comment(req.body);
        const saved = await comment.save();
        res.status(200).json(saved);
    } catch (err) {
        res.status(500).json(err);
    }
};

// Get Comments by Post
exports.getComments = async (req, res) => {
    try {
        const comments = await Comment.find({ postId: req.params.postId });
        res.status(200).json(comments);
    } catch (err) {
        res.status(500).json(err);
    }
};
