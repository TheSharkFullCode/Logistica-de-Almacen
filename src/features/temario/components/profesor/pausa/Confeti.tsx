// 🎊 Confeti al superar una misión: solo CSS, sin librerías. Se desactiva si el sistema pide menos animaciones.
import type { CSSProperties } from 'react';
import estilos from './Resultado.module.css';

const COLORES = ['azul', 'verde', 'naranja', 'morado', 'rosa', 'ambar'];
const PIEZAS = 24;

export default function Confeti() {
  return (
    <div className={estilos.confeti} aria-hidden="true">
      {Array.from({ length: PIEZAS }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i % 8) * 0.07}s`,
            background: `var(--ilu-${COLORES[i % COLORES.length]})`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
