// Una sección en el aula nueva (módulos 2 y 3): el profesor con la idea clave sobre su fondo, concepto con subrayado que se pinta,
// viñetas y tarjetas con escenas, ejemplo, consejo en post-it y pregunta rápida. Mismo orden que siempre, otro diseño.
import type { Bloque } from '../../../../types/curso';
import type { Ambiente } from '../../../../data/ambientes';
import { partirPorClaves } from '../../../../lib/resaltar';
import { useMarcarAlVer } from '../../hooks/useMarcarAlVer';
import ConSiglas from '../ConSiglas';
import Tabla from '../Tabla';
import Pausa from '../profesor/Pausa';
import Marcas from '../profesor/Marcas';
import SiglasSeccion from '../seccion/SiglasSeccion';
import Escena from './Escena';
import ItemsAula from './ItemsAula';
import PreguntaRapida from './PreguntaRapida';
import HerramientasSeccion from './HerramientasSeccion';
import estilos from './Aula.module.css';

const POSES = ['explica', 'piensa', 'saluda', 'avisa'];

interface Props {
  bloque: Bloque;
  ambiente: Ambiente;
  visto: boolean;
  numero: number;
  total: number;
}

export default function BloqueAula({ bloque, ambiente, visto, numero, total }: Props) {
  const ref = useMarcarAlVer<HTMLElement>(bloque.id, visto);
  return (
    <section ref={ref} id={bloque.id} className={estilos.seccion} aria-label={bloque.titulo}>
      <header className={estilos.cabecera}>
        <span className={estilos.emoji} aria-hidden="true">{bloque.emoji}</span>
        <div>
          <span className={estilos.posicion}>Sección {numero} de {total}</span>
          <h2>{bloque.titulo}</h2>
        </div>
        <Marcas examen={bloque.examen} visto={visto} />
      </header>
      <HerramientasSeccion bloqueId={bloque.id} />

      <div className={estilos.escenario} style={{ backgroundImage: `url("${ambiente.fondo}"), var(--aula-cielo)` }}>
        <img className={estilos.profesor} src={`/fotos/profesor/prof-${POSES[(numero - 1) % POSES.length]}.png`} alt="" />
        <div className={estilos.bocadillo}>
          <p className={estilos.etiqueta}>💡 Idea clave</p>
          <p className={estilos.idea}><ConSiglas texto={bloque.ideaClave ?? ''} /></p>
        </div>
      </div>

      <div className={bloque.escena ? `${estilos.duo} ${estilos.duoEscena}` : estilos.duo}>
        <div className={estilos.columna}>
          {bloque.concepto ? (
            <div className={estilos.concepto}>
              <p className={estilos.etiqueta}>🔑 Concepto</p>
              <p className={estilos.termino}><ConSiglas texto={bloque.concepto.termino} /></p>
              <p>
                {partirPorClaves(bloque.concepto.definicion, bloque.concepto.claves ?? []).map((t, i) =>
                  t.clave ? <mark key={i} className={estilos.rotulador}><ConSiglas texto={t.texto} /></mark> : <ConSiglas key={i} texto={t.texto} />)}
              </p>
            </div>
          ) : null}
          {bloque.enCorto.length ? (
            <ul className={estilos.corto}>{bloque.enCorto.map((linea) => <li key={linea}><ConSiglas texto={linea} /></li>)}</ul>
          ) : null}
          {bloque.paginas ? <p className={estilos.paginas}>📄 La definición oficial está en el PDF del tema, pág. {bloque.paginas}.</p> : null}
        </div>
        {bloque.escena ? <Escena archivo={bloque.escena} alt={bloque.titulo} emoji={bloque.emoji} /> : null}
      </div>

      {bloque.tabla ? <div className={estilos.tabla}><Tabla tabla={bloque.tabla} /></div> : null}
      {bloque.items ? <ItemsAula bloque={bloque} /> : null}

      <div className={estilos.duo}>
        {bloque.ejemplo ? <div className={estilos.ejemplo}><p className={estilos.etiqueta}>🏭 Ejemplo real</p><p><ConSiglas texto={bloque.ejemplo} /></p></div> : null}
        {bloque.ojo ? <div className={estilos.postit}><p className={estilos.etiqueta}>📌 Consejo</p><p><ConSiglas texto={bloque.ojo} /></p></div> : null}
      </div>

      {bloque.rapida ? <PreguntaRapida rapida={bloque.rapida} /> : null}
      {bloque.siglas ? <SiglasSeccion lista={bloque.siglas} /> : null}
      {bloque.pausa?.length ? <Pausa bloqueId={bloque.id} preguntas={bloque.pausa} /> : null}
    </section>
  );
}
