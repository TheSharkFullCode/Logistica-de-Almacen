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

// Una sola frase → párrafo; varias → lista.
function Lista({ textos, ordenada }: { textos: string[]; ordenada?: boolean }) {
  if (textos.length === 1) return <p className={estilos.guiaFrase}><ConSiglas texto={textos[0]} /></p>;
  const items = textos.map((t) => <li key={t}><ConSiglas texto={t} /></li>);
  return ordenada ? <ol className={estilos.sinNumeros}>{items}</ol> : <ul>{items}</ul>;
}

// En los módulos 2 y 3 el «Ojo» se llama «Consejo».
const LEYENDA_AULA = LEYENDA.map(([color, texto]) => (color === 'naranja' ? ['ambar', '📌 Consejo'] : [color, texto]));

export default function GuiaEstudio({ guia, aula = false }: { guia: Guia; aula?: boolean }) {
  return (
    <section className={estilos.guia} aria-labelledby="guia-titulo">
      <FichaImagenPuntos
        idTitulo="guia-titulo"
        clave="Antes de empezar"
        resto="este apartado"
        imagen="/fotos/profesor/prof-saluda.png"
        puntos={[
          { etiqueta: '🎯 Vas a aprender', contenido: <Lista textos={guia.aprenderas} /> },
          { etiqueta: '🧭 En este orden', contenido: <Lista textos={guia.orden} ordenada /> },
          { etiqueta: '📚 Cómo estudiarlo', contenido: <Lista textos={guia.comoEstudiar} /> },
        ]}
      >
        <ul className={leyenda.leyenda} aria-label="Qué significa cada color">
          {(aula ? LEYENDA_AULA : LEYENDA).map(([color, texto]) => <li key={texto} style={{ '--color-leyenda': `var(--ilu-${color})` } as CSSProperties}>{texto}</li>)}
        </ul>
      </FichaImagenPuntos>
    </section>
  );
}
