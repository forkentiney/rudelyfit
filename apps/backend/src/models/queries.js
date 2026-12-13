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

async function getProgramsByUserID(user_id) {
	const { rows } = await db.query(`
		SELECT id, program_name
		FROM program
		WHERE user_id = $1
		ORDER BY program.program_name`, [user_id]);

	return rows;
};

async function getCategoriesByUserID(user_id) {
	const { rows } = await db.query(`
		SELECT id, category_name
		FROM category
		WHERE user_id = $1
		ORDER BY category.category_name`, [user_id]);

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

async function getExercisesInCategory(user_id, category_name) {
	const { rows } = await db.query(`
		SELECT e.id, e.exercise_name
		FROM exercise e
		INNER JOIN exercise_category ec ON e.id = ec.exercise_id
		INNER JOIN category c ON ec.category_id = c.id
		WHERE c.category_name = $2
		AND c.user_id = $1
		AND e.user_id = $1
		ORDER BY e.exercise_name`, [user_id, category_name]);

	return rows;
};

async function getExerciseDetails(user_id, exercise_name) {
	// NEED TO GET:
	// exercise_name
	// categories
	// type
	// rest time
	// units
	const { rows } = await db.query(`
		SELECT c.category_name, e.exercise_name
		FROM exercise e
		INNER JOIN exercise_category ec
		ON e.id = ec.exercise_id
		INNER JOIN category c
		ON ec.category_id = c.id
		WHERE e.exercise_name = $2
		AND e.user_id = $1`, [user_id, exercise_name]);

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
		AND c.category_name = $2
		AND c.user_id = $3`, [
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
	getProgramsByUserID,
	getCategoriesByUserID,
	getExercisesInCategory,
	getExerciseDetails,
};
