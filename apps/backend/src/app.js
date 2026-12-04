const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes');
const cors = require('cors');

const app = express();

const corsOptions = {
	origin: "false",
};

//app.use(cors(corsOptions));
app.use(bodyParser.json());

app.use('/users', routes.user);
app.use('/exercises', routes.exercise);
app.use('/sign-up', routes.signUp);
//app.use('/programs', routes.program);
//app.use('/sets', routes.set);

app.listen(process.env.PORT, (error) => {
	if (error) throw error;
	console.log(`Listening on port ${process.env.PORT}`);
});
