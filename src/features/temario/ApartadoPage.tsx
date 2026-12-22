// Página de un apartado: índice del tema al lado y el apartado por misiones (guía, secciones, pausa),
// con la chuleta, el repaso y el paso al siguiente apartado al terminar la última misión.
import { Link, useLocation, useParams } from 'react-router';
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import { fichaCurso, temas } from '../../data/indice';
import { buscarApartado, buscarTema, moduloDeTema, vecinosApartado } from '../../lib/curso';
import { progresoApartado } from '../../lib/progreso';
import { minutosApartado } from '../../lib/tiempoLectura';
import { useProgreso } from '../../store/progresoStore';
import { misionesAbiertas } from '../../lib/misiones';
import { useMisiones } from './hooks/useMisiones';
import { useAcceso } from './hooks/useAcceso';
import Bloqueado from './components/Bloqueado';
import { imagenTema, rutaApartado, rutaTema } from './rutas';
import Bloque from './components/Bloque';
import IndiceLateral from './components/IndiceLateral';
import GuiaEstudio from './components/profesor/GuiaEstudio';
import MapaMisiones from './components/misiones/MapaMisiones';
import FinMision from './components/misiones/FinMision';
import PasosSecciones from './components/misiones/PasosSecciones';
import misionEstilos from './components/misiones/Misiones.module.css';
import FinApartado from './components/FinApartado';
import AulaApartado from './components/aula/AulaApartado';
import { ambienteDe } from '../../data/ambientes';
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
  // Una sección por pantalla: la del #destino si está en esta misión; si no, la primera (o la última, si el destino es el final).
  const { hash } = useLocation();
  const destino = hash ? decodeURIComponent(hash.slice(1)) : '';
  const bloquesMision = mision?.bloques ?? [];
  const indiceDestino = bloquesMision.findIndex((b) => b.id === destino);
  const indice = indiceDestino >= 0 ? indiceDestino : ['repaso', 'chuleta'].includes(destino) ? bloquesMision.length - 1 : 0;
  const bloqueActual = bloquesMision[indice];
  if (!tema || !apartado || !mision || !bloqueActual) return <NoEncontradaPage />;
  const permiso = acceso.apartado(tema, apartado.id);
  if (!permiso.abierto) {
    return <Bloqueado que={`El apartado ${apartado.numero}`} motivo={permiso.motivo} volver={{ to: rutaTema(tema.id), texto: `← Ir al tema ${tema.codigo}` }} />;
  }

  const vistosSet = new Set(vistos);
  const vecinos = vecinosApartado(tema, apartado.id);
  const modulo = moduloDeTema(fichaCurso, tema.id);
  const ruta = rutaApartado(tema.id, apartado.id);
  // Módulos 2 y 3: aula nueva, con otro diseño y la pantalla despejada. El módulo 1 sigue como siempre.
  const ambiente = ambienteDe(modulo?.id);
  if (ambiente) {
    return <AulaApartado key={apartado.id} ambiente={ambiente} tema={tema} apartado={apartado} misiones={misiones} bloque={bloqueActual} vistos={vistosSet} vecinos={vecinos} />;
  }
  const siguiente = misiones.lista[misiones.visible + 1];
  const anteriorBloque = bloquesMision[indice - 1];
  const siguienteBloque = bloquesMision[indice + 1];
  const ultimaDeMision = !siguienteBloque;

  return (
    <div data-unidad={tema.id} data-apartado={apartado.numero}>
      <Hero
        compacto
        imagen={imagenTema(tema.id)}
        etiqueta={`Módulo ${modulo?.numero ?? ''} · Tema ${tema.codigo} · Apartado ${vecinos.posicion} de ${vecinos.total} · ⏱️ ${minutosApartado(apartado)} min`}
        titulo={`${apartado.emoji} ${apartado.titulo}`}
      >
        <BarraProgreso valor={progresoApartado(apartado, vistosSet)} etiqueta="Visto de este apartado" sobreDegradado />
      </Hero>

      <div className={estilos.dondeEstoy} role="status" aria-label="Ubicación actual">
        <span className={estilos.dondeTexto}>
          📍 <strong>Tema {tema.codigo}</strong> · Ap. {apartado.numero} · <strong>Misión {misiones.visible + 1} de {misiones.lista.length}</strong> · Sección {indice + 1} de {bloquesMision.length}
        </span>
        <span className={estilos.rapidoMovil}>
          {mision.bloques.some((b) => b.pausa) ? (
            <Link to={{ pathname: ruta, hash: mision.bloques.find((b) => b.pausa)?.id ?? '' }} className={estilos.enlaceRapido}>☕ Pausa</Link>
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
          seccionActual={bloqueActual.id}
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
          {apartado.guia && misiones.visible === 0 && indice === 0 ? <GuiaEstudio guia={apartado.guia} /> : null}

          {/* Una sección cada vez: la tarjeta «A continuación» lleva a la siguiente; la siguiente misión se abre al aprobar su pausa. */}
          <Bloque
            key={bloqueActual.id}
            bloque={bloqueActual}
            visto={vistosSet.has(bloqueActual.id)}
            nivel="h2"
            posicion={{ numero: apartado.bloques.indexOf(bloqueActual) + 1, total: apartado.bloques.length }}
            siguiente={siguienteBloque ? { titulo: siguienteBloque.titulo, to: { pathname: ruta, hash: siguienteBloque.id } } : undefined}
          />

          <div className={misionEstilos.navSecciones}>
            {anteriorBloque ? <Link to={{ pathname: ruta, hash: anteriorBloque.id }} className={misionEstilos.anterior}>← Sección anterior</Link> : null}
            {bloquesMision.length > 1 ? <PasosSecciones bloques={bloquesMision} actual={bloqueActual.id} vistos={vistosSet} ruta={ruta} /> : null}
          </div>

          {!ultimaDeMision ? null : siguiente ? (
            <FinMision actual={mision} siguiente={siguiente} abierta={misiones.visible + 1 < misiones.abiertas} ruta={ruta} />
          ) : (
            <FinApartado tema={tema} apartado={apartado} vecinos={vecinos} />
          )}
        </div>
      </div>
    </div>
  );
}
