// Validación de los datos del curso: devuelve la lista de errores encontrados (vacía = datos correctos).
import { DISPOSICIONES, ESTADOS_CONTENIDO, TIPOS_BLOQUE } from '../types/curso';
import type { Bloque, Foto, Pregunta, Tema, TipoBloque } from '../types/curso';
import type { Actividad, Evaluacion, FichaCurso, MaterialExtra, Termino } from '../types/plataforma';
import { corregir, NOTA_MAXIMA } from './corregir';
import { COLORES_ILUSTRACION, DIBUJOS, TIPOS_ILUSTRACION, type Ilustracion } from '../types/ilustracion';

const TIPOS_CON_ITEMS: readonly TipoBloque[] = ['tarjetas', 'pestanas', 'pasos'];
const SUMA_PESOS = 100;
const OPCIONES_MINIMAS = 2;
const OPCIONES_VERDADERO_FALSO = 2;

function validarFotos(donde: string, fotos: Foto[]): string[] {
  return fotos.flatMap((foto) => [
    ...(foto.src.startsWith('/fotos/') ? [] : [`${donde}: la foto ${foto.src} debe estar en public/fotos`]),
    ...(foto.alt.trim() ? [] : [`${donde}: la foto ${foto.src} no tiene texto alternativo`]),
  ]);
}

export function validarBloque(bloque: Bloque): string[] {
  const donde = `bloque ${bloque.id}`;
  // Los JSON se tipan con "as": si falta un array, se avisa en vez de romper.
  if (!Array.isArray(bloque.textoOficial) || !Array.isArray(bloque.enCorto)) {
    return [`${donde}: le falta textoOficial o enCorto`];
  }
  const errores: string[] = [];
  if (!TIPOS_BLOQUE.includes(bloque.tipo)) errores.push(`${donde}: tipo desconocido «${bloque.tipo}»`);
  if (!ESTADOS_CONTENIDO.includes(bloque.estado)) errores.push(`${donde}: estado desconocido «${bloque.estado}»`);
  if (!bloque.titulo) errores.push(`${donde}: sin título`);
  const tieneTexto = bloque.textoOficial.length > 0 || bloque.enCorto.length > 0;
  if (bloque.estado !== 'pendiente' && !tieneTexto) errores.push(`${donde}: sin contenido`);
  if (bloque.estado !== 'completo' && !bloque.nota) errores.push(`${donde}: no está completo y no explica qué falta`);
  if (TIPOS_CON_ITEMS.includes(bloque.tipo) && !bloque.items?.length) errores.push(`${donde}: le faltan items`);
  if (bloque.disposicion && !DISPOSICIONES.includes(bloque.disposicion)) {
    errores.push(`${donde}: disposición desconocida «${bloque.disposicion}»`);
  } else if (bloque.disposicion && bloque.tipo !== 'tarjetas' && bloque.tipo !== 'pasos') {
    errores.push(`${donde}: la disposición solo vale para tarjetas o pasos`);
  }
  if (bloque.tipo === 'tabla') {
    if (!bloque.tabla) errores.push(`${donde}: le falta la tabla`);
    const columnas = bloque.tabla?.columnas.length ?? 0;
    bloque.tabla?.filas.forEach((fila, i) => {
      if (fila.length !== columnas) errores.push(`${donde}: la fila ${i + 1} no tiene ${columnas} celdas`);
    });
  }
  if (bloque.tipo === 'audio' && bloque.estado === 'completo' && !bloque.transcripcion) {
    errores.push(`${donde}: audio sin transcripción`);
  }
  errores.push(...validarFotos(donde, [...(bloque.fotos ?? []), ...(bloque.items ?? []).flatMap((i) => (i.foto ? [i.foto] : []))]));
  bloque.items?.forEach((item) => {
    const vacio = (item.textoOficial?.length ?? 0) + (item.enCorto?.length ?? 0) === 0;
    if (!item.titulo || vacio) {
      errores.push(`${donde}: el item ${item.id} está vacío`);
    }
  });
  return errores;
}

export function validarPregunta(pregunta: Pregunta): string[] {
  const errores: string[] = [];
  const donde = `pregunta ${pregunta.id}`;
  const ids = pregunta.opciones.map((o) => o.id);
  if (ids.length < OPCIONES_MINIMAS) errores.push(`${donde}: menos de ${OPCIONES_MINIMAS} opciones`);
  if (new Set(ids).size !== ids.length) errores.push(`${donde}: opciones repetidas`);
  if (!ids.includes(pregunta.correcta)) errores.push(`${donde}: la respuesta correcta no está entre las opciones`);
  if (pregunta.tipo === 'verdaderoFalso' && ids.length !== OPCIONES_VERDADERO_FALSO) {
    errores.push(`${donde}: verdadero/falso debe tener 2 opciones`);
  }
  if (!pregunta.explicacion) errores.push(`${donde}: sin explicación`);
  return errores;
}

/** Comprueba que ningún id se repite. */
export function validarIdsUnicos(ids: string[]): string[] {
  const vistos = new Set<string>();
  const repetidos = new Set<string>();
  ids.forEach((id) => (vistos.has(id) ? repetidos.add(id) : vistos.add(id)));
  return [...repetidos].map((id) => `id repetido: ${id}`);
}

export function validarEvaluacion(evaluacion: Evaluacion): string[] {
  const errores = [
    ...validarIdsUnicos(evaluacion.preguntas.map((p) => p.id)),
    ...evaluacion.preguntas.flatMap(validarPregunta),
  ];
  evaluacion.intentos.forEach((intento) => {
    if (intento.sobre !== NOTA_MAXIMA) errores.push(`${evaluacion.id}: el intento del ${intento.fecha} no es sobre ${NOTA_MAXIMA}`);
    // Solo las preguntas de aquel intento: el examen puede haber ganado preguntas después.
    const suyas = evaluacion.preguntas.filter((p) => p.id in intento.respuestasDadas);
    const { nota } = corregir(suyas, intento.respuestasDadas);
    if (nota !== intento.nota) {
      errores.push(`${evaluacion.id}: el intento del ${intento.fecha} dice ${intento.nota} y corregido da ${nota}`);
    }
  });
  return errores;
}

export function validarFicha(ficha: FichaCurso, temas: Tema[]): string[] {
  const errores: string[] = [];
  const suma = ficha.evaluacion.reduce((total, peso) => total + peso.porcentaje, 0);
  if (suma !== SUMA_PESOS) errores.push(`los pesos de la evaluación suman ${suma}, no ${SUMA_PESOS}`);
  const temasFicha = ficha.modulos.flatMap((m) => m.temas.map((t) => t.id));
  const resumenes = ficha.modulos.flatMap((m) => m.temas);
  temas.forEach((tema) => {
    if (!temasFicha.includes(tema.id)) errores.push(`el tema ${tema.id} no está en ningún módulo de curso.json`);
    const resumen = resumenes.find((r) => r.id === tema.id);
    if (resumen && resumen.estado !== tema.estado) {
      errores.push(`el tema ${tema.id} está «${tema.estado}» pero curso.json dice «${resumen.estado}»`);
    }
  });
  return errores;
}

/** Cada término debe apuntar a un tema o evaluación que exista. */
export function validarGlosario(glosario: Termino[], idsValidos: string[]): string[] {
  return [
    ...validarIdsUnicos(glosario.map((t) => t.id)),
    ...glosario.filter((t) => !t.definicion).map((t) => `término ${t.id}: sin definición`),
    ...glosario.filter((t) => !idsValidos.includes(t.apareceEn)).map((t) => `término ${t.id}: «${t.apareceEn}» no existe`),
  ];
}

export function validarMaterial(material: MaterialExtra): string[] {
  return [...validarIdsUnicos(material.bloques.map((b) => b.id)), ...material.bloques.flatMap(validarBloque)];
}

/** Cada ilustración está bien formada y cada bloque que la pide la encuentra. */
export function validarIlustraciones(ilustraciones: Ilustracion[], idsPedidos: string[]): string[] {
  const ids = ilustraciones.map((i) => i.id);
  return [
    ...validarIdsUnicos(ids),
    ...idsPedidos.filter((id) => !ids.includes(id)).map((id) => `ilustración «${id}» pedida por un bloque pero no existe`),
    ...ilustraciones.flatMap((i) => [
      ...(TIPOS_ILUSTRACION.includes(i.tipo) ? [] : [`ilustración ${i.id}: tipo desconocido`]),
      ...(i.nodos.length === 0 ? [`ilustración ${i.id}: sin nodos`] : []),
      ...(i.tipo === 'dibujo' && !(i.dibujo && DIBUJOS.includes(i.dibujo)) ? [`ilustración ${i.id}: dibujo desconocido`] : []),
      ...i.nodos.filter((n) => !COLORES_ILUSTRACION.includes(n.color)).map((n) => `ilustración ${i.id}: color «${n.color}» desconocido`),
      ...[i.centro?.imagen, ...i.nodos.map((n) => n.imagen)]
        .filter((src): src is string => src !== undefined && !src.startsWith('/fotos/'))
        .map((src) => `ilustración ${i.id}: la imagen ${src} debe estar en public/fotos`),
    ]),
  ];
}

/** Cada actividad tiene id/código únicos, apunta a un tema/apartado válido, trae respuesta y preguntas válidas, y las chuletas solo citan actividades existentes. */
export function validarActividades(actividades: Actividad[], temas: Tema[]): string[] {
  const errores: string[] = [
    ...validarIdsUnicos(actividades.map((a) => a.id)),
    ...validarIdsUnicos(actividades.map((a) => a.codigo)),
  ];
  const codigos = new Set(actividades.map((a) => a.codigo));
  actividades.forEach((a) => {
    if (!a.titulo.trim()) errores.push(`actividad ${a.id}: sin título`);
    if (!a.resumen.trim()) errores.push(`actividad ${a.id}: sin resumen`);
    if (a.respuesta.length === 0) errores.push(`actividad ${a.id}: sin respuesta`);
    if (a.preguntas.length === 0) errores.push(`actividad ${a.id}: sin preguntas`);
    const tema = temas.find((t) => t.id === a.temaId);
    if (!tema) errores.push(`actividad ${a.id}: tema «${a.temaId}» no existe`);
    else if (a.apartadoId && !tema.apartados.some((ap) => ap.id === a.apartadoId)) {
      errores.push(`actividad ${a.id}: apartado «${a.apartadoId}» no existe en ${a.temaId}`);
    }
    errores.push(...validarIdsUnicos(a.preguntas.map((p) => p.id)));
    errores.push(...a.preguntas.flatMap(validarPregunta));
  });
  temas.forEach((t) =>
    t.apartados.forEach((ap) =>
      ap.chuleta?.forEach((fila) => {
        if (fila.actividad && !codigos.has(fila.actividad)) {
          errores.push(`chuleta ${ap.id} (${fila.concepto}): actividad «${fila.actividad}» no existe`);
        }
      }),
    ),
  );
  return errores;
}
