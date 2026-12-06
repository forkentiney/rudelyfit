import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import '../styles/reset.css';
import App from './App.jsx';
import SignUp from '../features/sign-up/SignUp.jsx';
import Login from '../features/login/login.jsx';

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
	},
	{
		path: 'sign-up',
		element: <SignUp />,
	},
	{
		path: 'login',
		element: <Login />
	}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
