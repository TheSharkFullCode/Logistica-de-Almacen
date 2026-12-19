# 📸 Punto de partida del proyecto
> Foto exacta antes de tocar nada. **Este archivo no se modifica después.**

- **Fecha:** 2026-12-19
- **Último commit:** `3b53614` (`Docs Antigravity: objetivo nº 1, rehacer todas las imágenes sin excepción`)
- **Estado de `npm run check`:** ✅ Verde (`tsc -b && eslint . && vitest run && vite build`)
- **Tests:** 18 archivos de test · **148 tests** en verde
- **Imágenes en `public/fotos/`:** **147 archivos** en total:
  - `public/fotos/` (raíz): 30
  - `public/fotos/escenas/`: 9
  - `public/fotos/iconos/`: 62
  - `public/fotos/ilu/`: 5
  - `public/fotos/mat/`: 4
  - `public/fotos/t1-2/`: 29
  - `public/fotos/t1-2/iconos/`: 8

## 📚 Temas y apartados existentes
- **Módulo 1 · Organización del almacén:**
  - **Tema 1.1** (`t1-1`, completo): 3 apartados (`t1-1-l1`, `t1-1-l2`, `t1-1-l3`) + cierre (`fin`)
  - **Tema 1.2** (`t1-2`, parcial): 1 apartado (`t1-2-l1`) — pendientes lecciones 2, 3 y 4
  - **Tema 1.3** (`t1-3`, pendiente)
- **Módulo 2 y Módulo 3:** pendientes de recibir contenido
- **Materiales del tutor:** 4 (`operaciones-almacen`, `sga-datatec`, `equipos-manutencion`, `codificacion-trazabilidad`)
- **Glosario:** 36 términos + sección 🔤 Siglas
- **Evaluación:** Evaluación inicial + tests por tema y apartados

## 🌳 Árbol de `src/`
- `src/main.tsx`
- `src/app/`: `App.tsx`, `Layout.tsx`, `Layout.module.css`, `NoEncontradaPage.tsx`
- `src/components/`: `BarraProgreso.tsx`, `BarraProgreso.module.css`, `Hero.tsx`, `Hero.module.css`, `comun.module.css`
- `src/styles/`: `variables.css`, `global.css`
- `src/types/`: `curso.ts`, `ilustracion.ts`, `plataforma.ts`, `sigla.ts`
- `src/store/`: `aplicarTema.ts`, `persistencia.ts`, `progresoLogica.ts`, `progresoLogica.test.ts`, `progresoStore.ts`
- `src/data/`: `curso.json`, `estados.ts`, `glosario.json`, `ilustraciones.json`, `indice.ts`, `indice.test.ts`, `menu.ts`, `plan-semanal.json`, `portada.ts`, `siglas.json`
  - `evaluaciones/`: `inicial.json`
  - `materiales/`: `codificacion-trazabilidad.json`, `equipos-manutencion.json`, `operaciones-almacen.json`, `sga-datatec.json`
  - `modulo-1/tema-1-1/`: `tema.json`, `apartado-1.json`, `apartado-2.json`, `apartado-3.json`
  - `modulo-1/tema-1-2/`: `tema.json`, `apartado-1.json`
- `src/lib/`: `barajar.ts` (+test), `corregir.ts` (+test), `curso.ts` (+test), `datosPrueba.ts`, `desbloqueo.ts` (+test), `disposicionAuto.ts` (+test), `lineaTarjeta.ts` (+test), `misiones.ts` (+test), `modoProfesor.ts` (+test), `parecido.ts` (+test), `progreso.ts` (+test), `resaltar.ts` (+test), `seccionActual.ts` (+test), `siglas.ts` (+test), `tiempoLectura.ts` (+test), `validarCurso.ts` (+test), `validarTema.ts` (+test)
- `src/features/`:
  - `evaluacion/`: `CuestionarioPage.tsx`, `EvaluacionesPage.tsx`, `components/` (`Confeti.tsx`, `Cuestionario.tsx`, `Cuestionario.module.css`, `PreguntaPaso.tsx`, `ResultadoCuestionario.tsx`, `Resultado.module.css`)
  - `glosario/`: `GlosarioPage.tsx`, `GlosarioPage.module.css`
  - `materiales/`: `MaterialPage.tsx`, `MaterialesPage.tsx`, `MaterialesPage.module.css`
  - `mi-curso/`: `MiCursoPage.tsx`, `MiCursoPage.module.css`
  - `portada/`: `PortadaPage.tsx`, `PortadaPage.module.css`
  - `temario/`: `ApartadoPage.tsx`, `CierreTemaPage.tsx`, `PortadaTemaPage.tsx`, `TemarioPage.tsx`, `Tema.module.css`, `rutas.ts`, `hooks/` (`useAcceso.ts`, `useMarcarAlVer.ts`, `useMisiones.ts`, `useSeccionActual.ts`), `components/` (`Bloque.tsx`, `Bloque.module.css`, `Bloqueado.tsx`, `ConSiglas.tsx`, `FinApartado.tsx`, `Galeria.tsx`, `Galeria.module.css`, `IndiceLateral.tsx`, `Items.tsx`, `Items.module.css`, `NavApartados.tsx`, `Navegacion.module.css`, `SiglaPulsable.tsx`, `Tabla.tsx`, `TarjetasHorizontales.tsx`, `TarjetasHorizontales.module.css`, `TarjetasRepaso.tsx`, `TarjetasResumen.tsx`, `TarjetasResumen.module.css`, `Texto.tsx`, `arbol/`, `ilustraciones/`, `misiones/`, `profesor/`, `seccion/`)

## 🖼️ Árbol de `public/fotos/`
- `public/fotos/` (30 archivos `.jpg`): `bobinas-materia-prima.jpg`, `cadena-paso-1..6.jpg`, `estanterias-palets.jpg`, `fases-preparacion-pedidos.jpg`, `funcionalidades-sga.jpg`, `muelles-de-carga.jpg`, `operario-casco.jpg`, `operario-escalera.jpg` (sin uso), `pasillo-estanterias.jpg`, `proc-expedicion.jpg`, `proc-packing.jpg`, `proc-picking.jpg`, `proc-recepcion.jpg`, `proc-reposicion.jpg`, `proc-reserva.jpg`, `recoleccion-1-etiqueta.jpg`, `recoleccion-2-lectura.jpg`, `recoleccion-3-sistema.jpg`, `tipos-de-stock.jpg`, `viaje-1-carga.jpg`..`viaje-6-oficinas.jpg`.
- `public/fotos/escenas/` (9 archivos `.jpg`): `esc-almacen-aire-libre.jpg`, `esc-almacen-automatico.jpg`, `esc-almacen-automatizado.jpg`, `esc-almacen-convencional.jpg`, `esc-almacen-cubierto.jpg`, `esc-almacenaje-estanterias.jpg`, `esc-almacenaje-suelo.jpg`, `esc-por-que-revisar-estanteria.jpg`, `esc-trafico-antihorario.jpg`.
- `public/fotos/iconos/` (62 archivos `.png`, todos 256×256).
- `public/fotos/ilu/` (5 archivos `.png`): `almacen-edificio.png`, `almacen-expedir.png`, `almacen-guardar.png`, `almacen-manipular.png`, `almacen-recibir.png`.
- `public/fotos/mat/` (4 archivos `.jpg`): `codigo-ean.jpg`, `codigo-lpn.jpg`, `codigos-trazabilidad.jpg`, `sku-lupa.jpg`.
- `public/fotos/t1-2/` (29 archivos `.jpg`): `acc-parte-1..5`, `acceso-directo-nave.jpg`, `adaptacion-cenital.jpg`, `camiones-maniobra.jpg`, `clasificacion-pareja.jpg` (sin uso), `componentes-muelle-ext-int.jpg`, `control-acceso-camion.jpg`, `control-calidad-operario.jpg`, `equipo-revisando-pale.jpg`, `infra-accesos.jpg`, `infra-productividad-seguridad.jpg` (sin uso), `muelles-capacidad.jpg`, `muelles-factores.jpg` (sin uso), `muelles-flujo-ejemplos.jpg`, `muelles-manana.jpg`, `muelles-tarde.jpg`, `muelles-utilizacion.jpg`, `patio-camiones.jpg`, `picking-independiente.jpg`, `picking-integrado.jpg`, `rampa-claves-seguridad.jpg` (sin uso), `rampa-corte-lateral.jpg`, `rampa-regla-diseno.jpg`, `rampa-tijera-hidraulico.jpg`, `registro-entrada-portatil.jpg`.
- `public/fotos/t1-2/iconos/` (8 archivos `.png`): `distribucion.png`, `espacio.png`, `ideal.png`, `independiente.png`, `integrado.png`, `seguridad.png`, `ubicacion.png`, `velocidad.png`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
