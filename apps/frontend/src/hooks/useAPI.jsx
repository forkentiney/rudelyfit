import { useState, useEffect } from 'react';
import { useLocalValue } from './useLocalValue.jsx';

export function useAPI(url, method) {
	const [token, setToken] = useLocalValue(null, 'token');
	const [result, setResult] = useState(null);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetch(`http://localhost:3000/${url}`, {
			method: method,
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${token}`,
			},
		}).then((response) => {
				if (response.status >= 400) {
					throw new Error("Server error");
				}
				return response.json();
			})
			.then((response) => setResult(response))
			.catch((error) => setError(error))
			.finally(() => setLoading(false));

		console.log(result);
	}, []);

	return { result, error, loading };
};
