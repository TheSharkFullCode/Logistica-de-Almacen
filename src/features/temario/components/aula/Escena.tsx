// 🖼️ Imagen de un concepto. Si el archivo aún no está en public/fotos, se ve su emoji en grande: al añadirlo, aparece sola.
import { useState } from 'react';
import estilos from './Aula.module.css';

export default function Escena({ archivo, alt, emoji }: { archivo: string; alt: string; emoji: string }) {
  const [falta, setFalta] = useState(false);
  return (
    <div className={[estilos.escena, falta ? estilos.sinImagen : archivo.startsWith('iconos/') ? estilos.escenaIcono : ''].join(' ')}>
      {falta ? <span className={estilos.escenaEmoji} aria-hidden="true">{emoji}</span> : (
        <img src={`/fotos/${archivo}`} alt={alt} loading="lazy" onError={() => setFalta(true)} />
      )}
    </div>
  );
}
