const { Router } = require('express');
const { createUser } = require('../controllers/user');
const cors = require('cors');

const router = Router();

router.use(cors({ origin: 'http://localhost:5173' }));

router.post('/', createUser);

module.exports = router;
