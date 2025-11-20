import { ContentDimension } from '../types';
import '../App.css';

interface ContentDimensionCardProps {
  dimension: ContentDimension;
  info: { title: string; description: string };
  onClick: () => void;
  isSelected: boolean;
}

export function ContentDimensionCard({ dimension, info, onClick, isSelected }: ContentDimensionCardProps) {
  return (
    <div
      className="card"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        border: isSelected ? '3px solid #00A859' : '1px solid #ddd',
        backgroundColor: isSelected ? '#f0f9f4' : 'white',
      }}
    >
      <h3 style={{ color: isSelected ? '#00A859' : '#1a1a2e', marginBottom: '0.75rem' }}>
        {info.title}
      </h3>
      <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5' }}>
        {info.description}
      </p>
      {isSelected && (
        <div style={{ marginTop: '1rem', color: '#00A859', fontWeight: 500 }}>
          ✓ Selected
        </div>
      )}
    </div>
  );
}

