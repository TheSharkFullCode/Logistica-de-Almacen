// Marco común de todas las páginas: menú, selector de modo (🎓 alumno o 🔓 desbloqueado), botón claro/oscuro, contenido y pie con la firma.
import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { acciones, useProgreso } from '../store/progresoStore';
import { useNube } from '../store/nubeStore';
import { MENU } from '../data/menu';
import estilos from './Layout.module.css';

export default function Layout() {
  const { tema, modoProfesor } = useProgreso();
  const nube = useNube();
  const { pathname, hash, key } = useLocation();

  // Al cambiar de página: arriba del todo, o a la sección del enlace (#apartado, #modulo).
  useEffect(() => {
    const destino = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (destino) destino.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    // key cambia en cada clic, aunque la dirección sea la misma: así se vuelve a saltar a la sección.
  }, [pathname, hash, key]);

  return (
    <div className={estilos.marco}>
      <header className={estilos.cabecera}>
        <NavLink to="/" className={estilos.marca}>📦 Logistics</NavLink>
        <nav className={estilos.menu} aria-label="Principal">
          {MENU.map((item) => (
            <NavLink
              key={item.ruta}
              to={item.ruta}
              end={item.ruta === '/'}
              className={({ isActive }) => (isActive ? `${estilos.enlace} ${estilos.activo}` : estilos.enlace)}
            >
              <span className={estilos.emojiNav} aria-hidden="true">{item.emoji}</span> {item.texto}
            </NavLink>
          ))}
        </nav>
        <div className={estilos.modos} role="group" aria-label="Cómo quieres ver el curso">
          <button type="button" aria-pressed={!modoProfesor} onClick={() => acciones.ponerModoProfesor(false)} title="Modo alumno: cada paso se abre al aprobar el anterior" aria-label="Modo alumno">🎓 <span>Alumno</span></button>
          <button type="button" aria-pressed={modoProfesor} onClick={() => acciones.ponerModoProfesor(true)} title="Modo desbloqueado: todo abierto, sin restricción" aria-label="Modo desbloqueado">🔓 <span>Desbloqueado</span></button>
        </div>
        <NavLink to="/cuenta" className={estilos.cuenta} title={nube.fase === 'dentro' ? 'Tu cuenta' : 'Entra para guardar tu progreso'}>
          👤 <span>{nube.fase === 'dentro' ? nube.nombre : 'Entrar'}</span>
        </NavLink>
        <button
          type="button"
          className={estilos.botonTema}
          onClick={acciones.alternarTema}
          aria-label={tema === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {tema === 'oscuro' ? '☀️' : '🌙'}
        </button>
      </header>
      {modoProfesor && (
        <p className={estilos.avisoModo} role="status">🔓 <strong>Modo desbloqueado:</strong> todo el curso está abierto. Vuelve a «🎓 Alumno» para avanzar paso a paso.</p>
      )}
      <main className={estilos.contenido}>
        <Outlet />
      </main>
      <footer className={estilos.pie}>Hecho por <strong>Oscar Rodríguez</strong></footer>
    </div>
  );
}
