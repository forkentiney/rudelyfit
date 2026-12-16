#! /usr/bin/env node

const { Client } = require('pg');

const createTables = `
CREATE TABLE IF NOT EXISTS user_data (
	id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	username VARCHAR ( 255 ) NOT NULL UNIQUE,
	password VARCHAR ( 255 ) NOT NULL,
	display_name VARCHAR ( 255 ),
	created DATE NOT NULL DEFAULT CURRENT_DATE,
	last_update DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS program (
	id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	user_id INTEGER REFERENCES user_data (id) ON DELETE CASCADE,
	name VARCHAR ( 255 ) NOT NULL,
	created DATE NOT NULL DEFAULT CURRENT_DATE,
	last_update DATE NOT NULL DEFAULT CURRENT_DATE,
	UNIQUE (user_id, name)
);

CREATE TABLE IF NOT EXISTS exercise (
	id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	user_id INTEGER REFERENCES user_data (id) ON DELETE CASCADE,
	name VARCHAR ( 255 ) NOT NULL,
	type VARCHAR ( 255 ),
	description VARCHAR ( 255 ),
	created DATE NOT NULL DEFAULT CURRENT_DATE,
	last_update DATE NOT NULL DEFAULT CURRENT_DATE,
	UNIQUE (user_id, name)
);

CREATE TABLE IF NOT EXISTS set (
	id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	user_id INTEGER REFERENCES user_data (id) ON DELETE CASCADE,
	program_id INTEGER REFERENCES program (id) ON DELETE CASCADE,
	exercise_id INTEGER REFERENCES exercise (id) ON DELETE CASCADE,
	weight REAL,
	reps REAL,
	duration REAL,
	distance REAL,
	speed REAL,
	created DATE NOT NULL DEFAULT CURRENT_DATE,
	last_update DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS category (
	id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	user_id INTEGER REFERENCES user_data (id) ON DELETE CASCADE,
	name VARCHAR ( 255 ) NOT NULL,
	created DATE NOT NULL DEFAULT CURRENT_DATE,
	last_update DATE NOT NULL DEFAULT CURRENT_DATE,
	UNIQUE (user_id, name)
);

CREATE TABLE IF NOT EXISTS exercise_category (
	id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	exercise_id INTEGER REFERENCES exercise (id) ON DELETE CASCADE,
	category_id INTEGER REFERENCES category (id) ON DELETE CASCADE,
	UNIQUE (exercise_id, category_id)
);
`;

// Tables currently populated with user_id of first user.
// This will change in future. 
const populateTables = `
INSERT INTO user_data (username, display_name, password)
VALUES ('jseverud', 'Joshua', '123456');

INSERT INTO exercise (user_id, name)
VALUES 
	(1, 'shoulder_external_rotation'), 
	(1, 'flat_dumbbell_bench_press'), 
	(1, 'dumbbell_row'), 
	(1, 'lateral_dumbbell_raise'), 
	(1, 'lat_pulldown'), 
	(1, 'cable_push_down_(single_arm)'), 
	(1, 'dumbbell_curl'), 
	(1, 'inclined_treadmill'), 
	(1, 'romanian_deadlift'), 
	(1, 'barbell_squat'), 
	(1, 'bulgarian_split_squat'), 
	(1, 'single-leg_hip_thrusts'), 
	(1, 'standing_calf_raise');

INSERT INTO category (user_id, name)
VALUES 
	(1, 'shoulders'),
	(1, 'chest'),
	(1, 'back'),
	(1, 'triceps'),
	(1, 'biceps'),
	(1, 'cardio'),
	(1, 'legs'),
	(1, 'core');

INSERT INTO exercise_category (exercise_id, category_id)
VALUES
	(1, 1),
	(1, 3),
	(2, 2),
	(2, 4),
	(3, 3),
	(3, 5),
	(4, 1),
	(5, 3),
	(5, 5),
	(6, 4),
	(7, 5),
	(8, 6),
	(9, 3),
	(9, 7),
	(10, 7),
	(10, 3),
	(11, 7),
	(12, 7),
	(13, 7);
`;

const host = process.env.DATABASE_URL;
const user = process.env.DATABASE_USER;
const database = process.env.DATABASE_NAME;
const password = process.env.DATABASE_PASSWORD;
const port = process.env.DATABASE_PORT;

async function main() {
	const client = new Client({
		connectionString: `postgresql://${user}:${password}@${host}:${port}/${database}`,
	});
	console.log("Creating tables if they don't exist...");
	await client.connect();
	await client.query(createTables);
	console.log("Tables created.");
	console.log("Populating tables if empty...");
	const { rows } = await client.query('SELECT * FROM user_data;');
	if (rows.length === 0) {
		await client.query(populateTables)
		await client.end();
		console.log("Tables populated with new data.");
	} else {
		await client.end();
		console.log("Tables already populated with data. Nothing changed.");
	};
};

main();
