import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPersona, IndustryPracticeArea } from '../types';
import '../App.css';

const INDUSTRY_PRACTICE_AREAS: { value: IndustryPracticeArea; label: string }[] = [
  { value: 'Consumer', label: 'Consumer' },
  { value: 'Healthcare', label: 'Healthcare' },
  { value: 'FinancialInstitutions', label: 'Financial Institutions' },
  { value: 'Insurance', label: 'Insurance' },
  { value: 'TechnologyMediaTelco', label: 'Technology, Media & Telco' },
  { value: 'IndustrialGoods', label: 'Industrial Goods' },
  { value: 'PrincipalInvestorsPrivateEquity', label: 'Principal Investors & Private Equity' },
  { value: 'TravelCitiesInfrastructure', label: 'Travel, Cities & Infrastructure' },
  { value: 'PublicSector', label: 'Public Sector' },
  { value: 'Energy', label: 'Energy' },
];

const PERSONAS: { value: UserPersona; label: string; description: string }[] = [
  { 
    value: 'CCO', 
    label: 'Client Coordinating Officer (CCO)',
    description: 'Coordinate client relationships and strategic initiatives'
  },
  { 
    value: 'GPAL', 
    label: 'Global Practice Area Leader (GPAL)',
    description: 'Lead global practice area strategy and development'
  },
  { 
    value: 'RPAL', 
    label: 'Regional Practice Area Leader (RPAL)',
    description: 'Lead regional practice area operations'
  },
  { 
    value: 'CaseTeamLeader', 
    label: 'Case Team Leader',
    description: 'Lead case teams and client engagements'
  },
  { 
    value: 'CaseTeamMember', 
    label: 'Case Team Member',
    description: 'Member of case teams working on client engagements'
  },
];

export function PersonaSelection() {
  const [persona, setPersona] = useState<UserPersona | ''>('');
  const [industryPracticeArea, setIndustryPracticeArea] = useState<IndustryPracticeArea | ''>('');
  const [functionalPracticeArea, setFunctionalPracticeArea] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!persona || !industryPracticeArea) {
      alert('Please select both your role and industry practice area');
      return;
    }

    // Save preferences and navigate to dashboard
    const userData = {
      persona,
      industryPracticeArea,
      functionalPracticeArea: functionalPracticeArea || undefined,
    };

    // Store in localStorage for now (in production, this would be handled by auth)
    localStorage.setItem('userPreferences', JSON.stringify(userData));
    
    navigate('/dashboard', { state: { user: userData } });
  };

  return (
    <div>
      <div className="header">
        <h1>BCG Henderson Institute Causeway</h1>
        <p>Welcome to the engagement platform for BCG partners</p>
      </div>
      
      <div className="container" style={{ maxWidth: '800px', marginTop: '3rem' }}>
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>
            Tell us about yourself
          </h2>
          <p style={{ marginBottom: '2rem', color: '#666' }}>
            Select your role and practice area to see customized content and insights.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="persona">Your Role *</label>
              <select
                id="persona"
                value={persona}
                onChange={(e) => setPersona(e.target.value as UserPersona)}
                required
              >
                <option value="">Select your role...</option>
                {PERSONAS.map(p => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
              {persona && (
                <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#666' }}>
                  {PERSONAS.find(p => p.value === persona)?.description}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="industryPracticeArea">Industry Practice Area *</label>
              <div 
                className="ipa-button-grid"
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '0.75rem',
                  marginTop: '0.5rem'
                }}
              >
                {INDUSTRY_PRACTICE_AREAS.map(pa => (
                  <button
                    key={pa.value}
                    type="button"
                    onClick={() => setIndustryPracticeArea(pa.value)}
                    className="btn"
                    style={{
                      background: industryPracticeArea === pa.value ? '#00A859' : 'white',
                      color: industryPracticeArea === pa.value ? 'white' : '#333',
                      border: industryPracticeArea === pa.value ? '2px solid #00A859' : '2px solid #ddd',
                      padding: '0.875rem 1rem',
                      fontSize: '0.95rem',
                      fontWeight: industryPracticeArea === pa.value ? '600' : '500',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      if (industryPracticeArea !== pa.value) {
                        e.currentTarget.style.borderColor = '#00A859';
                        e.currentTarget.style.color = '#00A859';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (industryPracticeArea !== pa.value) {
                        e.currentTarget.style.borderColor = '#ddd';
                        e.currentTarget.style.color = '#333';
                      }
                    }}
                  >
                    {pa.label}
                  </button>
                ))}
              </div>
              {!industryPracticeArea && (
                <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#999' }}>
                  Please select an industry practice area
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="functionalPracticeArea">Functional Practice Area (Optional)</label>
              <input
                id="functionalPracticeArea"
                type="text"
                value={functionalPracticeArea}
                onChange={(e) => setFunctionalPracticeArea(e.target.value)}
                placeholder="Enter functional practice area..."
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Continue to Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

