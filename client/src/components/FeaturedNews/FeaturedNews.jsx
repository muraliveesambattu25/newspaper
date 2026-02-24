import { Link } from 'react-router-dom';
import { IMAGE_BASE } from '../../services/api';
import './FeaturedNews.css';

export default function FeaturedNews({ articles }) {
  if (!articles || articles.length === 0) return null;

  const main = articles[0];
  const side = articles.slice(1, 4);
  const mainImg = main.image
    ? `${IMAGE_BASE}${main.image}`
    : `https://picsum.photos/seed/${main._id}/800/500`;

  return (
    <section className="featured">
      <div className="featured__section-header">
        <h2 className="section-title">తాజా వార్తలు</h2>
      </div>
      <div className="featured__grid">
        <div className="featured__main">
          <Link to={`/article/${main.slug}`} className="featured__main-link">
            <img src={mainImg} alt={main.title} />
            <div className="featured__main-overlay">
              <span className="featured__cat">{main.category?.name}</span>
              <h2>{main.title}</h2>
              <p>{main.summary}</p>
            </div>
          </Link>
        </div>
        <div className="featured__sidebar-articles">
          {side.map(article => {
            const img = article.image
              ? `${IMAGE_BASE}${article.image}`
              : `https://picsum.photos/seed/${article._id}/400/250`;
            return (
              <Link key={article._id} to={`/article/${article.slug}`} className="featured__side-item">
                <img src={img} alt={article.title} />
                <div className="featured__side-info">
                  <span className="featured__cat">{article.category?.name}</span>
                  <h4>{article.title}</h4>
                  <span className="featured__date">
                    {new Date(article.publishedAt).toLocaleDateString('te-IN')}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
