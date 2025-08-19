import TeamMember from '../components/TeamMember';

const teamMembers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'Editor-in-Chief',
    bio: 'With over 15 years of journalism experience, Sarah leads our team with integrity and vision.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuQsxnMTgVsajKAnP20szNRqI76jI-dWnfTg&s'
  },
  {
    id: 2,
    name: 'Michael Chen',
    position: 'Senior Reporter',
    bio: 'Specializing in political and international affairs, Michael brings depth to our coverage.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlDKQDTNFicZnIV6Y1VMlrl0AcAvCCZnWojA&s'
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    position: 'Technology Correspondent',
    bio: 'Emma keeps our readers informed about the latest in tech and innovation.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj8j2mL3x1Hwj1wmAx2yR_8tUWTylck8qqsg&s'
  }
];

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="slide-up">About The Safeguard</h1>
        </div>
      </section>

      <section className="about-mission">
        <div className="container">
          <div className="mission-content slide-up">
            <h2>Our Mission</h2>
            <p>
              At The Safeguard, we believe in the power of information to protect and empower communities. 
              Our mission is to deliver accurate, unbiased, and timely news that helps our readers make 
              informed decisions about their lives and society.
            </p>
            <p>
              Founded in 2010, we've grown from a small local news outlet to a respected source of 
              journalism with a national reach, while maintaining our commitment to truth and integrity.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <h2 className="section-title slide-up">Our Values</h2>
          <div className="values-grid">
            <div className="value-card slide-up delay-1">
              <h3>Accuracy</h3>
              <p>We verify every fact and source before publication to ensure our readers receive only the truth.</p>
            </div>
            <div className="value-card slide-up delay-2">
              <h3>Integrity</h3>
              <p>We maintain independence from political and commercial influences in our reporting.</p>
            </div>
            <div className="value-card slide-up delay-3">
              <h3>Community</h3>
              <p>We serve our readers by covering stories that matter to their lives and communities.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="container">
          <h2 className="section-title slide-up">Meet Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <TeamMember key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;