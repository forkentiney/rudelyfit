const { Router } = require('express');
const db = require('../models/queries');
const jwt = require('jsonwebtoken');
const auth = require('../controllers/auth');

//const { getUserById } = require('../controllers/user');

const router = Router();

router.get('/', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user = {
				id: authData.user.id,
				username: authData.user.username,
				display_name: authData.user.display_name,
			};
			res.json(user);
		};
	});
});

module.exports = router;
