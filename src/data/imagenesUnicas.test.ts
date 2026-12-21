// Test anti-repetidos: ninguna imagen puede usarse en dos items o nodos con distinto título
// salvo las excepciones justificadas explícitamente abajo (mismo concepto con redacción abreviada).
import { describe, expect, it } from 'vitest';
import { actividades, ilustraciones, temas } from './indice';

interface ExcepcionImagen {
  /** Motivo por el que el mismo archivo aparece con títulos distintos (siempre el mismo concepto). */
  motivo: string;
  /** Títulos exactos permitidos para este archivo. */
  titulos: string[];
}

const EXCEPCIONES: Record<string, ExcepcionImagen> = {
  '/fotos/t1-2/acc-parte-1-acceso-y.jpg': {
    motivo: 'Mismo esquema de acceso en Y en la tarjeta y en el desglose paso a paso del tema 1.2 (anterior a P1).',
    titulos: ['1 · El acceso en forma de «Y»', 'Accesos en forma de «Y»'],
  },
  '/fotos/iconos/ico-consolidacion.png': {
    motivo: 'Mismo concepto (consolidación) en la tarjeta y en el nodo de la ilustración de expedición.',
    titulos: ['Consolidación', 'Área de consolidación'],
  },
  '/fotos/iconos/ico-embalaje.png': {
    motivo: 'Mismo concepto (embalaje) en la tarjeta y en el nodo de la ilustración de expedición.',
    titulos: ['Embalaje', 'Área de embalaje'],
  },
  '/fotos/iconos/ico-control-salidas.png': {
    motivo: 'Mismo concepto (control de salidas) en la tarjeta y en el nodo de la ilustración de expedición.',
    titulos: ['Control de salidas', 'Área de control de salidas'],
  },
  '/fotos/iconos/ico-layout-u.png': {
    motivo: 'Mismo concepto (layout en forma de U) en la tarjeta y en la ilustración comparativa.',
    titulos: ['Almacén en forma de U', 'Forma de U (típico)'],
  },
  '/fotos/iconos/ico-flujo-directo.png': {
    motivo: 'Mismo concepto (flujo directo) en la tarjeta y en la ilustración comparativa.',
    titulos: ['Almacén de flujo directo', 'Flujo directo'],
  },
  '/fotos/iconos/ico-propiedad.png': {
    motivo: 'Mismo concepto (almacén propio) en la tarjeta y en la ilustración comparativa.',
    titulos: ['Almacenes propios', 'Almacén propio'],
  },
  '/fotos/iconos/ico-operador-logistico.png': {
    motivo: 'Mismo concepto (almacén compartido / operador logístico) en la tarjeta y en la ilustración comparativa.',
    titulos: ['Almacenes compartidos (operador)', 'Compartido (operador)'],
  },
  '/fotos/iconos/ico-plano-planta.png': {
    motivo: 'Mismo concepto (plano / superficie en m²) en el centro de diseño y el paso 1 de cálculo de capacidad.',
    titulos: ['1. m² útiles', 'Calcular la superficie total del almacén en metros cuadrados', 'Diseño'],
  },
  '/fotos/iconos/ico-altura-almacenaje.png': {
    motivo: 'Mismo concepto (altura máxima de almacenaje) en el paso 2 y su nodo de la ilustración.',
    titulos: ['2. Altura máx.', 'Determinar la altura máxima de almacenaje'],
  },
  '/fotos/iconos/ico-sistemas-almacenaje.png': {
    motivo: 'Mismo concepto (almacenaje / volumen de estanterías) en zonas, necesidad de espacio y paso 3 de capacidad.',
    titulos: ['3. Volumen máx.', 'Almacenaje', 'Espacio', 'Multiplica ambos números para calcular tu espacio máximo de almacenaje'],
  },
  '/fotos/iconos/ico-mantenimiento-inventario.png': {
    motivo: 'Mismo concepto (ratio de espacio utilizado) en el paso 4 y su nodo de la ilustración.',
    titulos: ['4. Ratio uso', 'Calcula el espacio de almacenaje utilizado'],
  },
  '/fotos/iconos/ico-alta-rotacion.png': {
    motivo: 'Mismo concepto (alta rotación) en la tarjeta de zonificación y en la rueda de necesidades.',
    titulos: ['Alta rotación', 'Rotación'],
  },
  '/fotos/iconos/ico-canal-broker.png': {
    motivo: 'Mismo concepto (canal largo / bróker) en las ilustraciones de canales de los apartados 2 y 3.',
    titulos: ['Bróker', 'Largo (≥2)'],
  },
  '/fotos/iconos/ico-materia-prima.png': {
    motivo: 'Mismo concepto (materias primas / aprovisionamiento) en tema 1.1 y etapa 1 del canal de aproximación.',
    titulos: ['Aprovisionamiento', 'Materia prima'],
  },
  '/fotos/iconos/ico-se-fabrica.png': {
    motivo: 'Mismo concepto (fábrica) en tema 1.1 y en el canal de aproximación.',
    titulos: ['Fábrica', 'Se fabrica'],
  },
  '/fotos/iconos/ico-se-consume.png': {
    motivo: 'Mismo concepto (tiendas / consumo) en ilustraciones previas del tema 1.1.',
    titulos: ['Se consume', 'Tiendas'],
  },
  '/fotos/iconos/ico-espera-almacen.png': {
    motivo: 'Mismo concepto (espera en almacén / por qué almacenamos) en ilustraciones previas del tema 1.1.',
    titulos: ['Espera en el almacén', 'Por qué'],
  },
  '/fotos/ilu/almacen-recibir.png': {
    motivo: 'Mismo concepto (recibir / descarga en muelle de entrada).',
    titulos: ['Descarga', 'Recibir'],
  },
  '/fotos/ilu/almacen-expedir.png': {
    motivo: 'Mismo concepto (expedir / carga en muelle de salida).',
    titulos: ['Carga', 'Expedir'],
  },
  '/fotos/ilu/mapa-zonas.png': {
    motivo: 'Mismo concepto (zonas comunes del almacén) en el mapa del tema 1.1 y del tema 1.2.',
    titulos: ['1. Zonas comunes', '6 zonas'],
  },
};

describe('imágenes únicas por concepto (temas 1.2 y 1.3, ilustraciones y actividades)', () => {
  it('ninguna imagen se repite en dos items o nodos con distinto título fuera de EXCEPCIONES', () => {
    const usos = new Map<string, Set<string>>();
    const registrar = (img: string | undefined, titulo: string) => {
      if (!img) return;
      const set = usos.get(img) ?? new Set<string>();
      set.add(titulo);
      usos.set(img, set);
    };

    ['t1-2', 't1-3'].forEach((temaId) => {
      const tema = temas.find((t) => t.id === temaId);
      expect(tema).toBeDefined();
      tema?.apartados.forEach((ap) =>
        ap.bloques.forEach((b) =>
          b.items?.forEach((it) => {
            registrar(it.icono, it.titulo);
            registrar(it.foto?.src, it.titulo);
          }),
        ),
      );
    });

    ilustraciones.forEach((il) => {
      if (il.centro?.imagen) registrar(il.centro.imagen, il.centro.texto);
      il.nodos.forEach((n) => registrar(n.imagen, n.texto));
    });

    // Actividades (por si en el futuro añaden imágenes en preguntas o items)
    expect(actividades.length).toBeGreaterThan(0);

    const errores: string[] = [];
    for (const [img, titulosSet] of usos.entries()) {
      const titulos = [...titulosSet].sort();
      if (titulos.length <= 1) continue;
      const exc = EXCEPCIONES[img];
      if (!exc) {
        errores.push(`${img} usada en títulos distintos sin excepción: ${titulos.join(' | ')}`);
        continue;
      }
      const noPermitidos = titulos.filter((t) => !exc.titulos.includes(t));
      if (noPermitidos.length > 0) {
        errores.push(`${img} usada en títulos fuera de su excepción: ${noPermitidos.join(' | ')}`);
      }
    }

    expect(errores).toEqual([]);
  });
});
