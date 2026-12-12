const { Router } = require('express');
const db = require('../models/queries');
const jwt = require('jsonwebtoken');

const auth = require('../controllers/auth');

const router = Router();

router.get('/', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const userPrograms = await db.getProgramsByUserID(user_id);
			res.json(userPrograms);
		};
	});
});

module.exports = router;
