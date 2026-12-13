import { useAPI } from '../hooks/useAPI.jsx';
import { useNavigate } from 'react-router';

export default function Categories() {
	const navigate = useNavigate();
	const { result, error, loading } = useAPI('categories', 'GET');

	const viewExercisesInCategory = (event) => {
		navigate(`/category/${event.target.dataset.name}`);
	};

	if (loading) return <p>Loading...</p>;
	if (error) return <p>An error occurred while getting exercises</p>;
	if (result.length === 0) return <p>No exercises yet. Create one below!</p>;

	const categories = result.map(category => 
		<button onClick={viewExercisesInCategory} key={category.id} data-name={category.category_name} className="card-button">{category.category_name}</button>
	);

	return (
		<div id="exercises" className="flex column">
			{categories}
		</div>
	);
};
