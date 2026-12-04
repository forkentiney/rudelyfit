const db = require('../models/queries');

async function getUser(req, res) {
	const user = await db.getUser(req.params.userId);
	res.json(user);
};

async function createUser(req, res, next) {
	try {
		await db.createUser(req.body.username, req.body.password, req.body.displayName);
	} catch(err) {
		return next(err);
	};
};

module.exports = {
	createUser,
	getUser,
};
