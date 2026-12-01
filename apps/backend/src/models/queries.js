const db = require('./database');

async function getUser(id) {
	const { rows } = await db.query(`
		SELECT * FROM user_data
		WHERE id = ${id};
	`);

	return rows;
};

async function getAllExercisesSortedByCategory() {
	const { rows } = await db.query(`
		SELECT e.exercise_name, c.category_name
		FROM exercise e
		INNER JOIN exercise_category ec ON e.id = ec.exercise_id
		INNER JOIN category c ON ec.category_id = c.id
		ORDER BY c.category_name;
	`);

	return rows;
};

async function getCategoriesForExercise(exercise) {
	const { rows } = await db.query(`
		SELECT c.category_name
		FROM exercise e
		INNER JOIN exercise_category ec ON e.id = ec.exercise_id
		INNER JOIN category c ON ec.category_id = c.id
		WHERE e.exercise_name = ${exercise};
	`);

	return rows;
};

async function createUser(user_name, display_name = user_name) {
	await db.query(`
		INSERT INTO user_data (user_name, display_name)
		VALUES (${user_name}, ${display_name});
	`);
	console.log(`User ${displayName} created.`);
};

async function createExercise(exercise_name, category) {
	await db.query(`
		INSERT INTO exercise (exercise_name)
		VALUES (${exercise_name});

		INSERT INTO exercise_category (exercise_id, category_id)
		SELECT e.id, c.id
		FROM exercise e
		CROSS JOIN category c
		WHERE e.exercise_name = ${exercise_name}
		AND c.category_name = ${category}; 
	`);
	console.log(`Exercise ${exercise_name} created.`);
};

module.exports = {
	getUser,
	getAllExercisesSortedByCategory,
	getCategoriesForExercise,
};
