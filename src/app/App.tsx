// Arranque de la web: rutas y layout común.
import { BrowserRouter, Route, Routes } from 'react-router';
import Layout from './Layout';
import PortadaPage from '../features/portada/PortadaPage';
import MiCursoPage from '../features/mi-curso/MiCursoPage';
import TemarioPage from '../features/temario/TemarioPage';
import PortadaTemaPage from '../features/temario/PortadaTemaPage';
import ApartadoPage from '../features/temario/ApartadoPage';
import CierreTemaPage from '../features/temario/CierreTemaPage';
import EvaluacionesPage from '../features/evaluacion/EvaluacionesPage';
import CuestionarioPage from '../features/evaluacion/CuestionarioPage';
import GlosarioPage from '../features/glosario/GlosarioPage';
import MaterialesPage from '../features/materiales/MaterialesPage';
import MaterialPage from '../features/materiales/MaterialPage';
import ActividadesPage from '../features/actividades/ActividadesPage';
import ResumenPage from '../features/resumen/ResumenPage';
import CuentaPage from '../features/cuenta/CuentaPage';
import NoEncontradaPage from './NoEncontradaPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<PortadaPage />} />
          <Route path="mi-curso" element={<MiCursoPage />} />
          <Route path="temario" element={<TemarioPage />} />
          <Route path="tema/:temaId" element={<PortadaTemaPage />} />
          <Route path="tema/:temaId/fin" element={<CierreTemaPage />} />
          <Route path="tema/:temaId/:apartadoId" element={<ApartadoPage />} />
          <Route path="resumen" element={<ResumenPage />} />
          <Route path="evaluacion" element={<EvaluacionesPage />} />
          <Route path="evaluacion/:cuestionarioId" element={<CuestionarioPage />} />
          <Route path="actividades" element={<ActividadesPage />} />
          <Route path="glosario" element={<GlosarioPage />} />
          <Route path="materiales" element={<MaterialesPage />} />
          <Route path="materiales/:materialId" element={<MaterialPage />} />
          <Route path="cuenta" element={<CuentaPage />} />
          <Route path="*" element={<NoEncontradaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
