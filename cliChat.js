require('dotenv').config();
const readline = require('readline');
const { getBotResponse } = require('./botLogic');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function loop() {
  rl.question('👤 Tú: ', async (q) => {
    if (!q || q.toLowerCase() === 'salir') {
      console.log('👋 Saliendo del chat.');
      rl.close();
      return;
    }

    const answer = await getBotResponse(q);
    console.log('🤖 Bot:', answer);
    loop();
  });
}

console.log('💬 Chatbot CLI conectado a Supabase. Escribe tu pregunta o "salir".');
loop();
