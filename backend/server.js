const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const musicasRoutes = require('./routes/music');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/musicas', musicasRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
