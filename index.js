// index.js - servidor REAL en puerto 3000
require('dotenv').config();
const express = require('express');
const { supabase } = require('./supabaseClient');
const { getBotResponse } = require('./botLogic');

const app = express();

// Para leer JSON en req.body
app.use(express.json());

// Ruta básica
app.get('/', (req, res) => {
  res.send('Backend del chatbot REAL está vivo 🚀');
});

// Ruta de debug para ver faqs
app.get('/debug/faqs', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .limit(10);

    return res.json({ data, error });
  } catch (e) {
    console.error('[/debug/faqs] Error inesperado:', e);
    return res.status(500).json({ error: e.message });
  }
});

// Endpoint de prueba tipo chatbot via query ?q=
app.get('/chat', async (req, res) => {
  const question = req.query.q?.toString() || '';
  console.log('🗣️ [GET /chat] Pregunta:', question);

  if (!question) {
    return res.status(400).json({ error: 'Falta parámetro q' });
  }

  const answer = await getBotResponse(question);
  return res.json({ answer });
});

// ✅ WEBHOOK REAL (igual que el DEMO pero usando getBotResponse)
app.post('/webhook', async (req, res) => {
  try {
    console.log('📩 [REAL /webhook] body:', req.body);

    const userText = req.body.text || '';
    const from = req.body.from || 'desconocido';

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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor REAL escuchando en http://localhost:${PORT}`);
});
