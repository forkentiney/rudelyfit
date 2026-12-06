import { useNavigate } from 'react-router';
import { useState } from 'react';


const Error = ({err}) => {
	return (
		<p>{err}</p>
	);
};


const Login = () => {
	const [err, setErr] = useState(null)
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
		fetch('http://localhost:3000/login', postRequest)
			.then((response) => {
				console.log(response);
				if (response.status === 200) navigate('/');
				if (response.status === 401) setErr("Incorrect username or password");
			})
			.catch((error) => console.log(error));
	};

	return (
		<main>
			<h1>Login</h1>
			{err ? <Error err={err}/> : null};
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
