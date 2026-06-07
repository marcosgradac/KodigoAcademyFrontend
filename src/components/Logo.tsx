import { Link } from 'react-router-dom';
import './Logo.scss';

export default function Logo() {
  return (
    <Link to="/" className="logo">
      <span className="logo__mark">K</span>
      <span className="logo__text">Kodigo<span>Academy</span></span>
    </Link>
  );
}
