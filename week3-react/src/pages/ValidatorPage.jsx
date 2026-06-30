import React, { useState } from 'react';
import { validateIdea } from '../services/api';
import ResultsDashboard from '../components/ResultsDashboard';

const SECTORS = ['SaaS','FinTech','HealthTech','EdTech','AgriTech','E-Commerce','AI/ML','Logistics'];

export default function ValidatorPage() {
  const [idea, setIdea]       = useState('');
  const [sector, setSector]   = useState('');
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idea.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await validateIdea(idea, sector || null);
      setResult(data);
    } catch (err) {
      setError('Validation failed. Check that both services are running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="hero-header">
          <span className="hero-badge">✨ AI-Powered Analysis</span>
          <h1>Startup Idea Validator</h1>
          <p className="subtitle">Get instant market insights, risk assessment, and growth forecasts</p>
        </div>

        <form onSubmit={handleSubmit} className="input-form">
          <textarea
            value={idea}
            onChange={e => setIdea(e.target.value)}
            placeholder="Describe your startup idea in detail…"
            rows={6}
            required
          />
          <div className="sector-row">
            {SECTORS.map(s => (
              <button
                key={s} type="button"
                className={`chip ${sector === s ? 'active' : ''}`}
                onClick={() => setSector(sector === s ? '' : s)}
              >{s}</button>
            ))}
          </div>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Analyzing…' : 'Validate my idea'}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      </aside>

      <main className="main-panel">
        {result
          ? <ResultsDashboard data={result} />
          : <div className="empty-state">
              <div className="empty-icon">📊</div>
              <p>Your analysis will appear here</p>
              <span>Describe an idea on the left and click Validate</span>
            </div>}
      </main>
    </div>
  );
}