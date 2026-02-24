import { useState, useEffect } from 'react';
import { getArticles, getCategories } from '../services/api';
import FeaturedNews from '../components/FeaturedNews/FeaturedNews';
import NewsCard from '../components/NewsCard/NewsCard';
import CategorySection from '../components/CategorySection/CategorySection';
import Sidebar from '../components/Sidebar/Sidebar';
import './Home.css';

const CATEGORY_SLUGS = ['andhra-pradesh', 'telangana', 'national', 'international'];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [categoryArticles, setCategoryArticles] = useState({});
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, featuredRes, latestRes] = await Promise.all([
          getCategories(),
          getArticles({ featured: 'true', limit: 4 }),
          getArticles({ limit: 20 })
        ]);

        setCategories(catRes.data);
        setFeatured(featuredRes.data.articles);
        setLatest(latestRes.data.articles);

        const catMap = {};
        catRes.data.forEach(c => { catMap[c.slug] = c._id; });

        const catArticlePromises = CATEGORY_SLUGS
          .filter(slug => catMap[slug])
          .map(slug =>
            getArticles({ category: catMap[slug], limit: 6 })
              .then(res => ({ slug, articles: res.data.articles }))
          );

        const results = await Promise.all(catArticlePromises);
        const catArticles = {};
        results.forEach(r => { catArticles[r.slug] = r.articles; });
        setCategoryArticles(catArticles);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="home-loading">
        <div className="spinner" />
        <p>వార్తలు లోడ్ అవుతున్నాయి...</p>
      </div>
    );
  }

  const categoryName = (slug) => {
    const cat = categories.find(c => c.slug === slug);
    return cat ? cat.name : slug;
  };

  const topCards = latest.slice(0, 4);

  return (
    <div className="home">
      <FeaturedNews articles={featured.length > 0 ? featured : latest.slice(0, 4)} />

      {topCards.length > 0 && (
        <section className="home__cards-row">
          {topCards.map(article => (
            <NewsCard key={article._id} article={article} size="medium" />
          ))}
        </section>
      )}

      <section className="home__three-col">
        <div className="home__two-col">
          {CATEGORY_SLUGS.slice(0, 2).map(slug => (
            <CategorySection
              key={slug}
              title={categoryName(slug)}
              slug={slug}
              articles={categoryArticles[slug] || []}
            />
          ))}
        </div>
        <Sidebar latest={latest.slice(0, 8)} popular={latest.slice(4, 12)} />
      </section>

      <section className="home__two-col-bottom">
        {CATEGORY_SLUGS.slice(2, 4).map(slug => (
          <CategorySection
            key={slug}
            title={categoryName(slug)}
            slug={slug}
            articles={categoryArticles[slug] || []}
          />
        ))}
      </section>
    </div>
  );
}
