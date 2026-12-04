import { useState, useEffect } from 'react';

const useFormSubmission = (e) => {
	e.preventDefault();
	const postRequest = {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			username: e.target.username.value,
			password: e.target.password.value,
			displayName: e.target.displayName.value,
		});
	};
	useEffect(() => {
		fetch('http://localhost:3000/sign-up', postRequest)
	}, []);
};
