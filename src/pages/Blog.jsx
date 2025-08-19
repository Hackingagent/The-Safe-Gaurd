import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import NewsCard from '../components/NewsCard';
import CategoryFilter from '../components/CategoryFilter';
import { allPosts } from '../data/blogPosts';

const Blog = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = category === 'all' || post.category.toLowerCase() === category;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <h1 className="slide-up">Latest News</h1>
          <p className="slide-up delay-1">Stay updated with our comprehensive coverage</p>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          <div className="blog-controls slide-up">
            <CategoryFilter activeCategory={category} />
            
            <div className="search-control">
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="news-grid">
              {filteredPosts.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="no-results slide-up delay-1">
              <h3>No articles found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;