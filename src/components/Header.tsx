import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="app-header">
      <h1>Isopod Index</h1>
      <nav>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/catalog">Catalog</NavLink></li>
          <li><NavLink to="/submit">Submit</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
