import { useEffect, useState } from 'react';
import NewsCard from '../components/NewsCard';
import Newsletter from '../components/Newsletter';
import { featuredPosts, latestPosts } from '../data/blogPosts';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <div className="loading"><LoadingSpinner/></div>;
  }

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="slide-up">Stay Informed with The Safeguard</h1>
            <p className="slide-up delay-1">Your trusted source for accurate and timely news coverage</p>
            <a href="#latest-news" className="btn slide-up delay-2">Explore News</a>
          </div>
        </div>
      </section>

      <section className="featured-news">
        <div className="container">
          <h2 className="section-title slide-up">Featured Stories</h2>
          <div className="news-grid">
            {featuredPosts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section id="latest-news" className="latest-news">
        <div className="container">
          <h2 className="section-title slide-up">Latest News</h2>
          <div className="news-grid">
            {latestPosts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="container">
          <Newsletter />
        </div>
      </section>
    </div>
  );
};

export default Home;