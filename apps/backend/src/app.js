const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes');

const app = express();

app.use(bodyParser.json());

app.use('/users', routes.user);
app.use('/exercises', routes.exercise);
//app.use('/programs', routes.program);
//app.use('/sets', routes.set);

app.listen(process.env.PORT, (error) => {
	if (error) throw error;
	console.log(`Listening on port ${process.env.PORT}`);
});
