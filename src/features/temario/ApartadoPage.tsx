// Página de un apartado: índice del tema al lado, sus secciones, resumen, repaso y paso al siguiente.
import { useParams } from 'react-router';
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import { fichaCurso, temas } from '../../data/indice';
import { buscarApartado, buscarTema, moduloDeTema, vecinosApartado } from '../../lib/curso';
import { progresoApartado } from '../../lib/progreso';
import { minutosApartado } from '../../lib/tiempoLectura';
import { useProgreso } from '../../store/progresoStore';
import { useSeccionActual } from './hooks/useSeccionActual';
import Bloque from './components/Bloque';
import IndiceLateral from './components/IndiceLateral';
import NavApartados from './components/NavApartados';
import Resumen from './components/seccion/Resumen';
import GuiaEstudio from './components/profesor/GuiaEstudio';
import Chuleta from './components/profesor/Chuleta';
import Cuestionario from '../evaluacion/components/Cuestionario';
import NoEncontradaPage from '../../app/NoEncontradaPage';
import comun from '../../components/comun.module.css';
import estilos from './Tema.module.css';

export default function ApartadoPage() {
  const { temaId, apartadoId } = useParams();
  const { vistos, notas } = useProgreso();
  const tema = buscarTema(temas, temaId);
  const apartado = tema ? buscarApartado(tema, apartadoId) : undefined;
  const { actual, elegir } = useSeccionActual(apartado?.bloques.map((b) => b.id) ?? []);
  if (!tema || !apartado) return <NoEncontradaPage />;

  const vistosSet = new Set(vistos);
  const vecinos = vecinosApartado(tema, apartado.id);
  const idRepaso = `repaso-${apartado.id}`;
  const modulo = moduloDeTema(fichaCurso, tema.id);

  return (
    <div data-unidad={tema.id}>
      <Hero
        etiqueta={`Módulo ${modulo?.numero ?? ''} · Tema ${tema.codigo} · Apartado ${vecinos.posicion} de ${vecinos.total} · ⏱️ ${minutosApartado(apartado)} min`}
        titulo={`${apartado.emoji} ${apartado.titulo}`}
      >
        <BarraProgreso valor={progresoApartado(apartado, vistosSet)} etiqueta="Visto de este apartado" sobreDegradado />
      </Hero>

      <div className={estilos.conIndice}>
        <IndiceLateral key={apartado.id} tema={tema} vistos={vistosSet} apartadoId={apartado.id} seccionActual={actual} onElegirSeccion={elegir} />
        <div>
          {apartado.guia ? <GuiaEstudio guia={apartado.guia} /> : null}
          {apartado.bloques.map((bloque) => (
            <Bloque key={bloque.id} bloque={bloque} visto={vistosSet.has(bloque.id)} nivel="h2" />
          ))}

          {apartado.chuleta?.length ? (
            <Chuleta titulo={`Chuleta del apartado ${apartado.numero}`} filas={apartado.chuleta} />
          ) : (
            <Resumen titulo={`Resumen del apartado ${apartado.numero}`} puntos={apartado.resumen} />
          )}

          {apartado.repaso.length > 0 ? (
            <section id="repaso" className={estilos.repaso}>
              <h2>✅ Comprueba lo aprendido</h2>
              <p className={comun.tenue}>{notas[idRepaso] === undefined ? 'Aún no lo has hecho.' : `Tu mejor nota: ${notas[idRepaso]} / 10`}</p>
              <Cuestionario key={apartado.id} id={idRepaso} preguntas={apartado.repaso} />
            </section>
          ) : null}

          <NavApartados tema={tema} vecinos={vecinos} />
        </div>
      </div>
    </div>
  );
}
