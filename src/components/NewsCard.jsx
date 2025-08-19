import { Link } from 'react-router-dom';

const NewsCard = ({ post }) => {
  return (
    <div className="news-card slide-up">
      <div className="news-card-image">
        <img src={post.image} alt={post.title} />
        <span className="category-badge">{post.category}</span>
      </div>
      <div className="news-card-content">
        <h3><Link to={`/blog/${post.id}`}>{post.title}</Link></h3>
        <p className="excerpt">{post.excerpt}</p>
        <div className="news-card-meta">
          <span className="author">By {post.author}</span>
          <span className="date">{post.date}</span>
        </div>
        <Link to={`/blog/${post.id}`} className="btn read-more">Read More</Link>
      </div>
    </div>
  );
};

export default NewsCard;