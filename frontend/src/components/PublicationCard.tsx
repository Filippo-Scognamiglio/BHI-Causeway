import { Publication, ContentDimension } from '../types';
import '../App.css';

interface PublicationCardProps {
  publication: Publication;
}

const DIMENSION_LABELS: Record<ContentDimension, string> = {
  SeatAtTable: 'Seat at Table',
  CommercialDevelopment: 'Commercial',
  ThoughtLeadership: 'Thought Leadership',
  ClientInsight: 'Client Insight',
};

export function PublicationCard({ publication }: PublicationCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="card">
      <div style={{ marginBottom: '1rem' }}>
        {publication.dimensions.map(dim => (
          <span key={dim} className="badge badge-primary">
            {DIMENSION_LABELS[dim]}
          </span>
        ))}
      </div>
      
      <h3 style={{ marginBottom: '0.75rem', fontSize: '1.2rem' }}>
        <a 
          href={publication.url} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: '#00A859', textDecoration: 'none' }}
        >
          {publication.title}
        </a>
      </h3>
      
      <p style={{ color: '#666', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
        <strong>Authors:</strong> {publication.authors.join(', ')}
      </p>
      
      <p style={{ color: '#666', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
        <strong>Source:</strong> {publication.source} • {formatDate(publication.date)}
      </p>
      
      <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
        {publication.summary}
      </p>
      
      <div style={{ marginTop: '1rem' }}>
        {publication.tags.map(tag => (
          <span key={tag} className="badge badge-secondary">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

