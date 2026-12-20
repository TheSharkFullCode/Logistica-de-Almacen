// Página de un apartado: índice del tema al lado y el apartado por misiones (guía, secciones, pausa),
// con la chuleta, el repaso y el paso al siguiente apartado al terminar la última misión.
import { useParams } from 'react-router';
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import { fichaCurso, temas } from '../../data/indice';
import { buscarApartado, buscarTema, moduloDeTema, vecinosApartado } from '../../lib/curso';
import { progresoApartado } from '../../lib/progreso';
import { minutosApartado } from '../../lib/tiempoLectura';
import { useProgreso } from '../../store/progresoStore';
import { misionesAbiertas } from '../../lib/misiones';
import { useSeccionActual } from './hooks/useSeccionActual';
import { useMisiones } from './hooks/useMisiones';
import { useAcceso } from './hooks/useAcceso';
import Bloqueado from './components/Bloqueado';
import { rutaApartado, rutaTema } from './rutas';
import Bloque from './components/Bloque';
import IndiceLateral from './components/IndiceLateral';
import GuiaEstudio from './components/profesor/GuiaEstudio';
import MapaMisiones from './components/misiones/MapaMisiones';
import FinMision from './components/misiones/FinMision';
import FinApartado from './components/FinApartado';
import NoEncontradaPage from '../../app/NoEncontradaPage';
import estilos from './Tema.module.css';

export default function ApartadoPage() {
  const { temaId, apartadoId } = useParams();
  const { vistos, notas, modoProfesor } = useProgreso();
  const acceso = useAcceso();
  const tema = buscarTema(temas, temaId);
  const apartado = tema ? buscarApartado(tema, apartadoId) : undefined;
  const misiones = useMisiones(apartado, notas);
  const mision = misiones.lista[misiones.visible];
  const { actual, elegir } = useSeccionActual(mision?.bloques.map((b) => b.id) ?? []);
  if (!tema || !apartado || !mision) return <NoEncontradaPage />;
  const permiso = acceso.apartado(tema, apartado.id);
  if (!permiso.abierto) {
    return <Bloqueado que={`El apartado ${apartado.numero}`} motivo={permiso.motivo} volver={{ to: rutaTema(tema.id), texto: `← Ir al tema ${tema.codigo}` }} />;
  }

  const vistosSet = new Set(vistos);
  const vecinos = vecinosApartado(tema, apartado.id);
  const modulo = moduloDeTema(fichaCurso, tema.id);
  const ruta = rutaApartado(tema.id, apartado.id);
  const siguiente = misiones.lista[misiones.visible + 1];

  return (
    <div data-unidad={tema.id} data-apartado={apartado.numero}>
      <Hero
        compacto
        imagen={`/fotos/temas/tema-${tema.id}.png`}
        etiqueta={`Módulo ${modulo?.numero ?? ''} · Tema ${tema.codigo} · Apartado ${vecinos.posicion} de ${vecinos.total} · ⏱️ ${minutosApartado(apartado)} min`}
        titulo={`${apartado.emoji} ${apartado.titulo}`}
      >
        <BarraProgreso valor={progresoApartado(apartado, vistosSet)} etiqueta="Visto de este apartado" sobreDegradado />
      </Hero>

      <div className={estilos.dondeEstoy} role="status" aria-label="Ubicación actual">
        <span className={estilos.dondeTexto}>
          📍 <strong>Tema {tema.codigo}</strong> · Ap. {apartado.numero} · <strong>Misión {misiones.visible + 1} de {misiones.lista.length}</strong>
        </span>
        <span className={estilos.rapidoMovil}>
          {mision.bloques.some((b) => b.pausa) ? (
            <a href={`#${mision.bloques.find((b) => b.pausa)?.id ?? ''}`} className={estilos.enlaceRapido}>☕ Pausa</a>
          ) : null}
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={estilos.enlaceRapido}>⬆️ Arriba</a>
        </span>
      </div>

      <div className={estilos.conIndice}>
        <IndiceLateral
          key={apartado.id}
          tema={tema}
          vistos={vistosSet}
          apartadoId={apartado.id}
          seccionActual={actual}
          onElegirSeccion={elegir}
          bloqueadas={misiones.bloqueadas}
        />
        <div className="animarAula">
          {misiones.lista.length > 1 ? (
            <MapaMisiones
              misiones={misiones.lista}
              abiertas={misiones.abiertas}
              aprobadas={misionesAbiertas(misiones.lista, notas, fichaCurso.notaMinima)}
              modoProfesor={modoProfesor}
              visible={misiones.visible}
              ruta={ruta}
            />
          ) : null}
          {apartado.guia && misiones.visible === 0 ? <GuiaEstudio guia={apartado.guia} /> : null}

          {/* Solo se ve la misión actual: la siguiente se abre al aprobar su pausa. */}
          {mision.bloques.map((bloque) => (
            <Bloque
              key={bloque.id}
              bloque={bloque}
              visto={vistosSet.has(bloque.id)}
              nivel="h2"
              posicion={{ numero: apartado.bloques.indexOf(bloque) + 1, total: apartado.bloques.length }}
            />
          ))}

          {siguiente ? (
            <FinMision actual={mision} siguiente={siguiente} abierta={misiones.visible + 1 < misiones.abiertas} ruta={ruta} />
          ) : (
            <FinApartado tema={tema} apartado={apartado} vecinos={vecinos} />
          )}
        </div>
      </div>
    </div>
  );
}
