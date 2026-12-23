# ☁️ Cuentas y nube

La web funciona sin cuenta (todo en el navegador). Con cuenta, el progreso y los apuntes se guardan en Supabase.

## 🗄️ Base de datos

Proyecto `finanzas-oscar-apps`, compartido con otras apps. Migración: `almacen_alumnos_y_progreso`.

| Tabla | Qué guarda | Quién la ve |
|---|---|---|
| `almacen_alumnos` | Nombre de cada alumno | Cada uno, lo suyo |
| `almacen_progreso` | Progreso y apuntes (JSON) | Cada uno, lo suyo |
| `private.almacen_invitaciones` | Códigos de invitación, cifrados (SHA-256) | Nadie desde la web |

La única forma de ser alumno es la función `almacen_unirse(codigo, nombre)`.

## 🔑 Invitaciones (SQL Editor de Supabase)

```sql
-- Crear otro código (en mayúsculas)
insert into private.almacen_invitaciones (codigo_hash)
values (encode(extensions.digest('NUEVO-CODIGO', 'sha256'), 'hex'));

-- Cerrar las inscripciones: quien ya está dentro sigue dentro
update private.almacen_invitaciones set activa = false;
```

El código del curso es público: se enseña en `/cuenta` con «Ver código» y «Activar» (`src/data/cuenta.ts`). Si se cambia en la base de datos, cámbialo también ahí. Para que no entre nadie nuevo: apagar «Allow new users to sign up» en Supabase.

«Confirm email» va apagado: el correo gratuito de Supabase solo escribe a los miembros de la organización.

## 🧩 Código

- `src/lib/supabase.ts` · conexión (la clave es pública; protegen las reglas RLS).
- `src/store/nubeLogica.ts` · con qué datos se queda cada alumno al entrar y al salir (con tests).
- `src/store/nubeStore.ts` · sesión y subida automática 1,5 s después de cada cambio.
- `src/features/cuenta/` · la página `/cuenta`: tarjetas «con cuenta» y «sin cuenta», registro en un solo paso y código.

## 📏 Reglas

- Lo estudiado sin cuenta se suma al entrar. De otra persona, no se mezcla nada.
- Se guarda siempre la mejor nota y todo lo visto en cualquier aparato.
- Al salir, el navegador queda vacío. Si no hay conexión, no deja salir para no perder cambios.
- El modo (alumno o desbloqueado) y el tema claro u oscuro son de cada aparato.
