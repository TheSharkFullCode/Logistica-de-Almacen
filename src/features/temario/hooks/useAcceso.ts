// Acceso a temas, apartados y cierres según las notas guardadas (cadena de desbloqueo de lib/desbloqueo.ts).
import type { Tema } from '../../../types/curso';
import { fichaCurso, temas } from '../../../data/indice';
import { accesoApartado, accesoCierre, accesoTema, apartadoAprobado, apartadoParaSeguir } from '../../../lib/desbloqueo';
import { useProgreso } from '../../../store/progresoStore';

export function useAcceso() {
  const { notas } = useProgreso();
  const min = fichaCurso.notaMinima;
  return {
    tema: (temaId: string) => accesoTema(temas, temaId, notas, min),
    apartado: (tema: Tema, apartadoId: string) => accesoApartado(temas, tema, apartadoId, notas, min),
    cierre: (tema: Tema) => accesoCierre(temas, tema, notas, min),
    aprobado: (tema: Tema, apartadoId: string) => {
      const apartado = tema.apartados.find((a) => a.id === apartadoId);
      return apartado ? apartadoAprobado(apartado, notas, min) : false;
    },
    seguir: (tema: Tema) => apartadoParaSeguir(tema, notas, min),
  };
}
