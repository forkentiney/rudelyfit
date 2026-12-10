import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useLocalValue } from '../hooks/useLocalValue.jsx';
import { useAPI } from '../hooks/useAPI.jsx';
import Header from '../components/Header.jsx';

function Home() {
	const navigate = useNavigate();
	const [token, setToken] = useLocalValue(null, 'token');

	function logout() {
		setToken(null);
	};

	function startWorkout() {
		navigate('/workout');
	};

	//useEffect(() => {
	//	if (!token) navigate('/login');
	//	fetch("http://localhost:3000/exercises/by-category", {
	//		method: "GET",
	//		headers: {
	//			'Content-Type': 'application/json',
	//			'Authorization': `Bearer ${token}`,
	//		},
	//	}).then((response) => response.json())
	//		.then((response) => setExercises(response))
	//		.catch((error) => console.error(error));
	//}, [token]);

  return (
		<>
			<Header />
			<main className="flex column">
				<h2>Today</h2>
				<button className="flex column card-button">
					<h3></h3>
					<ul></ul>
				</button>
				<h2>This Week</h2>
				<div className="flex column">
					<ul className="flex space-around list-reset"></ul>
				</div>
				<button onClick={startWorkout} className="flex cenetered column bottom-button">
					<p>Log or Start</p>
					<h3>Workout</h3>
				</button>
			</main>
		</>
  );
};

export default Home;
