// server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/formationdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Modèle Mongoose
const formationSchema = new mongoose.Schema({
  titre: String,
  description: String,
  duree: Number,
  dateDebut: Date,
  dateFin: Date
});

const Formation = mongoose.model('Formation', formationSchema);

// Route pour enregistrer une formation
app.post('/formations', async (req, res) => {
  const { titre, description, duree, dateDebut, dateFin } = req.body;
  const newFormation = new Formation({
    titre,
    description,
    duree,
    dateDebut: new Date(dateDebut),
    dateFin: new Date(dateFin)
  });

  try {
    await newFormation.save();
    res.status(201).send('Formation enregistrée avec succès');
  } catch (error) {
    res.status(500).send('Erreur lors de l\'enregistrement de la formation');
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});