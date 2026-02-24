import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Admin.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login({ username, password });
      loginUser(res.data.user, res.data.token);
      navigate('/admin');
    } catch {
      setError('తప్పు యూజర్‌నేమ్ లేదా పాస్‌వర్డ్');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="admin-login__form" onSubmit={handleSubmit}>
        <h2>అడ్మిన్ లాగిన్</h2>
        {error && <div className="admin-error">{error}</div>}
        <div className="form-group">
          <label>యూజర్‌నేమ్</label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>పాస్‌వర్డ్</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'లోడ్ అవుతోంది...' : 'లాగిన్'}
        </button>
      </form>
    </div>
  );
}
