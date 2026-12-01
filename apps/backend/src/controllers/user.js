const db = require('../models/queries');

async function getUser(req, res) {
	const user = await db.getUser(req.params.userId);
	res.json(user);
};

module.exports = {
	getUser,
};
