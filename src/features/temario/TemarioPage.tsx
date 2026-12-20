// Temario: los módulos con sus temas, estado y progreso. Cada tema se abre al aprobar el test del anterior.
import { Link } from 'react-router';
import { minutosTema } from '../../lib/tiempoLectura';
import { rutaTema } from './rutas';
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import comun from '../../components/comun.module.css';
import { fichaCurso, temas } from '../../data/indice';
import { buscarTema } from '../../lib/curso';
import { progresoTema } from '../../lib/progreso';
import { useProgreso } from '../../store/progresoStore';
import { useAcceso } from './hooks/useAcceso';
import ApartadosTema from './components/arbol/ApartadosTema';
import estilos from './TemarioPage.module.css';

export default function TemarioPage() {
  const vistos = new Set(useProgreso().vistos);
  const acceso = useAcceso();

  return (
    <>
      <Hero titulo="📚 Temario" subtitulo="Cada tema se abre al aprobar el test del anterior. El progreso solo sube con lo que estudias de verdad." />
      {fichaCurso.modulos.map((modulo) => (
        <section key={modulo.id} id={modulo.id} className={comun.seccion}>
          <div className={estilos.cabeceraModulo} style={{ borderTopColor: `var(--color-m${modulo.numero})` }}>
            <span className={estilos.etiquetaModulo} style={{ color: `var(--texto-m${modulo.numero})` }}>
              {modulo.emoji} Módulo {modulo.numero} · semanas {modulo.semanas.join(' y ')}
            </span>
            <h2 className={estilos.tituloModulo}>{modulo.titulo}</h2>
          </div>
          {modulo.temas.length === 0 ? <p className={comun.tenue}>🔒 Los temas de este módulo llegarán cuando avances en el curso.</p> : null}
          <div className={estilos.listaTemas}>
            {modulo.temas.map((resumen) => {
              const tema = buscarTema(temas, resumen.id);
              const permiso = tema ? acceso.tema(tema.id) : undefined;
              if (tema && permiso && !permiso.abierto) {
                return (
                  <div key={resumen.id} className={`${comun.tarjeta} ${estilos.bloqueado}`}>
                    <span className={comun.insignia}>Tema {resumen.codigo}</span>
                    <h3>🔒 {resumen.titulo}</h3>
                    <p className={comun.tenue}>{permiso.motivo}</p>
                  </div>
                );
              }
              return tema ? (
                <div key={resumen.id} className={`${comun.tarjeta} ${estilos.tema}`} data-unidad={tema.id}>
                  <Link to={rutaTema(tema.id)} className={estilos.enlaceTema}>
                    <span className={comun.insignia}>Tema {resumen.codigo}</span>
                    <h3>{tema.emoji} {resumen.titulo}</h3>
                    <p className={comun.tenue}>{tema.apartados.length} {tema.apartados.length === 1 ? 'apartado' : 'apartados'} · ⏱️ {minutosTema(tema)} min</p>
                    {tema.estado === 'parcial' ? <span className={estilos.enPreparacion}>🚧 Faltan apartados por llegar</span> : null}
                    <BarraProgreso valor={progresoTema(tema, vistos)} etiqueta="Visto" />
                    <span className={estilos.entrar}>Entrar →</span>
                  </Link>
                  <ApartadosTema tema={tema} />
                </div>
              ) : (
                <div key={resumen.id} className={`${comun.tarjeta} ${estilos.bloqueado}`}>
                  <span className={comun.insignia}>Tema {resumen.codigo}</span>
                  <h3>🔒 {resumen.titulo}</h3>
                  <p className={comun.tenue}>Próximamente</p>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
