// src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Orders from './pages/Orders';
import './styles/index.css';

export default function App() {
    return (
        <div className="app-root">
            <header className="app-header">
                <Navbar />
            </header>


            <main className="app-main">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/orders" element={<Orders />} />
                    {/* optional: redirect any unknown path back to home */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>

            <footer className="app-footer">
                <small>© {new Date().getFullYear()} Clovo — Built with Node &amp; MongoDB</small>
            </footer>
        </div>
    );
}
