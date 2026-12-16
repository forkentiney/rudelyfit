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
		SELECT e.name, c.name
		FROM exercise e
		INNER JOIN exercise_category ec 
		ON e.id = ec.exercise_id
		AND e.user_id = $1
		INNER JOIN category c ON ec.category_id = c.id
		ORDER BY c.name`, [user_id]);

	return rows;
};

async function getExercisesByUserID(user_id) {
	const { rows } = await db.query(`
		SELECT id, name
		FROM exercise
		WHERE user_id = $1
		ORDER BY name`, [user_id]);

	return rows;
};

async function getProgramsByUserID(user_id) {
	const { rows } = await db.query(`
		SELECT id, name
		FROM program
		WHERE user_id = $1
		ORDER BY program.name`, [user_id]);

	return rows;
};

async function getCategoriesByUserID(user_id) {
	const { rows } = await db.query(`
		SELECT id, name
		FROM category
		WHERE user_id = $1
		ORDER BY name`, [user_id]);

	return rows;
};

async function getCategoriesForExercise(user_id, exercise_name) {
	const { rows } = await db.query(`
		SELECT c.name
		FROM exercise e
		INNER JOIN exercise_category ec ON e.id = ec.exercise_id
		INNER JOIN category c ON ec.category_id = c.id
		WHERE e.name = $2
		AND e.user_id = $1`, [user_id, exercise_name]);

	return rows;
};

async function getExercisesInCategory(user_id, name) {
	const { rows } = await db.query(`
		SELECT e.id, e.name
		FROM exercise e
		INNER JOIN exercise_category ec ON e.id = ec.exercise_id
		INNER JOIN category c ON ec.category_id = c.id
		WHERE c.name = $2
		AND c.user_id = $1
		AND e.user_id = $1
		ORDER BY e.name`, [user_id, name]);

	return rows;
};

async function getExerciseDetails(user_id, name) {
	// NEED TO GET:
	// exercise.name
	// categories
	// type
	// rest time
	// units
	const { rows } = await db.query(`
		SELECT e.id, e.name, COALESCE(JSON_AGG(c.name), '[]') AS categories
		FROM exercise e
		LEFT JOIN exercise_category ec on e.id = ec.exercise_id
		LEFT JOIN category c ON ec.category_id = c.id
		WHERE e.name = $2
		AND e.user_id = $1 
		AND c.user_id = $1 
		GROUP BY e.id, e.name`, [user_id, name]);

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

async function createExercise(user_id, name, category) {
	await db.query(`
		INSERT INTO exercise (user_id, name)
		VALUES ($1, $2)
		ON CONFLICT (user_id, name) DO NOTHING`, [user_id, name]);

	await db.query(`
		INSERT INTO category (user_id, name)
		VALUES ($1, $2)
		ON CONFLICT (user_id, name) DO NOTHING`, [user_id, category]);

	await db.query(`
		INSERT INTO exercise_category (exercise_id, category_id)
		SELECT e.id, c.id
		FROM exercise e
		CROSS JOIN category c
		WHERE e.name = $2
		AND e.user_id = $1
		AND c.name = $3
		AND c.user_id = $1
		ON CONFLICT (exercise_id, category_id) DO NOTHING`, [user_id, name, category]);
};

async function deleteExerciseByName(user_id, exercise_name) {
	await db.query(`
		DELETE FROM exercise
		WHERE user_id = $1
		AND name = $2`, [user_id, exercise_name]);
};

async function createSet(user_id, program_id, exercise_id, weight, reps, duration, distance, speed) {
	await db.query(`
		INSERT INTO set (user_id, program_id, exercise_id, weight, reps, duration, distance, speed)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
		[user_id, program_id, exercise_id, weight, reps, duration, distance, speed]);
};

async function deleteSetByID(user_id, set_id) {
	await db.query(`
		DELETE FROM set
		WHERE user_id = $1
		AND id = $2`, [user_id, set_id]);
};

async function getAllSetsByUserID(user_id) {
	const { rows } = await db.query(`
		SELECT s.id, e.name, s.weight, s.reps, s.duration, s.speed, s.distance
		FROM exercise e
		INNER JOIN set s ON e.id = s.exercise_id
		WHERE s.user_id = $1
		AND e.user_id = $1`, [user_id]);

	return rows;
};

async function getSetsByExerciseName(user_id, exercise_name) {
	const { rows } = await db.query(`
		SELECT s.id, e.name, s.weight, s.reps, s.duration, s.speed, s.distance
		FROM exercise e
		INNER JOIN set s ON e.id = s.exercise_id
		WHERE s.user_id = $1
		AND e.user_id = $1
		AND e.name = $2`, [user_id, exercise_name]);

	return rows;
};

async function getSetsByExerciseNameForToday(user_id, exercise_name) {
	const { rows } = await db.query(`
		SELECT s.id, e.name, s.weight, s.reps, s.duration, s.speed, s.distance
		FROM exercise e
		INNER JOIN set s ON e.id = s.exercise_id
		WHERE s.created >= CURRENT_DATE
		AND s.created < CURRENT_DATE + INTERVAL '1 day'
		AND s.user_id = $1
		AND e.user_id = $1
		AND e.name = $2`, [user_id, exercise_name]);

	return rows;
};

module.exports = {
	createUser,
	createExercise,
	deleteExerciseByName,
	createSet,
	deleteSetByID,
	getAllSetsByUserID,
	getSetsByExerciseName,
	getSetsByExerciseNameForToday,
	getUserByUsername,
	getUserById,
	getAllExercisesSortedByCategory,
	getCategoriesForExercise,
	getProgramsByUserID,
	getCategoriesByUserID,
	getExercisesInCategory,
	getExerciseDetails,
	getExercisesByUserID,
	getCategoriesByUserID,
};
