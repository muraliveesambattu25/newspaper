import { Link } from 'react-router-dom';
import './Footer.css';

const categoryLinks = [
  { name: 'ఆంధ్రప్రదేశ్', slug: 'andhra-pradesh' },
  { name: 'తెలంగాణ', slug: 'telangana' },
  { name: 'జాతీయం', slug: 'national' },
  { name: 'అంతర్జాతీయం', slug: 'international' },
  { name: 'క్రీడ', slug: 'sports' },
  { name: 'వ్యాపారం', slug: 'business' },
  { name: 'సినిమా', slug: 'cinema' },
  { name: 'టెక్నాలజీ', slug: 'technology' }
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">సూర్య</h2>
          <p className="footer-desc">
            సూర్య న్యూస్ - తెలుగు వార్తా పత్రిక. ఆంధ్రప్రదేశ్, తెలంగాణ,
            జాతీయ, అంతర్జాతీయ వార్తలు, క్రీడ, సినిమా, వ్యాపార వార్తలు
            అందిస్తున్నాము.
          </p>
        </div>
        <div className="footer-categories">
          <h3>విభాగాలు</h3>
          <div className="footer-cat-grid">
            {categoryLinks.map(cat => (
              <Link key={cat.slug} to={`/category/${cat.slug}`}>{cat.name}</Link>
            ))}
          </div>
        </div>
        <div className="footer-links">
          <h3>త్వరిత లింకులు</h3>
          <ul>
            <li><Link to="/">హోమ్</Link></li>
            <li><Link to="/about">మా గురించి</Link></li>
            <li><Link to="/privacy">గోప్యతా విధానం</Link></li>
            <li><Link to="/contact">సంప్రదించండి</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} సూర్య న్యూస్. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.</p>
      </div>
    </footer>
  );
}
