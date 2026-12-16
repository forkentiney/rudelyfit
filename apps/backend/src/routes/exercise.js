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
			const exercises = await db.getExercisesByUserID(user_id);
			res.json(exercises);
		};
	});
});

router.get('/:exerciseName', auth.verifyToken, (req, res) => {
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

router.post('/new', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			try {
				await db.createExercise(user_id, req.body.name, req.body.category);
				res.sendStatus(200);
			} catch (error) {
				res.sendStatus(500);
			}
		};
	});
});

router.post('/delete/:exerciseName', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			try {
				await db.deleteExerciseByName(user_id, req.params.exerciseName);
				res.sendStatus(200);
			} catch (error) {
				res.sendStatus(500);
			}
		};
	});
});

module.exports = router;
