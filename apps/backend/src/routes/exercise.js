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
			const categories = await db.getCategoriesByUserID(user_id);
			res.json(categories);
		};
	});
});

router.get('/:categoryName', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const exercises = await db.getExercisesInCategory(user_id, req.params.categoryName);
			res.json(exercises);
		};
	});
});

router.get('/:categoryName/:exerciseName', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const exerciseDetails = await db.getExerciseDetails(user_id, req.params.exerciseName);
			res.json(exerciseDetails);
		};
	});
});

module.exports = router;
