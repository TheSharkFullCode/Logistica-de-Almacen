// Glosario: palabras y siglas en tarjetas que se dan la vuelta, con buscador, filtro por tema y modo estudio.
import { useState } from 'react';
import { useLocation } from 'react-router';
import CabeceraViva from '../../components/CabeceraViva';
import { temas } from '../../data/indice';
import { barajar } from '../../lib/barajar';
import FichaGiro from './FichaGiro';
import ModoEstudio from './ModoEstudio';
import { buscarFichas, PALABRAS, SIGLAS, type Ficha } from './fichas';
import estilos from './GlosarioPage.module.css';

type Mazo = 'palabras' | 'siglas';

export default function GlosarioPage() {
  const { hash } = useLocation();
  const [mazo, setMazo] = useState<Mazo>(hash === '#siglas' ? 'siglas' : 'palabras');
  const [temaId, setTemaId] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState<string[] | null>(null);
  const [volteadas, setVolteadas] = useState<ReadonlySet<string>>(new Set());
  const [estudiando, setEstudiando] = useState(hash === '#estudio');

  const delMazo = mazo === 'siglas' ? SIGLAS : PALABRAS.filter((f) => !temaId || f.temaId === temaId);
  const ordenadas = orden ? orden.flatMap((id) => delMazo.find((f) => f.id === id) ?? []) : delMazo;
  const fichas = buscarFichas(ordenadas, busqueda);
  const todasGiradas = fichas.length > 0 && fichas.every((f) => volteadas.has(f.id));

  const girar = (ficha: Ficha) => {
    const nuevas = new Set(volteadas);
    if (!nuevas.delete(ficha.id)) nuevas.add(ficha.id);
    setVolteadas(nuevas);
  };
  const elegir = (nuevo: Mazo, tema = '') => {
    setEstudiando(false);
    setMazo(nuevo);
    setTemaId(tema);
    setOrden(null);
    setVolteadas(new Set());
  };

  return (
    <>
      <CabeceraViva titulo="📖 Glosario" texto="Lee la palabra, piensa qué significa y gira la tarjeta para comprobarlo." color="cian" profesor="explica">
        <div className={estilos.mazos} role="group" aria-label="Qué quieres repasar">
          <button type="button" aria-pressed={mazo === 'palabras'} onClick={() => elegir('palabras')}>🃏 {PALABRAS.length} palabras</button>
          <button type="button" aria-pressed={mazo === 'siglas'} onClick={() => elegir('siglas')}>🔤 {SIGLAS.length} siglas</button>
        </div>
      </CabeceraViva>

      {estudiando ? <ModoEstudio fichas={fichas} onSalir={() => setEstudiando(false)} /> : (
        <>
          <div className={estilos.controles}>
            <label className={estilos.buscador}>
              <span className="sr-only">Buscar en el glosario</span>
              <input type="search" placeholder="🔍 Buscar: picking, FIFO, palé…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
            </label>
            <button type="button" className={estilos.estudiar} disabled={fichas.length === 0} onClick={() => setEstudiando(true)}>🎮 Modo estudio ({fichas.length})</button>
            <button type="button" className={estilos.boton} onClick={() => setOrden(barajar(delMazo.map((f) => f.id)))}>🔀 Barajar</button>
            <button type="button" className={estilos.boton} onClick={() => setVolteadas(todasGiradas ? new Set() : new Set(fichas.map((f) => f.id)))}>↻ {todasGiradas ? 'Ver palabras' : 'Girar todas'}</button>
          </div>

          {mazo === 'palabras' ? (
            <div className={estilos.temas} role="group" aria-label="Filtrar por tema">
              <button type="button" aria-pressed={!temaId} onClick={() => elegir('palabras')}>✨ Todas</button>
              {temas.map((tema) => (
                <button key={tema.id} type="button" title={tema.titulo} aria-pressed={temaId === tema.id} onClick={() => elegir('palabras', tema.id)}>{tema.emoji} Tema {tema.codigo}</button>
              ))}
            </div>
          ) : null}

          {fichas.length === 0 ? <p className={estilos.vacio}>🔎 No hay ninguna tarjeta con «{busqueda}».</p> : null}
          <ul className={estilos.rejilla}>
            {fichas.map((ficha) => (
              <li key={ficha.id}><FichaGiro ficha={ficha} volteada={volteadas.has(ficha.id)} onVoltear={() => girar(ficha)} /></li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
