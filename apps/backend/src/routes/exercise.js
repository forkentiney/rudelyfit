const { Router } = require('express');
const db = require('../models/queries');
const { getExercise } = require('../controllers/exercise');
const jwt = require('jsonwebtoken');

const auth = require('../controllers/auth');

const router = Router();

router.get('/by-category', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const exercisesByCategory = await db.getAllExercisesSortedByCategory(user_id);
			res.json(exercisesByCategory);
		};
	});
});

router.get('/:exerciseId', (req, res) => {
});

module.exports = router;
