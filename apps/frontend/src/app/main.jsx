import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import '../styles/reset.css';
import Home from './Home.jsx';
import SignUp from '../pages/SignUp.jsx';
import Login from '../pages/login.jsx';
import ChooseProgram from '../pages/ChooseProgram.jsx';
import Category from '../pages/Category.jsx';
import CategoryExercises from '../pages/CategoryExercises.jsx';
import Exercise from '../pages/Exercise.jsx';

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
	},
	{
		path: 'workout',
		element: <ChooseProgram />
	},
	{
		path: 'category/:categoryName/:exerciseName',
		element: <Exercise />
	},
	{
		path: 'category/:categoryName',
		element: <CategoryExercises />
	},
	{
		path: 'category',
		element: <Category />
	},
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
