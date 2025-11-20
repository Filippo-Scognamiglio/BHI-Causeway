import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { expertApi } from '../services/api';
import { Expert, Engagement } from '../types';
import '../App.css';

export function ExpertDetail() {
  const { expertId } = useParams<{ expertId: string }>();
  const navigate = useNavigate();

  const { data: expert, isLoading } = useQuery<Expert>({
    queryKey: ['expert', expertId],
    queryFn: () => expertApi.getExpert(expertId!),
    enabled: !!expertId,
  });

  const handleEmailClick = () => {
    if (!expert) return;
    const subject = encodeURIComponent(`Inquiry about ${expert.expertise[0] || 'your research'}`);
    const body = encodeURIComponent(
      `Dear ${expert.name},\n\n` +
      `I am interested in learning more about ${expert.expertise.join(', ')} and how it might be relevant to my work.\n\n` +
      `Could we schedule a brief conversation?\n\n` +
      `Best regards`
    );
    window.location.href = `mailto:${expert.email}?subject=${subject}&body=${body}`;
  };

  if (isLoading) {
    return (
      <div>
        <div className="header">
          <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
        </div>
        <div className="container">
          <div className="loading">Loading expert details...</div>
        </div>
      </div>
    );
  }

  if (!expert) {
    return (
      <div>
        <div className="header">
          <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
        </div>
        <div className="container">
          <div className="error">Expert not found</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
          <h1 style={{ fontSize: '1.5rem' }}>Expert Profile</h1>
          <div></div>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>{expert.name}</h2>
              <p style={{ color: '#666', fontSize: '1rem', marginBottom: '0.5rem' }}>
                {expert.title}
              </p>
              <span className="badge badge-primary">
                {expert.type === 'InsightLeader' ? 'Insight Leader' : 'BHI Fellow'}
              </span>
            </div>
            <button className="btn btn-primary" onClick={handleEmailClick}>
              Email this expert
            </button>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '0.75rem' }}>Bio</h3>
            <p style={{ lineHeight: '1.6' }}>{expert.bio}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '0.75rem' }}>Areas of Expertise</h3>
            <div>
              {expert.expertise.map(exp => (
                <span key={exp} className="badge badge-primary" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                  {exp}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '0.75rem' }}>Practice Areas</h3>
            <div>
              {expert.practiceAreas.map(pa => (
                <span key={pa} className="badge badge-secondary" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                  {pa}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem' }}>Recent Engagements</h3>
            {expert.recentEngagements && expert.recentEngagements.length > 0 ? (
              <div>
                {expert.recentEngagements.map((engagement: Engagement) => (
                  <div key={engagement.id} className="card" style={{ marginBottom: '1rem', backgroundColor: '#f9f9f9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <strong>{engagement.clientName}</strong>
                      <span style={{ color: '#666', fontSize: '0.9rem' }}>
                        {new Date(engagement.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    <p style={{ color: '#00A859', fontWeight: 500, marginBottom: '0.5rem' }}>
                      {engagement.topic}
                    </p>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>
                      {engagement.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#666' }}>No recent engagements to display.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

