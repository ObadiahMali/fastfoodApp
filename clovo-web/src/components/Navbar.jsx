// src/components/Navbar.jsx
import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const btnRef = useRef(null);
    const listRef = useRef(null);
    const location = useLocation();

    // Close menu when route changes
    useEffect(() => {
        setOpen(false);
        if (btnRef.current) btnRef.current.setAttribute('aria-expanded', 'false');
        if (listRef.current) listRef.current.classList.remove('open');
    }, [location.pathname]);

    // Close on Escape key
    useEffect(() => {
        function onKey(e) {
            if (e.key === 'Escape' && open) {
                setOpen(false);
                btnRef.current?.setAttribute('aria-expanded', 'false');
                listRef.current?.classList.remove('open');
            }
        }
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    const toggleMenu = () => {
        const next = !open;
        setOpen(next);
        btnRef.current?.setAttribute('aria-expanded', String(next));
        if (next) listRef.current?.classList.add('open');
        else listRef.current?.classList.remove('open');
    };

    const handleLinkClick = () => {
        // Close the mobile menu after selecting a link
        setOpen(false);
        btnRef.current?.setAttribute('aria-expanded', 'false');
        listRef.current?.classList.remove('open');
    };

    return (
        <header className="site-header" role="banner">
            <div className="container header-inner">
                <div className="brand" aria-label="FoodyUganda">
                    <img src="/assets/logo.png" alt="FoodyUganda logo" className="brand-logo" />
                    <div className="brand-text">
                        <span className="brand-name">FoodyUganda</span>
                        <span className="brand-tag">Mini Delivery</span>
                    </div>
                </div>

                <button
                    ref={btnRef}
                    className={`hamburger ${open ? 'is-open' : ''}`}
                    aria-label={open ? 'Close navigation' : 'Open navigation'}
                    aria-expanded={open}
                    onClick={toggleMenu}
                >
                    {open ? (
                        // Close (X) icon
                        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                            <path
                                fill="currentColor"
                                d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.9 4.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.9a1 1 0 0 0 1.41-1.41L13.41 12l4.9-4.89a1 1 0 0 0 0-1.4z"
                            />
                        </svg>
                    ) : (
                        // Hamburger icon
                        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                            <path fill="currentColor" d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z" />
                        </svg>
                    )}
                </button>

                <nav className="nav" role="navigation" aria-label="Main navigation">
                    <ul ref={listRef} className={`nav-list ${open ? 'open' : ''}`} role="menubar">
                        <li role="none">
                            <NavLink
                                to="/"
                                end
                                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                                role="menuitem"
                                onClick={handleLinkClick}
                            >
                                Home
                            </NavLink>
                        </li>

                        <li role="none">
                            <NavLink
                                to="/orders"
                                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                                role="menuitem"
                                onClick={handleLinkClick}
                            >
                                Orders
                            </NavLink>
                        </li>

                        <li role="none">
                            <NavLink
                                to="/analytics"
                                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                                role="menuitem"
                                onClick={handleLinkClick}
                            >
                                Analytics
                            </NavLink>
                        </li>

                        <li role="none">
                            <NavLink
                                to="/drivers"
                                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                                role="menuitem"
                                onClick={handleLinkClick}
                            >
                                Drivers
                            </NavLink>
                        </li>

                        <li role="none">
                            <NavLink
                                to="/settings"
                                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                                role="menuitem"
                                onClick={handleLinkClick}
                            >
                                Settings
                            </NavLink>
                        </li>
                    </ul>
                </nav>


            </div>
        </header>
    );
}
