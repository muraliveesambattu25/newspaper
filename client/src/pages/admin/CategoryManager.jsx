import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Admin.css';

export default function CategoryManager() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [order, setOrder] = useState(0);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch {} finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const resetForm = () => {
    setName('');
    setSlug('');
    setOrder(0);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateCategory(editId, { name, slug, order: parseInt(order) });
      } else {
        await createCategory({ name, slug, order: parseInt(order) });
      }
      resetForm();
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'లోపం');
    }
  };

  const handleEdit = (cat) => {
    setName(cat.name);
    setSlug(cat.slug);
    setOrder(cat.order);
    setEditId(cat._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('ఈ విభాగాన్ని తొలగించాలా?')) return;
    try {
      await deleteCategory(id);
      fetchCategories();
    } catch {
      alert('తొలగించడంలో లోపం');
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>విభాగాల నిర్వహణ</h1>
        <div className="admin-header__actions">
          <button onClick={logout} className="btn btn-outline">లాగ్ అవుట్</button>
        </div>
      </div>

      <nav className="admin-nav">
        <Link to="/admin" className="admin-nav__link">డ్యాష్‌బోర్డ్</Link>
        <Link to="/admin/articles" className="admin-nav__link">వార్తలు</Link>
        <Link to="/admin/articles/new" className="admin-nav__link">కొత్త వార్త</Link>
        <Link to="/admin/categories" className="admin-nav__link active">విభాగాలు</Link>
      </nav>

      <form className="admin-form admin-form--inline" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>పేరు (తెలుగు)</label>
          <input value={name} onChange={e => setName(e.target.value)} required placeholder="ఉదా: ఆంధ్రప్రదేశ్" />
        </div>
        <div className="form-group">
          <label>స్లగ్ (English)</label>
          <input value={slug} onChange={e => setSlug(e.target.value)} required placeholder="e.g. andhra-pradesh" />
        </div>
        <div className="form-group">
          <label>క్రమం</label>
          <input type="number" value={order} onChange={e => setOrder(e.target.value)} />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editId ? 'అప్‌డేట్' : 'జోడించు'}
          </button>
          {editId && <button type="button" className="btn btn-outline" onClick={resetForm}>రద్దు</button>}
        </div>
      </form>

      {loading ? (
        <div className="home-loading"><div className="spinner" /></div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>క్రమం</th>
              <th>పేరు</th>
              <th>స్లగ్</th>
              <th>చర్యలు</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(cat => (
              <tr key={cat._id}>
                <td>{cat.order}</td>
                <td>{cat.name}</td>
                <td><code>{cat.slug}</code></td>
                <td>
                  <button className="btn-sm btn-edit" onClick={() => handleEdit(cat)}>సవరించు</button>
                  <button className="btn-sm btn-delete" onClick={() => handleDelete(cat._id)}>తొలగించు</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
