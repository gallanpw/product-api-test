const express = require('express');
const { createMerek, getAllMerek, getMerekById, updateMerek, deleteMerek } = require('../controllers/merekController.js');

const router = express.Router();

router.post('/', createMerek);
router.get('/', getAllMerek);
router.get('/:id', getMerekById);
router.put('/:id', updateMerek);
router.delete('/:id', deleteMerek);

module.exports = router;