import { useNavigate } from 'react-router';
import { useState } from 'react';
import { useLocalValue } from '../../hooks/useLocalValue';

const ErrorPopup = ({err}) => {
	return (
		<p>{err}</p>
	);
};

const Login = () => {
	const [token, setToken] = useLocalValue(null, 'token');
	const [err, setErr] = useState(null)
	const navigate = useNavigate();

	const handleLogin = async (e) => {
		e.preventDefault();

		try {
			const response = await fetch('http://localhost:3000/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					username: e.target.username.value,
					password: e.target.password.value,
				})
			});

			if (!response.ok) {
				throw new Error(`Incorrect username or password`);
			}

			const data = await response.json();
			setToken(data.token);
			navigate('/');
		} catch (error) {
			setErr(error.message);
		}
	};

	return (
		<main>
			<h1>Login</h1>
			{err ? <ErrorPopup err={err}/> : null}
			<form onSubmit={handleLogin}>
				<label htmlFor="username">Username</label>
				<input id="username" name="username" placeholder="username" type="text" />

				<label htmlFor="password">Password</label>
				<input id="password" name="password" type="password" />

				<button type="submit">Log In</button>
			</form>
		</main>
	);
};

export default Login;
