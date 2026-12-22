// 🧠 Truco: la chuleta del apartado en hoja de cuaderno. «Si te preguntan… ➜ responde», con flechas que se encienden en orden.
import type { CSSProperties } from 'react';
import type { FilaChuleta } from '../../../../types/curso';
import ConSiglas from '../ConSiglas';
import estilos from './Truco.module.css';

export default function Truco({ numero, filas }: { numero: number; filas: FilaChuleta[] }) {
  return (
    <section id="chuleta" className={estilos.cuaderno} aria-labelledby="truco-titulo">
      <h2 id="truco-titulo" className={estilos.titulo}>🧠✨ Truco · Apartado {numero}</h2>
      <div className={estilos.cabecera} aria-hidden="true"><span>👀 Si te preguntan…</span><span>🎯 Responde</span></div>
      <ul className={estilos.filas}>
        {filas.map((fila, i) => (
          <li key={fila.concepto} className={estilos.fila} style={{ '--orden': i } as CSSProperties}>
            <strong><span aria-hidden="true">{fila.emoji}</span> <ConSiglas texto={fila.concepto} /></strong>
            <span className={estilos.flecha} aria-hidden="true">➜</span>
            <span className={estilos.respuesta}><ConSiglas texto={fila.clave} /></span>
          </li>
        ))}
      </ul>
      <p className={estilos.reto}>🏁 ¿Los sabes todos sin mirar? 🎉 ➜ ¡A por el test! 🚀</p>
    </section>
  );
}
