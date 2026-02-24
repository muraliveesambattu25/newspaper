import { Link } from 'react-router-dom';
import { IMAGE_BASE } from '../../services/api';
import './NewsCard.css';

export default function NewsCard({ article, size = 'medium' }) {
  const imgSrc = article.image
    ? `${IMAGE_BASE}${article.image}`
    : `https://picsum.photos/seed/${article._id}/400/250`;

  return (
    <div className={`news-card news-card--${size}`}>
      <Link to={`/article/${article.slug}`} className="news-card__link">
        <div className="news-card__img-wrap">
          <img src={imgSrc} alt={article.title} loading="lazy" />
          {article.isBreaking && <span className="news-card__badge">బ్రేకింగ్</span>}
        </div>
        <div className="news-card__body">
          <span className="news-card__category">
            {article.category?.name || ''}
          </span>
          <h3 className="news-card__title">{article.title}</h3>
          {size !== 'small' && (
            <p className="news-card__summary">{article.summary}</p>
          )}
          <span className="news-card__date">
            {new Date(article.publishedAt).toLocaleDateString('te-IN')}
          </span>
        </div>
      </Link>
    </div>
  );
}
