const { Router } = require('express');
const cors = require('cors');
const db = require('../models/queries');
const jwt = require('jsonwebtoken');

const auth = require('../controllers/auth');

const router = Router();

//const verifyUser = async (username, password) => {
//	const user = await db.getUserByUsername(username);
//	if (!user) return "User not found";
//	if (user.password !== password) return "Incorrect password";
//	return {
//		id: user.id,
//		username: user.username,
//		displayName: user.display_name,
//		created: user.created,
//		lastUpdate: user.last_update,
//	}
//}

router.post('/', auth.passport.authenticate('local', { failureMessage: false, session: false, }), function (req, res) {
	// Need to get user as
	// const user = {id: , username: };
	const user = req.user;
	console.log(user);

	jwt.sign({user: user}, process.env.JWT_SECRET, (err, token) => {
		console.log(token);
		res.json({
			token: token
		});
	});
});

module.exports = router;
