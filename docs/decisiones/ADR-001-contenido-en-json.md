# ADR-001: Todo el contenido del curso en JSON, validado por tests
Estado: Aceptada
Fecha: 2026-12-17

## Contexto
El curso es largo (3 módulos, 6 semanas) y el contenido llega por partes (capturas y PDFs). Hay que guardarlo entero, sin depender de la memoria de nadie, y que la web solo tenga que leerlo.

## Opciones
1. **JSON por lección + tipos TS + test que valida los datos.** ✅ Separado del código, fácil de ampliar. ❌ TypeScript no comprueba el JSON por sí solo (lo cubre el test).
2. **Archivos .ts con los datos.** ✅ Tipado directo. ❌ Mezcla datos y código; archivos enormes.
3. **Base de datos desde el principio.** ✅ Editable sin desplegar. ❌ Contenido fijo que no lo necesita; más complejidad.

## Decisión
Opción 1, pedida por Oscar: el contenido en JSON y la web lo «invoca».

## Consecuencias
- Cada bloque guarda `textoOficial` (texto del curso, completo) y `enCorto` (explicación sencilla), además de ejemplo, ilustración y estado.
- `src/data/indice.test.ts` falla si un dato está mal (ids repetidos, respuesta correcta que no existe, notas que no cuadran, bloques sin contenido).
- El progreso del alumno NO va en estos JSON: irá en el store con su propia persistencia (fase 3).
