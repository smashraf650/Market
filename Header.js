import React from 'react';
import './Header.css';
 
 

const Header = () => {
  return (
    <div>
      <nav className="header">
       
        <a href="shop">shop</a>
        <a href="review">review</a>
        <a href="Manage inventory">Manage inventory</a>
      </nav>
    </div>
  );
};

export default Header;
