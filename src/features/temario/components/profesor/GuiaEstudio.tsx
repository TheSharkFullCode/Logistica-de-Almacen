// 🧑‍🏫 Guía del profesor al empezar un apartado: qué vas a aprender, en qué orden y cómo estudiarlo.
import type { CSSProperties } from 'react';
import type { GuiaEstudio as Guia } from '../../../../types/curso';
import ConSiglas from '../ConSiglas';
import FichaImagenPuntos from '../../../../components/FichaImagenPuntos';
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
  return (
    <section className={estilos.guia} aria-labelledby="guia-titulo">
      <FichaImagenPuntos
        idTitulo="guia-titulo"
        clave="Antes de empezar"
        resto="este apartado"
        imagen="/fotos/profesor/prof-saluda.png"
        puntos={[
          { etiqueta: '🎯 Vas a aprender', contenido: <ul>{guia.aprenderas.map((t) => <li key={t}><ConSiglas texto={t} /></li>)}</ul> },
          { etiqueta: '🧭 En este orden', contenido: <ol className={estilos.sinNumeros}>{guia.orden.map((t) => <li key={t}><ConSiglas texto={t} /></li>)}</ol> },
          { etiqueta: '📚 Cómo estudiarlo', contenido: <ul>{guia.comoEstudiar.map((t) => <li key={t}><ConSiglas texto={t} /></li>)}</ul> },
        ]}
      >
        <ul className={leyenda.leyenda} aria-label="Qué significa cada color">
          {LEYENDA.map(([color, texto]) => <li key={texto} style={{ '--color-leyenda': `var(--ilu-${color})` } as CSSProperties}>{texto}</li>)}
        </ul>
      </FichaImagenPuntos>
    </section>
  );
}
