import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    // In a real app, you would send this to your backend
    console.log('Subscribed with:', email);
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <div className="newsletter slide-up delay-3">
      <h3>Stay Updated</h3>
      <p>Subscribe to our newsletter for the latest news and updates.</p>
      
      {isSubscribed ? (
        <div className="success-message">
          Thank you for subscribing!
        </div>
      ) : (
        <form onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn">Subscribe</button>
        </form>
      )}
    </div>
  );
};

export default Newsletter;