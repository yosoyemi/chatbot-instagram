// testWebhookAuto.js - probando el BOT real en puerto 4000
const BASE_URL = 'http://localhost:4000';

const tests = [
  {
    name: 'Horarios',
    body: { from: 'user1', text: 'horarios' },
    expectedIncludes: 'Atendemos de lunes a viernes'
  },
  {
    name: 'Precio',
    body: { from: 'user2', text: 'precio' },
    expectedIncludes: 'Nuestros precios empiezan'
  },
  {
    name: 'Formas de pago',
    body: { from: 'user3', text: 'formas de pago' },
    expectedIncludes: 'Aceptamos tarjeta'
  },
  {
    name: 'Pregunta desconocida',
    body: { from: 'user4', text: 'que opinas del universo' },
    expectedIncludes: 'No tengo esa información'
  }
];

async function runTests() {
  console.log('🚀 Ejecutando tests contra', BASE_URL + '/webhook');
  for (const t of tests) {
    try {
      const res = await fetch(`${BASE_URL}/webhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(t.body)
      });

      const text = await res.text();
      let answer = '';

      try {
        const json = JSON.parse(text);
        answer = json.answer || '';
      } catch (e) {
        console.error(`⚠️ Respuesta no es JSON en test "${t.name}":`, text);
        continue;
      }

      const ok = answer.includes(t.expectedIncludes);

      console.log(`\n🔎 Test: ${t.name}`);
      console.log('  ➤ Enviado:', t.body);
      console.log('  ➤ Respuesta:', answer);
      console.log('  ➤ Resultado:', ok ? '✅ OK' : '❌ FAIL');
    } catch (err) {
      console.error(`\n❌ Error en test "${t.name}":`, err.message);
    }
  }
}

runTests();
