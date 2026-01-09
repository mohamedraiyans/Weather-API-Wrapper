'use client';

import { useState } from 'react';

export default function Page() {
  const [city, setCity] = useState('');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`http://localhost:3000/weather?city=${city}`);
      if (!res.ok) throw new Error();
      setData(await res.json());
    } catch {
      setError('Unable to fetch weather');
    } finally {
      setLoading(false);
    }
  };

const buttonStyle: React.CSSProperties = {
  padding: '6px 12px',
  fontSize: '14px',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: '#2563eb',
  color: '#ffffff',
  cursor: 'pointer',
  marginLeft: '8px',
};

  return (
    <div style={{ padding: 40 }}>
      <h2>Weather</h2>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />
      <button onClick={fetchWeather} style={buttonStyle}>Get Weather</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {data && (
        <div>
          <p>{data.city}</p>
          <p>{data.temperature} °C</p>
          <p>{data.description}</p>
        </div>
      )}
    </div>
  );
}
