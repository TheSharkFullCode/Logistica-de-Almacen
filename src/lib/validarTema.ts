// Validación de un tema: estructura Tema → Apartado → Sección (bloque) y rigor de cada sección.
import type { Bloque, Tema } from '../types/curso';
import { validarBloque, validarIdsUnicos, validarPregunta } from './validarCurso';
import { parecido, UMBRAL_REPETIDA } from './parecido';

/** Todo el texto oficial de un bloque y sus items, para comprobar que una definición sale de ahí. */
function textoOficialCompleto(bloque: Bloque): string {
  return [...bloque.textoOficial, ...(bloque.items ?? []).flatMap((i) => i.textoOficial)].join(' ');
}

/** Sección sin texto oficial que remite a la página del PDF (módulos 2 y 3). */
function escritaConPalabrasPropias(bloque: Bloque): boolean {
  return Boolean(bloque.paginas?.trim()) && !textoOficialCompleto(bloque).trim();
}

function validarRapida(bloque: Bloque, donde: string): string[] {
  if (!bloque.rapida) return [];
  const { pregunta, opciones, correctas, explicacion } = bloque.rapida;
  const errores: string[] = [];
  if (!pregunta.trim() || !explicacion.trim()) errores.push(`${donde}: pregunta rápida incompleta`);
  if (opciones.length < 2 || new Set(opciones).size !== opciones.length) errores.push(`${donde}: la pregunta rápida necesita 2 opciones distintas o más`);
  if (!correctas.length || correctas.some((c) => !Number.isInteger(c) || c < 0 || c >= opciones.length)) errores.push(`${donde}: la pregunta rápida no tiene una respuesta correcta válida`);
  return errores;
}

/** Id reservado para la página de cierre del tema (/tema/:temaId/fin). */
export const ID_CIERRE = 'fin';

/** Lo que exige una sección dentro de un tema, además de lo común a cualquier bloque. */
export function validarSeccion(bloque: Bloque): string[] {
  const donde = `sección ${bloque.id}`;
  const errores: string[] = [];
  if (!bloque.ideaClave?.trim()) errores.push(`${donde}: le falta la idea clave`);
  const idea = bloque.ideaClave ?? '';
  bloque.enCorto
    .filter((linea) => idea && parecido(idea, linea) >= UMBRAL_REPETIDA)
    .forEach((linea) => errores.push(`${donde}: el «en corto» repite la idea clave: «${linea.slice(0, 60)}…»`));
  if (bloque.concepto) {
    const { termino, definicion } = bloque.concepto;
    if (!termino.trim() || !definicion.trim()) errores.push(`${donde}: concepto incompleto`);
    // Con palabras propias (sin texto oficial) no hay cita que comprobar: se exige la página del PDF.
    else if (!escritaConPalabrasPropias(bloque) && !textoOficialCompleto(bloque).includes(definicion)) {
      errores.push(`${donde}: la definición de «${termino}» no aparece tal cual en el texto oficial`);
    }
    bloque.concepto.claves?.filter((c) => !definicion.includes(c)).forEach((c) => errores.push(`${donde}: la palabra clave «${c}» no está en la definición`));
  }
  if (bloque.desglose) {
    const claves = bloque.concepto?.claves ?? [];
    bloque.desglose.filter((c) => !claves.includes(c)).forEach((c) => errores.push(`${donde}: «${c}» está en el desglose pero no es palabra clave del concepto`));
    if (!bloque.ilustracion) errores.push(`${donde}: el desglose necesita la ilustración de la que salen las tarjetas`);
  }
  if (bloque.ojo !== undefined && !bloque.ojo.trim()) errores.push(`${donde}: «ojo» vacío`);
  errores.push(...validarRapida(bloque, donde));
  if (bloque.puente !== undefined && !bloque.puente.trim()) errores.push(`${donde}: «puente» vacío`);
  return errores;
}

export function validarTema(tema: Tema): string[] {
  const bloques = tema.apartados.flatMap((a) => a.bloques);
  const preguntas = [...tema.apartados.flatMap((a) => a.repaso), ...bloques.flatMap((b) => b.pausa ?? [])];
  const errores: string[] = [];
  if (!tema.objetivos?.length) errores.push(`tema ${tema.id}: sin objetivos`);
  if (!tema.cierre?.textoOficial.length && !tema.cierre?.enCorto.length) errores.push(`tema ${tema.id}: sin texto de cierre`);
  if (tema.estado !== 'pendiente' && tema.apartados.length === 0) errores.push(`tema ${tema.id}: sin apartados`);
  tema.apartados.forEach((a, i) => {
    if (a.id === ID_CIERRE) errores.push(`apartado ${a.id}: «${ID_CIERRE}» está reservado para el cierre del tema`);
    if (a.numero !== i + 1) errores.push(`apartado ${a.id}: es el ${i + 1}º pero dice número ${a.numero}`);
    if (a.bloques.length === 0) errores.push(`apartado ${a.id}: sin secciones`);
    if (!a.resumen?.length) errores.push(`apartado ${a.id}: sin resumen`);
    if (a.guia && [a.guia.aprenderas, a.guia.orden, a.guia.comoEstudiar].some((lista) => !lista?.length)) {
      errores.push(`apartado ${a.id}: la guía de estudio tiene una lista vacía`);
    }
    a.chuleta?.forEach((fila, n) => {
      if (!fila.concepto.trim() || !fila.clave.trim()) errores.push(`apartado ${a.id}: fila ${n + 1} de la chuleta incompleta`);
    });
  });
  return [
    ...errores,
    ...validarIdsUnicos([...tema.apartados.map((a) => a.id), ...bloques.map((b) => b.id), ...preguntas.map((p) => p.id)]),
    ...bloques.flatMap((b) => validarIdsUnicos((b.items ?? []).map((i) => `${b.id}/${i.id}`))),
    ...bloques.flatMap(validarBloque),
    ...bloques.flatMap(validarSeccion),
    ...preguntas.flatMap(validarPregunta),
  ];
}
