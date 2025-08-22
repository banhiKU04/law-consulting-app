import React from 'react';
import { lawyers } from '../data/lawyers';
import './Pages.css';

function Lawyers() {
  return (
    <div className="page-container">
      <h2>👩‍⚖️ Lawyer List</h2>
      <div className="card-grid">
        {lawyers.map(lawyer => (
          <div key={lawyer.id} className="info-card">
            <h3>{lawyer.name}</h3>
            <p>License: {lawyer.license}</p>
            <p>Specialty: {lawyer.specialty}</p>
            <p>Fee: {lawyer.fee} BDT</p>
            <button className="book-btn">Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Lawyers;
