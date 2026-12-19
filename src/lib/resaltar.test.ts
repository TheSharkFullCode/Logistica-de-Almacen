// Tests del subrayador: parte una definición en trozos normales y palabras clave resaltadas.
import { describe, expect, it } from 'vitest';
import { partirPorClaves } from './resaltar';

describe('partirPorClaves', () => {
  it('marca cada palabra clave y deja el resto igual', () => {
    expect(partirPorClaves('para la recepción y custodia de mercancías', ['recepción', 'custodia'])).toEqual([
      { texto: 'para la ' },
      { texto: 'recepción', clave: true },
      { texto: ' y ' },
      { texto: 'custodia', clave: true },
      { texto: ' de mercancías' },
    ]);
  });
  it('sin claves, un solo trozo', () => expect(partirPorClaves('texto', [])).toEqual([{ texto: 'texto' }]));
  it('la clave más larga gana si se solapan', () => {
    expect(partirPorClaves('nivel de demanda', ['demanda', 'nivel de demanda'])).toEqual([{ texto: 'nivel de demanda', clave: true }]);
  });
});
