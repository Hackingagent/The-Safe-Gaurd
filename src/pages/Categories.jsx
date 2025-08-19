import { useParams } from 'react-router-dom';
import NewsCard from '../components/NewsCard';
import CategoryFilter from '../components/CategoryFilter';
import { allPosts } from '../data/blogPosts';

const Categories = () => {
  const { category } = useParams();
  const filteredPosts = allPosts.filter(post => 
    post.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="categories-page">
      <section className="category-hero">
        <div className="container">
          <h1 className="slide-up">{category.charAt(0).toUpperCase() + category.slice(1)} News</h1>
        </div>
      </section>

      <section className="category-content">
        <div className="container">
          <CategoryFilter activeCategory={category} />
          
          {filteredPosts.length > 0 ? (
            <div className="news-grid">
              {filteredPosts.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="no-results slide-up delay-1">
              <h3>No articles found in this category</h3>
              <p>Check back later for updates</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Categories;