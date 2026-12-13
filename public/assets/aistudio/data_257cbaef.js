const STORAGE_KEY = 'fm24_coach_suite_v6';
const SESSION_USER_KEY = 'tactiq_active_user_id_v1';
const TODAY = '2026-12-09';

// ===== ROLES Y PERMISOS DE ACCESO (1 ÚNICO ADMINISTRADOR: DT) =====
const ROLE_PERMISSIONS = {
  'DT':               { readOnly: false, isPlayer: false, canManageAccounts: true,  label: 'DT' },
  'Ayudante Técnico': { readOnly: false, isPlayer: false, canManageAccounts: false, label: 'Ayudante Técnico' },
  'Preparador Físico':{ readOnly: false, isPlayer: false, canManageAccounts: false, label: 'Preparador Físico' },
  'Kinesiólogo':      { readOnly: false, isPlayer: false, canManageAccounts: false, label: 'Kinesiólogo' },
  'Presidente':       { readOnly: true,  isPlayer: false, canManageAccounts: false, label: 'Presidente' },
  'Directivo':        { readOnly: true,  isPlayer: false, canManageAccounts: false, label: 'Directivo' },
  'Jugador':          { readOnly: true,  isPlayer: true,  canManageAccounts: false, label: 'Jugador' }
};

function createDefaultAccounts() {
  return [
    { id: 'acc_dt',   fullName: 'Manuel Pellegrini', role: 'DT',                playerId: null, password: '1902', active: true },
    { id: 'acc_ay',   fullName: 'Carlos Méndez',     role: 'Ayudante Técnico',  playerId: null, password: '1902', active: true },
    { id: 'acc_pf',   fullName: 'Sofía Vargas',      role: 'Preparador Físico', playerId: null, password: '1902', active: true },
    { id: 'acc_kn',   fullName: 'Marcos Videla',     role: 'Kinesiólogo',       playerId: null, password: '1902', active: true },
    { id: 'acc_pr',   fullName: 'Florentino Pérez',  role: 'Presidente',        playerId: null, password: '1902', active: true },
    { id: 'acc_dr',   fullName: 'José Ángel',        role: 'Directivo',         playerId: null, password: '1902', active: true },
    { id: 'acc_p101', fullName: 'Tomás Martinelli',  role: 'Jugador',           playerId: 101,  password: '1902', active: true },
    { id: 'acc_p111', fullName: 'Carlos Espí',       role: 'Jugador',           playerId: 111,  password: '1902', active: true }
  ];
}

// ===== CATÁLOGO DE POSICIONES SUBDIVIDIDAS (16 ZONAS) =====
const POSITIONS_CATALOG = [
  { code: 'POR_C', short: 'POR (C)', label: 'Portero (Centro)', line: 'POR', side: 'C', cat: 'GK', coord: { x: 10, y: 50 } },
  { code: 'DF_D',  short: 'DF (D)',  label: 'Defensa (Derecha)', line: 'DEF', side: 'D', cat: 'DF_LAT', coord: { x: 24, y: 80 } },
  { code: 'DF_I',  short: 'DF (I)',  label: 'Defensa (Izquierda)', line: 'DEF', side: 'I', cat: 'DF_LAT', coord: { x: 24, y: 20 } },
  { code: 'DF_C',  short: 'DF (C)',  label: 'Defensa (Centro)', line: 'DEF', side: 'C', cat: 'CB', coord: { x: 24, y: 50 } },
  { code: 'CR_D',  short: 'CR (D)',  label: 'Carrilero (Derecha)', line: 'DEF', side: 'D', cat: 'WB', coord: { x: 37, y: 83 } },
  { code: 'CR_I',  short: 'CR (I)',  label: 'Carrilero (Izquierda)', line: 'DEF', side: 'I', cat: 'WB', coord: { x: 37, y: 17 } },
  { code: 'MCD_D', short: 'MCD (D)', label: 'Mediocentro (Derecha)', line: 'MED', side: 'D', cat: 'DM', coord: { x: 43, y: 69 } },
  { code: 'MCD_I', short: 'MCD (I)', label: 'Mediocentro (Izquierda)', line: 'MED', side: 'I', cat: 'DM', coord: { x: 43, y: 31 } },
  { code: 'MCD_C', short: 'MCD (C)', label: 'Mediocentro (Centro)', line: 'MED', side: 'C', cat: 'DM', coord: { x: 43, y: 50 } },
  { code: 'MC_D',  short: 'MC (D)',  label: 'Centrocampista (Derecha)', line: 'MED', side: 'D', cat: 'CM', coord: { x: 58, y: 74 } },
  { code: 'MC_I',  short: 'MC (I)',  label: 'Centrocampista (Izquierda)', line: 'MED', side: 'I', cat: 'CM', coord: { x: 58, y: 26 } },
  { code: 'MC_C',  short: 'MC (C)',  label: 'Centrocampista (Centro)', line: 'MED', side: 'C', cat: 'CM', coord: { x: 58, y: 50 } },
  { code: 'MP_D',  short: 'MP (D)',  label: 'Mediapunta (Derecha)', line: 'DEL', side: 'D', cat: 'AM_W', coord: { x: 75, y: 80 } },
  { code: 'MP_I',  short: 'MP (I)',  label: 'Mediapunta (Izquierda)', line: 'DEL', side: 'I', cat: 'AM_W', coord: { x: 75, y: 20 } },
  { code: 'MP_C',  short: 'MP (C)',  label: 'Mediapunta (Centro)', line: 'DEL', side: 'C', cat: 'AM_C', coord: { x: 74, y: 50 } },
  { code: 'DL_C',  short: 'DL (C)',  label: 'Delantero (Centro)', line: 'DEL', side: 'C', cat: 'ST', coord: { x: 89, y: 50 } }
];

// ===== CATÁLOGO DE 12 ZONAS NORMALIZADAS PARA ANÁLISIS EN VIVO Y MAPA DE CALOR =====
const ANALYSIS_ZONES = [
  { id: 'z_1_1', label: 'Salida Izquierda',    short: 'Sal. Izq',    third: 'Defensivo',    lane: 'Izquierda' },
  { id: 'z_1_2', label: 'Construcción Izq.',   short: 'Con. Izq',    third: 'Medio Propio', lane: 'Izquierda' },
  { id: 'z_1_3', label: 'Creación Izquierda',  short: 'Cre. Izq',    third: 'Medio Rival',  lane: 'Izquierda' },
  { id: 'z_1_4', label: 'Finalización Izq.',   short: 'Fin. Izq',    third: 'Ofensivo',     lane: 'Izquierda' },
  { id: 'z_2_1', label: 'Área / Salida Cen.',  short: 'Área Propia', third: 'Defensivo',    lane: 'Centro' },
  { id: 'z_2_2', label: 'Base / Pivote Cen.',  short: 'Base Cen.',   third: 'Medio Propio', lane: 'Centro' },
  { id: 'z_2_3', label: 'Mediapunta Central',  short: 'Mediapunta',  third: 'Medio Rival',  lane: 'Centro' },
  { id: 'z_2_4', label: 'Área Rival / Remate', short: 'Área Rival',  third: 'Ofensivo',     lane: 'Centro' },
  { id: 'z_3_1', label: 'Salida Derecha',      short: 'Sal. Der',    third: 'Defensivo',    lane: 'Derecha' },
  { id: 'z_3_2', label: 'Construcción Der.',   short: 'Con. Der',    third: 'Medio Propio', lane: 'Derecha' },
  { id: 'z_3_3', label: 'Creación Derecha',    short: 'Cre. Der',    third: 'Medio Rival',  lane: 'Derecha' },
  { id: 'z_3_4', label: 'Finalización Der.',   short: 'Fin. Der',    third: 'Ofensivo',     lane: 'Derecha' }
];

// ===== ROLES CON BALÓN (CP) =====
const ROLES_IN_POSSESSION = {
  GK: [
    { name: 'Portero (GK)', abbr: 'POR', desc: 'Distribuye en corto o medio alcance de forma segura y equilibrada.' },
    { name: 'Portero con toque (BPGK)', abbr: 'PJP', desc: 'Actúa como hombre libre en salida, atrae presión rival y busca pases progresivos.' },
    { name: 'Portero práctico (NNGK)', abbr: 'PPR', desc: 'Despeja en largo sin asumir riesgos ante presión alta.' }
  ],
  CB: [
    { name: 'Defensa central (CB)', abbr: 'DFC', desc: 'Circulación limpia y segura sin aventurarse en exceso.' },
    { name: 'Central con toque (BPCB)', abbr: 'CCT', desc: 'Conduce hacia adelante y filtra pases verticales rompiendo líneas.' },
    { name: 'Central práctico (NNCB)', abbr: 'CPR', desc: 'Prioriza despejar rápido y evitar pérdidas en zonas sensibles.' },
    { name: 'Central adelantado (ACB)', abbr: 'CAD', desc: 'Avanza a la zona de mediocentros para generar superioridad.' }
  ],
  DF_LAT: (side) => {
    const dir = side === 'I' ? 'Izquierda' : 'Derecha', opp = side === 'I' ? 'izquierdo' : 'derecho', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: `Lateral — ${dir}`, abbr: 'LAT', desc: `Ofrece apoyo por banda ${band} manteniendo equilibrio posicional.` },
      { name: `Lateral interior — ${dir}`, abbr: 'LAI', desc: `Se cierra por dentro como tercer central ${opp} en salida de balón.` },
      { name: `Central abierto — ${dir}`, abbr: 'CAB', desc: `En línea de 3, se abre por la ${band} y se proyecta por el carril exterior.` },
      { name: `Defensa central (CB) — ${dir}`, abbr: 'DFC', desc: `Circulación limpia y segura sin aventurarse en exceso.` },
      { name: `Central con toque (BPCB) — ${dir}`, abbr: 'CCT', desc: `Conduce hacia adelante y filtra pases verticales rompiendo líneas.` },
      { name: `Central práctico (NNCB) — ${dir}`, abbr: 'CPR', desc: `Prioriza despejar rápido y evitar pérdidas en zonas sensibles.` }
    ];
  },
  WB: (side) => {
    const dir = side === 'I' ? 'Izquierda' : 'Derecha', opp = side === 'I' ? 'izquierdo' : 'derecho', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: `Carrilero — ${dir}`, abbr: 'CRR', desc: `Sube constantemente por el carril ${opp} para dar amplitud y centrar.` },
      { name: `Carrilero inverso — ${dir}`, abbr: 'CRI', desc: `Se mete hacia el mediocampo desde la ${band} para asociarse por dentro.` },
      { name: `Carrilero adelantado — ${dir}`, abbr: 'LOA', desc: `Actúa casi como extremo por la ${band} con alta proyección ofensiva.` },
      { name: `Carrilero organizador — ${dir}`, abbr: 'CRO', desc: `Genera juego desde la banda ${band} con centros tempranos, diagonales y pases filtrados.` },
      { name: `Lateral — ${dir}`, abbr: 'LAT', desc: `Ofrece apoyo por banda ${band} manteniendo equilibrio posicional.` },
      { name: `Lateral interior — ${dir}`, abbr: 'LAI', desc: `Se cierra por dentro como tercer central ${opp} en salida de balón.` }
    ];
  },
  MID: (side) => {
    const dir = side === 'I' ? 'Izquierda' : side === 'D' ? 'Derecha' : 'Centro';
    const list = [
      { name: `Mediocentro / Centrocampista (${dir})`, abbr: 'MC', desc: 'Apoyo posicional equilibrado para conectar defensa y ataque.' },
      { name: `Pivote organizador (DLP) (${dir})`, abbr: 'PVO', desc: 'Se ofrece en la base para marcar el ritmo y distribuir en corto y largo.' },
      { name: `Organizador de mediocampo (${dir})`, abbr: 'OM', desc: 'Sube con el balón, pide apoyos constantes y filtra pases ofensivos.' },
      { name: `Todocampista (Box-to-Box) (${dir})`, abbr: 'CTD', desc: 'Recorre área a área aportando volumen, conducción y llegada a segunda línea.' },
      { name: `Organizador todoterreno (${dir})`, abbr: 'CO', desc: 'Se mueve libremente por la medular pidiendo el balón y creando juego.' }
    ];
    if (side === 'C') list.splice(2, 0, { name: 'Medio cierre (Halfback) (Centro)', abbr: 'MCI', desc: 'Se incrusta entre centrales formando línea de 3 en la salida.' });
    else {
      const adj = side === 'I' ? 'izquierdo' : 'derecho';
      list.push(
        { name: `Centrocampista abierto — ${dir}`, abbr: 'CAB', desc: `Cubre el pasillo exterior/interior ${adj} dando equilibrio.` },
        { name: `Centrocampista de pasillo — ${dir}`, abbr: 'CPA', desc: `Ataca el espacio intermedio ${adj} entre lateral y central rival.` }
      );
    }
    return list;
  },
  AM_W: (side) => {
    const dir = side === 'I' ? 'Izquierda' : 'Derecha', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: `Extremo — ${dir}`, abbr: 'EXT', desc: `Mantiene amplitud pegado a la banda ${band}, encara y busca centrar.` },
      { name: `Extremo interior — ${dir}`, abbr: 'EXI', desc: `Parte desde la ${band} y recorta hacia dentro liberando el carril.` },
      { name: `Extremo organizador — ${dir}`, abbr: 'EXO', desc: `Se cierra desde la ${band} para crear juego y filtrar el último pase.` },
      { name: `Delantero interior — ${dir}`, abbr: 'DLI', desc: `Busca diagonales agresivas hacia el área desde la ${band} para finalizar.` },
      { name: `Delantero de pasillo — ${dir}`, abbr: 'EPD', desc: `Ataca espacios libres en el área desde la ${band} sin intervenir tanto en la creación.` }
    ];
  },
  AM_C: [
    { name: 'Mediapunta (AM) (Centro)', abbr: 'MP', desc: 'Se ubica entre líneas para enlazar mediocentros y delanteros.' },
    { name: 'Rol libre (Free Role) (Centro)', abbr: 'LIB', desc: 'Libertad de movimiento para buscar balón y generar ventajas.' },
    { name: 'Delantero sorpresa (Shadow Striker)', abbr: 'DLS', desc: 'Llega con fuerza al área aprovechando los espacios que libera el punta.' }
  ],
  ST: [
    { name: 'Delantero centro (CF)', abbr: 'DLC', desc: 'Referencia integral: combina apoyos, juego de espaldas y desmarques.' },
    { name: 'Ariete (Poacher)', abbr: 'ARI', desc: 'Juega al límite del fuera de juego enfocado en rematar dentro del área.' },
    { name: 'Delantero de ruptura central', abbr: 'DRU', desc: 'Ataca continuamente el espacio a la espalda de los centrales por el carril central.' },
    { name: 'Delantero de ruptura — Izquierda', abbr: 'DRI', desc: 'Cae hacia el canal izquierdo para estirar la defensa y atacar el espacio.' },
    { name: 'Delantero de ruptura — Derecha', abbr: 'DRD', desc: 'Cae hacia el canal derecho para estirar la defensa y atacar el espacio.' },
    { name: 'Falso 9 (False 9)', abbr: 'F9', desc: 'Retrocede a zonas intermedias para atraer centrales y generar superioridad interior.' },
    { name: 'Delantero objetivo (Target Forward)', abbr: 'DOB', desc: 'Fija centrales, disputa balones largos y descarga de cara.' }
  ]
};

// ===== ROLES SIN BALÓN (SP) =====
const ROLES_OUT_OF_POSSESSION = {
  GK: [
    { name: 'Portero (GK)', abbr: 'POR', desc: 'Defensa estándar de portería y salidas controladas.' },
    { name: 'Portero cierre (SK)', abbr: 'PCI', desc: 'Adelanta su posición para cortar balones largos a la espalda defensiva.' },
    { name: 'Portero de línea (LHGK)', abbr: 'PLI', desc: 'Permanece cerca de la línea de gol para responder en bloques bajos.' }
  ],
  CB: [
    { name: 'Defensa central (CB)', abbr: 'DFC', desc: 'Mantiene la alineación y defiende su zona con equilibrio.' },
    { name: 'Central marcador / agresivo', abbr: 'CMA', desc: 'Salta de la línea para presionar y chocar con el rival que recibe.' },
    { name: 'Central de cobertura', abbr: 'CC', desc: 'Retrocede unos metros para vigilar la espalda de centrales que saltan.' }
  ],
  DF_LAT: (side) => {
    const dir = side === 'I' ? 'Izquierda' : 'Derecha', opp = side === 'I' ? 'izquierdo' : 'derecho', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: `Lateral — ${dir}`, abbr: 'LAT', desc: `Defiende el sector ${opp} manteniendo la estructura defensiva.` },
      { name: `Lateral de contención — ${dir}`, abbr: 'LCO', desc: `Prioriza conservar la posición en el costado ${opp} antes que saltar a presionar.` },
      { name: `Lateral presionante — ${dir}`, abbr: 'LPR', desc: `Salta alto por la ${band} para encimar al portador o extremo rival.` },
      { name: `Central de cobertura — ${dir}`, abbr: 'CC', desc: `En línea de 3, cierra hacia el sector ${opp} para cubrir la espalda.` },
      { name: `Central marcador — ${dir}`, abbr: 'CMA', desc: `En línea de 3, salta agresivamente a presionar hacia el lado ${opp}.` },
      { name: `Defensa central (CB) — ${dir}`, abbr: 'DFC', desc: `Mantiene la alineación y defiende su zona con equilibrio.` }
    ];
  },
  WB: (side) => {
    const dir = side === 'I' ? 'Izquierda' : 'Derecha', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: `Carrilero de contención — ${dir}`, abbr: 'CCO', desc: `Repliega rápido a la línea defensiva ${band} en bloque medio o bajo.` },
      { name: `Carrilero presionante — ${dir}`, abbr: 'CPR', desc: `Presiona arriba por la banda ${band} para dificultar la salida rival.` },
      { name: `Lateral de contención — ${dir}`, abbr: 'LCO', desc: `Prioriza conservar la posición en el costado ${band}.` },
      { name: `Lateral presionante — ${dir}`, abbr: 'LPR', desc: `Salta alto por la ${band} para encimar al portador rival.` }
    ];
  },
  MID: (side) => {
    const dir = side === 'I' ? 'Izquierda' : side === 'D' ? 'Derecha' : 'Centro';
    const list = [
      { name: `Mediocentro / Centrocampista (${dir})`, abbr: 'MC', desc: 'Cubre su carril y bascula de forma equilibrada.' },
      { name: `Mediocentro de pantalla (Screening) (${dir})`, abbr: 'MCC', desc: 'Protege el frontal del área y corta líneas de pase sin salir de zona.' },
      { name: `Mediocentro presionante (Pressing) (${dir})`, abbr: 'MCP', desc: 'Salta hacia adelante con intensidad para recuperar en presión alta.' },
      { name: `Centrocampista interceptor (Stopping CM) (${dir})`, abbr: 'CIN', desc: 'Baja a la zona de pivote para frenar recepciones rivales entre líneas.' }
    ];
    if (side === 'C') list.splice(3, 0, { name: 'Mediocentro que se incrusta (Dropping DM) (Centro)', abbr: 'MIC', desc: 'En bloque bajo se mete entre centrales para reforzar el área.' });
    else {
      const adj = side === 'I' ? 'izquierdo' : 'derecho';
      list.push({ name: `Medio de cobertura — ${dir}`, abbr: 'MCO', desc: `Bascula hacia el sector ${adj} para cubrir subidas del lateral ${adj}.` });
    }
    return list;
  },
  AM_W: (side) => {
    const dir = side === 'I' ? 'Izquierda' : 'Derecha', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: `Extremo / MP de seguimiento — ${dir}`, abbr: 'EXM', desc: `Repliega por la banda ${band} para ayudar al lateral y cerrar líneas.` },
      { name: `Extremo / MP estándar — ${dir}`, abbr: 'EXS', desc: `Mantiene altura media en la ${band} para presionar salida rival.` },
      { name: `Desmarque abierto — ${dir}`, abbr: 'DAB', desc: `Se queda descolgado en banda ${band} al perder el balón para lanzar contras.` },
      { name: `Desmarque interior — ${dir}`, abbr: 'DIN', desc: `Se mantiene arriba cerrándose hacia el carril central desde la ${band}.` }
    ];
  },
  AM_C: [
    { name: 'Desmarque central (AM) (Centro)', abbr: 'DCE', desc: 'Queda libre por el centro a espaldas de los medios rivales.' },
    { name: 'Desmarque a bandas (AM) (Izq. / Der.)', abbr: 'DBA', desc: 'Se abre hacia los costados libres al robar para iniciar transiciones.' },
    { name: 'Mediocentro presionante (Pressing)', abbr: 'MCP', desc: 'Acosa la salida rival entre líneas y presiona tras pérdida.' }
  ],
  ST: [
    { name: 'Delantero centro (CF)', abbr: 'DLC', desc: 'Presión equilibrada sobre los centrales y salida rival.' },
    { name: 'Delantero de seguimiento (Tracking CF)', abbr: 'DCM', desc: 'Acosa intensamente la salida rival y baja a tapar al pivote.' },
    { name: 'Referencia de contra central', abbr: 'RCC', desc: 'Permanece adelantado en el carril central buscando ganar la espalda.' },
    { name: 'Referencia de contra — Izquierda', abbr: 'RCI', desc: 'En bloque bajo cae hacia el sector izquierdo para recibir al espacio.' },
    { name: 'Referencia de contra — Derecha', abbr: 'RCD', desc: 'En bloque bajo cae hacia el sector derecho para recibir al espacio.' }
  ]
};

function getRolesForPos(posCode, mode) {
  const def = POSITIONS_CATALOG.find(p => p.code === posCode) || POSITIONS_CATALOG[8];
  const src = mode === 'cp' ? ROLES_IN_POSSESSION : ROLES_OUT_OF_POSSESSION;
  if (def.cat === 'GK') return src.GK;
  if (def.cat === 'CB') return src.CB;
  if (def.cat === 'DF_LAT') return src.DF_LAT(def.side);
  if (def.cat === 'WB') return src.WB(def.side);
  if (def.cat === 'DM' || def.cat === 'CM') return src.MID(def.side);
  if (def.cat === 'AM_W') return src.AM_W(def.side);
  if (def.cat === 'AM_C') return src.AM_C;
  return src.ST;
}

function getPosObj(code) { return POSITIONS_CATALOG.find(p => p.code === code) || POSITIONS_CATALOG[8]; }

function getRoleAbbr(posCode, roleName, mode) {
  const found = getRolesForPos(posCode, mode).find(r => r.name === roleName);
  return found ? found.abbr : roleName.slice(0, 3).toUpperCase();
}

function gridToPosCode(row, col) {
  if (row === 5) return 'POR_C';
  if (row === 4) return col === 0 ? 'DF_I' : col === 4 ? 'DF_D' : 'DF_C';
  if (row === 3) {
    if (col === 0) return 'CR_I';
    if (col === 4) return 'CR_D';
    if (col === 1) return 'MCD_I';
    if (col === 3) return 'MCD_D';
    return 'MCD_C';
  }
  if (row === 2) return col === 0 ? 'MC_I' : col === 4 ? 'MC_D' : col === 1 ? 'MC_I' : col === 3 ? 'MC_D' : 'MC_C';
  if (row === 1) return col === 0 ? 'MP_I' : col === 4 ? 'MP_D' : 'MP_C';
  return 'DL_C';
}

const FORMATION_PRESETS = {
  '4-3-3': {
    slots: [
      { row: 5, col: 2, pos: 'POR_C' },
      { row: 4, col: 1, pos: 'DF_C' }, { row: 4, col: 3, pos: 'DF_C' },
      { row: 3, col: 0, pos: 'CR_I' }, { row: 3, col: 4, pos: 'CR_D' },
      { row: 3, col: 2, pos: 'MCD_C' },
      { row: 2, col: 1, pos: 'MC_C' }, { row: 2, col: 3, pos: 'MC_C' },
      { row: 1, col: 0, pos: 'MP_I' }, { row: 1, col: 4, pos: 'MP_D' },
      { row: 0, col: 2, pos: 'DL_C' }
    ]
  },
  '4-1-4-1': {
    slots: [
      { row: 5, col: 2, pos: 'POR_C' },
      { row: 4, col: 1, pos: 'DF_C' }, { row: 4, col: 3, pos: 'DF_C' },
      { row: 4, col: 0, pos: 'DF_I' }, { row: 4, col: 4, pos: 'DF_D' },
      { row: 3, col: 2, pos: 'MCD_C' },
      { row: 2, col: 1, pos: 'MC_C' }, { row: 2, col: 3, pos: 'MC_C' },
      { row: 1, col: 0, pos: 'MP_I' }, { row: 1, col: 4, pos: 'MP_D' },
      { row: 0, col: 2, pos: 'DL_C' }
    ]
  }
};

const ATTR_SCHEMA = {
  tecnico: ['Cabeceo', 'Centros', 'Control', 'Entradas', 'Marcaje', 'Pases', 'Penaltis', 'Regate', 'Remate', 'Saques largos', 'Técnica', 'Tiros lejanos', 'Tiros libres'],
  mental: ['Agresividad', 'Anticipación', 'Colocación', 'Concentración', 'Decisiones', 'Desmarques', 'Determinación', 'Juego en equipo', 'Liderazgo', 'Sacrificio', 'Serenidad', 'Talento', 'Valentía', 'Visión'],
  fisico: ['Aceleración', 'Agilidad', 'Alcance de salto', 'Equilibrio', 'Fuerza', 'Recup. física', 'Resistencia', 'Velocidad']
};

const KEY_ATTRS_BY_LINE = {
  POR: ['Alcance de salto', 'Agilidad', 'Anticipación', 'Colocación', 'Concentración', 'Decisiones', 'Serenidad'],
  DEF: ['Cabeceo', 'Entradas', 'Marcaje', 'Anticipación', 'Colocación', 'Concentración', 'Decisiones', 'Fuerza', 'Alcance de salto'],
  MED: ['Control', 'Entradas', 'Pases', 'Técnica', 'Anticipación', 'Colocación', 'Decisiones', 'Juego en equipo', 'Sacrificio', 'Serenidad', 'Visión', 'Equilibrio'],
  DEL: ['Cabeceo', 'Control', 'Regate', 'Remate', 'Anticipación', 'Desmarques', 'Serenidad', 'Aceleración', 'Velocidad']
};

function escapeHtml(str) { return String(str ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
function showToast(text) { const t = document.getElementById('toast'); t.textContent = text; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2800); }
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function makeAvatar(name = 'FI', number = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  const initials = parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : (parts[0] ? parts[0].slice(0, 2).toUpperCase() : 'FI');
  const numTag = number ? `#${number}` : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="176" viewBox="0 0 160 176" data-fi-avatar="v1">
    <rect width="160" height="176" fill="#f3f5f8"/>
    <rect x="0" y="0" width="160" height="5" fill="#c58f24"/>
    <circle cx="80" cy="64" r="26" fill="#0B0D11" stroke="#c58f24" stroke-width="2.2"/>
    <path d="M28 164 C32 122, 54 108, 80 108 C106 108, 128 122, 132 164" fill="#0B0D11"/>
    <path d="M58 110 L80 130 L102 110" fill="none" stroke="#f3d27a" stroke-width="2.5" stroke-linejoin="round"/>
    <text x="80" y="70" text-anchor="middle" fill="#f3d27a" font-family="Chakra Petch, Plus Jakarta Sans, Arial, sans-serif" font-size="18" font-weight="700">${initials}</text>
    <text x="80" y="156" text-anchor="middle" fill="#f3d27a" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="700">${numTag}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// ===== CATÁLOGO CIENTÍFICO, TESTS PROGRAMADOS, PRUEBAS FÍSICAS Y CLASIFICACIÓN CLÍNICA =====
const MEDICAL_INSTRUMENTS = [
  { key: 'hooper',  name: 'Índice de Hooper',            measures: 'Sueño, fatiga, estrés y dolor muscular (DOMS)', scale: '1 a 7 por ítem (suma 4–28)',         when: '~30 min antes de entrenar', ref: 'Hooper y Mackinnon (1995)' },
  { key: 'tqr',     name: 'TQR (Total Quality Recovery)', measures: 'Recuperación percibida global',               scale: '6 a 20 (13+ = recuperación adecuada)', when: 'Antes de la primera sesión', ref: 'Kenttä y Hassmén (1998)' },
  { key: 'srpe',    name: 's-RPE (Borg CR-10 modificada)', measures: 'Intensidad global y carga interna',           scale: '0 a 10 × minutos = UA',              when: '~15–30 min después',         ref: 'Foster et al. (2001)' },
  { key: 'restq36', name: 'RESTQ-Sport-36',              measures: 'Estrés y recuperación (general y deportiva)', scale: '36 ítems (12 escalas)',             when: 'Semanal o quincenal',        ref: 'Kellmann y Kallus (2016)' }
];

const RESTQ_SCALES = {
  stress:   ['Estrés General', 'Estrés Emocional', 'Estrés Social', 'Conflictos / Presión', 'Fatiga', 'Falta de Energía / Lesiones'],
  recovery: ['Éxito Deportivo', 'Recuperación Social', 'Recuperación Física', 'Bienestar General', 'Calidad de Sueño', 'Autorregulación y Eficacia']
};

const CLINICAL_STATUS_META = {
  'Óptimo': {
    cls: 'ms-Optimo', cardCls: '', label: 'Óptimo',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="8.5 12.5 11 15 15.5 9.5"></polyline></svg>`
  },
  'Molestia': {
    cls: 'ms-Molestia', cardCls: 'is-Molestia', label: 'Molestia',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M8 12h2l1.5-3 2 6 1.5-3H17"></path></svg>`
  },
  'Sobrecarga': {
    cls: 'ms-Sobrecarga', cardCls: 'is-Sobrecarga', label: 'Sobrecarga',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
  },
  'Probable Lesión': {
    cls: 'ms-Probable', cardCls: 'is-Probable', label: 'Probable Lesión',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="11.5"></line><line x1="11" y1="14" x2="11.01" y2="14"></line></svg>`
  },
  'Lesión': {
    cls: 'ms-Lesion', cardCls: 'is-Lesion', label: 'Lesión',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>`
  }
};

function getClinicalStatusMeta(status) { return CLINICAL_STATUS_META[status] || CLINICAL_STATUS_META['Óptimo']; }

function renderMedStatusBadgeHtml(status) {
  const m = getClinicalStatusMeta(status);
  return `<span class="med-status-badge ${m.cls}" title="${escapeHtml(m.label)}">${m.svg}<span>${escapeHtml(m.label)}</span></span>`;
}

function renderMedIconOnlyHtml(p) {
  const status = p?.clinicalStatus || 'Óptimo';
  if (status === 'Óptimo') return '';
  const m = getClinicalStatusMeta(status);
  const tip = p?.injuryData?.diagnosis ? `${status}: ${p.injuryData.diagnosis}` : status;
  return `<span class="med-icon-tag ${m.cls}" title="${escapeHtml(tip)}">${m.svg}</span>`;
}

function ensurePlayerMedicalData(p) {
  if (!p) return;
  if (!p.clinicalStatus) {
    if (p.id === 112) p.clinicalStatus = 'Lesión';
    else if (p.id === 108) p.clinicalStatus = 'Sobrecarga';
    else p.clinicalStatus = 'Óptimo';
  }
  if (!p.injuryData) {
    if (p.id === 112) {
      p.injuryData = {
        diagnosis: 'Esguince lateral tobillo derecho (Grado I)', severity: 'Leve',
        startDate: '2026-12-06', daysOut: 11, returnDate: '2026-12-17',
        notes: 'Sin impacto ni cambios de dirección bruscos. Trabajo progresivo en kinesiología.'
      };
      if (!p.availability || p.availability.status === 'Disponible') {
        p.availability = { status: 'No disponible', reason: 'Lesión', until: '2026-12-17', note: p.injuryData.diagnosis };
      }
      if (p.medical) p.medical.status = 'Lesionado';
    } else if (p.id === 108) {
      p.injuryData = {
        diagnosis: 'Sobrecarga en gemelo izquierdo', severity: 'Leve',
        startDate: '2026-12-08', daysOut: 3, returnDate: '2026-12-11',
        notes: 'Regular volumen en espacios reducidos.'
      };
      if (p.medical && p.medical.status === 'Apto') p.medical.status = 'Precaución';
    } else {
      p.injuryData = { diagnosis: '', severity: 'Leve', startDate: TODAY, daysOut: 0, returnDate: '', notes: '' };
    }
  }
  if (!p.medicalAssessments) {
    p.medicalAssessments = { hooper: [], tqr: [], srpe: [], restq36: [] };
    if (p.id === 108) {
      p.medicalAssessments.hooper.push({ id: 'hp_108', date: TODAY, time: '09:00', sleep: 4, fatigue: 5, stress: 3, doms: 6, total: 18 });
      p.medicalAssessments.srpe.push({ id: 'rp_108', date: '2026-12-08', time: '11:30', rpe: 8, minutes: 75, ua: 600 });
    }
    if (p.id === 111 || p.id === 101) {
      p.medicalAssessments.hooper.push({ id: 'hp_' + p.id, date: TODAY, time: '09:00', sleep: 2, fatigue: 2, stress: 2, doms: 3, total: 9 });
      p.medicalAssessments.tqr.push({ id: 'tq_' + p.id, date: TODAY, time: '08:50', score: 17 });
      p.medicalAssessments.srpe.push({ id: 'rp_' + p.id, date: '2026-12-08', time: '11:30', rpe: 7, minutes: 70, ua: 490 });
    }
  }
  if (!p.kinesioSessions) {
    p.kinesioSessions = [];
    if (p.id === 112) {
      p.kinesioSessions.push({
        id: 'ks_112_1', date: TODAY, turn: 'Mañana (09:00)', phase: 'Movilidad y Control',
        title: 'Control de edema, movilidad tibiotarsiana y propiocepción',
        load: 'Baja', painPre: 4, painPost: 2, kinesiologist: 'Lic. Marcos Videla (Kinesiología)',
        media: { type: 'none', url: '', label: '', fileName: '' },
        activities: [
          { type: 'Terapia Manual', exercise: 'Drenaje linfático y liberación gemelo/peroneos', description: 'Movilización articular suave sin dolor.', load: 'Baja', measureType: 'Tiempo', measureValue: '20 min' },
          { type: 'Movilidad / Flexibilidad', exercise: 'Dorsiflexión activa de tobillo con banda', description: 'Rango controlado en cadena cerrada.', load: 'Baja', measureType: 'Repeticiones', measureValue: '3 x 12 reps' },
          { type: 'Fortalecimiento / Excéntrico', exercise: 'Equilibrio monopodal en superficie estable', description: 'Estabilización de tobillo sin carga de impacto.', load: 'Baja', measureType: 'Tiempo', measureValue: '10 min' }
        ],
        notes: 'Buena tolerancia, sin inflamación posterior.'
      });
    }
  }
}

function createDefaultScheduledMedTests() {
  return [
    { id: 'smt_hooper',  instrument: 'hooper',  frequency: 'Diario',    target: 'ALL', startDate: '2026-12-01', time: '~30 min pre-entreno' },
    { id: 'smt_tqr',     instrument: 'tqr',     frequency: 'Diario',    target: 'ALL', startDate: '2026-12-01', time: 'Antes 1ra sesión' },
    { id: 'smt_srpe',    instrument: 'srpe',    frequency: 'Diario',    target: 'ALL', startDate: '2026-12-01', time: '~20 min post-sesión' },
    { id: 'smt_restq36', instrument: 'restq36', frequency: 'Quincenal', target: 'ALL', startDate: '2026-12-09', time: 'Control quincenal' }
  ];
}

function createDefaultScheduledPhysicalTests() {
  return [
    { id: 'spt_1', testName: 'Salto CMJ y Agilidad T-Test', frequency: 'Única vez', target: 'ALL', startDate: '2026-12-11', time: '09:30 • Cancha 1', evaluator: 'Sofía Vargas (Prep. Física)', notes: 'Evaluación neuromuscular previa al partido.' },
    { id: 'spt_2', testName: 'Batería Física Completa (30m + Yo-Yo)', frequency: 'Mensual', target: 'ALL', startDate: '2026-12-15', time: '09:00 • Cancha Principal', evaluator: 'Sofía Vargas (Prep. Física)', notes: 'Control mensual de resistencia y velocidad.' }
  ];
}

function isoDayDiff(fromIso, toIso) {
  const [y1, m1, d1] = (fromIso || TODAY).split('-').map(Number);
  const [y2, m2, d2] = (toIso || TODAY).split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

function matchesScheduledFrequency(item, isoDate) {
  const diff = isoDayDiff(item.startDate, isoDate);
  if (diff < 0) return false;
  if (item.frequency === 'Diario') return true;
  if (item.frequency === 'Semanal') return diff % 7 === 0;
  if (item.frequency === 'Quincenal') return diff % 14 === 0;
  if (item.frequency === 'Mensual') return Number(isoDate.split('-')[2]) === Number(item.startDate.split('-')[2]);
  return diff === 0;
}

function getScheduledTestsForDate(isoDate, playerId = null) {
  return (appState.scheduledMedTests || []).filter(t => {
    if (t.target !== 'ALL' && playerId && Number(t.target) !== Number(playerId)) return false;
    return matchesScheduledFrequency(t, isoDate);
  });
}

function getScheduledPhysicalTestsForDate(isoDate, playerId = null) {
  return (appState.scheduledPhysicalTests || []).filter(t => {
    if (t.target !== 'ALL' && playerId && Number(t.target) !== Number(playerId)) return false;
    return matchesScheduledFrequency(t, isoDate);
  });
}

function hasPlayerAnsweredTestOnDate(p, instKey, isoDate) { return Boolean(p?.medicalAssessments?.[instKey]?.some(item => item.date === isoDate)); }
function hasPlayerPhysicalTestOnDate(p, isoDate) { return Boolean(p?.physicalTests?.some(item => item.date === isoDate)); }

function createDefaultGroupRecoverySessions() {
  return [
    {
      id: 'kgrp_1', date: '2026-12-14', turn: 'Mañana (09:00)', phase: 'Recuperación Post-Partido',
      title: 'Protocolo Colectivo de Regeneración Post-Partido',
      load: 'Baja', painPre: 2, painPost: 1, kinesiologist: 'Lic. Marcos Videla (Kinesiología)',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Movilidad / Flexibilidad', exercise: 'Movilidad articular global y liberación miofascial', description: 'Trabajo con foam roller en cadena posterior e isquios.', load: 'Baja', measureType: 'Tiempo', measureValue: '15 min' },
        { type: 'Fisioterapia / Agentes', exercise: 'Inmersión en agua fría / Crioterapia grupal', description: 'Protocolo post esfuerzo competitivo (>60 min).', load: 'Baja', measureType: 'Tiempo', measureValue: '10 min' }
      ],
      notes: 'Obligatorio para titulares y jugadores con más de 45 minutos jugados.'
    }
  ];
}

function isPlayerAvailable(p) { return !p?.availability || p.availability.status === 'Disponible'; }

function aggregateMatchStats(logs, groupBy = 'competition', compFilter = 'ALL') {
  const list = (logs || []).filter(l => compFilter === 'ALL' || l.competition === compFilter);
  const map = new Map();
  let total = { pj: 0, min: 0, goals: 0, assists: 0, yellow: 0, red: 0, ratingSum: 0, rec: 0, shotsOn: 0, shotsOff: 0, foulFavor: 0, foulContra: 0 };
  list.forEach(l => {
    const key = groupBy === 'posCode' ? l.posCode : l.competition;
    if (!map.has(key)) map.set(key, { key, pj: 0, min: 0, goals: 0, assists: 0, yellow: 0, red: 0, ratingSum: 0 });
    const row = map.get(key);
    row.pj += 1; row.min += Number(l.minutes) || 0; row.goals += Number(l.goals) || 0;
    row.assists += Number(l.assists) || 0; row.yellow += Number(l.yellow) || 0; row.red += Number(l.red) || 0;
    row.ratingSum += Number(l.coachRating) || 0;
    total.pj += 1; total.min += Number(l.minutes) || 0; total.goals += Number(l.goals) || 0;
    total.assists += Number(l.assists) || 0; total.yellow += Number(l.yellow) || 0; total.red += Number(l.red) || 0;
    total.ratingSum += Number(l.coachRating) || 0;
    if (l.videoStats) {
      total.rec += Number(l.videoStats.rec) || 0;
      total.shotsOn += Number(l.videoStats.shotsOn) || 0;
      total.shotsOff += Number(l.videoStats.shotsOff) || 0;
      total.foulFavor += Number(l.videoStats.foulFavor) || 0;
      total.foulContra += Number(l.videoStats.foulContra) || 0;
    }
  });
  return {
    rows: Array.from(map.values()).map(r => ({ ...r, avgRating: r.pj ? (r.ratingSum / r.pj).toFixed(2) : '-' })),
    total: { ...total, avgRating: total.pj ? (total.ratingSum / total.pj).toFixed(2) : '-' }
  };
}

function ratingPillClass(val) { const n = parseFloat(val); return isNaN(n) ? 'low' : n >= 7.5 ? '' : n >= 6.8 ? 'mid' : 'low'; }

function makeDemoPlayer(id, name, number, posCode, positions, roleCP, roleSP, age, nat, rating, goals = 0, assists = 0, yellow = 0, red = 0, availOverride = null) {
  const stats = { tecnico: {}, mental: {}, fisico: {} };
  const line = getPosObj(posCode).line, keys = new Set(KEY_ATTRS_BY_LINE[line] || []);
  Object.keys(ATTR_SCHEMA).forEach(cat => ATTR_SCHEMA[cat].forEach(k => { stats[cat][k] = keys.has(k) ? 14 + (id % 3) : 9 + (id % 4); }));
  const indSessions = [];
  if (id === 101) {
    indSessions.push({
      id: 'ind_101_1', date: '2026-12-10', turn: 'Mañana (09:30)', title: 'Juego de pies en salida y blocaje aéreo',
      load: 'Media', media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Técnico', exercise: 'Control orientado y pase tenso a banda', description: 'Recepción bajo presión simulada y salida limpia.', load: 'Media', measureType: 'Repeticiones', measureValue: '3 x 10 envíos' },
        { type: 'Físico', exercise: 'Reacción explosiva y caída lateral', description: 'Velocidad de desplazamiento en portería.', load: 'Media', measureType: 'Tiempo', measureValue: '15 min' }
      ],
      notes: 'Mantener concentración en centros al segundo palo.'
    });
  } else if (id === 111) {
    indSessions.push({
      id: 'ind_111_1', date: '2026-12-10', turn: 'Tarde (16:30)', title: 'Definición al primer toque y potencia',
      load: 'Media', media: { type: 'link', url: 'https://www.youtube.com', label: 'Video referencia movimientos en área', fileName: '' },
      activities: [
        { type: 'Técnico', exercise: 'Remate tras descarga lateral', description: 'Control orientado y definición cruzada a dos postes.', load: 'Media', measureType: 'Repeticiones', measureValue: '4 x 8 remates' },
        { type: 'Físico', exercise: 'Sentadilla explosiva + salto corto', description: 'Transferencia de potencia en tren inferior.', load: 'Alta', measureType: 'Peso', measureValue: '65 kg • 3 x 6' }
      ],
      notes: 'Cuidar sobrecarga en isquiotibiales previo al domingo.'
    });
  } else if (id === 113) {
    indSessions.push({
      id: 'ind_113_1', date: '2026-12-09', turn: 'Mañana (09:30)', title: 'Mantenimiento físico por sanción',
      load: 'Media', media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Físico', exercise: 'Intervalos aeróbicos alta intensidad', description: 'Carreras de 50m con cambio de dirección.', load: 'Alta', measureType: 'Tiempo', measureValue: '18 min' },
        { type: 'Recuperación', exercise: 'Movilidad de cadera y crioterapia', description: 'Descarga muscular post sesión.', load: 'Baja', measureType: 'Tiempo', measureValue: '15 min' }
      ],
      notes: 'Mantener ritmo competitivo durante fecha de suspensión.'
    });
  }

  return {
    id, name, number, posCode, positions, roleCP, roleSP, age, nat, height: 179 + (id % 8), weight: 73 + (id % 7),
    foot: id % 4 === 0 ? 'Izquierda' : 'Derecha',
    phone: '+56 9 9100-01' + (id % 90 + 10),
    personality: 'Profesional', photo: makeAvatar(name, number),
    availability: availOverride || { status: 'Disponible', reason: '', until: '', note: '' },
    trainingProfile: {
      workload: availOverride ? 'Descarga' : (id % 3 === 0 ? 'Alta' : 'Media'),
      objective: availOverride ? 'Readaptación / Mantenimiento controlado' : 'Consolidar ritmo táctico y resistencia específica',
      notes: ''
    },
    individualTrainings: indSessions,
    emergency: { name: 'Contacto Familiar', relation: 'Familiar', phone: '+56 9 8412-00' + (id % 90 + 10), notes: '' },
    medical: { status: 'Apto', blood: 'O+', allergies: 'Ninguna', lastCheck: '2026-11-28', notes: 'Alta médica completa.' },
    stats,
    matchLogs: [{ id: id * 10, matchId: 'pm_demo_1', date: '2026-12-01', competition: 'Liga Nacional', opponent: 'Deportivo Norte', posCode, minutes: 90, goals, assists, yellow, red, coachRating: rating, analysisType: 'analyzed', videoStats: { rec: 2 + (id % 4), shotsOn: goals, shotsOff: id % 2, foulFavor: 1, foulContra: yellow, zonesText: '' }, notes: '' }],
    physicalTests: [{ date: '2026-11-28', evaluator: 'Sofía Vargas', sprint30: 4.10, yoyo: 18.5, cmj: 42, agility: 9.2, fat: 9.3, extras: [], notes: 'Rendimiento estable.' }],
    history: [{ date: '2026-11-28', type: 'test', category: 'Prueba Física Aplicada', summary: '30m: 4.10s • Yo-Yo: 18.5', note: 'Control mensual' }]
  };
}

const defaultSquad = [
  makeDemoPlayer(101, 'Tomás Martinelli', 1, 'POR_C', { POR_C: 'Natural' }, 'Portero con toque (BPGK)', 'Portero cierre (SK)', 25, 'Italiano', 7.2, 0, 0, 0, 0),
  makeDemoPlayer(102, 'Roberto Ayala', 2, 'DF_C', { DF_C: 'Natural', DF_D: 'Eficaz', DF_I: 'Competente' }, 'Central con toque (BPCB)', 'Central de cobertura', 22, 'Argentino', 7.5, 1, 0, 1, 0),
  makeDemoPlayer(103, 'Kacper Potulski', 5, 'DF_C', { DF_C: 'Natural', DF_I: 'Eficaz' }, 'Central con toque (BPCB)', 'Central de cobertura', 24, 'Polaco', 7.1, 0, 0, 1, 0),
  makeDemoPlayer(104, 'Raoul Bellanova', 22, 'CR_D', { CR_D: 'Natural', DF_D: 'Natural', MP_D: 'Eficaz' }, 'Carrilero adelantado — Derecha', 'Lateral presionante — Derecha', 26, 'Italiano', 7.0, 0, 2, 2, 0),
  makeDemoPlayer(105, 'Josh Nichols', 19, 'CR_I', { CR_I: 'Natural', DF_I: 'Natural', MC_I: 'Competente' }, 'Carrilero adelantado — Izquierda', 'Lateral presionante — Izquierda', 21, 'Inglés', 6.8, 0, 1, 1, 0),
  makeDemoPlayer(106, 'Enzo Pérez', 24, 'MCD_C', { MCD_C: 'Natural', MC_C: 'Natural', MCD_D: 'Eficaz', MCD_I: 'Eficaz' }, 'Pivote organizador (DLP) (Centro)', 'Mediocentro de pantalla (Screening) (Centro)', 33, 'Argentino', 7.4, 1, 2, 2, 0),
  makeDemoPlayer(107, 'Arne Engels', 7, 'MC_C', { MC_C: 'Natural', MC_D: 'Eficaz', MCD_C: 'Eficaz' }, 'Organizador todoterreno (Centro)', 'Mediocentro presionante (Pressing) (Centro)', 23, 'Belga', 7.0, 1, 2, 0, 0),
  makeDemoPlayer(108, 'Luciano Valente', 9, 'MC_C', { MC_C: 'Natural', MC_I: 'Natural', MP_C: 'Eficaz' }, 'Organizador todoterreno (Centro)', 'Mediocentro presionante (Pressing) (Centro)', 23, 'Italiano', 6.9, 1, 1, 1, 0),
  makeDemoPlayer(109, 'Darío Osorio', 11, 'MP_D', { MP_D: 'Natural', MP_I: 'Eficaz', MC_D: 'Competente' }, 'Delantero de pasillo — Derecha', 'Extremo / MP de seguimiento — Derecha', 22, 'Chileno', 7.1, 2, 1, 0, 0),
  makeDemoPlayer(110, 'Benjamín Rollheiser', 10, 'MP_I', { MP_I: 'Natural', MP_D: 'Natural', MP_C: 'Eficaz' }, 'Delantero de pasillo — Izquierda', 'Extremo / MP de seguimiento — Izquierda', 26, 'Argentino', 6.9, 1, 2, 1, 0),
  makeDemoPlayer(111, 'Carlos Espí', 13, 'DL_C', { DL_C: 'Natural', MP_D: 'Eficaz', MP_I: 'Competente' }, 'Ariete (Poacher)', 'Delantero de seguimiento (Tracking CF)', 24, 'Español', 7.7, 3, 0, 0, 0),
  makeDemoPlayer(112, 'Ao Tanaka', 6, 'MCD_C', { MCD_C: 'Natural', MC_C: 'Natural' }, 'Todocampista (Box-to-Box) (Centro)', 'Mediocentro presionante (Pressing) (Centro)', 27, 'Japonés', 7.2, 0, 1, 0, 0),
  makeDemoPlayer(113, 'Calvin Bassey', 3, 'DF_I', { DF_I: 'Natural', DF_C: 'Natural' }, 'Lateral — Izquierda', 'Lateral de contención — Izquierda', 26, 'Nigeriano', 7.1, 0, 0, 1, 1, { status: 'No disponible', reason: 'Expulsión', until: '2026-12-14', note: 'Tarjeta roja directa fecha anterior (1 partido)' }),
  makeDemoPlayer(114, 'Igor Jesus', 99, 'DL_C', { DL_C: 'Natural', MP_C: 'Competente' }, 'Delantero de ruptura central', 'Referencia de contra central', 25, 'Brasileño', 6.8, 1, 0, 0, 0, { status: 'No disponible', reason: 'Viaje', until: '2026-12-10', note: 'Permiso de viaje por trámite personal' })
];

const defaultScheduledMatches = [
  { id: 'm1', date: '2026-12-13', time: '18:30', competition: 'Liga Nacional', rival: 'Real Sporting', venue: 'Local', notes: 'Convocatoria de 20 jugadores. Máximo 5 cambios en 3 ventanas.' },
  { id: 'm2', date: '2026-12-16', time: '21:00', competition: 'Copa Nacional', rival: 'Atlético del Sur', venue: 'Visita', notes: 'Eliminatoria a partido único. Prórroga en caso de empate.' },
  { id: 'm3', date: '2026-12-20', time: '16:00', competition: 'Liga Nacional', rival: 'Unión Metropolitano', venue: 'Local', notes: 'Última fecha antes del receso de diciembre.' },
  { id: 'm4', date: '2027-01-10', time: '19:00', competition: 'Liga Nacional', rival: 'Deportivo Norte', venue: 'Visita', notes: 'Inicio de segunda rueda.' },
  { id: 'm5', date: '2027-01-17', time: '17:30', competition: 'Liga Nacional', rival: 'Club Atlético Norte', venue: 'Local', notes: 'Partido televisado.' }
];

function createDefaultCompetitions() {
  return [
    {
      id: 'comp_liga', name: 'Liga Nacional', type: 'Liga', groupsCount: 1,
      teams: [{ name: 'Mi Club FC', group: 'A', isOurs: true }, { name: 'Real Sporting', group: 'A' }, { name: 'Deportivo Norte', group: 'A' }, { name: 'Unión Metropolitano', group: 'A' }, { name: 'Club Atlético Norte', group: 'A' }, { name: 'Atlético del Sur', group: 'A' }],
      matches: [
        { id: 'cm_1', date: '2026-12-01', round: 'Jornada 1', homeTeam: 'Real Sporting', awayTeam: 'Atlético del Sur', homeGoals: 2, awayGoals: 0, notes: '' },
        { id: 'cm_2', date: '2026-12-02', round: 'Jornada 1', homeTeam: 'Unión Metropolitano', awayTeam: 'Club Atlético Norte', homeGoals: 1, awayGoals: 1, notes: '' }
      ]
    },
    {
      id: 'comp_copa', name: 'Copa Nacional', type: 'Copa', groupsCount: 1,
      teams: [{ name: 'Mi Club FC', group: 'A', isOurs: true }, { name: 'Atlético del Sur', group: 'A' }, { name: 'Real Sporting', group: 'A' }, { name: 'Deportivo Norte', group: 'A' }, { name: 'Unión Metropolitano', group: 'A' }, { name: 'Club Atlético Norte', group: 'A' }, { name: 'Racing del Valle', group: 'A' }, { name: 'Estrella Roja', group: 'A' }],
      matches: [
        { id: 'cm_c1', date: '2026-12-04', round: 'Cuartos de Final', homeTeam: 'Real Sporting', awayTeam: 'Deportivo Norte', homeGoals: 2, awayGoals: 1, notes: '' },
        { id: 'cm_c2', date: '2026-12-05', round: 'Cuartos de Final', homeTeam: 'Unión Metropolitano', awayTeam: 'Racing del Valle', homeGoals: 0, awayGoals: 1, notes: '' }
      ]
    },
    {
      id: 'comp_intl', name: 'Copa Internacional', type: 'Grupos + Copa', groupsCount: 2,
      teams: [{ name: 'Mi Club FC', group: 'A', isOurs: true }, { name: 'Sporting Capital', group: 'A' }, { name: 'Atlético Bahía', group: 'A' }, { name: 'Club Pacífico', group: 'A' }, { name: 'Real Sporting', group: 'B' }, { name: 'Deportivo Cordillera', group: 'B' }, { name: 'Unión Metropolitano', group: 'B' }, { name: 'Central del Sur', group: 'B' }],
      matches: [
        { id: 'cm_i1', date: '2026-12-03', round: 'Grupo A', homeTeam: 'Sporting Capital', awayTeam: 'Atlético Bahía', homeGoals: 1, awayGoals: 1, notes: '' },
        { id: 'cm_i2', date: '2026-12-03', round: 'Grupo B', homeTeam: 'Real Sporting', awayTeam: 'Central del Sur', homeGoals: 3, awayGoals: 1, notes: '' }
      ]
    }
  ];
}

function createDefaultGroupTrainings() {
  return [
    {
      id: 'gt_1', date: '2026-12-08', turn: 'Mañana (09:30)', title: 'Activación y Salida de Balón', load: 'Media',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Físico', exercise: 'Circuito de movilidad y agilidad', description: 'Activación neuromuscular con vallas bajas y escalera.', load: 'Baja', measureType: 'Tiempo', measureValue: '15 min' },
        { type: 'Táctico', exercise: 'Salida 4 vs 3 desde fondo', description: 'Progresión con pivote y laterales interiores.', load: 'Media', measureType: 'Repeticiones', measureValue: '4 x 6 min' }
      ],
      notes: 'Todo el plantel excepto Calvin Bassey con trabajo diferenciado.'
    },
    {
      id: 'gt_2', date: '2026-12-09', turn: 'Mañana (09:30)', title: 'Presión Tras Pérdida y Espacio Reducido', load: 'Alta',
      media: { type: 'link', url: 'https://www.youtube.com', label: 'Referencia de presión alta', fileName: '' },
      activities: [
        { type: 'Técnico', exercise: 'Rondos de conservación 6 vs 2', description: 'Máximo dos toques y reacción inmediata a pérdida.', load: 'Media', measureType: 'Tiempo', measureValue: '16 min' },
        { type: 'Táctico', exercise: 'Partido condicionado 11 vs 11', description: 'Transición defensa-ataque en 70 metros.', load: 'Alta', measureType: 'Tiempo', measureValue: '30 min' },
        { type: 'Físico', exercise: 'Sprints cortos repetidos (RSA)', description: 'Series de 25 metros con recuperación activa.', load: 'Alta', measureType: 'Repeticiones', measureValue: '2 x 6 sprints' }
      ],
      notes: 'Día principal de carga semanal.'
    },
    {
      id: 'gt_3', date: '2026-12-10', turn: 'Tarde (16:30)', title: 'Finalización y Ataque por Bandas', load: 'Media',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Técnico', exercise: 'Centros laterales y remate', description: 'Llegada de extremos interiores y mediocentros.', load: 'Media', measureType: 'Repeticiones', measureValue: '3 x 10 jugadas' },
        { type: 'Táctico', exercise: 'Ataque posicional vs 4-2-3-1', description: 'Superioridades en pasillo exterior frente a Real Sporting.', load: 'Media', measureType: 'Tiempo', measureValue: '25 min' }
      ],
      notes: 'Enfoque específico para el partido del domingo.'
    },
    {
      id: 'gt_4', date: '2026-12-12', turn: 'Mañana (09:30)', title: 'Balón Parado y Activación Previa', load: 'Baja',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Táctico', exercise: 'Córners y faltas laterales', description: 'Marcaje zonal mixto y jugadas ensayadas.', load: 'Baja', measureType: 'Tiempo', measureValue: '20 min' },
        { type: 'Recuperación', exercise: 'Estiramientos y descarga suave', description: 'Regeneración previa al encuentro.', load: 'Baja', measureType: 'Tiempo', measureValue: '15 min' }
      ],
      notes: 'Lista de convocados confirmada tras la sesión.'
    },
    {
      id: 'gt_5', date: '2026-12-14', turn: 'Mañana (09:30)', title: 'Recuperación Post-Partido', load: 'Baja',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Recuperación', exercise: 'Trote regenerativo y movilidad', description: 'Para titulares con más de 60 minutos jugados.', load: 'Baja', measureType: 'Tiempo', measureValue: '25 min' },
        { type: 'Físico', exercise: 'Compensación en espacio reducido', description: 'Para suplentes y no convocados.', load: 'Media', measureType: 'Tiempo', measureValue: '25 min' }
      ],
      notes: 'Evaluación médica matinal.'
    }
  ];
}

function createDefaultWeekStyles() {
  return { '2026-11-30': 'Posesión', '2026-12-07': 'Ataque', '2026-12-14': 'Físico', '2026-12-21': 'Equilibrado', '2026-12-28': 'Defensa' };
}

const defaultMessages = [
  {
    id: 1, folder: 'inbox', type: 'alert', unread: true,
    sender: 'Iván Torres (Ojeador Jefe)', recipients: 'Entrenador', date: 'Hoy 10:15',
    subject: 'Alerta Rival Agendado: Real Sporting (Dom 18:30)',
    opponentData: { rival: 'Real Sporting', matchTime: 'Domingo • 18:30 (Local)', formation: '4-2-3-1 Abierta', threat: 'J. Morales (Extremo Izq. - 6 goles)', form: ['W', 'W', 'D', 'W', 'L'] },
    thread: [{ author: 'Iván Torres (Ojeador Jefe)', mine: false, time: 'Hoy 10:15', text: 'Míster, ya tenemos el informe completo de nuestro próximo rival agendado: Real Sporting.' }]
  },
  {
    id: 2, folder: 'inbox', type: 'individual', unread: true, playerId: 111,
    sender: '#13 Carlos Espí (Jugador)', recipients: 'Manuel Pellegrini (DT)', date: 'Hoy 09:30',
    subject: 'Consulta sobre minutos de juego',
    thread: [{ author: '#13 Carlos Espí', mine: false, time: 'Hoy 09:30', text: 'Hola míster, me he sentido muy bien en los entrenamientos. ¿Tengo opciones de partir de titular el domingo?' }]
  }
];

const contacts = [
  { id: 'c1', name: 'Carlos Méndez', role: 'Segundo Entrenador' },
  { id: 'c2', name: 'Enzo Pérez', role: 'Capitán / MCD' },
  { id: 'c3', name: 'Carlos Espí', role: 'Delantero Centro' },
  { id: 'c4', name: 'Iván Torres', role: 'Ojeador Jefe' },
  { id: 'c5', name: 'Sofía Vargas', role: 'Preparadora Física' },
  { id: 'c6', name: 'Roberto Ayala', role: 'Defensa Central' }
];

const groupPresets = [
  { id: 'g_all', label: 'Toda la Plantilla', members: ['c2', 'c3', 'c6'] },
  { id: 'g_staff', label: 'Cuerpo Técnico', members: ['c1', 'c4', 'c5'] }
];

function createDefaultTactics() {
  const cpBase = FORMATION_PRESETS['4-3-3'].slots, spBase = FORMATION_PRESETS['4-1-4-1'].slots;
  const lineupIds = [101, 102, 103, 105, 104, 106, 108, 107, 110, 109, 111];
  const cpSlots = cpBase.map((cs, idx) => {
    const player = defaultSquad.find(p => p.id === lineupIds[idx]), roles = getRolesForPos(cs.pos, 'cp');
    return { slotIdx: idx, playerId: player ? player.id : null, row: cs.row, col: cs.col, pos: cs.pos, role: player && roles.some(r => r.name === player.roleCP) ? player.roleCP : roles[0].name };
  });
  const spSlots = spBase.map((ss, idx) => {
    const player = defaultSquad.find(p => p.id === lineupIds[idx]), roles = getRolesForPos(ss.pos, 'sp');
    return { slotIdx: idx, playerId: player ? player.id : null, row: ss.row, col: ss.col, pos: ss.pos, role: player && roles.some(r => r.name === player.roleSP) ? player.roleSP : roles[0].name };
  });
  return {
    style: 'Contrapresión', mentality: 'Positiva', phaseView: 'both', cpSlots, spSlots, subs: [112, 113, 114],
    instructions: { width: 'Equilibrada', tempo: 'Más rápido', pass: 'Corto y asociado', defLine: 'Más adelantada', press: 'Mucho más intensa (Contrapresión)', trans: 'Presionar tras pérdida' }
  };
}

function createDefaultDemoVideoAnalysis() {
  const events = [
    { id: 'dv_1', period: '1T', minuteNum: 4,  timeDisplay: '03:15', category: 'Recuperación',     side: 'A Favor',   polarity: 'favor',  zoneId: 'z_2_2', zoneLabel: 'Base / Pivote Cen.',  third: 'Medio Propio', playerId: 106, playerNumber: 24, playerName: 'Enzo Pérez', detail: 'Recuperación — Base / Pivote Cen. • #24 Pérez' },
    { id: 'dv_2', period: '1T', minuteNum: 9,  timeDisplay: '08:40', category: 'Lateral',          side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Lat. Constr. Der',    detail: 'Lateral (A Favor) • Lat. Constr. Der' },
    { id: 'dv_3', period: '1T', minuteNum: 12, timeDisplay: '11:22', category: 'Pérdida',          side: 'En Contra', polarity: 'contra', zoneId: 'z_3_2', zoneLabel: 'Construcción Der.',   third: 'Medio Propio', detail: 'Pérdida — Construcción Der.' },
    { id: 'dv_4', period: '1T', minuteNum: 15, timeDisplay: '14:50', category: 'Recuperación',     side: 'A Favor',   polarity: 'favor',  zoneId: 'z_3_3', zoneLabel: 'Creación Derecha',    third: 'Medio Rival',  playerId: 109, playerNumber: 11, playerName: 'Darío Osorio', detail: 'Recuperación — Creación Derecha • #11 Osorio' },
    { id: 'dv_5', period: '1T', minuteNum: 18, timeDisplay: '17:35', category: 'Disparo al Arco',  side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Zona Ofensiva',       playerId: 111, playerNumber: 13, playerName: 'Carlos Espí', detail: 'Disparo al Arco (A Favor) • #13 Espí' },
    { id: 'dv_6', period: '1T', minuteNum: 18, timeDisplay: '17:36', category: 'Gol',              side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Área Rival',          playerId: 111, playerNumber: 13, playerName: 'Carlos Espí', scorerId: 111, assistId: 109, assistNumber: 11, assistName: 'Darío Osorio', detail: 'Gol • #13 Espí (Asis: #11 Osorio)' },
    { id: 'dv_7', period: '1T', minuteNum: 23, timeDisplay: '22:10', category: 'Falta',            side: 'En Contra', polarity: 'contra', zoneId: 'z_3_2', zoneLabel: 'Construcción Der.',   third: 'Medio Propio', playerId: 104, playerNumber: 22, playerName: 'Raoul Bellanova', detail: 'Falta (En Contra) — Construcción Der. • #22 Bellanova' },
    { id: 'dv_8', period: '1T', minuteNum: 28, timeDisplay: '27:45', category: 'Saque de Puerta',  side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Arco Propio',         detail: 'Saque de Puerta (A Favor) • Arco Propio' },
    { id: 'dv_9', period: '1T', minuteNum: 33, timeDisplay: '32:18', category: 'Falta',            side: 'A Favor',   polarity: 'favor',  zoneId: 'z_3_3', zoneLabel: 'Creación Derecha',    third: 'Medio Rival',  playerId: 109, playerNumber: 11, playerName: 'Darío Osorio', detail: 'Falta (A Favor) — Creación Derecha • #11 Osorio' },
    { id: 'dv_10', period: '1T', minuteNum: 37, timeDisplay: '36:05', category: 'Pérdida',         side: 'En Contra', polarity: 'contra', zoneId: 'z_1_3', zoneLabel: 'Creación Izquierda',  third: 'Medio Rival',  detail: 'Pérdida — Creación Izquierda' },
    { id: 'dv_11', period: '1T', minuteNum: 40, timeDisplay: '39:11', category: 'Córner',          side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Córner Ofensivo (Der)', detail: 'Córner (A Favor) • Córner Ofensivo (Der)' },
    { id: 'dv_12', period: '1T', minuteNum: 41, timeDisplay: '40:55', category: 'Gol',             side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Área Rival',          playerId: 109, playerNumber: 11, playerName: 'Darío Osorio', scorerId: 109, assistId: 106, assistNumber: 24, assistName: 'Enzo Pérez', detail: 'Gol • #11 Osorio (Asis: #24 Pérez)' },
    { id: 'dv_13', period: '2T', minuteNum: 49, timeDisplay: '48:20', category: 'Recuperación',    side: 'A Favor',   polarity: 'favor',  zoneId: 'z_2_3', zoneLabel: 'Mediapunta Central',  third: 'Medio Rival',  playerId: 106, playerNumber: 24, playerName: 'Enzo Pérez', detail: 'Recuperación — Mediapunta Central • #24 Pérez' },
    { id: 'dv_14', period: '2T', minuteNum: 53, timeDisplay: '52:42', category: 'Lateral',         side: 'En Contra', polarity: 'contra', zoneLabel: 'Lat. Constr. Izq',    detail: 'Lateral (En Contra) • Lat. Constr. Izq' },
    { id: 'dv_15', period: '2T', minuteNum: 57, timeDisplay: '56:15', category: 'Falta',           side: 'En Contra', polarity: 'contra', zoneId: 'z_2_1', zoneLabel: 'Área / Salida Cen.',  third: 'Defensivo',    playerId: 102, playerNumber: 2, playerName: 'Roberto Ayala', detail: 'Falta (En Contra) — Área / Salida Cen. • #2 Ayala' },
    { id: 'dv_16', period: '2T', minuteNum: 58, timeDisplay: '57:30', category: 'Gol',             side: 'En Contra', polarity: 'contra', zoneLabel: 'Área Propia',         detail: 'Gol En Contra (Deportivo Norte)' },
    { id: 'dv_17', period: '2T', minuteNum: 63, timeDisplay: '62:08', category: 'Recuperación',    side: 'A Favor',   polarity: 'favor',  zoneId: 'z_3_3', zoneLabel: 'Creación Derecha',    third: 'Medio Rival',  playerId: 104, playerNumber: 22, playerName: 'Raoul Bellanova', detail: 'Recuperación — Creación Derecha • #22 Bellanova' },
    { id: 'dv_18', period: '2T', minuteNum: 66, timeDisplay: '65:19', category: 'Lateral',         side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Lat. Creac. Der',     detail: 'Lateral (A Favor) • Lat. Creac. Der' },
    { id: 'dv_19', period: '2T', minuteNum: 70, timeDisplay: '69:40', category: 'Disparo Desviado',side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Zona Ofensiva',       playerId: 107, playerNumber: 7, playerName: 'Arne Engels', detail: 'Disparo Desviado (A Favor) • #7 Engels' },
    { id: 'dv_20', period: '2T', minuteNum: 74, timeDisplay: '73:14', category: 'Pérdida',         side: 'En Contra', polarity: 'contra', zoneId: 'z_1_2', zoneLabel: 'Construcción Izq.',   third: 'Medio Propio', detail: 'Pérdida — Construcción Izq.' },
    { id: 'dv_21', period: '2T', minuteNum: 75, timeDisplay: '74:30', category: 'Recuperación',    side: 'A Favor',   polarity: 'favor',  zoneId: 'z_1_3', zoneLabel: 'Creación Izquierda',  third: 'Medio Rival',  playerId: 105, playerNumber: 19, playerName: 'Josh Nichols', detail: 'Recuperación — Creación Izquierda • #19 Nichols' },
    { id: 'dv_22', period: '2T', minuteNum: 76, timeDisplay: '75:12', category: 'Gol',             side: 'A Favor',   polarity: 'favor',  zoneLabel: 'Área Rival',          playerId: 111, playerNumber: 13, playerName: 'Carlos Espí', scorerId: 111, assistId: 110, assistNumber: 10, assistName: 'Benjamín Rollheiser', detail: 'Gol • #13 Espí (Asis: #10 Rollheiser)' },
    { id: 'dv_23', period: '2T', minuteNum: 81, timeDisplay: '80:50', category: 'Córner',          side: 'En Contra', polarity: 'contra', zoneLabel: 'Córner Defensivo (Izq)', detail: 'Córner (En Contra) • Córner Defensivo (Izq)' },
    { id: 'dv_24', period: '2T', minuteNum: 86, timeDisplay: '85:22', category: 'Saque de Puerta', side: 'En Contra', polarity: 'contra', zoneLabel: 'Arco Rival',          detail: 'Saque de Puerta (En Contra) • Arco Rival' }
  ];
  return {
    stats: {
      recTotal: 6, perTotal: 3, shotOnFavor: 4, shotOnContra: 2, shotOffFavor: 3, shotOffContra: 2,
      foulFavor: 2, foulContra: 2, cornerFavor: 2, cornerContra: 1, latFavor: 2, latContra: 1,
      gkFavor: 1, gkContra: 1, yellowOurs: 2, yellowRival: 1, redOurs: 0, redRival: 0, subs: 1
    },
    events: [...events].reverse()
  };
}

function createDefaultPlayedMatches() {
  const baseTac = createDefaultTactics();
  return [
    {
      id: 'pm_demo_1', date: '2026-12-01', competition: 'Liga Nacional', rival: 'Deportivo Norte', venue: 'Local', analysisType: 'analyzed',
      goalsFor: 3, goalsAgainst: 1, formationCP: '1 - 4 - 3 - 3', formationSP: '1 - 4 - 1 - 4 - 1', style: baseTac.style, mentality: baseTac.mentality,
      cpSlots: JSON.parse(JSON.stringify(baseTac.cpSlots)), spSlots: JSON.parse(JSON.stringify(baseTac.spSlots)),
      events: { goals: [{ min: 18, scorerId: 111, assistId: 109 }, { min: 41, scorerId: 109, assistId: 106 }, { min: 76, scorerId: 111, assistId: 110 }], cards: [{ min: 34, type: 'Amarilla', playerId: 106 }, { min: 62, type: 'Amarilla', playerId: 102 }], subs: [{ min: 68, outId: 108, inId: 112 }] },
      playerStats: [
        { playerId: 101, posCode: 'POR_C', isStarter: true, minutes: 90, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 7.2, videoStats: { rec: 1, shotsOn: 0, shotsOff: 0, foulFavor: 1, foulContra: 0, zonesText: 'Área Propia' } },
        { playerId: 102, posCode: 'DF_C', isStarter: true, minutes: 90, goals: 0, assists: 0, yellow: 1, red: 0, coachRating: 7.4, videoStats: { rec: 6, shotsOn: 0, shotsOff: 1, foulFavor: 1, foulContra: 2, zonesText: 'Área Propia' } },
        { playerId: 103, posCode: 'DF_C', isStarter: true, minutes: 90, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 7.1, videoStats: { rec: 5, shotsOn: 0, shotsOff: 0, foulFavor: 0, foulContra: 1, zonesText: 'Base Cen.' } },
        { playerId: 105, posCode: 'CR_I', isStarter: true, minutes: 90, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 6.9, videoStats: { rec: 4, shotsOn: 0, shotsOff: 1, foulFavor: 2, foulContra: 1, zonesText: 'Con. Izq' } },
        { playerId: 104, posCode: 'CR_D', isStarter: true, minutes: 90, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 7.1, videoStats: { rec: 4, shotsOn: 1, shotsOff: 0, foulFavor: 1, foulContra: 1, zonesText: 'Con. Der' } },
        { playerId: 106, posCode: 'MCD_C', isStarter: true, minutes: 90, goals: 0, assists: 1, yellow: 1, red: 0, coachRating: 7.6, videoStats: { rec: 8, shotsOn: 1, shotsOff: 1, foulFavor: 2, foulContra: 2, zonesText: 'Base Cen.' } },
        { playerId: 108, posCode: 'MC_C', isStarter: true, minutes: 68, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 6.8, videoStats: { rec: 3, shotsOn: 1, shotsOff: 0, foulFavor: 1, foulContra: 0, zonesText: 'Mediapunta' } },
        { playerId: 107, posCode: 'MC_C', isStarter: true, minutes: 90, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 7.2, videoStats: { rec: 5, shotsOn: 1, shotsOff: 1, foulFavor: 1, foulContra: 1, zonesText: 'Cre. Der' } },
        { playerId: 110, posCode: 'MP_I', isStarter: true, minutes: 90, goals: 0, assists: 1, yellow: 0, red: 0, coachRating: 7.4, videoStats: { rec: 2, shotsOn: 1, shotsOff: 1, foulFavor: 3, foulContra: 0, zonesText: 'Fin. Izq' } },
        { playerId: 109, posCode: 'MP_D', isStarter: true, minutes: 90, goals: 1, assists: 1, yellow: 0, red: 0, coachRating: 8.1, videoStats: { rec: 2, shotsOn: 3, shotsOff: 1, foulFavor: 2, foulContra: 0, zonesText: 'Fin. Der' } },
        { playerId: 111, posCode: 'DL_C', isStarter: true, minutes: 90, goals: 2, assists: 0, yellow: 0, red: 0, coachRating: 8.5, videoStats: { rec: 1, shotsOn: 4, shotsOff: 1, foulFavor: 2, foulContra: 1, zonesText: 'Área Rival' } },
        { playerId: 112, posCode: 'MC_C', isStarter: false, minutes: 22, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 6.9, videoStats: { rec: 3, shotsOn: 0, shotsOff: 0, foulFavor: 0, foulContra: 0, zonesText: 'Base Cen.' } }
      ],
      notes: 'Dominio territorial por banda derecha y centro; presión alta efectiva en campo rival.',
      videoAnalysis: createDefaultDemoVideoAnalysis()
    }
  ];
}

function createDefaultBasicData() {
  return { duration: 90, goalsFor: 0, goalsAgainst: 0, notes: '', goals: [], cards: [], subs: [], ratings: {}, minOverrides: {} };
}

function createDefaultLiveAnalysis() {
  const firstMatch = defaultScheduledMatches[0] || { id: null, date: TODAY, competition: 'Liga Nacional', rival: 'Real Sporting', venue: 'Local' };
  return {
    recordMode: 'analyzed', scheduledId: firstMatch.id,
    date: firstMatch.date || TODAY, competition: firstMatch.competition || 'Liga Nacional',
    rival: firstMatch.rival || 'Real Sporting', venue: firstMatch.venue || 'Local',
    halfMinutes: 45, dir1T: 'right', period: 'PRE', elapsedSeconds: 0, running: false,
    goalsFor: 0, goalsAgainst: 0, submittedCpSlots: null, submittedSpSlots: null,
    submittedFormationCP: '', submittedFormationSP: '', submittedStyle: '', submittedAt: '',
    events: [], basicData: createDefaultBasicData()
  };
}

let appState = loadState();
function loadState() {
  try { localStorage.removeItem(SESSION_USER_KEY); } catch (e) {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.tactics) parsed.tactics = createDefaultTactics();
      if (!parsed.tactics.instructions) parsed.tactics.instructions = createDefaultTactics().instructions;
      if (!parsed.scheduledMatches) parsed.scheduledMatches = JSON.parse(JSON.stringify(defaultScheduledMatches));
      if (!parsed.playedMatches) parsed.playedMatches = createDefaultPlayedMatches();
      const demoM = parsed.playedMatches.find(m => m.id === 'pm_demo_1');
      if (demoM && (!demoM.videoAnalysis || !demoM.videoAnalysis.events?.length)) {
        demoM.videoAnalysis = createDefaultDemoVideoAnalysis();
      }
      if (!parsed.liveAnalysis) parsed.liveAnalysis = createDefaultLiveAnalysis();
      if (!parsed.liveAnalysis.recordMode) parsed.liveAnalysis.recordMode = 'analyzed';
      if (!parsed.liveAnalysis.basicData) parsed.liveAnalysis.basicData = createDefaultBasicData();
      if (!parsed.liveAnalysis.dir1T) parsed.liveAnalysis.dir1T = 'right';
      if (!parsed.groupTrainings) parsed.groupTrainings = createDefaultGroupTrainings();
      if (!parsed.weekStyles) parsed.weekStyles = createDefaultWeekStyles();
      if (!parsed.competitions) parsed.competitions = createDefaultCompetitions();
      if (!parsed.groupRecoverySessions) parsed.groupRecoverySessions = createDefaultGroupRecoverySessions();
      if (!parsed.scheduledMedTests) parsed.scheduledMedTests = createDefaultScheduledMedTests();
      if (!parsed.scheduledPhysicalTests) parsed.scheduledPhysicalTests = createDefaultScheduledPhysicalTests();
      if (!parsed.accounts || !parsed.accounts.length) parsed.accounts = createDefaultAccounts();
      if (!parsed.accounts.some(a => a.role === 'Jugador')) {
        parsed.accounts.push(
          { id: 'acc_p101', fullName: 'Tomás Martinelli', role: 'Jugador', playerId: 101, password: '1902', active: true },
          { id: 'acc_p111', fullName: 'Carlos Espí',      role: 'Jugador', playerId: 111, password: '1902', active: true }
        );
      }
      let foundDt = false;
      parsed.accounts.forEach(a => {
        if (a.role === 'DT') {
          if (!foundDt) { foundDt = true; a.active = true; }
          else a.role = 'Ayudante Técnico';
        }
      });
      parsed.liveAnalysis.running = false;
      (parsed.squad || []).forEach(p => {
        if (p.phone === undefined) p.phone = '';
        if (!p.availability) p.availability = { status: 'Disponible', reason: '', until: '', note: '' };
        if (!p.trainingProfile) p.trainingProfile = { workload: isPlayerAvailable(p) ? 'Media' : 'Descarga', objective: 'Mantenimiento físico y táctico', notes: '' };
        if (!p.individualTrainings) p.individualTrainings = [];
        ensurePlayerMedicalData(p);
        if (!p.photo || (p.photo.startsWith('data:image/svg+xml') && !p.photo.includes('data-fi-avatar="v1"'))) {
          p.photo = makeAvatar(p.name, p.number);
        }
      });
      return parsed;
    }
  } catch (e) {}
  defaultSquad.forEach(p => ensurePlayerMedicalData(p));
  return {
    squad: defaultSquad,
    messages: defaultMessages,
    tactics: createDefaultTactics(),
    scheduledMatches: JSON.parse(JSON.stringify(defaultScheduledMatches)),
    playedMatches: createDefaultPlayedMatches(),
    liveAnalysis: createDefaultLiveAnalysis(),
    groupTrainings: createDefaultGroupTrainings(),
    weekStyles: createDefaultWeekStyles(),
    competitions: createDefaultCompetitions(),
    groupRecoverySessions: createDefaultGroupRecoverySessions(),
    scheduledMedTests: createDefaultScheduledMedTests(),
    scheduledPhysicalTests: createDefaultScheduledPhysicalTests(),
    accounts: createDefaultAccounts()
  };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {}
}

function getActiveUser() {
  const uid = sessionStorage.getItem(SESSION_USER_KEY);
  if (!uid) return null;
  const found = (appState.accounts || []).find(a => a.id === uid && a.active !== false);
  return found || null;
}

function isReadOnlyUser() {
  const u = getActiveUser();
  if (!u) return true;
  return Boolean(ROLE_PERMISSIONS[u.role]?.readOnly);
}

function isPlayerUser() {
  const u = getActiveUser();
  if (!u) return false;
  return Boolean(ROLE_PERMISSIONS[u.role]?.isPlayer);
}

function canManageAccounts() {
  const u = getActiveUser();
  if (!u) return false;
  return Boolean(ROLE_PERMISSIONS[u.role]?.canManageAccounts);
}