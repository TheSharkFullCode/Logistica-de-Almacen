// Fichas del glosario: palabras y siglas con la misma forma, para enseñarlas en tarjetas que giran.
import { glosario, siglas, temas } from '../../data/indice';

export interface Ficha {
  id: string;
  /** Lo que se ve delante. */
  frente: string;
  /** Lo que se ve detrás: el primer texto va resaltado si hay más de uno. */
  dorso: string[];
  /** Id del tema (solo palabras). */
  temaId?: string;
  etiqueta: string;
  emoji: string;
}

export const PALABRAS: Ficha[] = [...glosario]
  .sort((a, b) => a.termino.localeCompare(b.termino, 'es'))
  .map((t) => {
    const tema = temas.find((x) => x.id === t.apareceEn);
    return { id: t.id, frente: t.termino, dorso: [t.definicion], temaId: tema?.id, etiqueta: tema ? `Tema ${tema.codigo}` : 'Evaluación', emoji: tema?.emoji ?? '📝' };
  });

export const SIGLAS: Ficha[] = siglas.map((s) => ({
  id: `sigla-${s.sigla}`, frente: s.sigla, dorso: [`${s.original} · ${s.traduccion}`, s.queEs], etiqueta: 'Sigla', emoji: '🔤',
}));

const normalizar = (texto: string) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Fichas que contienen lo buscado, delante o detrás, sin distinguir tildes ni mayúsculas. */
export function buscarFichas(fichas: Ficha[], busqueda: string): Ficha[] {
  const filtro = normalizar(busqueda.trim());
  return fichas.filter((f) => normalizar([f.frente, ...f.dorso].join(' ')).includes(filtro));
}
