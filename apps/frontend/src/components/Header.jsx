import { useState, useEffect } from 'react';
import { useLocalValue } from '../hooks/useLocalValue.jsx';
import { useAPI } from '../hooks/useAPI.jsx';
import userImg from '../assets/user-round.svg';
import Menu from './Menu.jsx';
import { useNavigate } from 'react-router';

function Timer({ time }) {
	return (
		<p>{time}</p>
	);
};

export default function Header() {
	const [timer, setTimer] = useState(null);
	const { result, error, loading } = useAPI('profile', 'GET');
	const [menu, setMenu] = useState(false);
	const [token, setToken] = useLocalValue(null, 'token');
	const navigate = useNavigate();
	if (!token) navigate('/login');

	function toggleMenu() {
		if (menu) setMenu(false);
		if (!menu) setMenu(true);
	};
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
	if (menu) return <Menu user={result} toggleMenu={toggleMenu} />

	return (
		<header className="flex">
			<h1>{loading ? 'Loading...' : result.display_name}</h1>
			<div className="flex centered">
				{timer ? <Timer time={timer} /> : null}
				<button onClick={toggleMenu}><img className="avatar" src={userImg} alt="profile of user" /></button>
			</div>
		</header>
	);
};
