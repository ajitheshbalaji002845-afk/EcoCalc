import React from 'react';
import Calculator from './components/Calculator';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Eco-Footprint — Carbon Calculator</h1>
        <p>A simple, open starter for the RVCE Carbon Footprint project.</p>
      </header>
      <main>
        <Calculator />
      </main>
      <footer className="footer">
        <small>Created as a portable scaffold — replace with your original assets as needed.</small>
      </footer>
    </div>
  );
}
