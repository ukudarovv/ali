const express = require('express');
const router = express.Router();
const projectController = require('../controllers/project.controller');
const commentController = require('../controllers/comment.controller');
const likeController = require('../controllers/like.controller');
const { protect, optionalAuth } = require('../middleware/auth.middleware');
const { uploadScreenshots } = require('../middleware/upload.middleware');

router.get('/', projectController.getProjects);
router.get('/:id', optionalAuth, projectController.getProject);
router.post('/', protect, projectController.createProject);
router.put('/:id', protect, projectController.updateProject);
router.delete('/:id', protect, projectController.deleteProject);
router.post('/:id/screenshots', protect, uploadScreenshots, projectController.uploadScreenshots);

router.get('/:id/comments', commentController.getComments);
router.post('/:id/comments', protect, commentController.addComment);
router.post('/:id/like', protect, likeController.likeProject);
router.delete('/:id/like', protect, likeController.unlikeProject);
router.get('/:id/like', protect, likeController.checkLike);

module.exports = router;
