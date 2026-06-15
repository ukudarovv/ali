const express = require('express');
const router = express.Router();
const newsController = require('../controllers/news.controller');

router.get('/', newsController.getNews);
router.get('/:slug', newsController.getNewsBySlug);

module.exports = router;
