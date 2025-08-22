
import "./Service.css";
import React from "react";
import { useNavigate } from "react-router-dom";

import familyImg from "../images/family.jpg";
import criminalImg from "../images/crime.webp";
import divorceImg from "../images/divorce.jpg";
import cyberImg from "../images/cyber.avif";
import corporateImg from "../images/corporate.jpg";
import civilImg from "../images/civil.jpg";
import insuranceImg from "../images/insurance.webp";
import propertyImg from "../images/property.webp";
import immigrationImg from "../images/immigration.webp";
import employmentImg from "../images/employment.webp";
import taxImg from "../images/tax.jpg";

const services = [
  { title: "Family Advocates", image: familyImg, route: "/advocacy/family" },
  { title: "Criminal Law", image: criminalImg, route: "/advocacy/criminal" },
  { title: "Divorce & Matrimonial", image: divorceImg, route: "/advocacy/divorce" },
  { title: "Cyber Law", image: cyberImg, route: "/advocacy/cyber" },
  { title: "Corporate Law", image: corporateImg, route: "/advocacy/corporate" },
  { title: "Civil Litigation", image: civilImg, route: "/advocacy/civil" },
  { title: "Insurance & Protection", image: insuranceImg, route: "/advocacy/insurance" },
  { title: "Property Law", image: propertyImg, route: "/advocacy/property" },
  { title: "Immigration Law", image: immigrationImg, route: "/advocacy/immigration" },
    { title: "Employment Law", image: employmentImg, route: "/advocacy/employment" },
  { title: "Tax Law", image: taxImg, route: "/advocacy/tax" },
];

export default function Service() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h2>Our Legal Services</h2>
      <p style={{ textAlign: "center", marginBottom: "40px", color: "#2313adff" }}>
      </p>

    <div
  className="card-grid"
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)", // 4 per row
    gap: "20px",
  }}
>

  
        {services.map((service, index) => (
          <div
            key={index}
            className="info-card"
            onClick={() => navigate(service.route)}
          >
            <img
              src={service.image}
              alt={service.title}
              style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "10px" }}
            />
            <h3 style={{ marginTop: "15px" }}>{service.title}</h3>
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "10px" }}>
              <button
                className="book-btn"
                style={{
                  backgroundColor: "#000",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  cursor: "pointer",
                }}
              >
                Info
              </button>
              <button
                className="book-btn"
                style={{
                  backgroundColor: "#000",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  cursor: "pointer",
                }}
              >
                Contact
              </button>
              <button
                className="book-btn"
                style={{
                  backgroundColor: "#000",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  cursor: "pointer",
                }}
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
