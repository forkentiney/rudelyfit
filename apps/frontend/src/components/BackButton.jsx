import chevronLeft from '../assets/chevron-left.svg';
import { useNavigate } from 'react-router';

export default function BackButton() {
	const navigate = useNavigate();

	function goBack() {
		navigate(-1);
	};

	return (
		<button onClick={goBack} className="back-button"><img className="icon" src={chevronLeft} alt="back" /></button>
	);
};
