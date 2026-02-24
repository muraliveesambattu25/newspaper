import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getArticles, getCategories } from '../services/api';
import NewsCard from '../components/NewsCard/NewsCard';
import './CategoryPage.css';

export default function CategoryPage() {
  const { slug } = useParams();
  const [articles, setArticles] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPage(1);
    setLoading(true);
  }, [slug]);

  useEffect(() => {
    async function fetchData() {
      try {
        const catRes = await getCategories();
        const cat = catRes.data.find(c => c.slug === slug);
        if (!cat) return;
        setCategoryName(cat.name);

        const res = await getArticles({ category: cat._id, page, limit: 12 });
        setArticles(res.data.articles);
        setTotalPages(res.data.pages);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug, page]);

  if (loading) {
    return (
      <div className="home-loading">
        <div className="spinner" />
        <p>లోడ్ అవుతోంది...</p>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="category-page__header">
        <h1>{categoryName}</h1>
      </div>

      {articles.length === 0 ? (
        <p className="category-page__empty">ఈ విభాగంలో వార్తలు లేవు.</p>
      ) : (
        <div className="category-page__grid">
          {articles.map(article => (
            <NewsCard key={article._id} article={article} size="medium" />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
            ← మునుపటి
          </button>
          <span>పేజీ {page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
            తదుపరి →
          </button>
        </div>
      )}
    </div>
  );
}
