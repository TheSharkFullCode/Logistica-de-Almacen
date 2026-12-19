// Tests del detector de frases repetidas (idea clave vs «en corto»).
import { describe, expect, it } from 'vitest';
import { parecido } from './parecido';

describe('parecido', () => {
  it('misma frase con dos palabras cambiadas → muy parecidas', () => {
    expect(parecido('Almacenamos porque nunca se consume justo en el momento en que se fabrica.', 'Almacenamos porque nunca se consume en el mismo instante en que se fabrica.')).toBeGreaterThanOrEqual(0.69);
  });
  it('frases distintas → poco parecidas', () => {
    expect(parecido('Un almacén recibe y guarda mercancía.', '4 tipos: materias primas, en proceso, terminado y distribución.')).toBeLessThan(0.3);
  });
  it('ignora mayúsculas, tildes, emojis y signos', () => expect(parecido('¡Más ROTACIÓN! 🔄', 'mas rotacion')).toBe(1));
});
