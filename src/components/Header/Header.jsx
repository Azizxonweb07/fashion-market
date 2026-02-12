import React, { useRef, useState } from "react";
import "./Header.css";
import headerLogo from "../../assets/header-logo.png";
import userLogo from "../../assets/user-img.png";

const Header = () => {
  const inputRef = useRef("");
  const [showDropdown, setShowDropdown] = useState(false); // dropdown holati4
  const [showExplore, setShowExplore] = useState(false);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  const toggleDropdown_1 = () => {
    setShowDropdown(!showDropdown);
  };
  const toggleDropdown_2 = () => {
    setShowExplore(!showExplore);
  };

  return (
    <header>
      <div className="header-inside">
        <div className="header-logo-box">
          <a href="/">
            <img src={headerLogo} alt="it is header-logo" />
          </a>
        </div>

        <div className="header-search-box">
          <i className="bx bx-search" onClick={handleFocus}></i>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search Items, Fashion, Collection and Users"
          />
        </div>

        <nav className="header-nav">
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#" className="nav-link">
                Home
              </a>
            </li>
            <li className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropDown-item"
                onClick={toggleDropdown_2}
              >
                Explore <i className="bx bxs-chevron-down"></i>
              </a>
              {showExplore && (
                <ul className="dropdown-menu">
                  <li>Stats</li>
                  <li>Shows</li>
                  <li>About Us</li>
                  <li>Community</li>
                  <li>Creator Studio</li>
                  <li>Edit Profile</li>
                  <li>Setting</li>
                </ul>
              )}
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Personal Collection
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Drops
              </a>
            </li>
            <li className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropDown-item"
                onClick={toggleDropdown_1}
              >
                More <i className="bx bxs-chevron-down"></i>
              </a>
              {showDropdown && (
                <ul className="dropdown-menu">
                  <li>Stats</li>
                  <li>Shows</li>
                  <li>About Us</li>
                  <li>Community</li>
                  <li>Creator Studio</li>
                  <li>Edit Profile</li>
                  <li>Setting</li>
                </ul>
              )}
            </li>
          </ul>
        </nav>

        <div className="header-right">
          <div className="header-icons">
            <i className="bx bxs-bell-ring"></i>
            <i className="bx bxs-conversation"></i>
          </div>
          <button>Wallet</button>
          <div className="header-user">
            <i className="bx bxs-down-arrow"></i>
            <img src={userLogo} alt="user" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
