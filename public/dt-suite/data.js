const STORAGE_KEY = 'fm24_coach_suite_v7_clean';
const MULTI_STORAGE_KEY = 'fm24_multi_workspaces_v1';
const LEGACY_STORAGE_KEYS = ['fm24_coach_suite_v6', 'futbol_in_mobile_player_v1', 'futbol_in_mobile_v1'];
const SESSION_USER_KEY = 'tactiq_active_user_id_v1';
const SESSION_WORKSPACE_KEY = 'tactiq_active_workspace_id_v1';
const SESSION_SUPERADMIN_KEY = 'tactiq_is_superadmin_v1';
const DEFAULT_CLUB_ID = 'mi-club-fc';
const SOLO_WORKSPACE_ID = 'solo-players';
const TODAY = '2026-12-09';

// ===== ROLES Y PERMISOS DE ACCESO (SUPER ADMIN GLOBAL + DT POR PLANTEL) =====
const ROLE_PERMISSIONS = {
  'SuperAdmin':       { readOnly: false, isPlayer: false, canManageAccounts: true,  isSuperAdmin: true,  label: 'Admin Global' },
  'DT':               { readOnly: false, isPlayer: false, canManageAccounts: true,  isSuperAdmin: false, label: 'DT' },
  'Ayudante Técnico': { readOnly: false, isPlayer: false, canManageAccounts: false, isSuperAdmin: false, label: 'Ayudante Técnico' },
  'Preparador Físico':{ readOnly: false, isPlayer: false, canManageAccounts: false, isSuperAdmin: false, label: 'Preparador Físico' },
  'Kinesiólogo':      { readOnly: false, isPlayer: false, canManageAccounts: false, isSuperAdmin: false, label: 'Kinesiólogo' },
  'Presidente':       { readOnly: true,  isPlayer: false, canManageAccounts: false, isSuperAdmin: false, label: 'Presidente' },
  'Directivo':        { readOnly: true,  isPlayer: false, canManageAccounts: false, isSuperAdmin: false, label: 'Directivo' },
  'Jugador':          { readOnly: true,  isPlayer: true,  canManageAccounts: false, isSuperAdmin: false, label: 'Jugador' }
};

function createDefaultSuperAdmin() {
  return { id: 'acc_superadmin', fullName: 'Franco R López', role: 'SuperAdmin', playerId: null, password: '1902', active: true };
}

function createDefaultAccounts(dtName = 'Franco R López', dtPassword = '1902') {
  return [
    { id: 'acc_dt', fullName: dtName, role: 'DT', playerId: null, password: dtPassword, active: true }
  ];
}

// ===== CATÁLOGO DE POSICIONES SUBDIVIDIDAS (16 ZONAS) =====
const POSITIONS_CATALOG = [
  { code: 'POR_C', short: 'POR',  label: 'Portero',               line: 'POR', side: 'C', cat: 'GK',     coord: { x: 10, y: 50 } },
  { code: 'DF_D',  short: 'LD',   label: 'Lateral Derecho',       line: 'DEF', side: 'D', cat: 'DF_LAT', coord: { x: 24, y: 80 } },
  { code: 'DF_I',  short: 'LI',   label: 'Lateral Izquierdo',     line: 'DEF', side: 'I', cat: 'DF_LAT', coord: { x: 24, y: 20 } },
  { code: 'DF_C',  short: 'DFC',  label: 'Defensa Central',       line: 'DEF', side: 'C', cat: 'CB',     coord: { x: 24, y: 50 } },
  { code: 'CR_D',  short: 'CRD',  label: 'Carrilero Derecho',     line: 'DEF', side: 'D', cat: 'WB',     coord: { x: 37, y: 83 } },
  { code: 'CR_I',  short: 'CRI',  label: 'Carrilero Izquierdo',   line: 'DEF', side: 'I', cat: 'WB',     coord: { x: 37, y: 17 } },
  { code: 'MCD_D', short: 'MCDD', label: 'Mediocentro Derecho',   line: 'MED', side: 'D', cat: 'DM',     coord: { x: 43, y: 69 } },
  { code: 'MCD_I', short: 'MCDI', label: 'Mediocentro Izquierdo', line: 'MED', side: 'I', cat: 'DM',     coord: { x: 43, y: 31 } },
  { code: 'MCD_C', short: 'MCD',  label: 'Mediocentro Defensivo', line: 'MED', side: 'C', cat: 'DM',     coord: { x: 43, y: 50 } },
  { code: 'MC_D',  short: 'MD',   label: 'Interior Derecho',      line: 'MED', side: 'D', cat: 'CM',     coord: { x: 58, y: 74 } },
  { code: 'MC_I',  short: 'MI',   label: 'Interior Izquierdo',    line: 'MED', side: 'I', cat: 'CM',     coord: { x: 58, y: 26 } },
  { code: 'MC_C',  short: 'MC',   label: 'Mediocampista Central', line: 'MED', side: 'C', cat: 'CM',     coord: { x: 58, y: 50 } },
  { code: 'MP_D',  short: 'ED',   label: 'Extremo Derecho',       line: 'DEL', side: 'D', cat: 'AM_W',   coord: { x: 75, y: 80 } },
  { code: 'MP_I',  short: 'EI',   label: 'Extremo Izquierdo',     line: 'DEL', side: 'I', cat: 'AM_W',   coord: { x: 75, y: 20 } },
  { code: 'MP_C',  short: 'MP',   label: 'Mediapunta',            line: 'DEL', side: 'C', cat: 'AM_C',   coord: { x: 74, y: 50 } },
  { code: 'DL_C',  short: 'DC',   label: 'Delantero Centro',      line: 'DEL', side: 'C', cat: 'ST',     coord: { x: 89, y: 50 } }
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
    { name: 'Portero', abbr: 'POR', desc: 'Distribuye en corto o medio alcance de forma segura y equilibrada.' },
    { name: 'Portero con toque', abbr: 'PJP', desc: 'Actúa como hombre libre en salida, atrae presión rival y busca pases progresivos.' },
    { name: 'Portero práctico', abbr: 'PPR', desc: 'Despeja en largo sin asumir riesgos ante presión alta.' }
  ],
  CB: [
    { name: 'Defensa central', abbr: 'DFC', desc: 'Circulación limpia y segura sin aventurarse en exceso.' },
    { name: 'Central con toque', abbr: 'CCT', desc: 'Conduce hacia adelante y filtra pases verticales rompiendo líneas.' },
    { name: 'Central práctico', abbr: 'CPR', desc: 'Prioriza despejar rápido y evitar pérdidas en zonas sensibles.' },
    { name: 'Central adelantado', abbr: 'CAD', desc: 'Avanza a la zona de mediocentros para generar superioridad.' }
  ],
  DF_LAT: (side) => {
    const opp = side === 'I' ? 'izquierdo' : 'derecho', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: 'Lateral', abbr: 'LAT', desc: `Ofrece apoyo por banda ${band} manteniendo equilibrio posicional.` },
      { name: 'Lateral interior', abbr: 'LAI', desc: `Se cierra por dentro como tercer central ${opp} en salida de balón.` },
      { name: 'Central abierto', abbr: 'CAB', desc: `En línea de 3, se abre por la ${band} y se proyecta por el carril exterior.` },
      { name: 'Defensa central', abbr: 'DFC', desc: 'Circulación limpia y segura sin aventurarse en exceso.' },
      { name: 'Central con toque', abbr: 'CCT', desc: 'Conduce hacia adelante y filtra pases verticales rompiendo líneas.' },
      { name: 'Central práctico', abbr: 'CPR', desc: 'Prioriza despejar rápido y evitar pérdidas en zonas sensibles.' }
    ];
  },
  WB: (side) => {
    const opp = side === 'I' ? 'izquierdo' : 'derecho', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: 'Carrilero', abbr: 'CRR', desc: `Sube constantemente por el carril ${opp} para dar amplitud y centrar.` },
      { name: 'Carrilero inverso', abbr: 'CRI', desc: `Se mete hacia el mediocampo desde la ${band} para asociarse por dentro.` },
      { name: 'Carrilero adelantado', abbr: 'LOA', desc: `Actúa casi como extremo por la ${band} con alta proyección ofensiva.` },
      { name: 'Carrilero organizador', abbr: 'CRO', desc: `Genera juego desde la banda ${band} con centros tempranos, diagonales y pases filtrados.` },
      { name: 'Lateral', abbr: 'LAT', desc: `Ofrece apoyo por banda ${band} manteniendo equilibrio posicional.` },
      { name: 'Lateral interior', abbr: 'LAI', desc: `Se cierra por dentro como tercer central ${opp} en salida de balón.` }
    ];
  },
  MID: (side) => {
    const list = [
      { name: 'Mediocentro', abbr: 'MC', desc: 'Apoyo posicional equilibrado para conectar defensa y ataque.' },
      { name: 'Pivote organizador', abbr: 'PVO', desc: 'Se ofrece en la base para marcar el ritmo y distribuir en corto y largo.' },
      { name: 'Organizador', abbr: 'OM', desc: 'Sube con el balón, pide apoyos constantes y filtra pases ofensivos.' },
      { name: 'Todocampista', abbr: 'CTD', desc: 'Recorre área a área aportando volumen, conducción y llegada a segunda línea.' },
      { name: 'Organizador todoterreno', abbr: 'CO', desc: 'Se mueve libremente por la medular pidiendo el balón y creando juego.' }
    ];
    if (side === 'C') list.splice(2, 0, { name: 'Medio cierre', abbr: 'MCI', desc: 'Se incrusta entre centrales formando línea de 3 en la salida.' });
    else {
      const adj = side === 'I' ? 'izquierdo' : 'derecho';
      list.push(
        { name: 'Interior abierto', abbr: 'CAB', desc: `Cubre el pasillo exterior/interior ${adj} dando equilibrio.` },
        { name: 'Interior de pasillo', abbr: 'CPA', desc: `Ataca el espacio intermedio ${adj} entre lateral y central rival.` }
      );
    }
    return list;
  },
  AM_W: (side) => {
    const band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: 'Extremo', abbr: 'EXT', desc: `Mantiene amplitud pegado a la banda ${band}, encara y busca centrar.` },
      { name: 'Extremo interior', abbr: 'EXI', desc: `Parte desde la ${band} y recorta hacia dentro liberando el carril.` },
      { name: 'Extremo organizador', abbr: 'EXO', desc: `Se cierra desde la ${band} para crear juego y filtrar el último pase.` },
      { name: 'Delantero interior', abbr: 'DLI', desc: `Busca diagonales agresivas hacia el área desde la ${band} para finalizar.` },
      { name: 'Delantero de pasillo', abbr: 'EPD', desc: `Ataca espacios libres en el área desde la ${band} sin intervenir tanto en la creación.` }
    ];
  },
  AM_C: [
    { name: 'Mediapunta', abbr: 'MP', desc: 'Se ubica entre líneas para enlazar mediocentros y delanteros.' },
    { name: 'Rol libre', abbr: 'LIB', desc: 'Libertad de movimiento para buscar balón y generar ventajas.' },
    { name: 'Delantero sorpresa', abbr: 'DLS', desc: 'Llega con fuerza al área aprovechando los espacios que libera el punta.' }
  ],
  ST: [
    { name: 'Delantero centro', abbr: 'DLC', desc: 'Referencia integral: combina apoyos, juego de espaldas y desmarques.' },
    { name: 'Ariete', abbr: 'ARI', desc: 'Juega al límite del fuera de juego enfocado en rematar dentro del área.' },
    { name: 'Delantero de ruptura central', abbr: 'DRU', desc: 'Ataca continuamente el espacio a la espalda de los centrales por el carril central.' },
    { name: 'Delantero de ruptura izquierdo', abbr: 'DRI', desc: 'Cae hacia el canal izquierdo para estirar la defensa y atacar el espacio.' },
    { name: 'Delantero de ruptura derecho', abbr: 'DRD', desc: 'Cae hacia el canal derecho para estirar la defensa y atacar el espacio.' },
    { name: 'Falso 9', abbr: 'F9', desc: 'Retrocede a zonas intermedias para atraer centrales y generar superioridad interior.' },
    { name: 'Delantero objetivo', abbr: 'DOB', desc: 'Fija centrales, disputa balones largos y descarga de cara.' }
  ]
};

// ===== ROLES SIN BALÓN (SP) =====
const ROLES_OUT_OF_POSSESSION = {
  GK: [
    { name: 'Portero', abbr: 'POR', desc: 'Defensa estándar de portería y salidas controladas.' },
    { name: 'Portero cierre', abbr: 'PCI', desc: 'Adelanta su posición para cortar balones largos a la espalda defensiva.' },
    { name: 'Portero de línea', abbr: 'PLI', desc: 'Permanece cerca de la línea de gol para responder en bloques bajos.' }
  ],
  CB: [
    { name: 'Defensa central', abbr: 'DFC', desc: 'Mantiene la alineación y defiende su zona con equilibrio.' },
    { name: 'Central marcador', abbr: 'CMA', desc: 'Salta de la línea para presionar y chocar con el rival que recibe.' },
    { name: 'Central de cobertura', abbr: 'CC', desc: 'Retrocede unos metros para vigilar la espalda de centrales que saltan.' }
  ],
  DF_LAT: (side) => {
    const opp = side === 'I' ? 'izquierdo' : 'derecho', band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: 'Lateral', abbr: 'LAT', desc: `Defiende el sector ${opp} manteniendo la estructura defensiva.` },
      { name: 'Lateral de contención', abbr: 'LCO', desc: `Prioriza conservar la posición en el costado ${opp} antes que saltar a presionar.` },
      { name: 'Lateral presionante', abbr: 'LPR', desc: `Salta alto por la ${band} para encimar al portador o extremo rival.` },
      { name: 'Central de cobertura', abbr: 'CC', desc: `En línea de 3, cierra hacia el sector ${opp} para cubrir la espalda.` },
      { name: 'Central marcador', abbr: 'CMA', desc: `En línea de 3, salta agresivamente a presionar hacia el lado ${opp}.` },
      { name: 'Defensa central', abbr: 'DFC', desc: 'Mantiene la alineación y defiende su zona con equilibrio.' }
    ];
  },
  WB: (side) => {
    const band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: 'Carrilero de contención', abbr: 'CCO', desc: `Repliega rápido a la línea defensiva ${band} en bloque medio o bajo.` },
      { name: 'Carrilero presionante', abbr: 'CPR', desc: `Presiona arriba por la banda ${band} para dificultar la salida rival.` },
      { name: 'Lateral de contención', abbr: 'LCO', desc: `Prioriza conservar la posición en el costado ${band}.` },
      { name: 'Lateral presionante', abbr: 'LPR', desc: `Salta alto por la ${band} para encimar al portador rival.` }
    ];
  },
  MID: (side) => {
    const list = [
      { name: 'Mediocentro', abbr: 'MC', desc: 'Cubre su carril y bascula de forma equilibrada.' },
      { name: 'Mediocentro de pantalla', abbr: 'MCC', desc: 'Protege el frontal del área y corta líneas de pase sin salir de zona.' },
      { name: 'Mediocentro presionante', abbr: 'MCP', desc: 'Salta hacia adelante con intensidad para recuperar en presión alta.' },
      { name: 'Mediocentro interceptor', abbr: 'CIN', desc: 'Baja a la zona de pivote para frenar recepciones rivales entre líneas.' }
    ];
    if (side === 'C') list.splice(3, 0, { name: 'Mediocentro de cierre', abbr: 'MIC', desc: 'En bloque bajo se mete entre centrales para reforzar el área.' });
    else {
      const adj = side === 'I' ? 'izquierdo' : 'derecho';
      list.push({ name: 'Medio de cobertura', abbr: 'MCO', desc: `Bascula hacia el sector ${adj} para cubrir subidas del lateral ${adj}.` });
    }
    return list;
  },
  AM_W: (side) => {
    const band = side === 'I' ? 'izquierda' : 'derecha';
    return [
      { name: 'Extremo de seguimiento', abbr: 'EXM', desc: `Repliega por la banda ${band} para ayudar al lateral y cerrar líneas.` },
      { name: 'Extremo posicional', abbr: 'EXS', desc: `Mantiene altura media en la ${band} para presionar salida rival.` },
      { name: 'Desmarque abierto', abbr: 'DAB', desc: `Se queda descolgado en banda ${band} al perder el balón para lanzar contras.` },
      { name: 'Desmarque interior', abbr: 'DIN', desc: `Se mantiene arriba cerrándose hacia el carril central desde la ${band}.` }
    ];
  },
  AM_C: [
    { name: 'Desmarque central', abbr: 'DCE', desc: 'Queda libre por el centro a espaldas de los medios rivales.' },
    { name: 'Desmarque a bandas', abbr: 'DBA', desc: 'Se abre hacia los costados libres al robar para iniciar transiciones.' },
    { name: 'Mediapunta presionante', abbr: 'MCP', desc: 'Acosa la salida rival entre líneas y presiona tras pérdida.' }
  ],
  ST: [
    { name: 'Delantero centro', abbr: 'DLC', desc: 'Presión equilibrada sobre los centrales y salida rival.' },
    { name: 'Delantero de seguimiento', abbr: 'DCM', desc: 'Acosa intensamente la salida rival y baja a tapar al pivote.' },
    { name: 'Referencia de contra central', abbr: 'RCC', desc: 'Permanece adelantado en el carril central buscando ganar la espalda.' },
    { name: 'Referencia de contra izquierda', abbr: 'RCI', desc: 'En bloque bajo cae hacia el sector izquierdo para recibir al espacio.' },
    { name: 'Referencia de contra derecha', abbr: 'RCD', desc: 'En bloque bajo cae hacia el sector derecho para recibir al espacio.' }
  ]
};

const LEGACY_ROLE_NAME_MAP = {
  'Portero (GK)': 'Portero',
  'Portero con toque (BPGK)': 'Portero con toque',
  'Portero práctico (NNGK)': 'Portero práctico',
  'Portero cierre (SK)': 'Portero cierre',
  'Portero de línea (LHGK)': 'Portero de línea',
  'Defensa central (CB)': 'Defensa central',
  'Central con toque (BPCB)': 'Central con toque',
  'Central práctico (NNCB)': 'Central práctico',
  'Central adelantado (ACB)': 'Central adelantado',
  'Central marcador / agresivo': 'Central marcador',
  'Medio cierre (Halfback) (Centro)': 'Medio cierre',
  'Mediocentro que se incrusta (Dropping DM) (Centro)': 'Mediocentro de cierre',
  'Mediapunta (AM) (Centro)': 'Mediapunta',
  'Rol libre (Free Role) (Centro)': 'Rol libre',
  'Delantero sorpresa (Shadow Striker)': 'Delantero sorpresa',
  'Desmarque central (AM) (Centro)': 'Desmarque central',
  'Desmarque a bandas (AM) (Izq. / Der.)': 'Desmarque a bandas',
  'Delantero centro (CF)': 'Delantero centro',
  'Ariete (Poacher)': 'Ariete',
  'Delantero de ruptura — Izquierda': 'Delantero de ruptura izquierdo',
  'Delantero de ruptura — Derecha': 'Delantero de ruptura derecho',
  'Falso 9 (False 9)': 'Falso 9',
  'Delantero objetivo (Target Forward)': 'Delantero objetivo',
  'Delantero de seguimiento (Tracking CF)': 'Delantero de seguimiento',
  'Referencia de contra — Izquierda': 'Referencia de contra izquierda',
  'Referencia de contra — Derecha': 'Referencia de contra derecha'
};

function normalizeRoleName(roleName, posCode = '') {
  if (!roleName || typeof roleName !== 'string') return roleName || '';
  const trimmed = roleName.trim();
  if (LEGACY_ROLE_NAME_MAP[trimmed]) return LEGACY_ROLE_NAME_MAP[trimmed];
  if (trimmed === 'Mediocentro presionante (Pressing)' && posCode === 'MP_C') return 'Mediapunta presionante';
  let cleaned = trimmed
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*[—–-]\s*(Izquierda|Derecha|Centro)\s*$/i, '')
    .trim();
  if (cleaned === 'Mediocentro / Centrocampista') return 'Mediocentro';
  if (cleaned === 'Organizador de mediocampo') return 'Organizador';
  if (cleaned === 'Centrocampista abierto') return 'Interior abierto';
  if (cleaned === 'Centrocampista de pasillo') return 'Interior de pasillo';
  if (cleaned === 'Centrocampista interceptor') return 'Mediocentro interceptor';
  if (cleaned === 'Mediocentro que se incrusta') return 'Mediocentro de cierre';
  if (cleaned === 'Extremo / MP de seguimiento') return 'Extremo de seguimiento';
  if (cleaned === 'Extremo / MP estándar') return 'Extremo posicional';
  if (cleaned === 'Central marcador / agresivo') return 'Central marcador';
  return cleaned;
}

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
  const normalized = normalizeRoleName(roleName, posCode);
  const found = getRolesForPos(posCode, mode).find(r => r.name === normalized);
  return found ? found.abbr : normalized.slice(0, 3).toUpperCase();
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

const NUTRITION_DAY_PRESETS = {
  'Descanso': {
    label: 'Descanso / Regeneración',
    choGkg: 3.5, protGkg: 1.8, fatGkg: 1.0,
    plate: { carb: 25, prot: 30, veg: 45 },
    summary: 'Más verduras, frutas y proteína para reparar el músculo sin exceso calórico.',
    preTip: 'Desayuno liviano con fruta, avena o pan integral + huevo o yogur.',
    duringTip: 'Agua fresca a sorbos durante el día (sin bebidas azucaradas).',
    postTip: 'Cena rica en proteína magra, verduras variadas y grasas saludables (palta/oliva).'
  },
  'Carga Baja/Media': {
    label: 'Entreno Carga Baja / Media',
    choGkg: 5.0, protGkg: 1.8, fatGkg: 1.0,
    plate: { carb: 35, prot: 30, veg: 35 },
    summary: 'Plato equilibrado: energía suficiente para entrenar bien y recuperar rápido.',
    preTip: '2–3 h antes: arroz, pasta o pan con proteína liviana (pollo, atún o huevo) + fruta.',
    duringTip: 'Agua en pausas; si entrenas más de 60 min, suma 1 fruta o isotónica.',
    postTip: 'Dentro de 30–60 min: leche/yogur con fruta o sándwich con proteína.'
  },
  'Carga Alta': {
    label: 'Entreno Carga Alta / Doble Turno',
    choGkg: 6.5, protGkg: 2.0, fatGkg: 1.0,
    plate: { carb: 50, prot: 25, veg: 25 },
    summary: 'Medio plato de carbohidratos para llenar el tanque de energía y evitar fatiga.',
    preTip: '2–3 h antes: plato fuerte de pasta, arroz o papa + proteína magra; 45 min antes: plátano.',
    duringTip: 'Hidratación constante (500–750 ml/h) + bebida isotónica con electrolitos.',
    postTip: 'Recuperación rápida (primeros 30 min): carbohidrato + proteína (ej. batido o arroz con pollo).'
  },
  'Pre-Partido (MD-1)': {
    label: 'Pre-Partido (MD-1 · Carga de Glucógeno)',
    choGkg: 7.0, protGkg: 1.8, fatGkg: 0.9,
    plate: { carb: 55, prot: 25, veg: 20 },
    summary: 'Llenar los depósitos de energía antes del partido, evitando frituras y salsas pesadas.',
    preTip: 'Comidas basadas en arroz, fideos, papas o pan blanco/suave + proteína magra.',
    duringTip: 'Tomar agua con regularidad durante todo el día hasta que la orina salga clara.',
    postTip: 'Cena pre-partido fácil de digerir (pasta/arroz + pollo/pescado) y dormir bien.'
  },
  'Día de Partido (MD)': {
    label: 'Día de Partido (MD)',
    choGkg: 7.5, protGkg: 1.8, fatGkg: 0.8,
    plate: { carb: 60, prot: 25, veg: 15 },
    summary: 'Energía rápida y digestión liviana: cero frituras ni comidas nuevas antes de jugar.',
    preTip: '3–4 h antes: carbohidratos simples/medios + poca fibra; 60 min antes: plátano o barra.',
    duringTip: 'Agua e isotónica en calentamiento, entretiempo y pausas de hidratación.',
    postTip: 'Primeros 30 min post-partido: reponer líquido + carbohidratos y proteína.'
  },
  'Post-Partido (MD+1)': {
    label: 'Post-Partido (MD+1 · Recuperación)',
    choGkg: 5.5, protGkg: 2.0, fatGkg: 1.0,
    plate: { carb: 40, prot: 30, veg: 30 },
    summary: 'Reconstruir fibras musculares, bajar inflamación y recuperar electrolitos.',
    preTip: 'Desayuno completo con proteína, fruta rica en antioxidantes y carbohidratos.',
    duringTip: 'Reponer líquidos y sales minerales durante la mañana y sesión regenerativa.',
    postTip: 'Almuerzo y cena con proteína de calidad, frutos rojos/verduras y pescado o aceite de oliva.'
  }
};

const PSYCHOLOGY_FOCUS_ROUTINES = [
  'Respiración 4-7-8 (2 min antes de salir)',
  'Visualización de 3 acciones positivas',
  'Palabra clave de foco en cancha',
  'Reset mental en 5 segundos tras un error',
  'Rutina de descanso sin pantallas (45 min antes de dormir)'
];

function createDefaultTeamNutritionPlan() {
  return {
    dayType: 'Carga Baja/Media',
    hydrationGoalL: 2.5,
    preTip: NUTRITION_DAY_PRESETS['Carga Baja/Media'].preTip,
    duringTip: NUTRITION_DAY_PRESETS['Carga Baja/Media'].duringTip,
    postTip: NUTRITION_DAY_PRESETS['Carga Baja/Media'].postTip,
    notes: ''
  };
}

function getEffectiveNutritionPlan(p) {
  if (!appState.teamNutritionPlan) appState.teamNutritionPlan = createDefaultTeamNutritionPlan();
  const team = appState.teamNutritionPlan;
  const pn = p?.nutrition || {};
  const dayType = (pn.dayType && pn.dayType !== 'Auto' && NUTRITION_DAY_PRESETS[pn.dayType])
    ? pn.dayType
    : (NUTRITION_DAY_PRESETS[team.dayType] ? team.dayType : 'Carga Baja/Media');
  const preset = NUTRITION_DAY_PRESETS[dayType] || NUTRITION_DAY_PRESETS['Carga Baja/Media'];
  const weightKg = Number(p?.weight) || 70;
  const hydrationGoalL = Number(pn.hydrationGoalL) > 0
    ? Number(pn.hydrationGoalL)
    : Number(team.hydrationGoalL) || Number(Math.max(2.0, Math.min(4.0, weightKg * 0.038)).toFixed(1));
  return {
    dayType,
    preset,
    hydrationGoalL,
    electrolytes: pn.electrolytes || '500 ml isotónica en sesiones > 60 min',
    preTip: team.preTip || preset.preTip,
    duringTip: team.duringTip || preset.duringTip,
    postTip: team.postTip || preset.postTip,
    playerTip: pn.playerTip || team.notes || preset.summary,
    choGrams: Math.round(preset.choGkg * weightKg),
    protGrams: Math.round(preset.protGkg * weightKg),
    fatGrams: Math.round(preset.fatGkg * weightKg)
  };
}

function calcHydrationSweatMetrics(weightPre, weightPost) {
  const pre = Number(weightPre) || 0;
  const post = Number(weightPost) || 0;
  if (pre <= 0 || post <= 0) return null;
  const lossKg = Number(Math.max(0, pre - post).toFixed(2));
  const sweatLossPct = Number(((lossKg / pre) * 100).toFixed(2));
  const litersToReplace = Number((lossKg * 1.5).toFixed(2));
  const status = sweatLossPct >= 2 ? 'Alerta' : sweatLossPct >= 1 ? 'Precaución' : 'Óptimo';
  return { weightPre: pre, weightPost: post, lossKg, sweatLossPct, litersToReplace, status };
}

function calcBodyCompMetrics(weightKg, heightCm, fatPct, musclePct, sum6FoldsMm) {
  const w = Number(weightKg) || 0;
  const hM = (Number(heightCm) || 175) / 100;
  const fat = Number(fatPct) || 0;
  const musc = Number(musclePct) || 0;
  const sum6 = Number(sum6FoldsMm) || 0;
  if (w <= 0) return null;
  const bmi = hM > 0 ? Number((w / (hM * hM)).toFixed(1)) : 0;
  const fatKg = fat > 0 ? Number(((w * fat) / 100).toFixed(1)) : 0;
  const leanKg = fat > 0 ? Number((w - fatKg).toFixed(1)) : 0;
  const muscleKg = musc > 0 ? Number(((w * musc) / 100).toFixed(1)) : 0;
  return { weightKg: w, fatPct: fat, musclePct: musc, sum6FoldsMm: sum6, bmi, fatKg, leanKg, muscleKg };
}

function ensurePlayerMedicalData(p) {
  if (!p) return;
  if (!p.clinicalStatus) {
    p.clinicalStatus = 'Óptimo';
  }
  if (!p.injuryData) {
    p.injuryData = { diagnosis: '', severity: 'Leve', startDate: TODAY, daysOut: 0, returnDate: '', notes: '' };
  }
  if (!p.medicalAssessments) {
    p.medicalAssessments = { hooper: [], tqr: [], srpe: [], restq36: [] };
  }
  if (!p.kinesioSessions) {
    p.kinesioSessions = [];
  }
  if (!p.nutrition) {
    const defWater = Number(Math.max(2.0, Math.min(4.0, (Number(p.weight) || 70) * 0.038)).toFixed(1));
    p.nutrition = {
      dayType: 'Auto',
      hydrationGoalL: defWater,
      electrolytes: '500 ml isotónica en sesiones > 60 min',
      playerTip: '',
      hydrationLogs: [],
      supplements: [],
      bodyCompLogs: []
    };
  } else {
    if (!Array.isArray(p.nutrition.hydrationLogs)) p.nutrition.hydrationLogs = [];
    if (!Array.isArray(p.nutrition.supplements)) p.nutrition.supplements = [];
    if (!Array.isArray(p.nutrition.bodyCompLogs)) p.nutrition.bodyCompLogs = [];
    if (!p.nutrition.dayType) p.nutrition.dayType = 'Auto';
  }
  if (!p.psychology) {
    p.psychology = {
      focusRoutine: PSYCHOLOGY_FOCUS_ROUTINES[0],
      playerFocusTip: 'Respira profundo 3 veces antes de entrar a cancha y concéntrate en tu primera acción simple.',
      mentalLogs: [],
      rehabAdherence: { adherencePct: 100, mood: 'Motivado', weeklyGoal: '', lastUpdate: TODAY, notes: '' }
    };
  } else {
    if (!Array.isArray(p.psychology.mentalLogs)) p.psychology.mentalLogs = [];
    if (!p.psychology.rehabAdherence) {
      p.psychology.rehabAdherence = { adherencePct: 100, mood: 'Motivado', weeklyGoal: '', lastUpdate: TODAY, notes: '' };
    }
  }
}

const MED_TEST_AUTO_PROTOCOL = {
  hooper:  { frequency: 'Diario',    time: '~30 min pre-entreno',  startDate: '2026-12-01' },
  tqr:     { frequency: 'Diario',    time: 'Antes 1ra sesión',     startDate: '2026-12-01' },
  srpe:    { frequency: 'Diario',    time: '~20 min post-sesión',  startDate: '2026-12-01' },
  restq36: { frequency: 'Quincenal', time: 'Control quincenal',    startDate: '2026-12-09' }
};

function createDefaultScheduledMedTests() {
  return [
    { id: 'smt_hooper',  instrument: 'hooper',  frequency: MED_TEST_AUTO_PROTOCOL.hooper.frequency,  target: 'ALL', startDate: MED_TEST_AUTO_PROTOCOL.hooper.startDate,  time: MED_TEST_AUTO_PROTOCOL.hooper.time },
    { id: 'smt_tqr',     instrument: 'tqr',     frequency: MED_TEST_AUTO_PROTOCOL.tqr.frequency,     target: 'ALL', startDate: MED_TEST_AUTO_PROTOCOL.tqr.startDate,     time: MED_TEST_AUTO_PROTOCOL.tqr.time },
    { id: 'smt_srpe',    instrument: 'srpe',    frequency: MED_TEST_AUTO_PROTOCOL.srpe.frequency,    target: 'ALL', startDate: MED_TEST_AUTO_PROTOCOL.srpe.startDate,    time: MED_TEST_AUTO_PROTOCOL.srpe.time },
    { id: 'smt_restq36', instrument: 'restq36', frequency: MED_TEST_AUTO_PROTOCOL.restq36.frequency, target: 'ALL', startDate: MED_TEST_AUTO_PROTOCOL.restq36.startDate, time: MED_TEST_AUTO_PROTOCOL.restq36.time }
  ];
}

function createDefaultScheduledPhysicalTests() {
  return [];
}

function isoDayDiff(fromIso, toIso) {
  const [y1, m1, d1] = (fromIso || TODAY).split('-').map(Number);
  const [y2, m2, d2] = (toIso || TODAY).split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

function addDaysIsoUtc(isoDate, deltaDays) {
  const [y, m, d] = (isoDate || TODAY).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

function matchesScheduledFrequency(item, isoDate) {
  const diff = isoDayDiff(item.startDate, isoDate);
  if (diff < 0) return false;
  if (item.frequency === 'Diario') return true;
  if (item.frequency === 'Semanal') return diff % 7 === 0;
  if (item.frequency === 'Quincenal') return diff % 14 === 0;
  if (item.frequency === 'Mensual') {
    const [y, m, d] = isoDate.split('-').map(Number);
    const startDay = Number(item.startDate.split('-')[2]);
    const lastDayOfMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return d === Math.min(startDay, lastDayOfMonth);
  }
  return diff === 0;
}

function getNextScheduledDateForItem(item, fromIso = TODAY) {
  if (!item || !item.startDate) return fromIso;
  const start = item.startDate;
  if (isoDayDiff(fromIso, start) >= 0) return start;
  if (item.frequency === 'Diario') return fromIso;
  if (item.frequency === 'Semanal' || item.frequency === 'Quincenal') {
    const step = item.frequency === 'Semanal' ? 7 : 14;
    const diff = isoDayDiff(start, fromIso);
    const rem = diff % step;
    return rem === 0 ? fromIso : addDaysIsoUtc(fromIso, step - rem);
  }
  if (item.frequency === 'Mensual') {
    const startDay = Number(start.split('-')[2]);
    let [y, m, d] = fromIso.split('-').map(Number);
    let lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    let targetDay = Math.min(startDay, lastDay);
    if (d <= targetDay) {
      return `${y}-${String(m).padStart(2, '0')}-${String(targetDay).padStart(2, '0')}`;
    }
    m += 1;
    if (m > 12) { m = 1; y += 1; }
    lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    targetDay = Math.min(startDay, lastDay);
    return `${y}-${String(m).padStart(2, '0')}-${String(targetDay).padStart(2, '0')}`;
  }
  return start;
}

function getScheduledTestsForDate(isoDate, playerId = null) {
  const all = appState.scheduledMedTests || [];
  if (playerId) {
    const indKeys = new Set(
      all
        .filter(t => t.target !== 'ALL' && Number(t.target) === Number(playerId))
        .map(t => t.instrument)
    );
    return all.filter(t => {
      const isForPlayer = t.target !== 'ALL' && Number(t.target) === Number(playerId);
      const isTeam = t.target === 'ALL';
      if (!isForPlayer && !isTeam) return false;
      if (isTeam && indKeys.has(t.instrument)) return false;
      return matchesScheduledFrequency(t, isoDate);
    });
  }
  return all.filter(t => matchesScheduledFrequency(t, isoDate));
}

function getScheduledPhysicalTestsForDate(isoDate, playerId = null, groupOnly = false) {
  return (appState.scheduledPhysicalTests || []).filter(t => {
    if (groupOnly && t.target !== 'ALL') return false;
    if (!groupOnly && t.target !== 'ALL' && playerId && Number(t.target) !== Number(playerId)) return false;
    return matchesScheduledFrequency(t, isoDate);
  });
}

function hasPlayerAnsweredTestOnDate(p, instKey, isoDate) { return Boolean(p?.medicalAssessments?.[instKey]?.some(item => item.date === isoDate)); }
function hasPlayerPhysicalTestOnDate(p, isoDate) { return Boolean(p?.physicalTests?.some(item => item.date === isoDate)); }

const STAFF_ONLY_PHYSICAL_CATEGORIES = new Set(['wblt_ankle', 'hip_mobility', 'hamstring_ext', 'thoracic_mob']);

function isStaffOnlyPhysicalTestName(testName = '') {
  const proto = detectPhysicalProtocolFromName(testName);
  return STAFF_ONLY_PHYSICAL_CATEGORIES.has(proto);
}

function isStaffOnlyPhysicalEntry(entry) {
  if (!entry) return false;
  if (entry.staffOnly) return true;
  if (entry.category && STAFF_ONLY_PHYSICAL_CATEGORIES.has(entry.category)) return true;
  if (entry.testName && isStaffOnlyPhysicalTestName(entry.testName)) return true;
  return false;
}

const PHYSICAL_EVAL_PROTOCOLS = [
  {
    key: 'force_platform',
    shortName: 'Plataformas (CMJ / DJ)',
    name: 'Plataformas de Fuerza (ForceDecks / Hawkin Dynamics)',
    group: 'Fuerza Explosiva',
    staffOnly: false,
    scheduleValue: 'Plataformas de Fuerza (CMJ / DJ)',
    formulaDesc: 'Altura = (g·Tv²)/8 · RSI-mod = h/T_contr · RFD = ΔF/Δt · Asim = |I−D|/max(I,D)×100'
  },
  {
    key: 'fv_sprint',
    shortName: 'Perfil F-V (Sprints)',
    name: 'Perfil Fuerza-Velocidad Horizontal (10 / 20 / 30m)',
    group: 'Perfil F-V',
    staffOnly: false,
    scheduleValue: 'Perfil Fuerza-Velocidad Horizontal (Sprints 10/20/30m)',
    formulaDesc: 'Morin-Samozino: x(t)=V0(t+τ·e^(-t/τ)−τ) · a0=V0/τ · F0=m·a0 · Pmax=(F0·V0)/4 · SFV=−F0rel/V0'
  },
  {
    key: 'nordbord',
    shortName: 'NordBord (Isquios)',
    name: 'NordBord — Fuerza Excéntrica Isquiotibiales',
    group: 'Prevención Lesiones',
    staffOnly: false,
    scheduleValue: 'NordBord (Isquiotibiales)',
    formulaDesc: 'Prom = (I+D)/2 · Rel = F/m · Asim = |I−D|/max(I,D)×100 · Ref: >337–400 N y Asim <10–15%'
  },
  {
    key: 'forceframe',
    shortName: 'ForceFrame (Cadera)',
    name: 'ForceFrame — Cadera Aductores/Abductores (45° / 60°)',
    group: 'Prevención Lesiones',
    staffOnly: false,
    scheduleValue: 'ForceFrame (Aductores/Abductores 45°/60°)',
    formulaDesc: 'Ratio Ad/Ab = Ad/Ab (ref ≥0.90) · Asim = |I−D|/max(I,D)×100 (<10–15%) · Rel = Ad/m'
  },
  {
    key: 'wblt_ankle',
    shortName: 'Tobillo (WBLT)',
    name: 'Tobillo Dorsiflexión — Weight-Bearing Lunge Test (WBLT)',
    group: 'Movilidad Clínica (Solo CT)',
    staffOnly: true,
    scheduleValue: 'Tobillo Dorsiflexión (WBLT)',
    formulaDesc: 'Ref élite: 35°–45° o 10–14 cm (1 cm ≈ 3.6°) · Dif = |I−D| · Bandera roja: >1.5–2 cm o >4°'
  },
  {
    key: 'hip_mobility',
    shortName: 'Cadera (RI/RE · Thomas · BKFO)',
    name: 'Cadera — Rotaciones RI/RE, Thomas Modificado y BKFO',
    group: 'Movilidad Clínica (Solo CT)',
    staffOnly: true,
    scheduleValue: 'Cadera Clínica (RI/RE · Thomas · BKFO)',
    formulaDesc: 'TROM = RI+RE (RI 30–40°, RE 40–50°, alerta RI <25–30°) · Thomas: muslo ≤0° y rodilla 80–90° · BKFO: |I−D| ≤1.5–2 cm'
  },
  {
    key: 'hamstring_ext',
    shortName: 'Isquios (AKE 90-90 · SLR)',
    name: 'Complejo Isquiotibial — Extensibilidad AKE (90-90) y SLR',
    group: 'Movilidad Clínica (Solo CT)',
    staffOnly: true,
    scheduleValue: 'Isquiotibiales Extensibilidad (AKE 90-90 / SLR)',
    formulaDesc: 'AKE Ext = 180° − faltante (ref faltante <15–20° / 160–165°) · SLR ref 75°–85° · Dif = |I−D|'
  },
  {
    key: 'thoracic_mob',
    shortName: 'Torácica (Lumbar Locked)',
    name: 'Movilidad Torácica y Lumbar — Lumbar Locked Rotation (T1–T2)',
    group: 'Movilidad Clínica (Solo CT)',
    staffOnly: true,
    scheduleValue: 'Movilidad Torácica (Lumbar Locked Rotation)',
    formulaDesc: 'Ref: 45°–50° por lado · Prom = (I+D)/2 · Simetría Dif = |I−D| < 5°'
  },
  {
    key: 'standard',
    shortName: 'Pruebas Físicas',
    name: 'Velocidad 30m · Test Yo-Yo · Salto Vertical (CMJ) · Agilidad (T-Test) · % Grasa',
    group: 'Pruebas Físicas',
    staffOnly: false,
    scheduleValue: 'Velocidad 30m',
    formulaDesc: '30m (≤4.05s Exc · ≤4.30s Bueno) · Yo-Yo (≥19 Exc · ≥16 Bueno) · CMJ (≥40cm Exc · ≥34cm Bueno) · T-Test (≤9.6s Exc · ≤10.4s Bueno) · % Grasa (8–12% Óptimo)'
  }
];

function detectPhysicalProtocolFromName(testName = '') {
  const n = String(testName || '').toLowerCase();
  if (n.includes('plataforma') || n.includes('forcedeck') || n.includes('hawkin') || n.includes('drop jump') || n.includes('cmj / dj')) return 'force_platform';
  if (n.includes('fuerza-velocidad') || n.includes('f-v') || n.includes('1080') || n.includes('stalker') || n.includes('10/20/30')) return 'fv_sprint';
  if (n.includes('nordbord') || n.includes('nórdico') || n.includes('nordico') || n.includes('isquio excéntric')) return 'nordbord';
  if (n.includes('forceframe') || n.includes('aductor') || n.includes('abductor') || n.includes('45°/60°')) return 'forceframe';
  if (n.includes('wblt') || n.includes('tobillo') || n.includes('dorsiflex') || n.includes('estocada')) return 'wblt_ankle';
  if (n.includes('thomas') || n.includes('bkfo') || n.includes('fall out') || n.includes('ri/re') || n.includes('cadera clínica') || n.includes('rotación interna')) return 'hip_mobility';
  if (n.includes('ake') || n.includes('90-90') || n.includes('slr') || n.includes('extensibilidad') || n.includes('pierna recta')) return 'hamstring_ext';
  if (n.includes('torácic') || n.includes('toracic') || n.includes('lumbar locked') || n.includes('t1-t2')) return 'thoracic_mob';
  return 'standard';
}

function detectStandardFieldFocusFromName(testName = '') {
  const n = String(testName || '').toLowerCase();
  if (n.includes('30m') || n.includes('velocidad')) return 'testSprint';
  if (n.includes('yo-yo') || n.includes('yoyo') || n.includes('resistencia')) return 'testYoyo';
  if (n.includes('cmj') || n.includes('salto')) return 'testCmj';
  if (n.includes('t-test') || n.includes('agilidad')) return 'testAgility';
  if (n.includes('grasa') || n.includes('antropometr')) return 'testFat';
  return '';
}

function calcBilateralAsymmetry(leftVal, rightVal) {
  const l = Number(leftVal) || 0, r = Number(rightVal) || 0;
  if (l <= 0 || r <= 0) return null;
  const maxV = Math.max(l, r);
  const pct = Number(((Math.abs(l - r) / maxV) * 100).toFixed(1));
  const dom = Math.abs(l - r) < 0.01 ? 'Igual' : (l > r ? 'Izq' : 'Der');
  const tone = pct > 15 ? 'danger' : pct >= 10 ? 'warn' : 'ok';
  return { pct, dom, tone };
}

function calcForcePlatformMetrics(inp = {}) {
  const g = 9.81;
  let cmjFlightS = Number(inp.cmjFlightS) || 0;
  let cmjHeightCm = Number(inp.cmjHeightCm) || 0;
  if (cmjFlightS > 0 && cmjHeightCm <= 0) {
    cmjHeightCm = Number((((g * cmjFlightS * cmjFlightS) / 8) * 100).toFixed(1));
  } else if (cmjHeightCm > 0 && cmjFlightS <= 0) {
    cmjFlightS = Number(Math.sqrt((8 * (cmjHeightCm / 100)) / g).toFixed(3));
  }
  const cmjContrTimeS = Number(inp.cmjContrTimeS) || 0;
  const rsiMod = (cmjHeightCm > 0 && cmjContrTimeS > 0) ? Number(((cmjHeightCm / 100) / cmjContrTimeS).toFixed(2)) : 0;

  const rfdDeltaF = Number(inp.rfdDeltaF) || 0;
  const rfdDeltaMs = Number(inp.rfdDeltaMs) || 0;
  const rfdDirect = Number(inp.rfdDirect) || 0;
  const rfdNs = rfdDirect > 0 ? Math.round(rfdDirect) : (rfdDeltaF > 0 && rfdDeltaMs > 0 ? Math.round(rfdDeltaF / (rfdDeltaMs / 1000)) : 0);

  const excLeftN = Number(inp.excLeftN) || 0, excRightN = Number(inp.excRightN) || 0;
  const concLeftN = Number(inp.concLeftN) || 0, concRightN = Number(inp.concRightN) || 0;
  const excAsym = calcBilateralAsymmetry(excLeftN, excRightN);
  const concAsym = calcBilateralAsymmetry(concLeftN, concRightN);

  const djDropCm = Number(inp.djDropCm) || 0;
  const djContactS = Number(inp.djContactS) || 0;
  let djFlightS = Number(inp.djFlightS) || 0;
  let djHeightCm = Number(inp.djHeightCm) || 0;
  if (djFlightS > 0 && djHeightCm <= 0) {
    djHeightCm = Number((((g * djFlightS * djFlightS) / 8) * 100).toFixed(1));
  } else if (djHeightCm > 0 && djFlightS <= 0) {
    djFlightS = Number(Math.sqrt((8 * (djHeightCm / 100)) / g).toFixed(3));
  }
  const djRsi = (djHeightCm > 0 && djContactS > 0) ? Number(((djHeightCm / 100) / djContactS).toFixed(2)) : 0;
  const djRsiRatio = (djFlightS > 0 && djContactS > 0) ? Number((djFlightS / djContactS).toFixed(2)) : 0;

  const maxAsym = Math.max(excAsym ? excAsym.pct : 0, concAsym ? concAsym.pct : 0);
  const status = maxAsym > 15 ? 'Alerta' : maxAsym >= 10 ? 'Precaución' : 'Óptimo';

  return {
    cmjFlightS, cmjHeightCm, cmjContrTimeS, rsiMod,
    rfdDeltaF, rfdDeltaMs, rfdNs,
    excLeftN, excRightN, excAsymPct: excAsym ? excAsym.pct : 0, excDom: excAsym ? excAsym.dom : '',
    concLeftN, concRightN, concAsymPct: concAsym ? concAsym.pct : 0, concDom: concAsym ? concAsym.dom : '',
    djDropCm, djContactS, djFlightS, djHeightCm, djRsi, djRsiRatio, status
  };
}

function calcFvSprintMetrics(inp = {}) {
  const massKg = Number(inp.massKg) || 75;
  const heightCm = Number(inp.heightCm) || 178;
  const t10 = Number(inp.t10) || 0;
  const t20 = Number(inp.t20) || 0;
  const t30 = Number(inp.t30) || 0;
  const vmaxDirect = Number(inp.vmaxDirect) || 0;

  if (t10 <= 0 || t20 <= t10 || t30 <= t20) {
    return null;
  }

  const v010 = Number((10 / t10).toFixed(2));
  const v1020 = Number((10 / (t20 - t10)).toFixed(2));
  const v2030 = Number((10 / (t30 - t20)).toFixed(2));

  // Corrección de inicio de fotocélulas/radar (Samozino et al., 2016: +0.30 s desde primera producción de fuerza)
  const tShift = t10 < 2.0 ? 0.30 : 0;
  const pts = [
    { t: t10 + tShift, d: 10 },
    { t: t20 + tShift, d: 20 },
    { t: t30 + tShift, d: 30 }
  ];
  const evalTau = (tau) => {
    let num = 0, den = 0;
    const fs = pts.map(pt => pt.t + tau * Math.exp(-pt.t / tau) - tau);
    if (vmaxDirect > 0) {
      let err = 0;
      pts.forEach((pt, idx) => { const pred = vmaxDirect * fs[idx]; err += (pred - pt.d) * (pred - pt.d); });
      return { v0: vmaxDirect, err };
    }
    pts.forEach((pt, idx) => { num += fs[idx] * pt.d; den += fs[idx] * fs[idx]; });
    const v0 = den > 0 ? num / den : 9.0;
    let err = 0;
    pts.forEach((pt, idx) => { const pred = v0 * fs[idx]; err += (pred - pt.d) * (pred - pt.d); });
    return { v0, err };
  };

  let bestTau = 1.20, bestRes = evalTau(1.20);
  for (let tau = 0.65; tau <= 2.40; tau += 0.02) {
    const r = evalTau(tau);
    if (r.err < bestRes.err && r.v0 >= 6.0 && r.v0 <= 12.5) { bestRes = r; bestTau = tau; }
  }
  const low = Math.max(0.60, bestTau - 0.03), high = Math.min(2.45, bestTau + 0.03);
  for (let tau = low; tau <= high; tau += 0.002) {
    const r = evalTau(tau);
    if (r.err < bestRes.err && r.v0 >= 6.0 && r.v0 <= 12.5) { bestRes = r; bestTau = tau; }
  }

  const v0 = Number(bestRes.v0.toFixed(2));
  const tau = Number(bestTau.toFixed(2));
  const a0 = Number((v0 / tau).toFixed(2));
  const f0Rel = a0;
  const f0N = Math.round(massKg * f0Rel);
  const pmaxRel = Number(((f0Rel * v0) / 4).toFixed(2));
  const pmaxW = Math.round((f0N * v0) / 4);
  const sfv = Number((-f0Rel / v0).toFixed(2));
  const optSfv = 0.88; // Referencia fútbol élite (Morin & Samozino)
  const fvImbPct = Math.round((Math.abs(sfv) / optSfv) * 100);

  let deficit = 'Equilibrado';
  let recommendation = 'Perfil F-V balanceado: mantener trabajo mixto de aceleración y velocidad máxima.';
  if (fvImbPct < 90 || (f0Rel < 7.2 && v0 >= 8.9)) {
    deficit = 'Déficit de Fuerza';
    recommendation = 'Priorizar fuerza horizontal inicial (0–15 m), salidas con carga/trineo pesado y empuje.';
  } else if (fvImbPct > 110 || (v0 < 8.5 && f0Rel >= 8.2)) {
    deficit = 'Déficit de Velocidad';
    recommendation = 'Priorizar velocidad máxima lanzada (20–40 m), sprints asistidos y frecuencia de zancada.';
  }

  return {
    massKg, heightCm, t10, t20, t30,
    v010, v1020, v2030, v0, tau, a0,
    f0N, f0Rel, pmaxW, pmaxRel, sfv, fvImbPct,
    deficit, recommendation
  };
}

function calcNordBordMetrics(inp = {}) {
  const massKg = Number(inp.massKg) || 75;
  const leftN = Number(inp.leftN) || 0;
  const rightN = Number(inp.rightN) || 0;
  if (leftN <= 0 && rightN <= 0) return null;
  const avgN = Math.round(leftN > 0 && rightN > 0 ? (leftN + rightN) / 2 : Math.max(leftN, rightN));
  const minN = (leftN > 0 && rightN > 0) ? Math.min(leftN, rightN) : avgN;
  const relLeft = massKg > 0 && leftN > 0 ? Number((leftN / massKg).toFixed(2)) : 0;
  const relRight = massKg > 0 && rightN > 0 ? Number((rightN / massKg).toFixed(2)) : 0;
  const relAvg = massKg > 0 ? Number((avgN / massKg).toFixed(2)) : 0;
  const asym = calcBilateralAsymmetry(leftN, rightN);
  const asymPct = asym ? asym.pct : 0;
  const domSide = asym ? asym.dom : '';

  let status = 'Óptimo';
  let interpretation = 'Valores protectores adecuados (>337–400 N según peso corporal y asimetría <10%).';
  if (asymPct > 15 || minN < 337 || (relAvg > 0 && relAvg < 4.0)) {
    status = 'Alerta';
    interpretation = minN < 337 && asymPct > 15
      ? 'Riesgo elevado: fuerza bajo umbral (<337 N) y asimetría >15%.'
      : minN < 337
        ? 'Fuerza excéntrica por debajo del umbral protector (<337 N).'
        : 'Asimetría bilateral crítica (>15%): priorizar corrección unilateral.';
  } else if (asymPct >= 10 || (minN < 400 && relAvg < 4.8)) {
    status = 'Precaución';
    interpretation = asymPct >= 10
      ? 'Asimetría en zona de vigilancia (10–15%): reforzar pierna débil.'
      : 'En rango base (337–399 N): objetivo progresar hacia ≥400 N o ≥4.8 N/kg.';
  }

  return { massKg, leftN, rightN, avgN, minN, relLeft, relRight, relAvg, asymPct, domSide, status, interpretation };
}

function calcForceFrameAngle(adL, adR, abL, abR, massKg) {
  const aL = Number(adL) || 0, aR = Number(adR) || 0, bL = Number(abL) || 0, bR = Number(abR) || 0;
  if (aL <= 0 && aR <= 0 && bL <= 0 && bR <= 0) return null;
  const adAsym = calcBilateralAsymmetry(aL, aR);
  const abAsym = calcBilateralAsymmetry(bL, bR);
  const ratioL = (aL > 0 && bL > 0) ? Number((aL / bL).toFixed(2)) : 0;
  const ratioR = (aR > 0 && bR > 0) ? Number((aR / bR).toFixed(2)) : 0;
  const ratioAvg = ((aL + aR) > 0 && (bL + bR) > 0) ? Number(((aL + aR) / (bL + bR)).toFixed(2)) : 0;
  const adAvg = Math.round(aL > 0 && aR > 0 ? (aL + aR) / 2 : Math.max(aL, aR));
  const abAvg = Math.round(bL > 0 && bR > 0 ? (bL + bR) / 2 : Math.max(bL, bR));
  const adRel = massKg > 0 && adAvg > 0 ? Number((adAvg / massKg).toFixed(2)) : 0;
  const maxAsym = Math.max(adAsym ? adAsym.pct : 0, abAsym ? abAsym.pct : 0);

  let status = 'Óptimo';
  if ((ratioAvg > 0 && ratioAvg < 0.80) || maxAsym > 15) status = 'Alerta';
  else if ((ratioAvg > 0 && ratioAvg < 0.90) || maxAsym >= 10) status = 'Precaución';

  return {
    adL: aL, adR: aR, abL: bL, abR: bR, adAvg, abAvg, adRel,
    adAsymPct: adAsym ? adAsym.pct : 0, adDom: adAsym ? adAsym.dom : '',
    abAsymPct: abAsym ? abAsym.pct : 0, abDom: abAsym ? abAsym.dom : '',
    ratioL, ratioR, ratioAvg, status
  };
}

function calcForceFrameMetrics(inp = {}) {
  const massKg = Number(inp.massKg) || 75;
  const deg45 = calcForceFrameAngle(inp.ad45L, inp.ad45R, inp.ab45L, inp.ab45R, massKg);
  const deg60 = calcForceFrameAngle(inp.ad60L, inp.ad60R, inp.ab60L, inp.ab60R, massKg);
  if (!deg45 && !deg60) return null;
  const rank = { 'Óptimo': 0, 'Precaución': 1, 'Alerta': 2 };
  const s45 = deg45 ? deg45.status : 'Óptimo';
  const s60 = deg60 ? deg60.status : 'Óptimo';
  const status = rank[s45] >= rank[s60] ? s45 : s60;
  const interpretation = status === 'Alerta'
    ? 'Riesgo inguinal / pubalgia: ratio Ad/Ab <0.80 o asimetría >15%.'
    : status === 'Precaución'
      ? 'Zona de prevención: fortalecer aductores/estabilidad de cadera (objetivo ratio ≥0.90, asim <10%).'
      : 'Balance de cadera óptimo (ratio Ad/Ab ≥0.90 y asimetría <10%).';
  return { massKg, deg45, deg60, status, interpretation };
}

function calcWbltAnkleMetrics(inp = {}) {
  let cmL = Number(inp.cmL) || 0, cmR = Number(inp.cmR) || 0;
  let degL = Number(inp.degL) || 0, degR = Number(inp.degR) || 0;
  if (cmL <= 0 && cmR <= 0 && degL <= 0 && degR <= 0) return null;

  // Conversión orientativa clínica WBLT (Konor et al.: 1 cm ≈ 3.6°) si se midió solo una unidad
  let estDeg = false, estCm = false;
  if (degL <= 0 && cmL > 0) { degL = Number((cmL * 3.6).toFixed(1)); estDeg = true; }
  if (degR <= 0 && cmR > 0) { degR = Number((cmR * 3.6).toFixed(1)); estDeg = true; }
  if (cmL <= 0 && degL > 0) { cmL = Number((degL / 3.6).toFixed(1)); estCm = true; }
  if (cmR <= 0 && degR > 0) { cmR = Number((degR / 3.6).toFixed(1)); estCm = true; }

  const diffCm = (cmL > 0 && cmR > 0) ? Number(Math.abs(cmL - cmR).toFixed(1)) : 0;
  const diffDeg = (degL > 0 && degR > 0) ? Number(Math.abs(degL - degR).toFixed(1)) : 0;
  const minCm = (cmL > 0 && cmR > 0) ? Math.min(cmL, cmR) : Math.max(cmL, cmR);
  const minDeg = (degL > 0 && degR > 0) ? Math.min(degL, degR) : Math.max(degL, degR);
  const weakSide = (degL > 0 && degR > 0 && Math.abs(degL - degR) >= 0.5) ? (degL < degR ? 'Izq' : 'Der') : '';

  let status = 'Óptimo';
  let interpretation = 'Dorsiflexión de élite (35°–45° / 10–14 cm) y simetría segura (≤1.5 cm / ≤4°).';
  if (diffCm > 1.5 || diffDeg > 4 || (minDeg > 0 && minDeg < 35) || (minCm > 0 && minCm < 10)) {
    status = 'Alerta';
    const reasons = [];
    if (diffCm > 1.5 || diffDeg > 4) reasons.push(`asimetría crítica (${diffCm} cm / ${diffDeg}°${weakSide ? ', menor en ' + weakSide : ''})`);
    if (minDeg < 35 || minCm < 10) reasons.push(`restricción de dorsiflexión (${minDeg}° / ${minCm} cm)`);
    interpretation = `Bandera roja WBLT: ${reasons.join(' y ')} — riesgo de valgo dinámico, LCA, sóleo y Aquiles.`;
  } else if (diffCm >= 1.2 || diffDeg >= 3 || minDeg < 37) {
    status = 'Precaución';
    interpretation = 'En límite inferior de rango élite: mantener trabajo de movilidad talocrural y sóleo.';
  }

  return { cmL, cmR, degL, degR, diffCm, diffDeg, minCm, minDeg, weakSide, estDeg, estCm, status, interpretation };
}

function calcHipMobilityMetrics(inp = {}) {
  const riL = Number(inp.riL) || 0, riR = Number(inp.riR) || 0;
  const reL = Number(inp.reL) || 0, reR = Number(inp.reR) || 0;
  const psoasLStr = inp.psoasL, psoasRStr = inp.psoasR;
  const hasPsoasL = psoasLStr !== '' && psoasLStr !== null && psoasLStr !== undefined && !isNaN(Number(psoasLStr));
  const hasPsoasR = psoasRStr !== '' && psoasRStr !== null && psoasRStr !== undefined && !isNaN(Number(psoasRStr));
  const psoasL = hasPsoasL ? Number(psoasLStr) : null;
  const psoasR = hasPsoasR ? Number(psoasRStr) : null;
  const rfL = Number(inp.rfL) || 0, rfR = Number(inp.rfR) || 0;
  const bkfoL = Number(inp.bkfoL) || 0, bkfoR = Number(inp.bkfoR) || 0;

  const hasRot = riL > 0 || riR > 0 || reL > 0 || reR > 0;
  const hasThomas = hasPsoasL || hasPsoasR || rfL > 0 || rfR > 0;
  const hasBkfo = bkfoL > 0 || bkfoR > 0;
  if (!hasRot && !hasThomas && !hasBkfo) return null;

  const rank = { 'Óptimo': 0, 'Precaución': 1, 'Alerta': 2 };
  let worst = 'Óptimo';
  const flags = [];
  const bump = (st, msg) => { if (rank[st] > rank[worst]) worst = st; if (msg) flags.push(msg); };

  let rot = null;
  if (hasRot) {
    const tromL = (riL > 0 && reL > 0) ? Number((riL + reL).toFixed(1)) : 0;
    const tromR = (riR > 0 && reR > 0) ? Number((riR + reR).toFixed(1)) : 0;
    const riDiff = (riL > 0 && riR > 0) ? Number(Math.abs(riL - riR).toFixed(1)) : 0;
    const reDiff = (reL > 0 && reR > 0) ? Number(Math.abs(reL - reR).toFixed(1)) : 0;
    const tromDiff = (tromL > 0 && tromR > 0) ? Number(Math.abs(tromL - tromR).toFixed(1)) : 0;
    const minRi = (riL > 0 && riR > 0) ? Math.min(riL, riR) : Math.max(riL, riR);
    const minRe = (reL > 0 && reR > 0) ? Math.min(reL, reR) : Math.max(reL, reR);
    let rSt = 'Óptimo';
    if ((minRi > 0 && minRi < 25) || riDiff > 8 || tromDiff > 10) {
      rSt = 'Alerta';
      bump('Alerta', minRi < 25 ? `RI baja (${minRi}° < 25°: riesgo pubalgia/FAI)` : `asimetría rotacional (ΔRI ${riDiff}° / ΔTROM ${tromDiff}°)`);
    } else if ((minRi > 0 && minRi < 30) || (minRe > 0 && minRe < 40) || riDiff > 5) {
      rSt = 'Precaución';
      bump('Precaución', `RI/RE en límite (RI mín ${minRi}°, RE mín ${minRe}°)`);
    }
    rot = { riL, riR, reL, reR, tromL, tromR, riDiff, reDiff, tromDiff, status: rSt };
  }

  let thomas = null;
  if (hasThomas) {
    const maxPsoas = Math.max(hasPsoasL ? psoasL : -99, hasPsoasR ? psoasR : -99);
    const minRf = (rfL > 0 && rfR > 0) ? Math.min(rfL, rfR) : Math.max(rfL, rfR);
    let tSt = 'Óptimo';
    if ((maxPsoas > 5) || (minRf > 0 && minRf < 70)) {
      tSt = 'Alerta';
      bump('Alerta', `Thomas positivo (${maxPsoas > 5 ? `psoas +${maxPsoas}°` : ''}${maxPsoas > 5 && minRf > 0 && minRf < 70 ? ', ' : ''}${minRf > 0 && minRf < 70 ? `recto fem. ${minRf}°` : ''})`);
    } else if ((maxPsoas > 0) || (minRf > 0 && minRf < 80)) {
      tSt = 'Precaución';
      bump('Precaución', `acortamiento leve flexores cadera`);
    }
    thomas = { psoasL, psoasR, rfL, rfR, status: tSt };
  }

  let bkfo = null;
  if (hasBkfo) {
    const diffCm = (bkfoL > 0 && bkfoR > 0) ? Number(Math.abs(bkfoL - bkfoR).toFixed(1)) : 0;
    const maxCm = Math.max(bkfoL, bkfoR);
    let bSt = 'Óptimo';
    if (diffCm > 2.0 || maxCm > 16) {
      bSt = 'Alerta';
      bump('Alerta', `BKFO restringido/asimétrico (máx ${maxCm} cm, Δ ${diffCm} cm)`);
    } else if (diffCm > 1.5 || maxCm > 14) {
      bSt = 'Precaución';
      bump('Precaución', `BKFO en seguimiento (${maxCm} cm, Δ ${diffCm} cm)`);
    }
    bkfo = { leftCm: bkfoL, rightCm: bkfoR, diffCm, status: bSt };
  }

  const interpretation = flags.length
    ? `Hallazgos cadera: ${flags.join(' • ')}.`
    : 'Movilidad de cadera óptima (RI 30–40°, RE 40–50°, Thomas negativo y BKFO simétrico).';

  return { rot, thomas, bkfo, status: worst, interpretation };
}

function calcHamstringExtMetrics(inp = {}) {
  const akeL = (inp.akeL !== '' && inp.akeL !== null && inp.akeL !== undefined && !isNaN(Number(inp.akeL))) ? Number(inp.akeL) : null;
  const akeR = (inp.akeR !== '' && inp.akeR !== null && inp.akeR !== undefined && !isNaN(Number(inp.akeR))) ? Number(inp.akeR) : null;
  const slrL = Number(inp.slrL) || 0;
  const slrR = Number(inp.slrR) || 0;
  const hasAke = akeL !== null || akeR !== null;
  const hasSlr = slrL > 0 || slrR > 0;
  if (!hasAke && !hasSlr) return null;

  const rank = { 'Óptimo': 0, 'Precaución': 1, 'Alerta': 2 };
  let worst = 'Óptimo';
  const flags = [];
  const bump = (st, msg) => { if (rank[st] > rank[worst]) worst = st; if (msg) flags.push(msg); };

  let ake = null;
  if (hasAke) {
    const extL = akeL !== null ? Number((180 - akeL).toFixed(1)) : 0;
    const extR = akeR !== null ? Number((180 - akeR).toFixed(1)) : 0;
    const diff = (akeL !== null && akeR !== null) ? Number(Math.abs(akeL - akeR).toFixed(1)) : 0;
    const maxDeficit = Math.max(akeL !== null ? akeL : 0, akeR !== null ? akeR : 0);
    let st = 'Óptimo';
    if (maxDeficit > 25 || diff > 10) {
      st = 'Alerta';
      bump('Alerta', `AKE restringido/asimétrico (faltante máx ${maxDeficit}°, Δ ${diff}°)`);
    } else if (maxDeficit > 20 || diff > 5) {
      st = 'Precaución';
      bump('Precaución', `AKE fuera de rango élite (<15–20° faltante; actual máx ${maxDeficit}°)`);
    }
    ake = { deficitL: akeL, deficitR: akeR, extL, extR, diff, status: st };
  }

  let slr = null;
  if (hasSlr) {
    const diff = (slrL > 0 && slrR > 0) ? Number(Math.abs(slrL - slrR).toFixed(1)) : 0;
    const minSlr = (slrL > 0 && slrR > 0) ? Math.min(slrL, slrR) : Math.max(slrL, slrR);
    let st = 'Óptimo';
    if (minSlr < 70 || diff > 10) {
      st = 'Alerta';
      bump('Alerta', `SLR bajo o asimétrico (mín ${minSlr}°, Δ ${diff}°)`);
    } else if (minSlr < 75 || diff > 5) {
      st = 'Precaución';
      bump('Precaución', `SLR en límite (ref 75°–85°; actual mín ${minSlr}°)`);
    }
    slr = { leftDeg: slrL, rightDeg: slrR, diff, status: st };
  }

  const interpretation = flags.length
    ? `Complejo isquiotibial: ${flags.join(' • ')}.`
    : 'Extensibilidad isquiotibial funcional óptima (AKE faltante ≤20° / 160–165°+ y SLR 75°–85° sin asimetrías).';

  return { ake, slr, status: worst, interpretation };
}

function calcThoracicMobMetrics(inp = {}) {
  const leftDeg = Number(inp.leftDeg) || 0;
  const rightDeg = Number(inp.rightDeg) || 0;
  if (leftDeg <= 0 && rightDeg <= 0) return null;
  const avgDeg = Number(((leftDeg > 0 && rightDeg > 0) ? (leftDeg + rightDeg) / 2 : Math.max(leftDeg, rightDeg)).toFixed(1));
  const diffDeg = (leftDeg > 0 && rightDeg > 0) ? Number(Math.abs(leftDeg - rightDeg).toFixed(1)) : 0;
  const minDeg = (leftDeg > 0 && rightDeg > 0) ? Math.min(leftDeg, rightDeg) : Math.max(leftDeg, rightDeg);
  const weakSide = (leftDeg > 0 && rightDeg > 0 && diffDeg >= 1) ? (leftDeg < rightDeg ? 'Izq' : 'Der') : '';

  let status = 'Óptimo';
  let interpretation = 'Rotación torácica óptima (45°–50° por lado y simetría <5°).';
  if (minDeg < 40 || diffDeg > 8) {
    status = 'Alerta';
    interpretation = `Restricción/asimetría torácica (mín ${minDeg}°, Δ ${diffDeg}°${weakSide ? ', menor en ' + weakSide : ''}) — riesgo de compensación lumbar.`;
  } else if (minDeg < 45 || diffDeg >= 5) {
    status = 'Precaución';
    interpretation = `Movilidad torácica en zona de mejora (objetivo ≥45° por lado y Δ <5°).`;
  }

  return { leftDeg, rightDeg, avgDeg, diffDeg, minDeg, weakSide, status, interpretation };
}

function formatPhysicalTestSummary(t) {
  if (!t) return '';
  if (t.summaryLine) return t.summaryLine;
  const parts = [];
  if (t.sprint30) parts.push(`30m: ${t.sprint30}s`);
  if (t.yoyo) parts.push(`Yo-Yo: Nv ${t.yoyo}`);
  if (t.cmj) parts.push(`CMJ: ${t.cmj}cm`);
  if (t.agility) parts.push(`T-Test: ${t.agility}s`);
  if (t.fat) parts.push(`Grasa: ${t.fat}%`);
  if (t.extras && t.extras.length) parts.push(t.extras.map(e => `${e.name}: ${e.value} ${e.unit || ''}`.trim()).join(', '));
  return parts.join(' • ') || 'Evaluación registrada';
}

function createDefaultGroupRecoverySessions() {
  return [];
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
    matchLogs: [],
    physicalTests: [],
    history: []
  };
}

const defaultSquad = [];

const defaultScheduledMatches = [];

function createDefaultCompetitions() {
  return [];
}

function createDefaultGroupTrainings() {
  return [];
}

function createDefaultWeekStyles() {
  return {};
}

const defaultMessages = [];

const contacts = [];

const groupPresets = [];

function createDefaultTactics() {
  const cpBase = FORMATION_PRESETS['4-3-3'].slots, spBase = FORMATION_PRESETS['4-1-4-1'].slots;
  const cpSlots = cpBase.map((cs, idx) => {
    const roles = getRolesForPos(cs.pos, 'cp');
    return { slotIdx: idx, playerId: null, row: cs.row, col: cs.col, pos: cs.pos, role: roles[0].name };
  });
  const spSlots = spBase.map((ss, idx) => {
    const roles = getRolesForPos(ss.pos, 'sp');
    return { slotIdx: idx, playerId: null, row: ss.row, col: ss.col, pos: ss.pos, role: roles[0].name };
  });
  return {
    style: 'Contrapresión', mentality: 'Positiva', phaseView: 'both', cpSlots, spSlots, subs: [],
    instructions: { width: 'Equilibrada', tempo: 'Más rápido', pass: 'Corto y asociado', defLine: 'Más adelantada', press: 'Mucho más intensa (Contrapresión)', trans: 'Presionar tras pérdida' }
  };
}

function createDefaultPlayedMatches() {
  return [];
}

function createDefaultBasicData() {
  return { duration: 90, goalsFor: 0, goalsAgainst: 0, notes: '', goals: [], cards: [], subs: [], ratings: {}, minOverrides: {} };
}

function createDefaultLiveAnalysis() {
  return {
    recordMode: 'analyzed', scheduledId: null,
    date: TODAY, competition: '',
    rival: '', venue: 'Local',
    halfMinutes: 45, dir1T: 'right', period: 'PRE', elapsedSeconds: 0, running: false,
    goalsFor: 0, goalsAgainst: 0, submittedCpSlots: null, submittedSpSlots: null,
    submittedFormationCP: '', submittedFormationSP: '', submittedStyle: '', submittedAt: '',
    events: [], basicData: createDefaultBasicData()
  };
}

function normalizeWorkspaceData(parsed, mode = 'team', fallbackDtName = 'Franco R López', fallbackDtPass = '1902') {
  const data = parsed && typeof parsed === 'object' ? parsed : {};
  if (!Array.isArray(data.squad)) data.squad = [];
  if (!Array.isArray(data.messages)) data.messages = [];
  if (!data.tactics) data.tactics = createDefaultTactics();
  if (!data.tactics.instructions) data.tactics.instructions = createDefaultTactics().instructions;
  if (!Array.isArray(data.scheduledMatches)) data.scheduledMatches = [];
  if (!Array.isArray(data.playedMatches)) data.playedMatches = [];
  if (!data.liveAnalysis) data.liveAnalysis = createDefaultLiveAnalysis();
  if (!data.liveAnalysis.recordMode) data.liveAnalysis.recordMode = 'analyzed';
  if (!data.liveAnalysis.basicData) data.liveAnalysis.basicData = createDefaultBasicData();
  if (!data.liveAnalysis.dir1T) data.liveAnalysis.dir1T = 'right';
  if (!Array.isArray(data.groupTrainings)) data.groupTrainings = [];
  if (!data.weekStyles) data.weekStyles = {};
  if (!Array.isArray(data.competitions)) data.competitions = [];
  if (!Array.isArray(data.groupRecoverySessions)) data.groupRecoverySessions = [];
  if (!Array.isArray(data.scheduledMedTests)) data.scheduledMedTests = createDefaultScheduledMedTests();
  if (!Array.isArray(data.scheduledPhysicalTests)) data.scheduledPhysicalTests = [];
  if (!data.teamNutritionPlan) data.teamNutritionPlan = createDefaultTeamNutritionPlan();
  if (!Array.isArray(data.accounts) || !data.accounts.length) {
    data.accounts = createDefaultAccounts(fallbackDtName, fallbackDtPass);
  }
  let foundDt = false;
  data.accounts.forEach(a => {
    if (a.role === 'DT') {
      if (!foundDt) { foundDt = true; a.active = true; }
      else a.role = 'Ayudante Técnico';
    }
  });
  if (!foundDt) {
    data.accounts.unshift(createDefaultAccounts(fallbackDtName, fallbackDtPass)[0]);
  }
  data.liveAnalysis.running = false;
  (data.squad || []).forEach(p => {
    p.playerMode = mode === 'solo' ? 'solo' : 'team';
    if (p.roleCP) p.roleCP = normalizeRoleName(p.roleCP, p.posCode);
    if (p.roleSP) p.roleSP = normalizeRoleName(p.roleSP, p.posCode);
    if (p.phone === undefined) p.phone = '';
    if (!p.availability) p.availability = { status: 'Disponible', reason: '', until: '', note: '' };
    if (!p.trainingProfile) p.trainingProfile = { workload: isPlayerAvailable(p) ? 'Media' : 'Descarga', objective: 'Mantenimiento físico y táctico', notes: '' };
    if (!p.individualTrainings) p.individualTrainings = [];
    ensurePlayerMedicalData(p);
    if (!p.photo || (p.photo.startsWith('data:image/svg+xml') && !p.photo.includes('data-fi-avatar="v1"'))) {
      p.photo = makeAvatar(p.name, p.number);
    }
  });
  const normalizeSlotList = (slots) => {
    (slots || []).forEach(s => {
      if (s && s.role) s.role = normalizeRoleName(s.role, s.pos);
    });
  };
  normalizeSlotList(data.tactics?.cpSlots);
  normalizeSlotList(data.tactics?.spSlots);
  (data.playedMatches || []).forEach(m => {
    normalizeSlotList(m?.cpSlots);
    normalizeSlotList(m?.spSlots);
  });
  normalizeSlotList(data.liveAnalysis?.submittedCpSlots);
  normalizeSlotList(data.liveAnalysis?.submittedSpSlots);
  return data;
}

function createEmptyWorkspaceData(dtFullName = 'Franco R López', dtPassword = '1902', mode = 'team') {
  return normalizeWorkspaceData({
    squad: [],
    messages: [],
    tactics: createDefaultTactics(),
    scheduledMatches: [],
    playedMatches: [],
    liveAnalysis: createDefaultLiveAnalysis(),
    groupTrainings: [],
    weekStyles: {},
    competitions: [],
    groupRecoverySessions: [],
    scheduledMedTests: createDefaultScheduledMedTests(),
    scheduledPhysicalTests: [],
    teamNutritionPlan: createDefaultTeamNutritionPlan(),
    accounts: createDefaultAccounts(dtFullName, dtPassword)
  }, mode, dtFullName, dtPassword);
}

function makeWorkspaceId(name) {
  const slug = String(name || 'club')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 18) || 'club';
  return `club_${slug}_${String(Date.now()).slice(-4)}`;
}

function loadWorkspaceStore() {
  try {
    localStorage.removeItem(SESSION_USER_KEY);
    LEGACY_STORAGE_KEYS.forEach(k => localStorage.removeItem(k));
  } catch (e) {}

  let store = null;
  try {
    const rawMulti = localStorage.getItem(MULTI_STORAGE_KEY);
    if (rawMulti) {
      const parsed = JSON.parse(rawMulti);
      if (parsed && parsed.workspaces && typeof parsed.workspaces === 'object') {
        store = parsed;
      }
    }
  } catch (e) {}

  if (!store) {
    // Auto-migrate existing single-club data into DEFAULT_CLUB_ID without losing anything
    let legacyData = null;
    try {
      const rawSingle = localStorage.getItem(STORAGE_KEY);
      if (rawSingle) legacyData = JSON.parse(rawSingle);
    } catch (e) {}

    const migratedData = legacyData
      ? normalizeWorkspaceData(legacyData, 'team')
      : createEmptyWorkspaceData('Franco R López', '1902', 'team');
    const primaryDt = (migratedData.accounts || []).find(a => a.role === 'DT');

    store = {
      version: 1,
      superAdmin: createDefaultSuperAdmin(),
      activeWorkspaceId: DEFAULT_CLUB_ID,
      workspaces: {
        [DEFAULT_CLUB_ID]: {
          id: DEFAULT_CLUB_ID,
          mode: 'team',
          clubName: legacyData?.clubName || 'Plantel Principal',
          clubCrest: legacyData?.clubCrest || '',
          dtName: primaryDt ? primaryDt.fullName : 'Franco R López',
          createdAt: TODAY,
          data: migratedData
        },
        [SOLO_WORKSPACE_ID]: {
          id: SOLO_WORKSPACE_ID,
          mode: 'solo',
          clubName: 'Jugadores Individuales',
          clubCrest: '',
          dtName: 'Franco R López',
          createdAt: TODAY,
          data: createEmptyWorkspaceData('Franco R López', '1902', 'solo')
        }
      }
    };
  }

  // Ensure superAdmin & solo-players folder always exist and every workspace is normalized
  if (!store.superAdmin || !store.superAdmin.fullName) {
    store.superAdmin = createDefaultSuperAdmin();
  }
  store.superAdmin.role = 'SuperAdmin';
  store.superAdmin.active = true;

  if (!store.workspaces[SOLO_WORKSPACE_ID]) {
    store.workspaces[SOLO_WORKSPACE_ID] = {
      id: SOLO_WORKSPACE_ID,
      mode: 'solo',
      clubName: 'Jugadores Individuales',
      clubCrest: '',
      dtName: store.superAdmin.fullName,
      createdAt: TODAY,
      data: createEmptyWorkspaceData(store.superAdmin.fullName, store.superAdmin.password, 'solo')
    };
  }

  Object.keys(store.workspaces).forEach(wsId => {
    const ws = store.workspaces[wsId];
    if (!ws) return;
    ws.id = wsId;
    ws.mode = wsId === SOLO_WORKSPACE_ID ? 'solo' : (ws.mode === 'solo' ? 'solo' : 'team');
    ws.clubName = String(ws.clubName || (ws.mode === 'solo' ? 'Jugadores Individuales' : 'Plantel Sin Nombre')).trim();
    ws.clubCrest = typeof ws.clubCrest === 'string' ? ws.clubCrest : '';
    ws.data = normalizeWorkspaceData(ws.data, ws.mode, ws.dtName || store.superAdmin.fullName, '1902');
    const dtAcc = (ws.data.accounts || []).find(a => a.role === 'DT');
    ws.dtName = ws.mode === 'solo' ? store.superAdmin.fullName : (dtAcc ? dtAcc.fullName : (ws.dtName || 'Director Técnico'));
    ws.data.clubId = ws.id;
    ws.data.workspaceMode = ws.mode;
    ws.data.clubName = ws.clubName;
    ws.data.clubCrest = ws.clubCrest;
  });

  const savedSessionWs = sessionStorage.getItem(SESSION_WORKSPACE_KEY);
  if (savedSessionWs && store.workspaces[savedSessionWs]) {
    store.activeWorkspaceId = savedSessionWs;
  } else if (!store.activeWorkspaceId || !store.workspaces[store.activeWorkspaceId]) {
    const firstTeam = Object.values(store.workspaces).find(w => w.mode === 'team');
    store.activeWorkspaceId = firstTeam ? firstTeam.id : SOLO_WORKSPACE_ID;
  }

  return store;
}

let workspaceStore = loadWorkspaceStore();
let appState = workspaceStore.workspaces[workspaceStore.activeWorkspaceId].data;

function getActiveWorkspace() {
  return workspaceStore.workspaces[workspaceStore.activeWorkspaceId] || workspaceStore.workspaces[SOLO_WORKSPACE_ID];
}

function getTeamWorkspaces() {
  return Object.values(workspaceStore.workspaces).filter(w => w && w.mode === 'team');
}

function getSoloWorkspace() {
  return workspaceStore.workspaces[SOLO_WORKSPACE_ID];
}

function isSoloWorkspace() {
  return getActiveWorkspace()?.mode === 'solo';
}

function isSuperAdminSession() {
  return sessionStorage.getItem(SESSION_SUPERADMIN_KEY) === '1';
}

function saveWorkspaceStore() {
  const ws = getActiveWorkspace();
  if (ws && appState) {
    appState.clubId = ws.id;
    appState.workspaceMode = ws.mode;
    appState.clubName = ws.clubName;
    appState.clubCrest = ws.clubCrest || '';
    ws.data = appState;
    const dtAcc = (appState.accounts || []).find(a => a.role === 'DT');
    if (ws.mode === 'team' && dtAcc) ws.dtName = dtAcc.fullName;
  }
  try {
    localStorage.setItem(MULTI_STORAGE_KEY, JSON.stringify(workspaceStore));
    if (appState) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    }
  } catch (e) {}
}

function saveState() {
  saveWorkspaceStore();
}

function switchActiveWorkspace(workspaceId) {
  if (!workspaceStore.workspaces[workspaceId]) return null;
  saveWorkspaceStore();
  workspaceStore.activeWorkspaceId = workspaceId;
  sessionStorage.setItem(SESSION_WORKSPACE_KEY, workspaceId);
  const ws = workspaceStore.workspaces[workspaceId];
  ws.data.clubId = ws.id;
  ws.data.workspaceMode = ws.mode;
  ws.data.clubName = ws.clubName;
  ws.data.clubCrest = ws.clubCrest || '';
  appState = ws.data;
  saveWorkspaceStore();
  return ws;
}

function createTeamWorkspace({ clubName, clubCrest = '', dtFullName, dtPassword }) {
  const cleanClub = String(clubName || '').trim().slice(0, 64);
  const cleanDt = String(dtFullName || '').trim().slice(0, 64);
  const cleanPass = String(dtPassword || '').trim().slice(0, 32);
  if (!cleanClub || !cleanDt || !cleanPass) return { ok: false, error: 'Completa el nombre del plantel, nombre del DT y contraseña.' };
  const id = makeWorkspaceId(cleanClub);
  const data = createEmptyWorkspaceData(cleanDt, cleanPass, 'team');
  data.clubId = id;
  data.workspaceMode = 'team';
  data.clubName = cleanClub;
  data.clubCrest = clubCrest || '';
  workspaceStore.workspaces[id] = {
    id,
    mode: 'team',
    clubName: cleanClub,
    clubCrest: clubCrest || '',
    dtName: cleanDt,
    createdAt: TODAY,
    data
  };
  saveWorkspaceStore();
  return { ok: true, workspace: workspaceStore.workspaces[id] };
}

function updateWorkspaceBranding(workspaceId, { clubName, clubCrest }) {
  const ws = workspaceStore.workspaces[workspaceId];
  if (!ws) return false;
  const cleanName = String(clubName || '').trim().slice(0, 64);
  if (cleanName) ws.clubName = cleanName;
  if (clubCrest !== undefined) ws.clubCrest = String(clubCrest || '');
  ws.data.clubName = ws.clubName;
  ws.data.clubCrest = ws.clubCrest;
  if (workspaceStore.activeWorkspaceId === workspaceId) {
    appState.clubName = ws.clubName;
    appState.clubCrest = ws.clubCrest;
  }
  saveWorkspaceStore();
  return true;
}

function updateTeamWorkspaceDt(workspaceId, { dtFullName, dtPassword }) {
  const ws = workspaceStore.workspaces[workspaceId];
  if (!ws || ws.mode !== 'team') return false;
  const cleanDt = String(dtFullName || '').trim().slice(0, 64);
  const cleanPass = String(dtPassword || '').trim().slice(0, 32);
  let dtAcc = (ws.data.accounts || []).find(a => a.role === 'DT');
  if (!dtAcc) {
    dtAcc = { id: 'acc_dt', fullName: cleanDt || 'Director Técnico', role: 'DT', playerId: null, password: cleanPass || '1902', active: true };
    ws.data.accounts.unshift(dtAcc);
  }
  if (cleanDt) { dtAcc.fullName = cleanDt; ws.dtName = cleanDt; }
  if (cleanPass) dtAcc.password = cleanPass;
  saveWorkspaceStore();
  return true;
}

function deleteTeamWorkspace(workspaceId) {
  if (!workspaceId || workspaceId === SOLO_WORKSPACE_ID) return false;
  if (!workspaceStore.workspaces[workspaceId]) return false;
  delete workspaceStore.workspaces[workspaceId];
  if (workspaceStore.activeWorkspaceId === workspaceId) {
    const nextTeam = getTeamWorkspaces()[0];
    const nextId = nextTeam ? nextTeam.id : SOLO_WORKSPACE_ID;
    workspaceStore.activeWorkspaceId = nextId;
    sessionStorage.setItem(SESSION_WORKSPACE_KEY, nextId);
    appState = workspaceStore.workspaces[nextId].data;
  }
  saveWorkspaceStore();
  return true;
}

function getActiveUser() {
  if (isSuperAdminSession()) {
    return workspaceStore.superAdmin;
  }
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

function canCustomizeClubBranding() {
  const u = getActiveUser();
  if (!u) return false;
  if (isSoloWorkspace()) return false;
  return u.role === 'SuperAdmin' || u.role === 'DT';
}

function authenticateAcrossWorkspaces(fullName, password) {
  const norm = (str) => String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\./g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const normInput = norm(fullName);
  const rawPass = String(password || '');
  if (!normInput || !rawPass) return { ok: false, error: 'Ingresa tu nombre, apellido y contraseña.' };

  // 1. Check Super Admin first
  const sa = workspaceStore.superAdmin;
  if (sa && norm(sa.fullName) === normInput) {
    if (sa.password === rawPass) {
      return { ok: true, kind: 'superadmin', account: sa, workspaceId: workspaceStore.activeWorkspaceId };
    }
    // Fall through only if another workspace happens to share the same name with a different password
  }

  // 2. Search across all workspaces (teams first, then solo-players)
  const orderedWs = [...getTeamWorkspaces(), getSoloWorkspace()].filter(Boolean);
  let matchedByNameButWrongPass = false;
  let matchedDisabled = false;

  for (const ws of orderedWs) {
    const accounts = ws.data?.accounts || [];
    for (const acc of accounts) {
      if (norm(acc.fullName) === normInput) {
        if (acc.active === false) { matchedDisabled = true; continue; }
        if (acc.password === rawPass) {
          return {
            ok: true,
            kind: acc.role === 'Jugador' ? 'player' : 'staff',
            workspaceId: ws.id,
            workspaceMode: ws.mode,
            account: acc
          };
        }
        matchedByNameButWrongPass = true;
      }
    }
    // Also check squad directly in case a player was added and hasn't had explicit sync yet
    const squad = ws.data?.squad || [];
    for (const p of squad) {
      if (norm(p.name) === normInput) {
        const expectedCode = String(p.accessCode || '1902');
        if (expectedCode.toUpperCase() === rawPass.trim().toUpperCase()) {
          let acc = (ws.data.accounts || []).find(a => a.role === 'Jugador' && Number(a.playerId) === Number(p.id));
          if (!acc) {
            acc = { id: 'acc_p' + p.id, fullName: p.name, role: 'Jugador', playerId: p.id, password: expectedCode, active: true };
            ws.data.accounts.push(acc);
            saveWorkspaceStore();
          }
          if (acc.active === false) { matchedDisabled = true; continue; }
          return {
            ok: true,
            kind: 'player',
            workspaceId: ws.id,
            workspaceMode: ws.mode,
            account: acc
          };
        }
        matchedByNameButWrongPass = true;
      }
    }
  }

  if (sa && norm(sa.fullName) === normInput) {
    return { ok: false, error: 'Contraseña incorrecta.' };
  }
  if (matchedDisabled) return { ok: false, error: 'Cuenta deshabilitada por el Director Técnico o Administrador.' };
  if (matchedByNameButWrongPass) return { ok: false, error: 'Contraseña incorrecta.' };
  return { ok: false, error: 'Nombre y apellido no registrados en ningún plantel ni cuenta individual.' };
}

function buildClubCrestPlaceholderSvg(clubName) {
  const initials = String(clubName || 'FI')
    .trim().split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'FI';
  return `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M24 3L41 9.5V22.5C41 33.4 33.6 41.8 24 45C14.4 41.8 7 33.4 7 22.5V9.5L24 3Z" fill="#141923" stroke="#F3D27A" stroke-width="2.2"/><text x="24" y="29" text-anchor="middle" fill="#F3D27A" font-family="Chakra Petch, sans-serif" font-size="14" font-weight="700">${initials}</text></svg>`;
}

function compressCrestFileToDataUrl(file, callback) {
  if (!file) return callback('');
  const reader = new FileReader();
  reader.onload = function (ev) {
    const raw = ev.target?.result;
    if (typeof raw !== 'string') return callback('');
    const img = new Image();
    img.onload = function () {
      const maxDim = 220;
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      const w = Math.max(24, Math.round((img.width || maxDim) * scale));
      const h = Math.max(24, Math.round((img.height || maxDim) * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return callback(raw);
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      let out = canvas.toDataURL('image/png');
      if (out.length > 55000) {
        out = canvas.toDataURL('image/webp', 0.82);
      }
      if (out.length > 55000) {
        out = canvas.toDataURL('image/jpeg', 0.78);
      }
      callback(out.length <= 58000 ? out : '');
    };
    img.onerror = function () { callback(''); };
    img.src = raw;
  };
  reader.onerror = function () { callback(''); };
  reader.readAsDataURL(file);
}