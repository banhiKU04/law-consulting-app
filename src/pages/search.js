import React from 'react';
import { laws } from '../data/laws';
import './Pages.css';

function Search() {
  return (
    <div className="page-container">
      <h2>🔎 Search Laws</h2>
      <div className="card-grid">
        {laws.map(law => (
          <div key={law.id} className="info-card">
            <h3>{law.title}</h3>
            <p>{law.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
