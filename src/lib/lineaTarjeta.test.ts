// Tests de cómo se clasifica cada línea «En corto» de una tarjeta.
import { describe, expect, it } from 'vitest';
import { clasificarLinea } from './lineaTarjeta';

describe('clasificarLinea', () => {
  it('«Ejemplo:» va al recuadro de ejemplo, sin la palabra y empezando en mayúscula', () => {
    expect(clasificarLinea('Ejemplo: los turrones se venden en diciembre.')).toEqual({ tipo: 'ejemplo', texto: 'Los turrones se venden en diciembre.' });
  });
  it('palabra clave con «=» o «:» se separa como etiqueta', () => {
    expect(clasificarLinea('Consolidar = juntar envíos.')).toEqual({ tipo: 'normal', etiqueta: 'Consolidar =', texto: 'juntar envíos.' });
    expect(clasificarLinea('Resultado: menos viajes.')).toEqual({ tipo: 'normal', etiqueta: 'Resultado:', texto: 'menos viajes.' });
  });
  it('una frase larga antes de «:» no es etiqueta', () => {
    expect(clasificarLinea('Un buen almacén permite: comprar barato.')).toEqual({ tipo: 'normal', texto: 'Un buen almacén permite: comprar barato.' });
  });
  it('línea sin etiqueta queda igual', () => {
    expect(clasificarLinea('Se fabrica a un ritmo y se vende a otro.')).toEqual({ tipo: 'normal', texto: 'Se fabrica a un ritmo y se vende a otro.' });
  });
});
