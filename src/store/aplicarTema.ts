// Pone el tema (claro/oscuro) en <html>, donde lo leen las variables CSS. Se llama desde el store.
import type { Tema } from './progresoLogica';

export function aplicarTema(tema: Tema): void {
  document.documentElement.dataset.tema = tema;
}
