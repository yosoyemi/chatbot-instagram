// server.js - Servidor REAL del bot (puerto 4000)
require('dotenv').config();
const express = require('express');
const { getBotResponse } = require('./botLogic');

const app = express();
app.use(express.json());

// Ruta simple de salud
app.get('/', (req, res) => {
  res.send('Servidor REAL del chatbot (server.js) en puerto 4000 🚀');
});

// WEBHOOK REAL
app.post('/webhook', async (req, res) => {
  try {
    console.log('📩 [server.js /webhook] body recibido:', req.body);

    const userText = req.body.text || '';
    const from = req.body.from || 'desconocido';

    const answer = await getBotResponse(userText);

    const responsePayload = {
      to: from,
      answer
    };

    console.log('📤 [server.js /webhook] responsePayload:', responsePayload);

    return res.status(200).json(responsePayload);
  } catch (e) {
    console.error('❌ Error inesperado en /webhook (server.js):', e);
    return res.sendStatus(500);
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Servidor REAL del bot (server.js) escuchando en http://localhost:${PORT}`);
});
