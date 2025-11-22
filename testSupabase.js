// testSupabase.js
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

console.log('🔌 SUPABASE_URL =', supabaseUrl);
console.log('🔑 SUPABASE_ANON_KEY length =', supabaseKey ? supabaseKey.length : 'NO DEFINIDA');

const supabase = createClient(supabaseUrl, supabaseKey);

(async () => {
  try {
    console.log('👉 Probando conexión a tabla faqs...');
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .limit(5);

    console.log('📥 data =', data);
    console.log('⚠️ error =', error);
  } catch (err) {
    console.error('❌ Error inesperado al probar Supabase:', err);
  }
})();
