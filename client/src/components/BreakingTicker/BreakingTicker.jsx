import { useState, useEffect } from 'react';
import { getArticles } from '../../services/api';
import { Link } from 'react-router-dom';
import './BreakingTicker.css';

export default function BreakingTicker() {
  const [breakingNews, setBreakingNews] = useState([]);

  useEffect(() => {
    getArticles({ breaking: 'true', limit: 10 })
      .then(res => setBreakingNews(res.data.articles))
      .catch(() => {});
  }, []);

  if (breakingNews.length === 0) return null;

  return (
    <div className="breaking-ticker">
      <span className="breaking-label">బ్రేకింగ్</span>
      <div className="ticker-wrap">
        <div className="ticker-content">
          {breakingNews.map((article, i) => (
            <Link key={article._id} to={`/article/${article.slug}`} className="ticker-item">
              {article.title}
              {i < breakingNews.length - 1 && <span className="ticker-separator">●</span>}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
