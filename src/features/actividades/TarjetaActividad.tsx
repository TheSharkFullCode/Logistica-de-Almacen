// Una actividad como misión: imagen, caso y tres pestañas (la teoría esencial, una respuesta de ejemplo y la práctica).
import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { IMAGEN_ACTIVIDAD } from '../../data/actividades';
import { fichaCurso, temas } from '../../data/indice';
import { medallaDe } from '../../lib/medallas';
import { useProgreso } from '../../store/progresoStore';
import type { Actividad } from '../../types/plataforma';
import Cuestionario from '../evaluacion/components/Cuestionario';
import EtiquetaMedalla from '../evaluacion/components/EtiquetaMedalla';
import ConSiglas from '../temario/components/ConSiglas';
import { rutaApartado, rutaTema } from '../temario/rutas';
import estilos from './TarjetaActividad.module.css';

const PESTANAS = [
  { id: 'teoria', texto: '📖 Lo esencial' },
  { id: 'respuesta', texto: '📄 Respuesta de ejemplo' },
  { id: 'practica', texto: '🎮 Practica' },
] as const;
type Pestana = (typeof PESTANAS)[number]['id'];

export default function TarjetaActividad({ actividad: act }: { actividad: Actividad }) {
  const [activa, setActiva] = useState<Pestana>('teoria');
  const nota = useProgreso().notas[act.id];
  const tema = temas.find((t) => t.id === act.temaId);
  const apartado = tema?.apartados.find((a) => a.id === act.apartadoId);
  const panel = (id: Pestana) => ({ role: 'tabpanel', id: `${act.id}-${id}`, 'aria-labelledby': `${act.id}-p-${id}`, hidden: activa !== id });

  // Flechas ← → entre pestañas, como en cualquier grupo de pestañas.
  const mover = (e: KeyboardEvent) => {
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!paso) return;
    const i = PESTANAS.findIndex((p) => p.id === activa);
    const nueva = PESTANAS[(i + paso + PESTANAS.length) % PESTANAS.length].id;
    setActiva(nueva);
    document.getElementById(`${act.id}-p-${nueva}`)?.focus();
  };

  return (
    <article id={act.id} className={estilos.mision} data-unidad={act.temaId}>
      <header className={estilos.cabecera}>
        <div className={estilos.imagen}><img src={IMAGEN_ACTIVIDAD[act.id]} alt="" loading="lazy" /></div>
        <div className={estilos.datos}>
          <span className={estilos.etiquetas}>
            <span className={estilos.codigo}>Actividad {act.codigo}</span>
            {tema ? <span className={estilos.tema}>Tema {tema.codigo}</span> : null}
            <EtiquetaMedalla medalla={medallaDe(nota, fichaCurso.notaMinima)} nota={nota} total={act.preguntas.length} />
          </span>
          <h2>{act.emoji} {act.titulo}</h2>
          <p><ConSiglas texto={act.resumen} /></p>
        </div>
      </header>

      <div className={estilos.pestanas} role="tablist" aria-label={`Actividad ${act.codigo}`} onKeyDown={mover}>
        {PESTANAS.map((p) => (
          <button key={p.id} type="button" role="tab" id={`${act.id}-p-${p.id}`} aria-controls={`${act.id}-${p.id}`} aria-selected={activa === p.id} tabIndex={activa === p.id ? 0 : -1} onClick={() => setActiva(p.id)}>{p.texto}</button>
        ))}
      </div>

      {/* Se ocultan sin desmontar: si cambias de pestaña a mitad del test, no pierdes lo respondido */}
      <div className={estilos.panel} {...panel('teoria')}>
        <ul className={estilos.ideas}>
          {apartado?.resumen.map((idea) => <li key={idea}><ConSiglas texto={idea} /></li>)}
        </ul>
        <Link to={act.apartadoId ? rutaApartado(act.temaId, act.apartadoId) : rutaTema(act.temaId)} className={estilos.boton}>📖 Repasar la teoría completa ➜</Link>
      </div>
      <div className={estilos.panel} {...panel('respuesta')}>
        <div className={estilos.cuaderno}>
          {act.respuesta.map((parrafo, i) => <p key={i}><ConSiglas texto={parrafo} /></p>)}
          <p className={estilos.firma}>Oscar Rodríguez</p>
        </div>
      </div>
      <div className={estilos.panel} {...panel('practica')}>
        <Cuestionario id={act.id} preguntas={act.preguntas} titulo={`📝 Practica la actividad ${act.codigo}`} alAprobar="¡Actividad dominada! 🎉" grande />
      </div>
    </article>
  );
}
