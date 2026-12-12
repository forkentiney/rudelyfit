const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const db = require('./models/queries');

const app = express();

app.use(cors({
	origin: 'http://localhost:5173',
	credentials: true,
}));
app.use(bodyParser.json());
app.use('/profile', routes.user);
app.use('/categories', routes.exercise);
app.use('/register', routes.register);
app.use('/login', routes.login);
app.use('/programs', routes.program);
//app.use('/sets', routes.set);

app.listen(process.env.PORT, (error) => {
	if (error) throw error;
	console.log(`Listening on port ${process.env.PORT}`);
});
