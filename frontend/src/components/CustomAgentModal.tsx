import { useState } from 'react';
import { researchApi } from '../services/api';
import '../App.css';

interface CustomAgentModalProps {
  onClose: () => void;
}

export function CustomAgentModal({ onClose }: CustomAgentModalProps) {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<{ response: string; suggestions: string[] } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const result = await researchApi.queryAgent(query);
      setResponse(result);
    } catch (error) {
      console.error('Error querying agent:', error);
      setResponse({
        response: 'Sorry, there was an error processing your query. Please try again.',
        suggestions: [],
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Ask a custom agent about our research</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="query">What would you like to know?</label>
            <textarea
              id="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={4}
              placeholder="Ask about our research, how it can help you, or find relevant experts..."
              required
            />
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? 'Searching...' : 'Ask'}
            </button>
          </div>
        </form>

        {response && (
          <div className="card" style={{ marginTop: '1.5rem', backgroundColor: '#f9f9f9' }}>
            <h3 style={{ marginBottom: '1rem' }}>Response</h3>
            <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>{response.response}</p>
            
            {response.suggestions && response.suggestions.length > 0 && (
              <div>
                <strong>Suggestions:</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                  {response.suggestions.map((suggestion, idx) => (
                    <li key={idx} style={{ marginBottom: '0.5rem' }}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

