import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getArticles, getCategories } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Admin.css';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, categories: [] });
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();

  useEffect(() => {
    async function fetchStats() {
      try {
        const [artRes, catRes] = await Promise.all([
          getArticles({ limit: 1 }),
          getCategories()
        ]);

        const catStats = await Promise.all(
          catRes.data.map(async (cat) => {
            const r = await getArticles({ category: cat._id, limit: 1 });
            return { name: cat.name, count: r.data.total };
          })
        );

        setStats({ total: artRes.data.total, categories: catStats });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>డ్యాష్‌బోర్డ్</h1>
        <div className="admin-header__actions">
          <span>నమస్కారం, {user?.username}</span>
          <button onClick={logout} className="btn btn-outline">లాగ్ అవుట్</button>
        </div>
      </div>

      <nav className="admin-nav">
        <Link to="/admin" className="admin-nav__link active">డ్యాష్‌బోర్డ్</Link>
        <Link to="/admin/articles" className="admin-nav__link">వార్తలు</Link>
        <Link to="/admin/articles/new" className="admin-nav__link">కొత్త వార్త</Link>
        <Link to="/admin/categories" className="admin-nav__link">విభాగాలు</Link>
      </nav>

      {loading ? (
        <div className="home-loading"><div className="spinner" /></div>
      ) : (
        <div className="admin-dashboard">
          <div className="stat-card stat-card--total">
            <h3>మొత్తం వార్తలు</h3>
            <span className="stat-number">{stats.total}</span>
          </div>
          {stats.categories.map(cat => (
            <div key={cat.name} className="stat-card">
              <h3>{cat.name}</h3>
              <span className="stat-number">{cat.count}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
