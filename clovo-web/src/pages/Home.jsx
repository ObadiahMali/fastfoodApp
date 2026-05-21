// src/pages/Home.jsx
import React from 'react';
import Logo from '../components/Logo';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="home-root container">
            <header className="home-header">
                <div className="brand">

                    <div className="brand-text">
                        <h1 className="brand-title">FoodyUganda</h1>
                        <p className="brand-sub">Smart local deliveries — fast, friendly, reliable</p>
                    </div>
                </div>

                <nav className="home-cta">
                    <Link to="/orders" className="btn primary large">Create Order</Link>
                    <Link to="/orders" className="btn ghost">View Orders</Link>
                </nav>
            </header>

            <section className="hero">
                <div className="hero-left">
                    <h2 className="hero-title">Delivering joy, one order at a time</h2>
                    <p className="hero-lead">
                        Built for small businesses and local vendors. Place orders, assign drivers, and track deliveries in real time.
                    </p>

                    <ul className="hero-features">
                        <li>Instant order creation and storage</li>
                        <li>Live updates and status tracking</li>
                        <li>Lightweight, secure, and extensible</li>
                    </ul>

                    <div className="hero-actions">
                        <Link to="/orders" className="btn primary">Get Started</Link>
                        <a className="learn-link" href="#why">Why Foody</a>
                    </div>
                </div>

                <div className="hero-right">
                    <img
                        src="/assets/hero-illustration.png"
                        alt="Courier delivering food items"
                        className="hero-illustration"
                    />
                </div>
            </section>

            <section id="why" className="why-grid">
                <article className="why-card">
                    <img src="/assets/icon-speed.png" alt="Fast delivery icon" className="why-icon" />
                    <h3>Speed</h3>
                    <p>Optimized flow from order to delivery — minimal steps, maximum speed.</p>
                </article>

                <article className="why-card">
                    <img src="/assets/icon-trust.png" alt="Trusted courier icon" className="why-icon" />
                    <h3>Trust</h3>
                    <p>Clear order history and timestamps stored in MongoDB for audit and reliability.</p>
                </article>

                <article className="why-card">
                    <img src="/assets/icon-scale.png" alt="Logistics icon" className="why-icon" />
                    <h3>Scalable</h3>
                    <p>Lightweight backend ready to grow — add drivers, analytics, and auth when you need them.</p>
                </article>
            </section>

            <section className="cta-strip">
                <div className="cta-inner">
                    <div>
                        <h3>Ready to ship your first order</h3>
                        <p className="muted">Start by placing an order — it appears instantly in your dashboard.</p>
                    </div>
                    <Link to="/orders" className="btn primary">Place an Order</Link>
                </div>
            </section>
        </div>
    );
}
