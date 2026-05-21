import React from 'react';

export default function OrderCard({ order }) {
    const created = new Date(order.createdAt || Date.now()).toLocaleString();
    return (
        <article className="order-card">
            <div className="order-main">
                <h3 className="order-item">{order.item}</h3>
                <div className="order-meta">
                    <span className="badge">{order.status || 'pending'}</span>
                    <time className="time">{created}</time>
                </div>
            </div>

            <div className="order-actions">
                <button className="icon-btn" title="Mark delivered" aria-label="Mark delivered">
                    ✓
                </button>
                <button className="icon-btn" title="More" aria-label="More options">
                    …
                </button>
            </div>
        </article>
    );
}
