import { Link } from 'react-router-dom';

const categories = [
  { name: 'All', slug: 'all' },
  { name: 'Politics', slug: 'politics' },
  { name: 'Technology', slug: 'technology' },
  { name: 'Business', slug: 'business' },
  { name: 'Health', slug: 'health' },
  { name: 'Sports', slug: 'sports' },
  { name: 'Entertainment', slug: 'entertainment' }
];

const CategoryFilter = ({ activeCategory = 'all' }) => {
  return (
    <div className="category-filter slide-up delay-1">
      <ul>
        {categories.map((category) => (
          <li key={category.slug}>
            <Link 
              to={category.slug === 'all' ? '/blog' : `/categories/${category.slug}`}
              className={activeCategory === category.slug ? 'active' : ''}
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryFilter;