// Lógica pura de los apuntes del alumno: secciones marcadas 🔖 y notas propias ✍️ (sin React ni localStorage).
export interface Apuntes {
  marcadas: string[];
  notas: Record<string, string>;
}

export const apuntesVacios = (): Apuntes => ({ marcadas: [], notas: {} });

/** Convierte lo leído del navegador en unos apuntes válidos; lo que no cuadra se descarta. */
export function normalizarApuntes(datos: unknown): Apuntes {
  if (typeof datos !== 'object' || datos === null) return apuntesVacios();
  const { marcadas, notas } = datos as Record<string, unknown>;
  const notasValidas = typeof notas === 'object' && notas !== null && !Array.isArray(notas)
    ? Object.fromEntries(Object.entries(notas).filter((par): par is [string, string] => typeof par[1] === 'string'))
    : {};
  return { marcadas: Array.isArray(marcadas) ? marcadas.filter((m): m is string => typeof m === 'string') : [], notas: notasValidas };
}

export function conMarcaAlternada(a: Apuntes, id: string): Apuntes {
  return { ...a, marcadas: a.marcadas.includes(id) ? a.marcadas.filter((m) => m !== id) : [...a.marcadas, id] };
}

/** Una nota vacía se borra. */
export function conNotaPropia(a: Apuntes, id: string, texto: string): Apuntes {
  const notas = { ...a.notas };
  if (texto.trim()) notas[id] = texto;
  else delete notas[id];
  return { ...a, notas };
}

/** Junta los apuntes de este navegador con los de la nube. Si una nota está en los dos sitios, manda la de aquí. */
export function fusionarApuntes(aqui: Apuntes, nube: Apuntes): Apuntes {
  return { marcadas: [...new Set([...nube.marcadas, ...aqui.marcadas])], notas: { ...nube.notas, ...aqui.notas } };
}
