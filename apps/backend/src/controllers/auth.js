const db = require('../models/queries');

const jwt = require('jsonwebtoken');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

passport.use(
	new LocalStrategy(async (username, password, done) => {
		try {
			const result = await db.getUserByUsername(username);
			const user = result[0];

			if (!user) {
				return done(null, false, { messages: "Incorrect username" });
			}
			if (user.password !== password) {
				return done(null, false, { messages: "Incorrect password" });
			}
			return done(null, user);
		} catch(err) {
			return done(err);
		}
	})
);

function verifyToken(req, res, next) {
	const bearerHeader = req.headers['authorization'];
	if (typeof bearerHeader !== 'undefined') {
		const bearer = bearerHeader.split(' ');
		const bearerToken = bearer[1];
		req.token = bearerToken;
		next();
	} else {
		res.sendStatus(403);
	}
}

module.exports = {
	verifyToken,
	passport,
};
