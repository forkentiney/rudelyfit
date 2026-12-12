import userImg from '../assets/user-round.svg';
import closeX from '../assets/x.svg';
import { useNavigate } from 'react-router';
import { useLocalValue } from '../hooks/useLocalValue.jsx';

export default function Menu({ user, toggleMenu }) {
	const [token, setToken] = useLocalValue(null, 'token');
	const navigate = useNavigate();
	function gotoCategory() {
		navigate('/category');
	};
	function gotoPrograms() {
		navigate('/programs');
	};
	function gotoHistory() {
		navigate('/history');
	};
	function gotoAnalysis() {
		navigate('/analysis');
	};
	function logout() {
		setToken(null);
		navigate('/login');
	};

	return (
		<aside>
			<div className="flex space-between">
				<h1>{user.display_name}</h1>
				<button onClick={toggleMenu}><img src={closeX} alt="close" className="icon" /></button>
			</div>
			<div className="flex column">
				<img className="avatar self-centered" src={userImg} alt="profile" />
				<button onClick={gotoCategory} className="card-button">Exercises</button>
				<button onClick={gotoPrograms} className="card-button">Programs</button>
				<button onClick={gotoHistory} className="card-button">History</button>
				<button onClick={gotoAnalysis} className="card-button">Analysis</button>
				<button onClick={logout} className="card-button">Logout</button>
			</div>
		</aside>
	);
};
