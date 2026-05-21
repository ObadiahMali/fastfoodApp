// src/components/Logo.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo() {
    return (
        <Link to="/" className="logo" aria-label="Mini Clovo home">
            <img src="/assets/logo-mark.png" alt="Mini Clovo logo" className="logo-mark" />
            <div className="logo-text">
                <strong>Clovo</strong>
                <span className="logo-tag">Mini</span>
            </div>
        </Link>
    );
}
