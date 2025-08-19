import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="slide-up">Contact Us</h1>
          <p className="slide-up delay-1">We'd love to hear from you</p>
        </div>
      </section>

      <section className="contact-info">
        <div className="container">
          <div className="info-grid">
            <div className="info-card slide-up">
              <FaMapMarkerAlt className="icon" />
              <h3>Location</h3>
              <p>123 News Street, Media City</p>
              <p>New York, NY 10001</p>
            </div>
            <div className="info-card slide-up delay-1">
              <FaPhone className="icon" />
              <h3>Phone</h3>
              <p>+1 (555) 123-4567</p>
              <p>Mon-Fri, 9am-5pm</p>
            </div>
            <div className="info-card slide-up delay-2">
              <FaEnvelope className="icon" />
              <h3>Email</h3>
              <p>info@thesafeguard.com</p>
              <p>support@thesafeguard.com</p>
            </div>
            <div className="info-card slide-up delay-3">
              <FaClock className="icon" />
              <h3>Hours</h3>
              <p>Monday - Friday: 9am - 5pm</p>
              <p>Weekends: Closed</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">
          <div className="form-container slide-up">
            <h2>Send Us a Message</h2>
            {isSubmitted ? (
              <div className="success-message">
                Thank you for your message! We'll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="contact-map">
        <div className="container">
          <h2 className="section-title slide-up">Our Location</h2>
          <div className="map-container slide-up delay-1">
            {/* In a real app, you would embed a Google Map or similar */}
            <div className="map-placeholder">
              <p>Map would be displayed here</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;