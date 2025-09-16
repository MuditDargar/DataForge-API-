const express = require('express');
const router = express.Router();
const { addUser, getUsers, updateUserStatus } = require('../controllers/userController');

router.post('/', addUser);
router.get('/', getUsers);
router.put('/:Userid/status', updateUserStatus);

module.exports = router;
