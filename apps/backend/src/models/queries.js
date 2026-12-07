const db = require('./database');

async function getUserById(id) {
	const { rows } = await db.query(`
		SELECT * FROM user_data
		WHERE id = $1`, [id]);

	return rows;
};

async function getUserByUsername(username) {
	const { rows } = await db.query(`
		SELECT * FROM user_data
		WHERE username = $1`, [username]);

	return rows;
};

async function getAllExercisesSortedByCategory(user_id) {
	const { rows } = await db.query(`
		SELECT e.exercise_name, c.category_name
		FROM exercise e
		INNER JOIN exercise_category ec 
		ON e.id = ec.exercise_id
		AND e.user_id = $1
		INNER JOIN category c ON ec.category_id = c.id
		ORDER BY c.category_name`, [user_id]);

	return rows;
};

async function getCategoriesForExercise(exercise) {
	const { rows } = await db.query(`
		SELECT c.category_name
		FROM exercise e
		INNER JOIN exercise_category ec ON e.id = ec.exercise_id
		INNER JOIN category c ON ec.category_id = c.id
		WHERE e.exercise_name = $1`, [exercise]);

	return rows;
};

async function createUser(username, password, displayName = username) {
	await db.query(`
		INSERT INTO user_data (username, password, display_name)
		VALUES ($1, $2, $3)`, [
			username,
			password,
			displayName
		]);
	console.log(`User ${displayName} created.`);
};

async function createExercise(user_id, exercise_name, category) {
	await db.query(`
		INSERT INTO exercise (user_id exercise_name)
		VALUES ($3, $1);

		INSERT INTO exercise_category (exercise_id, category_id)
		SELECT e.id, c.id
		FROM exercise e
		CROSS JOIN category c
		WHERE e.exercise_name = $1
		AND e.user_id = $3
		AND c.category_name = $2`, [
			exercise_name,
			category,
			user_id,
		]);
	console.log(`Exercise ${exercise_name} created.`);
};

module.exports = {
	createUser,
	getUserByUsername,
	getUserById,
	getAllExercisesSortedByCategory,
	getCategoriesForExercise,
};
