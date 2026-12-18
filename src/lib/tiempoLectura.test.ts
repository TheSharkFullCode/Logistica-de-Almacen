// Tests del tiempo de estudio estimado.
import { describe, expect, it } from 'vitest';
import { contarPalabras, minutosApartado, minutosTema, PALABRAS_POR_MINUTO } from './tiempoLectura';
import { apartadoPrueba, bloquePrueba, temaPrueba } from './datosPrueba';

const palabras = (n: number) => Array.from({ length: n }, () => 'palabra').join(' ');

describe('tiempo de lectura', () => {
  it('cuenta palabras ignorando espacios de más', () => expect(contarPalabras('  hola   qué tal ')).toBe(3));
  it('un apartado casi vacío cuenta como 1 minuto', () => expect(minutosApartado(apartadoPrueba('a', ['b']))).toBe(1));
  it('redondea hacia arriba', () => {
    const apartado = { ...apartadoPrueba('a', []), bloques: [bloquePrueba('b', [palabras(PALABRAS_POR_MINUTO + 1)])] };
    expect(minutosApartado(apartado)).toBe(2);
  });
  it('cuenta también la transcripción de un audio', () => {
    const bloque = { ...bloquePrueba('b'), transcripcion: palabras(PALABRAS_POR_MINUTO * 2) };
    expect(minutosApartado({ ...apartadoPrueba('a', []), bloques: [bloque] })).toBe(2);
  });
  it('el tema suma sus apartados', () => expect(minutosTema(temaPrueba)).toBe(2));
});
