// 🧑‍🏫 Guía del profesor al empezar un apartado: qué vas a aprender, en qué orden y cómo estudiarlo.
import type { CSSProperties } from 'react';
import type { GuiaEstudio as Guia } from '../../../../types/curso';
import ConSiglas from '../ConSiglas';
import { esLargo } from '../../../../lib/disposicionAuto';
import Profesor from '../../../../components/Profesor';
import estilos from './Profesor.module.css';
import leyenda from './Leyenda.module.css';

// Un color por papel, siempre igual en toda la web (ver «Reglas propias» del CEREBRO).
const LEYENDA = [
  ['azul', '💡 Idea clave'],
  ['morado', '🔑 Concepto'],
  ['verde', '🏭 Ejemplo'],
  ['naranja', '⚠️ Ojo'],
  ['ambar', '☕ Pausa'],
  ['rojo', '🎯 Cae en el examen'],
];

export default function GuiaEstudio({ guia }: { guia: Guia }) {
  // Si las cajas tienen mucho texto, cada una va en una fila a lo ancho; si no, en tres columnas.
  const filas = esLargo([guia.aprenderas, guia.orden, guia.comoEstudiar].map((l) => l.join(' ')));
  return (
    <section className={estilos.guia} aria-labelledby="guia-titulo">
      <Profesor pose="saluda" tamano="grande">
        <h2 id="guia-titulo" className={estilos.guiaTitulo}>🧑‍🏫 Antes de empezar</h2>
        <div className={filas ? estilos.guiaFilas : estilos.guiaColumnas}>
          <div className={estilos.guiaCaja}>
            <h3 className={estilos.guiaEtiqueta}>🎯 Vas a aprender</h3>
            <ul>{guia.aprenderas.map((t) => <li key={t}><ConSiglas texto={t} /></li>)}</ul>
          </div>
          <div className={estilos.guiaCaja}>
            <h3 className={estilos.guiaEtiqueta}>🧭 En este orden</h3>
            <ol className={estilos.sinNumeros}>{guia.orden.map((t) => <li key={t}><ConSiglas texto={t} /></li>)}</ol>
          </div>
          <div className={estilos.guiaCaja}>
            <h3 className={estilos.guiaEtiqueta}>📚 Cómo estudiarlo</h3>
            <ul>{guia.comoEstudiar.map((t) => <li key={t}><ConSiglas texto={t} /></li>)}</ul>
          </div>
        </div>
        <ul className={leyenda.leyenda} aria-label="Qué significa cada color">
          {LEYENDA.map(([color, texto]) => <li key={texto} style={{ '--color-leyenda': `var(--ilu-${color})` } as CSSProperties}>{texto}</li>)}
        </ul>
      </Profesor>
    </section>
  );
}
