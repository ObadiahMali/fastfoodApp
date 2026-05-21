import React, { useState } from 'react';

export default function OrderForm({ onSubmit }) {
    const [item, setItem] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [localError, setLocalError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError(null);
        const trimmed = item.trim();
        if (!trimmed) {
            setLocalError('Please enter an item name');
            return;
        }
        setSubmitting(true);
        try {
            await onSubmit(trimmed);
            setItem('');
        } catch (err) {
            setLocalError(err.message || 'Failed to add order');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form className="order-form" onSubmit={handleSubmit} noValidate>
            <label className="field">
                <span className="field-label">Enter item</span>
                <input
                    className="input"
                    value={item}
                    onChange={e => setItem(e.target.value)}
                    placeholder="e.g., Fish, Tea African Tea"
                    aria-label="Item"
                    disabled={submitting}
                />
            </label>

            <div className="form-actions">
                <button className={`btn primary ${submitting ? 'loading' : ''}`} type="submit" disabled={submitting}>
                    <span className="btn-text">{submitting ? 'Placing...' : 'Place Order'}</span>
                    <svg className="btn-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                        <path fill="currentColor" d="M2 12l1.5-1.5L10 17l10-10L22 8l-12 12z"/>
                    </svg>
                </button>
                <button
                    type="button"
                    className="btn ghost"
                    onClick={() => setItem('')}
                    disabled={submitting || !item}
                >
                    Clear
                </button>
            </div>

            {localError && <div className="alert">{localError}</div>}
        </form>
    );
}
