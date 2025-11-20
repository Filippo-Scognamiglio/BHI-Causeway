import '../App.css';

interface AboutBHIModalProps {
  onClose: () => void;
}

// Mock leadership team data - in production, this would come from an API
const LEADERSHIP_TEAM = [
  {
    name: 'Martin Reeves',
    title: 'Managing Director and Senior Partner',
    role: 'Chairman',
  },
  {
    name: 'Philipp Carlsson-Szlezak',
    title: 'Managing Director and Partner',
    role: 'Global Chief Economist',
  },
  {
    name: 'Ulrich Pidun',
    title: 'Managing Director and Partner',
    role: 'Strategy Expert',
  },
  {
    name: 'David Young',
    title: 'Managing Director and Partner',
    role: 'Climate & Energy Expert',
  },
];

export function AboutBHIModal({ onClose }: AboutBHIModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>About BCG Henderson Institute</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
            ×
          </button>
        </div>
        
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
            The BCG Henderson Institute is the think tank of the Boston Consulting Group. 
            We believe that leadership starts in the mind and that ideas precede action.
          </p>
          <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
            We bring the ideas and inspiration that will help forward-looking leaders shape their next game.
          </p>
          <p style={{ lineHeight: '1.6' }}>
            Our research spans strategy, organization, technology, economics, and society & planet, 
            providing insights that help leaders navigate complexity and drive transformation.
          </p>
        </div>

        <h3 style={{ marginBottom: '1rem', color: '#1a1a2e' }}>Leadership Team</h3>
        <div className="grid grid-2">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <div key={idx} className="card" style={{ marginBottom: '1rem' }}>
              <h4 style={{ marginBottom: '0.5rem' }}>{member.name}</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                {member.title}
              </p>
              <p style={{ color: '#00A859', fontSize: '0.9rem', fontWeight: 500 }}>
                {member.role}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'right' }}>
          <button className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

