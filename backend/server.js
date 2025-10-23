// Ficheiro: backend/server.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3001; // Porta para o nosso servidor

app.get('/api', (req, res) => {
  res.json({ message: 'Olá da API EkoClip Academy!' });
});

app.listen(port, () => {
  console.log(`Servidor backend a correr em http://localhost:${port}`);
});