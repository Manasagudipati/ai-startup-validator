import React from 'react';
import { Doughnut, Line, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  LineElement, PointElement, LinearScale, CategoryScale,
  RadialLinearScale, Filler
} from 'chart.js';

ChartJS.register(
  ArcElement, Tooltip, Legend,
  LineElement, PointElement, LinearScale, CategoryScale,
  RadialLinearScale, Filler
);

const RISK_COLORS = ['#5b5ee0', '#e3493d', '#d97706', '#16a34a', '#7c3aed'];

export default function ResultsDashboard({ data }) {
  const riskLabels = Object.keys(data.risk_breakdown);
  const riskValues = Object.values(data.risk_breakdown);

  const verdictClass =
    data.viability_score >= 70 ? 'verdict-good' :
    data.viability_score >= 45 ? 'verdict-mid' : 'verdict-low';

  const chartOpts = {
    plugins: { legend: { display: false }, tooltip: { bodyFont: { size: 14 }, titleFont: { size: 14 } } },
    maintainAspectRatio: false,
    responsive: true
  };

  return (
    <div className="results">
      <div className={`verdict ${verdictClass}`}>{data.verdict}</div>

      <div className="metric-grid">
        <div className="metric-card">
          <div className="metric-val blue">{data.viability_score}%</div>
          <div className="metric-lbl">Viability score</div>
        </div>
        <div className="metric-card">
          <div className="metric-val green">{data.success_rate}%</div>
          <div className="metric-lbl">Success rate</div>
        </div>
        <div className="metric-card">
          <div className="metric-val red">{data.risk_level}</div>
          <div className="metric-lbl">Risk level</div>
        </div>
      </div>

      <div className="content-grid">

        <div className="content-main">
          <div className="section-label">SWOT analysis</div>
          <div className="swot-grid">
            <div className="swot-card swot-strengths">
              <h4><span className="swot-dot"></span>Strengths</h4>
              <ul>{data.swot.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="swot-card swot-weaknesses">
              <h4><span className="swot-dot"></span>Weaknesses</h4>
              <ul>{data.swot.weaknesses.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="swot-card swot-opportunities">
              <h4><span className="swot-dot"></span>Opportunities</h4>
              <ul>{data.swot.opportunities.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="swot-card swot-threats">
              <h4><span className="swot-dot"></span>Threats</h4>
              <ul>{data.swot.threats.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          </div>

          <div className="section-label">Insights</div>
          <div className="insight-grid-3">
            {data.insights.map((ins, i) => (
              <div key={i} className={`insight-card type-${ins.type}`}>
                <span className={`itag ${ins.type}`}>
                  {ins.type === 'risk' ? 'Risk' : ins.type === 'opp' ? 'Opportunity' : 'Suggestion'}
                </span>
                <strong>{ins.title}</strong>
                <p>{ins.text}</p>
              </div>
            ))}
          </div>

          <div className="section-label">Recommended resources</div>
          <div className="resources">
            <div className="resource-grid">
              {data.resources.map((r, i) => (
                <a key={i} href={r.url} target="_blank" rel="noreferrer" className="resource-pill">{r.label}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="content-side">
          <div className="section-label">Analysis charts</div>
          <div className="chart-card-lg">
            <h3>Risk breakdown</h3>
            <div className="chart-box-lg">
              <Doughnut
                data={{ labels: riskLabels, datasets: [{ data: riskValues, backgroundColor: RISK_COLORS, borderWidth: 0 }] }}
                options={{ ...chartOpts, plugins: { ...chartOpts.plugins, legend: { display: true, position: 'bottom', labels: { font: { size: 13 }, boxWidth: 12, padding: 12 } } } }}
              />
            </div>
          </div>
          <div className="chart-card-lg">
            <h3>5-year growth forecast</h3>
            <div className="chart-box-lg">
              <Line
                data={{
                  labels: ['Y1','Y2','Y3','Y4','Y5'],
                  datasets: [{
                    label: 'Growth index', data: data.growth_forecast,
                    borderColor: '#5b5ee0', backgroundColor: 'rgba(91,94,224,0.08)',
                    fill: true, tension: 0.4, pointRadius: 4, borderWidth: 3
                  }]
                }}
                options={{ ...chartOpts, scales: {
                  y: { min: 0, max: 100, ticks: { font: { size: 13 } } },
                  x: { ticks: { font: { size: 13 } } }
                } }}
              />
            </div>
          </div>
          <div className="chart-card-lg">
            <h3>Dimension scores</h3>
            <div className="chart-box-lg">
              <Radar
                data={{
                  labels: Object.keys(data.dimensions),
                  datasets: [{
                    label: 'Score', data: Object.values(data.dimensions),
                    borderColor: '#5b5ee0', backgroundColor: 'rgba(91,94,224,0.12)', pointRadius: 4, borderWidth: 3
                  }]
                }}
                options={{ ...chartOpts, scales: { r: { min: 0, max: 10, ticks: { display: false }, pointLabels: { font: { size: 13 } } } } }}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}