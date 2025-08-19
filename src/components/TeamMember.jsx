import { FaTwitter, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const TeamMember = ({ member }) => {
  return (
    <div className="team-member slide-up">
      <div className="team-member-image">
        <img src={member.image} alt={member.name} />
        <div className="social-links">
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaLinkedin /></a>
          <a href="#"><FaEnvelope /></a>
        </div>
      </div>
      <div className="team-member-info">
        <h3>{member.name}</h3>
        <span className="position">{member.position}</span>
        <p>{member.bio}</p>
      </div>
    </div>
  );
};

export default TeamMember;