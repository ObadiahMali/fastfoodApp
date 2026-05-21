import React, { useState, useEffect } from 'react';
import OrderForm from '../components/OrderForm';
import OrderCard from '../components/OrderCard';

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;
        const fetchOrders = async () => {
            try {
                setLoading(true);
                const res = await fetch('http://localhost:5000/api/orders');
                if (!res.ok) throw new Error(`Server error: ${res.status}`);
                const data = await res.json();
                if (mounted) setOrders(data);
            } catch (err) {
                if (mounted) setError(err.message);
            } finally {
                if (mounted) setLoading(false);
            }
        };
        fetchOrders();
        return () => { mounted = false; };
    }, []);

    const addOrder = async (item, meta = {}) => {
        try {
            setError(null);
            const res = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ item, ...meta }),
            });
            if (!res.ok) {
                const body = await res.json().catch(() => null);
                throw new Error(body?.error || `Server error: ${res.status}`);
            }
            const newOrder = await res.json();
            setOrders(prev => [newOrder, ...prev]);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section className="orders-page container" id="orders">
            <div className="panel">
                <div className="panel-left">
                    <h2 className="panel-title">Create Order</h2>
                    <p className="muted">Quickly add an item and watch it animate into the list.</p>
                    <OrderForm onSubmit={addOrder} />
                    {error && <div className="alert error">Error: {error}</div>}
                </div>

                <div className="panel-right">
                    <h2 className="panel-title">Recent Orders</h2>
                    <p className="muted">Live from your MongoDB collection</p>

                    {loading ? (
                        <div className="loader-grid">
                            <div className="skeleton" />
                            <div className="skeleton" />
                            <div className="skeleton" />
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="empty-state">
                            <svg className="empty-illustration" viewBox="0 0 24 24" width="64" height="64" aria-hidden>
                                <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7v3H3l4 6h10l4-6h-2V9a7 7 0 0 0-7-7z"/>
                            </svg>
                            <p>No orders yet — add your first item.</p>
                        </div>
                    ) : (
                        <ul className="orders-list" aria-live="polite">
                            {orders.map((o, i) => (
                                <li key={o._id} style={{ animationDelay: `${i * 60}ms` }}>
                                    <OrderCard order={o} />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
