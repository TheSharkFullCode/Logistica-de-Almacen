// 🧑‍🏫 El profesor visible del aula: avatar en su pose + bocadillo de diálogo.
import type { ReactNode } from 'react';
import estilos from './Profesor.module.css';

export type PoseProfesor = 'saluda' | 'explica' | 'piensa' | 'avisa' | 'examen' | 'celebra';
export type TamanoProfesor = 'grande' | 'pequeno';

interface Props {
  pose: PoseProfesor;
  tamano?: TamanoProfesor;
  children: ReactNode;
}

export default function Profesor({ pose, tamano = 'grande', children }: Props) {
  return (
    <div className={`${estilos.contenedor} ${estilos[tamano]} animarAula`}>
      <img
        className={estilos.avatar}
        src={`/fotos/profesor/prof-${pose}.png`}
        alt=""
        aria-hidden="true"
      />
      <div className={estilos.bocadillo}>{children}</div>
    </div>
  );
}
