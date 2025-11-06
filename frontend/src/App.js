import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [places, setPlaces] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Fetch existing places
  const fetchPlaces = async () => {
    try {
      const res = await axios.get('http://localhost:5000/places');
      setPlaces(res.data);
    } catch (err) {
      console.error('Error fetching places:', err);
    }
  };

  // Add new place
  const addPlace = async () => {
    if (!name || !description) return alert('Please fill all fields');
    try {
      await axios.post('http://localhost:5000/places', { name, description });
      fetchPlaces(); // refresh list
      setName('');
      setDescription('');
    } catch (err) {
      console.error('Error adding place:', err);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  return (
    <div style={{ padding: '30px' }}>
      <h2>📍 YatraBuddy - Add a Travel Place</h2>

      <input
        placeholder="Place Name"
        value={name}
        onChange={e => setName(e.target.value)}
      /><br />
      
      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      /><br />
      
      <button onClick={addPlace}>Add Place</button>

      <h3>🗺️ Saved Places:</h3>
      <ul>
        {places.map((place, index) => (
          <li key={index}>
            <strong>{place.name}</strong> - {place.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;