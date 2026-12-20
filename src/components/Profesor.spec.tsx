import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import Profesor from './Profesor';

describe('Profesor', () => {
  it('pinta el avatar con su pose, alt decorativo vacío y el bocadillo', () => {
    const html = renderToStaticMarkup(
      <Profesor pose="saluda" tamano="grande">
        <p>¡Bienvenido al aula!</p>
      </Profesor>
    );
    expect(html).toContain('/fotos/profesor/prof-saluda.png');
    expect(html).toContain('alt=""');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('¡Bienvenido al aula!');
  });

  it('admite el tamaño pequeño para puentes y avisos', () => {
    const html = renderToStaticMarkup(
      <Profesor pose="explica" tamano="pequeno">
        <span>Seguimos con el siguiente bloque.</span>
      </Profesor>
    );
    expect(html).toContain('/fotos/profesor/prof-explica.png');
    expect(html).toContain('Seguimos con el siguiente bloque.');
  });
});
