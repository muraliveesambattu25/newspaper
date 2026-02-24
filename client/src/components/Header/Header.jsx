import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getCategories } from '../../services/api';
import './Header.css';

export default function Header() {
  const [categories, setCategories] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    getCategories()
      .then(res => setCategories(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo">
          <h1 className="logo-text">సూర్య</h1>
          <span className="logo-sub">వార్తలు</span>
        </Link>
        <div className="header-date">
          {new Date().toLocaleDateString('te-IN', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
          })}
        </div>
      </div>
      <nav className="nav">
        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="మెను">
          ☰
        </button>
        <ul className={`nav-list ${menuOpen ? 'open' : ''}`}>
          <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            <span className="nav-icon">🏠</span> హోమ్
          </Link></li>
          {categories.map(cat => (
            <li key={cat._id}>
              <Link
                to={`/category/${cat.slug}`}
                className={location.pathname === `/category/${cat.slug}` ? 'active' : ''}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
