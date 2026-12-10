import { useState, useEffect } from 'react';
import { useLocalValue } from '../hooks/useLocalValue.jsx';
import { useAPI } from '../hooks/useAPI.jsx';

function Timer({ time }) {
	return (
		<p>{time}</p>
	);
};

export default function Header() {
	const [timer, setTimer] = useState(null);
	const { result, error, loading } = useAPI('profile', 'GET');
	//const [token, setToken] = useLocalValue(null, 'token');
	//const [user, setUser] = useState(null);
	//console.log(user);

	//useEffect(() => {
	//	if (!token) navigate('/login');
	//	fetch("http://localhost:3000/profile", {
	//		method: "GET",
	//		headers: {
	//			'Content-Type': 'application/json',
	//			'Authorization': `Bearer ${token}`,
	//		},
	//	}).then((response) => response.json())
	//		.then((response) => {
	//			console.log(response);
	//			setUser(response);
	//		})
	//		.catch((error) => console.error(error));
	//}, []);

	return (
		<header className="flex">
			<h1>{loading ? 'Loading...' : result.display_name}</h1>
			<div className="flex centered">
				{timer ? <Timer time={timer} /> : null}
				<img id="avatar" src={null} alt="profile of user" />
			</div>
		</header>
	);
};
