import React, { useState } from 'react';
import { Lock, User, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AdminLogin({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple hardcoded credentials for the hackathon
        // In a real app, this would use Firebase Auth
        if (username === 'admin' && password === 'admin123') {
            onLogin();
        } else {
            setError('Invalid credentials. Please try again.');
        }
    };

    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div className="glass-card" style={{
                maxWidth: '450px',
                width: '100%',
                padding: '3rem',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    backgroundColor: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto'
                }}>
                    <ShieldCheck size={32} />
                </div>

                <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.5rem' }}>Admin Access</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '2.5rem' }}>
                    Enter credentials to access the internal intelligence dashboard.
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ position: 'relative', textAlign: 'left' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--color-text-muted)', marginLeft: '4px' }}>Username</label>
                        <div style={{ position: 'relative', marginTop: '6px' }}>
                            <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary)' }} />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="modern-input"
                                placeholder="Admin ID"
                                style={{ padding: '0.8rem 1rem 0.8rem 3rem', minHeight: '50px' }}
                                required
                            />
                        </div>
                    </div>

                    <div style={{ position: 'relative', textAlign: 'left' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--color-text-muted)', marginLeft: '4px' }}>Password</label>
                        <div style={{ position: 'relative', marginTop: '6px' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary)' }} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="modern-input"
                                placeholder="••••••••"
                                style={{ padding: '0.8rem 1rem 0.8rem 3rem', minHeight: '50px' }}
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <div style={{
                            color: '#e11d48',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            backgroundColor: '#fff1f2',
                            padding: '10px',
                            borderRadius: '8px',
                            border: '1px solid #fda4af'
                        }}>
                            {error}
                        </div>
                    )}

                    <button type="submit" className="btn-hero" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>
                        AUTHENTICATE <ArrowRight size={20} />
                    </button>
                </form>

                <div style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    <ShieldCheck size={12} inline style={{ marginRight: '4px' }} />
                    Government Classified Access System V2.0
                </div>
            </div>
        </div>
    );
}
