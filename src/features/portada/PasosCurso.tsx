// Cómo funciona el curso: tres pasos unidos por flechas, con el profesor en cada pose.
import { PORTADA } from '../../data/portada';
import estilos from './PortadaPage.module.css';

export default function PasosCurso() {
  return (
    <ol className={estilos.pasos}>
      {PORTADA.pasos.map((paso, i) => (
        <li key={paso.titulo}>
          <img src={`/fotos/profesor/prof-${paso.pose}.png`} alt="" loading="lazy" />
          <div>
            <span className={estilos.pasoNumero}>Paso {i + 1}</span>
            <h3>{paso.emoji} {paso.titulo}</h3>
            <p>{paso.texto}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
