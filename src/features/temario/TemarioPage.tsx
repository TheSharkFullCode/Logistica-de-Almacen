// Temario: los módulos con sus temas, estado y progreso. Se puede entrar a cualquier tema con contenido.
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
import estilos from './TemarioPage.module.css';

export default function TemarioPage() {
  const vistos = new Set(useProgreso().vistos);

  return (
    <>
      <Hero titulo="📚 Temario" subtitulo="Entra en cualquier tema. El progreso solo sube con lo que recorres de verdad." />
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
              return tema ? (
                <Link key={resumen.id} to={rutaTema(tema.id)} className={`${comun.tarjeta} ${estilos.tema}`}>
                  <span className={comun.insignia}>Tema {resumen.codigo}</span>
                  <h3>{tema.emoji} {resumen.titulo}</h3>
                  <p className={comun.tenue}>{tema.apartados.length} apartados · ⏱️ {minutosTema(tema)} min</p>
                  <BarraProgreso valor={progresoTema(tema, vistos)} etiqueta="Visto" />
                </Link>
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
