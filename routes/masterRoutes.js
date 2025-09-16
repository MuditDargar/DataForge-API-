const express = require('express');
const router = express.Router();
const { addMaster, getMasters, updateMasterStatus } = require('../controllers/masterController');

router.post('/', addMaster);
router.get('/', getMasters);
router.put('/:id/status', updateMasterStatus);

module.exports = router;
