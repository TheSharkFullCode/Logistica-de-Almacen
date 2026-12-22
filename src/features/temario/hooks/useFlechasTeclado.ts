// Pasar de sección con ← y → del teclado, salvo si se está escribiendo o moviéndose entre pestañas u opciones.
import { useEffect } from 'react';
import { useNavigate, type To } from 'react-router';

export function useFlechasTeclado(anterior: To | undefined, siguiente: To | undefined) {
  const navegar = useNavigate();
  useEffect(() => {
    const alPulsar = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target instanceof Element && e.target.closest('input, textarea, select, [role="tab"], [contenteditable]')) return;
      const destino = e.key === 'ArrowRight' ? siguiente : e.key === 'ArrowLeft' ? anterior : undefined;
      if (destino) void navegar(destino);
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  });
}
