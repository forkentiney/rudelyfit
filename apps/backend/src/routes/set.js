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
			const sets = await db.getAllSetsByUserID(user_id);
			res.json(sets);
		};
	});
});

router.get('/:exerciseName', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const sets = await db.getSetsByExerciseName(user_id, req.params.exerciseName);
			res.json(sets);
		};
	});
});

router.get('/today/:exerciseName', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const sets = await db.getSetsByExerciseNameForToday(user_id, req.params.exerciseName);
			res.json(sets);
		};
	});
});

router.post('/new', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const program_id = req.body.program_id || null;
			const exercise_id = req.body.exercise_id;
			const weight = req.body.weight || null;
			const reps = req.body.reps || null;
			const duration = req.body.duration || null;
			const distance = req.body.distance || null;
			const speed = req.body.speed || null;
			try {
				await db.createSet(user_id, program_id, exercise_id, weight, reps, duration, distance, speed);
				res.sendStatus(200);
			} catch (error) {
				res.sendStatus(500);
			}
		};
	});
});

router.post('/delete/:setID', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			try {
				await db.deleteSetByID(user_id, req.params.setID);
				res.sendStatus(200);
			} catch (error) {
				res.sendStatus(500);
			}
		};
	});
});

module.exports = router;
