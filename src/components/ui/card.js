// src/components/ui/Card.js
import React from "react";

// Card wrapper component
export function Card({ children, className }) {
  return <div className={className}>{children}</div>;
}

// CardContent component
export function CardContent({ children, className }) {
  return <div className={className}>{children}</div>;
}
