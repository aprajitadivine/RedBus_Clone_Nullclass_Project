const express = require('express');
const router = express.Router();
const postController = require('../controller/postController');

router.post('/create', postController.createPost);
router.get('/all', postController.getPosts);
router.put('/like/:id', postController.likePost);

module.exports = router;
