import { useNavigate } from 'react-router';

const Login = () => {
	const navigate = useNavigate();
	const handleLogin = (e) => {
		e.preventDefault();
		const postRequest = {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				username: e.target.username.value,
				password: e.target.password.value,
			}),
		};
		fetch('http://localhost:3000/login', postRequest);
		navigate('/');
	};

	return (
		<main>
			<h1>Login</h1>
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
