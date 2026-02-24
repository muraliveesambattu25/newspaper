import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getArticles, deleteArticle, getCategories } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Admin.css';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterCat, setFilterCat] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getCategories().then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 15 };
    if (filterCat) params.category = filterCat;
    getArticles(params)
      .then(res => {
        setArticles(res.data.articles);
        setTotalPages(res.data.pages);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, filterCat]);

  const handleDelete = async (id) => {
    if (!window.confirm('ఈ వార్తను తొలగించాలా?')) return;
    try {
      await deleteArticle(id);
      setArticles(prev => prev.filter(a => a._id !== id));
    } catch {
      alert('తొలగించడంలో లోపం');
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>వార్తలు</h1>
        <div className="admin-header__actions">
          <Link to="/admin/articles/new" className="btn btn-primary">+ కొత్త వార్త</Link>
          <button onClick={logout} className="btn btn-outline">లాగ్ అవుట్</button>
        </div>
      </div>

      <nav className="admin-nav">
        <Link to="/admin" className="admin-nav__link">డ్యాష్‌బోర్డ్</Link>
        <Link to="/admin/articles" className="admin-nav__link active">వార్తలు</Link>
        <Link to="/admin/articles/new" className="admin-nav__link">కొత్త వార్త</Link>
        <Link to="/admin/categories" className="admin-nav__link">విభాగాలు</Link>
      </nav>

      <div className="admin-filter">
        <select value={filterCat} onChange={e => { setFilterCat(e.target.value); setPage(1); }}>
          <option value="">అన్ని విభాగాలు</option>
          {categories.map(c => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="home-loading"><div className="spinner" /></div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>శీర్షిక</th>
              <th>విభాగం</th>
              <th>తేదీ</th>
              <th>ఫీచర్</th>
              <th>చర్యలు</th>
            </tr>
          </thead>
          <tbody>
            {articles.map(article => (
              <tr key={article._id}>
                <td className="admin-table__title">{article.title}</td>
                <td>{article.category?.name}</td>
                <td>{new Date(article.publishedAt).toLocaleDateString('te-IN')}</td>
                <td>
                  {article.isFeatured && <span className="badge badge--featured">ఫీచర్</span>}
                  {article.isBreaking && <span className="badge badge--breaking">బ్రేకింగ్</span>}
                </td>
                <td>
                  <button className="btn-sm btn-edit" onClick={() => navigate(`/admin/articles/edit/${article._id}`)}>
                    సవరించు
                  </button>
                  <button className="btn-sm btn-delete" onClick={() => handleDelete(article._id)}>
                    తొలగించు
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>← మునుపటి</button>
          <span>పేజీ {page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>తదుపరి →</button>
        </div>
      )}
    </div>
  );
}
