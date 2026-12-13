import { useNavigate } from 'react-router';
import Header from '../components/Header.jsx';
import BackButton from '../components/BackButton.jsx';
import Categories from '../components/Categories.jsx';

export default function Category() {
	const navigate = useNavigate();

	function editExercise() {
		navigate('/view/exercise/:exerciseID');
	};

	return (
		<>
			<Header />
			<main className="flex column">
				<BackButton />
				<Categories />
				<button onClick={editExercise} className="bottom-button"><h3>Create New</h3></button>
			</main>
		</>

	)
}
