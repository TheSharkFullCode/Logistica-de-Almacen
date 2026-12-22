// 📄 Resumen del curso: lo que hay que saber para entrar a trabajar en un almacén. Sale de los 8 temas de la web.
// Las siglas se explican solas al pulsarlas (ConSiglas).
export interface FichaResumen {
  id: string;
  emoji: string;
  titulo: string;
  /** Para qué te sirve en el trabajo. */
  paraQue: string;
  color: 'azul' | 'cian' | 'verde' | 'naranja' | 'rosa' | 'morado' | 'ambar' | 'rojo';
  temaId: string;
  /** true = es una secuencia y se numera. */
  pasos?: boolean;
  puntos?: { titulo: string; texto: string }[];
  tabla?: { columnas: string[]; filas: string[][] };
  clave: string;
}

export const RESUMEN: FichaResumen[] = [
  {
    id: 'almacen', emoji: '🏭', titulo: 'Qué es un almacén', paraQue: 'Entender por qué existe tu puesto.', color: 'azul', temaId: 't1-1',
    puntos: [
      { titulo: 'Definición', texto: 'Instalación preparada para recibir, guardar, manipular y enviar mercancía. No es solo un sitio con cajas.' },
      { titulo: 'Para qué sirve', texto: 'Ajusta lo que se fabrica a lo que se vende, junta y separa cargas, y añade valor: etiquetar, montar packs o embalar.' },
      { titulo: 'Qué se guarda', texto: 'Materias primas, productos en curso, producto terminado, mercaderías, otros aprovisionamientos y subproductos.' },
      { titulo: 'Dónde está', texto: 'Central, junto a la fábrica; regional, cerca de las tiendas; o de tránsito, donde el palé entra y sale.' },
      { titulo: 'Cómo es', texto: 'Convencional, con carretillas y pasillos anchos; automatizado, en gran altura; o automático.' },
      { titulo: 'De quién es', texto: 'En propiedad, en alquiler o en leasing, que es un alquiler largo con opción a compra.' },
    ],
    clave: 'Regla de oro: guardar lo mínimo, pero servir siempre a tiempo.',
  },
  {
    id: 'viaje', emoji: '🚚', titulo: 'El viaje de la mercancía', paraQue: 'Saber qué se hace en cada puesto y qué viene después.', color: 'naranja', temaId: 't2-2', pasos: true,
    puntos: [
      { titulo: 'Descarga', texto: 'El camión llega al muelle y se saca la mercancía.' },
      { titulo: 'Recepción y control', texto: 'Se cuenta, se mira la calidad y se compara con el albarán. Si algo no cuadra, se apunta y se avisa.' },
      { titulo: 'Registro', texto: 'Se da de alta en el SGA con su etiqueta. Desde ahí se puede seguir: es la trazabilidad.' },
      { titulo: 'Ubicación', texto: 'Se lleva a su hueco. Lo que más se mueve, cerca de la zona de picking.' },
      { titulo: 'Picking', texto: 'Se recoge lo que pide cada cliente.' },
      { titulo: 'Embalaje', texto: 'Se protege, se agrupa por destino y se etiqueta.' },
      { titulo: 'Expedición', texto: 'Se revisa el pedido y sus documentos, y se carga en el camión.' },
    ],
    clave: 'Picking prepara el pedido; expedición lo revisa y lo envía. No es lo mismo.',
  },
  {
    id: 'zonas', emoji: '🗺️', titulo: 'Las zonas y su distribución', paraQue: 'Moverte por la nave desde el primer día.', color: 'cian', temaId: 't1-2',
    puntos: [
      { titulo: 'Muelle', texto: 'Deja el suelo de la nave a la altura de la caja del camión.' },
      { titulo: 'Recepción', texto: 'Tiene tres áreas: control de calidad, clasificación y adaptación.' },
      { titulo: 'Almacenamiento', texto: 'En el suelo o en estanterías. Alta rotación, cerca; baja rotación, lejos.' },
      { titulo: 'Expedición', texto: 'Tiene otras tres: consolidación, embalaje y control de salidas.' },
      { titulo: 'En forma de U', texto: 'Entrada y salida en el mismo lado. Es la más habitual y comparte muelles.' },
      { titulo: 'Flujo directo', texto: 'Se entra por un lado y se sale por el otro. Va bien para el cross docking.' },
    ],
    clave: 'Cross docking: la mercancía llega y sale casi sin guardarse.',
  },
  {
    id: 'estanterias', emoji: '🏗️', titulo: 'Las estanterías', paraQue: 'Saber qué palé puedes coger y cuál sale primero.', color: 'morado', temaId: 't1-3',
    tabla: {
      columnas: ['Tipo', 'Cómo es', 'Qué sale primero'],
      filas: [
        ['Convencional', 'Llegas directo a cada palé', 'El que elijas'],
        ['Drive In', 'Compacta, se entra por un solo lado', 'Lo último (LIFO)'],
        ['Drive Through', 'Compacta, se entra por los dos lados', 'Lo primero (FIFO)'],
        ['Push-back', 'Cada palé empuja al anterior hacia atrás', 'Lo último (LIFO)'],
        ['Dinámica', 'Rodillos inclinados: el palé baja solo', 'Lo primero (FIFO)'],
      ],
    },
    puntos: [
      { titulo: 'Las que traen el producto', texto: 'AS/RS para palés; miniload, VML y carrusel para cajas. La máquina te lo acerca y tú no andas.' },
    ],
    clave: 'Una puerta, sale lo último. Dos puertas, sale lo primero.',
  },
  {
    id: 'pedidos', emoji: '🛒', titulo: 'Preparar pedidos (picking)', paraQue: 'Es la tarea más cara del almacén y donde más gente trabaja.', color: 'rosa', temaId: 't2-2',
    puntos: [
      { titulo: 'Individual', texto: 'Un pedido cada vez. No hay mezclas, pero andas más.' },
      { titulo: 'Por lotes', texto: 'Varios pedidos en un viaje. Es más rápido y hay más riesgo de error.' },
      { titulo: 'Por zonas', texto: 'El pedido pasa de una zona a otra hasta completarse.' },
      { titulo: 'Operario a producto', texto: 'Tú vas a la estantería con tu PDA.' },
      { titulo: 'Producto a operario', texto: 'La máquina te trae la caja a tu puesto.' },
      { titulo: 'Cómo ser bueno', texto: 'Lee bien el código, cuenta dos veces y no te saltes la confirmación en la PDA.' },
    ],
    clave: 'Siempre que se pueda, mover palés y cajas completas, no unidades sueltas.',
  },
  {
    id: 'stock', emoji: '📦', titulo: 'El stock', paraQue: 'Que no falte nada y que nada caduque.', color: 'verde', temaId: 't3-1',
    puntos: [
      { titulo: 'FIFO', texto: 'Sale primero lo más antiguo. Imprescindible con lo que caduca.' },
      { titulo: 'LIFO', texto: 'Sale primero lo último que entró. Para lo que no caduca.' },
      { titulo: 'ABC', texto: 'A: 15 % de los artículos y 70 % de las ventas. B: 25 % y 20 %. C: 60 % y 10 %.' },
      { titulo: 'Stock de seguridad', texto: 'El colchón por si el proveedor se retrasa o se vende más.' },
      { titulo: 'Rotura de stock', texto: 'Te lo piden y no lo tienes.' },
      { titulo: 'Obsoleto', texto: 'Ya no se puede vender: ha caducado o ha pasado de moda.' },
      { titulo: 'Frío', texto: 'Congelado, a menos de −18 °C. Refrigerado, entre 1 y 8 °C.' },
    ],
    clave: 'Cada artículo tiene su SKU: el código con el que la empresa lo identifica.',
  },
  {
    id: 'cuentas', emoji: '🧮', titulo: 'Las cuentas', paraQue: 'Para mozo casi no las usarás; para administrativo o encargado, sí.', color: 'ambar', temaId: 't3-1',
    tabla: {
      columnas: ['Qué calcula', 'Fórmula', 'Ejemplo'],
      filas: [
        ['Stock de seguridad', '(consumo máximo − medio) × días de entrega', '(60 − 50) × 5 = 50 unidades'],
        ['Punto de pedido: cuándo pedir', 'consumo medio × días de entrega + stock de seguridad', '50 × 5 + 50 = 300 unidades'],
        ['Wilson: cuánto pedir', '√(2 × demanda × coste de pedir / coste de guardar)', '√(2 × 20.000 × 32 / 2) = 800 unidades'],
        ['PMP: precio medio', 'valor total / unidades totales', '(100 × 10 € + 50 × 13 €) / 150 = 11 €'],
      ],
    },
    clave: 'Punto de pedido dice cuándo; Wilson dice cuánto.',
  },
  {
    id: 'indicadores', emoji: '📊', titulo: 'Los indicadores (KPI)', paraQue: 'Son los números con los que tu jefe mide el trabajo.', color: 'azul', temaId: 't3-1',
    tabla: {
      columnas: ['Indicador', 'Cómo sale', 'Ejemplo'],
      filas: [
        ['Rotación', 'ventas / inventario medio', '120.000 / 20.000 = 6 veces'],
        ['Duración del stock', 'inventario final / ventas medias × 30', '500 / 1.500 × 30 = 10 días'],
        ['Entregas a tiempo', 'pedidos a tiempo / pedidos totales', '95 / 100 = 95 %'],
        ['Proveedor (IRP)', '(compras + costes de sus fallos) / compras', '(10.000 + 500) / 10.000 = 1,05'],
      ],
    },
    clave: 'En el IRP lo mejor es 1: el proveedor no te ha costado nada de más.',
  },
  {
    id: 'costes', emoji: '💶', titulo: 'Los costes y los proveedores', paraQue: 'Entender por qué se cuida tanto el stock.', color: 'cian', temaId: 't2-1',
    puntos: [
      { titulo: 'Adquisición', texto: 'Lo que vale la mercancía más los gastos de traerla.' },
      { titulo: 'Renovación', texto: 'Lo que cuesta hacer cada pedido.' },
      { titulo: 'Posesión', texto: 'Lo que cuesta guardarla: espacio, luz, personal y seguros.' },
      { titulo: 'Rotura', texto: 'Lo que se pierde por no tenerla.' },
      { titulo: 'Oportunidad', texto: 'El dinero parado en cajas no se puede usar en otra cosa.' },
      { titulo: 'Elegir proveedor', texto: 'Se comparan precio, forma de pago, plazo y calidad.' },
    ],
    clave: 'Logística inversa: el camino de vuelta, como devoluciones y envases.',
  },
  {
    id: 'puestos', emoji: '👥', titulo: 'Los puestos', paraQue: 'Saber a qué oferta presentarte y a quién preguntar.', color: 'morado', temaId: 't3-2',
    puntos: [
      { titulo: 'Jefe de almacén', texto: 'Dirige y responde de todo.' },
      { titulo: 'Encargado', texto: 'Lleva a un grupo y sustituye al jefe.' },
      { titulo: 'Administrativo', texto: 'Albaranes, registros y facturas.' },
      { titulo: 'Controlador de recepción', texto: 'Compara lo que llega con el albarán.' },
      { titulo: 'Mozo o auxiliar', texto: 'Clasifica, cuenta, repone y prepara.' },
      { titulo: 'Carretillero', texto: 'Mueve y ubica los palés. Necesita formación específica.' },
    ],
    clave: 'Lo que más se valora: aprender rápido, ser preciso, resolver y pensar en el cliente.',
  },
  {
    id: 'programas', emoji: '💻', titulo: 'Los programas y los códigos', paraQue: 'Los verás en las ofertas de trabajo y en tu primer turno.', color: 'rosa', temaId: 't3-2',
    puntos: [
      { titulo: 'SGA (en inglés, WMS)', texto: 'Controla el almacén: qué hay, dónde está y qué toca hacer.' },
      { titulo: 'ERP', texto: 'Une toda la empresa: ventas, compras, almacén y contabilidad.' },
      { titulo: 'CRM', texto: 'Guarda la relación con cada cliente.' },
      { titulo: 'PDA', texto: 'El lector de mano. Aguanta golpes y registra cada movimiento.' },
      { titulo: 'EAN', texto: 'El código de barras del producto.' },
      { titulo: 'RFID', texto: 'Etiquetas que se leen por radio, sin apuntarles.' },
    ],
    clave: 'Si lo mueves, léelo con la PDA. Lo que no se registra, se pierde.',
  },
  {
    id: 'seguridad', emoji: '🦺', titulo: 'Seguridad', paraQue: 'Volver a casa entero. Y te lo van a preguntar.', color: 'rojo', temaId: 't3-3',
    puntos: [
      { titulo: 'Levantar una carga', texto: 'Acércate, dobla las rodillas, espalda recta, carga pegada y sube con las piernas. Para girar, mueve los pies.' },
      { titulo: 'Peso máximo', texto: '25 kg en general y 15 kg para proteger a la mayoría. Si pesa más, transpaleta o entre dos.' },
      { titulo: 'Tu derecho', texto: 'Puedes parar si hay un riesgo grave e inminente.' },
      { titulo: 'Tu obligación', texto: 'Usar los EPI, no anular protecciones y avisar de cualquier riesgo.' },
      { titulo: 'Ruido', texto: 'Desde 80 dB(A) te ofrecen protectores; desde 85 dB(A) son obligatorios.' },
      { titulo: 'Químicos', texto: 'Lee la etiqueta y la ficha de seguridad. No mezcles.' },
      { titulo: 'Evacuar', texto: 'Rápido, sin correr y sin volver atrás. Con humo, agachado.' },
    ],
    clave: 'Orden y limpieza: un sitio para cada cosa y cada cosa en su sitio.',
  },
  {
    id: 'ambiente', emoji: '♻️', titulo: 'Medio ambiente', paraQue: 'Separar bien es parte del trabajo diario.', color: 'verde', temaId: 't3-3', pasos: true,
    puntos: [
      { titulo: 'Prevenir', texto: 'Usar menos envases.' },
      { titulo: 'Reutilizar', texto: 'Palés y cajas, otra vez.' },
      { titulo: 'Reciclar', texto: 'Separar cartón, plástico, madera y metal.' },
      { titulo: 'Valorizar', texto: 'Sacar energía de lo que no se recicla.' },
      { titulo: 'Eliminar', texto: 'El vertedero, lo último.' },
    ],
    clave: 'Los residuos peligrosos no se mezclan nunca y los recoge un gestor autorizado.',
  },
];

/** 🎤 Preguntas para practicar antes de una entrevista. */
export const ENTREVISTA = [
  { pregunta: '¿Qué es FIFO y cuándo lo usarías?', respuesta: 'Sale primero lo que antes entró. Con todo lo que caduca: alimentos, medicinas o cosmética.' },
  { pregunta: 'Llega un camión. ¿Qué haces?', respuesta: 'Descargo, cuento, reviso el estado y lo comparo con el albarán. Si falta algo o está roto, lo anoto y aviso antes de firmar.' },
  { pregunta: '¿Qué es el picking?', respuesta: 'Recoger de las estanterías lo que pide cada cliente. Lo importante es no equivocarse de artículo ni de cantidad.' },
  { pregunta: '¿Cómo levantas una caja pesada?', respuesta: 'Rodillas dobladas, espalda recta y carga pegada al cuerpo. Si pasa de 25 kg, uso una transpaleta o pido ayuda.' },
  { pregunta: '¿Has usado un SGA?', respuesta: 'Sé para qué sirve: dice dónde está cada cosa y qué hacer. Con la PDA confirmo cada movimiento para que el stock sea real.' },
  { pregunta: 'Ves aceite en un pasillo. ¿Qué haces?', respuesta: 'Paro el paso, lo señalizo, aviso y me aseguro de que se limpia. Aunque no sea mi zona.' },
  { pregunta: '¿Dónde pondrías lo que más se vende?', respuesta: 'Cerca del picking y de los muelles, a una altura cómoda. Son los artículos A: se mueven todo el día.' },
  { pregunta: 'La PDA dice que hay 10 y tú ves 8. ¿Qué haces?', respuesta: 'Vuelvo a contar, miro si están en otro hueco y aviso para corregir el stock. No lo dejo pasar.' },
];
