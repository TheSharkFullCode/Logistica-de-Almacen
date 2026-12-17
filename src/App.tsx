// Muestra temporal de los estilos (Fase 1). En la Fase 2 se sustituye por el router y el layout.
import './App.css';

const MODULOS = [
  { id: 'm1', emoji: '🏭', titulo: 'Módulo 1', clase: 'modulo modulo-m1' },
  { id: 'm2', emoji: '📦', titulo: 'Módulo 2', clase: 'modulo modulo-m2' },
  { id: 'm3', emoji: '📊', titulo: 'Módulo 3', clase: 'modulo modulo-m3' },
];

function App() {
  return (
    <main className="muestra">
      <header className="portada">
        <span className="etiqueta">COML0045</span>
        <h1>Organización del almacén</h1>
        <p>Estilo A · Neón logístico</p>
        <div className="barra" role="progressbar" aria-valuenow={38} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso del curso">
          <span className="barra-relleno" />
        </div>
      </header>

      <section className="modulos">
        {MODULOS.map((m) => (
          <div key={m.id} className={m.clase}>
            {m.emoji} {m.titulo}
          </div>
        ))}
      </section>

      <article className="tarjeta">
        <h3>🚚 Zona de carga y descarga</h3>
        <p>Para que lleguen y salgan camiones. Tiene muelles y rampas.</p>
        <button className="boton" type="button">Continuar lección →</button>
      </article>
    </main>
  );
}

export default App;
