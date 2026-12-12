import { useAPI } from '../hooks/useAPI.jsx';

export default function Programs() {
	const { result, error, loading } = useAPI('programs', 'GET');

	if (loading) return <p>Loading...</p>;
	if (error) return <p>An error occurred while getting programs</p>;

	return (
		<div id="programs" className="flex column">
			{result.map((program) => (
				<button key={program.id} className="card-button">{program.program_name}</button>
			))}
			<button className="card-button">Create new...</button>
		</div>
	);
};
