const express = require('express');
const router = express.Router();
const {
  listResumes, getResume, createResume, updateResume, deleteResume, duplicateResume,
} = require('../controllers/resumeController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', listResumes);
router.get('/:id', getResume);
router.post('/', createResume);
router.put('/:id', updateResume);
router.delete('/:id', deleteResume);
router.post('/:id/duplicate', duplicateResume);

module.exports = router;
