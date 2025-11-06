import React, { useState } from 'react';
import axios from 'axios';

function PlaceForm() {
  const [name, setName] = useState('');
  const [description, setDesc] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/places', { name, description });
    setName('');
    setDesc('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Place Name" />
      <input value={description} onChange={e => setDesc(e.target.value)} placeholder="Description" />
      <button type="submit">Add Place</button>
    </form>
  );
}

export default PlaceForm;