import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isFixed, setIsFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 58);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header className={`page__header header${isFixed ? ' fixed' : ''}`}>
      <div className="conteiner">
        <div className="header__inner">
          <Link className="header__logo" to="/">
            <img src="/source/img/header/logo.svg" alt="Relvise Logo" />
          </Link>
          <nav className={`header__menu menu${menuOpen ? ' menu--open' : ''}`}>
            <ul className="menu__list">
              <li className="menu__item">
                <Link className="menu__link" to="/">Home</Link>
              </li>
              <li className="menu__item">
                <Link className="menu__link" to="/product">Products</Link>
              </li>
              <li className="menu__item">
                <Link className="menu__link" to="/pricing">Pricing</Link>
              </li>
              <li className="menu__item">
                <Link className="menu__link" to="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
          <div className="header__burger" onClick={() => setMenuOpen(prev => !prev)}>
            <div className={`header-burger${menuOpen ? ' header-burger--active' : ''}`}>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
