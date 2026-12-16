const db = require('./database');

async function getUserByID(id) {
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
	// description
	// categories
	// type
	// rest time
	const { rows } = await db.query(`
		SELECT e.id, e.name, e.description, COALESCE(JSON_AGG(c.name), '[]') AS categories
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

async function createExercise(user_id, exercise_name, categoriesArr, description = null) {
	// Create exercise if it doesn't already exist
	await db.query(`
		INSERT INTO exercise (user_id, name, description)
		VALUES ($1, $2, $3)
		ON CONFLICT (user_id, name) DO NOTHING`, [user_id, exercise_name, description]);

	// Create categories if they don't already exist
	for (let i = 0; i < categoriesArr.length; i++) {
		await db.query(`
			INSERT INTO category (user_id, name)
			VALUES ($1, $2)
			ON CONFLICT (user_id, name) DO NOTHING`, [user_id, categoriesArr[i]]);
	};

	// Add exercise to categories if they are not already part of them
	for (let i = 0; i < categoriesArr.length; i++) {
		await db.query(`
			INSERT INTO exercise_category (exercise_id, category_id)
			SELECT e.id, c.id
			FROM exercise e
			CROSS JOIN category c
			WHERE e.name = $2
			AND e.user_id = $1
			AND c.name = $3
			AND c.user_id = $1
			ON CONFLICT (exercise_id, category_id) DO NOTHING`, [user_id, exercise_name, categoriesArr[i]]);
	};
};

async function modifyExerciseName(user_id, exercise_id, newName) {
	await db.query(`
		ALTER TABLE exercise
		SET name = $3,
				last_update = CURRENT_DATE
		WHERE id = $2
		AND user_id = $1
		ON CONFLICT (user_id, name) DO NOTHING`, [user_id, exercise_id, newName]);
};

async function removeExerciseCategory(user_id, exercise_name, category_name) {
	await db.query(`
		DELETE FROM exercise_category
		USING exercise, category
		WHERE exercise_category.exercise_id = exercise.id
		AND exercise_category.category_id = category.id
		AND exercise.name = $2
		AND category.name = $3
		AND exercise.user_id = $1`, [user_id, exercise_name, category_name]);

	await db.query(`
		ALTER TABLE exercise
		SET last_update = CURRENT_DATE
		WHERE user_id = $1
		AND name = $2`, [user_id, exercise_name]);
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

async function modifySet(set_id, user_id, program_id, exercise_id, weight, reps, duration, distance, speed) {
	await db.query(`
		ALTER TABLE set
		SET program_id = $3,
				exercise_id = $4,
				weight = $5,
				reps = $6,
				duration = $7,
				distance = $8,
				speed = $9,
				last_update = CURRENT_DATE
		WHERE id = $1
		AND user_id = $2`,
		[set_id, user_id, program_id, exercise_id, weight, reps, duration, distance, speed]);
}

async function deleteSetByID(user_id, set_id) {
	await db.query(`
		DELETE FROM set
		WHERE user_id = $1
		AND id = $2`, [user_id, set_id]);
};

async function createProgram(user_id, program_name) {
	await db.query(`
		INSERT INTO program (user_id, name)
		VALUES ($1, $2)
		ON CONFLICT (user_id, name) DO NOTHING`, [user_id, program_name]);
};

async function getProgramsByUserID(user_id) {
	const { rows } = await db.query(`
		SELECT id, name
		FROM program
		WHERE user_id = $1`, [user_id]);

	return rows;
};

async function getProgramDetails(user_id, program_name) {
	const { rows } = await db.query(`
		SELECT p.id AS program_id,
					 p.name AS program_name,
					 COALESCE(
						 JSON_AGG(
							 JSON_BUILD_OBJECT(
								'name', e.name,
						 		'weight', s.weight,
						 		'reps', s.reps,
						 		'duration', s.duration,
						 		'speed', s.speed,
						 		'distance', s.distance
							 )
						 ), '[]'
					 ) AS sets
		FROM program p
		LEFT JOIN set s ON p.id = s.program_id
		LEFT JOIN exercise e ON s.exercise_id = e.id
		WHERE p.user_id = $1
		AND p.name = $2
		AND e.user_id = $1
		AND s.user_id = $1
		GROUP BY p.id`, [user_id, program_name]);

	return rows;
}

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
	createProgram,
	modifyExerciseName,
	removeExerciseCategory,
	deleteExerciseByName,
	createSet,
	modifySet,
	deleteSetByID,
	getAllSetsByUserID,
	getSetsByExerciseName,
	getSetsByExerciseNameForToday,
	getUserByUsername,
	getUserByID,
	getAllExercisesSortedByCategory,
	getCategoriesForExercise,
	getProgramsByUserID,
	getProgramDetails,
	getCategoriesByUserID,
	getExercisesInCategory,
	getExerciseDetails,
	getExercisesByUserID,
};
