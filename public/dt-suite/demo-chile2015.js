// ============================================================================
// DEMO DATABASE: SELECCIÓN CHILENA 2015 (CAMPEONA DE AMÉRICA) + 2 INDIVIDUALES
// ============================================================================
const DEMO_CHILE_WS_ID = 'chile-2015';
const DEMO_SEED_FLAG_KEY = 'fm24_demo_chile2015_seeded_v1';

function buildChile2015CrestDataUrl() {
  if (typeof document === 'undefined') return '';
  try {
    const size = 160;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    ctx.clearRect(0, 0, size, size);

    // Shield path
    const drawShield = (pad) => {
      ctx.beginPath();
      ctx.moveTo(size / 2, pad + 4);
      ctx.lineTo(size - pad - 10, pad + 24);
      ctx.lineTo(size - pad - 10, size * 0.56);
      ctx.quadraticCurveTo(size - pad - 12, size * 0.84, size / 2, size - pad - 6);
      ctx.quadraticCurveTo(pad + 12, size * 0.84, pad + 10, size * 0.56);
      ctx.lineTo(pad + 10, pad + 24);
      ctx.closePath();
    };

    ctx.save();
    drawShield(6);
    ctx.clip();

    // Base Chilean red
    ctx.fillStyle = '#C8102E';
    ctx.fillRect(0, 0, size, size);

    // Top-left navy canton
    ctx.fillStyle = '#0B2D71';
    ctx.fillRect(0, 0, size * 0.5, size * 0.52);

    // Top-right crisp white band
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(size * 0.5, 0, size * 0.5, size * 0.52);

    // Subtle dark footer ribbon
    ctx.fillStyle = '#0B0D11';
    ctx.fillRect(0, size * 0.72, size, size * 0.28);

    // 5-point star in navy canton
    const cx = size * 0.30;
    const cy = size * 0.31;
    const outerR = 17;
    const innerR = 7;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Gold horizontal divider & year text
    ctx.fillStyle = '#F3D27A';
    ctx.fillRect(0, size * 0.71, size, 3);
    ctx.font = 'bold 20px "Chakra Petch", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F3D27A';
    ctx.fillText('CHILE', size / 2, size * 0.65);
    ctx.font = 'bold 16px "Chakra Petch", Arial, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('2015', size / 2, size * 0.86);

    ctx.restore();

    // Outer gold border
    drawShield(6);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#C58F24';
    ctx.stroke();

    const out = canvas.toDataURL('image/png');
    return out && out.length <= 58000 ? out : '';
  } catch (e) {
    return '';
  }
}

function buildDemoStatsForPlayer(posCode, seedNum, boosts = {}) {
  const stats = { tecnico: {}, mental: {}, fisico: {} };
  const line = getPosObj(posCode).line;
  const keyAttrs = new Set(KEY_ATTRS_BY_LINE[line] || []);
  Object.keys(ATTR_SCHEMA).forEach((cat) => {
    ATTR_SCHEMA[cat].forEach((k, idx) => {
      const base = keyAttrs.has(k) ? 14 + ((seedNum + idx) % 4) : 10 + ((seedNum + idx) % 5);
      stats[cat][k] = Math.min(20, Math.max(6, boosts[k] !== undefined ? boosts[k] : base));
    });
  });
  return stats;
}

function createChile2015DemoWorkspaceData() {
  const specs = [
    // Arqueros
    { id: 201, number: 1,  name: 'Claudio Bravo',        posCode: 'POR_C', positions: ['POR_C'],                 roleCP: 'Portero con toque',           roleSP: 'Portero cierre',           age: 32, height: 184, weight: 80, foot: 'Derecha',   personality: 'Líder',       clinical: 'Óptimo',     boosts: { 'Liderazgo': 19, 'Pases': 16, 'Serenidad': 18, 'Agilidad': 17, 'Colocación': 18 } },
    { id: 212, number: 12, name: 'Paulo Garcés',         posCode: 'POR_C', positions: ['POR_C'],                 roleCP: 'Portero',                     roleSP: 'Portero de línea',         age: 30, height: 182, weight: 78, foot: 'Derecha',   personality: 'Profesional', clinical: 'Óptimo',     boosts: { 'Agilidad': 16, 'Concentración': 15 } },
    { id: 223, number: 23, name: 'Johnny Herrera',       posCode: 'POR_C', positions: ['POR_C'],                 roleCP: 'Portero',                     roleSP: 'Portero cierre',           age: 34, height: 184, weight: 81, foot: 'Derecha',   personality: 'Competitivo', clinical: 'Óptimo',     boosts: { 'Valentía': 18, 'Liderazgo': 17, 'Agilidad': 16 } },

    // Defensas
    { id: 204, number: 4,  name: 'Mauricio Isla',        posCode: 'CR_D',  positions: ['CR_D', 'DF_D'],          roleCP: 'Carrilero adelantado',        roleSP: 'Carrilero presionante',    age: 27, height: 176, weight: 74, foot: 'Derecha',   personality: 'Incansable',  clinical: 'Óptimo',     boosts: { 'Resistencia': 18, 'Centros': 16, 'Velocidad': 17, 'Sacrificio': 18 } },
    { id: 217, number: 17, name: 'Gary Medel',           posCode: 'DF_C',  positions: ['DF_C', 'MCD_C'],         roleCP: 'Central con toque',           roleSP: 'Central marcador',         age: 27, height: 171, weight: 76, foot: 'Derecha',   personality: 'Guerrero',    clinical: 'Óptimo',     boosts: { 'Agresividad': 20, 'Valentía': 20, 'Anticipación': 18, 'Entradas': 18, 'Liderazgo': 19 } },
    { id: 218, number: 18, name: 'Gonzalo Jara',         posCode: 'DF_C',  positions: ['DF_C', 'DF_D'],          roleCP: 'Central con toque',           roleSP: 'Central de cobertura',     age: 29, height: 178, weight: 77, foot: 'Derecha',   personality: 'Profesional', clinical: 'Molestia',   boosts: { 'Pases': 16, 'Anticipación': 16, 'Colocación': 16 } },
    { id: 202, number: 2,  name: 'Eugenio Mena',         posCode: 'DF_I',  positions: ['DF_I', 'CR_I'],          roleCP: 'Lateral',                     roleSP: 'Lateral presionante',      age: 26, height: 175, weight: 72, foot: 'Izquierda', personality: 'Disciplinado',clinical: 'Óptimo',     boosts: { 'Resistencia': 17, 'Marcaje': 16, 'Velocidad': 16 } },
    { id: 215, number: 15, name: 'Jean Beausejour',      posCode: 'CR_I',  positions: ['CR_I', 'DF_I', 'MP_I'],  roleCP: 'Carrilero adelantado',        roleSP: 'Carrilero presionante',    age: 31, height: 178, weight: 80, foot: 'Izquierda', personality: 'Profesional', clinical: 'Óptimo',     boosts: { 'Fuerza': 17, 'Centros': 17, 'Velocidad': 17, 'Resistencia': 17 } },
    { id: 213, number: 13, name: 'José Rojas',           posCode: 'DF_C',  positions: ['DF_C', 'DF_I'],          roleCP: 'Defensa central',             roleSP: 'Central de cobertura',     age: 32, height: 178, weight: 78, foot: 'Izquierda', personality: 'Líder',       clinical: 'Óptimo',     boosts: { 'Marcaje': 16, 'Colocación': 16, 'Liderazgo': 17 } },
    { id: 203, number: 3,  name: 'Miiko Albornoz',       posCode: 'DF_I',  positions: ['DF_I', 'CR_I', 'DF_D'],  roleCP: 'Lateral interior',            roleSP: 'Lateral de contención',    age: 24, height: 180, weight: 77, foot: 'Izquierda', personality: 'Equilibrado', clinical: 'Óptimo',     boosts: { 'Control': 15, 'Velocidad': 16, 'Pases': 15 } },

    // Mediocampistas
    { id: 221, number: 21, name: 'Marcelo Díaz',         posCode: 'MCD_C', positions: ['MCD_C', 'MC_C'],         roleCP: 'Pivote organizador',          roleSP: 'Mediocentro interceptor',  age: 28, height: 166, weight: 67, foot: 'Derecha',   personality: 'Cerebral',    clinical: 'Óptimo',     boosts: { 'Pases': 19, 'Visión': 18, 'Decisiones': 18, 'Serenidad': 18, 'Juego en equipo': 19 } },
    { id: 220, number: 20, name: 'Charles Aránguiz',     posCode: 'MC_D',  positions: ['MC_D', 'MC_C', 'MCD_D'], roleCP: 'Todocampista',                roleSP: 'Mediocentro presionante',  age: 26, height: 171, weight: 68, foot: 'Derecha',   personality: 'Incansable',  clinical: 'Óptimo',     boosts: { 'Resistencia': 19, 'Sacrificio': 19, 'Pases': 17, 'Penaltis': 18, 'Juego en equipo': 19 } },
    { id: 208, number: 8,  name: 'Arturo Vidal',         posCode: 'MC_I',  positions: ['MC_I', 'MC_C', 'MP_C'],  roleCP: 'Todocampista',                roleSP: 'Mediocentro presionante',  age: 28, height: 180, weight: 75, foot: 'Derecha',   personality: 'Guerrero',    clinical: 'Sobrecarga', boosts: { 'Resistencia': 20, 'Agresividad': 19, 'Determinación': 20, 'Entradas': 18, 'Remate': 16, 'Cabeceo': 17 } },
    { id: 210, number: 10, name: 'Jorge Valdivia',       posCode: 'MP_C',  positions: ['MP_C', 'MC_C'],          roleCP: 'Rol libre',                   roleSP: 'Mediapunta presionante',   age: 31, height: 174, weight: 72, foot: 'Derecha',   personality: 'Creativo',    clinical: 'Óptimo',     boosts: { 'Visión': 20, 'Talento': 20, 'Pases': 19, 'Control': 19, 'Regate': 18 } },
    { id: 214, number: 14, name: 'Matías Fernández',     posCode: 'MP_C',  positions: ['MP_C', 'MC_I', 'MC_C'],  roleCP: 'Mediapunta',                  roleSP: 'Desmarque central',        age: 29, height: 178, weight: 74, foot: 'Derecha',   personality: 'Profesional', clinical: 'Óptimo',     boosts: { 'Tiros libres': 19, 'Penaltis': 19, 'Técnica': 18, 'Regate': 17, 'Visión': 17 } },
    { id: 216, number: 16, name: 'David Pizarro',        posCode: 'MCD_C', positions: ['MCD_C', 'MC_C'],         roleCP: 'Pivote organizador',          roleSP: 'Mediocentro de pantalla',  age: 35, height: 170, weight: 67, foot: 'Derecha',   personality: 'Maestro',     clinical: 'Óptimo',     boosts: { 'Pases': 19, 'Técnica': 19, 'Serenidad': 19, 'Equilibrio': 18, 'Visión': 18 } },
    { id: 205, number: 5,  name: 'Francisco Silva',      posCode: 'MCD_C', positions: ['MCD_C', 'DF_C'],         roleCP: 'Medio cierre',                roleSP: 'Mediocentro de cierre',    age: 29, height: 178, weight: 76, foot: 'Derecha',   personality: 'Sereno',      clinical: 'Óptimo',     boosts: { 'Colocación': 17, 'Entradas': 17, 'Penaltis': 17, 'Concentración': 17 } },
    { id: 206, number: 6,  name: 'José Pedro Fuenzalida',posCode: 'CR_D',  positions: ['CR_D', 'MP_D', 'DF_D'],  roleCP: 'Carrilero',                   roleSP: 'Carrilero de contención',  age: 30, height: 170, weight: 68, foot: 'Derecha',   personality: 'Disciplinado',clinical: 'Óptimo',     boosts: { 'Velocidad': 17, 'Sacrificio': 17, 'Centros': 16 } },
    { id: 219, number: 19, name: 'Felipe Gutiérrez',     posCode: 'MC_I',  positions: ['MC_I', 'MC_C', 'MCD_I'], roleCP: 'Organizador',                 roleSP: 'Mediocentro',              age: 24, height: 170, weight: 65, foot: 'Izquierda', personality: 'Profesional', clinical: 'Óptimo',     boosts: { 'Pases': 16, 'Técnica': 16, 'Visión': 16 } },

    // Delanteros
    { id: 207, number: 7,  name: 'Alexis Sánchez',       posCode: 'MP_I',  positions: ['MP_I', 'DL_C', 'MP_D'],  roleCP: 'Delantero interior',          roleSP: 'Extremo posicional',       age: 26, height: 169, weight: 68, foot: 'Derecha',   personality: 'Ambicioso',   clinical: 'Óptimo',     boosts: { 'Regate': 19, 'Aceleración': 19, 'Velocidad': 18, 'Talento': 19, 'Sacrificio': 19, 'Remate': 17, 'Control': 18 } },
    { id: 211, number: 11, name: 'Eduardo Vargas',       posCode: 'DL_C',  positions: ['DL_C', 'MP_D', 'MP_I'],  roleCP: 'Delantero de ruptura central',roleSP: 'Delantero de seguimiento', age: 25, height: 175, weight: 71, foot: 'Derecha',   personality: 'Explosivo',   clinical: 'Óptimo',     boosts: { 'Desmarques': 19, 'Remate': 18, 'Aceleración': 18, 'Velocidad': 18, 'Serenidad': 17 } },
    { id: 209, number: 9,  name: 'Mauricio Pinilla',     posCode: 'DL_C',  positions: ['DL_C'],                  roleCP: 'Delantero objetivo',          roleSP: 'Referencia de contra central', age: 31, height: 187, weight: 82, foot: 'Derecha', personality: 'Competitivo', clinical: 'Óptimo',   boosts: { 'Cabeceo': 18, 'Fuerza': 18, 'Alcance de salto': 18, 'Remate': 16 } },
    { id: 222, number: 22, name: 'Ángelo Henríquez',     posCode: 'DL_C',  positions: ['DL_C', 'MP_D'],          roleCP: 'Ariete',                      roleSP: 'Delantero de seguimiento', age: 21, height: 178, weight: 74, foot: 'Derecha',   personality: 'Joven Promesa',clinical: 'Óptimo',    boosts: { 'Desmarques': 16, 'Remate': 16, 'Aceleración': 16 } }
  ];

  const yesterday = addDaysIsoUtc(TODAY, -1); // 2026-12-08
  const twoDaysAgo = addDaysIsoUtc(TODAY, -2); // 2026-12-07
  const tomorrow = addDaysIsoUtc(TODAY, 1); // 2026-12-10
  const finalDate = addDaysIsoUtc(TODAY, 3); // 2026-12-12

  const squad = specs.map((sp) => {
    const p = {
      id: sp.id,
      clubId: DEMO_CHILE_WS_ID,
      playerMode: 'team',
      name: sp.name,
      number: sp.number,
      posCode: sp.posCode,
      positions: sp.positions,
      roleCP: sp.roleCP,
      roleSP: sp.roleSP,
      age: sp.age,
      nat: 'Chile',
      height: sp.height,
      weight: sp.weight,
      foot: sp.foot,
      phone: `+56 9 9201-${String(sp.number).padStart(2, '0')}15`,
      personality: sp.personality,
      accessCode: '1902',
      photo: makeAvatar(sp.name, sp.number),
      clinicalStatus: sp.clinical,
      availability: sp.clinical === 'Sobrecarga'
        ? { status: 'Disponible', reason: 'Carga controlada de rodilla derecha', until: '', note: 'Habilitado para la final con protocolo kinesiológico.' }
        : { status: 'Disponible', reason: '', until: '', note: '' },
      trainingProfile: {
        workload: sp.clinical === 'Sobrecarga' ? 'Descarga' : sp.clinical === 'Molestia' ? 'Media' : 'Alta',
        objective: sp.clinical === 'Sobrecarga'
          ? 'Descarga articular y activación neuromuscular pre-final'
          : 'Mantener intensidad de contrapresión y velocidad de ejecución',
        notes: ''
      },
      individualTrainings: [],
      kinesioSessions: [],
      medicalAssessments: {
        hooper: [
          { id: `h_${sp.id}_y`, date: yesterday, time: '08:40', sleep: 2, fatigue: sp.clinical === 'Sobrecarga' ? 4 : 2, stress: 2, doms: sp.clinical === 'Sobrecarga' ? 4 : 2, total: sp.clinical === 'Sobrecarga' ? 12 : 8 }
        ],
        tqr: [
          { id: `t_${sp.id}_y`, date: yesterday, time: '08:42', score: sp.clinical === 'Sobrecarga' ? 14 : 17 }
        ],
        srpe: [
          { id: `s_${sp.id}_y`, date: yesterday, time: '12:15', rpe: sp.clinical === 'Sobrecarga' ? 5 : 7, minutes: 75, ua: (sp.clinical === 'Sobrecarga' ? 5 : 7) * 75 }
        ],
        restq36: []
      },
      emergency: { name: 'Cuerpo Médico La Roja', relation: 'Staff', phone: '+56 2 2480-2015', notes: 'Juan Pinto Durán' },
      medical: { status: sp.clinical === 'Sobrecarga' ? 'Seguimiento' : 'Apto', blood: 'O+', allergies: 'Ninguna', lastCheck: twoDaysAgo, notes: 'Evaluación Copa América 2015 al día.' },
      stats: buildDemoStatsForPlayer(sp.posCode, sp.id, sp.boosts),
      matchLogs: [],
      physicalTests: [],
      history: [
        { date: twoDaysAgo, type: 'medical', category: 'Actualización Médica', summary: `Estado: ${sp.clinical}`, note: 'Control clínico pre-final en Juan Pinto Durán.' }
      ]
    };
    ensurePlayerMedicalData(p);
    return p;
  });

  const byId = (pid) => squad.find((x) => x.id === pid);

  // Add realistic individual trainings, kinesio sessions, physical tests & today's tests on key players
  // 1) Alexis Sánchez (#7) — ideal para probar el desbloqueo de s-RPE tras entrenar hoy
  const alexis = byId(207);
  if (alexis) {
    alexis.individualTrainings.push(
      {
        id: 'ind_cl_207_today',
        date: TODAY,
        turn: 'Mañana (10:30)',
        title: 'Desequilibrio 1v1, aceleración y remate al segundo palo',
        load: 'Media',
        media: { type: 'link', url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', label: 'Video guía aceleración y perfiles', fileName: '' },
        activities: [
          { type: 'Técnico', exercise: 'Control orientado entre líneas + diagonal interior', description: 'Recibir de espaldas, girar con borde externo y finalizar cruzado.', load: 'Media', measureType: 'Repeticiones', measureValue: '3 x 8 acciones' },
          { type: 'Físico', exercise: 'Sprints curvos de 15m con desaceleración', description: 'Cambios de ritmo explosivos con recuperación completa.', load: 'Alta', measureType: 'Repeticiones', measureValue: '6 x 15 m' },
          { type: 'Táctico', exercise: 'Activación de presión tras pérdida en banda izquierda', description: 'Cierre interior sobre lateral rival en 3 segundos.', load: 'Media', measureType: 'Tiempo', measureValue: '12 min' }
        ],
        notes: 'Mantener frescura explosiva para los duelos 1v1 en la final.',
        completed: false,
        completedAt: ''
      },
      {
        id: 'ind_cl_207_yest',
        date: yesterday,
        turn: 'Tarde (16:30)',
        title: 'Definición al primer toque y tiros libres',
        load: 'Baja',
        media: { type: 'none', url: '', label: '', fileName: '' },
        activities: [
          { type: 'Técnico', exercise: 'Tiros libres directos al ángulo cercano', description: 'Precisión por sobre barrera a 20m.', load: 'Baja', measureType: 'Repeticiones', measureValue: '12 ejecuciones' }
        ],
        notes: 'Excelente precisión y soltura.',
        completed: true,
        completedAt: yesterday
      }
    );
    alexis.physicalTests.push({
      id: 'pt_207_1', date: twoDaysAgo, category: 'standard', testName: 'Batería Física Estándar',
      sprint30: '3.89', yoyo: '20.4', cmj: '44.5', agility: '9.18', fat: '8.1',
      evaluator: 'Jorge Desio', notes: 'Nivel élite en aceleración y agilidad.'
    });
    alexis.history.unshift(
      { date: yesterday, type: 'training', category: 'Entrenamiento Individual', summary: 'Definición al primer toque y tiros libres (Completado)', note: 'Excelente precisión y soltura.' },
      { date: twoDaysAgo, type: 'physical', category: 'Pruebas Físicas', summary: '30m: 3.89s • Yo-Yo: Nv 20.4 • CMJ: 44.5cm • T-Test: 9.18s • Grasa: 8.1%', note: 'Evaluado por Jorge Desio' }
    );
  }

  // 2) Arturo Vidal (#8) — Sobrecarga + Kinesiología hoy + NordBord para probar bloqueo kinesiológico
  const vidal = byId(208);
  if (vidal) {
    vidal.kinesioSessions.push({
      id: 'kin_cl_208_today',
      date: TODAY,
      turn: 'Mañana (09:00)',
      phase: 'Preventivo / Descarga',
      title: 'Descarga de rodilla derecha, movilidad de cadera y activación glútea',
      load: 'Baja',
      painPre: 3,
      painPost: 1,
      kinesiologist: 'Franco R López',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Movilidad', exercise: 'Movilidad de cadera 90/90 + liberación miofascial', description: 'Reducir tensión en tensor de la fascia lata e isquiotibiales.', load: 'Baja', measureType: 'Tiempo', measureValue: '12 min' },
        { type: 'Preventivo', exercise: 'Isometría de cuádriceps en 60° + puente glúteo unilateral', description: 'Estabilización articular sin impacto previo a cancha.', load: 'Media', measureType: 'Repeticiones', measureValue: '3 x 30 seg' }
      ],
      notes: 'Completa esta sesión antes de pasar a cancha para liberar el test post-entreno.',
      completed: false,
      completedAt: ''
    });
    vidal.physicalTests.push({
      id: 'pt_208_1', date: twoDaysAgo, category: 'standard', testName: 'Batería Física Estándar',
      sprint30: '4.04', yoyo: '21.8', cmj: '43.0', agility: '9.52', fat: '8.7',
      evaluator: 'Jorge Desio', notes: 'Capacidad aeróbica y potencia excepcionales.'
    });
    vidal.history.unshift(
      { date: twoDaysAgo, type: 'physical', category: 'Pruebas Físicas', summary: '30m: 4.04s • Yo-Yo: Nv 21.8 • CMJ: 43.0cm • T-Test: 9.52s • Grasa: 8.7%', note: 'Evaluado por Jorge Desio' }
    );
  }

  // 3) Charles Aránguiz (#20) — Hooper de HOY ya respondido (solo lectura), TQR faltante, s-RPE bloqueado
  const aranguiz = byId(220);
  if (aranguiz) {
    aranguiz.medicalAssessments.hooper.push({
      id: 'h_220_today', date: TODAY, time: '08:15', sleep: 2, fatigue: 2, stress: 2, doms: 2, total: 8
    });
    aranguiz.physicalTests.push({
      id: 'pt_220_1', date: twoDaysAgo, category: 'standard', testName: 'Batería Física Estándar',
      sprint30: '4.06', yoyo: '22.1', cmj: '40.5', agility: '9.41', fat: '8.4',
      evaluator: 'Jorge Desio', notes: 'Mejor marca Yo-Yo del plantel.'
    });
    aranguiz.history.unshift(
      { date: TODAY, type: 'medical', category: 'Test Médico', summary: 'Índice de Hooper: 8/28 (Óptimo)', note: 'Respondido desde la app móvil a las 08:15.' },
      { date: twoDaysAgo, type: 'physical', category: 'Pruebas Físicas', summary: '30m: 4.06s • Yo-Yo: Nv 22.1 • CMJ: 40.5cm • T-Test: 9.41s • Grasa: 8.4%', note: 'Mejor marca Yo-Yo del plantel.' }
    );
  }

  // 4) Claudio Bravo (#1) — sesión individual de arquero
  const bravo = byId(201);
  if (bravo) {
    bravo.individualTrainings.push({
      id: 'ind_cl_201_today',
      date: TODAY,
      turn: 'Mañana (09:30)',
      title: 'Salida con pies bajo presión y estudio de penales',
      load: 'Media',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Técnico', exercise: 'Pase tenso a mediocentro libre y cambio de orientación', description: 'Control orientado con ambas piernas bajo presión de 2 delanteros.', load: 'Media', measureType: 'Repeticiones', measureValue: '3 x 10 envíos' },
        { type: 'Táctico', exercise: 'Lectura de carrera y perfil en lanzamientos penales', description: 'Reacción explosiva lateral hacia zonas bajas.', load: 'Media', measureType: 'Tiempo', measureValue: '15 min' }
      ],
      notes: 'Referencia de liderazgo en salida limpia.',
      completed: false,
      completedAt: ''
    });
  }

  // 5) Gonzalo Jara (#18) — Kinesiología preventiva
  const jara = byId(218);
  if (jara) {
    jara.kinesioSessions.push({
      id: 'kin_cl_218_today',
      date: TODAY,
      turn: 'Mañana (09:15)',
      phase: 'Preventivo',
      title: 'Descarga de aductores y estabilidad lumbopélvica',
      load: 'Baja',
      painPre: 2,
      painPost: 1,
      kinesiologist: 'Franco R López',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Preventivo', exercise: 'Plancha Copenhagen progresiva + movilidad torácica', description: 'Fortalecimiento isométrico de aductores.', load: 'Baja', measureType: 'Repeticiones', measureValue: '3 x 20 seg por lado' }
      ],
      notes: 'Evolución favorable.',
      completed: false,
      completedAt: ''
    });
  }

  // 6) Eduardo Vargas (#11) — goleador del torneo
  const vargas = byId(211);
  if (vargas) {
    vargas.physicalTests.push({
      id: 'pt_211_1', date: twoDaysAgo, category: 'standard', testName: 'Batería Física Estándar',
      sprint30: '3.92', yoyo: '19.8', cmj: '42.0', agility: '9.30', fat: '8.5',
      evaluator: 'Jorge Desio', notes: 'Excelente velocidad de ruptura en 20-30m.'
    });
  }

  // Group Trainings
  const starterIds = [201, 204, 217, 205, 215, 221, 220, 208, 210, 207, 211];
  const yestGrades = {};
  const yestCompleted = {};
  starterIds.forEach((pid, idx) => {
    yestGrades[String(pid)] = Number((5.8 + ((idx * 3) % 12) * 0.1).toFixed(1));
    yestCompleted[String(pid)] = yesterday;
  });

  const groupTrainings = [
    {
      id: 'gt_cl_today',
      date: TODAY,
      turn: 'Mañana (10:00)',
      title: 'Presión alta coordinada, salida limpia y balón detenido',
      load: 'Media',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Físico', exercise: 'Activación neuromuscular y rondos de velocidad', description: 'Rondo 6v2 a dos toques con transición inmediata tras pérdida.', load: 'Media', measureType: 'Tiempo', measureValue: '15 min' },
        { type: 'Táctico', exercise: 'Bloque de contrapresión y vigilancia sobre el 10 rival', description: 'Cierre de líneas interiores con Medel, Silva y Marcelo Díaz.', load: 'Alta', measureType: 'Tiempo', measureValue: '25 min' },
        { type: 'Estrategia', exercise: 'Córners ofensivos y defensivos + tanda de penales', description: 'Bloqueos al primer palo y rutinas de ejecución.', load: 'Baja', measureType: 'Tiempo', measureValue: '20 min' }
      ],
      notes: 'Sesión clave previo a la final en el Estadio Nacional. Completar para habilitar s-RPE.',
      playerGrades: {},
      completedBy: {}
    },
    {
      id: 'gt_cl_yest',
      date: yesterday,
      turn: 'Mañana (10:00)',
      title: 'Salida con 3 centrales y amplitudes de carrileros',
      load: 'Alta',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Táctico', exercise: 'Incrustación de Marcelo Díaz entre Medel y Silva', description: 'Proyección simultánea de Isla y Beausejour en carriles exteriores.', load: 'Alta', measureType: 'Tiempo', measureValue: '30 min' },
        { type: 'Físico', exercise: 'Juego reducido 9v9 con comodines exteriores', description: 'Alta densidad de esfuerzos repetidos y ritmo competitivo.', load: 'Alta', measureType: 'Tiempo', measureValue: '24 min' }
      ],
      notes: 'Ritmo muy alto del equipo titular. Excelente respuesta física.',
      playerGrades: yestGrades,
      completedBy: yestCompleted
    },
    {
      id: 'gt_cl_tom',
      date: tomorrow,
      turn: 'Tarde (17:00)',
      title: 'Activación pre-partido y velocidad de reacción',
      load: 'Baja',
      media: { type: 'none', url: '', label: '', fileName: '' },
      activities: [
        { type: 'Físico', exercise: 'Juegos lúdicos de reacción y sprints cortos de 10m', description: 'Estimulación neural sin fatiga residual.', load: 'Baja', measureType: 'Tiempo', measureValue: '20 min' },
        { type: 'Técnico', exercise: 'Definiciones rápidas y repaso de balón parado', description: 'Ajuste fino en últimos metros.', load: 'Baja', measureType: 'Tiempo', measureValue: '20 min' }
      ],
      notes: 'Concentración total en Juan Pinto Durán.',
      playerGrades: {},
      completedBy: {}
    }
  ];

  // Tactics (XI Final Copa América 2015: Bravo; Isla, Medel, Silva, Beausejour; Díaz, Aránguiz, Vidal; Valdivia; Alexis, Vargas)
  const cpSlots = [
    { slotIdx: 0,  playerId: 201, row: 5, col: 2, pos: 'POR_C', role: 'Portero con toque' },
    { slotIdx: 1,  playerId: 217, row: 4, col: 1, pos: 'DF_C',  role: 'Central con toque' },
    { slotIdx: 2,  playerId: 205, row: 4, col: 3, pos: 'DF_C',  role: 'Defensa central' },
    { slotIdx: 3,  playerId: 215, row: 3, col: 0, pos: 'CR_I',  role: 'Carrilero adelantado' },
    { slotIdx: 4,  playerId: 204, row: 3, col: 4, pos: 'CR_D',  role: 'Carrilero adelantado' },
    { slotIdx: 5,  playerId: 221, row: 3, col: 2, pos: 'MCD_C', role: 'Pivote organizador' },
    { slotIdx: 6,  playerId: 208, row: 2, col: 1, pos: 'MC_I',  role: 'Todocampista' },
    { slotIdx: 7,  playerId: 220, row: 2, col: 3, pos: 'MC_D',  role: 'Todocampista' },
    { slotIdx: 8,  playerId: 207, row: 1, col: 0, pos: 'MP_I',  role: 'Delantero interior' },
    { slotIdx: 9,  playerId: 210, row: 1, col: 2, pos: 'MP_C',  role: 'Rol libre' },
    { slotIdx: 10, playerId: 211, row: 0, col: 2, pos: 'DL_C',  role: 'Delantero de ruptura central' }
  ];
  const spSlots = [
    { slotIdx: 0,  playerId: 201, row: 5, col: 2, pos: 'POR_C', role: 'Portero cierre' },
    { slotIdx: 1,  playerId: 217, row: 4, col: 1, pos: 'DF_C',  role: 'Central marcador' },
    { slotIdx: 2,  playerId: 205, row: 4, col: 3, pos: 'DF_C',  role: 'Central de cobertura' },
    { slotIdx: 3,  playerId: 215, row: 4, col: 0, pos: 'DF_I',  role: 'Lateral presionante' },
    { slotIdx: 4,  playerId: 204, row: 4, col: 4, pos: 'DF_D',  role: 'Lateral presionante' },
    { slotIdx: 5,  playerId: 221, row: 3, col: 2, pos: 'MCD_C', role: 'Mediocentro interceptor' },
    { slotIdx: 6,  playerId: 208, row: 2, col: 1, pos: 'MC_I',  role: 'Mediocentro presionante' },
    { slotIdx: 7,  playerId: 220, row: 2, col: 3, pos: 'MC_D',  role: 'Mediocentro presionante' },
    { slotIdx: 8,  playerId: 207, row: 1, col: 0, pos: 'MP_I',  role: 'Extremo posicional' },
    { slotIdx: 9,  playerId: 210, row: 1, col: 2, pos: 'MP_C',  role: 'Mediapunta presionante' },
    { slotIdx: 10, playerId: 211, row: 0, col: 2, pos: 'DL_C',  role: 'Delantero de seguimiento' }
  ];
  const subs = [223, 212, 218, 202, 213, 203, 214, 216, 206, 219, 209, 222];

  const tactics = {
    style: 'Contrapresión',
    mentality: 'Positiva',
    phaseView: 'both',
    cpSlots,
    spSlots,
    subs,
    instructions: {
      width: 'Amplia',
      tempo: 'Más rápido',
      pass: 'Corto y asociado',
      defLine: 'Más adelantada',
      press: 'Mucho más intensa (Contrapresión)',
      trans: 'Presionar tras pérdida'
    }
  };

  // Played Matches & Match Logs
  const matchDefs = [
    {
      id: 'pm_cl_ecu', date: addDaysIsoUtc(TODAY, -15), competition: 'Copa América 2015', rival: 'Ecuador', venue: 'Local',
      goalsFor: 2, goalsAgainst: 0,
      scorers: { 208: 1, 211: 1 }, assists: { 207: 1 }, ratings: { 201: 7.4, 204: 7.3, 217: 7.8, 218: 7.2, 202: 7.1, 221: 7.7, 220: 7.6, 208: 8.3, 210: 7.9, 207: 8.0, 211: 8.1 }
    },
    {
      id: 'pm_cl_bol', date: addDaysIsoUtc(TODAY, -10), competition: 'Copa América 2015', rival: 'Bolivia', venue: 'Local',
      goalsFor: 5, goalsAgainst: 0,
      scorers: { 220: 2, 207: 1, 217: 1 }, assists: { 210: 2, 211: 1, 204: 1 }, ratings: { 201: 7.2, 204: 7.8, 217: 8.2, 218: 7.4, 215: 7.7, 221: 8.0, 220: 8.9, 208: 7.9, 210: 8.7, 207: 8.5, 211: 7.8 }
    },
    {
      id: 'pm_cl_uru', date: addDaysIsoUtc(TODAY, -7), competition: 'Copa América 2015', rival: 'Uruguay', venue: 'Local',
      goalsFor: 1, goalsAgainst: 0,
      scorers: { 204: 1 }, assists: { 210: 1 }, ratings: { 201: 7.5, 204: 8.5, 217: 8.1, 218: 7.5, 202: 7.3, 221: 8.0, 220: 7.9, 208: 7.8, 210: 8.4, 207: 7.9, 211: 7.4 }
    },
    {
      id: 'pm_cl_per', date: addDaysIsoUtc(TODAY, -4), competition: 'Copa América 2015', rival: 'Perú', venue: 'Local',
      goalsFor: 2, goalsAgainst: 1,
      scorers: { 211: 2 }, assists: { 207: 1, 217: 1 }, ratings: { 201: 7.4, 204: 7.5, 217: 8.0, 205: 7.4, 215: 7.5, 221: 7.9, 220: 7.8, 208: 7.7, 210: 7.8, 207: 8.0, 211: 8.9 }
    }
  ];

  const playedMatches = matchDefs.map((md) => {
    const playerStats = Object.entries(md.ratings).map(([pidStr, rating]) => {
      const pid = Number(pidStr);
      const pl = byId(pid);
      const goals = md.scorers[pid] || 0;
      const assists = md.assists[pid] || 0;
      const minutes = 90;
      if (pl) {
        pl.matchLogs.unshift({
          id: `${md.id}_${pid}`,
          matchId: md.id,
          date: md.date,
          competition: md.competition,
          opponent: md.rival,
          posCode: pl.posCode,
          minutes,
          goals,
          assists,
          yellow: 0,
          red: 0,
          coachRating: rating,
          analysisType: 'analyzed',
          videoStats: { rec: 5 + (pid % 5), shotsOn: goals + (pid % 2), shotsOff: 1, foulFavor: 2, foulContra: 1, zonesText: 'Creación y Finalización' },
          notes: `Copa América 2015 vs ${md.rival} (${md.goalsFor}-${md.goalsAgainst})`
        });
        pl.history.unshift({
          date: md.date,
          type: 'stat',
          category: `Partido Analizado • ${md.competition}`,
          summary: `vs ${md.rival} (${md.goalsFor}-${md.goalsAgainst}) • ${getPosObj(pl.posCode).short} — 90' | G:${goals} A:${assists} | Nota DT: ${rating.toFixed(1)}`,
          note: 'Copa América 2015 — Estadio Nacional'
        });
      }
      return {
        playerId: pid,
        name: pl ? pl.name : `#${pid}`,
        number: pl ? pl.number : 0,
        posCode: pl ? pl.posCode : 'MC_C',
        minutes,
        goals,
        assists,
        yellow: 0,
        red: 0,
        coachRating: rating
      };
    });

    return {
      id: md.id,
      date: md.date,
      competition: md.competition,
      rival: md.rival,
      venue: md.venue,
      goalsFor: md.goalsFor,
      goalsAgainst: md.goalsAgainst,
      analysisType: 'analyzed',
      formationCP: '4-3-3',
      formationSP: '4-1-4-1',
      style: 'Contrapresión',
      cpSlots: JSON.parse(JSON.stringify(cpSlots)),
      spSlots: JSON.parse(JSON.stringify(spSlots)),
      playerStats,
      events: []
    };
  });

  const scheduledMatches = [
    {
      id: 'sm_cl_arg_final',
      date: finalDate,
      time: '17:00',
      competition: 'Copa América 2015',
      rival: 'Argentina',
      venue: 'Local',
      stadium: 'Estadio Nacional Julio Martínez Prádanos',
      notes: 'Gran Final Copa América 2015. Presión alta sobre salida rival, cobertura escalonada de Medel/Silva/Díaz y ruptura de Vargas/Alexis.'
    }
  ];

  const competitions = [
    { id: 'comp_ca2015', name: 'Copa América 2015', type: 'Copa', season: '2015', objective: 'Campeón en casa' }
  ];

  const accounts = [
    { id: 'acc_dt_sampaoli', fullName: 'Jorge Sampaoli', role: 'DT', playerId: null, password: '1902', active: true },
    { id: 'acc_at_beccacece', fullName: 'Sebastián Beccacece', role: 'Ayudante Técnico', playerId: null, password: '1902', active: true },
    { id: 'acc_pf_desio', fullName: 'Jorge Desio', role: 'Preparador Físico', playerId: null, password: '1902', active: true },
    { id: 'acc_kin_franco', fullName: 'Franco R López', role: 'Kinesiólogo', playerId: null, password: '1902', active: true },
    ...squad.map((p) => ({
      id: `acc_p${p.id}`,
      fullName: p.name,
      role: 'Jugador',
      playerId: p.id,
      password: '1902',
      active: true
    }))
  ];

  const messages = [
    {
      id: 'msg_cl_final_1',
      folder: 'sent',
      type: 'group',
      unread: false,
      sender: 'Jorge Sampaoli (DT)',
      recipients: 'Todo el Plantel',
      date: `Hoy 08:30`,
      subject: 'Plan táctico Final vs Argentina — Estadio Nacional',
      thread: [
        {
          author: 'Jorge Sampaoli (DT)',
          mine: true,
          time: '08:30',
          text: 'Muchachos, hoy trabajamos presión alta coordinada y salidas limpias con Marcelo Díaz entre centrales. Completen sus tests de sueño/recuperación antes de la sesión y al terminar registren el s-RPE.'
        }
      ]
    },
    {
      id: 'msg_cl_vidal_kine',
      folder: 'inbox',
      type: 'individual',
      unread: true,
      playerId: 208,
      sender: '#8 Arturo Vidal (Jugador)',
      recipients: 'Franco R López (Kinesiólogo)',
      date: `Hoy 08:45`,
      subject: 'Consulta descarga rodilla pre-sesión',
      thread: [
        {
          author: '#8 Arturo Vidal (Jugador)',
          mine: false,
          time: '08:45',
          text: 'Profe, amanecí mucho mejor de la rodilla derecha. Paso a las 09:00 por kinesiología para hacer la activación antes de salir a cancha.'
        }
      ]
    }
  ];

  const data = normalizeWorkspaceData({
    clubId: DEMO_CHILE_WS_ID,
    workspaceMode: 'team',
    clubName: 'Selección Chilena 2015',
    clubCrest: buildChile2015CrestDataUrl(),
    squad,
    messages,
    tactics,
    scheduledMatches,
    playedMatches,
    liveAnalysis: createDefaultLiveAnalysis(),
    groupTrainings,
    weekStyles: {},
    competitions,
    groupRecoverySessions: [],
    scheduledMedTests: createDefaultScheduledMedTests(),
    scheduledPhysicalTests: [],
    teamNutritionPlan: createDefaultTeamNutritionPlan(),
    accounts
  }, 'team', 'Jorge Sampaoli', '1902');

  return {
    id: DEMO_CHILE_WS_ID,
    mode: 'team',
    clubName: 'Selección Chilena 2015',
    clubCrest: data.clubCrest || '',
    dtName: 'Jorge Sampaoli',
    createdAt: TODAY,
    data
  };
}

function createSoloDemoPlayers() {
  const yesterday = addDaysIsoUtc(TODAY, -1);
  const twoDaysAgo = addDaysIsoUtc(TODAY, -2);
  const tomorrow = addDaysIsoUtc(TODAY, 1);

  // Jugador Individual 1: Matías Valenzuela (#10, Óptimo — Hooper de hoy respondido, TQR faltante, s-RPE bloqueado hasta entrenar hoy)
  const p1 = {
    id: 901,
    clubId: SOLO_WORKSPACE_ID,
    playerMode: 'solo',
    name: 'Matías Valenzuela',
    number: 10,
    posCode: 'MP_C',
    positions: ['MP_C', 'MC_D', 'MP_D'],
    roleCP: 'Mediapunta',
    roleSP: 'Mediapunta presionante',
    age: 21,
    nat: 'Chile',
    height: 176,
    weight: 71,
    foot: 'Derecha',
    phone: '+56 9 9410-1001',
    personality: 'Enfocado',
    accessCode: '1902',
    photo: makeAvatar('Matías Valenzuela', 10),
    clinicalStatus: 'Óptimo',
    availability: { status: 'Disponible', reason: '', until: '', note: '' },
    trainingProfile: {
      workload: 'Alta',
      objective: 'Potenciar aceleración 0-15m, perfilamiento entre líneas y resistencia intermitente',
      notes: 'Seguimiento 1 a 1 gestionado directamente por el Administrador DT.'
    },
    individualTrainings: [
      {
        id: 'ind_solo_901_today',
        date: TODAY,
        turn: 'Mañana (09:30)',
        title: 'Velocidad de reacción, perfiles y pase filtrado',
        load: 'Alta',
        media: { type: 'link', url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', label: 'Video guía perfiles orientados', fileName: '' },
        activities: [
          { type: 'Físico', exercise: 'Salidas explosivas con estímulo visual (10m)', description: 'Aceleración desde postura atlética con freno controlado.', load: 'Alta', measureType: 'Repeticiones', measureValue: '6 x 10 m' },
          { type: 'Técnico', exercise: 'Control orientado con giro + pase filtrado a puerta chica', description: 'Alternar perfil izquierdo y derecho bajo fatiga moderada.', load: 'Media', measureType: 'Repeticiones', measureValue: '4 x 8 envíos' },
          { type: 'Recuperación', exercise: 'Movilidad torácica y elongación activa', description: 'Vuelta a la calma para optimizar recuperación.', load: 'Baja', measureType: 'Tiempo', measureValue: '10 min' }
        ],
        notes: 'Marca esta sesión como completada al finalizar para habilitar tu s-RPE del día.',
        completed: false,
        completedAt: ''
      },
      {
        id: 'ind_solo_901_yest',
        date: yesterday,
        turn: 'Tarde (17:00)',
        title: 'Fuerza explosiva tren inferior y core',
        load: 'Media',
        media: { type: 'none', url: '', label: '', fileName: '' },
        activities: [
          { type: 'Físico', exercise: 'Sentadilla búlgara con salto + plancha anti-rotación', description: 'Transferencia de fuerza unilateral.', load: 'Media', measureType: 'Repeticiones', measureValue: '3 x 8 por lado' }
        ],
        notes: 'Muy buena calidad técnica en aterrizajes.',
        completed: true,
        completedAt: yesterday
      }
    ],
    kinesioSessions: [],
    medicalAssessments: {
      hooper: [
        { id: 'h_901_y', date: yesterday, time: '08:30', sleep: 2, fatigue: 2, stress: 2, doms: 2, total: 8 },
        { id: 'h_901_t', date: TODAY, time: '08:20', sleep: 2, fatigue: 2, stress: 1, doms: 2, total: 7 }
      ],
      tqr: [
        { id: 't_901_y', date: yesterday, time: '08:32', score: 17 }
      ],
      srpe: [
        { id: 's_901_y', date: yesterday, time: '18:30', rpe: 6, minutes: 65, ua: 390 }
      ],
      restq36: []
    },
    emergency: { name: 'Carolina Valenzuela', relation: 'Madre', phone: '+56 9 8200-4411', notes: '' },
    medical: { status: 'Apto', blood: 'A+', allergies: 'Ninguna', lastCheck: twoDaysAgo, notes: 'Alta médica completa para plan individual.' },
    stats: buildDemoStatsForPlayer('MP_C', 901, { 'Control': 16, 'Visión': 16, 'Pases': 16, 'Aceleración': 15, 'Técnica': 16 }),
    matchLogs: [],
    physicalTests: [
      {
        id: 'pt_901_1', date: twoDaysAgo, category: 'standard', testName: 'Batería Física Estándar',
        sprint30: '4.08', yoyo: '19.4', cmj: '41.2', agility: '9.55', fat: '9.1',
        evaluator: 'Franco R López', notes: 'Línea base individual inicial. Objetivo subir CMJ a 43cm.'
      }
    ],
    history: [
      { date: TODAY, type: 'medical', category: 'Test Médico', summary: 'Índice de Hooper: 7/28 (Óptimo)', note: 'Registrado en la mañana desde la app móvil.' },
      { date: yesterday, type: 'training', category: 'Entrenamiento Individual', summary: 'Fuerza explosiva tren inferior y core (Completado)', note: 'Muy buena calidad técnica.' },
      { date: twoDaysAgo, type: 'physical', category: 'Pruebas Físicas', summary: '30m: 4.08s • Yo-Yo: Nv 19.4 • CMJ: 41.2cm • T-Test: 9.55s • Grasa: 9.1%', note: 'Evaluado por Franco R López' }
    ]
  };
  ensurePlayerMedicalData(p1);

  // Jugador Individual 2: Benjamín Paredes (#9, Molestia — Kinesiología individual hoy para probar bloqueo por kine en Modo Individual)
  const p2 = {
    id: 902,
    clubId: SOLO_WORKSPACE_ID,
    playerMode: 'solo',
    name: 'Benjamín Paredes',
    number: 9,
    posCode: 'DL_C',
    positions: ['DL_C', 'MP_I'],
    roleCP: 'Delantero centro',
    roleSP: 'Delantero de seguimiento',
    age: 19,
    nat: 'Chile',
    height: 181,
    weight: 76,
    foot: 'Izquierda',
    phone: '+56 9 9410-2002',
    personality: 'Constante',
    accessCode: '1902',
    photo: makeAvatar('Benjamín Paredes', 9),
    clinicalStatus: 'Molestia',
    availability: { status: 'Disponible', reason: 'Readaptación leve isquiotibial izquierdo', until: '', note: 'En fase de carga progresiva supervisada.' },
    trainingProfile: {
      workload: 'Descarga',
      objective: 'Readaptación excéntrica de isquiotibiales y retorno a velocidad máxima sin dolor',
      notes: 'Supervisión directa kinesiológica y física.'
    },
    individualTrainings: [
      {
        id: 'ind_solo_902_tom',
        date: tomorrow,
        turn: 'Mañana (10:00)',
        title: 'Progresión de carrera lineal al 80% y remate controlado',
        load: 'Media',
        media: { type: 'none', url: '', label: '', fileName: '' },
        activities: [
          { type: 'Físico', exercise: 'Progresiones lineales de 30m al 80%', description: 'Sin dolor ni tirantez posterior.', load: 'Media', measureType: 'Repeticiones', measureValue: '5 x 30 m' },
          { type: 'Técnico', exercise: 'Control de espaldas y remate colocado', description: 'Evitar remates máximos en estiramiento extremo.', load: 'Baja', measureType: 'Repeticiones', measureValue: '3 x 6 remates' }
        ],
        notes: 'Pasar solo si EVA de hoy queda ≤ 1/10.',
        completed: false,
        completedAt: ''
      }
    ],
    kinesioSessions: [
      {
        id: 'kin_solo_902_today',
        date: TODAY,
        turn: 'Mañana (10:30)',
        phase: 'Readaptación Funcional',
        title: 'Readaptación excéntrica de isquiotibiales y control lumbopélvico',
        load: 'Media',
        painPre: 3,
        painPost: 1,
        kinesiologist: 'Franco R López',
        media: { type: 'none', url: '', label: '', fileName: '' },
        activities: [
          { type: 'Fuerza Excéntrica', exercise: 'Nordic Hamstring asistido con banda + sliders', description: 'Control lento en fase de descenso (4 segundos).', load: 'Media', measureType: 'Repeticiones', measureValue: '3 x 6 reps' },
          { type: 'Estabilidad', exercise: 'Peso muerto rumano unilateral con mancuerna', description: 'Alineación de cadera sin rotación pélvica.', load: 'Media', measureType: 'Peso', measureValue: '12 kg • 3 x 8' }
        ],
        notes: 'Completa esta sesión de kinesiología hoy para desbloquear tu Test Post-Entreno (s-RPE).',
        completed: false,
        completedAt: ''
      }
    ],
    medicalAssessments: {
      hooper: [
        { id: 'h_902_y', date: yesterday, time: '09:00', sleep: 3, fatigue: 3, stress: 2, doms: 4, total: 12 }
      ],
      tqr: [
        { id: 't_902_y', date: yesterday, time: '09:02', score: 14 }
      ],
      srpe: [
        { id: 's_902_y', date: yesterday, time: '12:00', rpe: 4, minutes: 50, ua: 200 }
      ],
      restq36: []
    },
    emergency: { name: 'Rodrigo Paredes', relation: 'Padre', phone: '+56 9 8155-7722', notes: '' },
    medical: { status: 'Seguimiento', blood: 'O+', allergies: 'Ninguna', lastCheck: twoDaysAgo, notes: 'Molestia leve bíceps femoral izquierdo; evolución positiva.' },
    stats: buildDemoStatsForPlayer('DL_C', 902, { 'Remate': 15, 'Desmarques': 15, 'Cabeceo': 15, 'Fuerza': 14 }),
    matchLogs: [],
    physicalTests: [
      {
        id: 'pt_902_1', date: twoDaysAgo, category: 'standard', testName: 'Batería Física Estándar',
        sprint30: '4.14', yoyo: '18.2', cmj: '39.8', agility: '9.72', fat: '9.6',
        evaluator: 'Franco R López', notes: 'Control base previo a readaptación.'
      }
    ],
    history: [
      { date: twoDaysAgo, type: 'medical', category: 'Actualización Médica', summary: 'Estado: Molestia (Isquiotibial izquierdo)', note: 'Plan kinesiológico progresivo asignado por Franco R López.' },
      { date: twoDaysAgo, type: 'physical', category: 'Pruebas Físicas', summary: '30m: 4.14s • Yo-Yo: Nv 18.2 • CMJ: 39.8cm • T-Test: 9.72s • Grasa: 9.6%', note: 'Evaluado por Franco R López' }
    ]
  };
  ensurePlayerMedicalData(p2);

  return [p1, p2];
}

function seedDemoChile2015AndSoloPlayers(forceOverwrite = false) {
  if (typeof workspaceStore === 'undefined' || !workspaceStore || !workspaceStore.workspaces) return false;

  const hasChile = Boolean(workspaceStore.workspaces[DEMO_CHILE_WS_ID]);
  if (!hasChile || forceOverwrite) {
    workspaceStore.workspaces[DEMO_CHILE_WS_ID] = createChile2015DemoWorkspaceData();
  }

  // Ensure solo-players workspace exists and add the 2 solo players without wiping user's own solo players
  const soloWs = getSoloWorkspace();
  if (soloWs && soloWs.data) {
    const demoSolos = createSoloDemoPlayers();
    demoSolos.forEach((sp) => {
      const idx = (soloWs.data.squad || []).findIndex((x) => Number(x.id) === Number(sp.id));
      if (idx === -1) {
        soloWs.data.squad.push(sp);
      } else if (forceOverwrite) {
        soloWs.data.squad[idx] = sp;
      }
      const accIdx = (soloWs.data.accounts || []).findIndex(
        (a) => a.role === 'Jugador' && Number(a.playerId) === Number(sp.id)
      );
      const soloAcc = {
        id: `acc_p${sp.id}`,
        fullName: sp.name,
        role: 'Jugador',
        playerId: sp.id,
        password: sp.accessCode || '1902',
        active: true
      };
      if (accIdx === -1) soloWs.data.accounts.push(soloAcc);
      else if (forceOverwrite) soloWs.data.accounts[accIdx] = soloAcc;
    });

    // Add welcome messages for the 2 solo players if not present
    const soloMsgs = [
      {
        id: 'msg_solo_901_welcome',
        folder: 'sent',
        type: 'individual',
        unread: false,
        playerId: 901,
        sender: 'Franco R López (Admin DT)',
        recipients: '#10 Matías Valenzuela',
        date: 'Hoy 08:10',
        subject: 'Plan individual de la semana — Velocidad y perfiles',
        thread: [
          {
            author: 'Franco R López (Admin DT)',
            mine: true,
            time: '08:10',
            text: 'Hola Matías, ya dejé cargada tu sesión de velocidad y perfiles para hoy. Vi que completaste el Hooper en óptimo (7/28); te falta el TQR y al terminar el entreno se te habilitará el s-RPE.'
          }
        ]
      },
      {
        id: 'msg_solo_902_kine',
        folder: 'sent',
        type: 'individual',
        unread: false,
        playerId: 902,
        sender: 'Franco R López (Admin DT)',
        recipients: '#9 Benjamín Paredes',
        date: 'Hoy 08:15',
        subject: 'Sesión de readaptación isquiotibial de hoy',
        thread: [
          {
            author: 'Franco R López (Admin DT)',
            mine: true,
            time: '08:15',
            text: 'Hola Benjamín, hoy hacemos la sesión de readaptación excéntrica en Kinesiología. Avísame cómo sientes el isquiotibial al despertar y completa tus tests de la mañana.'
          }
        ]
      }
    ];
    if (!Array.isArray(soloWs.data.messages)) soloWs.data.messages = [];
    soloMsgs.forEach((m) => {
      if (!soloWs.data.messages.some((existing) => String(existing.id) === String(m.id))) {
        soloWs.data.messages.unshift(m);
      }
    });
  }

  // If the default empty club is active with 0 players, switch active workspace directly to Selección Chilena 2015
  const activeWs = getActiveWorkspace();
  if (
    forceOverwrite ||
    (activeWs &&
      activeWs.id === DEFAULT_CLUB_ID &&
      (activeWs.data?.squad || []).length === 0 &&
      (activeWs.clubName === 'Plantel Principal' || !activeWs.clubName))
  ) {
    workspaceStore.activeWorkspaceId = DEMO_CHILE_WS_ID;
    sessionStorage.setItem(SESSION_WORKSPACE_KEY, DEMO_CHILE_WS_ID);
    appState = workspaceStore.workspaces[DEMO_CHILE_WS_ID].data;
  }

  try {
    localStorage.setItem(DEMO_SEED_FLAG_KEY, '1');
  } catch (e) {}
  saveWorkspaceStore();
  return true;
}

// Auto-seed once so the user can test Selección Chilena 2015 + 2 Solo Players immediately
(function autoSeedDemoOnce() {
  try {
    const alreadySeeded = localStorage.getItem(DEMO_SEED_FLAG_KEY) === '1';
    if (!alreadySeeded) {
      seedDemoChile2015AndSoloPlayers(false);
    }
  } catch (e) {}
})();
