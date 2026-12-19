// 🧑‍🏫 Guía del profesor al empezar un apartado: qué vas a aprender, en qué orden y cómo estudiarlo.
import type { GuiaEstudio as Guia } from '../../../../types/curso';
import ConSiglas from '../ConSiglas';
import estilos from './Profesor.module.css';

export default function GuiaEstudio({ guia }: { guia: Guia }) {
  return (
    <section className={estilos.guia} aria-labelledby="guia-titulo">
      <h2 id="guia-titulo" className={estilos.guiaTitulo}>🧑‍🏫 Antes de empezar</h2>
      <div className={estilos.guiaColumnas}>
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
    </section>
  );
}
