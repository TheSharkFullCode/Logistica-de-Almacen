// Conexión con Supabase. La dirección y la clave «publishable» son públicas por diseño: lo que protege los datos
// son las reglas de cada tabla (RLS), que solo dejan a cada alumno leer y cambiar lo suyo.
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient('https://xkyeptrcvmecvspjlamd.supabase.co', 'sb_publishable_71vSjLENlLCzfy0YEdE7hw_uNDrRh0Y', {
  auth: { storageKey: 'almacen:sesion' },
});
