const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/yatrabuddy', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error(err));

// Define schema
const PlaceSchema = new mongoose.Schema({
  name: String,
  description: String
});

// Define model
const Place = mongoose.model('Place', PlaceSchema);

// POST route to add a place
app.post('/places', async (req, res) => {
  const place = new Place(req.body);
  await place.save();
  res.send({ message: 'Place saved' });
});

// GET route to fetch all places
app.get('/places', async (req, res) => {
  const places = await Place.find();
  res.send(places);
});

// Start server
app.listen(5000, () => {
  console.log('🚀 Server running at http://localhost:5000');
});