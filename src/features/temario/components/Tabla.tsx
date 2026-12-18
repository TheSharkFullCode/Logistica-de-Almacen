// Tabla de un bloque, con desplazamiento horizontal en pantallas pequeñas e iconos opcionales.
import type { Tabla as TablaTipo } from '../../../types/curso';
import estilos from './Bloque.module.css';

function Icono({ src }: { src?: string }) {
  return src ? <img className={estilos.tablaIcono} src={src} alt="" loading="lazy" /> : null;
}

export default function Tabla({ tabla }: { tabla: TablaTipo }) {
  return (
    <div className={estilos.tablaCaja}>
      <table className={estilos.tabla}>
        <thead>
          <tr>
            {tabla.columnas.map((c, i) => (
              <th key={c} scope="col">
                <span className={estilos.tablaCelda}><Icono src={tabla.iconosColumnas?.[i]} />{c}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tabla.filas.map((fila, f) => (
            <tr key={`${f}-${fila.join('|')}`}>
              {fila.map((celda, i) => (
                <td key={`${tabla.columnas[i]}-${celda}`}>
                  {i === 0 ? <span className={estilos.tablaCelda}><Icono src={tabla.iconosFilas?.[f]} />{celda}</span> : celda}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
