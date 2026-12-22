// ⚡ Pregunta rápida: respuesta al momento, sin nota. Con una correcta se responde de un clic; con varias, se marcan y se comprueban.
import { useState } from 'react';
import type { PreguntaRapida as Rapida } from '../../../../types/curso';
import ConSiglas from '../ConSiglas';
import estilos from './Aula.module.css';

export default function PreguntaRapida({ rapida }: { rapida: Rapida }) {
  const [elegidas, setElegidas] = useState<number[]>([]);
  const [hecha, setHecha] = useState(false);
  const multiple = rapida.correctas.length > 1;
  const acierto = elegidas.length === rapida.correctas.length && elegidas.every((e) => rapida.correctas.includes(e));

  const elegir = (i: number) => {
    if (multiple) return setElegidas((e) => (e.includes(i) ? e.filter((x) => x !== i) : [...e, i]));
    setElegidas([i]);
    setHecha(true);
  };
  const repetir = () => {
    setElegidas([]);
    setHecha(false);
  };
  const clase = (i: number) => {
    if (!hecha) return elegidas.includes(i) ? `${estilos.opcion} ${estilos.elegida}` : estilos.opcion;
    if (rapida.correctas.includes(i)) return `${estilos.opcion} ${estilos.correcta}`;
    return elegidas.includes(i) ? `${estilos.opcion} ${estilos.fallada}` : estilos.opcion;
  };
  const marca = (i: number) => {
    if (hecha) return rapida.correctas.includes(i) ? '✅' : elegidas.includes(i) ? '❌' : '·';
    return multiple ? (elegidas.includes(i) ? '☑' : '☐') : '○';
  };

  return (
    <section className={estilos.rapida} aria-label="Pregunta rápida">
      <p className={estilos.rapidaEtiqueta}>⚡ Pregunta rápida{multiple ? ' · marca todas las correctas' : ''}</p>
      <p className={estilos.rapidaPregunta}><ConSiglas texto={rapida.pregunta} /></p>
      <div className={estilos.opciones}>
        {rapida.opciones.map((opcion, i) => (
          <button key={opcion} type="button" disabled={hecha} aria-pressed={elegidas.includes(i)} className={clase(i)} onClick={() => elegir(i)}>
            <span aria-hidden="true">{marca(i)}</span> {opcion}
          </button>
        ))}
      </div>
      {multiple && !hecha ? <button type="button" className={estilos.comprobar} disabled={elegidas.length === 0} onClick={() => setHecha(true)}>Comprobar</button> : null}
      <div aria-live="polite">
        {hecha ? (
          <p className={estilos.rapidaRespuesta}>
            <strong>{acierto ? '🎉 ¡Eso es!' : '🤏 Casi.'}</strong> <ConSiglas texto={rapida.explicacion} />{' '}
            <button type="button" className={estilos.repetir} onClick={repetir}>🔄 Otra vez</button>
          </p>
        ) : null}
      </div>
    </section>
  );
}
