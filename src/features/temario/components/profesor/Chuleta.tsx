// 🎯 Chuleta para el examen al terminar un apartado: lo que hay que dominar, en una pantalla y tipo infografía.
import type { FilaChuleta } from '../../../../types/curso';
import { estiloColor } from '../ilustraciones/estiloColor';
import ConSiglas from '../ConSiglas';
import estilos from './Profesor.module.css';

const COLORES = ['azul', 'verde', 'naranja', 'morado', 'cian', 'rosa', 'ambar', 'rojo'];

export default function Chuleta({ titulo, filas }: { titulo: string; filas: FilaChuleta[] }) {
  return (
    <section id="chuleta" className={estilos.chuleta} aria-labelledby="chuleta-titulo">
      <h2 id="chuleta-titulo" className={estilos.chuletaTitulo}>🎯 {titulo}</h2>
      <p className={estilos.chuletaSub}>Lo que tienes que dominar de este apartado, en una pantalla. Si puedes explicar cada fila sin mirar, estás listo para el test.</p>
      <ul className={estilos.chuletaRejilla}>
        {filas.map((fila, i) => (
          <li key={fila.concepto} className={estilos.chuletaFila} style={estiloColor(COLORES[i % COLORES.length])}>
            <span className={estilos.chuletaEmoji} aria-hidden="true">{fila.emoji}</span>
            <div>
              <strong className={estilos.chuletaConcepto}>{fila.concepto}</strong>
              <p className={estilos.chuletaClave}><ConSiglas texto={fila.clave} /></p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
