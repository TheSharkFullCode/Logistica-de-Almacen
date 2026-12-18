// 🗣️ La explicación: «En corto» (fácil) o el texto oficial, a elección.
import type { ReactNode } from 'react';
import Pieza from './Pieza';

export default function Explicacion({ children }: { children: ReactNode }) {
  return (
    <Pieza variante="explicacion" emoji="🗣️" etiqueta="Explicación">
      {children}
    </Pieza>
  );
}
