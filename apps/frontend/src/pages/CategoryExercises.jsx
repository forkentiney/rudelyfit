import { useParams } from 'react-router';
import { useAPI } from '../hooks/useAPI.jsx';
import Header from '../components/Header.jsx';
import BackButton from '../components/BackButton.jsx';

export default function CategoryExercises() {
	let { categoryID } = useParams();
	const { result, error, loading } = useAPI(`categories/${categoryID}`, 'GET');

	if (loading) return <p>Loading...</p>;
	if (error) return <p>An error occurred loading exercises</p>;

	const exercises = result.map(exercise => 
		<button key={exercise.id} className="card-button">{exercise.exercise_name}</button>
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
