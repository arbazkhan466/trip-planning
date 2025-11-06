import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PlaceList() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/places')
      .then(res => setPlaces(res.data));
  }, []);

  return (
    <ul>
      {places.map((place, index) => (
        <li key={index}>
          <strong>{place.name}</strong>: {place.description}
        </li>
      ))}
    </ul>
  );
}

export default PlaceList;