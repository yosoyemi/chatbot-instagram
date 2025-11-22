// webhook-demo.js - Servidor REAL del bot (puerto 4000)
require('dotenv').config();
const express = require('express');
const { getBotResponse } = require('./botLogic');

const app = express();
app.use(express.json());

// Ruta simple de salud
app.get('/', (req, res) => {
  res.send('Servidor REAL del chatbot funcionando en puerto 4000 🚀');
});

// WEBHOOK REAL
app.post('/webhook', async (req, res) => {
  try {
    console.log('📩 [REAL /webhook] body recibido:', req.body);

    const userText = req.body.text || '';
    const from = req.body.from || 'desconocido';

    // 👇 AQUÍ USAMOS LA LÓGICA REAL DEL BOT
    const answer = await getBotResponse(userText);

    const responsePayload = {
      to: from,
      answer
    };

    console.log('📤 [REAL /webhook] responsePayload:', responsePayload);

    return res.status(200).json(responsePayload);
  } catch (e) {
    console.error('❌ Error inesperado en /webhook REAL:', e);
    return res.sendStatus(500);
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Servidor REAL del bot escuchando en http://localhost:${PORT}`);
});
