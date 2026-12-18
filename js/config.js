/* =========================================================
   config.js
   Conexión con la base de datos en línea (Supabase, plan gratuito).
   - Si dejas estos dos valores vacíos, el sitio funciona en "modo local":
     la base de datos se simula en el navegador (localStorage).
   - Para usar la base de datos real, sigue supabase/LEEME.md
     y pega aquí la URL del proyecto y la clave pública "anon".
   ========================================================= */
window.MUCHIC_CONFIG = {
  SUPABASE_URL: '',        // ej. 'https://abcdefgh.supabase.co'
  SUPABASE_ANON_KEY: ''    // clave pública (anon / publishable); NUNCA pegues la service_role
};
