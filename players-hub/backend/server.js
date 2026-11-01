const express = require('express');
const cors = require('cors');
require('dotenv').config();

const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Montage des routes API
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.send("PLAYER'S HUB Backend est opérationnel ! ⚡");
});

app.listen(PORT, () => {
  console.log(`Serveur Backend démarré sur http://localhost:${PORT}`);
});