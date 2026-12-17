// Pasa el color de una ilustración a las variables --ilu y --ilu-fondo que usa el CSS.
import type { CSSProperties } from 'react';

export function estiloColor(color: string): CSSProperties {
  return { '--ilu': `var(--ilu-${color})`, '--ilu-fondo': `var(--ilu-${color}-fondo)` } as CSSProperties;
}
