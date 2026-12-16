const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const db = require('./models/queries');

const app = express();

app.use(cors({
	origin: '*',
	credentials: true,
}));
app.use(bodyParser.json());
app.use('/api/profile', routes.user);
app.use('/api/exercises', routes.exercises);
app.use('/api/categories', routes.categories);
app.use('/api/register', routes.register);
app.use('/api/login', routes.login);
app.use('/api/programs', routes.programs);
app.use('/api/sets', routes.sets);

app.listen(process.env.PORT, (error) => {
	if (error) throw error;
	console.log(`Listening on port ${process.env.PORT}`);
});
