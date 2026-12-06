const { Router } = require('express');
const cors = require('cors');
const db = require('../models/queries');
const jwt = require('jsonwebtoken');

const passport = require('passport');
const session = require('express-session');
const LocalStrategy = require('passport-local').Strategy;

const router = Router();

// Passport user authentication
router.use(session({ secret: process.env.JWT_SECRET, resave: false, saveUninitialized: false }));
router.use(passport.session());

passport.use(
	new LocalStrategy(async (username, password, done) => {
		try {
			const result = await db.getUserByUsername(username);
			const user = result[0];

			if (!user) {
				return done(null, false, { message: "Incorrect username" });
			}
			if (user.password !== password) {
				return done(null, false, { message: "Incorrect password" });
			}
			return done(null, user);
		} catch(err) {
			return done(err);
		}
	})
);
passport.serializeUser((user, done) => {
	done(null, user.id);
});
passport.deserializeUser(async (id, done) => {
	try {
		const result = await db.getUserById(id);
		const user = result[0];

		done(null, user);
	} catch(err) {
		done(err);
	}
});

router.post('/', passport.authenticate('local', { failureMessage: true, }), (req, res) => {
	// Need to get user as
	// const user = {id: , username: };
	const user = req.user;

	jwt.sign({user: user}, process.env.JWT_SECRET, (err, token) => {
		res.json({
			token: token
		});
	});
});

function verifyToken(req, res, next) {
	const bearerHeader = req.headers['authorization'];
	if (typeof bearerHeader !== 'undefined') {
		const bearer = bearerHeader.split();
		const bearerToken = bearer[1];
		req.token = bearerToken;
		next();
	} else {
		res.sendStatus(403);
	}
}

module.exports = router;
