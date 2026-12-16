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

router.get('/:programName', auth.verifyToken, (req, res) => {
	jwt.verify(req.token, process.env.JWT_SECRET, async (err, authData) => {
		if (err) {
			res.sendStatus(403);
		} else {
			const user_id = authData.user.id;
			const programDetails = await db.getProgramDetails(user_id, req.params.programName);
			res.json(programDetails);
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
				await db.createProgram(user_id, req.body.program_name);
				res.sendStatus(200);
			} catch (error) {
				res.sendStatus(500);
			}
		};
	});
});

module.exports = router;
