const { Router } = require('express');
const { createUser } = require('../controllers/user');
const cors = require('cors');

const router = Router();

router.post('/', createUser);

module.exports = router;
