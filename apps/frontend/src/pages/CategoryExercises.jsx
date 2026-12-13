import { useParams, useNavigate } from 'react-router';
import { useAPI } from '../hooks/useAPI.jsx';
import Header from '../components/Header.jsx';
import BackButton from '../components/BackButton.jsx';

export default function CategoryExercises() {
	const navigate = useNavigate();
	let { categoryName } = useParams();
	const { result, error, loading } = useAPI(`categories/${categoryName}`, 'GET');

	if (loading) return <p>Loading...</p>;
	if (error) return <p>An error occurred loading exercises</p>;

	function gotoExercise(event) {
		navigate(`${event.target.dataset.name}`);
	};

	const exercises = result.map(exercise => 
		<button onClick={gotoExercise} key={exercise.id} data-name={exercise.exercise_name} className="card-button">{exercise.exercise_name}</button>
	);

	return (
		<>
			<Header />
			<main className="flex column">
				<BackButton />
				{exercises}
			</main>
		</>
	)
};
