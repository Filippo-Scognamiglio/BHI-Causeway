import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { User, Publication, Expert, ContentDimension, IndustryPracticeArea } from '../types';
import { contentApi, expertApi, researchApi } from '../services/api';
import { ContentDimensionCard } from '../components/ContentDimensionCard';
import { PublicationCard } from '../components/PublicationCard';
import { ExpertCard } from '../components/ExpertCard';
import { ResearchSubmissionModal } from '../components/ResearchSubmissionModal';
import { CustomAgentModal } from '../components/CustomAgentModal';
import { AboutBHIModal } from '../components/AboutBHIModal';
import '../App.css';

const DIMENSION_INFO: Record<ContentDimension, { title: string; description: string }> = {
  SeatAtTable: {
    title: 'Seat at the Table',
    description: 'Topics of CEO and board level interest to spark conversations and earn access to senior business leaders',
  },
  CommercialDevelopment: {
    title: 'Commercial Development',
    description: 'Topics with a more direct path to commercialization, tailored for your practice area',
  },
  ThoughtLeadership: {
    title: 'Thought Leadership',
    description: 'Future-oriented publications and insights',
  },
  ClientInsight: {
    title: 'Client Insight',
    description: 'Client interest in BCG publications within your practice area',
  },
};

export function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [selectedDimension, setSelectedDimension] = useState<ContentDimension | null>(null);
  const [showResearchModal, setShowResearchModal] = useState(false);
  const [showAgentModal, setShowAgentModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  useEffect(() => {
    // Get user from navigation state or localStorage
    const userFromState = location.state?.user;
    const userFromStorage = localStorage.getItem('userPreferences');
    
    if (userFromState) {
      setUser(userFromState as User);
    } else if (userFromStorage) {
      setUser(JSON.parse(userFromStorage) as User);
    } else {
      // Redirect to persona selection if no user data
      navigate('/');
    }
  }, [location, navigate]);

  const { data: publications, isLoading: publicationsLoading } = useQuery({
    queryKey: ['publications', user?.industryPracticeArea, selectedDimension],
    queryFn: () => contentApi.getFilteredContent({
      industryPracticeArea: user?.industryPracticeArea,
      dimension: selectedDimension || undefined,
    }),
    enabled: !!user,
  });

  const { data: experts } = useQuery({
    queryKey: ['experts', user?.industryPracticeArea],
    queryFn: () => expertApi.getExperts(user?.industryPracticeArea),
    enabled: !!user,
  });

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  const dimensions: ContentDimension[] = ['SeatAtTable', 'CommercialDevelopment', 'ThoughtLeadership', 'ClientInsight'];

  return (
    <div>
      <div className="header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>BCG Henderson Institute Causeway</h1>
            <p>
              Welcome, {user.persona} • {user.industryPracticeArea}
              {user.functionalPracticeArea && ` • ${user.functionalPracticeArea}`}
            </p>
          </div>
          <div>
            <button 
              className="btn btn-secondary" 
              onClick={() => navigate('/')}
              style={{ marginRight: '0.5rem' }}
            >
              Change Profile
            </button>
            <button 
              className="btn btn-outline" 
              onClick={() => setShowAboutModal(true)}
            >
              About BHI
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Action Buttons */}
        <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-primary"
            onClick={() => setShowResearchModal(true)}
          >
            Tell us about your research
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => setShowAgentModal(true)}
          >
            Ask a custom agent about our research
          </button>
        </div>

        {/* Content Dimensions */}
        <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>Explore Content by Dimension</h2>
        <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
          {dimensions.map(dimension => (
            <ContentDimensionCard
              key={dimension}
              dimension={dimension}
              info={DIMENSION_INFO[dimension]}
              onClick={() => setSelectedDimension(
                selectedDimension === dimension ? null : dimension
              )}
              isSelected={selectedDimension === dimension}
            />
          ))}
        </div>

        {/* Publications */}
        {selectedDimension && (
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>
              {DIMENSION_INFO[selectedDimension].title} Publications
            </h2>
            {publicationsLoading ? (
              <div className="loading">Loading publications...</div>
            ) : publications && publications.length > 0 ? (
              <div className="grid grid-2">
                {publications.map((pub: Publication) => (
                  <PublicationCard key={pub.id} publication={pub} />
                ))}
              </div>
            ) : (
              <div className="card">
                <p>No publications found for this dimension.</p>
              </div>
            )}
          </div>
        )}

        {/* All Publications (if no dimension selected) */}
        {!selectedDimension && (
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>Featured Publications</h2>
            {publicationsLoading ? (
              <div className="loading">Loading publications...</div>
            ) : publications && publications.length > 0 ? (
              <div className="grid grid-2">
                {publications.slice(0, 6).map((pub: Publication) => (
                  <PublicationCard key={pub.id} publication={pub} />
                ))}
              </div>
            ) : (
              <div className="card">
                <p>No publications found.</p>
              </div>
            )}
          </div>
        )}

        {/* Experts */}
        {experts && experts.length > 0 && (
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>Topic Experts</h2>
            <div className="grid grid-3">
              {experts.map((expert: Expert) => (
                <ExpertCard key={expert.id} expert={expert} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showResearchModal && (
        <ResearchSubmissionModal onClose={() => setShowResearchModal(false)} />
      )}
      {showAgentModal && (
        <CustomAgentModal onClose={() => setShowAgentModal(false)} />
      )}
      {showAboutModal && (
        <AboutBHIModal onClose={() => setShowAboutModal(false)} />
      )}
    </div>
  );
}

