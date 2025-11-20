import { Expert } from '../types';
import { useNavigate } from 'react-router-dom';
import '../App.css';

interface ExpertCardProps {
  expert: Expert;
}

export function ExpertCard({ expert }: ExpertCardProps) {
  const navigate = useNavigate();

  const handleEmailClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const subject = encodeURIComponent(`Inquiry about ${expert.expertise[0] || 'your research'}`);
    const body = encodeURIComponent(
      `Dear ${expert.name},\n\n` +
      `I am interested in learning more about ${expert.expertise.join(', ')} and how it might be relevant to my work.\n\n` +
      `Could we schedule a brief conversation?\n\n` +
      `Best regards`
    );
    window.location.href = `mailto:${expert.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div 
      className="card"
      onClick={() => navigate(`/expert/${expert.id}`)}
      style={{ cursor: 'pointer' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ marginBottom: '0.25rem', fontSize: '1.1rem' }}>
            {expert.name}
          </h3>
          <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            {expert.title}
          </p>
          <span className="badge badge-primary">
            {expert.type === 'InsightLeader' ? 'Insight Leader' : 'BHI Fellow'}
          </span>
        </div>
      </div>
      
      <p style={{ marginBottom: '1rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
        {expert.bio}
      </p>
      
      <div style={{ marginBottom: '1rem' }}>
        <strong style={{ fontSize: '0.9rem' }}>Expertise:</strong>
        <div style={{ marginTop: '0.5rem' }}>
          {expert.expertise.map(exp => (
            <span key={exp} className="badge badge-secondary">
              {exp}
            </span>
          ))}
        </div>
      </div>
      
      {expert.recentEngagements && expert.recentEngagements.length > 0 && (
        <div style={{ marginBottom: '1rem', fontSize: '0.85rem', color: '#666' }}>
          <strong>Recent Engagements:</strong> {expert.recentEngagements.length}
        </div>
      )}
      
      <button
        className="btn btn-primary"
        onClick={handleEmailClick}
        style={{ width: '100%', marginTop: '0.5rem' }}
      >
        Email this expert
      </button>
    </div>
  );
}

