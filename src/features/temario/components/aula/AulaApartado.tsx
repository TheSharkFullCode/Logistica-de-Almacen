// Página de un apartado en los módulos 2 y 3: pantalla despejada, una sección cada vez y paneles que se despliegan.
import { Link } from 'react-router';
import BarraProgreso from '../../../../components/BarraProgreso';
import { fichaCurso } from '../../../../data/indice';
import type { Ambiente } from '../../../../data/ambientes';
import type { Apartado, Bloque, Tema } from '../../../../types/curso';
import type { Vecinos } from '../../../../lib/curso';
import { misionesAbiertas } from '../../../../lib/misiones';
import { progresoApartado } from '../../../../lib/progreso';
import { minutosApartado } from '../../../../lib/tiempoLectura';
import { useApuntes } from '../../../../store/apuntesStore';
import { useProgreso } from '../../../../store/progresoStore';
import type { useMisiones } from '../../hooks/useMisiones';
import { useFlechasTeclado } from '../../hooks/useFlechasTeclado';
import { useModoAula } from '../../hooks/useModoAula';
import { rutaApartado } from '../../rutas';
import FinApartado from '../FinApartado';
import IndiceLateral from '../IndiceLateral';
import FinMision from '../misiones/FinMision';
import MapaMisiones from '../misiones/MapaMisiones';
import GuiaEstudio from '../profesor/GuiaEstudio';
import BarraAula from './BarraAula';
import BloqueAula from './BloqueAula';
import MenuAula from './MenuAula';
import FlechasSeccion, { type DestinoSeccion } from './FlechasSeccion';
import estilos from './Marco.module.css';

interface Props {
  ambiente: Ambiente;
  tema: Tema;
  apartado: Apartado;
  misiones: ReturnType<typeof useMisiones>;
  bloque: Bloque;
  vistos: Set<string>;
  vecinos: Vecinos;
}

export default function AulaApartado({ ambiente, tema, apartado, misiones, bloque, vistos, vecinos }: Props) {
  const { notas, modoProfesor } = useProgreso();
  const { marcadas } = useApuntes();
  const aula = useModoAula();
  const ruta = rutaApartado(tema.id, apartado.id);
  const mision = misiones.lista[misiones.visible];
  const siguienteMision = misiones.lista[misiones.visible + 1];
  const progreso = progresoApartado(apartado, vistos);

  // Solo se puede ir a secciones de misiones abiertas.
  const abiertos = misiones.lista.slice(0, misiones.abiertas).flatMap((m) => m.bloques);
  const indice = abiertos.indexOf(bloque);
  const destino = (b: Bloque | undefined): DestinoSeccion | undefined => (b ? { titulo: `${b.emoji} ${b.titulo}`, to: { pathname: ruta, hash: b.id } } : undefined);
  const anterior = destino(abiertos[indice - 1]);
  const siguiente = destino(abiertos[indice + 1]);
  useFlechasTeclado(anterior?.to, siguiente?.to);

  const numero = apartado.bloques.indexOf(bloque) + 1;
  const ultimaDeMision = mision.bloques[mision.bloques.length - 1] === bloque;
  const guardadas = apartado.bloques.filter((b) => marcadas.includes(b.id));
  const indiceTema = <IndiceLateral abierto tema={tema} vistos={vistos} apartadoId={apartado.id} seccionActual={bloque.id} bloqueadas={misiones.bloqueadas} />;

  return (
    <div className={estilos.aula} data-unidad={tema.id} data-apartado={apartado.numero}>
      <BarraAula donde={`Tema ${tema.codigo} · Apartado ${apartado.numero} · Sección ${numero} de ${apartado.bloques.length}`} progreso={progreso} abierto={aula.abierto} alternar={aula.alternar} cerrar={aula.cerrar} desplegado={aula.desplegado !== null}>
        {aula.desplegado === 'menu' ? <MenuAula /> : null}
        {aula.desplegado === 'indice' ? indiceTema : null}
        {aula.desplegado === 'progreso' ? (
          <>
            <p className={estilos.panelTitulo}><strong>{apartado.emoji} {apartado.titulo}</strong> · ⏱️ {minutosApartado(apartado)} min</p>
            <BarraProgreso valor={progreso} etiqueta="Visto de este apartado" />
            <MapaMisiones misiones={misiones.lista} abiertas={misiones.abiertas} aprobadas={misionesAbiertas(misiones.lista, notas, fichaCurso.notaMinima)} modoProfesor={modoProfesor} visible={misiones.visible} ruta={ruta} />
            {guardadas.length ? (
              <p className={estilos.guardadas}>🔖 Marcadas: {guardadas.map((b) => <Link key={b.id} to={{ pathname: ruta, hash: b.id }}>{b.emoji} {b.titulo}</Link>)}</p>
            ) : null}
          </>
        ) : null}
      </BarraAula>

      <div className={aula.indiceFijo ? `${estilos.cuerpo} ${estilos.conIndice}` : estilos.cuerpo}>
        {aula.indiceFijo ? <div className={estilos.indice}>{indiceTema}</div> : null}
        <div className={estilos.contenido}>
          {numero === 1 ? <h1 className={estilos.titulo}>{apartado.emoji} {apartado.titulo}</h1> : <h1 className="sr-only">{apartado.titulo}</h1>}
          {apartado.guia && numero === 1 ? <GuiaEstudio guia={apartado.guia} aula /> : null}
          <div key={bloque.id} className="animarAula">
            <BloqueAula bloque={bloque} ambiente={ambiente} visto={vistos.has(bloque.id)} numero={numero} total={apartado.bloques.length} />
          </div>
          {ultimaDeMision && siguienteMision ? <FinMision actual={mision} siguiente={siguienteMision} abierta={misiones.visible + 1 < misiones.abiertas} ruta={ruta} /> : null}
          <FlechasSeccion anterior={anterior} siguiente={ultimaDeMision ? undefined : siguiente} puente={bloque.puente} />
          {ultimaDeMision && !siguienteMision ? <FinApartado tema={tema} apartado={apartado} vecinos={vecinos} aula /> : null}
        </div>
      </div>
    </div>
  );
}
