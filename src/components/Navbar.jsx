import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="logo">ShopEasy</Link>
      <nav>
        <NavLink to="/">Products</NavLink>
        <NavLink to="/cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
      </nav>
    </header>
  );
}
