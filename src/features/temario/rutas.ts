// Direcciones de las páginas de un tema: así se construyen en un solo sitio.
import { ID_CIERRE } from '../../lib/validarTema';
export const rutaTema = (temaId: string) => `/tema/${temaId}`;
export const rutaApartado = (temaId: string, apartadoId: string) => `/tema/${temaId}/${apartadoId}`;
export const rutaCierre = (temaId: string) => `/tema/${temaId}/${ID_CIERRE}`;
/** Ilustración de la cabecera de un tema: el módulo 1 en /fotos/temas; los demás, en la carpeta de fotos de su tema. */
export const imagenTema = (temaId: string) => (temaId.startsWith('t1-') ? `/fotos/temas/tema-${temaId}.png` : `/fotos/${temaId}/tema-${temaId}.jpg`);
