import { useState } from 'react';
import { useParams } from 'react-router';
import { useAPI } from '../hooks/useAPI';
import Header from '../components/Header.jsx';
import BackButton from '../components/BackButton.jsx';

function FloatingButton({ text, toggleEdit }) {
	return (
		<button onClick={toggleEdit} className="floating">{text}</button>
	);
};

function ChangeExerciseType() {
	const { result, error, loading } = useAPI('types', 'GET');

	if (loading) return <p>Loading...</p>;
	if (error) return <p>{error}</p>;

	return (
		<div id="exercise-type" className="flex column">
			<h3>Change Exercise Type</h3>
			{result.map(category => 
				<button className="card-button">{result.type_name}</button>
			)}
		</div>
	)
}

export default function Exercise() {
	const { categoryName, exerciseName } = useParams();
	const { edit, setEdit} = useState(false);
	const { changeExerciseType, setChangeExerciseType } = useState(false);
	const { result, error, loading } = useAPI(`categories/${categoryName}/${exerciseName}`);

	if (loading) return <p>Loading...</p>;
	if (error) return <p>There was an error loading exercise information</p>;

	function toggleEdit() {
		if (edit) setEdit(false);
		if (!edit) setEdit(true);
	};

	return (
		<>
			<Header />
			<main className="flex column">
				{edit ? <FloatingButton text={'Done'} toggleEdit={toggleEdit} /> : <FloatingButton text={'Edit'} toggleEdit={toggleEdit} />}
				<nav className="flex space-between">
					<BackButton />
					<button className="history-button">History</button>
				</nav>
				<h2 className="flex centered text-centered">{result[0].exercise_name}</h2>
				<div id="categories" className="flex column">
					<h2>Categories</h2>
					<ul className="list-reset">
						{result.map(result => <li key={result.category_name}>{result.category_name}</li>)}
					</ul>
					<button className="card-button">Add a category...</button>
				</div>
				<h2>Type</h2>
				<p>{result.exercise_type}</p>
				{changeExerciseType ? <ChangeExerciseType /> : null}
				<div id="rest-time">
					<label htmlFor="rest-time">Rest Time (in seconds)</label>
					<input type="number" id="rest-time" name="rest-time"/>
				</div>
				<div id="units" className="flex space-between">
					<select name="weight">
						<option value="pounds">Pounds</option>
						<option value="kilos">Kilograms</option>
					</select>
					<select name="distance">
						<option value="meters">Meters</option>
						<option value="kilometers">Kilometers</option>
						<option value="miles">Miles</option>
					</select>
				</div>
			</main>
		</>

	)
}
