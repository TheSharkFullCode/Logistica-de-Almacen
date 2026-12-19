// Final del apartado (tras la última misión): chuleta o resumen, test «Comprueba lo aprendido» y paso al siguiente apartado.
import type { Apartado, Tema } from '../../../types/curso';
import type { Vecinos } from '../../../lib/curso';
import Resumen from './seccion/Resumen';
import Chuleta from './profesor/Chuleta';
import NavApartados from './NavApartados';
import Cuestionario from '../../evaluacion/components/Cuestionario';
import comun from '../../../components/comun.module.css';
import estilos from '../Tema.module.css';

interface Props {
  tema: Tema;
  apartado: Apartado;
  vecinos: Vecinos;
  notas: Record<string, number>;
}

export default function FinApartado({ tema, apartado, vecinos, notas }: Props) {
  const idRepaso = `repaso-${apartado.id}`;
  return (
    <>
      {apartado.chuleta?.length ? (
        <Chuleta titulo={`Chuleta del apartado ${apartado.numero}`} filas={apartado.chuleta} />
      ) : (
        <Resumen titulo={`Resumen del apartado ${apartado.numero}`} puntos={apartado.resumen} />
      )}

      {apartado.repaso.length > 0 ? (
        <section id="repaso" className={estilos.repaso}>
          <h2>✅ Comprueba lo aprendido</h2>
          <p className={comun.tenue}>{notas[idRepaso] === undefined ? 'Aún no lo has hecho.' : `Tu mejor nota: ${notas[idRepaso]} / 10`}</p>
          <Cuestionario key={apartado.id} id={idRepaso} preguntas={apartado.repaso} />
        </section>
      ) : null}

      <NavApartados tema={tema} vecinos={vecinos} />
    </>
  );
}
