import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSearch } from "../../contexts/SearchContext";
import "./Header.css";
import chefImg from "../../assets/chef.png";

function Header() {
  const [localSearchTerm, setLocalSearchTerm] = useState("");
  const { setSearchTerm, setIsSearchActive } = useSearch();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (localSearchTerm.trim()) {
      setSearchTerm(localSearchTerm.trim());
      setIsSearchActive(true);
      navigate('/dishes');
    }
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-brand">
          <img src={chefImg} alt="Chef" className="chef-logo" />
          CheF
        </div>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/dishes" className="nav-link">Dishes</Link>
        </div>
        
        <div className="search-container">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search recipes..."
              value={localSearchTerm}
              onChange={(e) => setLocalSearchTerm(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              <i className="fa-solid fa-search"></i>
            </button>
          </form>
        </div>
      </nav>
    </header>
  );
}

export default Header;
