const Post = require('../models/post');

// Create Post
exports.createPost = async (req, res) => {
    try {
        const newPost = new Post(req.body);
        const saved = await newPost.save();
        res.status(200).json(saved);
    } catch (err) {
        res.status(500).json(err);
    }
};

// Get All Posts
exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json(err);
    }
};

// Like Post
exports.likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        post.likes += 1;
        await post.save();
        res.status(200).json(post);
    } catch (err) {
        res.status(500).json(err);
    }
};
