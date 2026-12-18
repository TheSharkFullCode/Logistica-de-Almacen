// Direcciones de las páginas de un tema: así se construyen en un solo sitio.
import { ID_CIERRE } from '../../lib/validarTema';
export const rutaTema = (temaId: string) => `/tema/${temaId}`;
export const rutaApartado = (temaId: string, apartadoId: string) => `/tema/${temaId}/${apartadoId}`;
export const rutaCierre = (temaId: string) => `/tema/${temaId}/${ID_CIERRE}`;
