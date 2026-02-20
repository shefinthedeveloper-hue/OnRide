import React, { useState, useRef, useEffect } from 'react';
import { FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import AuthModal from './AuthModal';
import './Header.css';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState('signin');
    const [searchOpen, setSearchOpen] = useState(false);
    const searchInputRef = useRef(null);

    const toggleMenu = () => setIsOpen(!isOpen);

    const openAuth = (mode) => {
        setAuthMode(mode);
        setAuthOpen(true);
    };

    const openSearch = () => {
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 50);
    };

    const closeSearch = () => {
        setSearchOpen(false);
    };

    // Close search on Escape key
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') closeSearch(); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, []);

    return (
        <>
            <header className="header">
                <div className="header-container">
                    <div className="logo-container">
                        <a href="/" className="brand-logo-link">
                            <img
                                src="https://i.ibb.co/0pvhdXnX/Gemini-Generated-Image-wmr37qwmr37qwmr3-removebg-preview.png"
                                alt="OnRide Icon"
                                className="brand-icon"
                            />
                            <div className="brand-text-container">
                                <span className="logo-text">OnRide</span>
                            </div>
                        </a>
                    </div>

                    <nav className={`nav-menu ${isOpen ? 'active' : ''}`}>
                        <ul className="nav-links">
                            <li className="nav-item">
                                <a href="#bikes" className="nav-link">Bikes </a>
                            </li>
                            <li className="nav-item">
                                <a href="#accessories" className="nav-link">Accessories</a>
                            </li>
                            <li className="nav-item">
                                <a href="#community" className="nav-link">Community</a>
                            </li>
                            <li className="nav-item">
                                <a href="#wecare" className="nav-link">WeCare</a>
                            </li>
                            <li className="nav-item">
                                <a href="#about" className="nav-link">About us</a>
                            </li>
                        </ul>
                    </nav>

                    <div className="header-actions">
                        {/* Invisible overlay to close search on outside click */}
                        {searchOpen && (
                            <div className="search-overlay" onClick={closeSearch} />
                        )}

                        <div className={`search-box ${searchOpen ? 'search-open' : ''}`} onClick={!searchOpen ? openSearch : undefined}>
                            <FaSearch className="search-icon" onClick={searchOpen ? closeSearch : openSearch} />
                            <input
                                ref={searchInputRef}
                                type="text"
                                className="search-input"
                                placeholder="Search bikes, gear..."
                                onKeyDown={(e) => e.key === 'Enter' && closeSearch()}
                            />
                            {searchOpen && (
                                <button className="search-clear" onClick={closeSearch} aria-label="Close search">
                                    <FaTimes />
                                </button>
                            )}
                        </div>

                        {/* Auth Buttons */}
                        <div className="auth-buttons">
                            <button
                                className="btn-signin"
                                onClick={() => openAuth('signin')}
                            >
                                Sign In
                            </button>
                            <button
                                className="btn-signup"
                                onClick={() => openAuth('signup')}
                            >
                                Sign Up
                            </button>
                        </div>

                        <div className="mobile-toggle" onClick={toggleMenu}>
                            {isOpen ? <FaTimes /> : <FaBars />}
                        </div>
                    </div>
                </div>
            </header>

            <AuthModal
                isOpen={authOpen}
                onClose={() => setAuthOpen(false)}
                initialMode={authMode}
            />
        </>
    );
};

export default Header;
