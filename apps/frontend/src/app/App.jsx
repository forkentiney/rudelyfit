import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useLocalValue } from '../hooks/useLocalValue.jsx';

function App() {
	const navigate = useNavigate();
	const location = useLocation();
	const [token, setToken] = useLocalValue(null, 'token');
	const [exercises, setExercises] = useState([]);

	function logout() {
		setToken(null);
	};

	useEffect(() => {
		if (!token) navigate('/login');
		fetch("http://localhost:3000/exercises/by-category", {
			method: "GET",
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${token}`,
			},
		}).then((response) => response.json())
			.then((response) => setExercises(response))
			.catch((error) => console.error(error));
	}, [token]);

  return (
		<main>
			<h1>Start a Workout</h1>
			<ul>
				{exercises.map((exercise) => (
					<li>
						<p>{exercise.exercise_name}</p>
						<p>{exercise.category_name}</p>
					</li>
				))}
			</ul>
			<button onClick={logout}>Logout</button>
		</main>
  );
};

export default App;
