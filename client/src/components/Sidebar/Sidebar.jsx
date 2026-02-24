import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE } from '../../services/api';
import './Sidebar.css';

export default function Sidebar({ latest = [], popular = [] }) {
  const [tab, setTab] = useState('latest');
  const articles = tab === 'latest' ? latest : popular;

  return (
    <aside className="sidebar">
      <div className="sidebar__tabs">
        <button
          className={`sidebar__tab ${tab === 'latest' ? 'active' : ''}`}
          onClick={() => setTab('latest')}
        >
          తాజా
        </button>
        <button
          className={`sidebar__tab ${tab === 'popular' ? 'active' : ''}`}
          onClick={() => setTab('popular')}
        >
          ప్రాచుర్యం
        </button>
      </div>

      <ul className="sidebar__list">
        {articles.map((article, i) => {
          const img = article.image
            ? `${IMAGE_BASE}${article.image}`
            : `https://picsum.photos/seed/${article._id}/100/70`;
          return (
            <li key={article._id}>
              <Link to={`/article/${article.slug}`} className="sidebar__item">
                <span className="sidebar__num">{i + 1}</span>
                <img src={img} alt={article.title} />
                <div>
                  <h4>{article.title}</h4>
                  <span className="sidebar__date">
                    {new Date(article.publishedAt).toLocaleDateString('te-IN')}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="sidebar__special">
        <h3 className="section-title">విశేష వార్తలు</h3>
        {latest.slice(0, 3).map(article => {
          const img = article.image
            ? `${IMAGE_BASE}${article.image}`
            : `https://picsum.photos/seed/${article._id}s/200/120`;
          return (
            <Link key={article._id} to={`/article/${article.slug}`} className="sidebar__special-item">
              <img src={img} alt={article.title} />
              <h4>{article.title}</h4>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
