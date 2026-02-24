import { Link } from 'react-router-dom';
import { IMAGE_BASE } from '../../services/api';
import './CategorySection.css';

export default function CategorySection({ title, slug, articles }) {
  if (!articles || articles.length === 0) return null;

  const main = articles[0];
  const rest = articles.slice(1, 6);
  const mainImg = main.image
    ? `${IMAGE_BASE}${main.image}`
    : `https://picsum.photos/seed/${main._id}/400/250`;

  return (
    <div className="cat-section">
      <div className="cat-section__header">
        <h2 className="section-title">{title}</h2>
        <Link to={`/category/${slug}`} className="cat-section__more">
          మరిన్ని →
        </Link>
      </div>

      <div className="cat-section__main">
        <Link to={`/article/${main.slug}`} className="cat-section__main-link">
          <img src={mainImg} alt={main.title} />
          <h3>{main.title}</h3>
          <p>{main.summary}</p>
        </Link>
      </div>

      <ul className="cat-section__list">
        {rest.map(article => {
          const img = article.image
            ? `${IMAGE_BASE}${article.image}`
            : `https://picsum.photos/seed/${article._id}/100/70`;
          return (
            <li key={article._id}>
              <Link to={`/article/${article.slug}`} className="cat-section__list-item">
                <img src={img} alt={article.title} />
                <div>
                  <h4>{article.title}</h4>
                  <span className="cat-section__date">
                    {new Date(article.publishedAt).toLocaleDateString('te-IN')}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
