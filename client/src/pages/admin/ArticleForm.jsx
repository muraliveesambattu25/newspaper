import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { createArticle, updateArticle, getCategories, IMAGE_BASE } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import './Admin.css';

export default function ArticleForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    summary: '',
    content: '',
    category: '',
    isFeatured: false,
    isBreaking: false,
    author: 'సూర్య న్యూస్'
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    getCategories().then(res => setCategories(res.data)).catch(() => {});
    if (isEdit) {
      API.get(`/articles`).then(res => {
        const article = res.data.articles.find(a => a._id === id);
        if (article) {
          setForm({
            title: article.title,
            summary: article.summary,
            content: article.content,
            category: article.category?._id || '',
            isFeatured: article.isFeatured,
            isBreaking: article.isBreaking,
            author: article.author
          });
          if (article.image) {
            setImagePreview(`${IMAGE_BASE}${article.image}`);
          }
        }
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => {
        formData.append(key, val);
      });
      if (imageFile) {
        formData.append('image', imageFile);
      }

      if (isEdit) {
        await updateArticle(id, formData);
      } else {
        await createArticle(formData);
      }
      navigate('/admin/articles');
    } catch (err) {
      setError(err.response?.data?.message || 'లోపం సంభవించింది');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>{isEdit ? 'వార్త సవరించు' : 'కొత్త వార్త'}</h1>
        <div className="admin-header__actions">
          <button onClick={logout} className="btn btn-outline">లాగ్ అవుట్</button>
        </div>
      </div>

      <nav className="admin-nav">
        <Link to="/admin" className="admin-nav__link">డ్యాష్‌బోర్డ్</Link>
        <Link to="/admin/articles" className="admin-nav__link">వార్తలు</Link>
        <Link to="/admin/articles/new" className="admin-nav__link active">కొత్త వార్త</Link>
        <Link to="/admin/categories" className="admin-nav__link">విభాగాలు</Link>
      </nav>

      <form className="admin-form" onSubmit={handleSubmit}>
        {error && <div className="admin-error">{error}</div>}

        <div className="form-group">
          <label>శీర్షిక *</label>
          <input name="title" value={form.title} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>సారాంశం *</label>
          <textarea name="summary" value={form.summary} onChange={handleChange} rows="3" required />
        </div>

        <div className="form-group">
          <label>పూర్తి వార్త *</label>
          <textarea name="content" value={form.content} onChange={handleChange} rows="8" required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>విభాగం *</label>
            <select name="category" value={form.category} onChange={handleChange} required>
              <option value="">విభాగం ఎంచుకోండి</option>
              {categories.map(c => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>రచయిత</label>
            <input name="author" value={form.author} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>చిత్రం</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="image-preview" />
          )}
        </div>

        <div className="form-row">
          <label className="checkbox-label">
            <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
            ఫీచర్ వార్త
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="isBreaking" checked={form.isBreaking} onChange={handleChange} />
            బ్రేకింగ్ న్యూస్
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'సేవ్ అవుతోంది...' : (isEdit ? 'అప్‌డేట్' : 'ప్రచురించు')}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/articles')}>
            రద్దు
          </button>
        </div>
      </form>
    </div>
  );
}
