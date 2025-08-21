const express = require('express');
const router = express.Router();
const multer = require('multer');
const controller = require('./controller');

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/convert', upload.array('videos'), controller.convertVideos);

module.exports = router;
