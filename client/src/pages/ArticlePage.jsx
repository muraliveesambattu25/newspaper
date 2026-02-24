import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArticle, getArticles, IMAGE_BASE } from '../services/api';
import './ArticlePage.css';

export default function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await getArticle(slug);
        setArticle(res.data);

        if (res.data.category?._id) {
          const relRes = await getArticles({ category: res.data.category._id, limit: 5 });
          setRelated(relRes.data.articles.filter(a => a._id !== res.data._id).slice(0, 4));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="home-loading">
        <div className="spinner" />
        <p>వార్త లోడ్ అవుతోంది...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="article-page">
        <p className="article-not-found">వార్త కనుగొనబడలేదు.</p>
      </div>
    );
  }

  const imgSrc = article.image
    ? `${IMAGE_BASE}${article.image}`
    : `https://picsum.photos/seed/${article._id}/900/500`;

  return (
    <div className="article-page">
      <div className="article-page__main">
        <div className="article-page__breadcrumb">
          <Link to="/">హోమ్</Link>
          <span> / </span>
          <Link to={`/category/${article.category?.slug}`}>{article.category?.name}</Link>
        </div>

        <h1 className="article-page__title">{article.title}</h1>

        <div className="article-page__meta">
          <span className="article-page__author">{article.author}</span>
          <span className="article-page__date">
            {new Date(article.publishedAt).toLocaleDateString('te-IN', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
          </span>
          {article.isBreaking && <span className="article-page__breaking">బ్రేకింగ్</span>}
        </div>

        <img className="article-page__image" src={imgSrc} alt={article.title} />

        <div className="article-page__content">
          {article.content.split('\n').map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <div className="article-page__related">
          <h3 className="section-title">సంబంధిత వార్తలు</h3>
          <div className="article-page__related-grid">
            {related.map(r => {
              const rImg = r.image
                ? `${IMAGE_BASE}${r.image}`
                : `https://picsum.photos/seed/${r._id}/300/180`;
              return (
                <Link key={r._id} to={`/article/${r.slug}`} className="related-item">
                  <img src={rImg} alt={r.title} />
                  <h4>{r.title}</h4>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
