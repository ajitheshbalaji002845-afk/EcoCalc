import React, { useState } from 'react';

// Very simple emission factors (sample values). Replace with authoritative factors as needed.
const FACTORS = {
  electricity: 0.000709, // tCO2e per Wh -> 0.709 kgCO2e/kWh -> 0.000709 tCO2e/Wh
  petrol: 2.31, // kg CO2 per liter (approx). We'll convert to tonnes.
  diesel: 2.68,
  gas: 2.20, // kg CO2 per kg for cooking gas (approx)
  waste: 0.21 // kg CO2e per kg of waste (example)
};

function toTonnes(kg) {
  return kg / 1000;
}

export default function Calculator() {
  const [electricityKWh, setElectricityKWh] = useState(100);
  const [petrolL, setPetrolL] = useState(0);
  const [dieselL, setDieselL] = useState(0);
  const [gasKg, setGasKg] = useState(0);
  const [wasteKg, setWasteKg] = useState(10);
  const [result, setResult] = useState(null);

  function calculate() {
    // electricity: kWh -> Wh
    const elecTonnes = electricityKWh * 0.709 / 1000; // 0.709 kgCO2e per kWh
    const petrolTonnes = toTonnes(petrolL * FACTORS.petrol);
    const dieselTonnes = toTonnes(dieselL * FACTORS.diesel);
    const gasTonnes = toTonnes(gasKg * FACTORS.gas);
    const wasteTonnes = toTonnes(wasteKg * FACTORS.waste);

    const total = elecTonnes + petrolTonnes + dieselTonnes + gasTonnes + wasteTonnes;

    setResult({
      breakdown: {
        electricity: elecTonnes,
        petrol: petrolTonnes,
        diesel: dieselTonnes,
        gas: gasTonnes,
        waste: wasteTonnes
      },
      total
    });
  }

  function exportJSON() {
    const data = {
      inputs: { electricityKWh, petrolL, dieselL, gasKg, wasteKg },
      result
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'eco-footprint-result.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="calculator card">
      <div className="row">
        <label>Electricity (kWh / month)</label>
        <input type="number" value={electricityKWh} onChange={e => setElectricityKWh(Number(e.target.value))} />
      </div>

      <div className="row">
        <label>Petrol (litres / month)</label>
        <input type="number" value={petrolL} onChange={e => setPetrolL(Number(e.target.value))} />
      </div>

      <div className="row">
        <label>Diesel (litres / month)</label>
        <input type="number" value={dieselL} onChange={e => setDieselL(Number(e.target.value))} />
      </div>

      <div className="row">
        <label>Cooking gas (kg / month)</label>
        <input type="number" value={gasKg} onChange={e => setGasKg(Number(e.target.value))} />
      </div>

      <div className="row">
        <label>Waste (kg / month)</label>
        <input type="number" value={wasteKg} onChange={e => setWasteKg(Number(e.target.value))} />
      </div>

      <div className="actions">
        <button onClick={calculate}>Calculate</button>
        <button onClick={exportJSON} disabled={!result}>Export JSON</button>
      </div>

      {result && (
        <div className="result">
          <h3>Total annual emissions</h3>
          <p className="big">{(result.total*12).toFixed(3)} tCO2e / year</p>
          <h4>Breakdown (monthly, tCO2e)</h4>
          <ul>
            {Object.entries(result.breakdown).map(([k,v]) => (
              <li key={k}><strong>{k}:</strong> {Number(v.toFixed(4))} t</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
