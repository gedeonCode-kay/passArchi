const express = require('express');
const bodyParser = require('body-parser');
const passportRoutes = require('./routes/passport');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use('/api', passportRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
