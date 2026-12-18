// Validación de un tema: estructura Tema → Apartado → Sección (bloque) y rigor de cada sección.
import type { Bloque, Tema } from '../types/curso';
import { validarBloque, validarIdsUnicos, validarPregunta } from './validarCurso';

/** Todo el texto oficial de un bloque y sus items, para comprobar que una definición sale de ahí. */
function textoOficialCompleto(bloque: Bloque): string {
  return [...bloque.textoOficial, ...(bloque.items ?? []).flatMap((i) => i.textoOficial)].join(' ');
}

/** Id reservado para la página de cierre del tema (/tema/:temaId/fin). */
export const ID_CIERRE = 'fin';

/** Lo que exige una sección dentro de un tema, además de lo común a cualquier bloque. */
export function validarSeccion(bloque: Bloque): string[] {
  const donde = `sección ${bloque.id}`;
  const errores: string[] = [];
  if (!bloque.ideaClave?.trim()) errores.push(`${donde}: le falta la idea clave`);
  if (bloque.concepto) {
    const { termino, definicion } = bloque.concepto;
    if (!termino.trim() || !definicion.trim()) errores.push(`${donde}: concepto incompleto`);
    else if (!textoOficialCompleto(bloque).includes(definicion)) {
      errores.push(`${donde}: la definición de «${termino}» no aparece tal cual en el texto oficial`);
    }
  }
  if (bloque.ojo !== undefined && !bloque.ojo.trim()) errores.push(`${donde}: «ojo» vacío`);
  return errores;
}

export function validarTema(tema: Tema): string[] {
  const bloques = tema.apartados.flatMap((a) => a.bloques);
  const preguntas = tema.apartados.flatMap((a) => a.repaso);
  const errores: string[] = [];
  if (!tema.objetivos?.length) errores.push(`tema ${tema.id}: sin objetivos`);
  if (!tema.cierre?.textoOficial.length && !tema.cierre?.enCorto.length) errores.push(`tema ${tema.id}: sin texto de cierre`);
  if (tema.estado !== 'pendiente' && tema.apartados.length === 0) errores.push(`tema ${tema.id}: sin apartados`);
  tema.apartados.forEach((a, i) => {
    if (a.id === ID_CIERRE) errores.push(`apartado ${a.id}: «${ID_CIERRE}» está reservado para el cierre del tema`);
    if (a.numero !== i + 1) errores.push(`apartado ${a.id}: es el ${i + 1}º pero dice número ${a.numero}`);
    if (a.bloques.length === 0) errores.push(`apartado ${a.id}: sin secciones`);
    if (!a.resumen?.length) errores.push(`apartado ${a.id}: sin resumen`);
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
