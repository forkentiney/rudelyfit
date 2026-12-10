import { useEffect } from 'react';
import { useNavigate } from 'react-router';

const SignUp = () => {
	const navigate = useNavigate();
	const handleSubmission = (e) => {
		e.preventDefault();
		const postRequest = {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				username: e.target.username.value,
				password: e.target.password.value,
				displayName: e.target.displayName.value,
			}),
		};
		fetch('http://localhost:3000/sign-up', postRequest);
		navigate('/');
	};

	return (
		<main>
			<h1>Create Your Account</h1>
			<form onSubmit={handleSubmission} method="POST">
				<label htmlFor="username">Username</label>
				<input id="username" name="username" placeholder="username" type="text" />

				<label htmlFor="displayName">Display Name</label>
				<input id="displayName" name="displayName" placeholder="Display Name" type="text" />

				<label htmlFor="password">Password</label>
				<input id="password" name="password" type="password" />
				
				<button type="submit">Create Account</button>
			</form>
		</main>
	);
};

export default SignUp;
