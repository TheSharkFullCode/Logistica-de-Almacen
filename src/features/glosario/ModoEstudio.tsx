// 🎮 Modo estudio: una tarjeta grande cada vez. «Me la sé» la saca del mazo; «Otra vez» la manda al final.
import { useState } from 'react';
import { barajar } from '../../lib/barajar';
import { pasarTarjeta } from '../../lib/mazo';
import Confeti from '../evaluacion/components/Confeti';
import FichaGiro from './FichaGiro';
import type { Ficha } from './fichas';
import estilos from './ModoEstudio.module.css';

export default function ModoEstudio({ fichas, onSalir }: { fichas: Ficha[]; onSalir: () => void }) {
  const [mazo, setMazo] = useState(() => barajar(fichas.map((f) => f.id)));
  const [volteada, setVolteada] = useState(false);
  const [turno, setTurno] = useState(0);
  const actual = fichas.find((f) => f.id === mazo[0]);
  const sabidas = fichas.length - mazo.length;

  const responder = (sabida: boolean) => {
    setMazo(pasarTarjeta(mazo, sabida));
    setVolteada(false);
    setTurno(turno + 1);
  };

  return (
    <section className={estilos.estudio} aria-label="Modo estudio">
      <div className={estilos.cabecera}>
        <strong>🎮 Te sabes {sabidas} de {fichas.length}</strong>
        <button type="button" className={estilos.salir} onClick={onSalir}>✕ Salir</button>
      </div>
      <div className={estilos.pista} aria-hidden="true"><span style={{ width: `${(sabidas / fichas.length) * 100}%` }} /></div>
      {actual ? (
        <>
          {/* La clave cambia en cada turno: la siguiente empieza por delante sin enseñar la respuesta */}
          <div key={turno} className={`${estilos.tarjeta} animarAula`}>
            <FichaGiro ficha={actual} volteada={volteada} onVoltear={() => setVolteada(!volteada)} grande />
          </div>
          <div className={estilos.botones}>
            {volteada ? (
              <>
                <button type="button" className={estilos.otra} onClick={() => responder(false)}>🔁 Otra vez</button>
                <button type="button" className={estilos.sabida} onClick={() => responder(true)}>✅ Me la sé</button>
              </>
            ) : <p>Piensa la respuesta y gira la tarjeta 👆</p>}
          </div>
        </>
      ) : (
        <div className={estilos.fin} role="status">
          <Confeti />
          <img src="/fotos/profesor/prof-celebra.png" alt="" />
          <p>🎉 ¡Te las sabes todas!</p>
          <button type="button" className={estilos.sabida} onClick={() => setMazo(barajar(fichas.map((f) => f.id)))}>🔀 Repetir el mazo</button>
        </div>
      )}
    </section>
  );
}
