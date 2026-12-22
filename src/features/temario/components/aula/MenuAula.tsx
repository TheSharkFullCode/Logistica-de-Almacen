// 🏠 Menú de la web dentro del aula: las mismas páginas y los mismos botones que la cabecera de siempre.
import { NavLink } from 'react-router';
import { MENU } from '../../../../data/menu';
import { acciones, useProgreso } from '../../../../store/progresoStore';
import estilos from './Marco.module.css';

export default function MenuAula() {
  const { tema, modoProfesor } = useProgreso();
  return (
    <nav className={estilos.menu} aria-label="Páginas de la web">
      {MENU.map((item) => (
        <NavLink key={item.ruta} to={item.ruta} end={item.ruta === '/'} className={estilos.menuEnlace}>
          <span aria-hidden="true">{item.emoji}</span> {item.texto}
        </NavLink>
      ))}
      <button type="button" className={estilos.menuEnlace} aria-pressed={modoProfesor} onClick={acciones.alternarModoProfesor}>👨‍🏫 Modo profesor: {modoProfesor ? 'activo' : 'apagado'}</button>
      <button type="button" className={estilos.menuEnlace} onClick={acciones.alternarTema}>{tema === 'oscuro' ? '☀️ Modo claro' : '🌙 Modo oscuro'}</button>
    </nav>
  );
}
