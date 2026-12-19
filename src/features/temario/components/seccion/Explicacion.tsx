// 🗣️ La explicación: «En corto» (fácil) o el texto oficial, a elección. Sin rótulo: los botones ya lo dicen.
import type { ReactNode } from 'react';
import Pieza from './Pieza';

export default function Explicacion({ children }: { children: ReactNode }) {
  return <Pieza variante="explicacion">{children}</Pieza>;
}
