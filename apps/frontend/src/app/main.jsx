import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import '../styles/reset.css';
import Home from './Home.jsx';
import SignUp from '../pages/SignUp.jsx';
import Login from '../pages/login.jsx';

const router = createBrowserRouter([
	{
		path: '/',
		element: <Home />,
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
