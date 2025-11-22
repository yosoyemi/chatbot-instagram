// supabaseClient.js
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

console.log('🔌 SUPABASE_URL =', supabaseUrl);
console.log('🔑 SUPABASE_ANON_KEY length =', supabaseKey ? supabaseKey.length : 'NO DEFINIDA');

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Faltan SUPABASE_URL o SUPABASE_ANON_KEY en el archivo .env');
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = { supabase };
