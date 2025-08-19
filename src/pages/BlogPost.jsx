import { useParams } from 'react-router-dom';
import { allPosts } from '../data/blogPosts';
import NotFound from './NotFound';
import Newsletter from '../components/Newsletter';

const BlogPost = () => {
  const { id } = useParams();
  const post = allPosts.find(post => post.id === parseInt(id));

  if (!post) {
    return <NotFound />;
  }

  // Find related posts (same category, excluding current post)
  const relatedPosts = allPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="blog-post-page">
      <section className="post-hero" style={{ backgroundImage: `url(${post.image})` }}>
        <div className="container">
          <div className="hero-overlay">
            <div className="post-meta slide-up">
              <span className="category">{post.category}</span>
              <span className="date">{post.date}</span>
            </div>
            <h1 className="slide-up delay-1">{post.title}</h1>
            <p className="author slide-up delay-2">By {post.author}</p>
          </div>
        </div>
      </section>

      <section className="post-content">
        <div className="container">
          <article className="post-article slide-up">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>

          <div className="post-tags slide-up delay-1">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>

          <div className="post-share slide-up delay-2">
            <h4>Share this article:</h4>
            <div className="share-buttons">
              <button className="btn">Facebook</button>
              <button className="btn">Twitter</button>
              <button className="btn">LinkedIn</button>
            </div>
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="related-posts">
          <div className="container">
            <h2 className="section-title slide-up">Related Articles</h2>
            <div className="news-grid">
              {relatedPosts.map(post => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="post-newsletter">
        <div className="container">
          <Newsletter />
        </div>
      </section>
    </div>
  );
};

export default BlogPost;