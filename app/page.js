'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok) {
        router.push('/dashboard');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Decorative Assets */}
      <img src="/assets/online-language.svg" alt="Online Learning" style={{ position: 'absolute', top: '-10%', left: '-5%', width: '30%', opacity: 0.1, zIndex: 0 }} />
      <img src="/assets/icons8-tapas-120.png" alt="Tapas" style={{ position: 'absolute', bottom: '10%', right: '5%', width: '100px', opacity: 0.2, zIndex: 0 }} />
      <img src="/assets/icons8-spanish-96.png" alt="Spanish" style={{ position: 'absolute', top: '15%', right: '10%', width: '80px', opacity: 0.2, zIndex: 0 }} />
      
      <div className="login-card animate-fade-in-up" style={{ zIndex: 1, position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <img src="/assets/studying.png" alt="Student learning" style={{ width: '120px', height: '120px', objectFit: 'contain', margin: '0 auto' }} />
        </div>
        <div className="login-logo" style={{ marginTop: '-10px' }}>🇪🇸</div>
        <div className="login-brand">EspañolYa!</div>
        <p className="login-subtitle">Learn Spanish for your move to Valencia</p>

        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="text"
            className="login-input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
            required
          />
          <input
            type="password"
            className="login-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="btn btn-primary login-btn"
            disabled={loading}
          >
            {loading ? '⏳ Signing in...' : '🌟 Iniciar Sesión'}
          </button>
          {error && <div className="login-error visible">{error}</div>}
        </form>

        <div className="login-footer">
          <p>Based on CEFR & Instituto Cervantes · Made with ❤️ for Valencia</p>
          <p style={{ marginTop: '8px', fontWeight: 'bold', color: 'var(--orange)' }}>Created by Mamoune Essaghir</p>
        </div>
      </div>
    </div>
  );
}
