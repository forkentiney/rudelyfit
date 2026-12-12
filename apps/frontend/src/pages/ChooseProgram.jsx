import BackButton from '../components/BackButton.jsx';
import Programs from '../components/Programs.jsx';
import Header from '../components/Header.jsx';

export default function ChooseProgram() {
	return (
		<>
			<Header />
			<main className="flex column">
				<BackButton />
				<h2>Use A Program</h2>
				<Programs />
				<button className="bottom-button"><h3>Start From Scratch</h3></button>
			</main>
		</>
	)
}
