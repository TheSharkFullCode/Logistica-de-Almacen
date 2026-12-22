// Final del apartado (tras la última misión): chuleta o resumen, test «Comprueba lo aprendido» y paso al siguiente apartado.
import type { Apartado, Tema } from '../../../types/curso';
import type { Vecinos } from '../../../lib/curso';
import { idRepaso } from '../../../lib/desbloqueo';
import Resumen from './seccion/Resumen';
import Chuleta from './profesor/Chuleta';
import NavApartados from './NavApartados';
import Truco from './aula/Truco';
import Cuestionario from '../../evaluacion/components/Cuestionario';
import comun from '../../../components/comun.module.css';
import estilos from '../Tema.module.css';

interface Props {
  tema: Tema;
  apartado: Apartado;
  vecinos: Vecinos;
  /** Módulos 2 y 3: la chuleta es el «Truco» de cuaderno. */
  aula?: boolean;
}

export default function FinApartado({ tema, apartado, vecinos, aula = false }: Props) {
  const idTest = idRepaso(apartado.id);
  return (
    <>
      {aula && apartado.chuleta?.length ? (
        <Truco numero={apartado.numero} filas={apartado.chuleta} />
      ) : apartado.chuleta?.length ? (
        <Chuleta titulo={`Chuleta del apartado ${apartado.numero}`} filas={apartado.chuleta} />
      ) : (
        <Resumen titulo={`Resumen del apartado ${apartado.numero}`} puntos={apartado.resumen} />
      )}

      {apartado.repaso.length > 0 ? (
        <section id="repaso" className={estilos.repaso}>
          <p className={comun.insignia}>1️⃣ Repasa {aula ? 'el truco' : 'la chuleta'} → 2️⃣ Haz el test</p>
          <h2>✅ Comprueba lo aprendido</h2>
          <p className={comun.tenue}>El test del apartado. Apruébalo para abrir el siguiente.</p>
          <Cuestionario key={apartado.id} id={idTest} preguntas={apartado.repaso} alAprobar="¡Apartado superado! Ya puedes pasar al siguiente 👇" />
        </section>
      ) : null}

      <NavApartados tema={tema} vecinos={vecinos} />
    </>
  );
}
