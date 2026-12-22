// Acceso a temas, apartados y cierres según las notas guardadas (cadena de desbloqueo de lib/desbloqueo.ts).
// Con el 🔓 modo desbloqueado activo, todo se abre (lib/modoProfesor.ts); «Seguir» sigue marcando lo pendiente.
import type { Tema } from '../../../types/curso';
import { fichaCurso, temas } from '../../../data/indice';
import { accesoApartado, accesoCierre, accesoTema, apartadoAprobado, apartadoParaSeguir } from '../../../lib/desbloqueo';
import { accesoProfesor } from '../../../lib/modoProfesor';
import { useProgreso } from '../../../store/progresoStore';

export function useAcceso() {
  const { notas, modoProfesor } = useProgreso();
  const min = fichaCurso.notaMinima;
  return {
    tema: (temaId: string) => accesoProfesor(accesoTema(temas, temaId, notas, min), modoProfesor),
    apartado: (tema: Tema, apartadoId: string) =>
      accesoProfesor(accesoApartado(temas, tema, apartadoId, notas, min), modoProfesor),
    cierre: (tema: Tema) => accesoProfesor(accesoCierre(temas, tema, notas, min), modoProfesor),
    aprobado: (tema: Tema, apartadoId: string) => {
      const apartado = tema.apartados.find((a) => a.id === apartadoId);
      return apartado ? apartadoAprobado(apartado, notas, min) : false;
    },
    seguir: (tema: Tema) => apartadoParaSeguir(tema, notas, min),
  };
}
