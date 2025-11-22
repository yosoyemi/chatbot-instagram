// botLogic.js
const { supabase } = require('./supabaseClient');

/**
 * Lógica principal del bot.
 */
async function getBotResponse(userText) {
  const text = (userText || '').toLowerCase().trim();

  // 1) Reglas rápidas
  if (['hola', 'buenas', 'hello', 'hey'].some((g) => text.startsWith(g))) {
    return '¡Hola! 👋 Soy el asistente. ¿Buscas horarios, precios o formas de pago?';
  }

  if (text.includes('gracias')) {
    return '¡De nada! 😊 Si necesitas algo más, aquí estoy.';
  }

  // 2) Buscar en Supabase (tabla faqs)
  const { data, error } = await supabase
    .from('faqs')
    .select('answer')
    .ilike('question_pattern', `%${text}%`)
    .limit(1);

  if (error) {
    console.error('❌ Error Supabase en getBotResponse:', error);
    return 'Error interno, inténtalo más tarde.';
  }

  if (!data || data.length === 0) {
    return 'No tengo esa información en mi base de datos aún. ¿Quieres hablar con un asesor humano o que te pase el link de ayuda?';
  }

  return data[0].answer;
}

module.exports = { getBotResponse };
