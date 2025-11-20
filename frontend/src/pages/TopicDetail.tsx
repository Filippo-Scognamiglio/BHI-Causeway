import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { contentApi, expertApi } from '../services/api';
import { Publication, Expert } from '../types';
import { PublicationCard } from '../components/PublicationCard';
import { ExpertCard } from '../components/ExpertCard';
import '../App.css';

export function TopicDetail() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();

  // In a real app, we'd fetch topic details by ID
  // For now, we'll show related publications and experts
  const { data: publications } = useQuery<Publication[]>({
    queryKey: ['topic-publications', topicId],
    queryFn: () => contentApi.getFilteredContent({}),
  });

  const { data: experts } = useQuery<Expert[]>({
    queryKey: ['topic-experts', topicId],
    queryFn: () => expertApi.getExperts(),
  });

  return (
    <div>
      <div className="header">
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>

      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>Topic: {topicId}</h1>

        {publications && publications.length > 0 && (
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Related Publications</h2>
            <div className="grid grid-2">
              {publications.map(pub => (
                <PublicationCard key={pub.id} publication={pub} />
              ))}
            </div>
          </div>
        )}

        {experts && experts.length > 0 && (
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Related Experts</h2>
            <div className="grid grid-3">
              {experts.map(expert => (
                <ExpertCard key={expert.id} expert={expert} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

