// ===== LOGO FÚTBOL IN + ANIMACIÓN DE BIENVENIDA =====
function buildFutbolInSvg(uid, animated = false) {
  const animStyle = animated ? `
    <style>
      @keyframes cameraAction_${uid} {
        0%, 69% { transform: translate(-622px, -85px) scale(2.4); animation-timing-function: cubic-bezier(0.32, 0, 0.15, 1); }
        95%, 100% { transform: translate(0px, 0px) scale(1); }
      }
      @keyframes ballX_${uid} {
        0% { opacity: 0; transform: translateX(44px); animation-timing-function: linear; }
        4% { opacity: 1; transform: translateX(39.6px); animation-timing-function: linear; }
        10% { transform: translateX(33px); animation-timing-function: linear; }
        26% { transform: translateX(16px); animation-timing-function: linear; }
        41%, 100% { opacity: 1; transform: translateX(0px); }
      }
      @keyframes ballY_${uid} {
        0% { transform: translateY(-29px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        10% { transform: translateY(-15.4px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        18% { transform: translateY(-25.5px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        26% { transform: translateY(-15.4px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        33% { transform: translateY(-21px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        41% { transform: translateY(3.1px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        47% { transform: translateY(-7.5px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        53% { transform: translateY(3.0px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        58% { transform: translateY(-3.0px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        62.5% { transform: translateY(2.8px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        67%, 100% { transform: translateY(0px); }
      }
      @keyframes ballSquash_${uid} {
        0%, 8% { transform: scale(0.95, 1.05); }
        10% { transform: scale(1.12, 0.88); }
        12.5% { transform: scale(0.96, 1.04); }
        18%, 24% { transform: scale(1, 1); }
        26% { transform: scale(1.11, 0.89); }
        28.5% { transform: scale(0.96, 1.04); }
        33% { transform: scale(1, 1); }
        39% { transform: scale(0.92, 1.08); }
        41% { transform: scale(1.15, 0.85); }
        43.5% { transform: scale(0.94, 1.06); }
        47%, 51.5% { transform: scale(1, 1); }
        53% { transform: scale(1.09, 0.91); }
        55% { transform: scale(0.97, 1.03); }
        58%, 61% { transform: scale(1, 1); }
        62.5% { transform: scale(1.05, 0.95); }
        65%, 100% { transform: scale(1, 1); }
      }
      @keyframes ballSpin_${uid} {
        0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(0.25, 0.8, 0.35, 1); }
        48%, 100% { transform: rotate(-360deg); }
      }
      @keyframes revealRest_${uid} {
        0%, 70% { opacity: 0; }
        93%, 100% { opacity: 1; }
      }
      .cam_${uid} { transform-box: view-box; transform-origin: 0px 0px; animation: cameraAction_${uid} 4.2s linear forwards; }
      .bx_${uid} { opacity: 0; transform-box: view-box; transform-origin: 335px 69.5px; animation: ballX_${uid} 4.2s linear forwards; }
      .by_${uid} { transform-box: view-box; transform-origin: 335px 69.5px; animation: ballY_${uid} 4.2s linear forwards; }
      .bsq_${uid} { transform-box: view-box; transform-origin: 335px 69.5px; animation: ballSquash_${uid} 4.2s ease-out forwards; }
      .bsp_${uid} { transform-box: view-box; transform-origin: 335px 69.5px; animation: ballSpin_${uid} 4.2s linear forwards; }
      .rst_${uid} { opacity: 0; animation: revealRest_${uid} 4.2s ease-out forwards; }
    </style>` : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 426 165" style="width:100%;height:100%;display:block;">
    <defs>
      <linearGradient id="trophyShadow_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F3D27A" />
        <stop offset="50%" stop-color="#B07E24" />
        <stop offset="100%" stop-color="#38280B" />
      </linearGradient>
      <linearGradient id="champagneGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F7DC88" />
        <stop offset="100%" stop-color="#BE8723" />
      </linearGradient>
      <clipPath id="miniClassicBall_${uid}">
        <circle cx="335" cy="69.5" r="5.5" />
      </clipPath>
      ${animStyle}
    </defs>
    <rect x="0" y="0" width="426" height="165" rx="18" fill="#0B0D11" />
    <g class="${animated ? `cam_${uid}` : ""}">
      <rect x="0" y="0" width="426" height="165" fill="none" />
      <g class="${animated ? `rst_${uid}` : ""}">
        <g transform="translate(76, 82) scale(1.25) translate(-68, -74)">
          <circle cx="68" cy="39" r="14.5" fill="url(#trophyShadow_${uid})" />
          <path d="M 56 35 Q 68 42 80 35" fill="none" stroke="#0B0D11" stroke-width="2.2" stroke-linecap="round" />
          <path d="M 54 108 C 58 92, 57 78, 50 62 C 46 52, 47 41, 51 36 C 50 44, 53 52, 61 59 C 68 66, 72 82, 67 108 Z" fill="url(#trophyShadow_${uid})" />
          <path d="M 71 108 C 75 88, 74 74, 69 62 C 77 59, 85 50, 86 37 C 89 43, 90 52, 86 62 C 80 76, 79 90, 82 108 Z" fill="url(#trophyShadow_${uid})" />
          <rect x="51" y="111" width="34" height="4.5" rx="2" fill="#4B3610" />
          <rect x="46" y="118" width="44" height="5.5" rx="2.5" fill="#2B1F09" />
        </g>
        <g transform="translate(128, 63) scale(0.76) translate(-114, -53)">
          <g fill="#FFFFFF">
            <path d="M 114 63 Q 114 53 124 53 L 144 53 L 144 62 L 123 62 L 123 70 L 140 70 L 140 79 L 123 79 L 123 95 L 114 95 Z" />
            <path d="M 152 53 L 161 53 L 161 82 Q 161 86 165 86 L 173 86 Q 177 86 177 82 L 177 53 L 186 53 L 186 83 Q 186 95 174 95 L 164 95 Q 152 95 152 83 Z" />
            <path d="M 194 53 L 226 53 L 226 62 L 214.5 62 L 214.5 95 L 205.5 95 L 205.5 62 L 194 62 Z" />
            <path fill-rule="evenodd" d="M 234 53 L 257 53 C 266 53 268 59 268 64 C 268 69 265 72 261 73.5 C 266 75 269 78.5 269 84 C 269 90 266 95 257 95 L 234 95 Z M 243 61 L 255 61 C 258 61 259 63 259 65.5 C 259 68 258 70 255 70 L 243 70 Z M 243 78 L 256 78 C 259 78 260 80.5 260 83 C 260 85.5 259 87 256 87 L 243 87 Z" />
            <path fill-rule="evenodd" d="M 288 53 L 300 53 Q 312 53 312 65 L 312 83 Q 312 95 300 95 L 288 95 Q 276 95 276 83 L 276 65 Q 276 53 288 53 Z M 290 62 L 298 62 Q 303 62 303 67 L 303 81 Q 303 86 298 86 L 290 86 Q 285 86 285 81 L 285 67 Q 285 62 290 62 Z" />
            <path d="M 320 53 L 329 53 L 329 86 L 350 86 L 350 95 L 330 95 Q 320 95 320 85 Z" />
          </g>
          <path d="M 169 41 L 177 41 L 171 48 L 164 48 Z" fill="url(#champagneGrad_${uid})" />
        </g>
        <text x="128" y="112" font-family="'Chakra Petch', system-ui, sans-serif" font-size="7.8" font-weight="700" letter-spacing="2.1" fill="#9CA3AF">INTEGRAL · INTELIGENTE · INTENSIDAD</text>
      </g>
      <g>
        <path d="M 325 59 L 378 59 L 371 98 L 318 98 Z" fill="url(#champagneGrad_${uid})" />
        <g fill="#0B0D11">
          <rect x="331.5" y="77.5" width="7" height="15.5" rx="1.2" />
          <path d="M 344 74.5 L 350.5 74.5 L 350.5 76.8 C 352.8 74.2 355.5 73.5 358.8 73.5 C 365 73.5 367.5 77 367.5 82.5 L 367.5 93 L 361 93 L 361 83.2 C 361 80 359.5 78.8 356.5 78.8 C 353.5 78.8 350.5 80.5 350.5 84 L 350.5 93 L 344 93 Z" />
        </g>
      </g>
      <g class="${animated ? `bx_${uid}` : ""}"><g class="${animated ? `by_${uid}` : ""}"><g class="${animated ? `bsq_${uid}` : ""}"><g class="${animated ? `bsp_${uid}` : ""}">
        <g clip-path="url(#miniClassicBall_${uid})">
          <circle cx="335" cy="69.5" r="5.5" fill="#FFFFFF" />
          <polygon points="335,67.4 337.0,68.85 336.23,71.2 333.77,71.2 333.0,68.85" fill="#0B0D11" />
          <g stroke="#0B0D11" stroke-width="0.75" stroke-linecap="round">
            <line x1="335" y1="67.4" x2="335" y2="65.7" />
            <line x1="337.0" y1="68.85" x2="338.6" y2="68.3" />
            <line x1="336.23" y1="71.2" x2="337.2" y2="72.6" />
            <line x1="333.77" y1="71.2" x2="332.8" y2="72.6" />
            <line x1="333.0" y1="68.85" x2="331.4" y2="68.3" />
          </g>
          <g fill="#0B0D11">
            <polygon points="335,65.7 332.5,63.5 337.5,63.5" />
            <polygon points="338.6,68.3 339.5,65.3 341.2,69.8" />
            <polygon points="337.2,72.6 340.5,72.5 336.2,75.5" />
            <polygon points="332.8,72.6 333.8,75.5 329.5,72.5" />
            <polygon points="331.4,68.3 328.8,69.8 330.5,65.3" />
          </g>
        </g>
        <circle cx="335" cy="69.5" r="5.5" fill="none" stroke="#0B0D11" stroke-width="0.7" />
      </g></g></g></g>
    </g>
  </svg>`;
}

let splashTimer = null;
function hideSplash() {
  if (splashTimer) { clearTimeout(splashTimer); splashTimer = null; }
  const el = document.getElementById('splashOverlay');
  if (el) el.classList.add('hide');
}
function replaySplash() {
  if (splashTimer) { clearTimeout(splashTimer); splashTimer = null; }
  const el = document.getElementById('splashOverlay'), box = document.getElementById('splashSvgBox');
  if (!el || !box) return;
  box.innerHTML = buildFutbolInSvg('sp_' + Date.now(), true);
  el.classList.remove('hide');
  splashTimer = setTimeout(hideSplash, 4800);
}
function mountFutbolInLogos() {
  const loginBox = document.getElementById('loginLogoBox');
  const sideBox = document.getElementById('sidebarLogoBox');
  if (loginBox) loginBox.innerHTML = buildFutbolInSvg('lg', false);
  if (sideBox) sideBox.innerHTML = buildFutbolInSvg('sb', false);
}

// ===== GUARDIA DE PERMISOS, MODO JUGADOR Y SOLO LECTURA =====
function requireEditPermission() {
  if (isReadOnlyUser()) {
    showToast('Sin permisos de edición: solo el Cuerpo Técnico puede modificar datos.');
    return false;
  }
  return true;
}

function getLoggedPlayer() {
  const u = getActiveUser();
  if (!u || !isPlayerUser()) return null;
  if (u.playerId) {
    const byId = appState.squad.find(p => p.id === Number(u.playerId));
    if (byId) return byId;
  }
  const byName = appState.squad.find(p => p.name.trim().toLowerCase() === u.fullName.trim().toLowerCase());
  return byName || appState.squad[0] || null;
}

function applyReadOnlyUiState() {
  const ro = isReadOnlyUser();
  const isPl = isPlayerUser();
  document.body.classList.toggle('role-readonly', ro);
  document.body.classList.toggle('role-player', isPl);

  const banner = document.getElementById('readOnlyBanner');
  if (banner) banner.style.display = (ro && !isPl) ? 'block' : 'none';

  document.querySelectorAll('.view-section input, .view-section select, .view-section textarea').forEach(el => {
    const isReadControl = el.classList.contains('search-input') || el.id === 'squadSort' || el.dataset.allowRo === '1';
    const isPlAllowed = isPl && el.dataset.playerAction === '1';
    if (!isReadControl && !isPlAllowed) el.disabled = ro;
  });
  document.querySelectorAll('.tac-player-node[draggable]').forEach(node => {
    node.setAttribute('draggable', ro ? 'false' : 'true');
  });
}

// ===== ESTADO MENSAJES =====
let activeMsgFilter = 'all';
let selectedMsgId = null;
let composeMode = 'individual';
let selectedGroupMembers = new Set();

function isAutomatedTestReceiptMessage(m) {
  if (!m) return false;
  if (m.isTestReceipt) return true;
  const subj = String(m.subject || '').trim().toLowerCase();
  return (
    subj.startsWith('test médico') ||
    subj.startsWith('respuesta test') ||
    subj.startsWith('confirmación test') ||
    subj.startsWith('cuestionario respondido')
  );
}

function getUpcomingMatchesForInbox() {
  const playedSet = new Set(
    (appState.playedMatches || []).map(pm => `${pm.date}__${String(pm.rival || '').trim().toLowerCase()}`)
  );
  const playedIds = new Set((appState.playedMatches || []).map(pm => String(pm.scheduledId || pm.id || '')));
  return (appState.scheduledMatches || [])
    .filter(m => {
      if (!m || !m.date) return false;
      if (m.date < TODAY) return false;
      if (playedIds.has(String(m.id))) return false;
      const key = `${m.date}__${String(m.rival || '').trim().toLowerCase()}`;
      if (playedSet.has(key)) return false;
      return true;
    })
    .slice()
    .sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.time || '').localeCompare(b.time || ''));
}

function buildUpcomingMatchMessageObj(m) {
  const comp = m.competition || 'Liga Nacional';
  const venue = m.venue || 'Local';
  const timeStr = m.time || '18:30';
  const dateLbl = `${formatShortDateEs(m.date)} · ${timeStr}`;
  const noteTxt = (m.notes || '').trim();
  return {
    id: `upcoming_match_${m.id}`,
    isVirtualMatch: true,
    matchId: m.id,
    folder: 'inbox',
    type: 'match',
    unread: false,
    sender: `Próximo Partido • ${comp}`,
    recipients: 'Cuerpo Técnico y Jugadores',
    date: dateLbl,
    subject: `Próximo Partido: vs ${m.rival} (${venue})`,
    matchData: m,
    thread: [
      {
        author: `Agenda del Club (${comp})`,
        mine: false,
        time: dateLbl,
        text: `Encuentro programado frente a ${m.rival} en condición de ${venue} el ${formatShortDateEs(m.date)} a las ${timeStr} hrs.${noteTxt ? '\n\nIndicaciones: ' + noteTxt : '\n\nRevisa la convocatoria y la pizarra táctica en la sección Próximo Partido.'}`
      }
    ]
  };
}

function isStaffPlayerConversationMessage(m) {
  if (!m) return false;
  if (m.type === 'alert') return false;
  if (isAutomatedTestReceiptMessage(m)) return false;
  return true;
}

function deduplicateConversationMessages(list) {
  const seen = new Set();
  const out = [];
  (list || []).forEach(m => {
    const firstTxt = String(m.thread?.[0]?.text || '').trim().toLowerCase();
    const key = `${String(m.sender || '').trim().toLowerCase()}__${String(m.recipients || '').trim().toLowerCase()}__${String(m.subject || '').trim().toLowerCase()}__${firstTxt}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(m);
  });
  return out;
}

function getDtInboxMessages(filter = activeMsgFilter) {
  const realMsgs = deduplicateConversationMessages((appState.messages || []).filter(isStaffPlayerConversationMessage));
  const upcomingMatchMsgs = getUpcomingMatchesForInbox().map(buildUpcomingMatchMessageObj);

  if (filter === 'sent') return realMsgs.filter(m => m.folder === 'sent');
  if (filter === 'match') return upcomingMatchMsgs;
  if (filter === 'unread') return realMsgs.filter(m => m.folder === 'inbox' && m.unread);
  // 'all': próximo partido + conversaciones entre cuerpo técnico y jugadores (recibidos)
  return [...upcomingMatchMsgs, ...realMsgs.filter(m => m.folder === 'inbox')];
}

function findDtMessageById(id) {
  if (id == null) return null;
  const sId = String(id);
  const real = (appState.messages || []).find(m => isStaffPlayerConversationMessage(m) && String(m.id) === sId);
  if (real) return real;
  const upcoming = getUpcomingMatchesForInbox().map(buildUpcomingMatchMessageObj);
  return upcoming.find(m => String(m.id) === sId) || null;
}

function updateOpponentBanner() {
  const banner = document.getElementById('opponentBanner');
  if (!banner) return;
  const nextMatch = getUpcomingMatchesForInbox()[0];
  if (!nextMatch) {
    banner.style.display = 'none';
    return;
  }
  const txtEl = document.getElementById('opponentBannerText');
  if (txtEl) {
    txtEl.textContent = `Próximo partido: vs ${nextMatch.rival} (${formatShortDateEs(nextMatch.date)} · ${nextMatch.time || '18:30'} · ${nextMatch.venue || 'Local'})`;
  }
  banner.style.display = 'flex';
}

function updateUnreadBadge() {
  const count = deduplicateConversationMessages((appState.messages || []).filter(m => isStaffPlayerConversationMessage(m) && m.folder === 'inbox')).filter(m => m.unread).length;
  const badge = document.getElementById('sidebarUnreadBadge');
  if (!badge) return;
  badge.textContent = count;
  badge.classList.toggle('hidden', count === 0);
}

function renderMessageList() {
  const list = document.getElementById('msgList');
  if (!list) return;
  const filtered = getDtInboxMessages(activeMsgFilter);
  if (selectedMsgId && !filtered.some(m => String(m.id) === String(selectedMsgId))) {
    selectedMsgId = filtered[0]?.id || null;
  } else if (!selectedMsgId && filtered.length) {
    selectedMsgId = filtered[0].id;
  }
  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state">${activeMsgFilter === 'match' ? 'No hay próximos partidos pendientes en agenda.' : 'No hay mensajes entre cuerpo técnico y jugadores en esta vista.'}</div>`;
    return;
  }
  list.innerHTML = filtered.map(m => {
    const tag = m.isVirtualMatch
      ? `<span class="tag tag-alert">Próximo Partido</span>`
      : m.folder === 'sent'
        ? `<span class="tag tag-sent">Enviado • ${m.type === 'group' ? 'Grupal' : 'Individual'}</span>`
        : m.type === 'group'
          ? `<span class="tag tag-group">Grupal</span>`
          : `<span class="tag tag-indiv">Individual</span>`;
    return `<div class="msg-item ${m.unread ? 'unread' : ''} ${String(m.id) === String(selectedMsgId) ? 'selected' : ''} ${m.isVirtualMatch ? 'is-alert' : ''}" data-id="${escapeHtml(String(m.id))}">
      <div class="msg-item-top"><span class="msg-sender">${m.unread ? '<span class="unread-dot"></span>' : ''}${escapeHtml(m.folder === 'sent' ? 'Para: ' + m.recipients : m.sender)}</span><span class="msg-date">${escapeHtml(m.date)}</span></div>
      <div class="msg-subject">${escapeHtml(m.subject)}</div><div class="msg-tags">${tag}</div></div>`;
  }).join('');
  list.querySelectorAll('.msg-item').forEach(el => el.addEventListener('click', () => selectMessage(el.dataset.id)));
}

function selectMessage(id) {
  selectedMsgId = id;
  const msg = findDtMessageById(id);
  if (msg && !msg.isVirtualMatch && msg.unread && !isReadOnlyUser()) { msg.unread = false; saveState(); updateUnreadBadge(); }
  renderMessageList();
  renderReader();
}

function renderReader() {
  const reader = document.getElementById('msgReader');
  if (!reader) return;
  const msg = findDtMessageById(selectedMsgId);
  if (!msg) {
    reader.innerHTML = `<div class="empty-state" style="margin:auto;">Selecciona un mensaje para leerlo.</div>`;
    return;
  }
  if (msg.isVirtualMatch && msg.matchData) {
    const md = msg.matchData;
    const cpSys = detectTacticalSystem(appState.tactics.cpSlots).shape;
    const spSys = detectTacticalSystem(appState.tactics.spSlots).shape;
    reader.innerHTML = `
      <div class="reader-scroll">
        <div class="reader-header">
          <div class="reader-subject">${escapeHtml(msg.subject)}</div>
          <div class="reader-meta"><span>Competición: <strong>${escapeHtml(md.competition || 'Liga Nacional')}</strong></span><span>Para: <strong>Cuerpo Técnico y Jugadores</strong></span><span>Fecha: <strong>${escapeHtml(formatShortDateEs(md.date))} · ${escapeHtml(md.time || '18:30')}</strong></span></div>
        </div>
        <div class="scout-card">
          <div><div class="scout-stat-label">Rival</div><div class="scout-stat-val text-gold">vs ${escapeHtml(md.rival)}</div><div class="hint-text" style="margin-top:2px;">${escapeHtml(md.venue || 'Local')}</div></div>
          <div><div class="scout-stat-label">Fecha y Hora</div><div class="scout-stat-val">${escapeHtml(formatShortDateEs(md.date))}</div><div class="hint-text" style="margin-top:2px;">${escapeHtml(md.time || '18:30')} hrs</div></div>
          <div><div class="scout-stat-label">Sistema CP / SP</div><div class="scout-stat-val">${escapeHtml(cpSys)} / ${escapeHtml(spSys)}</div></div>
          <div><div class="scout-stat-label">Estado</div><div class="scout-stat-val text-success">Por jugar</div></div>
        </div>
        <div class="thread-box">
          ${msg.thread.map(t => `<div class="thread-msg"><div class="thread-author"><span>${escapeHtml(t.author)}</span><span class="text-muted">${escapeHtml(t.time)}</span></div><div style="white-space:pre-line;">${escapeHtml(t.text)}</div></div>`).join('')}
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
          <button class="btn btn-gold" onclick="navigateTo('Partido'); switchPartidoTab('next');">Abrir Próximo Partido y Convocatoria →</button>
          <button class="btn" onclick="navigateTo('Calendario');">Ver en Calendario</button>
        </div>
      </div>`;
    return;
  }

  reader.innerHTML = `
    <div class="reader-scroll">
      <div class="reader-header"><div class="reader-subject">${escapeHtml(msg.subject)}</div><div class="reader-meta"><span>De: <strong>${escapeHtml(msg.sender)}</strong></span><span>Para: <strong>${escapeHtml(msg.recipients)}</strong></span><span>Fecha: <strong>${escapeHtml(msg.date)}</strong></span></div></div>
      <div class="thread-box">${msg.thread.map(t => `<div class="thread-msg ${t.mine ? 'mine' : ''}"><div class="thread-author"><span>${escapeHtml(t.author)}</span><span class="text-muted">${escapeHtml(t.time)}</span></div><div>${escapeHtml(t.text)}</div></div>`).join('')}</div>
    </div>
    <div class="quick-reply edit-only"><textarea id="quickReplyInput" placeholder="Responder rápidamente en este hilo..."></textarea><button class="btn btn-primary" id="btnSendQuickReply">Responder</button></div>`;
  document.getElementById('btnSendQuickReply').addEventListener('click', () => {
    if (!requireEditPermission()) return;
    const text = document.getElementById('quickReplyInput').value.trim();
    if (!text) return;
    const u = getActiveUser();
    msg.thread.push({ author: u ? `${u.fullName} (${u.role})` : 'Tú (Entrenador)', mine: true, time: 'Ahora', text });
    saveState(); renderReader(); showToast('Respuesta enviada');
  });
}

function getDynamicContacts() {
  const active = getActiveUser();
  const list = [];
  const seen = new Set();
  (appState.accounts || []).forEach(acc => {
    if (acc.active === false) return;
    if (active && acc.id === active.id) return;
    if (acc.role === 'Jugador') return;
    const key = `staff_${acc.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      list.push({ id: key, name: acc.fullName, role: acc.role, isPlayer: false, playerId: null });
    }
  });
  (appState.squad || []).forEach(p => {
    const key = `pl_${p.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      list.push({ id: key, name: `#${p.number} ${p.name}`, rawName: p.name, role: `Jugador • ${getPosObj(p.posCode).short}`, isPlayer: true, playerId: p.id });
    }
  });
  return list;
}

function getDynamicGroupPresets(dynContacts) {
  const presets = [];
  const playerIds = dynContacts.filter(c => c.isPlayer).map(c => c.id);
  const staffIds = dynContacts.filter(c => !c.isPlayer).map(c => c.id);
  if (playerIds.length) presets.push({ id: 'all_squad', label: `Toda la Plantilla (${playerIds.length})`, members: playerIds });
  if (staffIds.length) presets.push({ id: 'all_staff', label: `Cuerpo Técnico (${staffIds.length})`, members: staffIds });
  if (playerIds.length && staffIds.length) presets.push({ id: 'everyone', label: `Todos (${dynContacts.length})`, members: dynContacts.map(c => c.id) });
  return presets;
}

function initComposeModal() {
  const dynContacts = getDynamicContacts();
  const dynPresets = getDynamicGroupPresets(dynContacts);
  const validIds = new Set(dynContacts.map(c => c.id));
  selectedGroupMembers = new Set([...selectedGroupMembers].filter(id => validIds.has(id)));
  const selEl = document.getElementById('selectIndividual');
  if (selEl) {
    selEl.innerHTML = dynContacts.length
      ? dynContacts.map(c => `<option value="${c.id}">${escapeHtml(c.name)} (${escapeHtml(c.role)})</option>`).join('')
      : `<option value="">Sin destinatarios aún (agrega jugadores o cuentas)</option>`;
  }
  const presetsEl = document.getElementById('groupPresets');
  if (presetsEl) {
    presetsEl.innerHTML = dynPresets.map(g => `<span class="chip" data-preset="${g.id}">${escapeHtml(g.label)}</span>`).join('');
    presetsEl.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
      const preset = dynPresets.find(p => p.id === ch.dataset.preset);
      if (preset) {
        selectedGroupMembers = new Set(preset.members);
        renderMultiContacts();
      }
    }));
  }
  renderMultiContacts();
}

function renderMultiContacts() {
  const container = document.getElementById('multiContacts');
  if (!container) return;
  const dynContacts = getDynamicContacts();
  if (!dynContacts.length) {
    container.innerHTML = `<span class="hint-text">Agrega jugadores en Plantilla o staff en Cuentas para enviar mensajes grupales.</span>`;
    return;
  }
  container.innerHTML = dynContacts.map(c => `<span class="chip ${selectedGroupMembers.has(c.id) ? 'selected' : ''}" data-cid="${c.id}">${escapeHtml(c.name)}</span>`).join('');
  container.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
    selectedGroupMembers.has(ch.dataset.cid) ? selectedGroupMembers.delete(ch.dataset.cid) : selectedGroupMembers.add(ch.dataset.cid);
    renderMultiContacts();
  }));
}

document.getElementById('btnCompose').addEventListener('click', () => { if (requireEditPermission()) { initComposeModal(); openModal('composeModal'); } });
document.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-mode]').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  composeMode = btn.dataset.mode;
  document.getElementById('individualPicker').style.display = composeMode === 'individual' ? 'block' : 'none';
  document.getElementById('groupPicker').style.display = composeMode === 'grupal' ? 'block' : 'none';
}));

document.getElementById('btnSendNew').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const subject = document.getElementById('msgSubjectInput').value.trim(), body = document.getElementById('msgBodyInput').value.trim();
  if (!subject || !body) return showToast('Completa el asunto y el mensaje');
  const dynContacts = getDynamicContacts();
  let recipientLabel = '', targetPlayerId = null;
  if (composeMode === 'individual') {
    const c = dynContacts.find(x => x.id === document.getElementById('selectIndividual').value);
    if (!c) return showToast('Primero agrega al menos un jugador o cuenta para enviar un mensaje');
    recipientLabel = c.name;
    if (c.isPlayer && c.playerId != null) targetPlayerId = c.playerId;
  } else {
    if (!selectedGroupMembers.size) return showToast('Selecciona al menos un destinatario');
    const chosen = dynContacts.filter(c => selectedGroupMembers.has(c.id));
    if (!chosen.length) return showToast('Selecciona al menos un destinatario');
    const names = chosen.map(c => c.name);
    recipientLabel = names.length > 2 ? `Grupo (${names.length} integrantes)` : names.join(', ');
  }
  const u = getActiveUser();
  const senderLbl = u ? `${u.fullName} (${u.role})` : 'Franco R López (DT)';
  const newId = Date.now();
  const newMsgObj = {
    id: newId, folder: 'sent', type: composeMode === 'grupal' ? 'group' : 'individual', unread: false,
    sender: senderLbl, recipients: recipientLabel, date: 'Ahora', subject,
    thread: [{ author: senderLbl, mine: true, time: 'Ahora', text: body }]
  };
  if (targetPlayerId !== null) newMsgObj.playerId = targetPlayerId;
  appState.messages.unshift(newMsgObj);
  saveState();
  document.getElementById('msgSubjectInput').value = '';
  document.getElementById('msgBodyInput').value = '';
  closeModal('composeModal');
  activeMsgFilter = 'sent';
  document.querySelectorAll('[data-filter]').forEach(p => p.classList.toggle('active', p.dataset.filter === 'sent'));
  selectedMsgId = newId; renderMessageList(); renderReader(); showToast(`Mensaje ${composeMode} enviado`);
});

const btnOpenLatestAlertEl = document.getElementById('btnOpenLatestAlert');
if (btnOpenLatestAlertEl) {
  btnOpenLatestAlertEl.addEventListener('click', () => {
    const nextMatch = getUpcomingMatchesForInbox()[0];
    if (nextMatch) {
      activeMsgFilter = 'match';
      document.querySelectorAll('[data-filter]').forEach(p => p.classList.toggle('active', p.dataset.filter === 'match'));
      selectMessage(`upcoming_match_${nextMatch.id}`);
    }
  });
}
document.querySelectorAll('[data-filter]').forEach(pill => pill.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(p => p.classList.remove('active'));
  pill.classList.add('active'); activeMsgFilter = pill.dataset.filter; renderMessageList(); renderReader();
}));

// ===== DISPONIBILIDAD =====
function availBadgeHtml(p, compact = false) {
  if (isPlayerAvailable(p)) return `<span class="avail-pill avail-ok">${compact ? 'Disp.' : 'Disponible'}</span>`;
  const r = p.availability?.reason || 'No disp.', isWarn = r === 'Viaje' || r === 'Permiso';
  return `<span class="avail-pill ${isWarn ? 'avail-warn' : 'avail-no'}" title="${escapeHtml(p.availability?.note || r)}">${compact ? escapeHtml(r) : 'No disp. • ' + escapeHtml(r)}</span>`;
}
function openAvailabilityModal() {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  const av = p.availability || { status: 'Disponible', reason: 'Enfermedad', until: '', note: '' };
  document.getElementById('avStatus').value = av.status || 'Disponible';
  document.getElementById('avReason').value = av.reason || 'Enfermedad';
  document.getElementById('avDate').value = TODAY;
  document.getElementById('avUntil').value = av.until || '';
  document.getElementById('avNote').value = av.note || '';
  syncAvailabilityModalFields();
  openModal('availabilityModal');
}
function syncAvailabilityModalFields() {
  const isNo = document.getElementById('avStatus').value === 'No disponible';
  document.getElementById('avReasonWrap').style.display = isNo ? 'block' : 'none';
  document.getElementById('avUntilWrap').style.display = isNo ? 'block' : 'none';
}
document.getElementById('avStatus').addEventListener('change', syncAvailabilityModalFields);
document.getElementById('btnOpenAvailModal').addEventListener('click', openAvailabilityModal);
document.getElementById('btnSaveAvailability').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  const status = document.getElementById('avStatus').value, reason = status === 'No disponible' ? document.getElementById('avReason').value : '';
  const dateVal = document.getElementById('avDate').value || TODAY, until = status === 'No disponible' ? document.getElementById('avUntil').value : '', note = document.getElementById('avNote').value.trim();
  p.availability = { status, reason, until, note };
  p.history.unshift({ date: dateVal, type: 'med', category: 'Disponibilidad', summary: status === 'Disponible' ? 'Marcado como Disponible' : `No disponible (${reason})${until ? ' hasta ' + until : ''}`, note });
  saveState(); closeModal('availabilityModal'); renderPlayerCard(); renderSquadTable();
  showToast(`Disponibilidad actualizada: ${status}${reason ? ' (' + reason + ')' : ''}`);
});

// ===== PLANTILLA =====
const POS_ORDER = { POR_C: 1, DF_C: 2, DF_I: 3, DF_D: 4, CR_I: 5, CR_D: 6, MCD_C: 7, MCD_I: 8, MCD_D: 9, MC_C: 10, MC_I: 11, MC_D: 12, MP_I: 13, MP_C: 14, MP_D: 15, DL_C: 16 };
let posFilter = 'ALL', squadQuery = '', squadSort = 'pos_asc', activePlayerId = null, activeCardTab = 'overview', overviewPerfMode = 'competition', perfCompFilter = 'ALL';

function renderSquadTable() {
  const tbody = document.getElementById('squadTableBody');
  const filtered = appState.squad.filter(p => {
    const posObj = getPosObj(p.posCode), matchPos = posFilter === 'ALL' || posObj.line === posFilter, q = squadQuery.toLowerCase();
    return matchPos && (!q || p.name.toLowerCase().includes(q) || String(p.number).includes(q));
  });
  const withStats = filtered.map(p => ({ player: p, agg: aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total }));
  withStats.sort((a, b) => {
    const pa = a.player, pb = b.player;
    if (squadSort === 'pos_asc') return (POS_ORDER[pa.posCode] || 99) - (POS_ORDER[pb.posCode] || 99) || (pa.number - pb.number);
    if (squadSort === 'pos_desc') return (POS_ORDER[pb.posCode] || 99) - (POS_ORDER[pa.posCode] || 99) || (pa.number - pb.number);
    if (squadSort === 'rating_asc' || squadSort === 'rating_desc') {
      const ra = parseFloat(a.agg.avgRating), rb = parseFloat(b.agg.avgRating);
      if (isNaN(ra) && isNaN(rb)) return pa.number - pb.number;
      if (isNaN(ra)) return 1; if (isNaN(rb)) return -1;
      return squadSort === 'rating_asc' ? (ra - rb) : (rb - ra);
    }
    return pa.number - pb.number;
  });
  document.getElementById('squadCountBadge').textContent = `(${withStats.length} jugadores)`;
  tbody.innerHTML = withStats.map(({ player: p, agg }) => {
    const posObj = getPosObj(p.posCode);
    return `<tr data-pid="${p.id}">
      <td><span class="pos-pill pos-${posObj.line}">${escapeHtml(posObj.short)}</span></td>
      <td><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" /><div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;"><span class="player-cell-num tabular">#${p.number}</span><span class="player-cell-name">${escapeHtml(p.name)}</span>${renderMedIconOnlyHtml(p)}</div></div></td>
      <td class="tabular">${p.age}</td>
      <td class="text-royal text-xs">${escapeHtml(p.roleCP)}</td>
      <td class="text-gold text-xs">${escapeHtml(p.roleSP)}</td>
      <td class="tabular">${agg.pj}</td>
      <td class="tabular">${agg.goals} / ${agg.assists}</td>
      <td class="tabular"><span class="text-gold">${agg.yellow}</span> / <span class="text-danger">${agg.red}</span></td>
      <td class="tabular">${agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '<span class="text-muted">-</span>'}</td>
      <td>${availBadgeHtml(p)}</td>
    </tr>`;
  }).join('');
  tbody.querySelectorAll('tr').forEach(tr => tr.addEventListener('click', () => openPlayerCard(Number(tr.dataset.pid))));
}

let activeEmergencySubTab = 'plaque';

function setEmergencySubTab(subTab) {
  if (subTab === 'edit' && !requireEditPermission()) return;
  activeEmergencySubTab = subTab === 'edit' ? 'edit' : 'plaque';
  renderPlayerCard();
}

function buildWhatsAppUrl(phoneRaw, messageText) {
  const digits = String(phoneRaw || '').replace(/\D/g, '');
  if (digits.length < 7) return '';
  const query = messageText ? `?text=${encodeURIComponent(messageText)}` : '';
  return `https://wa.me/${digits}${query}`;
}

function openPlayerCard(pid) {
  activePlayerId = pid; activeCardTab = 'overview'; activeEmergencySubTab = 'plaque'; perfCompFilter = 'ALL';
  document.querySelectorAll('[data-cardtab]').forEach(b => b.classList.toggle('active', b.dataset.cardtab === 'overview'));
  document.getElementById('squadListView').style.display = 'none';
  document.getElementById('playerCardView').style.display = 'flex';
  renderPlayerCard();
}
document.getElementById('btnBackToSquad').addEventListener('click', () => {
  if (isPlayerUser()) return;
  document.getElementById('playerCardView').style.display = 'none';
  document.getElementById('squadListView').style.display = 'flex';
  renderSquadTable();
});
document.querySelectorAll('[data-cardtab]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-cardtab]').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); activeCardTab = btn.dataset.cardtab;
  if (activeCardTab === 'medical') activeEmergencySubTab = 'plaque';
  renderPlayerCard();
}));

function attrClass(v) { return v === 0 ? 'val-zero' : v >= 15 ? 'val-high' : v >= 10 ? 'val-mid' : 'val-low'; }
function buildOctagonRadarSvg(p) {
  const avg = arr => arr.reduce((a, b) => a + b, 0) / arr.length, t = p.stats.tecnico, m = p.stats.mental, f = p.stats.fisico;
  const axes = [
    { label: 'Defensa', val: avg([t.Entradas, t.Marcaje, m.Colocación]) }, { label: 'Físico', val: avg([f.Fuerza, f.Resistencia, f.Equilibrio]) },
    { label: 'Velocidad', val: avg([f.Aceleración, f.Velocidad, f.Agilidad]) }, { label: 'Visión', val: avg([m.Visión, t.Pases, m.Decisiones]) },
    { label: 'Ataque', val: avg([t.Remate, t.Regate, m.Desmarques]) }, { label: 'Técnica', val: avg([t.Técnica, t.Control, t['Tiros lejanos']]) },
    { label: 'Aéreo', val: avg([t.Cabeceo, f['Alcance de salto']]) }, { label: 'Mental', val: avg([m.Anticipación, m.Determinación, m['Juego en equipo'], m.Serenidad]) }
  ];
  const cx = 122, cy = 98, rMax = 64;
  const pts = axes.map((s, i) => {
    const ang = (-90 + i * 45) * Math.PI / 180, r = (Math.min(20, Math.max(0, s.val || 0)) / 20) * rMax;
    return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang), lx: cx + (rMax + 22) * Math.cos(ang), ly: cy + (rMax + 17) * Math.sin(ang), label: s.label };
  });
  const rings = [0.25, 0.5, 0.75, 1].map(sc => `<polygon points="${axes.map((_, i) => { const ang = (-90 + i * 45) * Math.PI / 180; return `${(cx + rMax * sc * Math.cos(ang)).toFixed(1)},${(cy + rMax * sc * Math.sin(ang)).toFixed(1)}`; }).join(' ')}" fill="none" stroke="rgba(11,13,17,0.16)" stroke-width="1"/>`).join('');
  const spokes = axes.map((_, i) => { const ang = (-90 + i * 45) * Math.PI / 180; return `<line x1="${cx}" y1="${cy}" x2="${(cx + rMax * Math.cos(ang)).toFixed(1)}" y2="${(cy + rMax * Math.sin(ang)).toFixed(1)}" stroke="rgba(11,13,17,0.12)" stroke-width="1"/>`; }).join('');
  return `<svg width="244" height="196" viewBox="0 0 244 196">${rings}${spokes}<polygon points="${pts.map(pt => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}" fill="rgba(243, 210, 122, 0.36)" stroke="#0B0D11" stroke-width="2"/>${pts.map(pt => `<text x="${pt.lx.toFixed(1)}" y="${(pt.ly + 3).toFixed(1)}" text-anchor="middle" fill="#141b26" font-size="10" font-weight="600">${pt.label}</text>`).join('')}</svg>`;
}
function getTopStrengthsAndWeaknesses(p) {
  const all = []; ['tecnico', 'mental', 'fisico'].forEach(cat => Object.entries(p.stats[cat]).forEach(([k, v]) => all.push({ k, v })));
  const ev = all.filter(a => a.v > 0); if (!ev.length) return { pros: [], cons: [], unevaluated: true };
  ev.sort((a, b) => b.v - a.v); return { pros: ev.slice(0, 4), cons: ev.slice(-3).reverse(), unevaluated: false };
}
function findRoleDesc(roleName, mode) { for (const pos of POSITIONS_CATALOG) { const f = getRolesForPos(pos.code, mode).find(r => r.name === roleName); if (f) return f.desc; } return ''; }

function setOverviewPerfMode(mode) { overviewPerfMode = mode; renderPlayerCard(); }
function setPerfCompFilter(val) { perfCompFilter = val; renderPlayerCard(); }

function jumpToPlayerInTraining(playerId, subTab = 'tests') {
  selectedTrainPlayerId = playerId;
  if (subTab === 'tests') trainTestsScope = 'player';
  navigateTo('Entrenamiento');
  switchEntrenamientoTab(subTab);
}

function jumpToPlayerInMedical(playerId, medTab = 'kinesio', subTab = '') {
  selectedMedPlayerId = playerId;
  if (medTab === 'kinesio' && subTab) activeKinesioSubTab = subTab;
  if (medTab === 'nutrition' && subTab) activeNutriSubTab = subTab;
  if (medTab === 'psychology' && subTab) activePsySubTab = subTab;
  navigateTo('Área Médica');
  switchAreaMedicaTab(medTab);
}

function switchPlayerCardTab(tab) {
  activeCardTab = tab;
  document.querySelectorAll('[data-cardtab]').forEach(b => b.classList.toggle('active', b.dataset.cardtab === tab));
  renderPlayerCard();
}

function renderDtGradePillHtml(grade, tone = 'empty') {
  return `<span class="dt-grade-pill tone-${tone}"><span class="dt-grade-dot"></span>${escapeHtml(grade)}</span>`;
}

function gradeHooperForDt(hp) {
  if (!hp) return { title: 'Descanso y Fatiga (Hooper)', subtitle: 'Sueño, energía, ánimo y dolor muscular', grade: 'Sin datos', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no responde este cuestionario.', detail: 'Escala ideal: menor a 13 puntos', date: '' };
  const t = Number(hp.total) || 0;
  const pct = Math.max(8, Math.min(100, Math.round(((28 - t) / 24) * 100)));
  if (t <= 10) return { title: 'Descanso y Fatiga (Hooper)', subtitle: 'Sueño, energía, ánimo y dolor muscular', grade: 'Excelente', tone: 'great', pct, headline: `${t} / 28`, meaning: 'Descansó muy bien y llega fresco. Apto para entrenar a máxima exigencia.', detail: `Sueño ${hp.sleep}/7 · Fatiga ${hp.fatigue}/7 · Ánimo ${hp.stress}/7 · Dolor ${hp.doms}/7`, date: hp.date };
  if (t <= 12) return { title: 'Descanso y Fatiga (Hooper)', subtitle: 'Sueño, energía, ánimo y dolor muscular', grade: 'Óptimo', tone: 'good', pct, headline: `${t} / 28`, meaning: 'Buen estado general. Puede realizar la sesión normal sin restricciones.', detail: `Sueño ${hp.sleep}/7 · Fatiga ${hp.fatigue}/7 · Ánimo ${hp.stress}/7 · Dolor ${hp.doms}/7`, date: hp.date };
  if (t <= 17) return { title: 'Descanso y Fatiga (Hooper)', subtitle: 'Sueño, energía, ánimo y dolor muscular', grade: 'Atención', tone: 'warn', pct, headline: `${t} / 28`, meaning: 'Muestra algo de cansancio o molestia. Conviene vigilar la intensidad hoy.', detail: `Sueño ${hp.sleep}/7 · Fatiga ${hp.fatigue}/7 · Ánimo ${hp.stress}/7 · Dolor ${hp.doms}/7`, date: hp.date };
  return { title: 'Descanso y Fatiga (Hooper)', subtitle: 'Sueño, energía, ánimo y dolor muscular', grade: 'Alerta Fatiga', tone: 'alert', pct, headline: `${t} / 28`, meaning: 'Fatiga alta o mal descanso. Recomendado bajar carga y consultar al área médica.', detail: `Sueño ${hp.sleep}/7 · Fatiga ${hp.fatigue}/7 · Ánimo ${hp.stress}/7 · Dolor ${hp.doms}/7`, date: hp.date };
}

function gradeTqrForDt(tq) {
  if (!tq) return { title: 'Recuperación Diaria (TQR)', subtitle: 'Energía recuperada antes de entrenar', grade: 'Sin datos', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no registra su nivel de recuperación.', detail: 'Referencia óptima: 13 o más (escala 6 a 20)', date: '' };
  const s = Number(tq.score) || 6;
  const pct = Math.max(8, Math.min(100, Math.round(((s - 6) / 14) * 100)));
  if (s >= 16) return { title: 'Recuperación Diaria (TQR)', subtitle: 'Energía recuperada antes de entrenar', grade: 'Excelente', tone: 'great', pct, headline: `${s} / 20`, meaning: 'Recuperación completa. Tiene la batería llena para competir o entrenar fuerte.', detail: 'Sobre 16/20 indica recuperación sobresaliente', date: tq.date };
  if (s >= 13) return { title: 'Recuperación Diaria (TQR)', subtitle: 'Energía recuperada antes de entrenar', grade: 'Bueno', tone: 'good', pct, headline: `${s} / 20`, meaning: 'Recuperación adecuada para trabajar con normalidad.', detail: 'Dentro del rango saludable (13 a 15)', date: tq.date };
  if (s >= 10) return { title: 'Recuperación Diaria (TQR)', subtitle: 'Energía recuperada antes de entrenar', grade: 'Atención', tone: 'warn', pct, headline: `${s} / 20`, meaning: 'Recuperación justa. Considerar dosificar esfuerzos explosivos.', detail: 'Bajo el mínimo ideal de 13/20', date: tq.date };
  return { title: 'Recuperación Diaria (TQR)', subtitle: 'Energía recuperada antes de entrenar', grade: 'Alerta', tone: 'alert', pct, headline: `${s} / 20`, meaning: 'Muy poca recuperación acumulada. Priorizar trabajo regenerativo y descanso.', detail: 'Nivel crítico (<10/20)', date: tq.date };
}

function gradeSrpeForDt(rp, weekUa) {
  if (!rp) return { title: 'Esfuerzo del Entreno (s-RPE)', subtitle: 'Qué tan exigente sintió la última sesión', grade: 'Sin datos', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no registra el esfuerzo de su último entrenamiento.', detail: 'Combina minutos entrenados × esfuerzo (0 a 10)', date: '' };
  const ua = Number(rp.ua) || 0;
  const pct = Math.max(12, Math.min(100, Math.round((ua / 800) * 100)));
  if (ua < 350) return { title: 'Esfuerzo del Entreno (s-RPE)', subtitle: 'Qué tan exigente sintió la última sesión', grade: 'Carga Liviana', tone: 'great', pct, headline: `${ua} UA`, meaning: `Sintió la sesión suave (${rp.rpe}/10 durante ${rp.minutes} min). Ideal para recuperar o soltar piernas.`, detail: `Acumulado registrado: ${weekUa} UA`, date: rp.date };
  if (ua < 550) return { title: 'Esfuerzo del Entreno (s-RPE)', subtitle: 'Qué tan exigente sintió la última sesión', grade: 'Carga Moderada', tone: 'good', pct, headline: `${ua} UA`, meaning: `Esfuerzo equilibrado (${rp.rpe}/10 durante ${rp.minutes} min). Carga saludable de entrenamiento.`, detail: `Acumulado registrado: ${weekUa} UA`, date: rp.date };
  if (ua < 720) return { title: 'Esfuerzo del Entreno (s-RPE)', subtitle: 'Qué tan exigente sintió la última sesión', grade: 'Carga Alta', tone: 'warn', pct, headline: `${ua} UA`, meaning: `Sesión exigente (${rp.rpe}/10 durante ${rp.minutes} min). Vigilar cómo amanece mañana.`, detail: `Acumulado registrado: ${weekUa} UA`, date: rp.date };
  return { title: 'Esfuerzo del Entreno (s-RPE)', subtitle: 'Qué tan exigente sintió la última sesión', grade: 'Muy Exigente', tone: 'alert', pct, headline: `${ua} UA`, meaning: `Desgaste muy alto (${rp.rpe}/10 durante ${rp.minutes} min). Evitar sobrecarga en las próximas 24–48 h.`, detail: `Acumulado registrado: ${weekUa} UA`, date: rp.date };
}

function gradeRestqForDt(rq) {
  if (!rq) return { title: 'Balance Semanal (RESTQ-36)', subtitle: 'Estrés acumulado vs descanso real', grade: 'Sin datos', tone: 'empty', pct: 0, headline: '—', meaning: 'Sin control semanal o quincenal registrado todavía.', detail: 'Se busca un balance positivo (+1.0 o más)', date: '' };
  const bal = Number(rq.balance) || 0;
  const pct = Math.max(10, Math.min(100, Math.round(((bal + 3) / 6) * 100)));
  const balTxt = `${bal > 0 ? '+' : ''}${bal}`;
  if (bal >= 1.5) return { title: 'Balance Semanal (RESTQ-36)', subtitle: 'Estrés acumulado vs descanso real', grade: 'Muy Equilibrado', tone: 'great', pct, headline: `Balance ${balTxt}`, meaning: 'Su descanso y bienestar superan claramente al estrés de entrenos y partidos.', detail: `Descanso ${rq.recoveryAvg}/6 vs Estrés ${rq.stressAvg}/6`, date: rq.date };
  if (bal >= 0.5) return { title: 'Balance Semanal (RESTQ-36)', subtitle: 'Estrés acumulado vs descanso real', grade: 'Equilibrado', tone: 'good', pct, headline: `Balance ${balTxt}`, meaning: 'Buen equilibrio general entre exigencia deportiva y recuperación.', detail: `Descanso ${rq.recoveryAvg}/6 vs Estrés ${rq.stressAvg}/6`, date: rq.date };
  if (bal >= 0) return { title: 'Balance Semanal (RESTQ-36)', subtitle: 'Estrés acumulado vs descanso real', grade: 'Ajustado', tone: 'warn', pct, headline: `Balance ${balTxt}`, meaning: 'El desgaste está empatando al descanso. Conviene reforzar sueño y pausas.', detail: `Descanso ${rq.recoveryAvg}/6 vs Estrés ${rq.stressAvg}/6`, date: rq.date };
  return { title: 'Balance Semanal (RESTQ-36)', subtitle: 'Estrés acumulado vs descanso real', grade: 'Desbalance', tone: 'alert', pct, headline: `Balance ${balTxt}`, meaning: 'El estrés está superando su capacidad de recuperación. Revisar con Psicología/Kinesio.', detail: `Descanso ${rq.recoveryAvg}/6 vs Estrés ${rq.stressAvg}/6`, date: rq.date };
}

function gradePhysicalEntryForDt(t, fallbackTitle, fallbackSub) {
  if (!t) {
    return { title: fallbackTitle, subtitle: fallbackSub, grade: 'Sin evaluar', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no se registra esta evaluación.', detail: '', date: '' };
  }
  const cat = t.category || 'standard';

  if (cat === 'force_platform' && t.forcePlatform) {
    const m = t.forcePlatform;
    const maxAsym = Math.max(Number(m.excAsymPct) || 0, Number(m.concAsymPct) || 0);
    const tone = m.status === 'Alerta' ? 'alert' : m.status === 'Precaución' ? 'warn' : (m.cmjHeightCm >= 40 && maxAsym < 8 ? 'great' : 'good');
    const grade = m.status === 'Alerta' ? 'Alerta Asimetría' : m.status === 'Precaución' ? 'Atención' : (tone === 'great' ? 'Excelente' : 'Óptimo');
    const pct = tone === 'great' ? 92 : tone === 'good' ? 78 : tone === 'warn' ? 56 : 32;
    const headline = m.cmjHeightCm ? `Salto ${m.cmjHeightCm} cm` : (m.djHeightCm ? `Drop Jump ${m.djHeightCm} cm` : 'Evaluado');
    const meaning = m.status === 'Alerta'
      ? `Diferencia alta entre ambas piernas (${maxAsym}%). Conviene reforzar la pierna más débil antes de exigir al máximo.`
      : m.status === 'Precaución'
        ? `Diferencia moderada entre piernas (${maxAsym}%). Puede entrenar, cuidando equilibrio de fuerza.`
        : `Buena potencia de salto y piernas parejas${maxAsym > 0 ? ` (diferencia ${maxAsym}%)` : ''}. Apto para trabajo explosivo.`;
    const parts = [];
    if (m.rsiMod) parts.push(`Reactividad RSI-mod: ${m.rsiMod}`);
    if (m.djContactS) parts.push(`Contacto DJ: ${m.djContactS}s`);
    if (maxAsym > 0) parts.push(`Diferencia piernas: ${maxAsym}%`);
    return { title: 'Salto y Potencia (CMJ / DJ)', subtitle: 'Fuerza explosiva y equilibrio entre piernas', grade, tone, pct, headline, meaning, detail: parts.join(' · ') || 'Plataformas de fuerza', date: t.date };
  }

  if (cat === 'fv_sprint' && t.fvSprint) {
    const m = t.fvSprint;
    const isBalanced = m.deficit === 'Equilibrado';
    const tone = isBalanced ? (m.v0 >= 9.0 ? 'great' : 'good') : 'warn';
    const grade = isBalanced ? (tone === 'great' ? 'Excelente' : 'Equilibrado') : m.deficit;
    const pct = tone === 'great' ? 92 : tone === 'good' ? 80 : 62;
    const headline = `${m.t30}s en 30m`;
    const meaning = m.deficit === 'Déficit de Fuerza'
      ? 'Tiene buena velocidad lanzada, pero le falta arranque en los primeros 10 metros. Trabajar salidas explosivas.'
      : m.deficit === 'Déficit de Velocidad'
        ? 'Arranca muy fuerte en corto, pero pierde punta a campo abierto. Trabajar sprints lanzados (20–40 m).'
        : 'Muy buen equilibrio entre aceleración inicial y velocidad máxima.';
    return { title: 'Aceleración y Velocidad (Sprints)', subtitle: 'Arranque (10m) vs velocidad máxima (30m)', grade, tone, pct, headline, meaning, detail: `10m: ${m.t10}s · 20m: ${m.t20}s · Vel. máx: ${m.v0} m/s`, date: t.date };
  }

  if (cat === 'nordbord' && t.nordBord) {
    const m = t.nordBord;
    const tone = m.status === 'Alerta' ? 'alert' : m.status === 'Precaución' ? 'warn' : (m.minN >= 400 && m.asymPct < 8 ? 'great' : 'good');
    const grade = m.status === 'Alerta' ? 'Riesgo Alto' : m.status === 'Precaución' ? 'Atención' : (tone === 'great' ? 'Muy Fuerte' : 'Protector');
    const pct = tone === 'great' ? 94 : tone === 'good' ? 80 : tone === 'warn' ? 58 : 30;
    const headline = `${m.avgN} N prom.`;
    const meaning = m.status === 'Alerta'
      ? `Isquiotibiales vulnerables (mín. ${m.minN} N, diferencia ${m.asymPct}%). Alto riesgo de desgarro en sprints: reforzar prevención.`
      : m.status === 'Precaución'
        ? `Nivel intermedio (diferencia ${m.asymPct}%). Conviene seguir fortaleciendo la pierna más débil.`
        : `Isquiotibiales fuertes y parejos (diferencia ${m.asymPct}%). Buena protección ante lesiones musculares.`;
    return { title: 'Fuerza de Isquiotibiales (NordBord)', subtitle: 'Prevención de desgarros en carrera rápida', grade, tone, pct, headline, meaning, detail: `Izq ${m.leftN} N · Der ${m.rightN} N · Asimetría ${m.asymPct}%`, date: t.date };
  }

  if (cat === 'forceframe' && t.forceFrame) {
    const m = t.forceFrame;
    const tone = m.status === 'Alerta' ? 'alert' : m.status === 'Precaución' ? 'warn' : 'good';
    const grade = m.status === 'Alerta' ? 'Riesgo Pubalgia' : m.status === 'Precaución' ? 'Atención' : 'Óptimo';
    const pct = tone === 'good' ? 84 : tone === 'warn' ? 58 : 32;
    const refAngle = m.deg45 || m.deg60;
    const headline = refAngle?.ratioAvg ? `Balance ${refAngle.ratioAvg}` : 'Evaluado';
    const meaning = m.status === 'Alerta'
      ? 'Desbalance importante en aductores/cadera. Vigilar molestias inguinales y reforzar prevención de pubalgia.'
      : m.status === 'Precaución'
        ? 'Cadera en zona de prevención: sumar ejercicios de aductores para evitar sobrecarga.'
        : 'Aductores y abductores firmes y equilibrados. Buena protección para cambios de dirección y golpeo.';
    const det = [];
    if (m.deg45) det.push(`45°: Ad ${m.deg45.adAvg}N (ratio ${m.deg45.ratioAvg})`);
    if (m.deg60) det.push(`60°: Ad ${m.deg60.adAvg}N (ratio ${m.deg60.ratioAvg})`);
    return { title: 'Cadera y Aductores (ForceFrame)', subtitle: 'Prevención de pubalgia y lesiones inguinales', grade, tone, pct, headline, meaning, detail: det.join(' · '), date: t.date };
  }

  if (cat === 'wblt_ankle' && t.wbltAnkle) {
    const m = t.wbltAnkle;
    const tone = m.status === 'Alerta' ? 'alert' : m.status === 'Precaución' ? 'warn' : 'good';
    const grade = m.status === 'Alerta' ? 'Bandera Roja' : m.status === 'Precaución' ? 'Atención' : 'Óptimo';
    const pct = tone === 'good' ? 86 : tone === 'warn' ? 58 : 30;
    const headline = `Mín. ${m.minCm} cm (${m.minDeg}°)`;
    const meaning = m.status === 'Alerta'
      ? `Tobillo rígido o con diferencia marcada entre pies (${m.diffCm} cm). Aumenta riesgo de rodilla y tendón de Aquiles.`
      : m.status === 'Precaución'
        ? 'Movilidad justa en el límite: mantener rutina diaria de movilidad de tobillo.'
        : 'Excelente flexibilidad de tobillo en ambos pies, sin diferencias de riesgo.';
    return { title: 'Movilidad de Tobillo (WBLT)', subtitle: 'Protección de rodilla, sóleo y Aquiles', grade, tone, pct, headline, meaning, detail: `Izq ${m.cmL}cm · Der ${m.cmR}cm · Diferencia ${m.diffCm}cm`, date: t.date };
  }

  if (cat === 'hip_mobility' && t.hipMobility) {
    const m = t.hipMobility;
    const tone = m.status === 'Alerta' ? 'alert' : m.status === 'Precaución' ? 'warn' : 'good';
    const grade = m.status === 'Alerta' ? 'Bandera Roja' : m.status === 'Precaución' ? 'Atención' : 'Óptimo';
    const pct = tone === 'good' ? 86 : tone === 'warn' ? 58 : 32;
    const headline = m.rot ? `RI ${Math.min(m.rot.riL || 99, m.rot.riR || 99)}°` : 'Evaluada';
    const meaning = m.status === 'Alerta'
      ? 'Pérdida de movilidad o acortamiento en cadera. Asociado a sobrecarga de aductores y pubalgia.'
      : m.status === 'Precaución'
        ? 'Ligera rigidez en cadera: mantener trabajo preventivo antes de entrenar.'
        : 'Cadera suelta y simétrica para girar, frenar y golpear el balón sin compensaciones.';
    return { title: 'Movilidad de Cadera', subtitle: 'Rotaciones, flexores y prevención de pubalgia', grade, tone, pct, headline, meaning, detail: t.summaryLine || '', date: t.date };
  }

  if (cat === 'hamstring_ext' && t.hamstringExt) {
    const m = t.hamstringExt;
    const tone = m.status === 'Alerta' ? 'alert' : m.status === 'Precaución' ? 'warn' : 'good';
    const grade = m.status === 'Alerta' ? 'Acortado' : m.status === 'Precaución' ? 'Atención' : 'Óptimo';
    const pct = tone === 'good' ? 86 : tone === 'warn' ? 58 : 32;
    const headline = m.slr ? `Pierna recta ${Math.min(m.slr.leftDeg || 99, m.slr.rightDeg || 99)}°` : (m.ake ? `Faltante ${Math.max(m.ake.deficitL || 0, m.ake.deficitR || 0)}°` : 'Evaluado');
    const meaning = m.status === 'Alerta'
      ? 'Isquiotibiales acortados o con diferencia entre piernas. Sumar trabajo de movilidad y control kinésico.'
      : m.status === 'Precaución'
        ? 'Flexibilidad en el límite: mantener elongación controlada post-sesión.'
        : 'Flexibilidad funcional óptima y pareja en ambas piernas.';
    return { title: 'Flexibilidad Isquiotibiales', subtitle: 'Extensión activa (90-90) y pierna recta', grade, tone, pct, headline, meaning, detail: t.summaryLine || '', date: t.date };
  }

  if (cat === 'thoracic_mob' && t.thoracicMob) {
    const m = t.thoracicMob;
    const tone = m.status === 'Alerta' ? 'alert' : m.status === 'Precaución' ? 'warn' : 'good';
    const grade = m.status === 'Alerta' ? 'Rigidez' : m.status === 'Precaución' ? 'Atención' : 'Óptimo';
    const pct = tone === 'good' ? 88 : tone === 'warn' ? 60 : 34;
    const headline = `Prom. ${m.avgDeg}°`;
    const meaning = m.status === 'Alerta'
      ? `Espalda alta rígida o despareja (diferencia ${m.diffDeg}°). Puede sobrecargar la zona lumbar al correr o rematar.`
      : m.status === 'Precaución'
        ? 'Rotación torácica mejorable: sumar ejercicios de movilidad dorsal en calentamiento.'
        : 'Buena rotación de tronco para correr, frenar y patear con potencia sin cargar lumbares.';
    return { title: 'Movilidad Espalda Alta (Torácica)', subtitle: 'Rotación para carrera y golpeo sin dolor lumbar', grade, tone, pct, headline, meaning, detail: `Izq ${m.leftDeg}° · Der ${m.rightDeg}° · Diferencia ${m.diffDeg}°`, date: t.date };
  }

  // Respaldo para entradas de pruebas físicas de campo
  if (t.sprint30 > 0) return gradeSprint30ForDt(t.sprint30, t.date);
  if (t.yoyo > 0) return gradeYoYoForDt(t.yoyo, t.date);
  if (t.cmj > 0) return gradeCmjSimpleForDt(t.cmj, t.date);
  if (t.agility > 0) return gradeAgilityForDt(t.agility, t.date);
  if (t.fat > 0) return gradeFatForDt(t.fat, t.date);
  if (Array.isArray(t.extras) && t.extras.length) return gradeExtraPhysicalForDt(t.extras[0], t.date);
  return {
    title: fallbackTitle || 'Prueba Física',
    subtitle: fallbackSub || 'Control físico',
    grade: 'Evaluado', tone: 'good', pct: 75, headline: 'Evaluado',
    meaning: 'Prueba física registrada.',
    detail: formatPhysicalTestSummary(t),
    date: t.date
  };
}

function gradeSprint30ForDt(val, date = '') {
  const v = Number(val) || 0;
  if (v <= 0) {
    return { title: 'Velocidad 30m', subtitle: 'Sprint lineal en 30 metros', grade: 'Sin evaluar', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no se registra esta prueba física.', detail: 'Ref: ≤ 4.05s Excelente · ≤ 4.30s Bueno', date: '' };
  }
  if (v <= 4.05) return { title: 'Velocidad 30m', subtitle: 'Sprint lineal en 30 metros', grade: 'Excelente', tone: 'great', pct: 94, headline: `${v}s`, meaning: 'Muy rápido en 30 metros. Gran velocidad lineal para romper líneas.', detail: 'Referencia élite: ≤ 4.05s', date };
  if (v <= 4.30) return { title: 'Velocidad 30m', subtitle: 'Sprint lineal en 30 metros', grade: 'Bueno', tone: 'good', pct: 78, headline: `${v}s`, meaning: 'Buena velocidad en 30 metros dentro del rango competitivo.', detail: 'Referencia buena: 4.06s – 4.30s', date };
  if (v <= 4.55) return { title: 'Velocidad 30m', subtitle: 'Sprint lineal en 30 metros', grade: 'Atención', tone: 'warn', pct: 56, headline: `${v}s`, meaning: 'Velocidad mejorable. Conviene reforzar salidas y mecánica de sprint.', detail: 'Referencia atención: 4.31s – 4.55s', date };
  return { title: 'Velocidad 30m', subtitle: 'Sprint lineal en 30 metros', grade: 'A mejorar', tone: 'alert', pct: 34, headline: `${v}s`, meaning: 'Tiempo alto en 30 metros. Priorizar fuerza explosiva y técnica de carrera.', detail: 'Referencia alerta: > 4.55s', date };
}

function gradeYoYoForDt(val, date = '') {
  const v = Number(val) || 0;
  if (v <= 0) {
    return { title: 'Resistencia (Test Yo-Yo)', subtitle: 'Capacidad aeróbica intermitente de partido', grade: 'Sin evaluar', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no se registra esta prueba física.', detail: 'Ref: ≥ Nv 19 Excelente · ≥ Nv 16 Bueno', date: '' };
  }
  if (v >= 19) return { title: 'Resistencia (Test Yo-Yo)', subtitle: 'Capacidad aeróbica intermitente de partido', grade: 'Excelente', tone: 'great', pct: 94, headline: `Nv ${v}`, meaning: 'Gran resistencia para sostener esfuerzos de alta intensidad todo el partido.', detail: 'Referencia élite: ≥ Nivel 19.0', date };
  if (v >= 16) return { title: 'Resistencia (Test Yo-Yo)', subtitle: 'Capacidad aeróbica intermitente de partido', grade: 'Bueno', tone: 'good', pct: 78, headline: `Nv ${v}`, meaning: 'Buena base aeróbica intermitente para competir a buen ritmo.', detail: 'Referencia buena: Nivel 16.0 – 18.9', date };
  if (v >= 13) return { title: 'Resistencia (Test Yo-Yo)', subtitle: 'Capacidad aeróbica intermitente de partido', grade: 'Atención', tone: 'warn', pct: 56, headline: `Nv ${v}`, meaning: 'Resistencia por mejorar. Sumar bloques intermitentes progresivos.', detail: 'Referencia atención: Nivel 13.0 – 15.9', date };
  return { title: 'Resistencia (Test Yo-Yo)', subtitle: 'Capacidad aeróbica intermitente de partido', grade: 'A mejorar', tone: 'alert', pct: 34, headline: `Nv ${v}`, meaning: 'Resistencia baja para esfuerzos repetidos. Planificar base aeróbica.', detail: 'Referencia alerta: < Nivel 13.0', date };
}

function gradeCmjSimpleForDt(val, date = '') {
  const v = Number(val) || 0;
  if (v <= 0) {
    return { title: 'Salto Vertical (CMJ)', subtitle: 'Potencia explosiva de tren inferior', grade: 'Sin evaluar', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no se registra esta prueba física.', detail: 'Ref: ≥ 40 cm Excelente · ≥ 34 cm Bueno', date: '' };
  }
  if (v >= 40) return { title: 'Salto Vertical (CMJ)', subtitle: 'Potencia explosiva de tren inferior', grade: 'Excelente', tone: 'great', pct: 94, headline: `${v} cm`, meaning: 'Gran potencia de salto vertical y fuerza explosiva en piernas.', detail: 'Referencia élite: ≥ 40 cm', date };
  if (v >= 34) return { title: 'Salto Vertical (CMJ)', subtitle: 'Potencia explosiva de tren inferior', grade: 'Bueno', tone: 'good', pct: 78, headline: `${v} cm`, meaning: 'Salto adecuado y buena potencia de piernas para el juego aéreo.', detail: 'Referencia buena: 34 – 39.9 cm', date };
  if (v >= 28) return { title: 'Salto Vertical (CMJ)', subtitle: 'Potencia explosiva de tren inferior', grade: 'Atención', tone: 'warn', pct: 56, headline: `${v} cm`, meaning: 'Salto mejorable. Sumar fuerza de tren inferior y pliometría.', detail: 'Referencia atención: 28 – 33.9 cm', date };
  return { title: 'Salto Vertical (CMJ)', subtitle: 'Potencia explosiva de tren inferior', grade: 'A mejorar', tone: 'alert', pct: 34, headline: `${v} cm`, meaning: 'Potencia de salto baja. Reforzar fuerza base de piernas.', detail: 'Referencia alerta: < 28 cm', date };
}

function gradeAgilityForDt(val, date = '') {
  const v = Number(val) || 0;
  if (v <= 0) {
    return { title: 'Agilidad (T-Test)', subtitle: 'Frenado y cambios rápidos de dirección', grade: 'Sin evaluar', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no se registra esta prueba física.', detail: 'Ref: ≤ 9.6s Excelente · ≤ 10.4s Bueno', date: '' };
  }
  if (v <= 9.6) return { title: 'Agilidad (T-Test)', subtitle: 'Frenado y cambios rápidos de dirección', grade: 'Excelente', tone: 'great', pct: 94, headline: `${v}s`, meaning: 'Muy ágil en frenadas, giros y cambios rápidos de dirección.', detail: 'Referencia élite: ≤ 9.60s', date };
  if (v <= 10.4) return { title: 'Agilidad (T-Test)', subtitle: 'Frenado y cambios rápidos de dirección', grade: 'Bueno', tone: 'good', pct: 78, headline: `${v}s`, meaning: 'Buena agilidad y control corporal en cambios de ritmo.', detail: 'Referencia buena: 9.61s – 10.40s', date };
  if (v <= 11.2) return { title: 'Agilidad (T-Test)', subtitle: 'Frenado y cambios rápidos de dirección', grade: 'Atención', tone: 'warn', pct: 56, headline: `${v}s`, meaning: 'Agilidad mejorable. Trabajar técnica de frenado y apoyos laterales.', detail: 'Referencia atención: 10.41s – 11.20s', date };
  return { title: 'Agilidad (T-Test)', subtitle: 'Frenado y cambios rápidos de dirección', grade: 'A mejorar', tone: 'alert', pct: 34, headline: `${v}s`, meaning: 'Cambios de dirección lentos. Priorizar coordinación y fuerza excéntrica.', detail: 'Referencia alerta: > 11.20s', date };
}

function gradeFatForDt(val, date = '') {
  const v = Number(val) || 0;
  if (v <= 0) {
    return { title: '% Grasa Corporal', subtitle: 'Composición corporal física', grade: 'Sin evaluar', tone: 'empty', pct: 0, headline: '—', meaning: 'Aún no se registra esta medición.', detail: 'Ref fútbol: 8.0% – 12.0% Óptimo', date: '' };
  }
  if (v >= 8.0 && v <= 12.0) return { title: '% Grasa Corporal', subtitle: 'Composición corporal física', grade: 'Óptimo', tone: 'great', pct: 92, headline: `${v}%`, meaning: 'Composición corporal dentro del rango óptimo de rendimiento.', detail: 'Rango óptimo: 8.0% – 12.0%', date };
  if ((v >= 6.5 && v < 8.0) || (v > 12.0 && v <= 14.5)) {
    return {
      title: '% Grasa Corporal', subtitle: 'Composición corporal física', grade: 'Atención', tone: 'warn', pct: 60, headline: `${v}%`,
      meaning: v < 8.0 ? 'Porcentaje graso muy bajo: controlar energía con Nutrición.' : 'Ligeramente sobre el rango óptimo: ajustar con Nutrición.',
      detail: 'Rango óptimo: 8.0% – 12.0%', date
    };
  }
  return {
    title: '% Grasa Corporal', subtitle: 'Composición corporal física', grade: 'A mejorar', tone: 'alert', pct: 36, headline: `${v}%`,
    meaning: v < 6.5 ? 'Valor demasiado bajo: evaluar con Nutrición Deportiva.' : 'Porcentaje graso elevado para alta exigencia: coordinar con Nutrición.',
    detail: 'Rango óptimo: 8.0% – 12.0%', date
  };
}

function gradeExtraPhysicalForDt(ext, date = '') {
  const valTxt = `${ext?.value || '-'}${ext?.unit ? ' ' + ext.unit : ''}`;
  return {
    title: ext?.name || 'Prueba Física Personalizada',
    subtitle: 'Prueba física adicional',
    grade: 'Evaluado', tone: 'good', pct: 80, headline: valTxt,
    meaning: 'Prueba física registrada por el Cuerpo Técnico.',
    detail: 'Evaluación física personalizada',
    date: date || ''
  };
}

function buildAllPhysicalScoreCardsForDt(physTests) {
  const list = Array.isArray(physTests) ? physTests : [];
  const latestByCat = (cat) => list.find(t => (t.category || 'standard') === cat);
  const latestField = (field) => list.find(t => (t.category || 'standard') === 'standard' && Number(t[field]) > 0);

  const s30 = latestField('sprint30');
  const yy = latestField('yoyo');
  const cmj = latestField('cmj');
  const ag = latestField('agility');
  const fat = latestField('fat');

  const cards = [
    gradePhysicalEntryForDt(latestByCat('force_platform'), 'Salto y Potencia (CMJ / DJ)', 'Fuerza explosiva y equilibrio entre piernas'),
    gradePhysicalEntryForDt(latestByCat('fv_sprint'), 'Aceleración y Velocidad (Sprints)', 'Arranque (10m) vs velocidad máxima (30m)'),
    gradePhysicalEntryForDt(latestByCat('nordbord'), 'Fuerza de Isquiotibiales (NordBord)', 'Prevención de desgarros en carrera rápida'),
    gradePhysicalEntryForDt(latestByCat('forceframe'), 'Cadera y Aductores (ForceFrame)', 'Prevención de pubalgia y lesiones inguinales'),
    gradeSprint30ForDt(s30?.sprint30, s30?.date),
    gradeYoYoForDt(yy?.yoyo, yy?.date),
    gradeCmjSimpleForDt(cmj?.cmj, cmj?.date),
    gradeAgilityForDt(ag?.agility, ag?.date),
    gradeFatForDt(fat?.fat, fat?.date)
  ];

  const seenExtras = new Set();
  list.forEach(t => {
    if ((t.category || 'standard') !== 'standard' || !Array.isArray(t.extras)) return;
    t.extras.forEach(ext => {
      const k = String(ext?.name || '').trim().toLowerCase();
      if (!k || seenExtras.has(k)) return;
      seenExtras.add(k);
      cards.push(gradeExtraPhysicalForDt(ext, t.date));
    });
  });

  return cards;
}

function expandPhysicalResultsForDt(physTests) {
  const out = [];
  (Array.isArray(physTests) ? physTests : []).forEach(t => {
    const cat = t.category || 'standard';
    if (cat !== 'standard') {
      out.push({ date: t.date, evaluator: t.evaluator, notes: t.notes, gradeObj: gradePhysicalEntryForDt(t, t.protocolLabel || 'Prueba Física', '') });
      return;
    }
    if (Number(t.sprint30) > 0) out.push({ date: t.date, evaluator: t.evaluator, notes: t.notes, gradeObj: gradeSprint30ForDt(t.sprint30, t.date) });
    if (Number(t.yoyo) > 0) out.push({ date: t.date, evaluator: t.evaluator, notes: t.notes, gradeObj: gradeYoYoForDt(t.yoyo, t.date) });
    if (Number(t.cmj) > 0) out.push({ date: t.date, evaluator: t.evaluator, notes: t.notes, gradeObj: gradeCmjSimpleForDt(t.cmj, t.date) });
    if (Number(t.agility) > 0) out.push({ date: t.date, evaluator: t.evaluator, notes: t.notes, gradeObj: gradeAgilityForDt(t.agility, t.date) });
    if (Number(t.fat) > 0) out.push({ date: t.date, evaluator: t.evaluator, notes: t.notes, gradeObj: gradeFatForDt(t.fat, t.date) });
    (t.extras || []).forEach(ext => {
      if (ext?.name && ext?.value) out.push({ date: t.date, evaluator: t.evaluator, notes: t.notes, gradeObj: gradeExtraPhysicalForDt(ext, t.date) });
    });
  });
  return out;
}

function renderDtScoreCardHtml(item) {
  const isEmpty = item.tone === 'empty';
  return `<div class="dt-score-card ${isEmpty ? 'is-empty' : ''}">
    <div class="dt-score-head">
      <div>
        <div class="dt-score-title">${escapeHtml(item.title)}</div>
        <div class="dt-score-subtitle">${escapeHtml(item.subtitle || '')}</div>
      </div>
      ${renderDtGradePillHtml(item.grade, item.tone)}
    </div>
    ${!isEmpty ? `
      <div class="dt-score-main">
        <div class="dt-score-headline">${escapeHtml(item.headline)}</div>
        ${item.date ? `<div class="dt-score-date">${escapeHtml(formatShortDateEs(item.date))}</div>` : ''}
      </div>
      <div class="dt-score-meter"><div class="dt-score-meter-fill tone-${item.tone}" style="width:${item.pct}%;"></div></div>
    ` : ''}
    <div class="dt-score-meaning">${escapeHtml(item.meaning)}</div>
    ${item.detail ? `<div class="dt-score-foot"><span>${escapeHtml(item.detail)}</span></div>` : ''}
  </div>`;
}

function buildPlayerTrafficSummary(p) {
  const ma = p.medicalAssessments || { hooper: [], tqr: [], srpe: [], restq36: [] };
  const hpG = gradeHooperForDt(ma.hooper[0]);
  const tqG = gradeTqrForDt(ma.tqr[0]);
  const rank = { empty: 0, great: 1, good: 2, warn: 3, alert: 4 };
  let wellTone = 'empty', wellGrade = 'Sin datos', wellSub = 'Sin encuestas aún';
  if (hpG.tone !== 'empty' || tqG.tone !== 'empty') {
    const worst = rank[hpG.tone] >= rank[tqG.tone] ? hpG : tqG;
    wellTone = worst.tone;
    wellGrade = worst.grade;
    wellSub = worst.tone === 'alert' ? 'Fatiga / baja recup.' : worst.tone === 'warn' ? 'Vigilar intensidad' : 'Listo para entrenar';
  }

  const physTests = (p.physicalTests || []).filter(t => !isStaffOnlyPhysicalEntry(t));
  let physTone = 'empty', physGrade = 'Sin evaluar', physSub = 'Sin pruebas físicas';
  const evaluatedPhysCards = buildAllPhysicalScoreCardsForDt(physTests).filter(c => c.tone !== 'empty');
  if (evaluatedPhysCards.length) {
    const worst = evaluatedPhysCards.reduce((a, b) => rank[b.tone] > rank[a.tone] ? b : a, evaluatedPhysCards[0]);
    physTone = worst.tone;
    physGrade = worst.grade;
    physSub = `${evaluatedPhysCards.length} ${evaluatedPhysCards.length === 1 ? 'prueba' : 'pruebas'} · ${worst.title.split('(')[0].trim()}`;
  }

  const clinTests = (p.physicalTests || []).filter(t => isStaffOnlyPhysicalEntry(t));
  let mobTone = 'empty', mobGrade = 'Sin evaluar', mobSub = 'Sin chequeo corporal';
  if (clinTests.length) {
    const graded = clinTests.slice(0, 4).map(t => gradePhysicalEntryForDt(t, 'Movilidad', ''));
    const alerts = graded.filter(g => g.tone === 'alert').length;
    const warns = graded.filter(g => g.tone === 'warn').length;
    if (alerts > 0) { mobTone = 'alert'; mobGrade = `${alerts} Alerta${alerts > 1 ? 's' : ''}`; mobSub = 'Revisar con Kinesiología'; }
    else if (warns > 0) { mobTone = 'warn'; mobGrade = 'Atención'; mobSub = `${warns} zona${warns > 1 ? 's' : ''} a cuidar`; }
    else { mobTone = 'good'; mobGrade = 'Óptimo'; mobSub = 'Sin banderas rojas'; }
  }

  return {
    well: { tone: wellTone, grade: wellGrade, sub: wellSub },
    phys: { tone: physTone, grade: physGrade, sub: physSub },
    mob: { tone: mobTone, grade: mobGrade, sub: mobSub }
  };
}

function renderPlayerCard() {
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  ensurePlayerMedicalData(p);
  const isPl = isPlayerUser();
  const posObj = getPosObj(p.posCode);
  document.getElementById('cardHeaderPlayerName').textContent = `#${p.number} ${p.name}`;
  const body = document.getElementById('playerCardBody'), keyAttrs = new Set(KEY_ATTRS_BY_LINE[posObj.line] || []);

  if (activeCardTab === 'overview') {
    const renderAttrCol = (title, obj, isPhys = false) => `<div><div class="attr-head">${title}</div>${Object.entries(obj).map(([k, v]) => `<div class="attr-line ${keyAttrs.has(k)?'key-attr':''}"><span class="attr-n">${escapeHtml(k)}</span><span class="attr-v ${attrClass(v)}">${v}</span></div>`).join('')}${isPhys?`<div class="phys-extra-rows"><div class="attr-line"><span class="attr-n">Altura</span><span class="attr-v">${p.height} cm</span></div><div class="attr-line"><span class="attr-n">Peso</span><span class="attr-v">${p.weight} kg</span></div></div>`:''}</div>`;
    const { pros, cons, unevaluated } = getTopStrengthsAndWeaknesses(p), cpDesc = findRoleDesc(p.roleCP, 'cp'), spDesc = findRoleDesc(p.roleSP, 'sp'), perfAgg = aggregateMatchStats(p.matchLogs, overviewPerfMode, 'ALL');
    const pitchNodesHtml = POSITIONS_CATALOG.map(pos => { const lvl = p.positions?.[pos.code] || (pos.code === p.posCode ? 'Natural' : ''); return `<div class="pitch-node ${lvl?'lvl-'+lvl:''}" style="left:${pos.coord.x}%; top:${pos.coord.y}%;" title="${escapeHtml(pos.label)}"></div>`; }).join('');
    const av = p.availability || { status: 'Disponible', reason: '', until: '', note: '' };
    const traffic = buildPlayerTrafficSummary(p);
    const grpGrade = computePlayerGroupTrainingGrade(p.id);

    const staffAvailCard = !isPl ? `<div class="fm-card">
      <div class="fm-section-title" style="margin-bottom:6px;">
        <span>Disponibilidad y Semáforo Rápido</span>
        <div style="display:flex; gap:5px; align-items:center;">
          <button class="btn btn-xs" onclick="switchPlayerCardTab('tests')">Ver Calificaciones</button>
          <button class="btn btn-xs edit-only" onclick="openAvailabilityModal()">Cambiar</button>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
        ${availBadgeHtml(p)}
        ${renderMedStatusBadgeHtml(p.clinicalStatus)}
        <span class="text-xs text-muted">${av.status==='No disponible'?`${av.until?'Regreso: '+escapeHtml(av.until)+' • ':''}${escapeHtml(av.note||'Sin observación')}`:escapeHtml(p.medical.notes || 'Sin restricciones')}</span>
      </div>
      <div class="dt-mini-overview-grid">
        <div class="dt-mini-pill-box" style="cursor:pointer;" onclick="switchPlayerCardTab('tests')">
          <div class="dt-mini-pill-lbl">Bienestar</div>
          <div>${renderDtGradePillHtml(traffic.well.grade, traffic.well.tone)}</div>
          <div class="dt-mini-pill-sub">${escapeHtml(traffic.well.sub)}</div>
        </div>
        <div class="dt-mini-pill-box" style="cursor:pointer;" onclick="switchPlayerCardTab('training')">
          <div class="dt-mini-pill-lbl">Nivel Físico</div>
          <div>${renderDtGradePillHtml(traffic.phys.grade, traffic.phys.tone)}</div>
          <div class="dt-mini-pill-sub">${escapeHtml(traffic.phys.sub)}</div>
        </div>
        <div class="dt-mini-pill-box" style="cursor:pointer;" onclick="switchPlayerCardTab('training')">
          <div class="dt-mini-pill-lbl">Entren. Grupal</div>
          <div>${renderGroupGradePillHtml(grpGrade, true)}</div>
          <div class="dt-mini-pill-sub">${grpGrade.count ? `${grpGrade.label} · ${grpGrade.count} ses.` : 'Sin notas 0–7 aún'}</div>
        </div>
        <div class="dt-mini-pill-box" style="cursor:pointer;" onclick="switchPlayerCardTab('tests')">
          <div class="dt-mini-pill-lbl">Eval. Corporal</div>
          <div>${renderDtGradePillHtml(traffic.mob.grade, traffic.mob.tone)}</div>
          <div class="dt-mini-pill-sub">${escapeHtml(traffic.mob.sub)}</div>
        </div>
      </div>
    </div>` : '';
    const staffMedicalCard = !isPl ? `<div class="fm-card"><div class="fm-section-title">Registro Médico</div><div class="emergency-box-compact"><div class="em-row"><span class="em-k">Estado Médico</span><span class="em-v">${escapeHtml(p.medical.status)}</span></div><div class="em-row"><span class="em-k">Alergias</span><span class="em-v">${escapeHtml(p.medical.allergies)}</span></div><div class="em-row"><span class="em-k">Último chequeo</span><span class="em-v tabular">${escapeHtml(p.medical.lastCheck)}</span></div></div></div>` : '';

    body.innerHTML = `${renderPlayerSurveyAlertBannerHtml(p, isPl, TODAY)}<div class="fm-profile-3col">
      <div class="fm-col">
        <div class="fm-card">
          <div class="enzo-top-id"><img class="enzo-portrait" src="${p.photo}" alt="" /><div class="enzo-side-badges"><span class="enzo-club-tag">${escapeHtml(posObj.short)} • #${p.number}</span><span class="text-xs">${escapeHtml(p.nat)}</span>${availBadgeHtml(p)}${renderMedStatusBadgeHtml(p.clinicalStatus)}${renderSurveyStatusPillHtml(p, TODAY, true)}${grpGrade.count ? `<span class="train-grade-pill tone-${grpGrade.tone}" title="Promedio Entrenamiento Grupal (${grpGrade.count} ses.)">Entreno: ${grpGrade.avgText}/7</span>` : ''}<span class="hint-text tabular">${p.height} cm • ${p.weight} kg</span></div></div>
          <div class="enzo-name-bar"><div class="enzo-name-main">${p.number}. ${escapeHtml(p.name)}</div><div class="enzo-role-sub">${escapeHtml(posObj.label)}</div></div>
          <div class="enzo-meta-grid"><div><div class="meta-lbl">Edad</div><div class="meta-val tabular">${p.age} años</div></div><div><div class="meta-lbl">Pierna Hábil</div><div class="meta-val"><span class="foot-pill">${escapeHtml(p.foot)}</span></div></div><div><div class="meta-lbl">Personalidad</div><div class="meta-val">${escapeHtml(p.personality)}</div></div><div><div class="meta-lbl">Grupo Sang.</div><div class="meta-val">${escapeHtml(p.medical.blood)}</div></div></div>
          <div class="fm-section-title mb-xs"><span>Contactos</span><button class="btn btn-xs edit-only" onclick="openEditPlayerModal()">Editar</button></div>
          <div class="emergency-box-compact">
            <div class="em-row"><span class="em-k">Tel. Jugador</span><span class="em-v tabular text-royal">${escapeHtml(p.phone || 'Por registrar')}</span></div>
            <div class="em-row"><span class="em-k">Emergencia</span><span class="em-v">${escapeHtml(p.emergency.name||'Por registrar')} (${escapeHtml(p.emergency.relation||'-')})</span></div>
            <div class="em-row"><span class="em-k">Tel. Emergencia</span><span class="em-v tabular text-royal">${escapeHtml(p.emergency.phone||'-')}</span></div>
          </div>
        </div>
        <div class="fm-card radar-wrap"><div class="fm-section-title" style="width:100%; margin-bottom:2px;">Perfil Octagonal</div>${buildOctagonRadarSvg(p)}</div>
      </div>
      <div class="fm-col">
        <div class="fm-card"><div class="attrs-3col">${renderAttrCol('Técnico', p.stats.tecnico)}${renderAttrCol('Mental', p.stats.mental)}${renderAttrCol('Físico', p.stats.fisico, true)}</div></div>
        ${staffAvailCard}
        <div class="fm-card"><div class="fm-section-title"><span>Rendimiento y Nota DT</span><div style="display:flex; gap:5px; align-items:center;"><button class="filter-pill ${overviewPerfMode==='competition'?'active':''}" onclick="setOverviewPerfMode('competition')">Por Competencia</button><button class="filter-pill ${overviewPerfMode==='posCode'?'active':''}" onclick="setOverviewPerfMode('posCode')">Por Posición</button><button class="btn btn-xs edit-only" onclick="openLogMatchModal()">+ Partido</button></div></div>
          <table class="squad-table table-compact"><thead><tr><th>${overviewPerfMode==='competition'?'Competición':'Posición'}</th><th>PJ</th><th>Min</th><th>Gol</th><th>Asis</th><th>Ama</th><th>Roj</th><th>Nota DT</th></tr></thead><tbody>${perfAgg.rows.length?perfAgg.rows.map(r=>`<tr><td class="text-strong">${escapeHtml(overviewPerfMode==='posCode'?getPosObj(r.key).label:r.key)}</td><td class="tabular">${r.pj}</td><td class="tabular">${r.min}'</td><td class="tabular">${r.goals}</td><td class="tabular">${r.assists}</td><td class="tabular text-gold">${r.yellow}</td><td class="tabular text-danger">${r.red}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(r.avgRating)}">${r.avgRating}</span></td></tr>`).join(''):`<tr><td colspan="8" class="empty-state">Sin partidos aún.</td></tr>`}</tbody>${perfAgg.total.pj?`<tfoot><tr class="table-footer-total"><td>Total / Promedio</td><td class="tabular">${perfAgg.total.pj}</td><td class="tabular">${perfAgg.total.min}'</td><td class="tabular">${perfAgg.total.goals}</td><td class="tabular">${perfAgg.total.assists}</td><td class="tabular text-gold">${perfAgg.total.yellow}</td><td class="tabular text-danger">${perfAgg.total.red}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(perfAgg.total.avgRating)}">${perfAgg.total.avgRating}</span></td></tr></tfoot>`:''}</table>
        </div>
      </div>
      <div class="fm-col">
        <div class="fm-card"><div class="fm-section-title"><span>Posiciones en Cancha</span><button class="btn btn-xs edit-only" onclick="openRoleModal()">Configurar</button></div><div class="horiz-pitch" style="${isReadOnlyUser()?'cursor:default;':''}" onclick="if(!isReadOnlyUser()) openRoleModal()"><div class="pitch-line-mid"></div><div class="pitch-circle"></div><div class="pitch-box-l"></div><div class="pitch-box-r"></div><span class="pitch-flank-tag" style="top:5px;">IZQ</span><span class="pitch-flank-tag" style="bottom:5px;">DER</span>${pitchNodesHtml}</div><div class="pitch-legend"><span><span class="leg-dot dot-nat"></span>Natural</span><span><span class="leg-dot dot-efi"></span>Eficaz</span><span><span class="leg-dot dot-com"></span>Competente</span></div><div class="fm-section-title mb-xs">Roles Tácticos (CP / SP)</div><div class="dual-role-card"><div class="dual-role-head"><span class="cp-badge">Con Balón (Rol CP)</span></div><div class="dual-role-name">${escapeHtml(p.roleCP)}</div><div class="dual-role-desc">${escapeHtml(cpDesc)}</div></div><div class="dual-role-card mb-0"><div class="dual-role-head"><span class="sp-badge">Sin Balón (Rol SP)</span></div><div class="dual-role-name">${escapeHtml(p.roleSP)}</div><div class="dual-role-desc">${escapeHtml(spDesc)}</div></div></div>
        ${staffMedicalCard}
        <div class="fm-card"><div class="fm-section-title">Evaluación de Atributos</div>${unevaluated?`<div class="empty-state" style="padding:10px 0;">Atributos en 0. Usa "Modificar Stats" para evaluar.</div>`:`<div class="pros-cons-bar"><div><div class="pc-col-head pc-pro">Destaca en</div>${pros.map(a=>`<div class="pc-item">${escapeHtml(a.k)} <span class="tabular val-high" style="float:right; font-weight:700;">${a.v}</span></div>`).join('')}</div><div><div class="pc-col-head pc-con">A mejorar</div>${cons.map(a=>`<div class="pc-item">${escapeHtml(a.k)} <span class="tabular text-danger" style="float:right; font-weight:700;">${a.v}</span></div>`).join('')}</div></div>`}</div>
      </div>
    </div>`;
  } else if (activeCardTab === 'training') {
    const indSessions = (p.individualTrainings || []).slice().sort((a, b) => b.date.localeCompare(a.date));
    const grpSessions = (appState.groupTrainings || []).slice().sort((a, b) => b.date.localeCompare(a.date));
    const tp = p.trainingProfile || { workload: 'Media', objective: '', notes: '' };
    const physTests = (p.physicalTests || []).filter(t => !isStaffOnlyPhysicalEntry(t));
    const grpGrade = computePlayerGroupTrainingGrade(p.id);
    const completedIndCount = indSessions.filter(s => s.completed).length;

    if (!isPl) {
      // VISTA SIMPLE PARA EL DT: todas las pruebas físicas individuales afuera en la misma sección
      const physCards = buildAllPhysicalScoreCardsForDt(physTests);
      const evaluatedCount = physCards.filter(c => c.tone !== 'empty').length;
      const expandedHistory = expandPhysicalResultsForDt(physTests);

      body.innerHTML = `
        <div class="dt-shortcut-bar">
          <div class="dt-shortcut-text"><strong>Resumen simple de Preparación Física</strong> — Resultados traducidos para el Cuerpo Técnico. Las fórmulas técnicas y programación detallada están en <strong>Entrenamiento</strong>.</div>
          <div class="dt-shortcut-actions">
            <button class="btn btn-xs btn-gold" onclick="jumpToPlayerInTraining(${p.id}, 'tests')">Fórmulas y Pruebas en Entrenamiento →</button>
            <button class="btn btn-xs" onclick="jumpToPlayerInTraining(${p.id}, 'players')">Gestionar Sesiones →</button>
          </div>
        </div>

        <div class="kpi-strip">
          <div class="kpi-box"><div class="kpi-lbl">Nota Entren. Grupal (0–7)</div><div class="kpi-val tabular" style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;"><span>${grpGrade.count ? `${grpGrade.avgText} / 7.0` : 'Sin notas'}</span>${grpGrade.count ? renderGroupGradePillHtml(grpGrade, true) : ''}</div><div class="hint-text" style="margin-top:2px;">${grpGrade.count ? `Promedio de ${grpGrade.count} ses. grupales` : 'Califica en Entrenamiento Grupal'}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">Carga Semanal</div><div class="kpi-val" style="font-size:16px;"><span class="load-pill load-${normCssToken(tp.workload)}">${escapeHtml(tp.workload)}</span></div></div>
          <div class="kpi-box"><div class="kpi-lbl">Pruebas Evaluadas</div><div class="kpi-val tabular text-navy">${evaluatedCount} / ${physCards.length}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">Sesiones Individuales</div><div class="kpi-val tabular text-royal">${indSessions.length} <span class="hint-text">(${completedIndCount} comp.)</span></div></div>
        </div>

        <div class="panel-box stack-sm">
          <div class="fm-section-title mb-0">
            <span>Rendimiento en Entrenamientos Grupales (Promedio 0 a 7)</span>
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${renderGroupGradePillHtml(grpGrade, false)}
              <button class="btn btn-xs btn-gold edit-only" onclick="navigateTo('Entrenamiento'); switchEntrenamientoTab('group');">Calificar Grupales →</button>
            </div>
          </div>
          ${grpGrade.entries.length ? `<div class="stack-sm">${grpGrade.entries.slice(0, 6).map(e => `<div class="dt-compact-session-row">
            <div>
              <div class="text-strong" style="font-size:12.5px;">${escapeHtml(e.title)}</div>
              <div class="hint-text">${escapeHtml(formatShortDateEs(e.date))} · ${escapeHtml(e.turn || 'Mañana')}</div>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              ${renderGroupGradePillHtml(e.grade, false)}
              <button class="btn btn-xs edit-only" onclick="openGroupGradesModal('${e.sessionId}')">Editar</button>
            </div>
          </div>`).join('')}</div>` : `<div class="empty-state" style="padding:12px;">Aún no tiene notas de entrenamiento grupal (0–7). Evalúalas desde <strong>Entrenamiento → Sesiones Grupales</strong>.</div>`}
        </div>

        <div class="panel-box stack-sm">
          <div class="fm-section-title mb-0">
            <span>Pruebas Físicas — Calificación Individual</span>
            <button class="btn btn-xs btn-primary edit-only" onclick="openLogTest(${p.id})">+ Registrar Prueba</button>
          </div>
          <div class="dt-score-grid">
            ${physCards.map(c => renderDtScoreCardHtml(c)).join('')}
          </div>
        </div>

        <div class="form-grid-2">
          <div class="panel-box stack-sm">
            <div class="fm-section-title mb-0">
              <span>Últimos Entrenamientos Individuales (${completedIndCount}/${indSessions.length} comp.)</span>
              <button class="btn btn-xs edit-only" onclick="jumpToPlayerInTraining(${p.id}, 'players')">Ver / Crear en Entrenamiento</button>
            </div>
            ${indSessions.slice(0, 5).map(s => `<div class="dt-compact-session-row">
              <div>
                <div class="text-strong" style="font-size:12.5px;">${escapeHtml(s.title)}</div>
                <div class="hint-text">${escapeHtml(formatShortDateEs(s.date))} · ${escapeHtml(s.turn || 'Mañana')} · ${(s.activities || []).length} actividades</div>
              </div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="avail-pill ${s.completed ? 'avail-ok' : 'avail-warn'}">${s.completed ? '✓ Completado' : 'Pendiente'}</span>
                <span class="load-pill load-${normCssToken(s.load)}">${escapeHtml(s.load)}</span>
              </div>
            </div>`).join('') || `<div class="empty-state" style="padding:12px;">Sin sesiones individuales asignadas.</div>`}
          </div>

          <div class="panel-box stack-sm">
            <div class="fm-section-title mb-0"><span>Historial de Pruebas Físicas (${expandedHistory.length})</span></div>
            <table class="squad-table table-compact">
              <thead><tr><th>Fecha</th><th>Prueba Física</th><th>Calificación</th><th>Lectura rápida</th></tr></thead>
              <tbody>
                ${expandedHistory.slice(0, 12).map(row => {
                  const g = row.gradeObj;
                  return `<tr>
                    <td class="tabular text-xs">${escapeHtml(formatShortDateEs(row.date))}</td>
                    <td class="text-strong text-xs">${escapeHtml(g.title)}</td>
                    <td>${renderDtGradePillHtml(g.grade, g.tone)}</td>
                    <td class="text-xs text-secondary">${escapeHtml(g.headline)} — ${escapeHtml(g.meaning)}</td>
                  </tr>`;
                }).join('') || `<tr><td colspan="4" class="empty-state">Aún no tiene pruebas físicas registradas.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>`;
    } else {
      // VISTA SIMPLE PARA EL JUGADOR EN MODO WEB
      const dayGrp = grpSessions.filter(s => s.date === selectedTrainingDate), dayInd = indSessions.filter(s => s.date === selectedTrainingDate);
      const dayPhysTests = getScheduledPhysicalTestsForDate(selectedTrainingDate, p.id, false).filter(pt => !isStaffOnlyPhysicalEntry(pt));
      const playerPhysCards = buildAllPhysicalScoreCardsForDt(physTests).filter(c => c.tone !== 'empty');
      body.innerHTML = `
        <div class="kpi-strip">
          <div class="kpi-box"><div class="kpi-lbl">Nota Entren. Grupal (0–7)</div><div class="kpi-val tabular" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;"><span>${grpGrade.count ? `${grpGrade.avgText} / 7.0` : 'Sin notas'}</span>${grpGrade.count ? renderGroupGradePillHtml(grpGrade, true) : ''}</div><div class="hint-text">${grpGrade.count ? `${grpGrade.count} sesiones evaluadas` : 'Promedio grupal'}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">Carga Asignada</div><div class="kpi-val" style="font-size:16px;"><span class="load-pill load-${normCssToken(tp.workload)}">${escapeHtml(tp.workload)}</span></div></div>
          <div class="kpi-box"><div class="kpi-lbl">Entrenamientos Grupales</div><div class="kpi-val tabular text-navy">${grpSessions.length}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">Sesiones Individuales</div><div class="kpi-val tabular text-royal">${completedIndCount}/${indSessions.length} <span class="hint-text">comp.</span></div></div>
        </div>
        ${renderMonthlyTrainingCalendarHtml('player', p.id)}
        <div class="panel-box"><div class="fm-section-title"><span>Tus Entrenamientos del ${escapeHtml(formatShortDateEs(selectedTrainingDate))}</span></div><div class="stack-sm">
          ${dayPhysTests.map(pt => `<div class="phystest-day-card"><div><div class="text-strong">${escapeHtml(pt.testName)}</div><div class="hint-text">${escapeHtml(pt.time || '')} • ${escapeHtml(pt.evaluator || 'Prep. Física')}</div></div><span class="avail-pill avail-warn">Programada</span></div>`).join('')}
          ${dayGrp.map(s => renderTrainingSessionCardHtml(s, 'group', p.id)).join('')}
          ${dayInd.map(s => renderTrainingSessionCardHtml(s, 'individual', p.id)).join('')}
          ${(!dayGrp.length && !dayInd.length && !dayPhysTests.length) ? `<div class="hint-text">Sin entrenamientos ni pruebas asignadas en esta fecha.</div>` : ''}
        </div></div>
        ${grpGrade.entries.length ? `<div class="panel-box stack-sm"><div class="fm-section-title mb-0"><span>Tus Notas de Entrenamiento Grupal (0–7)</span>${renderGroupGradePillHtml(grpGrade, false)}</div><div class="stack-sm">${grpGrade.entries.slice(0, 6).map(e => `<div class="dt-compact-session-row"><div><div class="text-strong" style="font-size:12.5px;">${escapeHtml(e.title)}</div><div class="hint-text">${escapeHtml(formatShortDateEs(e.date))} · ${escapeHtml(e.turn || 'Mañana')}</div></div>${renderGroupGradePillHtml(e.grade, false)}</div>`).join('')}</div></div>` : ''}
        ${playerPhysCards.length ? `<div class="panel-box stack-sm"><div class="fm-section-title mb-0"><span>Tus Pruebas Físicas</span></div><div class="dt-score-grid">${playerPhysCards.map(c => renderDtScoreCardHtml(c)).join('')}</div></div>` : ''}`;
    }
  } else if (activeCardTab === 'tests') {
    const ma = p.medicalAssessments || { hooper: [], tqr: [], srpe: [], restq36: [] };
    const lastHp = ma.hooper[0], lastTq = ma.tqr[0], lastRp = ma.srpe[0], lastRq = ma.restq36[0];
    const weekUa = ma.srpe.reduce((acc, x) => acc + (Number(x.ua) || 0), 0);
    const nPlan = getEffectiveNutritionPlan(p);
    const activeSupps = (p.nutrition?.supplements || []).filter(s => s.status !== 'Pausado');
    const psy = p.psychology || {};

    if (!isPl) {
      // VISTA SIMPLE PARA EL DT: Calificaciones claras de Cuestionarios, Evaluación Corporal, Nutrición y Psicología
      const surveySt = getPlayerSurveyStatus(p, TODAY);
      const clinTests = (p.physicalTests || []).filter(t => isStaffOnlyPhysicalEntry(t));
      const latestClin = (cat) => clinTests.find(t => t.category === cat);
      const kinInd = (p.kinesioSessions || []).slice().sort((a, b) => b.date.localeCompare(a.date));

      const wellCards = [
        gradeHooperForDt(lastHp),
        gradeTqrForDt(lastTq),
        gradeSrpeForDt(lastRp, weekUa),
        gradeRestqForDt(lastRq)
      ];

      const clinCards = [
        gradePhysicalEntryForDt(latestClin('wblt_ankle'), 'Movilidad de Tobillo (WBLT)', 'Protección de rodilla, sóleo y Aquiles'),
        gradePhysicalEntryForDt(latestClin('hip_mobility'), 'Movilidad de Cadera', 'Rotaciones, flexores y prevención de pubalgia'),
        gradePhysicalEntryForDt(latestClin('hamstring_ext'), 'Flexibilidad Isquiotibiales', 'Extensión activa (90-90) y pierna recta'),
        gradePhysicalEntryForDt(latestClin('thoracic_mob'), 'Movilidad Espalda Alta (Torácica)', 'Rotación para carrera y golpeo sin dolor lumbar')
      ];

      // Nutrición resumen simple
      const lastHyd = (p.nutrition?.hydrationLogs || [])[0];
      const lastBody = (p.nutrition?.bodyCompLogs || [])[0];
      let nutriTone = 'good', nutriGrade = nPlan.dayType, nutriSub = `Meta agua: ${nPlan.hydrationGoalL} L/día`;
      if (lastHyd) {
        if (lastHyd.status === 'Alerta') { nutriTone = 'alert'; nutriGrade = 'Deshidratación'; nutriSub = `Perdió ${lastHyd.sweatLossPct}% peso (${lastHyd.date}) · Reponer ${lastHyd.litersToReplace} L`; }
        else if (lastHyd.status === 'Precaución') { nutriTone = 'warn'; nutriGrade = 'Hidratación justa'; nutriSub = `Perdió ${lastHyd.sweatLossPct}% peso · Meta ${nPlan.hydrationGoalL} L`; }
        else { nutriTone = 'great'; nutriGrade = 'Bien hidratado'; nutriSub = `Plato ${nPlan.dayType} · Meta ${nPlan.hydrationGoalL} L`; }
      }
      if (lastBody && lastBody.fatPct) nutriSub += ` · Grasa ${lastBody.fatPct}%`;

      // Psicología resumen simple
      const lastMental = (psy.mentalLogs || [])[0];
      let psyTone = 'good', psyGrade = 'Estable', psySub = psy.focusRoutine || 'Sin rutina asignada';
      if (lastMental) {
        if (lastMental.stress >= 7 || lastMental.confidence <= 4) { psyTone = 'alert'; psyGrade = 'Necesita apoyo'; psySub = `Estrés alto (${lastMental.stress}/10) · Confianza ${lastMental.confidence}/10`; }
        else if (lastMental.stress >= 5 || lastMental.confidence <= 6) { psyTone = 'warn'; psyGrade = 'Atención'; psySub = `Estrés moderado (${lastMental.stress}/10) · Confianza ${lastMental.confidence}/10`; }
        else { psyTone = 'great'; psyGrade = 'Enfocado'; psySub = `Confianza ${lastMental.confidence}/10 · Foco ${lastMental.focus}/10`; }
      }

      const clinTone = p.clinicalStatus === 'Óptimo' ? 'great' : (p.clinicalStatus === 'Lesión' || p.clinicalStatus === 'Probable Lesión') ? 'alert' : 'warn';

      body.innerHTML = `
        ${renderPlayerSurveyAlertBannerHtml(p, false, TODAY, { alwaysShow: true })}

        <div class="dt-shortcut-bar">
          <div class="dt-shortcut-text"><strong>Resumen simple de Área Médica</strong> — Cada índice está traducido a un semáforo fácil de leer. Para cargar datos o ver el detalle técnico, entra al módulo correspondiente en <strong>Área Médica</strong>.</div>
          <div class="dt-shortcut-actions">
            <button class="btn btn-xs btn-gold" onclick="jumpToPlayerInMedical(${p.id}, 'kinesio', 'mobility')">Kinesiología →</button>
            <button class="btn btn-xs" onclick="jumpToPlayerInMedical(${p.id}, 'nutrition', 'periodization')">Nutrición →</button>
            <button class="btn btn-xs" onclick="jumpToPlayerInMedical(${p.id}, 'psychology', 'tests')">Psicología y Tests →</button>
          </div>
        </div>

        <div class="dt-traffic-grid">
          <div class="dt-traffic-tile">
            <div class="dt-traffic-top"><span class="dt-traffic-lbl">Encuestas Hoy</span>${renderDtGradePillHtml(
              surveySt.state === 'complete'
                ? `Completo (${surveySt.answered}/${surveySt.total})`
                : surveySt.state === 'none'
                  ? `Sin responder (0/${surveySt.total})`
                  : `En progreso (${surveySt.answered}/${surveySt.total})`,
              surveySt.state === 'complete' ? 'great' : surveySt.state === 'none' ? 'alert' : 'warn'
            )}</div>
            <div class="dt-traffic-val">${
              surveySt.state === 'complete'
                ? 'Todo respondido'
                : surveySt.state === 'none'
                  ? 'Nada respondido hoy'
                  : `Falta: ${escapeHtml(surveySt.pending.map(x => x.shortName).join(', '))}`
            }</div>
            <div class="dt-traffic-sub">${
              surveySt.state === 'complete'
                ? 'El jugador completó sus reportes.'
                : surveySt.state === 'none'
                  ? `Faltan todos (${escapeHtml(surveySt.pending.map(x => x.shortName).join(', '))}).`
                  : `Ya respondió ${surveySt.answered} de ${surveySt.total} tests.`
            }</div>
          </div>
          <div class="dt-traffic-tile">
            <div class="dt-traffic-top"><span class="dt-traffic-lbl">Estado Clínico</span>${renderDtGradePillHtml(p.clinicalStatus, clinTone)}</div>
            <div class="dt-traffic-val">${escapeHtml(p.clinicalStatus === 'Óptimo' ? 'Apto sin lesiones' : (p.injuryData?.diagnosis || p.clinicalStatus))}</div>
            <div class="dt-traffic-sub">${p.clinicalStatus === 'Óptimo' ? 'Disponible para el cuerpo técnico.' : (p.injuryData?.returnDate ? `Alta estimada: ${escapeHtml(formatShortDateEs(p.injuryData.returnDate))}` : 'En seguimiento kinésico.')}</div>
          </div>
          <div class="dt-traffic-tile">
            <div class="dt-traffic-top"><span class="dt-traffic-lbl">Nutrición e Hidratación</span>${renderDtGradePillHtml(nutriGrade, nutriTone)}</div>
            <div class="dt-traffic-val">${escapeHtml(nPlan.dayType)}</div>
            <div class="dt-traffic-sub">${escapeHtml(nutriSub)}${activeSupps.length ? ` · ${activeSupps.length} supl. activo${activeSupps.length > 1 ? 's' : ''}` : ''}</div>
          </div>
          <div class="dt-traffic-tile">
            <div class="dt-traffic-top"><span class="dt-traffic-lbl">Psicología y Mente</span>${renderDtGradePillHtml(psyGrade, psyTone)}</div>
            <div class="dt-traffic-val">${escapeHtml(p.clinicalStatus !== 'Óptimo' && psy.rehabAdherence ? `Adherencia ${psy.rehabAdherence.adherencePct}%` : (lastMental ? lastMental.context : 'Rutina asignada'))}</div>
            <div class="dt-traffic-sub">${escapeHtml(psySub)}</div>
          </div>
        </div>

        <div class="panel-box stack-sm">
          <div class="fm-section-title mb-0">
            <span>Cuestionarios de Bienestar y Carga (Calificación Fácil)</span>
            <button class="btn btn-xs" onclick="jumpToPlayerInMedical(${p.id}, 'psychology', 'tests')">Ver detalle e historial en Psicología →</button>
          </div>
          <div class="dt-score-grid">
            ${wellCards.map(c => renderDtScoreCardHtml(c)).join('')}
          </div>
        </div>

        <div class="panel-box stack-sm">
          <div class="fm-section-title mb-0">
            <span>Evaluación Corporal y Prevención de Lesiones (Solo Cuerpo Técnico)</span>
            <button class="btn btn-xs btn-gold" onclick="jumpToPlayerInMedical(${p.id}, 'kinesio', 'mobility')">Evaluar en Kinesiología →</button>
          </div>
          <div class="dt-score-grid">
            ${clinCards.map(c => renderDtScoreCardHtml(c)).join('')}
          </div>
        </div>

        <div class="panel-box stack-sm">
          <div class="fm-section-title mb-0">
            <span>Últimas Sesiones de Kinesiología y Recuperación (${kinInd.length})</span>
            <button class="btn btn-xs" onclick="jumpToPlayerInMedical(${p.id}, 'kinesio', 'sessions')">Gestionar en Kinesiología →</button>
          </div>
          ${kinInd.slice(0, 4).map(ks => {
            const painDiff = (Number(ks.painPre) || 0) - (Number(ks.painPost) || 0);
            const painTone = (Number(ks.painPost) || 0) <= 2 ? 'great' : (Number(ks.painPost) || 0) <= 5 ? 'warn' : 'alert';
            const painLabel = painDiff > 0 ? `Dolor bajó ${ks.painPre}→${ks.painPost}` : `Dolor ${ks.painPre}→${ks.painPost}`;
            return `<div class="dt-compact-session-row">
              <div>
                <div class="text-strong" style="font-size:12.5px;">${escapeHtml(ks.title)} <span class="comp-pill" style="margin-left:5px;">${escapeHtml(ks.phase)}</span></div>
                <div class="hint-text">${escapeHtml(formatShortDateEs(ks.date))} · ${escapeHtml(ks.kinesiologist || 'Kinesiología')} · ${(ks.activities || []).length} ejercicios</div>
              </div>
              ${renderDtGradePillHtml(painLabel, painTone)}
            </div>`;
          }).join('') || `<div class="empty-state" style="padding:12px;">Sin sesiones individuales de kinesiología registradas.</div>`}
        </div>`;
    } else {
      // VISTA SIMPLE PARA EL JUGADOR EN MODO WEB (mantiene responder encuestas, plato nutricional y rutina mental)
      const dayMedTests = getScheduledTestsForDate(selectedMedDate, p.id);
      const kinInd = (p.kinesioSessions || []).slice().sort((a, b) => b.date.localeCompare(a.date)), kinGrp = (appState.groupRecoverySessions || []).slice().sort((a, b) => b.date.localeCompare(a.date));
      const dayKin = [...kinGrp.filter(s => s.date === selectedMedDate).map(s => ({ s, sc: 'group' })), ...kinInd.filter(s => s.date === selectedMedDate).map(s => ({ s, sc: 'individual' }))];
      const dayHpDone = hasPlayerAnsweredTestOnDate(p, 'hooper', selectedMedDate);
      const dayTqDone = hasPlayerAnsweredTestOnDate(p, 'tqr', selectedMedDate);
      const dayRpDone = hasPlayerAnsweredTestOnDate(p, 'srpe', selectedMedDate);
      const dayRqDone = hasPlayerAnsweredTestOnDate(p, 'restq36', selectedMedDate);
      const dayKeys = new Set(dayMedTests.map(t => t.instrument));
      const trDayStatus = getPlayerTrainingStatusForDate(p, selectedMedDate);
      const srpeLocked = !dayRpDone && !trDayStatus.canAnswerPostTraining;
      const srpeReasonTxt = trDayStatus.hasSessions
        ? `Bloqueado · Falta completar: ${trDayStatus.missingReasons.join(' · ')}`
        : 'Bloqueado · Sin entrenamiento ni sesión de kinesiología programados en esta fecha';
      const srpeGoKine = trDayStatus.primaryUnlockAction === 'kinesio';
      const cardStatePill = (done, key, locked = false) => done
        ? `<span class="avail-pill avail-ok">Completado · Solo lectura</span>`
        : (locked
            ? `<span class="avail-pill" style="background:#f1f5f9;color:#475569;border-color:#cbd5e1;">Bloqueado</span>`
            : (dayKeys.has(key) ? `<span class="avail-pill avail-warn">Faltante hoy</span>` : ''));

      body.innerHTML = `
        ${renderPlayerSurveyAlertBannerHtml(p, isPl, selectedMedDate, { alwaysShow: true })}
        <div class="inst-cards-grid">
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs"><span>¿Cómo dormiste y llegas hoy? (Hooper)</span>${cardStatePill(dayHpDone, 'hooper')}</div><div class="kpi-val tabular" style="font-size:18px;">${lastHp ? `${lastHp.total} / 28` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${dayHpDone ? 'Completado · Solo lectura (no modificable)' : (lastHp ? gradeHooperForDt(lastHp).grade : 'Mañana · 4 preguntas rápidas antes de entrenar')}</div></div><button class="btn btn-xs ${dayHpDone ? '' : 'btn-primary'}" onclick="openMedicalTestModal('hooper', ${p.id}, '${selectedMedDate}')">${dayHpDone ? 'Ver enviado' : '+ Responder'}</button></div>
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs"><span>Tu batería hoy (TQR)</span>${cardStatePill(dayTqDone, 'tqr')}</div><div class="kpi-val tabular" style="font-size:18px;">${lastTq ? `${lastTq.score} / 20` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${dayTqDone ? 'Completado · Solo lectura (no modificable)' : (lastTq ? gradeTqrForDt(lastTq).grade : 'Mañana · ¿Cuánta energía recuperaste hoy?')}</div></div><button class="btn btn-xs ${dayTqDone ? '' : 'btn-primary'}" onclick="openMedicalTestModal('tqr', ${p.id}, '${selectedMedDate}')">${dayTqDone ? 'Ver enviado' : '+ Responder'}</button></div>
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs"><span>¿Qué tan duro estuvo? (s-RPE)</span>${cardStatePill(dayRpDone, 'srpe', srpeLocked)}</div><div class="kpi-val tabular" style="font-size:18px;">${lastRp ? `${lastRp.ua} UA` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${dayRpDone ? 'Completado · Solo lectura (no modificable)' : (srpeLocked ? escapeHtml(srpeReasonTxt) : (lastRp ? gradeSrpeForDt(lastRp, weekUa).grade : 'Post-Entreno · Minutos y esfuerzo (0 a 10)'))}</div></div>${srpeLocked ? `<button class="btn btn-xs" onclick="${srpeGoKine ? "document.getElementById('playerDayAgendaBox')?.scrollIntoView({behavior:'smooth'})" : "switchPlayerCardTab('training')"}">${srpeGoKine ? 'Completar Kinesiología' : 'Ir a Entrenamiento'}</button>` : `<button class="btn btn-xs ${dayRpDone ? '' : 'btn-primary'}" onclick="openMedicalTestModal('srpe', ${p.id}, '${selectedMedDate}')">${dayRpDone ? 'Ver enviado' : '+ Responder'}</button>`}</div>
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs"><span>Balance de tu semana (RESTQ)</span>${cardStatePill(dayRqDone, 'restq36')}</div><div class="kpi-val tabular" style="font-size:18px;">${lastRq ? `Bal: ${lastRq.balance > 0 ? '+' : ''}${lastRq.balance}` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${dayRqDone ? 'Completado · Solo lectura (no modificable)' : (lastRq ? gradeRestqForDt(lastRq).grade : 'Cansancio vs cosas buenas de la semana')}</div></div><button class="btn btn-xs ${dayRqDone ? '' : 'btn-primary'}" onclick="openMedicalTestModal('restq36', ${p.id}, '${selectedMedDate}')">${dayRqDone ? 'Ver enviado' : '+ Responder'}</button></div>
        </div>

        <div class="form-grid-2">
          <div class="panel-box stack-sm">
            <div class="fm-section-title mb-0"><span>Tu Plato y Nutrición de Hoy</span><span class="comp-pill">${escapeHtml(nPlan.dayType)}</span></div>
            <div>
              <div class="nutri-plate-bar">
                <div class="nutri-seg-carb" style="width:${nPlan.preset.plate.carb}%;"></div>
                <div class="nutri-seg-prot" style="width:${nPlan.preset.plate.prot}%;"></div>
                <div class="nutri-seg-veg" style="width:${nPlan.preset.plate.veg}%;"></div>
              </div>
              <div class="nutri-plate-legend">
                <span class="nutri-legend-item"><span class="nutri-swatch" style="background:#d97706;"></span>Energía / Carbs ${nPlan.preset.plate.carb}%</span>
                <span class="nutri-legend-item"><span class="nutri-swatch" style="background:#0f172a;"></span>Proteína ${nPlan.preset.plate.prot}%</span>
                <span class="nutri-legend-item"><span class="nutri-swatch" style="background:#059669;"></span>Verduras y Frutas ${nPlan.preset.plate.veg}%</span>
              </div>
            </div>
            <div class="text-xs text-secondary">${escapeHtml(nPlan.playerTip)}</div>
            <div class="nutri-tips-grid">
              <div class="nutri-tip-card"><div class="nutri-tip-title">Antes</div><div class="nutri-tip-text">${escapeHtml(nPlan.preTip)}</div></div>
              <div class="nutri-tip-card"><div class="nutri-tip-title">Durante</div><div class="nutri-tip-text">${escapeHtml(nPlan.duringTip)}</div></div>
              <div class="nutri-tip-card"><div class="nutri-tip-title">Después</div><div class="nutri-tip-text">${escapeHtml(nPlan.postTip)}</div></div>
            </div>
            <div class="flex-between" style="flex-wrap:wrap; gap:8px; padding-top:6px; border-top:1px solid var(--border);">
              <span class="text-xs"><strong>Meta de agua hoy:</strong> <span class="mono text-royal">${nPlan.hydrationGoalL} L</span> (${Math.round(nPlan.hydrationGoalL * 4)} vasos)</span>
              <span class="hint-text">${escapeHtml(nPlan.electrolytes)}</span>
            </div>
            ${activeSupps.length ? `<div style="display:flex; flex-wrap:wrap; gap:6px;">${activeSupps.map(s => `<span class="comp-pill">${escapeHtml(s.name)} · ${escapeHtml(s.dose)}${s.timing ? ` (${escapeHtml(s.timing)})` : ''}</span>`).join('')}</div>` : ''}
          </div>

          <div class="panel-box stack-sm">
            <div class="fm-section-title mb-0"><span>Psicología Deportiva · Tu Rutina Mental</span><span class="comp-pill">Foco</span></div>
            <div class="psy-tip-box">
              <div class="psy-tip-kicker">Herramienta asignada</div>
              <div class="psy-tip-headline">${escapeHtml(psy.focusRoutine || PSYCHOLOGY_FOCUS_ROUTINES[0])}</div>
              <div class="psy-tip-body">${escapeHtml(psy.playerFocusTip || 'Respira lento 3 veces antes de entrar a cancha y enfócate en tu primera acción simple.')}</div>
            </div>
            ${p.clinicalStatus !== 'Óptimo' && psy.rehabAdherence?.weeklyGoal ? `<div class="psy-tip-box" style="background:#fffbeb; border-color:#fde68a;"><div class="psy-tip-kicker">Objetivo de recuperación esta semana</div><div class="psy-tip-body">${escapeHtml(psy.rehabAdherence.weeklyGoal)}</div></div>` : ''}
            <div class="hint-text">Tus cuestionarios ayudan al cuerpo técnico a cuidar tu descanso, ánimo y recuperación.</div>
          </div>
        </div>

        ${renderMonthlyMedicalCalendarHtml('player', p.id)}
        <div id="playerDayAgendaBox" class="panel-box"><div class="fm-section-title"><span>Tu Agenda del ${escapeHtml(formatShortDateEs(selectedMedDate))}</span></div>
          <div class="stack-sm">
            ${dayMedTests.map(t => {
              const done = hasPlayerAnsweredTestOnDate(p, t.instrument, selectedMedDate);
              const locked = !done && t.instrument === 'srpe' && srpeLocked;
              return `<div class="medtest-day-card ${done ? 'is-done' : ''}"><div><div class="text-strong">${escapeHtml(PLAYER_FRIENDLY_SURVEY_NAMES[t.instrument] || t.instrument)}</div><div class="hint-text">${locked ? escapeHtml(srpeReasonTxt) : escapeHtml(t.time || '')}</div></div><div style="display:flex; gap:8px; align-items:center;"><span class="avail-pill ${done ? 'avail-ok' : (locked ? '' : 'avail-warn')}">${done ? 'Completado' : (locked ? 'Bloqueado' : 'Faltante')}</span>${locked ? `<button type="button" class="btn btn-xs" onclick="${srpeGoKine ? "document.getElementById('playerDayAgendaBox')?.scrollIntoView({behavior:'smooth'})" : "switchPlayerCardTab('training')"}">${srpeGoKine ? 'Completar Kine' : 'Ir a Entreno'}</button>` : `<button type="button" class="btn btn-xs ${done ? '' : 'btn-primary'}" onclick="openMedicalTestModal('${t.instrument}', ${p.id}, '${selectedMedDate}')">${done ? 'Ver enviado' : 'Responder'}</button>`}</div></div>`;
            }).join('')}
            ${dayKin.map(k => renderKinesioSessionCardHtml(k.s, k.sc, k.sc === 'individual' ? p.id : null)).join('')}
            ${(!dayMedTests.length && !dayKin.length) ? `<div class="hint-text">Sin cuestionarios ni sesiones de kinesiología programadas para este día.</div>` : ''}
          </div>
        </div>`;
    }
  } else if (activeCardTab === 'nextmatch') {
    body.innerHTML = buildNextMatchSharedHtml(isPl);
  } else if (activeCardTab === 'messages') {
    const lowerPName = (p.name || '').trim().toLowerCase();
    const myMsgs = deduplicateConversationMessages((appState.messages || []).filter(m => {
      if (!isStaffPlayerConversationMessage(m)) return false;
      if (Number(m.playerId) === Number(p.id)) return true;
      if (
        lowerPName &&
        ((m.sender || '').toLowerCase().includes(lowerPName) ||
          (m.recipients || '').toLowerCase().includes(lowerPName))
      ) {
        return true;
      }
      if (isPl && m.type === 'group') {
        const rec = (m.recipients || '').toLowerCase();
        if (rec.includes('cuerpo técnico') && !rec.includes('plantilla') && !rec.includes('todos')) return false;
        return true;
      }
      return false;
    }));
    const staffOpts = (appState.accounts || []).filter(a => !ROLE_PERMISSIONS[a.role]?.readOnly && a.active !== false);
    const canStaffMessage = !isPl && !isReadOnlyUser();
    const activeU = getActiveUser();
    const staffSenderLbl = activeU ? `${activeU.fullName} (${activeU.role})` : 'Cuerpo Técnico';

    if (isPl) {
      const upcomingMatches = getUpcomingMatchesForInbox();
      const pendingTestsToday = getScheduledMedicalTestsForDate(TODAY, p.id).filter(
        t => !hasPlayerAnsweredTestOnDate(p, t.instrument, TODAY)
      );
      const totalInboxItems = myMsgs.length + upcomingMatches.length + pendingTestsToday.length;

      body.innerHTML = `<div class="player-msg-layout">
        <div class="panel-box stack-sm">
          <div class="fm-section-title mb-0">Enviar Mensaje al Cuerpo Técnico</div>
          <div><label class="field-label">Destinatario</label><select id="playerMsgTo" class="input-control" data-player-action="1"><option value="Todo el Cuerpo Técnico">Todo el Cuerpo Técnico (DT y Staff)</option>${staffOpts.map(a => `<option value="${escapeHtml(a.fullName)} (${escapeHtml(a.role)})">${escapeHtml(a.fullName)} — ${escapeHtml(a.role)}</option>`).join('')}</select></div>
          <div><label class="field-label">Asunto</label><input type="text" id="playerMsgSubject" class="input-control" data-player-action="1" placeholder="Ej. Consulta física o táctica" /></div>
          <div><label class="field-label">Mensaje</label><textarea id="playerMsgBody" class="input-control" rows="4" data-player-action="1" placeholder="Escribe al entrenador o kinesiólogo..."></textarea></div>
          <button type="button" class="btn btn-primary btn-full" onclick="sendPlayerMessageToStaff(${p.id})">Enviar Mensaje</button>
        </div>
        <div class="panel-box stack-md">
          <div class="fm-section-title mb-0">Mi Bandeja (${totalInboxItems})</div>
          ${pendingTestsToday.map(t => `<div class="session-card" style="padding:12px; border-left:3px solid #d97706; background:#fffbeb;">
            <div class="flex-between" style="gap:8px; flex-wrap:wrap;">
              <div>
                <div class="text-strong" style="color:#92400e;">Test pendiente: ${escapeHtml(PLAYER_FRIENDLY_SURVEY_NAMES[t.instrument] || t.instrument)}</div>
                <div class="hint-text">Cuando lo respondas, este aviso desaparecerá automáticamente de tu bandeja.</div>
              </div>
              <button type="button" class="btn btn-xs btn-primary" onclick="openMedicalTestModal('${t.instrument}', ${p.id}, '${TODAY}')">Responder ahora →</button>
            </div>
          </div>`).join('')}
          ${upcomingMatches.map(m => `<div class="session-card" style="padding:12px; border-left:3px solid var(--rm-gold); background:#fefce8;">
            <div class="flex-between" style="gap:8px; flex-wrap:wrap;">
              <div>
                <div class="text-strong">Próximo Partido: vs ${escapeHtml(m.rival)} (${escapeHtml(m.venue || 'Local')})</div>
                <div class="hint-text">${escapeHtml(formatShortDateEs(m.date))} · ${escapeHtml(m.time || '18:30')} hrs · ${escapeHtml(m.competition || 'Liga Nacional')}</div>
                ${m.notes ? `<div class="text-xs text-secondary" style="margin-top:4px;">${escapeHtml(m.notes)}</div>` : ''}
              </div>
              <button type="button" class="btn btn-xs btn-gold" onclick="switchPlayerCardTab('nextmatch')">Ver Convocatoria →</button>
            </div>
          </div>`).join('')}
          ${myMsgs.map(m => `<div class="session-card" style="padding:12px;">
            <div class="flex-between">
              <div><div class="text-strong">${escapeHtml(m.subject)}</div><div class="hint-text">De: ${escapeHtml(m.sender)} • Para: ${escapeHtml(m.recipients)} • ${escapeHtml(m.date)}</div></div>
              <span class="comp-pill">${m.thread.length} msj.</span>
            </div>
            <div class="thread-box">${m.thread.map(t => `<div class="thread-msg ${t.mine ? 'mine' : ''}" style="margin-left:${t.mine ? '18px' : '0'}; padding:9px 12px;"><div class="thread-author"><span>${escapeHtml(t.author)}</span><span class="text-muted">${escapeHtml(t.time)}</span></div><div>${escapeHtml(t.text)}</div></div>`).join('')}</div>
            <div style="display:flex; gap:8px;"><input type="text" id="pReply_${escapeHtml(String(m.id))}" class="input-control" data-player-action="1" placeholder="Responder en este hilo..." /><button type="button" class="btn btn-sm btn-primary" onclick="sendPlayerThreadReply(${p.id}, '${escapeHtml(String(m.id))}')">Responder</button></div>
          </div>`).join('')}
          ${totalInboxItems === 0 ? `<div class="empty-state">No tienes mensajes ni avisos pendientes. Escribe al Cuerpo Técnico desde la izquierda.</div>` : ''}
        </div>
      </div>`;
    } else if (canStaffMessage) {
      body.innerHTML = `<div class="player-msg-layout">
        <div class="panel-box stack-sm">
          <div class="fm-section-title mb-0">Enviar Mensaje Personal al Jugador</div>
          <div class="hint-text" style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:6px; padding:7px 10px;">
            <div><strong>De:</strong> ${escapeHtml(staffSenderLbl)}</div>
            <div style="margin-top:2px;"><strong>Para:</strong> #${p.number} ${escapeHtml(p.name)}</div>
          </div>
          <div><label class="field-label">Asunto</label><input type="text" id="staffMsgSubject" class="input-control" placeholder="Ej. Indicaciones tácticas o seguimiento físico" /></div>
          <div><label class="field-label">Mensaje personal</label><textarea id="staffMsgBody" class="input-control" rows="4" placeholder="Escribe un mensaje directo para #${p.number} ${escapeHtml(p.name)}..."></textarea></div>
          <button type="button" class="btn btn-primary btn-full" onclick="sendStaffMessageToPlayer(${p.id})">Enviar Mensaje Personal</button>
        </div>
        <div class="panel-box stack-md">
          <div class="fm-section-title mb-0">Conversaciones con #${p.number} ${escapeHtml(p.name)} (${myMsgs.length})</div>
          ${myMsgs.map(m => `<div class="session-card" style="padding:12px;">
            <div class="flex-between">
              <div><div class="text-strong">${escapeHtml(m.subject)}</div><div class="hint-text">De: ${escapeHtml(m.sender)} • Para: ${escapeHtml(m.recipients)} • ${escapeHtml(m.date)}</div></div>
              <span class="comp-pill">${m.thread.length} msj.</span>
            </div>
            <div class="thread-box">${m.thread.map(t => `<div class="thread-msg ${t.mine ? 'mine' : ''}" style="margin-left:${t.mine ? '18px' : '0'}; padding:9px 12px;"><div class="thread-author"><span>${escapeHtml(t.author)}</span><span class="text-muted">${escapeHtml(t.time)}</span></div><div>${escapeHtml(t.text)}</div></div>`).join('')}</div>
            <div style="display:flex; gap:8px;"><input type="text" id="sReply_${escapeHtml(String(m.id))}" class="input-control" placeholder="Responder como ${escapeHtml(staffSenderLbl)}..." /><button type="button" class="btn btn-sm btn-primary" onclick="sendStaffThreadReply(${p.id}, '${escapeHtml(String(m.id))}')">Responder</button></div>
          </div>`).join('') || `<div class="empty-state">No hay conversaciones con este jugador aún. Envía un mensaje personal desde la izquierda.</div>`}
        </div>
      </div>`;
    } else {
      body.innerHTML = `<div class="panel-box stack-md">
        <div class="fm-section-title mb-0">Conversaciones con #${p.number} ${escapeHtml(p.name)} (${myMsgs.length})</div>
        ${myMsgs.map(m => `<div class="session-card" style="padding:12px;">
          <div class="flex-between">
            <div><div class="text-strong">${escapeHtml(m.subject)}</div><div class="hint-text">De: ${escapeHtml(m.sender)} • Para: ${escapeHtml(m.recipients)} • ${escapeHtml(m.date)}</div></div>
            <span class="comp-pill">${m.thread.length} msj.</span>
          </div>
          <div class="thread-box">${m.thread.map(t => `<div class="thread-msg ${t.mine ? 'mine' : ''}" style="margin-left:${t.mine ? '18px' : '0'}; padding:9px 12px;"><div class="thread-author"><span>${escapeHtml(t.author)}</span><span class="text-muted">${escapeHtml(t.time)}</span></div><div>${escapeHtml(t.text)}</div></div>`).join('')}</div>
        </div>`).join('') || `<div class="empty-state">No hay conversaciones registradas con este jugador.</div>`}
      </div>`;
    }
  } else if (activeCardTab === 'performance') {
    const logs = p.matchLogs || [], competitions = [...new Set(logs.map(l => l.competition))], byComp = aggregateMatchStats(logs, 'competition', 'ALL'), byPos = aggregateMatchStats(logs, 'posCode', perfCompFilter);
    body.innerHTML = `<div class="flex-between"><div class="fm-section-title mb-0">Estadísticas por Competencia, Videoanálisis y Nota Media</div><button class="btn btn-primary edit-only" onclick="openLogMatchModal()">+ Registrar Partido</button></div>
      <div class="kpi-strip"><div class="kpi-box"><div class="kpi-lbl">Partidos</div><div class="kpi-val tabular">${byComp.total.pj}</div></div><div class="kpi-box"><div class="kpi-lbl">Minutos</div><div class="kpi-val tabular">${byComp.total.min}'</div></div><div class="kpi-box"><div class="kpi-lbl">Goles / Asist.</div><div class="kpi-val tabular"><span class="text-success">${byComp.total.goals}</span> / <span class="text-royal">${byComp.total.assists}</span></div></div><div class="kpi-box"><div class="kpi-lbl">Recuperaciones</div><div class="kpi-val tabular text-success">${byComp.total.rec}</div></div><div class="kpi-box"><div class="kpi-lbl">Tiros (Arco/Desv)</div><div class="kpi-val tabular">${byComp.total.shotsOn} / ${byComp.total.shotsOff}</div></div><div class="kpi-box"><div class="kpi-lbl">Faltas (Fav/Con)</div><div class="kpi-val tabular">${byComp.total.foulFavor} / ${byComp.total.foulContra}</div></div><div class="kpi-box"><div class="kpi-lbl">Nota Promedio DT</div><div class="kpi-val tabular text-navy">${byComp.total.avgRating}</div></div></div>
      <div class="form-grid-2"><div class="panel-box"><div class="fm-section-title">Por Competición</div><table class="squad-table table-compact"><thead><tr><th>Competencia</th><th>PJ</th><th>Min</th><th>G</th><th>A</th><th>Ama</th><th>Roj</th><th>Nota DT</th></tr></thead><tbody>${byComp.rows.map(r=>`<tr><td class="text-strong">${escapeHtml(r.key)}</td><td class="tabular">${r.pj}</td><td class="tabular">${r.min}'</td><td class="tabular">${r.goals}</td><td class="tabular">${r.assists}</td><td class="tabular text-gold">${r.yellow}</td><td class="tabular text-danger">${r.red}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(r.avgRating)}">${r.avgRating}</span></td></tr>`).join('')||`<tr><td colspan="8" class="empty-state">Sin datos.</td></tr>`}</tbody></table></div>
      <div class="panel-box"><div class="fm-section-title"><span>Por Posición Jugada</span><select class="input-control select-auto" data-allow-ro="1" onchange="setPerfCompFilter(this.value)"><option value="ALL" ${perfCompFilter==='ALL'?'selected':''}>Todas</option>${competitions.map(c=>`<option value="${escapeHtml(c)}" ${perfCompFilter===c?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select></div><table class="squad-table table-compact"><thead><tr><th>Posición</th><th>PJ</th><th>Min</th><th>G</th><th>A</th><th>Ama</th><th>Roj</th><th>Nota DT</th></tr></thead><tbody>${byPos.rows.map(r=>`<tr><td class="text-strong">${escapeHtml(getPosObj(r.key).label)}</td><td class="tabular">${r.pj}</td><td class="tabular">${r.min}'</td><td class="tabular">${r.goals}</td><td class="tabular">${r.assists}</td><td class="tabular text-gold">${r.yellow}</td><td class="tabular text-danger">${r.red}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(r.avgRating)}">${r.avgRating}</span></td></tr>`).join('')||`<tr><td colspan="8" class="empty-state">Sin datos.</td></tr>`}</tbody></table></div></div>
      <div class="panel-box"><div class="fm-section-title">Historial Partido a Partido</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Tipo</th><th>Competencia</th><th>Rival</th><th>Pos.</th><th>Min</th><th>G/A</th><th>Videoanálisis Individual</th><th>Nota DT</th><th></th></tr></thead><tbody>${logs.map(l=>{ const isAn = l.analysisType === 'analyzed' || Boolean(l.videoStats), typeBadge = isAn ? `<span class="match-type-badge type-analyzed">Analizado</span>` : `<span class="match-type-badge type-basic">Básico</span>`, vs = l.videoStats, vidCell = vs ? `<span class="video-mini-pill">Rec:${vs.rec}</span> <span class="video-mini-pill">T:${vs.shotsOn}/${vs.shotsOff}</span> <span class="video-mini-pill">F:${vs.foulFavor}/${vs.foulContra}</span>` : `<span class="hint-text">Solo resultado</span>`; return `<tr><td class="tabular text-royal">${escapeHtml(l.date)}</td><td>${typeBadge}</td><td>${escapeHtml(l.competition)}</td><td class="text-strong">${escapeHtml(l.opponent)}</td><td>${escapeHtml(getPosObj(l.posCode).short)}</td><td class="tabular">${l.minutes}'</td><td class="tabular">${l.goals} / ${l.assists}</td><td>${vidCell}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(l.coachRating)}">${Number(l.coachRating).toFixed(1)}</span></td><td><button class="btn btn-icon-del" onclick="deleteMatchLog('${l.id}')">&times;</button></td></tr>`; }).join('')||`<tr><td colspan="10" class="empty-state">Sin partidos registrados.</td></tr>`}</tbody></table></div>`;
  } else if (activeCardTab === 'medical') {
    const av = p.availability || { status: 'Disponible', reason: '', until: '', note: '' };
    const em = p.emergency || { name: '', relation: '', phone: '', notes: '' };
    const med = p.medical || { status: 'Apto', blood: '', allergies: 'Ninguna', lastCheck: TODAY, notes: '' };
    const emWaUrl = buildWhatsAppUrl(em.phone, `Hola ${em.name || ''}, te contactamos del Cuerpo Técnico por una consulta respecto a ${p.name} (#${p.number}).`);
    const emDigits = String(em.phone || '').replace(/\D/g, '');
    const playerWaUrl = buildWhatsAppUrl(p.phone, `Hola ${p.name}, te escribimos desde el Cuerpo Técnico.`);
    const waSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.65a11.86 11.86 0 0 0 5.75 1.47h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.89 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.34Z"/></svg>`;

    const subtabBarHtml = `<div class="em-subtab-bar">
      <div class="em-subtab-pills">
        <button type="button" class="em-subtab-btn ${activeEmergencySubTab === 'plaque' ? 'active' : ''}" onclick="setEmergencySubTab('plaque')">Placa de Emergencia</button>
        <button type="button" class="em-subtab-btn edit-only ${activeEmergencySubTab === 'edit' ? 'active' : ''}" onclick="setEmergencySubTab('edit')">Editar Datos</button>
      </div>
      <span class="hint-text">${activeEmergencySubTab === 'plaque' ? 'Vista protegida solo lectura · Usa la pestaña "Editar Datos" para modificar.' : 'Modo edición activo · Guarda los cambios para volver a la placa.'}</span>
    </div>`;

    if (activeEmergencySubTab === 'edit' && !isReadOnlyUser()) {
      body.innerHTML = `${subtabBarHtml}
        <div class="panel-box"><div class="fm-section-title"><span>Estado de Disponibilidad</span><button class="btn btn-primary edit-only" onclick="openAvailabilityModal()">Cambiar Disponibilidad</button></div><div class="flex-between" style="justify-content:flex-start; gap:14px; flex-wrap:wrap; font-size:13.5px;"><div>${availBadgeHtml(p)}</div><div>${renderMedStatusBadgeHtml(p.clinicalStatus)}</div>${av.status==='No disponible'?`<div>Regreso: <strong class="tabular">${escapeHtml(av.until||'Sin fecha')}</strong></div>`:''}<div class="text-muted">${escapeHtml(av.note||'Sin observaciones.')}</div></div></div>
        <div class="form-grid-2">
          <div class="panel-box">
            <div class="fm-section-title">Contacto de Emergencia</div>
            <div class="stack-sm">
              <div><label class="field-label">Nombre de la persona a contactar</label><input id="edEmName" class="input-control" value="${escapeHtml(em.name||'')}" placeholder="Ej. Giselle Sepúlveda" /></div>
              <div><label class="field-label">Parentesco / Relación</label><input id="edEmRel" class="input-control" value="${escapeHtml(em.relation||'')}" placeholder="Ej. Madre, Padre, Pareja" /></div>
              <div><label class="field-label">Teléfono de Emergencia (con código país para WhatsApp)</label><input id="edEmPhone" class="input-control tabular" value="${escapeHtml(em.phone||'')}" placeholder="Ej. +56912345678" /></div>
              <div><label class="field-label">Teléfono del Jugador</label><input id="edEmPlayerPhone" class="input-control tabular" value="${escapeHtml(p.phone||'')}" placeholder="Ej. +56912345678" /></div>
              <div><label class="field-label">Indicaciones / Notas de Emergencia</label><input id="edEmNotes" class="input-control" value="${escapeHtml(em.notes||'')}" placeholder="Ej. Previsión, clínica preferente o indicaciones..." /></div>
            </div>
          </div>
          <div class="panel-box">
            <div class="fm-section-title">Información Médica Crítica</div>
            <div class="stack-sm">
              <div class="form-grid-2">
                <div><label class="field-label">Estado Médico</label><select id="edMedStatus" class="input-control"><option value="Apto" ${med.status==='Apto'?'selected':''}>Apto</option><option value="Precaución" ${med.status==='Precaución'?'selected':''}>Precaución</option><option value="Lesionado" ${med.status==='Lesionado'?'selected':''}>Lesionado</option></select></div>
                <div><label class="field-label">Fecha Chequeo</label><input type="date" id="edMedDate" class="input-control" value="${escapeHtml(med.lastCheck || TODAY)}" /></div>
              </div>
              <div class="form-grid-2">
                <div><label class="field-label">Grupo Sanguíneo</label><input id="edMedBlood" class="input-control" value="${escapeHtml(med.blood||'')}" placeholder="Ej. O+" /></div>
                <div><label class="field-label">Alergias</label><input id="edMedAllergies" class="input-control" value="${escapeHtml(med.allergies||'')}" placeholder="Ej. Ninguna / Penicilina" /></div>
              </div>
              <div><label class="field-label">Observaciones Médicas</label><textarea id="edMedNotes" class="input-control" rows="3">${escapeHtml(med.notes||'')}</textarea></div>
            </div>
          </div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button type="button" class="btn" onclick="setEmergencySubTab('plaque')">Cancelar</button>
          <button type="button" class="btn btn-primary edit-only" onclick="saveMedicalAndEmergency()">Guardar Datos de Emergencias</button>
        </div>`;
    } else {
      body.innerHTML = `${subtabBarHtml}
        <div class="em-plaque-card">
          <div class="em-plaque-banner">
            <div>
              <div class="em-plaque-kicker"><span class="em-plaque-dot"></span>Placa de Contacto de Emergencia</div>
              <div class="em-plaque-player">#${p.number} ${escapeHtml(p.name)}</div>
            </div>
            <div class="em-plaque-chips">
              <span class="em-blood-badge">Sangre: ${escapeHtml(med.blood || 'Sin registrar')}</span>
              <span class="em-allergy-badge">Alergias: ${escapeHtml(med.allergies || 'Ninguna')}</span>
              ${availBadgeHtml(p)}
              ${renderMedStatusBadgeHtml(p.clinicalStatus)}
            </div>
          </div>
          <div class="em-plaque-body">
            <div class="em-primary-contact">
              <div>
                <div class="em-contact-label">En caso de emergencia contactar a</div>
                <div class="em-contact-name">${escapeHtml(em.name || 'Sin contacto registrado')}</div>
                <span class="em-contact-rel">${escapeHtml(em.relation || 'Parentesco sin indicar')}</span>
                <div class="em-contact-phone">${escapeHtml(em.phone || 'Teléfono sin registrar')}</div>
                ${em.notes ? `<div class="hint-text" style="margin-top:6px;">${escapeHtml(em.notes)}</div>` : ''}
              </div>
              <div class="em-contact-actions">
                ${emWaUrl
                  ? `<a class="btn-whatsapp" href="${escapeHtml(emWaUrl)}" target="_blank" rel="noopener noreferrer">${waSvg}<span>Contactar por WhatsApp</span></a>`
                  : `<span class="btn-whatsapp is-disabled">${waSvg}<span>Sin teléfono para WhatsApp</span></span>`}
                ${emDigits.length >= 7
                  ? `<a class="btn-call-em" href="tel:${escapeHtml(emDigits)}">Llamar</a>`
                  : ''}
              </div>
            </div>

            <div class="em-info-grid">
              <div class="em-info-tile">
                <span class="em-info-tile-lbl">Teléfono del Jugador</span>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                  <span class="em-info-tile-val tabular">${escapeHtml(p.phone || 'Sin registrar')}</span>
                  ${playerWaUrl ? `<a class="btn-whatsapp btn-wa-sm" href="${escapeHtml(playerWaUrl)}" target="_blank" rel="noopener noreferrer">${waSvg}<span>WhatsApp</span></a>` : ''}
                </div>
              </div>
              <div class="em-info-tile">
                <span class="em-info-tile-lbl">Estado Médico y Chequeo</span>
                <span class="em-info-tile-val">${escapeHtml(med.status || 'Apto')} <span class="hint-text tabular">· ${escapeHtml(med.lastCheck || '-')}</span></span>
              </div>
              <div class="em-info-tile">
                <span class="em-info-tile-lbl">Observaciones Médicas</span>
                <span class="em-info-tile-val" style="font-size:13px; font-weight:600;">${escapeHtml(med.notes || 'Sin observaciones médicas registradas.')}</span>
              </div>
            </div>
          </div>
        </div>`;
    }
  } else if (activeCardTab === 'history') {
    body.innerHTML = renderPlayerCategorizedHistoryHtml(p, isPl);
  }
  applyReadOnlyUiState();
}

const PLAYER_HISTORY_CATEGORIES = [
  { key: 'ind_training', label: 'Entrenamiento Individual', shortLabel: 'Entr. Individual', toneCls: 'hist-tone-ind' },
  { key: 'grp_training', label: 'Entrenamiento Grupal', shortLabel: 'Entr. Grupal', toneCls: 'hist-tone-grp' },
  { key: 'physical_tests', label: 'Pruebas Físicas', shortLabel: 'Pruebas Físicas', toneCls: 'hist-tone-phys' },
  { key: 'wellness_tests', label: 'Tests de Bienestar', shortLabel: 'Tests', toneCls: 'hist-tone-well' },
  { key: 'medical_updates', label: 'Actualización Médica', shortLabel: 'Médico', toneCls: 'hist-tone-med' },
  { key: 'general', label: 'Partidos y Ficha', shortLabel: 'Partidos y Ficha', toneCls: 'hist-tone-gen' },
];

let playerHistoryFilterCat = 'all';
let playerHistoryViewMode = 'grouped';
let playerHistorySortOrder = 'desc';
let playerHistorySearchQuery = '';

function classifyHistoryCategory(h) {
  const cat = String(h?.category || '').toLowerCase();
  if (cat.includes('entrenamiento individual') || cat.includes('carga de entrenamiento')) return 'ind_training';
  if (cat.includes('entrenamiento grupal')) return 'grp_training';
  if (
    cat.includes('hooper') ||
    cat.includes('tqr') ||
    cat.includes('s-rpe') ||
    cat.includes('srpe') ||
    cat.includes('restq') ||
    cat.includes('carga interna')
  ) {
    return 'wellness_tests';
  }
  if (
    cat.includes('médic') ||
    cat.includes('medic') ||
    cat.includes('kinesiolog') ||
    cat.includes('disponibilidad') ||
    cat.includes('emergencia') ||
    cat.includes('lesión') ||
    cat.includes('lesion') ||
    h?.type === 'med'
  ) {
    return 'medical_updates';
  }
  if (
    cat.includes('batería') ||
    cat.includes('bateria') ||
    cat.includes('físic') ||
    cat.includes('fisic') ||
    cat.includes('sprint') ||
    cat.includes('nordbord') ||
    cat.includes('forceframe') ||
    cat.includes('plataforma') ||
    cat.includes('cmj') ||
    cat.includes('prueba') ||
    h?.type === 'test'
  ) {
    return 'physical_tests';
  }
  return 'general';
}

function buildPlayerCategorizedHistory(p, isPl) {
  ensurePlayerMedicalData(p);
  const items = [];
  const rawHist = Array.isArray(p.history) ? p.history : [];
  const visibleHist = isPl ? rawHist.filter(h => !h.staffOnly) : rawHist;
  const indByDateTitle = new Map();
  (p.individualTrainings || []).forEach(s => {
    indByDateTitle.set(`${s.date}|${String(s.title || '').trim().toLowerCase()}`, s);
  });

  const seenIndKeys = new Set();
  const seenMedInstDates = new Set();
  const seenPhysDates = new Set();

  visibleHist.forEach((h, idx) => {
    const catKey = classifyHistoryCategory(h);
    const dateIso = String(h.date || TODAY);
    const subLabel = String(h.category || 'Registro');
    const summary = String(h.summary || '');
    const note = String(h.note || '');
    let rightText = h.staffOnly ? 'Solo CT' : '';
    let rightCls = 'hist-status-muted';

    if (catKey === 'ind_training') {
      const titleCandidate = summary.split('(')[0].trim().toLowerCase();
      const matched = indByDateTitle.get(`${dateIso}|${titleCandidate}`);
      if (matched) {
        seenIndKeys.add(`${matched.date}|${String(matched.title || '').trim().toLowerCase()}`);
        rightText = matched.completed ? 'Completado' : 'Pendiente';
        rightCls = matched.completed ? 'hist-status-ok' : 'hist-status-warn';
      }
    } else if (catKey === 'wellness_tests') {
      const lc = subLabel.toLowerCase();
      if (lc.includes('hooper')) seenMedInstDates.add(`hooper|${dateIso}`);
      else if (lc.includes('tqr')) seenMedInstDates.add(`tqr|${dateIso}`);
      else if (lc.includes('s-rpe') || lc.includes('srpe') || lc.includes('carga interna')) seenMedInstDates.add(`srpe|${dateIso}`);
      else if (lc.includes('restq')) seenMedInstDates.add(`restq36|${dateIso}`);
    } else if (catKey === 'physical_tests') {
      seenPhysDates.add(`${dateIso}|${subLabel.toLowerCase()}`);
    }

    items.push({
      id: `h_${idx}_${dateIso}`,
      date: dateIso,
      catKey,
      subLabel,
      summary,
      note,
      rightText,
      rightCls,
      orderIdx: idx,
    });
  });

  // Ensure every individual training session appears even if created/synced without a history row
  (p.individualTrainings || []).forEach((s, idx) => {
    const k = `${s.date}|${String(s.title || '').trim().toLowerCase()}`;
    if (seenIndKeys.has(k)) return;
    seenIndKeys.add(k);
    items.push({
      id: `ind_${s.id || idx}`,
      date: s.date || TODAY,
      catKey: 'ind_training',
      subLabel: `Entrenamiento Individual · ${s.turn || 'Sesión'}`,
      summary: `${s.title || 'Sesión Individual'} (${(s.activities || []).length} act. · Carga ${s.load || 'Media'})`,
      note: s.notes || (s.completedAt ? `Completado el ${formatShortDateEs(s.completedAt)}` : ''),
      rightText: s.completed ? 'Completado' : 'Pendiente',
      rightCls: s.completed ? 'hist-status-ok' : 'hist-status-warn',
      orderIdx: 1000 + idx,
    });
  });

  // Include group training sessions (with player 0–7 grade and completion status)
  (appState.groupTrainings || []).forEach((g, idx) => {
    const pGrade = getPlayerGroupGradeInSession(g, p.id);
    const doneByPlayer = isGroupSessionCompletedByPlayer(g, p.id);
    const noteParts = [];
    if (doneByPlayer) noteParts.push('Completado por el jugador');
    if (g.notes) noteParts.push(g.notes);
    items.push({
      id: `grp_${g.id || idx}`,
      date: g.date || TODAY,
      catKey: 'grp_training',
      subLabel: `Entrenamiento Grupal · ${g.turn || 'Sesión'}`,
      summary: `${g.title || 'Sesión Grupal'} (${(g.activities || []).length} act. · Carga ${g.load || 'Media'})`,
      note: noteParts.join(' · '),
      rightText: pGrade !== null ? `Nota ${pGrade.toFixed(1)} / 7.0` : (doneByPlayer ? 'Completado' : ''),
      rightCls: pGrade !== null ? (pGrade >= 5 ? 'hist-status-ok' : 'hist-status-warn') : (doneByPlayer ? 'hist-status-ok' : 'hist-status-muted'),
      orderIdx: 2000 + idx,
    });
  });

  // Ensure wellness tests submitted from mobile / cloud appear even if not pushed to p.history
  const ma = p.medicalAssessments || { hooper: [], tqr: [], srpe: [], restq36: [] };
  (ma.hooper || []).forEach((e, idx) => {
    if (seenMedInstDates.has(`hooper|${e.date}`)) return;
    seenMedInstDates.add(`hooper|${e.date}`);
    items.push({
      id: `hp_${e.id || idx}`,
      date: e.date || TODAY,
      catKey: 'wellness_tests',
      subLabel: 'Índice de Hooper (Sueño y Bienestar)',
      summary: `Puntaje ${e.total}/28 · Sueño ${e.sleep} · Fatiga ${e.fatigue} · Estrés ${e.stress} · DOMS ${e.doms}`,
      note: e.time ? `Registrado ${e.time}` : '',
      rightText: `${e.total} / 28`,
      rightCls: e.total >= 18 ? 'hist-tone-med' : e.total >= 13 ? 'hist-status-warn' : 'hist-status-ok',
      orderIdx: 3000 + idx,
    });
  });
  (ma.tqr || []).forEach((e, idx) => {
    if (seenMedInstDates.has(`tqr|${e.date}`)) return;
    seenMedInstDates.add(`tqr|${e.date}`);
    items.push({
      id: `tq_${e.id || idx}`,
      date: e.date || TODAY,
      catKey: 'wellness_tests',
      subLabel: 'TQR (Recuperación)',
      summary: `Puntaje TQR ${e.score}/20 (${e.score >= 13 ? 'Recuperación adecuada' : 'Recuperación insuficiente'})`,
      note: e.time ? `Registrado ${e.time}` : '',
      rightText: `${e.score} / 20`,
      rightCls: e.score >= 13 ? 'hist-status-ok' : 'hist-status-warn',
      orderIdx: 3100 + idx,
    });
  });
  (ma.srpe || []).forEach((e, idx) => {
    if (seenMedInstDates.has(`srpe|${e.date}`)) return;
    seenMedInstDates.add(`srpe|${e.date}`);
    items.push({
      id: `rp_${e.id || idx}`,
      date: e.date || TODAY,
      catKey: 'wellness_tests',
      subLabel: 'Carga Post-Entreno (s-RPE)',
      summary: `Carga interna ${e.ua} UA · RPE ${e.rpe} × ${e.minutes} min`,
      note: e.time ? `Registrado ${e.time}` : '',
      rightText: `${e.ua} UA`,
      rightCls: e.ua >= 600 ? 'hist-status-warn' : 'hist-status-ok',
      orderIdx: 3200 + idx,
    });
  });
  (ma.restq36 || []).forEach((e, idx) => {
    if (seenMedInstDates.has(`restq36|${e.date}`)) return;
    seenMedInstDates.add(`restq36|${e.date}`);
    items.push({
      id: `rq_${e.id || idx}`,
      date: e.date || TODAY,
      catKey: 'wellness_tests',
      subLabel: 'RESTQ-Sport-36',
      summary: `Estrés ${e.stressAvg}/6 · Recuperación ${e.recoveryAvg}/6 · Balance ${e.balance >= 0 ? '+' : ''}${e.balance}`,
      note: e.time ? `Registrado ${e.time}` : '',
      rightText: `Bal. ${e.balance >= 0 ? '+' : ''}${e.balance}`,
      rightCls: e.balance >= 1 ? 'hist-status-ok' : e.balance >= 0 ? 'hist-status-warn' : 'hist-tone-med',
      orderIdx: 3300 + idx,
    });
  });

  // Ensure physicalTests entries appear if missing from p.history
  (p.physicalTests || []).forEach((pt, idx) => {
    if (isPl && isStaffOnlyPhysicalEntry(pt)) return;
    const label = pt.protocolLabel || 'Batería Física Estándar';
    if (seenPhysDates.has(`${pt.date}|${label.toLowerCase()}`)) return;
    seenPhysDates.add(`${pt.date}|${label.toLowerCase()}`);
    const summaryLine = pt.summaryLine || [
      pt.sprint30 ? `30m: ${pt.sprint30}s` : '',
      pt.yoyo ? `Yo-Yo: Nv ${pt.yoyo}` : '',
      pt.cmj ? `CMJ: ${pt.cmj}cm` : '',
      pt.agility ? `T-Test: ${pt.agility}s` : '',
      pt.fat ? `Grasa: ${pt.fat}%` : '',
    ].filter(Boolean).join(' · ') || 'Prueba física registrada';
    items.push({
      id: `pt_${pt.id || idx}`,
      date: pt.date || TODAY,
      catKey: 'physical_tests',
      subLabel: label,
      summary: summaryLine,
      note: [pt.evaluator ? `Evaluado por ${pt.evaluator}` : '', pt.notes || ''].filter(Boolean).join(' · '),
      rightText: pt.staffOnly ? 'Solo CT' : '',
      rightCls: 'hist-status-muted',
      orderIdx: 4000 + idx,
    });
  });

  return items;
}

function renderPlayerHistoryRowsHtml(items, showCategoryInRow = false) {
  const catMetaMap = Object.fromEntries(PLAYER_HISTORY_CATEGORIES.map(c => [c.key, c]));
  return items.map(item => {
    const catMeta = catMetaMap[item.catKey] || PLAYER_HISTORY_CATEGORIES[5];
    const showDistinctSub = item.subLabel && item.subLabel.toLowerCase() !== catMeta.label.toLowerCase();
    return `<div class="hist-row">
      <div class="hist-row-date">${escapeHtml(item.date)}</div>
      <div class="hist-row-main">
        <div class="hist-row-kicker">
          ${showCategoryInRow ? `<span class="${catMeta.toneCls}">${escapeHtml(catMeta.label)}</span>${showDistinctSub ? `<span class="hist-sep">·</span><span class="hist-subcat">${escapeHtml(item.subLabel)}</span>` : ''}` : `<span class="${catMeta.toneCls}">${escapeHtml(item.subLabel)}</span>`}
        </div>
        <div class="hist-row-summary">${escapeHtml(item.summary)}</div>
        ${item.note ? `<div class="hist-row-note">${escapeHtml(item.note)}</div>` : ''}
      </div>
      <div class="hist-row-right ${item.rightCls || ''}">${escapeHtml(item.rightText || '')}</div>
    </div>`;
  }).join('');
}

function renderPlayerHistoryContentInnerHtml(p, isPl) {
  const allItems = buildPlayerCategorizedHistory(p, isPl);
  const q = playerHistorySearchQuery.trim().toLowerCase();

  let filtered = allItems.filter(it => {
    if (playerHistoryFilterCat !== 'all' && it.catKey !== playerHistoryFilterCat) return false;
    if (!q) return true;
    return (
      it.date.toLowerCase().includes(q) ||
      it.subLabel.toLowerCase().includes(q) ||
      it.summary.toLowerCase().includes(q) ||
      it.note.toLowerCase().includes(q)
    );
  });

  filtered.sort((a, b) => {
    const cmp = a.date.localeCompare(b.date);
    if (cmp !== 0) return playerHistorySortOrder === 'desc' ? -cmp : cmp;
    return a.orderIdx - b.orderIdx;
  });

  if (!filtered.length) {
    return `<div class="empty-state" style="padding:28px 16px;">No hay registros en esta categoría${q ? ` que coincidan con "${escapeHtml(playerHistorySearchQuery.trim())}"` : ''}.</div>`;
  }

  // Single category selected -> render clean unified block
  if (playerHistoryFilterCat !== 'all') {
    const meta = PLAYER_HISTORY_CATEGORIES.find(c => c.key === playerHistoryFilterCat) || PLAYER_HISTORY_CATEGORIES[0];
    const latestDate = filtered[0]?.date || '';
    return `<div class="hist-group-block">
      <div class="hist-group-head">
        <span class="hist-group-title ${meta.toneCls}">${escapeHtml(meta.label)}</span>
        <span class="hist-group-meta">${filtered.length} ${filtered.length === 1 ? 'registro' : 'registros'}${latestDate ? ` · ${playerHistorySortOrder === 'desc' ? 'Último' : 'Primero'}: ${escapeHtml(formatShortDateEs(latestDate))}` : ''}</span>
      </div>
      <div class="hist-rows">${renderPlayerHistoryRowsHtml(filtered, false)}</div>
    </div>`;
  }

  // All categories + Grouped by Category view
  if (playerHistoryViewMode === 'grouped') {
    const blocks = PLAYER_HISTORY_CATEGORIES.map(meta => {
      const catItems = filtered.filter(it => it.catKey === meta.key);
      if (!catItems.length) return '';
      const edgeDate = catItems[0]?.date || '';
      return `<section class="hist-group-block">
        <div class="hist-group-head">
          <span class="hist-group-title ${meta.toneCls}">${escapeHtml(meta.label)}</span>
          <span class="hist-group-meta">${catItems.length} ${catItems.length === 1 ? 'registro' : 'registros'}${edgeDate ? ` · ${playerHistorySortOrder === 'desc' ? 'Último' : 'Primero'}: ${escapeHtml(formatShortDateEs(edgeDate))}` : ''}</span>
        </div>
        <div class="hist-rows">${renderPlayerHistoryRowsHtml(catItems, false)}</div>
      </section>`;
    }).filter(Boolean).join('');
    return `<div class="hist-groups-stack">${blocks}</div>`;
  }

  // Chronological Timeline grouped by Date
  const byDate = new Map();
  filtered.forEach(it => {
    if (!byDate.has(it.date)) byDate.set(it.date, []);
    byDate.get(it.date).push(it);
  });
  const dateBlocks = Array.from(byDate.entries()).map(([dateIso, dayItems]) => `
    <section class="hist-group-block">
      <div class="hist-group-head">
        <span class="hist-group-title">${escapeHtml(formatShortDateEs(dateIso))} <span class="hint-text tabular" style="font-weight:500; margin-left:6px;">${escapeHtml(dateIso)}</span></span>
        <span class="hist-group-meta">${dayItems.length} ${dayItems.length === 1 ? 'evento' : 'eventos'}</span>
      </div>
      <div class="hist-rows">${renderPlayerHistoryRowsHtml(dayItems, true)}</div>
    </section>
  `).join('');
  return `<div class="hist-groups-stack">${dateBlocks}</div>`;
}

function renderPlayerCategorizedHistoryHtml(p, isPl) {
  const allItems = buildPlayerCategorizedHistory(p, isPl);
  const counts = {};
  PLAYER_HISTORY_CATEGORIES.forEach(c => { counts[c.key] = 0; });
  allItems.forEach(it => { counts[it.catKey] = (counts[it.catKey] || 0) + 1; });
  const activeCatCount = PLAYER_HISTORY_CATEGORIES.filter(c => counts[c.key] > 0).length;

  return `<div class="panel-box hist-shell">
    <div class="hist-header-row">
      <div class="hist-header-meta">
        <span class="hist-title">Historial de Fechas</span>
        <span class="hist-subtitle">${allItems.length} ${allItems.length === 1 ? 'registro' : 'registros'} · ${activeCatCount} ${activeCatCount === 1 ? 'categoría' : 'categorías'}</span>
      </div>
      <div class="hist-controls">
        <input
          type="search"
          class="hist-search-input"
          placeholder="Buscar fecha, prueba, sesión..."
          value="${escapeHtml(playerHistorySearchQuery)}"
          oninput="onPlayerHistorySearch(this.value)"
        />
        <div class="hist-seg" role="tablist" aria-label="Modo de orden del historial">
          <button type="button" class="hist-seg-btn ${playerHistoryViewMode === 'grouped' ? 'active' : ''}" onclick="setPlayerHistoryViewMode('grouped')">Por Categoría</button>
          <button type="button" class="hist-seg-btn ${playerHistoryViewMode === 'timeline' ? 'active' : ''}" onclick="setPlayerHistoryViewMode('timeline')">Por Fecha</button>
        </div>
        <button type="button" class="hist-sort-btn" onclick="togglePlayerHistorySortOrder()">
          ${playerHistorySortOrder === 'desc' ? 'Más reciente ↓' : 'Más antiguo ↑'}
        </button>
      </div>
    </div>

    <div class="hist-cat-bar" role="tablist" aria-label="Filtrar historial por categoría">
      <button type="button" class="hist-cat-tab ${playerHistoryFilterCat === 'all' ? 'active' : ''}" onclick="setPlayerHistoryFilterCat('all')">
        <span>Todos</span>
        <span class="hist-cat-count">${allItems.length}</span>
      </button>
      ${PLAYER_HISTORY_CATEGORIES.map(c => `
        <button type="button" class="hist-cat-tab ${playerHistoryFilterCat === c.key ? 'active' : ''}" onclick="setPlayerHistoryFilterCat('${c.key}')">
          <span>${escapeHtml(c.shortLabel)}</span>
          <span class="hist-cat-count">${counts[c.key] || 0}</span>
        </button>
      `).join('')}
    </div>

    <div id="playerHistoryContent">
      ${renderPlayerHistoryContentInnerHtml(p, isPl)}
    </div>
  </div>`;
}

function setPlayerHistoryFilterCat(catKey) {
  playerHistoryFilterCat = catKey || 'all';
  if (activeCardTab === 'history') renderPlayerCard();
}

function setPlayerHistoryViewMode(mode) {
  playerHistoryViewMode = mode === 'timeline' ? 'timeline' : 'grouped';
  if (playerHistoryViewMode === 'timeline' && playerHistoryFilterCat !== 'all') {
    playerHistoryFilterCat = 'all';
  }
  if (activeCardTab === 'history') renderPlayerCard();
}

function togglePlayerHistorySortOrder() {
  playerHistorySortOrder = playerHistorySortOrder === 'desc' ? 'asc' : 'desc';
  if (activeCardTab === 'history') renderPlayerCard();
}

function onPlayerHistorySearch(val) {
  playerHistorySearchQuery = String(val || '');
  const container = document.getElementById('playerHistoryContent');
  const p = appState.squad.find(x => x.id === activePlayerId);
  if (!container || !p) return;
  container.innerHTML = renderPlayerHistoryContentInnerHtml(p, isPlayerUser());
}

// ===== MODALES FICHA JUGADOR =====
function openLogMatchModal() {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  document.getElementById('lmDate').value = TODAY; document.getElementById('lmOpponent').value = '';
  document.getElementById('lmMin').value = 90; document.getElementById('lmGoals').value = 0; document.getElementById('lmAssists').value = 0;
  document.getElementById('lmYellow').value = 0; document.getElementById('lmRed').value = 0; document.getElementById('lmRating').value = '7.0'; document.getElementById('lmNotes').value = '';
  const posSel = document.getElementById('lmPos'); posSel.innerHTML = POSITIONS_CATALOG.map(pos => `<option value="${pos.code}">${escapeHtml(pos.label)}</option>`).join(''); posSel.value = p.posCode;
  openModal('logMatchModal');
}
document.getElementById('btnLogMatchModal').addEventListener('click', openLogMatchModal);
document.getElementById('btnSaveMatchLog').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  const date = document.getElementById('lmDate').value || TODAY, competition = document.getElementById('lmComp').value.trim() || 'Liga Nacional', opponent = document.getElementById('lmOpponent').value.trim() || 'Rival', posCode = document.getElementById('lmPos').value;
  const minutes = Math.max(0, parseInt(document.getElementById('lmMin').value, 10) || 0), goals = Math.max(0, parseInt(document.getElementById('lmGoals').value, 10) || 0), assists = Math.max(0, parseInt(document.getElementById('lmAssists').value, 10) || 0), yellow = Math.max(0, parseInt(document.getElementById('lmYellow').value, 10) || 0), red = Math.max(0, parseInt(document.getElementById('lmRed').value, 10) || 0), coachRating = Math.min(10, Math.max(1, parseFloat(document.getElementById('lmRating').value) || 6.5)), notes = document.getElementById('lmNotes').value.trim();
  if (!p.matchLogs) p.matchLogs = [];
  p.matchLogs.unshift({ id: String(Date.now()), date, competition, opponent, posCode, minutes, goals, assists, yellow, red, coachRating, analysisType: 'basic', notes });
  p.history.unshift({ date, type: 'stat', category: `Partido • ${competition}`, summary: `vs ${opponent} (${getPosObj(posCode).short}) — ${minutes}' | G:${goals} A:${assists} | Nota DT: ${coachRating.toFixed(1)}`, note: notes });
  saveState(); closeModal('logMatchModal'); renderPlayerCard(); showToast(`Partido registrado (${competition})`);
});
function deleteMatchLog(logId) { if (!requireEditPermission()) return; const p = appState.squad.find(x => x.id === activePlayerId); if (!p || !p.matchLogs) return; p.matchLogs = p.matchLogs.filter(l => String(l.id) !== String(logId)); saveState(); renderPlayerCard(); showToast('Registro eliminado'); }

let tempPosCode = 'MCD_C', tempPositions = {}, tempRoleCP = '', tempRoleSP = '', activeCascadeMode = 'cp';
function openRoleModal() {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  tempPosCode = p.posCode; tempPositions = { ...(p.positions || { [p.posCode]: 'Natural' }) }; tempRoleCP = p.roleCP; tempRoleSP = p.roleSP; activeCascadeMode = 'cp';
  document.querySelectorAll('[data-rolemode]').forEach(b => b.classList.toggle('active', b.dataset.rolemode === 'cp'));
  renderCascadeModal(); openModal('roleSelectorModal');
}
document.getElementById('btnOpenRoleModal').addEventListener('click', openRoleModal);
document.querySelectorAll('[data-rolemode]').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('[data-rolemode]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); activeCascadeMode = btn.dataset.rolemode; renderCascadeRoles(); }));
function renderCascadeModal() {
  const posList = document.getElementById('cascadePosList');
  posList.innerHTML = POSITIONS_CATALOG.map(pos => { const lvl = tempPositions[pos.code] || '', dotColor = lvl === 'Natural' ? '#16a34a' : lvl === 'Eficaz' ? '#c58f24' : lvl === 'Competente' ? '#ea580c' : 'transparent'; return `<div class="cascade-pos-item ${pos.code === tempPosCode ? 'active' : ''}" data-pcode="${pos.code}"><span>${escapeHtml(pos.label)}</span><span style="width:8px; height:8px; border-radius:50%; background:${dotColor}; border:1px solid rgba(11,13,17,0.2);"></span></div>`; }).join('');
  posList.querySelectorAll('.cascade-pos-item').forEach(el => el.addEventListener('click', () => { tempPosCode = el.dataset.pcode; if (!tempPositions[tempPosCode]) tempPositions[tempPosCode] = 'Natural'; const cpL = getRolesForPos(tempPosCode, 'cp'), spL = getRolesForPos(tempPosCode, 'sp'); if (!cpL.some(r => r.name === tempRoleCP)) tempRoleCP = cpL[0].name; if (!spL.some(r => r.name === tempRoleSP)) tempRoleSP = spL[0].name; renderCascadeModal(); }));
  document.getElementById('cascadePosLabel').textContent = getPosObj(tempPosCode).label;
  const cur = tempPositions[tempPosCode] || 'None', pillsEl = document.getElementById('suitPills');
  pillsEl.innerHTML = [{ id: 'Natural', label: 'Natural' }, { id: 'Eficaz', label: 'Eficaz' }, { id: 'Competente', label: 'Competente' }, { id: 'None', label: 'Quitar' }].map(l => `<button type="button" class="suit-pill ${cur === l.id ? 'active-' + l.id : ''}" data-lvl="${l.id}">${l.label}</button>`).join('');
  pillsEl.querySelectorAll('.suit-pill').forEach(btn => btn.addEventListener('click', () => { if (btn.dataset.lvl === 'None') delete tempPositions[tempPosCode]; else tempPositions[tempPosCode] = btn.dataset.lvl; renderCascadeModal(); }));
  renderCascadeRoles();
}
function renderCascadeRoles() {
  const roles = getRolesForPos(tempPosCode, activeCascadeMode), selectedName = activeCascadeMode === 'cp' ? tempRoleCP : tempRoleSP, container = document.getElementById('cascadeRoleOptions');
  container.innerHTML = roles.map(r => `<div class="role-option-card ${r.name === selectedName ? 'selected' : ''}" data-rname="${escapeHtml(r.name)}"><div class="role-opt-title">${escapeHtml(r.name)}</div><div class="role-opt-desc">${escapeHtml(r.desc)}</div></div>`).join('');
  container.querySelectorAll('.role-option-card').forEach(card => card.addEventListener('click', () => { if (activeCascadeMode === 'cp') tempRoleCP = card.dataset.rname; else tempRoleSP = card.dataset.rname; renderCascadeRoles(); }));
}
document.getElementById('btnSaveRoles').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  if (!tempPositions[tempPosCode]) tempPositions[tempPosCode] = 'Natural';
  p.posCode = tempPosCode; p.positions = { ...tempPositions }; p.roleCP = tempRoleCP; p.roleSP = tempRoleSP;
  p.history.unshift({ date: TODAY, type: 'stat', category: 'Ajuste Táctico CP/SP', summary: `Posición: ${getPosObj(tempPosCode).short} • CP: ${tempRoleCP} • SP: ${tempRoleSP}`, note: 'Actualización de rol' });
  saveState(); closeModal('roleSelectorModal'); renderPlayerCard(); showToast('Posición y roles actualizados');
});

function saveMedicalAndEmergency() {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  const prev = p.medical.status;
  const playerPhoneEl = document.getElementById('edEmPlayerPhone');
  if (playerPhoneEl) p.phone = playerPhoneEl.value.trim();
  p.emergency = { name: document.getElementById('edEmName').value.trim(), relation: document.getElementById('edEmRel').value.trim(), phone: document.getElementById('edEmPhone').value.trim(), notes: document.getElementById('edEmNotes').value.trim() };
  const ns = document.getElementById('edMedStatus').value, dv = document.getElementById('edMedDate').value || TODAY, notes = document.getElementById('edMedNotes').value.trim();
  p.medical = { status: ns, blood: document.getElementById('edMedBlood').value.trim(), allergies: document.getElementById('edMedAllergies').value.trim(), lastCheck: dv, notes };
  p.history.unshift({ date: dv, type: 'med', category: 'Datos de Emergencias', summary: `Estado: ${prev !== ns ? prev + ' → ' + ns : ns}`, note: notes });
  activeEmergencySubTab = 'plaque';
  saveState(); renderPlayerCard(); showToast('Datos de emergencias guardados');
}

document.getElementById('btnEditStatsModal').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  document.getElementById('statsDateInput').value = TODAY; document.getElementById('statsNoteInput').value = '';
  const renderEditCol = (cat, title) => `<div><div class="attr-head">${title}</div>${Object.entries(p.stats[cat]).map(([k, v]) => `<div class="attr-line" style="padding:3px 0;"><span class="attr-n">${escapeHtml(k)}</span><input type="number" min="0" max="20" class="input-control tabular stat-edit-inp" data-cat="${cat}" data-key="${escapeHtml(k)}" value="${v}" style="width:54px; padding:3px 6px; text-align:center;" /></div>`).join('')}</div>`;
  document.getElementById('editStatsGrid').innerHTML = renderEditCol('tecnico', 'Técnico') + renderEditCol('mental', 'Mental') + renderEditCol('fisico', 'Físico');
  openModal('editStatsModal');
});
document.getElementById('btnSaveStats').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  const dateVal = document.getElementById('statsDateInput').value || TODAY, note = document.getElementById('statsNoteInput').value.trim(), diffs = [];
  document.querySelectorAll('.stat-edit-inp').forEach(inp => { const cat = inp.dataset.cat, key = inp.dataset.key, parsed = parseInt(inp.value, 10), nv = isNaN(parsed) ? 0 : Math.min(20, Math.max(0, parsed)); if (nv !== p.stats[cat][key]) { diffs.push(`${key}: ${p.stats[cat][key]} → ${nv}`); p.stats[cat][key] = nv; } });
  if (!diffs.length) { closeModal('editStatsModal'); return showToast('Sin cambios'); }
  p.history.unshift({ date: dateVal, type: 'stat', category: 'Modificación de Stats', summary: diffs.join(', '), note: note || 'Ajuste manual' });
  saveState(); closeModal('editStatsModal'); renderPlayerCard(); showToast(`Stats actualizados (${dateVal})`);
});

let activePhysicalProtocol = 'force_platform';

function addExtraTestRow(name = '', value = '', unit = '') {
  const row = document.createElement('div'); row.className = 'extra-test-row';
  row.innerHTML = `<input type="text" class="input-control ext-name" placeholder="Nombre (ej. Test Cooper)" value="${escapeHtml(name)}" /><input type="text" class="input-control ext-val tabular" placeholder="Resultado" value="${escapeHtml(value)}" /><input type="text" class="input-control ext-unit" placeholder="Unidad" value="${escapeHtml(unit)}" /><button type="button" class="btn btn-icon-del" onclick="this.parentElement.remove()">&times;</button>`;
  document.getElementById('extraTestsContainer').appendChild(row);
}
document.getElementById('btnAddExtraTestRow').addEventListener('click', () => addExtraTestRow());

function switchPhysicalTestProtocol(protoKey) {
  const valid = PHYSICAL_EVAL_PROTOCOLS.some(p => p.key === protoKey) ? protoKey : 'force_platform';
  activePhysicalProtocol = valid;
  const meta = PHYSICAL_EVAL_PROTOCOLS.find(p => p.key === valid) || PHYSICAL_EVAL_PROTOCOLS[0];
  document.getElementById('ltProtocolBadge').textContent = meta.group;
  document.querySelectorAll('[data-ptproto]').forEach(btn => btn.classList.toggle('active', btn.dataset.ptproto === valid));
  document.querySelectorAll('.pt-proto-panel').forEach(pnl => { pnl.style.display = pnl.id === 'ptPanel_' + valid ? 'flex' : 'none'; });
  updatePhysicalTestLivePreview();
}
document.querySelectorAll('[data-ptproto]').forEach(btn => btn.addEventListener('click', () => switchPhysicalTestProtocol(btn.dataset.ptproto)));

function readPhysicalModalNumber(id) {
  const el = document.getElementById(id);
  if (!el) return 0;
  const v = parseFloat(el.value);
  return isNaN(v) ? 0 : v;
}

function getSelectedModalPlayerMass() {
  const mInp = readPhysicalModalNumber('testMassKg');
  if (mInp > 0) return mInp;
  const pid = Number(document.getElementById('testPlayerSelect')?.value);
  const pl = appState.squad.find(x => x.id === pid);
  return pl?.weight || 75;
}

function renderStatusToneClass(status) {
  if (status === 'Alerta' || status === 'Déficit de Fuerza' || status === 'Déficit de Velocidad') return status === 'Alerta' ? 'text-danger' : 'text-gold';
  if (status === 'Precaución') return 'text-gold';
  return 'text-success';
}

function updatePhysicalTestLivePreview() {
  const box = document.getElementById('ptLiveCalcPreview');
  if (!box) return;
  const massKg = getSelectedModalPlayerMass();
  const pid = Number(document.getElementById('testPlayerSelect')?.value);
  const pl = appState.squad.find(x => x.id === pid);

  if (activePhysicalProtocol === 'force_platform') {
    const m = calcForcePlatformMetrics({
      cmjFlightS: readPhysicalModalNumber('fpCmjFlight'),
      cmjHeightCm: readPhysicalModalNumber('fpCmjHeight'),
      cmjContrTimeS: readPhysicalModalNumber('fpCmjContr'),
      rfdDirect: readPhysicalModalNumber('fpRfdDirect'),
      rfdDeltaF: readPhysicalModalNumber('fpRfdDf'),
      rfdDeltaMs: readPhysicalModalNumber('fpRfdDt'),
      excLeftN: readPhysicalModalNumber('fpExcL'),
      excRightN: readPhysicalModalNumber('fpExcR'),
      concLeftN: readPhysicalModalNumber('fpConcL'),
      concRightN: readPhysicalModalNumber('fpConcR'),
      djDropCm: readPhysicalModalNumber('fpDjDrop'),
      djContactS: readPhysicalModalNumber('fpDjContact'),
      djFlightS: readPhysicalModalNumber('fpDjFlight'),
      djHeightCm: readPhysicalModalNumber('fpDjHeight')
    });
    const chips = [];
    if (m.cmjHeightCm > 0) chips.push(`CMJ: <strong class="mono">${m.cmjHeightCm} cm</strong> (Tv ${m.cmjFlightS}s)`);
    if (m.rsiMod > 0) chips.push(`RSI-mod: <strong class="mono text-royal">${m.rsiMod}</strong>`);
    if (m.rfdNs > 0) chips.push(`RFD: <strong class="mono">${m.rfdNs} N/s</strong>`);
    if (m.excLeftN > 0 && m.excRightN > 0) chips.push(`Asim Exc: <strong class="mono ${m.excAsymPct > 15 ? 'text-danger' : m.excAsymPct >= 10 ? 'text-gold' : 'text-success'}">${m.excAsymPct}% (${m.excDom})</strong>`);
    if (m.concLeftN > 0 && m.concRightN > 0) chips.push(`Asim Conc: <strong class="mono ${m.concAsymPct > 15 ? 'text-danger' : m.concAsymPct >= 10 ? 'text-gold' : 'text-success'}">${m.concAsymPct}% (${m.concDom})</strong>`);
    if (m.djHeightCm > 0 || m.djRsi > 0) chips.push(`DJ${m.djDropCm ? ' ' + m.djDropCm + 'cm' : ''}: <strong class="mono">${m.djHeightCm || '-'} cm</strong> · Tc ${m.djContactS || '-'}s · RSI <strong class="mono text-royal">${m.djRsi || '-'}</strong>`);
    box.innerHTML = chips.length
      ? `<div class="flex-between" style="flex-wrap:wrap; gap:8px;"><div>${chips.join(' &nbsp;•&nbsp; ')}</div><span class="${renderStatusToneClass(m.status)}"><strong>${m.status}</strong></span></div>`
      : `<div class="hint-text">Ingresa valores de CMJ y/o Drop Jump para calcular automáticamente Altura, RSI-mod, RFD y asimetrías excéntrica/concéntrica.</div>`;
  } else if (activePhysicalProtocol === 'fv_sprint') {
    const m = calcFvSprintMetrics({
      massKg,
      heightCm: pl?.height || 178,
      t10: readPhysicalModalNumber('fvT10'),
      t20: readPhysicalModalNumber('fvT20'),
      t30: readPhysicalModalNumber('fvT30'),
      vmaxDirect: readPhysicalModalNumber('fvVmaxDirect')
    });
    if (!m) {
      box.innerHTML = `<div class="hint-text">Ingresa tiempos crecientes de <strong>10 m, 20 m y 30 m</strong> (ej. 1.76 / 2.98 / 4.10 s) para calcular el Perfil Fuerza-Velocidad (Morin-Samozino).</div>`;
    } else {
      const toneCls = m.deficit === 'Equilibrado' ? 'text-success' : 'text-gold';
      box.innerHTML = `<div style="display:flex; flex-direction:column; gap:5px;">
        <div class="flex-between" style="flex-wrap:wrap; gap:8px;">
          <div>F0: <strong class="mono">${m.f0N} N</strong> (<strong class="mono">${m.f0Rel} N/kg</strong>) • V0: <strong class="mono text-royal">${m.v0} m/s</strong> • Pmax: <strong class="mono">${m.pmaxW} W</strong> (${m.pmaxRel} W/kg) • SFV: <strong class="mono">${m.sfv}</strong> (${m.fvImbPct}% ópt.)</div>
          <span class="${toneCls}"><strong>${escapeHtml(m.deficit)}</strong></span>
        </div>
        <div class="hint-text">Tramos: 0–10m <strong>${m.v010} m/s</strong> · 10–20m <strong>${m.v1020} m/s</strong> · 20–30m <strong>${m.v2030} m/s</strong> · τ=${m.tau}s — ${escapeHtml(m.recommendation)}</div>
      </div>`;
    }
  } else if (activePhysicalProtocol === 'nordbord') {
    const m = calcNordBordMetrics({
      massKg,
      leftN: readPhysicalModalNumber('nbLeftN'),
      rightN: readPhysicalModalNumber('nbRightN')
    });
    if (!m) {
      box.innerHTML = `<div class="hint-text">Ingresa la fuerza excéntrica izquierda y derecha (N) en Nordic Hamstring para calcular fuerza relativa, asimetría y riesgo preventivo (&gt;337–400 N, asim &lt;10–15%).</div>`;
    } else {
      box.innerHTML = `<div style="display:flex; flex-direction:column; gap:4px;">
        <div class="flex-between" style="flex-wrap:wrap; gap:8px;">
          <div>Izq: <strong class="mono">${m.leftN} N</strong> (${m.relLeft} N/kg) • Der: <strong class="mono">${m.rightN} N</strong> (${m.relRight} N/kg) • Prom: <strong class="mono">${m.avgN} N</strong> • Asimetría: <strong class="mono ${m.asymPct > 15 ? 'text-danger' : m.asymPct >= 10 ? 'text-gold' : 'text-success'}">${m.asymPct}%${m.domSide ? ' (' + m.domSide + ')' : ''}</strong></div>
          <span class="${renderStatusToneClass(m.status)}"><strong>${m.status}</strong></span>
        </div>
        <div class="hint-text">${escapeHtml(m.interpretation)}</div>
      </div>`;
    }
  } else if (activePhysicalProtocol === 'forceframe') {
    const m = calcForceFrameMetrics({
      massKg,
      ad45L: readPhysicalModalNumber('ff45AdL'), ad45R: readPhysicalModalNumber('ff45AdR'),
      ab45L: readPhysicalModalNumber('ff45AbL'), ab45R: readPhysicalModalNumber('ff45AbR'),
      ad60L: readPhysicalModalNumber('ff60AdL'), ad60R: readPhysicalModalNumber('ff60AdR'),
      ab60L: readPhysicalModalNumber('ff60AbL'), ab60R: readPhysicalModalNumber('ff60AbR')
    });
    if (!m) {
      box.innerHTML = `<div class="hint-text">Ingresa fuerzas isométricas de Aductores y Abductores en 45° y/o 60° (N) para calcular Ratios Ad/Ab (ref ≥0.90) y asimetrías de cadera.</div>`;
    } else {
      const lines = [];
      if (m.deg45) lines.push(`<strong>45°:</strong> Ratio Ad/Ab <strong class="mono text-royal">${m.deg45.ratioAvg || '-'}</strong> (I:${m.deg45.ratioL || '-'} / D:${m.deg45.ratioR || '-'}) • Asim Ad <strong class="mono">${m.deg45.adAsymPct}%</strong> • Asim Ab <strong class="mono">${m.deg45.abAsymPct}%</strong> • Ad Rel ${m.deg45.adRel} N/kg`);
      if (m.deg60) lines.push(`<strong>60°:</strong> Ratio Ad/Ab <strong class="mono text-royal">${m.deg60.ratioAvg || '-'}</strong> (I:${m.deg60.ratioL || '-'} / D:${m.deg60.ratioR || '-'}) • Asim Ad <strong class="mono">${m.deg60.adAsymPct}%</strong> • Asim Ab <strong class="mono">${m.deg60.abAsymPct}%</strong> • Ad Rel ${m.deg60.adRel} N/kg`);
      box.innerHTML = `<div style="display:flex; flex-direction:column; gap:4px;">
        <div class="flex-between" style="flex-wrap:wrap; gap:8px;"><div>${lines.join('<br/>')}</div><span class="${renderStatusToneClass(m.status)}"><strong>${m.status}</strong></span></div>
        <div class="hint-text">${escapeHtml(m.interpretation)}</div>
      </div>`;
    }
  } else if (activePhysicalProtocol === 'wblt_ankle') {
    const m = calcWbltAnkleMetrics({
      cmL: readPhysicalModalNumber('wbCmL'), cmR: readPhysicalModalNumber('wbCmR'),
      degL: readPhysicalModalNumber('wbDegL'), degR: readPhysicalModalNumber('wbDegR')
    });
    if (!m) {
      box.innerHTML = `<div class="hint-text">Ingresa distancia (cm) y/o ángulo tibial (°) de WBLT para evaluar dorsiflexión y detectar bandera roja (&gt;1.5–2 cm o &gt;4°).</div>`;
    } else {
      box.innerHTML = `<div style="display:flex; flex-direction:column; gap:4px;">
        <div class="flex-between" style="flex-wrap:wrap; gap:8px;">
          <div>Izq: <strong class="mono">${m.cmL} cm</strong> (${m.degL}°${m.estDeg ? ' est.' : ''}) • Der: <strong class="mono">${m.cmR} cm</strong> (${m.degR}°${m.estDeg ? ' est.' : ''}) • Dif: <strong class="mono ${m.diffCm > 1.5 || m.diffDeg > 4 ? 'text-danger' : 'text-success'}">${m.diffCm} cm / ${m.diffDeg}°</strong></div>
          <span class="${renderStatusToneClass(m.status)}"><strong>${m.status === 'Alerta' ? 'Bandera Roja' : m.status}</strong></span>
        </div>
        <div class="hint-text">${escapeHtml(m.interpretation)}</div>
      </div>`;
    }
  } else if (activePhysicalProtocol === 'hip_mobility') {
    const m = calcHipMobilityMetrics({
      riL: readPhysicalModalNumber('hipRiL'), riR: readPhysicalModalNumber('hipRiR'),
      reL: readPhysicalModalNumber('hipReL'), reR: readPhysicalModalNumber('hipReR'),
      psoasL: document.getElementById('hipPsoasL')?.value ?? '', psoasR: document.getElementById('hipPsoasR')?.value ?? '',
      rfL: readPhysicalModalNumber('hipRfL'), rfR: readPhysicalModalNumber('hipRfR'),
      bkfoL: readPhysicalModalNumber('hipBkfoL'), bkfoR: readPhysicalModalNumber('hipBkfoR')
    });
    if (!m) {
      box.innerHTML = `<div class="hint-text">Ingresa Rotaciones RI/RE (°), Test de Thomas Modificado y/o BKFO (cm) para obtener TROM, simetría y alertas de pubalgia / FAI.</div>`;
    } else {
      const lines = [];
      if (m.rot) lines.push(`<strong>RI/RE:</strong> Izq ${m.rot.riL || '-'}°/${m.rot.reL || '-'}° (TROM ${m.rot.tromL || '-'}°) • Der ${m.rot.riR || '-'}°/${m.rot.reR || '-'}° (TROM ${m.rot.tromR || '-'}°) • ΔRI <strong class="mono">${m.rot.riDiff}°</strong>`);
      if (m.thomas) lines.push(`<strong>Thomas:</strong> Psoas I:${m.thomas.psoasL !== null ? m.thomas.psoasL + '°' : '-'} / D:${m.thomas.psoasR !== null ? m.thomas.psoasR + '°' : '-'} • Recto Fem. I:${m.thomas.rfL || '-'}° / D:${m.thomas.rfR || '-'}°`);
      if (m.bkfo) lines.push(`<strong>BKFO:</strong> Izq <strong class="mono">${m.bkfo.leftCm || '-'} cm</strong> • Der <strong class="mono">${m.bkfo.rightCm || '-'} cm</strong> • Δ <strong class="mono">${m.bkfo.diffCm} cm</strong>`);
      box.innerHTML = `<div style="display:flex; flex-direction:column; gap:4px;">
        <div class="flex-between" style="flex-wrap:wrap; gap:8px;"><div>${lines.join('<br/>')}</div><span class="${renderStatusToneClass(m.status)}"><strong>${m.status}</strong></span></div>
        <div class="hint-text">${escapeHtml(m.interpretation)}</div>
      </div>`;
    }
  } else if (activePhysicalProtocol === 'hamstring_ext') {
    const m = calcHamstringExtMetrics({
      akeL: document.getElementById('hmAkeL')?.value ?? '', akeR: document.getElementById('hmAkeR')?.value ?? '',
      slrL: readPhysicalModalNumber('hmSlrL'), slrR: readPhysicalModalNumber('hmSlrR')
    });
    if (!m) {
      box.innerHTML = `<div class="hint-text">Ingresa AKE 90-90 (ángulo faltante para 0°) y/o SLR (°) para calcular extensión real (180° − faltante) y simetría bilateral.</div>`;
    } else {
      const lines = [];
      if (m.ake) lines.push(`<strong>AKE (90-90):</strong> Faltante I:${m.ake.deficitL !== null ? m.ake.deficitL + '°' : '-'} (Ext ${m.ake.extL || '-'}°) • D:${m.ake.deficitR !== null ? m.ake.deficitR + '°' : '-'} (Ext ${m.ake.extR || '-'}°) • Δ <strong class="mono">${m.ake.diff}°</strong>`);
      if (m.slr) lines.push(`<strong>SLR Pasivo:</strong> Izq <strong class="mono">${m.slr.leftDeg || '-'}°</strong> • Der <strong class="mono">${m.slr.rightDeg || '-'}°</strong> • Δ <strong class="mono">${m.slr.diff}°</strong>`);
      box.innerHTML = `<div style="display:flex; flex-direction:column; gap:4px;">
        <div class="flex-between" style="flex-wrap:wrap; gap:8px;"><div>${lines.join('<br/>')}</div><span class="${renderStatusToneClass(m.status)}"><strong>${m.status}</strong></span></div>
        <div class="hint-text">${escapeHtml(m.interpretation)}</div>
      </div>`;
    }
  } else if (activePhysicalProtocol === 'thoracic_mob') {
    const m = calcThoracicMobMetrics({
      leftDeg: readPhysicalModalNumber('thLeftDeg'),
      rightDeg: readPhysicalModalNumber('thRightDeg')
    });
    if (!m) {
      box.innerHTML = `<div class="hint-text">Ingresa rotación torácica izquierda y derecha (° en T1–T2) para evaluar cadena cruzada (ref 45°–50° por lado, Δ &lt; 5°).</div>`;
    } else {
      box.innerHTML = `<div style="display:flex; flex-direction:column; gap:4px;">
        <div class="flex-between" style="flex-wrap:wrap; gap:8px;">
          <div>Izq: <strong class="mono">${m.leftDeg}°</strong> • Der: <strong class="mono">${m.rightDeg}°</strong> • Prom: <strong class="mono">${m.avgDeg}°</strong> • Dif: <strong class="mono ${m.diffDeg >= 5 ? 'text-gold' : 'text-success'}">${m.diffDeg}°</strong></div>
          <span class="${renderStatusToneClass(m.status)}"><strong>${m.status}</strong></span>
        </div>
        <div class="hint-text">${escapeHtml(m.interpretation)}</div>
      </div>`;
    }
  } else {
    const s30 = readPhysicalModalNumber('testSprint'), yy = readPhysicalModalNumber('testYoyo'), cmj = readPhysicalModalNumber('testCmj'), ag = readPhysicalModalNumber('testAgility'), fat = readPhysicalModalNumber('testFat');
    const items = [];
    if (s30) items.push(`30m: <strong class="mono">${s30}s</strong> (${(30 / s30).toFixed(2)} m/s)`);
    if (yy) items.push(`Yo-Yo: <strong class="mono">Nv ${yy}</strong>`);
    if (cmj) items.push(`CMJ: <strong class="mono">${cmj} cm</strong>`);
    if (ag) items.push(`T-Test: <strong class="mono">${ag}s</strong>`);
    if (fat) items.push(`Grasa: <strong class="mono">${fat}%</strong>`);
    box.innerHTML = items.length ? `<div>${items.join(' &nbsp;•&nbsp; ')}</div>` : `<div class="hint-text">Registra uno o más valores de la batería física estándar o pruebas personalizadas adicionales.</div>`;
  }
}

document.querySelectorAll('.pt-calc-inp').forEach(inp => inp.addEventListener('input', updatePhysicalTestLivePreview));
document.getElementById('testMassKg').addEventListener('input', updatePhysicalTestLivePreview);
document.getElementById('testPlayerSelect').addEventListener('change', () => {
  const pid = Number(document.getElementById('testPlayerSelect').value);
  const pl = appState.squad.find(x => x.id === pid);
  if (pl && pl.weight) document.getElementById('testMassKg').value = pl.weight;
  updatePhysicalTestLivePreview();
});

function clearPhysicalTestInputs() {
  [
    'fpCmjFlight', 'fpCmjHeight', 'fpCmjContr', 'fpRfdDirect', 'fpRfdDf', 'fpRfdDt',
    'fpExcL', 'fpExcR', 'fpConcL', 'fpConcR', 'fpDjDrop', 'fpDjContact', 'fpDjFlight', 'fpDjHeight',
    'fvT10', 'fvT20', 'fvT30', 'fvVmaxDirect',
    'nbLeftN', 'nbRightN',
    'ff45AdL', 'ff45AdR', 'ff45AbL', 'ff45AbR', 'ff60AdL', 'ff60AdR', 'ff60AbL', 'ff60AbR',
    'wbCmL', 'wbCmR', 'wbDegL', 'wbDegR',
    'hipRiL', 'hipRiR', 'hipReL', 'hipReR', 'hipPsoasL', 'hipPsoasR', 'hipRfL', 'hipRfR', 'hipBkfoL', 'hipBkfoR',
    'hmAkeL', 'hmAkeR', 'hmSlrL', 'hmSlrR',
    'thLeftDeg', 'thRightDeg',
    'testSprint', 'testYoyo', 'testCmj', 'testAgility', 'testFat'
  ].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
}

function openLogTest(playerId = null, defaultDate = null, defaultNote = '', defaultProtocol = null, focusFieldId = '') {
  if (!requireEditPermission()) return;
  const pSel = document.getElementById('testPlayerSelect');
  if (appState.squad.length) {
    pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join('');
    const targetPid = playerId || activePlayerId || selectedMedPlayerId || appState.squad[0]?.id;
    if (targetPid) pSel.value = targetPid;
    const selPl = appState.squad.find(x => x.id === Number(pSel.value));
    document.getElementById('testMassKg').value = selPl?.weight || 75;
  } else {
    pSel.innerHTML = `<option value="">Sin jugadores (Modo Calculadora)</option>`;
    document.getElementById('testMassKg').value = 75;
  }
  document.getElementById('testDateInput').value = defaultDate || selectedMedDate || TODAY;
  document.getElementById('testEvalInput').value = getActiveUser()?.fullName || 'Franco R. López';
  document.getElementById('testNoteInput').value = defaultNote || '';
  clearPhysicalTestInputs();
  document.getElementById('extraTestsContainer').innerHTML = '';
  addExtraTestRow();
  const proto = defaultProtocol || (defaultNote ? detectPhysicalProtocolFromName(defaultNote) : 'force_platform');
  switchPhysicalTestProtocol(proto);
  openModal('logTestModal');
  const resolvedFocus = focusFieldId || (proto === 'standard' && defaultNote ? detectStandardFieldFocusFromName(defaultNote) : '');
  if (resolvedFocus) {
    setTimeout(() => {
      const inp = document.getElementById(resolvedFocus);
      if (inp) { inp.focus(); inp.select?.(); }
    }, 60);
  }
}
document.getElementById('btnLogTestModal').addEventListener('click', () => openLogTest(activePlayerId));

document.getElementById('btnSaveTest').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const targetPid = Number(document.getElementById('testPlayerSelect').value) || activePlayerId;
  const p = appState.squad.find(x => x.id === targetPid);
  if (!p) return showToast('Agrega al menos un jugador en Plantilla para guardar esta evaluación');
  const dateVal = document.getElementById('testDateInput').value || TODAY;
  const evaluator = document.getElementById('testEvalInput').value.trim() || 'Cuerpo Técnico';
  const notes = document.getElementById('testNoteInput').value.trim();
  const massKg = getSelectedModalPlayerMass();
  const protoMeta = PHYSICAL_EVAL_PROTOCOLS.find(x => x.key === activePhysicalProtocol) || PHYSICAL_EVAL_PROTOCOLS[PHYSICAL_EVAL_PROTOCOLS.length - 1];
  const isStaffOnlyProto = Boolean(protoMeta.staffOnly);

  const testObj = {
    id: 'pt_' + Date.now(),
    date: dateVal,
    evaluator,
    category: activePhysicalProtocol,
    protocolLabel: protoMeta.shortName,
    staffOnly: isStaffOnlyProto,
    sprint30: 0, yoyo: 0, cmj: 0, agility: 0, fat: 0,
    extras: [],
    notes,
    summaryLine: ''
  };

  if (activePhysicalProtocol === 'force_platform') {
    const m = calcForcePlatformMetrics({
      cmjFlightS: readPhysicalModalNumber('fpCmjFlight'),
      cmjHeightCm: readPhysicalModalNumber('fpCmjHeight'),
      cmjContrTimeS: readPhysicalModalNumber('fpCmjContr'),
      rfdDirect: readPhysicalModalNumber('fpRfdDirect'),
      rfdDeltaF: readPhysicalModalNumber('fpRfdDf'),
      rfdDeltaMs: readPhysicalModalNumber('fpRfdDt'),
      excLeftN: readPhysicalModalNumber('fpExcL'),
      excRightN: readPhysicalModalNumber('fpExcR'),
      concLeftN: readPhysicalModalNumber('fpConcL'),
      concRightN: readPhysicalModalNumber('fpConcR'),
      djDropCm: readPhysicalModalNumber('fpDjDrop'),
      djContactS: readPhysicalModalNumber('fpDjContact'),
      djFlightS: readPhysicalModalNumber('fpDjFlight'),
      djHeightCm: readPhysicalModalNumber('fpDjHeight')
    });
    if (!m.cmjHeightCm && !m.djHeightCm && !m.rfdNs && !m.excLeftN && !m.concLeftN) {
      return showToast('Ingresa al menos una medición de CMJ o Drop Jump');
    }
    testObj.forcePlatform = m;
    if (m.cmjHeightCm) testObj.cmj = m.cmjHeightCm;
    const parts = [];
    if (m.cmjHeightCm) parts.push(`CMJ ${m.cmjHeightCm}cm`);
    if (m.rsiMod) parts.push(`RSI-mod ${m.rsiMod}`);
    if (m.rfdNs) parts.push(`RFD ${m.rfdNs} N/s`);
    if (m.excLeftN && m.excRightN) parts.push(`Asim Exc ${m.excAsymPct}% (${m.excDom})`);
    if (m.concLeftN && m.concRightN) parts.push(`Asim Conc ${m.concAsymPct}% (${m.concDom})`);
    if (m.djRsi) parts.push(`DJ RSI ${m.djRsi} (Tc ${m.djContactS}s)`);
    testObj.summaryLine = parts.join(' • ');
  } else if (activePhysicalProtocol === 'fv_sprint') {
    const m = calcFvSprintMetrics({
      massKg,
      heightCm: p.height || 178,
      t10: readPhysicalModalNumber('fvT10'),
      t20: readPhysicalModalNumber('fvT20'),
      t30: readPhysicalModalNumber('fvT30'),
      vmaxDirect: readPhysicalModalNumber('fvVmaxDirect')
    });
    if (!m) return showToast('Ingresa tiempos válidos y crecientes en 10m, 20m y 30m');
    testObj.fvSprint = m;
    testObj.sprint30 = m.t30;
    testObj.summaryLine = `10m ${m.t10}s · 20m ${m.t20}s · 30m ${m.t30}s | F0 ${m.f0Rel} N/kg · V0 ${m.v0} m/s · Pmax ${m.pmaxRel} W/kg · ${m.deficit}`;
  } else if (activePhysicalProtocol === 'nordbord') {
    const m = calcNordBordMetrics({
      massKg,
      leftN: readPhysicalModalNumber('nbLeftN'),
      rightN: readPhysicalModalNumber('nbRightN')
    });
    if (!m) return showToast('Ingresa la fuerza excéntrica de al menos una pierna (N)');
    testObj.nordBord = m;
    testObj.summaryLine = `Izq ${m.leftN} N (${m.relLeft} N/kg) · Der ${m.rightN} N (${m.relRight} N/kg) · Prom ${m.avgN} N · Asim ${m.asymPct}%${m.domSide ? ' (' + m.domSide + ')' : ''}`;
  } else if (activePhysicalProtocol === 'forceframe') {
    const m = calcForceFrameMetrics({
      massKg,
      ad45L: readPhysicalModalNumber('ff45AdL'), ad45R: readPhysicalModalNumber('ff45AdR'),
      ab45L: readPhysicalModalNumber('ff45AbL'), ab45R: readPhysicalModalNumber('ff45AbR'),
      ad60L: readPhysicalModalNumber('ff60AdL'), ad60R: readPhysicalModalNumber('ff60AdR'),
      ab60L: readPhysicalModalNumber('ff60AbL'), ab60R: readPhysicalModalNumber('ff60AbR')
    });
    if (!m) return showToast('Ingresa valores de ForceFrame en 45° y/o 60°');
    testObj.forceFrame = m;
    const parts = [];
    if (m.deg45) parts.push(`45° Ad/Ab ${m.deg45.ratioAvg || '-'} (Asim Ad ${m.deg45.adAsymPct}%)`);
    if (m.deg60) parts.push(`60° Ad/Ab ${m.deg60.ratioAvg || '-'} (Asim Ad ${m.deg60.adAsymPct}%)`);
    testObj.summaryLine = parts.join(' | ');
  } else if (activePhysicalProtocol === 'wblt_ankle') {
    const m = calcWbltAnkleMetrics({
      cmL: readPhysicalModalNumber('wbCmL'), cmR: readPhysicalModalNumber('wbCmR'),
      degL: readPhysicalModalNumber('wbDegL'), degR: readPhysicalModalNumber('wbDegR')
    });
    if (!m) return showToast('Ingresa distancia (cm) o ángulo (°) de WBLT');
    testObj.wbltAnkle = m;
    testObj.summaryLine = `Izq ${m.cmL} cm (${m.degL}°) · Der ${m.cmR} cm (${m.degR}°) · Δ ${m.diffCm} cm / ${m.diffDeg}°`;
  } else if (activePhysicalProtocol === 'hip_mobility') {
    const m = calcHipMobilityMetrics({
      riL: readPhysicalModalNumber('hipRiL'), riR: readPhysicalModalNumber('hipRiR'),
      reL: readPhysicalModalNumber('hipReL'), reR: readPhysicalModalNumber('hipReR'),
      psoasL: document.getElementById('hipPsoasL')?.value ?? '', psoasR: document.getElementById('hipPsoasR')?.value ?? '',
      rfL: readPhysicalModalNumber('hipRfL'), rfR: readPhysicalModalNumber('hipRfR'),
      bkfoL: readPhysicalModalNumber('hipBkfoL'), bkfoR: readPhysicalModalNumber('hipBkfoR')
    });
    if (!m) return showToast('Ingresa al menos una prueba de cadera (RI/RE, Thomas o BKFO)');
    testObj.hipMobility = m;
    const parts = [];
    if (m.rot) parts.push(`RI/RE I:${m.rot.riL || '-'}°/${m.rot.reL || '-'}° D:${m.rot.riR || '-'}°/${m.rot.reR || '-'}° (TROM ${m.rot.tromL || '-'}°/${m.rot.tromR || '-'}°)`);
    if (m.thomas) parts.push(`Thomas Psoas I:${m.thomas.psoasL !== null ? m.thomas.psoasL + '°' : '-'}/D:${m.thomas.psoasR !== null ? m.thomas.psoasR + '°' : '-'} · RF I:${m.thomas.rfL || '-'}°/D:${m.thomas.rfR || '-'}°`);
    if (m.bkfo) parts.push(`BKFO I:${m.bkfo.leftCm || '-'}cm / D:${m.bkfo.rightCm || '-'}cm (Δ ${m.bkfo.diffCm}cm)`);
    testObj.summaryLine = parts.join(' | ');
  } else if (activePhysicalProtocol === 'hamstring_ext') {
    const m = calcHamstringExtMetrics({
      akeL: document.getElementById('hmAkeL')?.value ?? '', akeR: document.getElementById('hmAkeR')?.value ?? '',
      slrL: readPhysicalModalNumber('hmSlrL'), slrR: readPhysicalModalNumber('hmSlrR')
    });
    if (!m) return showToast('Ingresa valores de AKE (90-90) y/o SLR');
    testObj.hamstringExt = m;
    const parts = [];
    if (m.ake) parts.push(`AKE Faltante I:${m.ake.deficitL !== null ? m.ake.deficitL + '°' : '-'} (${m.ake.extL || '-'}°) / D:${m.ake.deficitR !== null ? m.ake.deficitR + '°' : '-'} (${m.ake.extR || '-'}°) · Δ ${m.ake.diff}°`);
    if (m.slr) parts.push(`SLR I:${m.slr.leftDeg || '-'}° / D:${m.slr.rightDeg || '-'}° (Δ ${m.slr.diff}°)`);
    testObj.summaryLine = parts.join(' | ');
  } else if (activePhysicalProtocol === 'thoracic_mob') {
    const m = calcThoracicMobMetrics({
      leftDeg: readPhysicalModalNumber('thLeftDeg'),
      rightDeg: readPhysicalModalNumber('thRightDeg')
    });
    if (!m) return showToast('Ingresa los grados de rotación torácica izquierda y/o derecha');
    testObj.thoracicMob = m;
    testObj.summaryLine = `Izq ${m.leftDeg}° · Der ${m.rightDeg}° · Prom ${m.avgDeg}° · Δ ${m.diffDeg}°`;
  } else {
    const extras = [];
    document.querySelectorAll('.extra-test-row').forEach(row => {
      const name = row.querySelector('.ext-name').value.trim();
      const value = row.querySelector('.ext-val').value.trim();
      const unit = row.querySelector('.ext-unit').value.trim();
      if (name && value) extras.push({ name, value, unit });
    });
    testObj.sprint30 = readPhysicalModalNumber('testSprint');
    testObj.yoyo = readPhysicalModalNumber('testYoyo');
    testObj.cmj = readPhysicalModalNumber('testCmj');
    testObj.agility = readPhysicalModalNumber('testAgility');
    testObj.fat = readPhysicalModalNumber('testFat');
    testObj.extras = extras;
    testObj.summaryLine = formatPhysicalTestSummary(testObj);
    if (!testObj.sprint30 && !testObj.yoyo && !testObj.cmj && !testObj.agility && !testObj.fat && !extras.length) {
      return showToast('Ingresa al menos una medición física');
    }
    const filledNames = [];
    if (testObj.sprint30 > 0) filledNames.push('Velocidad 30m');
    if (testObj.yoyo > 0) filledNames.push('Resistencia (Test Yo-Yo)');
    if (testObj.cmj > 0) filledNames.push('Salto Vertical (CMJ)');
    if (testObj.agility > 0) filledNames.push('Agilidad (T-Test)');
    if (testObj.fat > 0) filledNames.push('% Grasa Corporal');
    extras.forEach(e => filledNames.push(e.name));
    testObj.protocolLabel = filledNames.length === 1 ? filledNames[0] : 'Pruebas Físicas';
  }

  p.physicalTests.unshift(testObj);
  p.history.unshift({
    date: dateVal,
    type: isStaffOnlyProto ? 'med' : 'test',
    staffOnly: isStaffOnlyProto,
    category: testObj.protocolLabel,
    summary: testObj.summaryLine || 'Evaluación registrada',
    note: testObj.notes || `Evaluado por ${evaluator}`
  });
  saveState();
  closeModal('logTestModal');
  if (document.getElementById('playerCardView').style.display === 'flex' && activePlayerId === p.id) renderPlayerCard();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  showToast(`${testObj.protocolLabel} guardada para ${p.name}${isStaffOnlyProto ? ' (Solo Cuerpo Técnico)' : ''}`);
});

function deletePhysicalTestResult(playerId, idx) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === playerId); if (!p || !Array.isArray(p.physicalTests)) return;
  p.physicalTests.splice(idx, 1);
  saveState();
  if (document.getElementById('playerCardView').style.display === 'flex' && activePlayerId === p.id) renderPlayerCard();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  showToast('Evaluación eliminada');
}

function getPhysicalResultStatusPillHtml(t) {
  if (!t) return '';
  if (t.category === 'fv_sprint' && t.fvSprint) {
    const def = t.fvSprint.deficit;
    const cls = def === 'Equilibrado' ? 'avail-ok' : 'avail-warn';
    return `<span class="avail-pill ${cls}">${escapeHtml(def)}</span>`;
  }
  const st = t.forcePlatform?.status || t.nordBord?.status || t.forceFrame?.status || t.wbltAnkle?.status || t.hipMobility?.status || t.hamstringExt?.status || t.thoracicMob?.status || '';
  if (!st) return `<span class="comp-pill">Registrado</span>`;
  const lbl = (t.category === 'wblt_ankle' && st === 'Alerta') ? 'Bandera Roja' : st;
  const cls = st === 'Alerta' ? 'avail-no' : st === 'Precaución' ? 'avail-warn' : 'avail-ok';
  return `<span class="avail-pill ${cls}">${escapeHtml(lbl)}</span>`;
}

function renderScheduledPhysicalTableHtml(list, player, canEdit = true, isClinical = false) {
  const pidArg = player ? player.id : 'null';
  const freqOpts = ['Única vez', 'Semanal', 'Quincenal', 'Mensual'];
  const getTargetBadge = (pt) => {
    if (pt.target === 'ALL') return `<span class="comp-pill">Grupal</span>`;
    const tp = appState.squad.find(x => Number(x.id) === Number(pt.target));
    return `<span class="match-type-badge type-analyzed" style="background:#7c3aed;border-color:#7c3aed;color:#fff;">${tp ? `#${tp.number} ${escapeHtml(tp.name.split(' ')[0])}` : 'Individual'}</span>`;
  };
  return `<div style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border);">
    <div class="hint-text" style="margin-bottom:6px; font-weight:700; color:var(--rm-navy); text-transform:uppercase; font-size:10.5px; letter-spacing:0.4px;">
      ${isClinical ? `Screening Clínico Programado (${list.length})` : `Pruebas Físicas Programadas (${list.length})`}
    </div>
    <div class="session-table-wrap">
      <table class="squad-table table-compact">
        <thead><tr><th>Prueba</th><th>Alcance</th><th>Frecuencia</th><th>Próxima Fecha</th><th></th></tr></thead>
        <tbody>${list.map(pt => `<tr>
          <td class="text-strong">${escapeHtml(pt.testName)}${isClinical ? ` <span class="match-type-badge type-analyzed" style="background:#0f172a;border-color:#0f172a;color:#f3d27a;font-size:9px;margin-left:4px;">Solo CT</span>` : ''}</td>
          <td>${getTargetBadge(pt)}</td>
          <td>${canEdit ? `<select class="input-control select-auto edit-only" style="padding:3px 6px; font-size:11px; height:auto;" onchange="setPhysicalTestFrequency('${pt.id}', this.value)">${freqOpts.map(f => `<option value="${f}" ${pt.frequency === f ? 'selected' : ''}>${f}</option>`).join('')}</select>` : `<span class="comp-pill">${escapeHtml(pt.frequency)}</span>`}</td>
          <td class="tabular text-xs">${escapeHtml(formatShortDateEs(pt.startDate))}</td>
          <td style="display:flex; gap:4px; align-items:center; justify-content:flex-end;">
            ${canEdit ? `<button type="button" class="btn btn-xs btn-primary edit-only" onclick="openLogTest(${pidArg}, '${pt.startDate}', '${escapeHtml(pt.testName)}', detectPhysicalProtocolFromName('${escapeHtml(pt.testName)}'))">Aplicar</button><button type="button" class="btn btn-icon-del edit-only" onclick="deleteScheduledPhysicalTest('${pt.id}')">&times;</button>` : ''}
          </td>
        </tr>`).join('') || `<tr><td colspan="5" class="empty-state" style="padding:10px;">${isClinical ? 'Sin screening clínico agendado. Usa Agendar en cualquiera de las 4 evaluaciones.' : 'Sin pruebas físicas agendadas. Usa Agendar o + Agendar Prueba.'}</td></tr>`}</tbody>
      </table>
    </div>
  </div>`;
}

function renderPhysicalEvalCardsHtml(player, dateIso, canEdit = true, includeScheduleTable = false) {
  const list = player ? (player.physicalTests || []).filter(t => !isStaffOnlyPhysicalEntry(t)) : [];
  const lastFpEntry = list.find(t => t.category === 'force_platform' && t.forcePlatform);
  const lastFvEntry = list.find(t => t.category === 'fv_sprint' && t.fvSprint);
  const lastNbEntry = list.find(t => t.category === 'nordbord' && t.nordBord);
  const lastFfEntry = list.find(t => t.category === 'forceframe' && t.forceFrame);
  const lastFp = lastFpEntry?.forcePlatform;
  const lastFv = lastFvEntry?.fvSprint;
  const lastNb = lastNbEntry?.nordBord;
  const lastFf = lastFfEntry?.forceFrame;

  const latestStd = (field) => list.find(t => (t.category || 'standard') === 'standard' && Number(t[field]) > 0);
  const lastS30 = latestStd('sprint30');
  const lastYo = latestStd('yoyo');
  const lastCmj = latestStd('cmj');
  const lastAg = latestStd('agility');
  const lastFat = latestStd('fat');

  const gFp = player ? gradePhysicalEntryForDt(lastFpEntry, 'Plataformas (CMJ / DJ)', '') : null;
  const gFv = player ? gradePhysicalEntryForDt(lastFvEntry, 'Perfil F-V (Sprints)', '') : null;
  const gNb = player ? gradePhysicalEntryForDt(lastNbEntry, 'NordBord (Isquios)', '') : null;
  const gFf = player ? gradePhysicalEntryForDt(lastFfEntry, 'ForceFrame (Cadera)', '') : null;
  const gS30 = player ? gradeSprint30ForDt(lastS30?.sprint30, lastS30?.date) : null;
  const gYo = player ? gradeYoYoForDt(lastYo?.yoyo, lastYo?.date) : null;
  const gCmj = player ? gradeCmjSimpleForDt(lastCmj?.cmj, lastCmj?.date) : null;
  const gAg = player ? gradeAgilityForDt(lastAg?.agility, lastAg?.date) : null;
  const gFat = player ? gradeFatForDt(lastFat?.fat, lastFat?.date) : null;

  const pidArg = player ? player.id : 'null';
  const targetArg = player ? player.id : `'ALL'`;

  const cards = [
    {
      key: 'force_platform',
      focusField: '',
      title: 'Plataformas (CMJ / DJ)',
      gradeObj: gFp,
      val: lastFp ? (lastFp.cmjHeightCm ? `${lastFp.cmjHeightCm} cm` : (lastFp.djRsi ? `DJ RSI ${lastFp.djRsi}` : 'Evaluado')) : (player ? 'Sin datos' : 'CMJ · DJ'),
      detail: lastFp
        ? `RSI-mod ${lastFp.rsiMod || '-'} • RFD ${lastFp.rfdNs ? lastFp.rfdNs + ' N/s' : '-'} • Asim E:${lastFp.excAsymPct}% C:${lastFp.concAsymPct}%`
        : 'Altura, RSI-mod, Tc, RFD y asimetrías E/C',
      schedName: 'Plataformas de Fuerza (CMJ / DJ)'
    },
    {
      key: 'fv_sprint',
      focusField: '',
      title: 'Perfil F-V (Sprints)',
      gradeObj: gFv,
      val: lastFv ? `${lastFv.t30}s (30m)` : (player ? 'Sin datos' : '10/20/30m'),
      detail: lastFv
        ? `F0 ${lastFv.f0Rel} N/kg • V0 ${lastFv.v0} m/s • Pmax ${lastFv.pmaxRel} W/kg`
        : 'Aceleración 10/20/30m · Déficit Fuerza vs Velocidad',
      schedName: 'Perfil Fuerza-Velocidad Horizontal (Sprints 10/20/30m)'
    },
    {
      key: 'nordbord',
      focusField: '',
      title: 'NordBord (Isquios)',
      gradeObj: gNb,
      val: lastNb ? `${lastNb.avgN} N` : (player ? 'Sin datos' : '>337–400 N'),
      detail: lastNb
        ? `I:${lastNb.leftN} / D:${lastNb.rightN} N (${lastNb.relAvg} N/kg) • Asim ${lastNb.asymPct}%`
        : 'Fuerza excéntrica · Asimetría <10–15%',
      schedName: 'NordBord (Isquiotibiales)'
    },
    {
      key: 'forceframe',
      focusField: '',
      title: 'ForceFrame (Cadera)',
      gradeObj: gFf,
      val: lastFf ? `Ad/Ab ${(lastFf.deg45?.ratioAvg || lastFf.deg60?.ratioAvg || '-')}` : (player ? 'Sin datos' : '45° / 60°'),
      detail: lastFf
        ? `${lastFf.deg45 ? `45° ${lastFf.deg45.ratioAvg} (${lastFf.deg45.adAsymPct}%)` : ''}${lastFf.deg45 && lastFf.deg60 ? ' · ' : ''}${lastFf.deg60 ? `60° ${lastFf.deg60.ratioAvg} (${lastFf.deg60.adAsymPct}%)` : ''}`
        : 'Aductores/Abductores · Prevención pubalgia',
      schedName: 'ForceFrame (Aductores/Abductores 45°/60°)'
    },
    {
      key: 'standard',
      focusField: 'testSprint',
      title: 'Velocidad 30m',
      gradeObj: gS30,
      val: lastS30 ? `${lastS30.sprint30}s` : (player ? 'Sin datos' : '≤ 4.05–4.30s'),
      detail: lastS30 ? `${gS30.meaning}` : 'Sprint lineal 30 metros · Ref: ≤ 4.05s Excelente',
      schedName: 'Velocidad 30m'
    },
    {
      key: 'standard',
      focusField: 'testYoyo',
      title: 'Resistencia (Yo-Yo)',
      gradeObj: gYo,
      val: lastYo ? `Nv ${lastYo.yoyo}` : (player ? 'Sin datos' : '≥ Nv 16–19'),
      detail: lastYo ? `${gYo.meaning}` : 'Test intermitente Yo-Yo · Ref: ≥ Nv 19 Excelente',
      schedName: 'Test Yo-Yo'
    },
    {
      key: 'standard',
      focusField: 'testCmj',
      title: 'Salto Vertical (CMJ)',
      gradeObj: gCmj,
      val: lastCmj ? `${lastCmj.cmj} cm` : (player ? 'Sin datos' : '≥ 34–40 cm'),
      detail: lastCmj ? `${gCmj.meaning}` : 'Potencia explosiva tren inferior · Ref: ≥ 40 cm',
      schedName: 'Salto Vertical (CMJ)'
    },
    {
      key: 'standard',
      focusField: 'testAgility',
      title: 'Agilidad (T-Test)',
      gradeObj: gAg,
      val: lastAg ? `${lastAg.agility}s` : (player ? 'Sin datos' : '≤ 9.6–10.4s'),
      detail: lastAg ? `${gAg.meaning}` : 'Cambios de dirección y frenado · Ref: ≤ 9.6s',
      schedName: 'Agilidad T-Test'
    },
    {
      key: 'standard',
      focusField: 'testFat',
      title: '% Grasa Corporal',
      gradeObj: gFat,
      val: lastFat ? `${lastFat.fat}%` : (player ? 'Sin datos' : '8.0% – 12.0%'),
      detail: lastFat ? `${gFat.meaning}` : 'Composición corporal · Rango óptimo 8–12%',
      schedName: '% Grasa Corporal'
    }
  ];

  const schedList = includeScheduleTable
    ? (appState.scheduledPhysicalTests || []).filter(pt => !isStaffOnlyPhysicalEntry(pt) && (!player || pt.target === 'ALL' || Number(pt.target) === Number(player.id)))
    : [];

  return `<div class="panel-box">
    <div class="fm-section-title" style="flex-wrap:wrap; gap:6px;">
      <span>Pruebas Físicas${player ? ` — #${player.number} ${escapeHtml(player.name)}` : ' (Equipo e Individual)'}</span>
      ${canEdit ? `<div style="display:flex; gap:5px; flex-wrap:wrap;">
        <button class="btn btn-xs btn-gold edit-only" onclick="openSchedulePhysicalTestModal('${dateIso}', ${targetArg}, 'Plataformas de Fuerza (CMJ / DJ)', 'physical')">+ Agendar Prueba</button>
      </div>` : ''}
    </div>
    <div class="inst-cards-grid">
      ${cards.map(c => `<div class="inst-action-card">
        <div>
          <div class="fm-section-title mb-xs" style="gap:6px;">
            <span>${escapeHtml(c.title)}</span>
            ${c.gradeObj ? renderDtGradePillHtml(c.gradeObj.grade, c.gradeObj.tone) : ''}
          </div>
          <div class="kpi-val tabular" style="font-size:15.5px;">${escapeHtml(c.val)}</div>
          <div class="hint-text" style="margin-top:3px; line-height:1.35;">${escapeHtml(c.detail)}</div>
        </div>
        ${canEdit ? `<div style="display:flex; gap:5px; margin-top:8px;">
          <button class="btn btn-xs btn-primary edit-only" style="flex:1;" onclick="openLogTest(${pidArg}, '${dateIso}', '', '${c.key}', '${c.focusField}')">${player ? '+ Aplicar' : 'Fórmula / Aplicar'}</button>
          <button class="btn btn-xs edit-only" onclick="openSchedulePhysicalTestModal('${dateIso}', ${targetArg}, '${escapeHtml(c.schedName)}', 'physical')" title="Agendar prueba">Agendar</button>
        </div>` : ''}
      </div>`).join('')}
    </div>
    ${includeScheduleTable ? renderScheduledPhysicalTableHtml(schedList, player, canEdit, false) : ''}
  </div>`;
}

function renderClinicalMobilityCardsHtml(player, dateIso, canEdit = true, includeScheduleTable = false) {
  if (isPlayerUser()) return '';
  const list = player ? (player.physicalTests || []) : [];
  const lastWb = list.find(t => t.category === 'wblt_ankle' && t.wbltAnkle)?.wbltAnkle;
  const lastHip = list.find(t => t.category === 'hip_mobility' && t.hipMobility)?.hipMobility;
  const lastHm = list.find(t => t.category === 'hamstring_ext' && t.hamstringExt)?.hamstringExt;
  const lastTh = list.find(t => t.category === 'thoracic_mob' && t.thoracicMob)?.thoracicMob;
  const pidArg = player ? player.id : 'null';
  const targetArg = player ? player.id : `'ALL'`;

  const cards = [
    {
      key: 'wblt_ankle',
      title: '1. Tobillo (WBLT)',
      val: lastWb ? `${lastWb.cmL}/${lastWb.cmR} cm` : (player ? 'Sin datos' : '35°–45° / 10–14cm'),
      detail: lastWb
        ? `${lastWb.degL}°/${lastWb.degR}° • Δ ${lastWb.diffCm}cm (${lastWb.diffDeg}°) · ${lastWb.status === 'Alerta' ? 'Bandera Roja' : lastWb.status}`
        : 'Estocada pared · Bandera roja >1.5–2cm o >4°',
      schedName: 'Tobillo Dorsiflexión (WBLT)'
    },
    {
      key: 'hip_mobility',
      title: '2. Cadera (RI/RE · Thomas · BKFO)',
      val: lastHip ? (lastHip.rot ? `RI ${lastHip.rot.riL || '-'}°/${lastHip.rot.riR || '-'}°` : lastHip.bkfo ? `BKFO ${lastHip.bkfo.leftCm}/${lastHip.bkfo.rightCm}cm` : lastHip.status) : (player ? 'Sin datos' : 'RI 30–40° · RE 40–50°'),
      detail: lastHip
        ? `${lastHip.rot ? `RE ${lastHip.rot.reL || '-'}°/${lastHip.rot.reR || '-'}° ` : ''}${lastHip.bkfo ? `· BKFO Δ${lastHip.bkfo.diffCm}cm ` : ''}· ${lastHip.status}`
        : 'TROM, Thomas Modificado (≤0° / 80–90°) y BKFO',
      schedName: 'Cadera Clínica (RI/RE · Thomas · BKFO)'
    },
    {
      key: 'hamstring_ext',
      title: '3. Isquios (AKE 90-90 · SLR)',
      val: lastHm ? (lastHm.ake ? `AKE ${lastHm.ake.deficitL ?? '-'}°/${lastHm.ake.deficitR ?? '-'}°` : `SLR ${lastHm.slr?.leftDeg || '-'}°/${lastHm.slr?.rightDeg || '-'}°`) : (player ? 'Sin datos' : 'AKE <15–20° · SLR 75–85°'),
      detail: lastHm
        ? `${lastHm.ake ? `Ext ${lastHm.ake.extL || '-'}°/${lastHm.ake.extR || '-'}° ` : ''}${lastHm.slr ? `· SLR ${lastHm.slr.leftDeg || '-'}°/${lastHm.slr.rightDeg || '-'}° ` : ''}· ${lastHm.status}`
        : 'Extensión activa 160–165°+ y SLR pasivo',
      schedName: 'Isquiotibiales Extensibilidad (AKE 90-90 / SLR)'
    },
    {
      key: 'thoracic_mob',
      title: '4. Torácica (Lumbar Locked)',
      val: lastTh ? `${lastTh.leftDeg}° / ${lastTh.rightDeg}°` : (player ? 'Sin datos' : '45°–50° · Δ <5°'),
      detail: lastTh
        ? `Prom ${lastTh.avgDeg}° • Δ ${lastTh.diffDeg}° · ${lastTh.status}`
        : 'Inclinómetro T1–T2 · Simetría bilateral <5°',
      schedName: 'Movilidad Torácica (Lumbar Locked Rotation)'
    }
  ];

  const schedList = includeScheduleTable
    ? (appState.scheduledPhysicalTests || []).filter(pt => isStaffOnlyPhysicalEntry(pt) && (!player || pt.target === 'ALL' || Number(pt.target) === Number(player.id)))
    : [];

  return `<div class="panel-box" style="border-left:3px solid #0f172a;">
    <div class="fm-section-title" style="flex-wrap:wrap; gap:6px;">
      <span style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <span>Screening de Movilidad Clínica${player ? ` — #${player.number} ${escapeHtml(player.name)}` : ' (Evaluaciones Médicas)'}</span>
        <span class="match-type-badge type-analyzed" style="background:#0f172a; border-color:#0f172a; color:#f3d27a;">Solo Cuerpo Técnico</span>
      </span>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <span class="hint-text">Oculto en la app y vista del jugador</span>
        ${canEdit ? `<button class="btn btn-xs btn-primary edit-only" onclick="openSchedulePhysicalTestModal('${dateIso}', ${targetArg}, 'Tobillo Dorsiflexión (WBLT)', 'clinical')">+ Agendar Screening CT</button>` : ''}
      </div>
    </div>
    <div class="inst-cards-grid">
      ${cards.map(c => `<div class="inst-action-card">
        <div>
          <div class="fm-section-title mb-xs">${escapeHtml(c.title)}</div>
          <div class="kpi-val tabular" style="font-size:15px;">${escapeHtml(c.val)}</div>
          <div class="hint-text" style="margin-top:3px; line-height:1.35;">${escapeHtml(c.detail)}</div>
        </div>
        ${canEdit ? `<div style="display:flex; gap:5px; margin-top:8px;">
          <button class="btn btn-xs btn-primary edit-only" style="flex:1;" onclick="openLogTest(${pidArg}, '${dateIso}', '', '${c.key}')">${player ? '+ Aplicar' : 'Fórmula / Aplicar'}</button>
          <button class="btn btn-xs edit-only" onclick="openSchedulePhysicalTestModal('${dateIso}', ${targetArg}, '${escapeHtml(c.schedName)}', 'clinical')" title="Agendar (solo visible para Cuerpo Técnico)">Agendar</button>
        </div>` : ''}
      </div>`).join('')}
    </div>
    ${includeScheduleTable ? renderScheduledPhysicalTableHtml(schedList, player, canEdit, true) : ''}
  </div>`;
}

function renderPhysicalResultsPanelHtml(player, hideStaffOnly = false, onlyStaffOnly = false) {
  if (!player) return '';
  const allIndexed = (player.physicalTests || []).map((t, idx) => ({ t, idx }));
  const visible = onlyStaffOnly
    ? allIndexed.filter(({ t }) => isStaffOnlyPhysicalEntry(t))
    : hideStaffOnly
      ? allIndexed.filter(({ t }) => !isStaffOnlyPhysicalEntry(t))
      : allIndexed;

  const flatRows = [];
  visible.forEach(({ t, idx }) => {
    const cat = t.category || 'standard';
    if (!onlyStaffOnly && cat === 'standard') {
      const items = expandPhysicalResultsForDt([t]);
      items.forEach((item, subIdx) => {
        const g = item.gradeObj;
        flatRows.push(`<tr>
          <td class="tabular text-success" style="white-space:nowrap;">${escapeHtml(t.date)}</td>
          <td><span class="comp-pill">${escapeHtml(g.title)}</span></td>
          <td class="tabular text-xs">
            <div class="text-strong">${escapeHtml(g.headline)}</div>
            <div class="hint-text" style="margin-top:2px;">${escapeHtml(g.meaning)}</div>
          </td>
          <td>${renderDtGradePillHtml(g.grade, g.tone)}</td>
          <td class="text-muted text-xs">${escapeHtml(t.notes || t.evaluator || '-')}</td>
          <td>${subIdx === 0 ? `<button type="button" class="btn btn-icon-del edit-only" onclick="deletePhysicalTestResult(${player.id}, ${idx})" title="Eliminar registro">&times;</button>` : ''}</td>
        </tr>`);
      });
      return;
    }

    const protoObj = PHYSICAL_EVAL_PROTOCOLS.find(pr => pr.key === cat);
    const label = (t.protocolLabel && !/bater[íi]a/i.test(t.protocolLabel)) ? t.protocolLabel : (protoObj?.shortName || 'Prueba Física');
    const summary = formatPhysicalTestSummary(t);
    const subHint = t.fvSprint?.recommendation || t.nordBord?.interpretation || t.forceFrame?.interpretation || t.wbltAnkle?.interpretation || t.hipMobility?.interpretation || t.hamstringExt?.interpretation || t.thoracicMob?.interpretation || '';
    const isStaffOnly = isStaffOnlyPhysicalEntry(t);
    const g = gradePhysicalEntryForDt(t, label, '');
    flatRows.push(`<tr>
      <td class="tabular text-success" style="white-space:nowrap;">${escapeHtml(t.date)}</td>
      <td><span class="comp-pill">${escapeHtml(label)}</span>${isStaffOnly ? ` <span class="match-type-badge type-analyzed" style="background:#0f172a;border-color:#0f172a;color:#f3d27a;font-size:9.5px;">Solo CT</span>` : ''}</td>
      <td class="tabular text-xs">
        <div class="text-strong">${escapeHtml(summary)}</div>
        ${subHint ? `<div class="hint-text" style="margin-top:2px;">${escapeHtml(subHint)}</div>` : ''}
      </td>
      <td>${onlyStaffOnly ? getPhysicalResultStatusPillHtml(t) : renderDtGradePillHtml(g.grade, g.tone)}</td>
      <td class="text-muted text-xs">${escapeHtml(t.notes || t.evaluator || '-')}</td>
      <td><button type="button" class="btn btn-icon-del edit-only" onclick="deletePhysicalTestResult(${player.id}, ${idx})">&times;</button></td>
    </tr>`);
  });

  return `<div class="panel-box">
    <div class="fm-section-title" style="flex-wrap:wrap; gap:6px;">
      <span>${onlyStaffOnly ? 'Resultados de Screening Clínico · Solo CT' : 'Resultados de Pruebas Físicas'} (${flatRows.length})</span>
      <div style="display:flex; gap:5px; flex-wrap:wrap;">
        <button class="btn btn-xs btn-primary edit-only" onclick="openLogTest(${player.id}, '${selectedMedDate}', '', '${onlyStaffOnly ? 'wblt_ankle' : 'force_platform'}')">+ Aplicar Prueba</button>
      </div>
    </div>
    <div class="session-table-wrap">
      <table class="squad-table table-compact">
        <thead><tr><th>Fecha</th><th>Prueba</th><th>Resultados y Lectura</th><th>Calificación</th><th>Notas / Evaluador</th><th></th></tr></thead>
        <tbody>${flatRows.join('') || `<tr><td colspan="6" class="empty-state">${onlyStaffOnly ? 'No hay evaluaciones de movilidad clínica registradas.' : 'No hay pruebas físicas registradas.'}</td></tr>`}</tbody>
      </table>
    </div>
  </div>`;
}

// ===== AGREGAR JUGADOR =====
let npPrincipalPos = 'MC_C', npInspectPos = 'MC_C', npPositions = { MC_C: 'Natural' }, npRoleCP = '', npRoleSP = '', npRoleMode = 'cp', uploadedPhotoData = '';
function resetNewPlayerBuilder() { npPrincipalPos = 'MC_C'; npInspectPos = 'MC_C'; npPositions = { MC_C: 'Natural' }; npRoleCP = getRolesForPos(npPrincipalPos, 'cp')[0].name; npRoleSP = getRolesForPos(npPrincipalPos, 'sp')[0].name; npRoleMode = 'cp'; document.querySelectorAll('[data-nprolemode]').forEach(b => b.classList.toggle('active', b.dataset.nprolemode === 'cp')); renderAddPlayerPitchBuilder(); }
document.querySelectorAll('[data-nprolemode]').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('[data-nprolemode]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); npRoleMode = btn.dataset.nprolemode; renderAddPlayerRolesList(); }));
function renderAddPlayerPitchBuilder() {
  const pitchEl = document.getElementById('npPitchMap'), nodes = POSITIONS_CATALOG.map(pos => `<div class="pitch-node ${npPositions[pos.code] ? 'lvl-' + npPositions[pos.code] : ''} ${pos.code === npInspectPos ? 'selected-node' : ''}" data-npnode="${pos.code}" style="left:${pos.coord.x}%; top:${pos.coord.y}%;" title="${escapeHtml(pos.label)}"></div>`).join('');
  pitchEl.innerHTML = `<div class="pitch-line-mid"></div><div class="pitch-circle"></div><div class="pitch-box-l"></div><div class="pitch-box-r"></div><span class="pitch-flank-tag" style="top:5px;">IZQ</span><span class="pitch-flank-tag" style="bottom:5px;">DER</span>${nodes}`;
  pitchEl.querySelectorAll('[data-npnode]').forEach(node => node.addEventListener('click', () => { npInspectPos = node.dataset.npnode; renderAddPlayerPitchBuilder(); }));
  document.getElementById('npAssignedSummary').innerHTML = Object.entries(npPositions).map(([code, lvl]) => `<span style="display:inline-block; margin-right:8px;"><span style="color:${lvl === 'Natural' ? '#16a34a' : lvl === 'Eficaz' ? '#c58f24' : '#ea580c'};">●</span> ${escapeHtml(getPosObj(code).short)} (${lvl}${code === npPrincipalPos ? ' • Principal' : ''})</span>`).join('');
  document.getElementById('npSelectedPosLabel').textContent = getPosObj(npInspectPos).label;
  const curLvl = npPositions[npInspectPos] || 'None', isPrin = npInspectPos === npPrincipalPos, pillsEl = document.getElementById('npSuitPills');
  pillsEl.innerHTML = `<button type="button" class="suit-pill ${isPrin ? 'active-Principal' : ''}" data-npsuit="Principal">Principal</button><button type="button" class="suit-pill ${curLvl === 'Natural' ? 'active-Natural' : ''}" data-npsuit="Natural">Natural</button><button type="button" class="suit-pill ${curLvl === 'Eficaz' ? 'active-Eficaz' : ''}" data-npsuit="Eficaz">Eficaz</button><button type="button" class="suit-pill ${curLvl === 'Competente' ? 'active-Competente' : ''}" data-npsuit="Competente">Competente</button>${!isPrin ? `<button type="button" class="suit-pill ${curLvl === 'None' ? 'active-None' : ''}" data-npsuit="None">Quitar</button>` : ''}`;
  pillsEl.querySelectorAll('[data-npsuit]').forEach(btn => btn.addEventListener('click', () => {
    const act = btn.dataset.npsuit;
    if (act === 'Principal') { npPrincipalPos = npInspectPos; npPositions[npPrincipalPos] = 'Natural'; const cpL = getRolesForPos(npPrincipalPos, 'cp'), spL = getRolesForPos(npPrincipalPos, 'sp'); if (!cpL.some(r => r.name === npRoleCP)) npRoleCP = cpL[0].name; if (!spL.some(r => r.name === npRoleSP)) npRoleSP = spL[0].name; }
    else if (act === 'None') delete npPositions[npInspectPos]; else npPositions[npInspectPos] = act;
    renderAddPlayerPitchBuilder();
  }));
  renderAddPlayerRolesList();
}
function renderAddPlayerRolesList() {
  const roles = getRolesForPos(npPrincipalPos, npRoleMode), selectedName = npRoleMode === 'cp' ? npRoleCP : npRoleSP, container = document.getElementById('npRoleOptions');
  container.innerHTML = roles.map(r => `<div class="role-option-card ${r.name === selectedName ? 'selected' : ''}" data-npr="${escapeHtml(r.name)}"><div class="role-opt-title">${escapeHtml(r.name)}</div><div class="role-opt-desc">${escapeHtml(r.desc)}</div></div>`).join('');
  container.querySelectorAll('[data-npr]').forEach(card => card.addEventListener('click', () => { if (npRoleMode === 'cp') npRoleCP = card.dataset.npr; else npRoleSP = card.dataset.npr; renderAddPlayerRolesList(); }));
}
document.getElementById('npPhotoFile').addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; compressImageFile(file, dataUrl => { uploadedPhotoData = dataUrl; }); });
document.getElementById('btnOpenAddPlayer').addEventListener('click', () => { if (!requireEditPermission()) return; uploadedPhotoData = ''; document.getElementById('npName').value = ''; document.getElementById('npPhotoFile').value = ''; document.getElementById('npPhotoUrl').value = ''; document.getElementById('npPhone').value = ''; document.getElementById('npPersonality').value = 'Equilibrado'; resetNewPlayerBuilder(); openModal('addPlayerModal'); });
document.getElementById('btnSaveNewPlayer').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const name = document.getElementById('npName').value.trim(); if (!name) return showToast('Ingresa el nombre del jugador');
  const num = parseInt(document.getElementById('npNumber').value, 10) || 99, photo = uploadedPhotoData || document.getElementById('npPhotoUrl').value.trim() || makeAvatar(name, num);
  const buildZeroStats = () => { const res = { tecnico: {}, mental: {}, fisico: {} }; Object.keys(ATTR_SCHEMA).forEach(cat => ATTR_SCHEMA[cat].forEach(k => { res[cat][k] = 0; })); return res; };
  if (!npPositions[npPrincipalPos]) npPositions[npPrincipalPos] = 'Natural';
  const nextPlayerId = appState.squad.length ? Math.max(...appState.squad.map(p => Number(p.id) || 0)) + 1 : 101;
  const activeWs = typeof getActiveWorkspace === 'function' ? getActiveWorkspace() : null;
  const npMode = isSoloWorkspace() ? 'solo' : 'team';
  const np = { id: nextPlayerId, clubId: activeWs?.id || DEFAULT_CLUB_ID, playerMode: npMode, accessCode: '1902', name, number: num, posCode: npPrincipalPos, positions: { ...npPositions }, roleCP: npRoleCP, roleSP: npRoleSP, age: parseInt(document.getElementById('npAge').value, 10) || 20, nat: document.getElementById('npNat').value.trim() || 'Chileno', height: parseInt(document.getElementById('npHeight').value, 10) || 180, weight: parseFloat(document.getElementById('npWeight').value) || 75, foot: document.getElementById('npFoot').value, phone: document.getElementById('npPhone').value.trim(), personality: document.getElementById('npPersonality').value.trim() || 'Equilibrado', photo, availability: { status: 'Disponible', reason: '', until: '', note: '' }, trainingProfile: { workload: 'Media', objective: 'Mantenimiento físico y táctico', notes: '' }, individualTrainings: [], emergency: { name: document.getElementById('npEmName').value.trim() || 'Por registrar', relation: document.getElementById('npEmRel').value.trim() || '-', phone: document.getElementById('npEmPhone').value.trim() || '-', notes: '' }, medical: { status: document.getElementById('npMedStatus').value, blood: document.getElementById('npBlood').value.trim() || 'O+', allergies: document.getElementById('npAllergies').value.trim() || 'Ninguna', lastCheck: TODAY, notes: npMode === 'solo' ? 'Alta en Seguimiento Individual.' : 'Ingreso al plantel.' }, stats: buildZeroStats(), matchLogs: [], physicalTests: [], history: [{ date: TODAY, type: 'med', category: npMode === 'solo' ? 'Alta Individual' : 'Alta en Plantilla', summary: `Incorporado en ${getPosObj(npPrincipalPos).label} (Stats en 0)`, note: `CP: ${npRoleCP} • SP: ${npRoleSP}` }] };
  ensurePlayerMedicalData(np); appState.squad.push(np);
  if (!Array.isArray(appState.accounts)) appState.accounts = [];
  if (!appState.accounts.some(a => a.role === 'Jugador' && Number(a.playerId) === nextPlayerId)) {
    appState.accounts.push({ id: 'acc_p' + nextPlayerId, fullName: name, role: 'Jugador', playerId: nextPlayerId, password: '1902', active: true });
  }
  saveState(); initComposeModal(); closeModal('addPlayerModal'); renderSquadTable();
  if (document.getElementById('viewAdminHub')?.classList.contains('active-flex')) renderAdminHubView();
  showToast(`${name} agregado (clave jugador: 1902)`);
});

// ===== EDITAR TODOS LOS DATOS DE UN JUGADOR EXISTENTE =====
let editPlayerPhotoData = '', editPlayerUseAutoAvatar = false;
function compressImageFile(file, callback) {
  const reader = new FileReader();
  reader.onload = ev => { const img = new Image(); img.onload = () => { const size = 240, canvas = document.createElement('canvas'); canvas.width = size; canvas.height = size; const minSide = Math.min(img.width, img.height); canvas.getContext('2d').drawImage(img, (img.width - minSide) / 2, (img.height - minSide) / 2, minSide, minSide, 0, 0, size, size); callback(canvas.toDataURL('image/jpeg', 0.84)); }; img.onerror = () => callback(ev.target.result); img.src = ev.target.result; };
  reader.readAsDataURL(file);
}
function openEditPlayerModal() {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  document.getElementById('epModalTitle').textContent = `Editar Datos — #${p.number} ${p.name}`;
  document.getElementById('epName').value = p.name || ''; document.getElementById('epNumber').value = p.number || 1; document.getElementById('epAge').value = p.age || 20; document.getElementById('epNat').value = p.nat || ''; document.getElementById('epHeight').value = p.height || ''; document.getElementById('epWeight').value = p.weight || ''; document.getElementById('epFoot').value = p.foot || 'Derecha'; document.getElementById('epPersonality').value = p.personality || 'Equilibrado'; document.getElementById('epPhone').value = p.phone || '';
  document.getElementById('epEmName').value = p.emergency?.name || ''; document.getElementById('epEmRel').value = p.emergency?.relation || ''; document.getElementById('epEmPhone').value = p.emergency?.phone || ''; document.getElementById('epEmNotes').value = p.emergency?.notes || '';
  document.getElementById('epMedStatus').value = p.medical?.status || 'Apto'; document.getElementById('epMedBlood').value = p.medical?.blood || 'O+'; document.getElementById('epMedAllergies').value = p.medical?.allergies || 'Ninguna'; document.getElementById('epMedNotes').value = p.medical?.notes || '';
  editPlayerPhotoData = p.photo || ''; editPlayerUseAutoAvatar = !p.photo || p.photo.startsWith('data:image/svg+xml');
  document.getElementById('epPhotoFile').value = ''; document.getElementById('epPhotoUrl').value = (!editPlayerUseAutoAvatar && p.photo && !p.photo.startsWith('data:')) ? p.photo : ''; document.getElementById('epPhotoImg').src = p.photo || makeAvatar(p.name, p.number);
  openModal('editPlayerModal');
}
document.getElementById('btnOpenEditPlayerModal').addEventListener('click', openEditPlayerModal);
document.getElementById('epPhotoFile').addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; compressImageFile(file, dataUrl => { editPlayerPhotoData = dataUrl; editPlayerUseAutoAvatar = false; document.getElementById('epPhotoUrl').value = ''; document.getElementById('epPhotoImg').src = dataUrl; }); });
document.getElementById('epPhotoUrl').addEventListener('input', e => { const url = e.target.value.trim(); if (url) { editPlayerPhotoData = url; editPlayerUseAutoAvatar = false; document.getElementById('epPhotoImg').src = url; } });
document.getElementById('btnClearEpPhoto').addEventListener('click', () => { const name = document.getElementById('epName').value.trim() || 'FI', num = parseInt(document.getElementById('epNumber').value, 10) || ''; editPlayerUseAutoAvatar = true; editPlayerPhotoData = makeAvatar(name, num); document.getElementById('epPhotoFile').value = ''; document.getElementById('epPhotoUrl').value = ''; document.getElementById('epPhotoImg').src = editPlayerPhotoData; });
document.getElementById('btnSaveEditPlayer').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  const newName = document.getElementById('epName').value.trim(); if (!newName) return showToast('El nombre del jugador es obligatorio');
  const newNumber = Math.min(99, Math.max(1, parseInt(document.getElementById('epNumber').value, 10) || p.number)), newAge = Math.min(50, Math.max(10, parseInt(document.getElementById('epAge').value, 10) || p.age)), newNat = document.getElementById('epNat').value.trim() || p.nat, newHeight = parseFloat(document.getElementById('epHeight').value) || p.height, newWeight = parseFloat(document.getElementById('epWeight').value) || p.weight, newFoot = document.getElementById('epFoot').value, newPersonality = document.getElementById('epPersonality').value.trim() || 'Equilibrado', newPhone = document.getElementById('epPhone').value.trim();
  const diffs = [];
  if (p.name !== newName) diffs.push(`Nombre: ${p.name} → ${newName}`); if (p.number !== newNumber) diffs.push(`Dorsal: #${p.number} → #${newNumber}`); if (p.age !== newAge) diffs.push(`Edad: ${p.age} → ${newAge} años`); if (p.height !== newHeight) diffs.push(`Estatura: ${p.height} → ${newHeight} cm`); if (p.weight !== newWeight) diffs.push(`Peso: ${p.weight} → ${newWeight} kg`); if (p.foot !== newFoot) diffs.push(`Pie hábil: ${p.foot} → ${newFoot}`); if ((p.phone || '') !== newPhone) diffs.push(`Contacto: ${newPhone || 'Sin teléfono'}`);
  const oldName = p.name; p.name = newName; p.number = newNumber; p.age = newAge; p.nat = newNat; p.height = newHeight; p.weight = newWeight; p.foot = newFoot; p.personality = newPersonality; p.phone = newPhone;
  const urlInput = document.getElementById('epPhotoUrl').value.trim();
  if (urlInput) p.photo = urlInput; else if (editPlayerUseAutoAvatar) p.photo = makeAvatar(newName, newNumber); else if (editPlayerPhotoData) p.photo = editPlayerPhotoData;
  p.emergency = { name: document.getElementById('epEmName').value.trim() || 'Por registrar', relation: document.getElementById('epEmRel').value.trim() || '-', phone: document.getElementById('epEmPhone').value.trim() || '-', notes: document.getElementById('epEmNotes').value.trim() };
  p.medical = { status: document.getElementById('epMedStatus').value, blood: document.getElementById('epMedBlood').value.trim() || 'O+', allergies: document.getElementById('epMedAllergies').value.trim() || 'Ninguna', lastCheck: p.medical?.lastCheck || TODAY, notes: document.getElementById('epMedNotes').value.trim() };
  (appState.accounts || []).forEach(acc => { if (acc.role === 'Jugador' && (Number(acc.playerId) === p.id || acc.fullName.toLowerCase() === oldName.toLowerCase())) acc.fullName = newName; });
  if (diffs.length) p.history.unshift({ date: TODAY, type: 'stat', category: 'Actualización de Ficha', summary: diffs.join(' • '), note: 'Edición manual de datos personales' });
  saveState(); closeModal('editPlayerModal'); renderPlayerCard(); renderSquadTable(); renderTacticsView(); showToast(`Ficha de #${p.number} ${p.name} actualizada`);
});
document.getElementById('btnDeleteEditPlayer').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  if (!confirm(`¿Seguro que deseas eliminar a #${p.number} ${p.name} del plantel?`)) return;
  appState.squad = appState.squad.filter(x => x.id !== p.id);
  ['cpSlots', 'spSlots'].forEach(k => { (appState.tactics[k] || []).forEach(s => { if (s.playerId === p.id) s.playerId = null; }); });
  ['submittedCpSlots', 'submittedSpSlots'].forEach(k => { (appState.liveAnalysis?.[k] || []).forEach(s => { if (s.playerId === p.id) s.playerId = null; }); });
  appState.accounts = (appState.accounts || []).filter(a => !(a.role === 'Jugador' && Number(a.playerId) === p.id));
  saveState(); closeModal('editPlayerModal'); document.getElementById('playerCardView').style.display = 'none'; document.getElementById('squadListView').style.display = 'flex';
  renderSquadTable(); renderTacticsView(); showToast(`${p.name} eliminado del plantel`);
});
document.querySelectorAll('[data-posfilter]').forEach(pill => pill.addEventListener('click', () => { document.querySelectorAll('[data-posfilter]').forEach(p => p.classList.remove('active')); pill.classList.add('active'); posFilter = pill.dataset.posfilter; renderSquadTable(); }));
document.getElementById('squadSearch').addEventListener('input', e => { squadQuery = e.target.value; renderSquadTable(); });
document.getElementById('squadSort').addEventListener('change', e => { squadSort = e.target.value; renderSquadTable(); });

// ===== TÁCTICA INDEPENDIENTE + SÍMIL + COMBINADA INTERACTIVA =====
function getPhaseSlots(phase) { return phase === 'sp' ? appState.tactics.spSlots : appState.tactics.cpSlots; }
function enforceSingleGoalkeeper() {
  let changed = false;
  ['cp', 'sp'].forEach(phase => {
    const slots = getPhaseSlots(phase); let gkSlot = slots.find(s => s.row === 5 && s.col === 2) || slots.find(s => s.pos === 'POR_C');
    if (gkSlot && (gkSlot.row !== 5 || gkSlot.col !== 2 || gkSlot.pos !== 'POR_C')) { gkSlot.row = 5; gkSlot.col = 2; gkSlot.pos = 'POR_C'; changed = true; }
    slots.forEach(s => { if (s !== gkSlot && (s.row === 5 || s.pos === 'POR_C')) { const freeCol = [1, 3, 0, 4, 2].find(c => !slots.some(o => o !== s && o.row === 4 && o.col === c)) ?? 1; s.row = 4; s.col = freeCol; s.pos = gridToPosCode(4, freeCol); s.role = getRolesForPos(s.pos, phase)[0].name; changed = true; } });
  });
  if (changed && !isReadOnlyUser()) saveState();
}
function detectTacticalSystem(slots) {
  let gk = 0, df = 0, cr = 0, mcd = 0, mc = 0, mpWide = 0, mpCenter = 0, dl = 0;
  (slots || []).forEach(s => { const pos = s.pos || s.cpPos || ''; if (pos === 'POR_C') gk++; else if (pos.startsWith('DF_')) df++; else if (pos.startsWith('CR_')) cr++; else if (pos.startsWith('MCD_')) mcd++; else if (pos.startsWith('MC_')) mc++; else if (pos === 'MP_C') mpCenter++; else if (pos === 'MP_I' || pos === 'MP_D') mpWide++; else if (pos === 'DL_C') dl++; });
  const defTotal = df + cr, mpTotal = mpWide + mpCenter; let nums = [];
  if (gk === 1 && defTotal === 4 && mcd === 1 && mc === 2 && mpWide === 2 && mpCenter === 0 && dl === 1) nums = [1, 4, 3, 3];
  else if (gk === 1 && defTotal === 4 && ((mcd === 2 && mc === 0) || (mcd === 0 && mc === 2)) && mpTotal === 3 && dl === 1) nums = [1, 4, 2, 3, 1];
  else if (gk === 1 && df === 4 && cr === 0 && mcd === 1 && mc === 4 && mpTotal === 0 && dl === 1) nums = [1, 4, 1, 4, 1];
  else if (gk === 1 && df === 3 && cr === 2 && mcd === 1 && mc === 2 && mpTotal === 0 && dl === 2) nums = [1, 3, 5, 2];
  else if (gk === 1 && df === 3 && cr === 2 && mcd === 0 && mc === 2 && mpWide === 2 && mpCenter === 0 && dl === 1) nums = [1, 3, 4, 3];
  else nums = [gk, defTotal, mcd, mc, mpTotal, dl].filter(n => n > 0);
  return { shape: nums.join(' - ') };
}
function renderDetectedFormations() { const cpSys = detectTacticalSystem(appState.tactics.cpSlots), spSys = detectTacticalSystem(appState.tactics.spSlots); document.getElementById('tacDetectedCP').innerHTML = `<div class="tac-det-top"><span>CP:</span><span class="tabular">${escapeHtml(cpSys.shape)}</span></div>`; document.getElementById('tacDetectedSP').innerHTML = `<div class="tac-det-top"><span>SP:</span><span class="tabular">${escapeHtml(spSys.shape)}</span></div>`; }

function getCombinedEntries(cpSlots, spSlots) {
  if (!spSlots) return (cpSlots || []).map((s, idx) => ({ entryIdx: idx, playerId: s.playerId, cpSlotIdx: idx, spSlotIdx: idx, midRow: (s.cpRow + s.spRow) / 2, midCol: (s.cpCol + s.spCol) / 2, cpPos: s.cpPos, spPos: s.spPos, cpRole: s.cpRole, spRole: s.spRole, mode: 'both' }));
  const seenPids = [], entries = [];
  cpSlots.forEach(s => { if (s.playerId && !seenPids.includes(s.playerId)) seenPids.push(s.playerId); });
  spSlots.forEach(s => { if (s.playerId && !seenPids.includes(s.playerId)) seenPids.push(s.playerId); });
  seenPids.forEach(pid => {
    const cp = cpSlots.find(s => s.playerId === pid), sp = spSlots.find(s => s.playerId === pid);
    if (cp && sp) entries.push({ entryIdx: entries.length, playerId: pid, cpSlotIdx: cp.slotIdx, spSlotIdx: sp.slotIdx, midRow: (cp.row + sp.row) / 2, midCol: (cp.col + sp.col) / 2, cpPos: cp.pos, spPos: sp.pos, cpRole: cp.role, spRole: sp.role, mode: 'both' });
    else if (cp) entries.push({ entryIdx: entries.length, playerId: pid, cpSlotIdx: cp.slotIdx, spSlotIdx: null, midRow: cp.row, midCol: cp.col, cpPos: cp.pos, spPos: null, cpRole: cp.role, spRole: '-', mode: 'cpOnly' });
    else if (sp) entries.push({ entryIdx: entries.length, playerId: pid, cpSlotIdx: null, spSlotIdx: sp.slotIdx, midRow: sp.row, midCol: sp.col, cpPos: null, spPos: sp.pos, cpRole: '-', spRole: sp.role, mode: 'spOnly' });
  });
  const maxSlots = Math.max(cpSlots.length, spSlots.length), remaining = Math.max(0, maxSlots - entries.length);
  if (remaining > 0) {
    const freeCp = cpSlots.filter(s => !s.playerId), freeSp = spSlots.filter(s => !s.playerId), usedCpSlotIdxs = new Set(entries.map(e => e.cpSlotIdx).filter(x => x !== null)), usedSpSlotIdxs = new Set(entries.map(e => e.spSlotIdx).filter(x => x !== null)), pairedSpIdxs = new Set(); let added = 0;
    freeCp.forEach(ec => { if (added >= remaining) return; const es = freeSp.find(s => s.slotIdx === ec.slotIdx); if (es) { pairedSpIdxs.add(es.slotIdx); entries.push({ entryIdx: entries.length, playerId: null, cpSlotIdx: ec.slotIdx, spSlotIdx: es.slotIdx, midRow: (ec.row + es.row) / 2, midCol: (ec.col + es.col) / 2, cpPos: ec.pos, spPos: es.pos, cpRole: ec.role, spRole: es.role, mode: 'both' }); added++; } });
    const remCp = freeCp.filter(ec => !entries.some(e => e.cpSlotIdx === ec.slotIdx)), remSp = freeSp.filter(es => !pairedSpIdxs.has(es.slotIdx) && !usedCpSlotIdxs.has(es.slotIdx)), altSp = freeSp.filter(es => !pairedSpIdxs.has(es.slotIdx) && !remSp.includes(es)), spPool = [...remSp, ...altSp], leftCount = Math.min(remaining - added, Math.max(remCp.length, spPool.length));
    for (let i = 0; i < leftCount; i++) { const ec = remCp[i] || null, es = spPool[i] || null; if (ec && es) entries.push({ entryIdx: entries.length, playerId: null, cpSlotIdx: ec.slotIdx, spSlotIdx: es.slotIdx, midRow: (ec.row + es.row) / 2, midCol: (ec.col + es.col) / 2, cpPos: ec.pos, spPos: es.pos, cpRole: ec.role, spRole: es.role, mode: 'both' }); else if (ec && !usedSpSlotIdxs.has(ec.slotIdx)) entries.push({ entryIdx: entries.length, playerId: null, cpSlotIdx: ec.slotIdx, spSlotIdx: null, midRow: ec.row, midCol: ec.col, cpPos: ec.pos, spPos: null, cpRole: ec.role, spRole: '-', mode: 'cpOnly' }); else if (es && !usedCpSlotIdxs.has(es.slotIdx)) entries.push({ entryIdx: entries.length, playerId: null, cpSlotIdx: null, spSlotIdx: es.slotIdx, midRow: es.row, midCol: es.col, cpPos: null, spPos: es.pos, cpRole: '-', spRole: es.role, mode: 'spOnly' }); }
  }
  return entries;
}

let activeTacTab = 'pitch', dragPayload = null, dragCombinedIdx = null, editingTacSlotIdx = null, tsEditPhase = 'cp', tsEditCpIdx = null, tsEditSpIdx = null, tsTempPlayerId = null, tsTempPos = '', tsTempRole = '', tsTempRoleCP = '', tsTempRoleSP = '', tsActiveMode = 'cp';
function initTacticsControls() {
  document.getElementById('tacStyle').value = appState.tactics.style; document.getElementById('tacMentality').value = appState.tactics.mentality;
  document.getElementById('tacStyle').addEventListener('change', e => { if (!requireEditPermission()) return; appState.tactics.style = e.target.value; saveState(); });
  document.getElementById('tacMentality').addEventListener('change', e => { if (!requireEditPermission()) return; appState.tactics.mentality = e.target.value; saveState(); });
  const instr = appState.tactics.instructions || (appState.tactics.instructions = {});
  [['instrWidth', 'width'], ['instrTempo', 'tempo'], ['instrPass', 'pass'], ['instrDefLine', 'defLine'], ['instrPress', 'press'], ['instrTrans', 'trans']].forEach(([elId, key]) => { const el = document.getElementById(elId); if (!el) return; if (instr[key]) el.value = instr[key]; el.addEventListener('change', () => { if (!requireEditPermission()) return; instr[key] = el.value; saveState(); showToast('Instrucción táctica guardada'); }); });
  document.querySelectorAll('[data-phase]').forEach(btn => btn.addEventListener('click', () => { appState.tactics.phaseView = btn.dataset.phase; if (!isReadOnlyUser()) saveState(); renderTacticsView(); }));
  document.querySelectorAll('[data-tactab]').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('[data-tactab]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); activeTacTab = btn.dataset.tactab; document.getElementById('tacPitchWorkspace').style.display = activeTacTab === 'pitch' ? 'grid' : 'none'; document.getElementById('tacInstructionsView').style.display = activeTacTab === 'instructions' ? 'grid' : 'none'; }));
  document.getElementById('btnTacClear').addEventListener('click', () => { if (!requireEditPermission()) return; const pv = appState.tactics.phaseView; if (pv === 'cp') { appState.tactics.cpSlots.forEach(s => { s.playerId = null; }); showToast('Con posesión limpiada'); } else if (pv === 'sp') { appState.tactics.spSlots.forEach(s => { s.playerId = null; }); showToast('Sin posesión limpiada'); } else { appState.tactics.cpSlots.forEach(s => { s.playerId = null; }); appState.tactics.spSlots.forEach(s => { s.playerId = null; }); showToast('Ambas pizarras limpiadas'); } saveState(); renderTacticsView(); });
  document.getElementById('btnTacAutoPick').addEventListener('click', () => { if (!requireEditPermission()) return; const pv = appState.tactics.phaseView, autoFillPhase = (ph) => { const used = new Set(), slots = getPhaseSlots(ph); slots.forEach(slot => { let best = appState.squad.find(p => isPlayerAvailable(p) && !used.has(p.id) && p.positions?.[slot.pos] === 'Natural') || appState.squad.find(p => isPlayerAvailable(p) && !used.has(p.id) && p.positions?.[slot.pos] === 'Eficaz') || appState.squad.find(p => isPlayerAvailable(p) && !used.has(p.id) && getPosObj(p.posCode).line === getPosObj(slot.pos).line) || appState.squad.find(p => isPlayerAvailable(p) && !used.has(p.id)); if (best) { used.add(best.id); slot.playerId = best.id; const rList = getRolesForPos(slot.pos, ph), pref = ph === 'sp' ? best.roleSP : best.roleCP; if (rList.some(r => r.name === pref)) slot.role = pref; } else slot.playerId = null; }); }; if (pv === 'cp') autoFillPhase('cp'); else if (pv === 'sp') autoFillPhase('sp'); else { autoFillPhase('cp'); autoFillPhase('sp'); } saveState(); renderTacticsView(); showToast('Elección rápida aplicada'); });
}

function getPosSuitabilityText(player, posCode) { if (!player) return { ok: true, label: 'Vacío' }; const lvl = player.positions?.[posCode]; return lvl ? { ok: true, label: lvl } : { ok: false, label: 'Fuera de posición' }; }
function roleLineColorClass(posCode) { return posCode.startsWith('POR') ? 'rp-POR' : (posCode.startsWith('DF') || posCode.startsWith('CR')) ? 'rp-DEF' : posCode.startsWith('MCD') ? 'rp-MCD' : posCode.startsWith('MC') ? 'rp-MC' : posCode.startsWith('MP') ? 'rp-MP' : 'rp-DL'; }

function buildPitchRoleSelectHtml(phase, slotIdx, posCode, currentRole, extraClass = '', prefixLabel = '') {
  const roles = getRolesForPos(posCode, phase);
  const readOnly = isReadOnlyUser();
  const phaseLabel = phase === 'sp' ? 'Sin balón' : 'Con balón';
  const opts = roles.map(r => `<option value="${escapeHtml(r.name)}" ${r.name === currentRole ? 'selected' : ''}>${prefixLabel ? `${prefixLabel}: ` : ''}${escapeHtml(r.name)}</option>`).join('');
  return `<select class="tac-role-select ${extraClass || roleLineColorClass(posCode)}" ${readOnly ? 'disabled' : ''} title="Rol ${phaseLabel}: ${escapeHtml(currentRole)} (clic para cambiar)" onclick="event.stopPropagation()" onmousedown="event.stopPropagation()" onpointerdown="event.stopPropagation()" ondragstart="event.stopPropagation(); event.preventDefault();" onchange="event.stopPropagation(); changeSlotRoleFromPitch('${phase}', ${slotIdx}, this.value)">${opts}</select>`;
}

function buildMiniCombinedPitchHtml(cpSlots, spSlots, compact = true, interactive = false) {
  const entries = getCombinedEntries(cpSlots, spSlots), nodes = entries.map(e => {
    const p = appState.squad.find(x => x.id === e.playerId), leftPct = ((e.midCol + 0.5) / 5) * 100, topPct = ((e.midRow + 0.5) / 6) * 100, cpAbbr = e.cpPos ? getRoleAbbr(e.cpPos, e.cpRole, 'cp') : '-', spAbbr = e.spPos ? getRoleAbbr(e.spPos, e.spRole, 'sp') : '-', rolePill = e.mode === 'both' ? `${cpAbbr}/${spAbbr}` : e.mode === 'cpOnly' ? `${cpAbbr} (CP)` : `${spAbbr} (SP)`, posRef = e.cpPos || e.spPos || 'MC_C', posText = e.mode === 'both' ? (e.cpPos === e.spPos ? getPosObj(e.cpPos).short : `${getPosObj(e.cpPos).short}/${getPosObj(e.spPos).short}`) : getPosObj(posRef).short, unavail = p && !isPlayerAvailable(p), surname = p ? p.name.trim().split(' ').slice(-1)[0] : 'Vacío';
    const roleControlHtml = !compact
      ? `<div class="tac-role-select-stack">${e.cpSlotIdx !== null ? `<span class="tac-role-pill tac-role-readonly rp-cp-mini" title="Con balón: ${escapeHtml(e.cpRole)}">CP: ${escapeHtml(e.cpRole)}</span>` : ''}${e.spSlotIdx !== null ? `<span class="tac-role-pill tac-role-readonly rp-sp-mini" title="Sin balón: ${escapeHtml(e.spRole)}">SP: ${escapeHtml(e.spRole)}</span>` : ''}</div>`
      : `<span class="tac-role-pill ${roleLineColorClass(posRef)}">${escapeHtml(rolePill)}</span>`;
    return `<div style="position:absolute; left:${leftPct.toFixed(2)}%; top:${topPct.toFixed(2)}%; transform:translate(-50%,-50%); z-index:3;"><div class="tac-player-node ${unavail ? 'unavailable-node' : ''}" ${interactive ? `draggable="true" data-combidx="${e.entryIdx}"` : ''} style="${interactive ? 'cursor:grab;' : 'cursor:default;'} ${!p ? 'opacity:0.75;' : ''}" title="${p ? escapeHtml(p.name + ' (Promedio CP / SP)') : 'Sin asignar'}"><div class="tac-node-top"><span class="tac-shirt-num tabular">${p ? p.number : '-'}</span>${!compact ? `<span class="tac-pos-sub">${escapeHtml(posText)}</span>` : ''}</div>${roleControlHtml}<span class="tac-pname">${escapeHtml(p ? surname : posText)}</span></div></div>`;
  }).join('');
  return `<div class="fm-v-pitch" style="display:block;"><div class="vp-halfway"></div><div class="vp-circle"></div><div class="vp-box-top"></div><div class="vp-box-bot"></div>${nodes}</div>`;
}
function getSuitLevelRank(p, posCode) { const lvl = p.positions?.[posCode]; if (lvl === 'Natural' || p.posCode === posCode) return 3; if (lvl === 'Eficaz') return 2; if (lvl === 'Competente') return 1; return 0; }
function buildDepthChartPitchHtml(cpSlots, spSlots) {
  const entries = getCombinedEntries(cpSlots, spSlots), cards = entries.map(e => {
    const posRef = e.cpPos || e.spPos || 'MC_C', posShort = e.mode === 'both' ? (e.cpPos === e.spPos ? getPosObj(e.cpPos).short : `${getPosObj(e.cpPos).short}/${getPosObj(e.spPos).short}`) : getPosObj(posRef).short, leftPct = ((e.midCol + 0.5) / 5) * 100, topPct = ((e.midRow + 0.5) / 6) * 100;
    const otherSamePosStarterIds = new Set(entries.filter(other => other.entryIdx !== e.entryIdx && (other.cpPos === posRef || other.spPos === posRef) && other.playerId).map(other => other.playerId));
    const starter = e.playerId ? appState.squad.find(x => x.id === e.playerId) : null, candidates = appState.squad.filter(p => p.id !== e.playerId && !otherSamePosStarterIds.has(p.id) && getSuitLevelRank(p, posRef) > 0).sort((a, b) => (isPlayerAvailable(b) - isPlayerAvailable(a)) || (getSuitLevelRank(b, posRef) - getSuitLevelRank(a, posRef)) || (a.number - b.number)), orderedList = starter ? [starter, ...candidates] : candidates;
    const rowsHtml = orderedList.length ? orderedList.map((p, idx) => { const isStarter = starter && p.id === starter.id, avail = isPlayerAvailable(p), rk = getSuitLevelRank(p, posRef), badgeCls = !avail ? 'no' : rk === 3 ? 'nat' : rk === 2 ? 'efi' : 'com', badgeTxt = !avail ? 'No' : rk === 3 ? 'Nat' : rk === 2 ? 'Efi' : 'Com', surname = p.name.trim().split(' ').slice(-1)[0]; return `<div class="depth-row ${isStarter ? 'is-starter' : ''} ${!avail ? 'is-unavail' : ''}" title="#${p.number} ${escapeHtml(p.name)} — ${avail ? 'Disponible' : 'No disponible'}"><span class="depth-rank">${idx + 1}</span><span class="depth-name">${escapeHtml(surname)}</span><span class="depth-badge ${badgeCls}">${badgeTxt}</span></div>`; }).join('') : `<div class="hint-text" style="text-align:center; padding:6px 2px; font-size:9.5px;">Sin jugadores</div>`;
    return `<div style="position:absolute; left:${leftPct.toFixed(2)}%; top:${topPct.toFixed(2)}%; transform:translate(-50%,-50%); z-index:3;"><div class="depth-pos-card"><div class="depth-card-head"><span class="depth-card-pos">${escapeHtml(posShort)}</span><span class="depth-card-count tabular">${orderedList.length}</span></div><div class="depth-rows-list">${rowsHtml}</div></div></div>`;
  }).join('');
  return `<div class="fm-v-pitch" style="display:block;"><div class="vp-halfway"></div><div class="vp-circle"></div><div class="vp-box-top"></div><div class="vp-box-bot"></div>${cards}</div>`;
}

function renderVerticalPitch(phase) {
  if (phase === 'combined') return `<div class="pitch-panel"><div class="pitch-panel-top"><span class="phase-tag">Vista Combinada (CP / SP)</span><span class="hint-text">Solo visualización de roles • Arrastra para intercambiar</span></div>${buildMiniCombinedPitchHtml(appState.tactics.cpSlots, appState.tactics.spSlots, false, true)}</div>`;
  const slots = getPhaseSlots(phase), otherPhase = phase === 'cp' ? 'sp' : 'cp', otherSlots = getPhaseSlots(otherPhase), sys = detectTacticalSystem(slots), cellMap = new Map(); slots.forEach(s => cellMap.set(`${s.row}-${s.col}`, s));
  let cellsHtml = '';
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) {
    const slot = cellMap.get(`${r}-${c}`);
    if (slot) { const p = appState.squad.find(x => x.id === slot.playerId), suit = getPosSuitabilityText(p, slot.pos), unavail = p && !isPlayerAvailable(p), surname = p ? p.name.trim().split(' ').slice(-1)[0] : 'Vacío', otherSlot = p ? otherSlots.find(o => o.playerId === p.id) : null, similHtml = !p ? '' : otherSlot ? `<span class="tac-simil-sub is-${otherPhase}">${otherPhase.toUpperCase()}:${escapeHtml(getPosObj(otherSlot.pos).short)}</span>` : `<span class="tac-simil-sub is-none">${otherPhase.toUpperCase()}:-</span>`, roleSelectHtml = buildPitchRoleSelectHtml(phase, slot.slotIdx, slot.pos, slot.role); cellsHtml += `<div class="vp-cell" data-vphase="${phase}" data-vrow="${r}" data-vcol="${c}" data-slotidx="${slot.slotIdx}"><div class="tac-player-node ${!suit.ok ? 'unfamiliar' : ''} ${unavail ? 'unavailable-node' : ''}" draggable="true" data-dragslot="${slot.slotIdx}" data-dragphase="${phase}" data-pid="${p ? p.id : ''}"><div class="tac-node-top"><span class="tac-shirt-num tabular">${p ? p.number : '-'}</span><span class="tac-pos-sub">${escapeHtml(getPosObj(slot.pos).short)}</span></div>${roleSelectHtml}<span class="tac-pname">${escapeHtml(surname)}</span>${similHtml}</div></div>`; }
    else if (r === 5 && c !== 2) cellsHtml += `<div class="vp-cell" style="pointer-events:none; opacity:0;"></div>`;
    else cellsHtml += `<div class="vp-cell drop-available" data-vphase="${phase}" data-vrow="${r}" data-vcol="${c}"></div>`;
  }
  return `<div class="pitch-panel"><div class="pitch-panel-top">${phase === 'cp' ? '<span class="phase-tag cp">Con posesión</span>' : '<span class="phase-tag sp">Sin posesión</span>'}<span class="hint-text tabular">${escapeHtml(sys.shape)}</span></div><div class="fm-v-pitch"><div class="vp-halfway"></div><div class="vp-circle"></div><div class="vp-box-top"></div><div class="vp-box-bot"></div>${cellsHtml}</div></div>`;
}

function swapCombinedPlayers(entryA, entryB) {
  const cpSlots = appState.tactics.cpSlots, spSlots = appState.tactics.spSlots, swapInArray = (arr, idxA, idxB, pidA, pidB) => { const sA = idxA !== null ? arr[idxA] : null, sB = idxB !== null ? arr[idxB] : null; if (sA && sB) { const tmp = sA.playerId; sA.playerId = sB.playerId; sB.playerId = tmp; } else if (sA && !sB) { const dup = pidB ? arr.find(s => s.playerId === pidB) : null; if (dup) dup.playerId = sA.playerId; sA.playerId = pidB; } else if (sB && !sA) { const dup = pidA ? arr.find(s => s.playerId === pidA) : null; if (dup) dup.playerId = sB.playerId; sB.playerId = pidA; } };
  swapInArray(cpSlots, entryA.cpSlotIdx, entryB.cpSlotIdx, entryA.playerId, entryB.playerId); swapInArray(spSlots, entryA.spSlotIdx, entryB.spSlotIdx, entryA.playerId, entryB.playerId);
}

function renderTacticsView() {
  enforceSingleGoalkeeper();
  const workspace = document.getElementById('tacPitchWorkspace'), grid = document.getElementById('pitchesGrid'), phase = appState.tactics.phaseView, isSingle = phase !== 'both';
  workspace.classList.toggle('single-pitch-mode', isSingle); document.querySelectorAll('[data-phase]').forEach(b => b.classList.toggle('active', b.dataset.phase === phase));
  if (!isSingle) { grid.classList.remove('single'); grid.innerHTML = renderVerticalPitch('cp') + renderVerticalPitch('sp'); } else { grid.classList.add('single'); grid.innerHTML = renderVerticalPitch(phase); }
  if (phase === 'combined') {
    const entries = getCombinedEntries(appState.tactics.cpSlots, appState.tactics.spSlots);
    grid.querySelectorAll('[data-combidx]').forEach(node => { const idx = Number(node.dataset.combidx); node.addEventListener('dragstart', e => { if (isReadOnlyUser() || e.target?.closest?.('select')) { e.preventDefault(); return; } dragCombinedIdx = idx; e.dataTransfer.effectAllowed = 'move'; }); node.addEventListener('dragover', e => { if (dragCombinedIdx !== null && dragCombinedIdx !== idx) { e.preventDefault(); node.classList.add('simil-active-node'); } }); node.addEventListener('dragleave', () => node.classList.remove('simil-active-node')); node.addEventListener('drop', e => { e.preventDefault(); node.classList.remove('simil-active-node'); if (!requireEditPermission()) return; if (dragCombinedIdx === null || dragCombinedIdx === idx) return; swapCombinedPlayers(entries[dragCombinedIdx], entries[idx]); dragCombinedIdx = null; saveState(); renderTacticsView(); showToast('Jugadores intercambiados en Con posesión y Sin posesión'); }); node.addEventListener('click', e => { if (e.target?.closest?.('select')) return; openTacCombinedModal(entries[idx]); }); });
  } else {
    grid.querySelectorAll('.tac-player-node').forEach(node => {
      node.addEventListener('dragstart', e => { if (isReadOnlyUser() || e.target?.closest?.('select')) { e.preventDefault(); return; } dragPayload = { slotIdx: Number(node.dataset.dragslot), phase: node.dataset.dragphase }; e.dataTransfer.effectAllowed = 'move'; });
      node.addEventListener('click', e => { if (e.target?.closest?.('select')) return; openTacSlotModal(Number(node.dataset.dragslot), node.dataset.dragphase); });
      node.addEventListener('mouseenter', () => { const pid = Number(node.dataset.pid), curPhase = node.dataset.dragphase; if (!pid) return; if (phase === 'both') grid.querySelectorAll(`.tac-player-node[data-pid="${pid}"]`).forEach(n => n.classList.add('simil-active-node')); else { const otherPhase = curPhase === 'cp' ? 'sp' : 'cp', otherSlot = getPhaseSlots(otherPhase).find(s => s.playerId === pid); if (otherSlot) { const targetCell = grid.querySelector(`.vp-cell[data-vphase="${curPhase}"][data-vrow="${otherSlot.row}"][data-vcol="${otherSlot.col}"]`); if (targetCell) { targetCell.classList.add('simil-ghost-target'); targetCell.setAttribute('data-simil-label', `${otherPhase.toUpperCase()}: ${getPosObj(otherSlot.pos).short}`); } } } });
      node.addEventListener('mouseleave', () => { grid.querySelectorAll('.simil-active-node').forEach(n => n.classList.remove('simil-active-node')); grid.querySelectorAll('.simil-ghost-target').forEach(c => { c.classList.remove('simil-ghost-target'); c.removeAttribute('data-simil-label'); }); });
    });
    grid.querySelectorAll('.vp-cell.drop-available, .vp-cell[data-slotidx]').forEach(cell => {
      cell.addEventListener('dragover', e => { if (dragPayload && cell.dataset.vphase === dragPayload.phase) { e.preventDefault(); cell.classList.add('drag-over'); } });
      cell.addEventListener('dragleave', () => cell.classList.remove('drag-over'));
      cell.addEventListener('drop', e => {
        e.preventDefault(); cell.classList.remove('drag-over'); if (!requireEditPermission()) return; if (!dragPayload || cell.dataset.vphase !== dragPayload.phase) return;
        const phaseUsed = dragPayload.phase, targetRow = Number(cell.dataset.vrow), targetCol = Number(cell.dataset.vcol), targetSlotIdx = cell.dataset.slotidx !== undefined ? Number(cell.dataset.slotidx) : null, slots = getPhaseSlots(phaseUsed), srcSlot = slots[dragPayload.slotIdx];
        if (targetSlotIdx !== null && targetSlotIdx !== dragPayload.slotIdx) { const dstSlot = slots[targetSlotIdx], tmp = srcSlot.playerId; srcSlot.playerId = dstSlot.playerId; dstSlot.playerId = tmp; showToast(`Intercambiados en ${phaseUsed === 'cp' ? 'Con posesión' : 'Sin posesión'}`); }
        else if (targetSlotIdx === null) { const newPosCode = gridToPosCode(targetRow, targetCol); if (newPosCode === 'POR_C' && slots.some(s => s !== srcSlot && s.pos === 'POR_C')) { dragPayload = null; return showToast('Solo se permite 1 arquero en la cancha'); } if (srcSlot.pos === 'POR_C' && newPosCode !== 'POR_C') { dragPayload = null; return showToast('El puesto de arquero es único; intercambia jugadores si deseas cambiarlo'); } const player = appState.squad.find(p => p.id === srcSlot.playerId); srcSlot.row = targetRow; srcSlot.col = targetCol; srcSlot.pos = newPosCode; const rL = getRolesForPos(newPosCode, phaseUsed), pref = phaseUsed === 'sp' ? player?.roleSP : player?.roleCP; srcSlot.role = (player && rL.some(r => r.name === pref)) ? pref : rL[0].name; showToast(`Movido a ${getPosObj(newPosCode).label} (${phaseUsed.toUpperCase()})`); }
        dragPayload = null; saveState(); renderTacticsView();
      });
    });
  }
  renderDetectedFormations(); renderTacticsRosterAndSubs(); updateTacticsAvailabilityBar(); applyReadOnlyUiState();
}

function updateTacticsAvailabilityBar() { const total = appState.squad.length, avail = appState.squad.filter(isPlayerAvailable).length; document.getElementById('tacAvailableCount').textContent = `${avail} / ${total}`; document.getElementById('tacAvailableBar').style.width = (total ? Math.round((avail / total) * 100) : 0) + '%'; }
function changeSlotRoleFromPitch(phase, slotIdx, roleName) { if (!requireEditPermission()) return; const s = getPhaseSlots(phase)[slotIdx]; if (!s) return; s.role = roleName; saveState(); renderTacticsView(); showToast(`Rol ${phase === 'sp' ? 'Sin balón' : 'Con balón'}: ${roleName}`); }
function changeSlotRoleFromTable(phase, slotIdx, roleName) { changeSlotRoleFromPitch(phase, slotIdx, roleName); }
function formatPlayerKnownPositions(p) { return p ? Object.keys(p.positions || { [p.posCode]: 'Natural' }).map(c => getPosObj(c).short).join(', ') : '-'; }
function assignCombinedPlayerFromTable(entryIdx, newPidStr) { if (!requireEditPermission()) return; const entries = getCombinedEntries(appState.tactics.cpSlots, appState.tactics.spSlots), entry = entries[entryIdx]; if (!entry) return; const newPid = newPidStr ? Number(newPidStr) : null, assignInArr = (arr, slotIdx) => { if (slotIdx === null) return; if (newPid) { const dup = arr.find(s => s.playerId === newPid && s.slotIdx !== slotIdx); if (dup) dup.playerId = arr[slotIdx].playerId; } arr[slotIdx].playerId = newPid; }; assignInArr(appState.tactics.cpSlots, entry.cpSlotIdx); assignInArr(appState.tactics.spSlots, entry.spSlotIdx); saveState(); renderTacticsView(); showToast('Jugador actualizado en ambas fases'); }

function renderTacticsRosterAndSubs() {
  const phase = appState.tactics.phaseView, cpSlots = appState.tactics.cpSlots, spSlots = appState.tactics.spSlots, activeUsedIds = phase === 'cp' ? new Set(cpSlots.map(s => s.playerId).filter(Boolean)) : phase === 'sp' ? new Set(spSlots.map(s => s.playerId).filter(Boolean)) : new Set([...cpSlots, ...spSlots].map(s => s.playerId).filter(Boolean)), benchPlayers = appState.squad.filter(p => !activeUsedIds.has(p.id)), subsIds = benchPlayers.slice(0, 9).map(p => p.id);
  appState.tactics.subs = subsIds; document.getElementById('subsCountLabel').textContent = `${subsIds.length} de 9`;
  document.getElementById('subsGrid').innerHTML = subsIds.map((pid, i) => { const p = appState.squad.find(x => x.id === pid), unavail = !isPlayerAvailable(p); return `<div class="sub-chip ${unavail ? 'is-unavail' : ''}" onclick="openSwapSubPrompt(${p.id})"><span><strong class="text-royal">S${i + 1}</strong> ${escapeHtml(p.name.split(' ').slice(-1)[0])}</span><span class="sub-pos-lbl">${unavail ? escapeHtml(p.availability.reason) : escapeHtml(getPosObj(p.posCode).short)}</span></div>`; }).join('');
  document.getElementById('tacSquadTotal').textContent = `${appState.squad.length} en plantel`;
  const thead = document.querySelector('.tac-roster-panel thead');
  if (phase === 'both') {
    thead.innerHTML = `<tr><th>CP</th><th>Jugador (CP)</th><th>SP</th><th>Jugador (SP)</th></tr>`;
    const rows = cpSlots.map((cs, i) => { const ss = spSlots[i], optsCP = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === cs.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)}</option>`).join(''), optsSP = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === ss.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)}</option>`).join(''); return `<tr><td><span class="sit-badge sit-cp">${escapeHtml(getPosObj(cs.pos).short)}</span></td><td><select class="input-control" onchange="assignPlayerToSlot('cp', ${i}, this.value)">${optsCP}</select></td><td><span class="sit-badge sit-sp">${escapeHtml(getPosObj(ss.pos).short)}</span></td><td><select class="input-control" onchange="assignPlayerToSlot('sp', ${i}, this.value)">${optsSP}</select></td></tr>`; }).join('');
    document.getElementById('tacSelectionTableBody').innerHTML = rows + benchPlayers.map((p, i) => `<tr class="row-dimmed"><td><span class="sit-badge sit-sub">S${i + 1}</span></td><td colspan="2" class="text-strong">${p.number}. ${escapeHtml(p.name)} (${escapeHtml(getPosObj(p.posCode).short)})</td><td>${availBadgeHtml(p, true)}</td></tr>`).join(''); return;
  }
  if (phase === 'combined') {
    const entries = getCombinedEntries(cpSlots, spSlots); thead.innerHTML = `<tr><th>CP</th><th>SP</th><th>Jugador</th><th>Posic.</th><th>Disp.</th><th title="Goles">G</th><th title="Asistencias">A</th><th title="Amarillas">TA</th><th title="Rojas">TR</th><th title="Media">Med.</th></tr>`;
    const rows = entries.map(e => { const p = appState.squad.find(x => x.id === e.playerId), agg = p ? aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total : { goals: 0, assists: 0, yellow: 0, red: 0, avgRating: '-', pj: 0 }, opts = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === e.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)} (${getPosObj(sq.posCode).short})${!isPlayerAvailable(sq) ? ' [No disp.]' : ''}</option>`).join(''); return `<tr><td>${e.cpPos ? `<span class="sit-badge sit-cp">${escapeHtml(getPosObj(e.cpPos).short)}</span>` : '<span class="text-muted">-</span>'}</td><td>${e.spPos ? `<span class="sit-badge sit-sp">${escapeHtml(getPosObj(e.spPos).short)}</span>` : '<span class="text-muted">-</span>'}</td><td><select class="input-control" onchange="assignCombinedPlayerFromTable(${e.entryIdx}, this.value)">${opts}</select></td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${p ? availBadgeHtml(p, true) : '-'}</td><td class="tabular">${p ? agg.goals : '-'}</td><td class="tabular">${p ? agg.assists : '-'}</td><td class="tabular text-gold">${p ? agg.yellow : '-'}</td><td class="tabular text-danger">${p ? agg.red : '-'}</td><td class="tabular">${p && agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join('');
    document.getElementById('tacSelectionTableBody').innerHTML = rows + benchPlayers.map((p, i) => { const agg = aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total; return `<tr class="row-dimmed"><td><span class="sit-badge sit-sub">S${i + 1}</span></td><td>-</td><td class="text-strong">${p.number}. ${escapeHtml(p.name)}</td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${availBadgeHtml(p, true)}</td><td class="tabular">${agg.goals}</td><td class="tabular">${agg.assists}</td><td class="tabular text-gold">${agg.yellow}</td><td class="tabular text-danger">${agg.red}</td><td class="tabular">${agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join(''); return;
  }
  const slots = getPhaseSlots(phase), otherPhase = phase === 'cp' ? 'sp' : 'cp', otherSlots = getPhaseSlots(otherPhase), similHeader = phase === 'cp' ? 'SP' : 'CP';
  thead.innerHTML = `<tr><th>Pos</th><th title="Posición en ${similHeader}">${similHeader}</th><th>Jugador</th><th>Posic.</th><th>Disp.</th><th title="Goles">G</th><th title="Asistencias">A</th><th title="Amarillas">TA</th><th title="Rojas">TR</th><th title="Media">Med.</th></tr>`;
  const starterRows = slots.map(s => { const p = appState.squad.find(x => x.id === s.playerId), agg = p ? aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total : { goals: 0, assists: 0, yellow: 0, red: 0, avgRating: '-', pj: 0 }, opts = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === s.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)} (${getPosObj(sq.posCode).short})${!isPlayerAvailable(sq) ? ' [No disp.]' : ''}</option>`).join(''), otherSlot = p ? otherSlots.find(o => o.playerId === p.id) : null, similCell = !p ? '-' : otherSlot ? `<span class="sit-badge ${otherPhase === 'sp' ? 'sit-sp' : 'sit-cp'}">${escapeHtml(getPosObj(otherSlot.pos).short)}</span>` : `<span class="hint-text">-</span>`; return `<tr><td><span class="sit-badge ${phase === 'sp' ? 'sit-sp' : 'sit-cp'}">${escapeHtml(getPosObj(s.pos).short)}</span></td><td style="white-space:nowrap;">${similCell}</td><td><select class="input-control" onchange="assignPlayerToSlot('${phase}', ${s.slotIdx}, this.value)">${opts}</select></td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${p ? availBadgeHtml(p, true) : '-'}</td><td class="tabular">${p ? agg.goals : '-'}</td><td class="tabular">${p ? agg.assists : '-'}</td><td class="tabular text-gold">${p ? agg.yellow : '-'}</td><td class="tabular text-danger">${p ? agg.red : '-'}</td><td class="tabular">${p && agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join('');
  document.getElementById('tacSelectionTableBody').innerHTML = starterRows + benchPlayers.map((p, i) => { const agg = aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total, otherSlot = otherSlots.find(o => o.playerId === p.id), similCell = otherSlot ? `<span class="sit-badge ${otherPhase === 'sp' ? 'sit-sp' : 'sit-cp'}">${escapeHtml(getPosObj(otherSlot.pos).short)}</span>` : '-'; return `<tr class="row-dimmed"><td><span class="sit-badge sit-sub">S${i + 1}</span></td><td>${similCell}</td><td class="text-strong">${p.number}. ${escapeHtml(p.name)}</td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${availBadgeHtml(p, true)}</td><td class="tabular">${agg.goals}</td><td class="tabular">${agg.assists}</td><td class="tabular text-gold">${agg.yellow}</td><td class="tabular text-danger">${agg.red}</td><td class="tabular">${agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join('');
}

function assignPlayerToSlot(phase, slotIdx, playerIdStr) { if (!requireEditPermission()) return; const pid = playerIdStr ? Number(playerIdStr) : null, slots = getPhaseSlots(phase); if (pid) { const ex = slots.find(s => s.playerId === pid && s.slotIdx !== slotIdx); if (ex) ex.playerId = slots[slotIdx].playerId; } slots[slotIdx].playerId = pid; saveState(); renderTacticsView(); }
function openSwapSubPrompt(subPid) { if (!requireEditPermission()) return; const sub = appState.squad.find(p => p.id === subPid); if (!sub) return; if (appState.tactics.phaseView === 'combined') { const entries = getCombinedEntries(appState.tactics.cpSlots, appState.tactics.spSlots), targetEntry = entries.find(e => e.cpPos === sub.posCode) || entries.find(e => getPosObj(e.cpPos || e.spPos).line === getPosObj(sub.posCode).line) || entries[entries.length - 1]; return openTacCombinedModal(targetEntry, subPid); } const ph = appState.tactics.phaseView === 'sp' ? 'sp' : 'cp', slots = getPhaseSlots(ph), target = slots.find(s => s.pos === sub.posCode) || slots.find(s => getPosObj(s.pos).line === getPosObj(sub.posCode).line) || slots[10]; openTacSlotModal(target.slotIdx, ph, subPid); }
function openTacCombinedModalByIdx(entryIdx) { const entries = getCombinedEntries(appState.tactics.cpSlots, appState.tactics.spSlots); if (entries[entryIdx]) openTacCombinedModal(entries[entryIdx]); }

function openTacCombinedModal(entry, preselectPid = null) {
  if (!requireEditPermission()) return;
  tsEditPhase = 'combined'; tsEditCpIdx = entry.cpSlotIdx; tsEditSpIdx = entry.spSlotIdx; tsTempPlayerId = preselectPid !== null ? preselectPid : entry.playerId; tsTempRoleCP = entry.cpSlotIdx !== null ? appState.tactics.cpSlots[entry.cpSlotIdx].role : ''; tsTempRoleSP = entry.spSlotIdx !== null ? appState.tactics.spSlots[entry.spSlotIdx].role : ''; tsActiveMode = entry.cpSlotIdx !== null ? 'cp' : 'sp';
  document.getElementById('tacSlotModalTitle').textContent = 'Combinada: Jugador en Ambas Fases (Roles solo lectura)'; document.getElementById('tsPhasePosLabel').textContent = 'Posición en Combinada (CP / SP)';
  const pSel = document.getElementById('tsPlayerSelect'); pSel.innerHTML = `<option value="">-- Vacío --</option>` + appState.squad.map(p => `<option value="${p.id}">${p.number}. ${escapeHtml(p.name)} (${getPosObj(p.posCode).short})${!isPlayerAvailable(p) ? ' [No disp.]' : ''}</option>`).join(''); pSel.value = tsTempPlayerId || ''; pSel.onchange = () => { tsTempPlayerId = pSel.value ? Number(pSel.value) : null; renderTacSlotValidation(); renderTacSlotRoles(); };
  const posSel = document.getElementById('tsPosSelect'), cpLabel = entry.cpPos ? getPosObj(entry.cpPos).short : '-', spLabel = entry.spPos ? getPosObj(entry.spPos).short : '-'; posSel.innerHTML = `<option value="FIXED">CP: ${escapeHtml(cpLabel)} / SP: ${escapeHtml(spLabel)} (Fijas)</option>`; posSel.value = 'FIXED'; posSel.disabled = true;
  document.querySelectorAll('[data-tsmode]').forEach(b => { const mode = b.dataset.tsmode, enabled = (mode === 'cp' && tsEditCpIdx !== null) || (mode === 'sp' && tsEditSpIdx !== null); b.style.display = enabled ? 'block' : 'none'; b.classList.toggle('active', mode === tsActiveMode); });
  renderTacSlotValidation(); renderTacSlotRoles(); openModal('tacSlotModal');
}
function openTacSlotModal(slotIdx, phase = 'cp', preselectPid = null) {
  if (!requireEditPermission()) return;
  editingTacSlotIdx = slotIdx; tsEditPhase = phase; const slots = getPhaseSlots(phase), slot = slots[slotIdx]; tsTempPlayerId = preselectPid !== null ? preselectPid : slot.playerId; tsTempPos = slot.pos; tsTempRole = slot.role;
  document.getElementById('tacSlotModalTitle').textContent = `Configurar Puesto (${phase === 'sp' ? 'Sin Balón - SP' : 'Con Balón - CP'})`; document.getElementById('tsPhasePosLabel').textContent = phase === 'sp' ? 'Posición Sin Posesión (SP)' : 'Posición Con Posesión (CP)';
  const pSel = document.getElementById('tsPlayerSelect'); pSel.innerHTML = `<option value="">-- Vacío --</option>` + appState.squad.map(p => `<option value="${p.id}">${p.number}. ${escapeHtml(p.name)} (${getPosObj(p.posCode).short})${!isPlayerAvailable(p) ? ' [No disp.]' : ''}</option>`).join(''); pSel.value = tsTempPlayerId || ''; pSel.onchange = () => { tsTempPlayerId = pSel.value ? Number(pSel.value) : null; renderTacSlotValidation(); renderTacSlotRoles(); };
  const hasOtherGK = slots.some(s => s.slotIdx !== slotIdx && s.pos === 'POR_C'), posSel = document.getElementById('tsPosSelect'); posSel.disabled = false;
  posSel.innerHTML = POSITIONS_CATALOG.filter(pos => !(hasOtherGK && pos.code === 'POR_C') && !(slot.pos === 'POR_C' && pos.code !== 'POR_C')).map(pos => `<option value="${pos.code}">${escapeHtml(pos.label)}</option>`).join(''); posSel.value = tsTempPos; posSel.onchange = () => { tsTempPos = posSel.value; const rL = getRolesForPos(tsTempPos, tsEditPhase); if (!rL.some(r => r.name === tsTempRole)) tsTempRole = rL[0].name; renderTacSlotValidation(); renderTacSlotRoles(); };
  document.querySelectorAll('[data-tsmode]').forEach(b => { const match = b.dataset.tsmode === tsEditPhase; b.classList.toggle('active', match); b.style.display = match ? 'block' : 'none'; });
  renderTacSlotValidation(); renderTacSlotRoles(); openModal('tacSlotModal');
}
document.querySelectorAll('[data-tsmode]').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('[data-tsmode]').forEach(b => b.classList.remove('active')); btn.classList.add('active'); tsActiveMode = btn.dataset.tsmode; renderTacSlotValidation(); renderTacSlotRoles(); }));
function renderTacSlotValidation() {
  const banner = document.getElementById('tsValidationBanner'), p = appState.squad.find(x => x.id === tsTempPlayerId);
  if (!p) { banner.innerHTML = `<span class="text-muted">Puesto vacío.</span>`; return; }
  if (tsEditPhase === 'combined') { const cpPos = tsEditCpIdx !== null ? appState.tactics.cpSlots[tsEditCpIdx].pos : null, spPos = tsEditSpIdx !== null ? appState.tactics.spSlots[tsEditSpIdx].pos : null; banner.innerHTML = `<div class="flex-between" style="flex-wrap:wrap;"><span><strong>${escapeHtml(p.name)}</strong> • ${availBadgeHtml(p)}</span><span class="hint-text">CP (${cpPos ? getPosObj(cpPos).short : '-'}): <span class="text-royal">${escapeHtml(cpPos ? getPosSuitabilityText(p, cpPos).label : '-')}</span> • SP (${spPos ? getPosObj(spPos).short : '-'}): <span class="text-gold">${escapeHtml(spPos ? getPosSuitabilityText(p, spPos).label : '-')}</span></span></div>`; return; }
  const suit = getPosSuitabilityText(p, tsTempPos), prefRole = tsEditPhase === 'sp' ? p.roleSP : p.roleCP, roleMatch = prefRole === tsTempRole, otherPhase = tsEditPhase === 'cp' ? 'sp' : 'cp', otherSlot = getPhaseSlots(otherPhase).find(s => s.playerId === p.id), similTxt = otherSlot ? `Símil en ${otherPhase.toUpperCase()}: ${getPosObj(otherSlot.pos).short}` : `No asignado en ${otherPhase.toUpperCase()}`;
  banner.innerHTML = `<div class="flex-between" style="flex-wrap:wrap;"><span><strong>${escapeHtml(p.name)}</strong> en ${escapeHtml(getPosObj(tsTempPos).label)}: <span class="${suit.ok ? 'text-success' : 'text-gold'}">${escapeHtml(suit.label)}</span> • ${availBadgeHtml(p)}</span><span class="hint-text">${escapeHtml(similTxt)} • Rol propio: <span class="${roleMatch ? 'text-success' : 'text-royal'}">${escapeHtml(prefRole)}</span></span></div>`;
}
function renderTacSlotRoles() {
  const mode = tsEditPhase === 'combined' ? tsActiveMode : tsEditPhase, posForList = tsEditPhase === 'combined' ? (mode === 'cp' ? appState.tactics.cpSlots[tsEditCpIdx]?.pos : appState.tactics.spSlots[tsEditSpIdx]?.pos) : tsTempPos, selected = tsEditPhase === 'combined' ? (mode === 'cp' ? tsTempRoleCP : tsTempRoleSP) : tsTempRole, roles = getRolesForPos(posForList, mode), p = appState.squad.find(x => x.id === tsTempPlayerId), playerPref = p ? (mode === 'sp' ? p.roleSP : p.roleCP) : '', container = document.getElementById('tsRoleOptions');
  if (tsEditPhase === 'combined') {
    const activeRole = roles.find(r => r.name === selected) || { name: selected || 'Sin asignar', desc: 'Rol configurado desde la vista de fase correspondiente.' };
    container.innerHTML = `<div class="role-option-card selected" style="cursor:default;"><div class="role-opt-title flex-between"><span>${escapeHtml(activeRole.name)}</span><span class="hint-text" style="font-size:11px;">Solo visualización</span></div><div class="role-opt-desc">${escapeHtml(activeRole.desc)}</div></div><div class="hint-text" style="margin-top:6px;">Para cambiar este rol, hazlo directamente en la cancha desde Con posesión, Sin posesión o Ambos.</div>`;
    return;
  }
  container.innerHTML = roles.map(r => `<div class="role-option-card ${r.name === selected ? 'selected' : ''}" data-tsrole="${escapeHtml(r.name)}"><div class="role-opt-title flex-between"><span>${escapeHtml(r.name)}</span>${r.name === playerPref ? '<span class="text-success" style="font-size:11px;">Rol propio</span>' : ''}</div><div class="role-opt-desc">${escapeHtml(r.desc)}</div></div>`).join('');
  container.querySelectorAll('[data-tsrole]').forEach(card => card.addEventListener('click', () => { tsTempRole = card.dataset.tsrole; renderTacSlotValidation(); renderTacSlotRoles(); }));
}
document.getElementById('btnSaveTacSlot').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  if (tsEditPhase === 'combined') { const updatePhase = (arr, idx) => { if (idx === null) return; if (tsTempPlayerId) { const dup = arr.find(s => s.playerId === tsTempPlayerId && s.slotIdx !== idx); if (dup) dup.playerId = arr[idx].playerId; } arr[idx].playerId = tsTempPlayerId; }; updatePhase(appState.tactics.cpSlots, tsEditCpIdx); updatePhase(appState.tactics.spSlots, tsEditSpIdx); saveState(); closeModal('tacSlotModal'); renderTacticsView(); return showToast('Jugador actualizado en ambas fases'); }
  const slots = getPhaseSlots(tsEditPhase), slot = slots[editingTacSlotIdx]; if (tsTempPlayerId) { const dup = slots.find(s => s.playerId === tsTempPlayerId && s.slotIdx !== editingTacSlotIdx); if (dup) dup.playerId = slot.playerId; } slot.playerId = tsTempPlayerId; slot.pos = tsTempPos; slot.role = tsTempRole; saveState(); closeModal('tacSlotModal'); renderTacticsView(); showToast(`Puesto ${tsEditPhase.toUpperCase()} actualizado`);
});
// ===== MÓDULO ANÁLISIS EN VIVO / REGISTRO UNIFICADO + MAPA DE CALOR =====
let liveTimerInterval = null;
let pendingLiveModalContext = null;
let pendingQuickPlayerCtx = null;
let liveStatsPeriodFilter = 'ALL';
let liveAnalysisViewMode = 'tagger'; // 'tagger' | 'heatmap'
let heatmapPeriodFilter = 'ALL';     // 'ALL' | '1T' | '2T'
let heatmapEventFilter = 'ALL';      // 'ALL' | 'Recuperación' | 'Pérdida' | 'Falta' | 'Lateral' | 'SetPieces' | 'Remates'

const LATERAL_COLUMNS = [
  { key: 'salida', label: 'Lat. Salida' },
  { key: 'constr', label: 'Lat. Constr.' },
  { key: 'creac',  label: 'Lat. Creac.' },
  { key: 'final',  label: 'Lat. Final.' }
];

function setRecordMode(mode) { appState.liveAnalysis.recordMode = mode; if (!appState.liveAnalysis.basicData) appState.liveAnalysis.basicData = createDefaultBasicData(); if (!isReadOnlyUser()) saveState(); renderPartidoView(); }
function setLiveAnalysisViewMode(vMode) { liveAnalysisViewMode = vMode; renderPartidoView(); }
function setHeatmapPeriod(p) { heatmapPeriodFilter = p; renderPartidoView(); }
function setHeatmapEventFilter(f) { heatmapEventFilter = f; renderPartidoView(); }

function getActiveAttackDirection() { const la = appState.liveAnalysis, d1 = la.dir1T || 'right'; return (la.period === '2T' || la.period === 'FT') ? (d1 === 'right' ? 'left' : 'right') : d1; }
function setAttackDirection(dir) { if (!requireEditPermission()) return; appState.liveAnalysis.dir1T = dir; saveState(); renderPartidoView(); showToast(`1T: ${dir === 'right' ? 'Ataca Derecha' : 'Ataca Izquierda'} • 2T automático: ${dir === 'right' ? 'Izquierda' : 'Derecha'}`); }

function copyTacticsFullToAnalysis() { if (!requireEditPermission()) return; const la = appState.liveAnalysis, cpSlots = JSON.parse(JSON.stringify(appState.tactics.cpSlots)), spSlots = JSON.parse(JSON.stringify(appState.tactics.spSlots)); la.submittedCpSlots = cpSlots; la.submittedSpSlots = spSlots; la.submittedFormationCP = detectTacticalSystem(cpSlots).shape; la.submittedFormationSP = detectTacticalSystem(spSlots).shape; la.submittedStyle = appState.tactics.style; la.submittedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); saveState(); renderPartidoView(); showToast(`Formación y titulares copiados (${la.submittedFormationCP})`); }
function copyTacticsShapeEmptyToAnalysis() { if (!requireEditPermission()) return; const la = appState.liveAnalysis, cpSlots = JSON.parse(JSON.stringify(appState.tactics.cpSlots)).map(s => ({ ...s, playerId: null })), spSlots = JSON.parse(JSON.stringify(appState.tactics.spSlots)).map(s => ({ ...s, playerId: null })); la.submittedCpSlots = cpSlots; la.submittedSpSlots = spSlots; la.submittedFormationCP = detectTacticalSystem(cpSlots).shape; la.submittedFormationSP = detectTacticalSystem(spSlots).shape; la.submittedStyle = appState.tactics.style; la.submittedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); saveState(); renderPartidoView(); showToast(`Formación ${la.submittedFormationCP} copiada vacía`); }
function clearAnalysisLineup() { if (!requireEditPermission()) return; const la = appState.liveAnalysis; if (!la.submittedCpSlots) return copyTacticsShapeEmptyToAnalysis(); la.submittedCpSlots.forEach(s => { s.playerId = null; }); if (la.submittedSpSlots) la.submittedSpSlots.forEach(s => { s.playerId = null; }); saveState(); renderPartidoView(); showToast('Titulares limpiados (formación conservada)'); }

function assignAnalysisStarter(entryIdx, newPidStr) {
  if (!requireEditPermission()) return;
  const la = appState.liveAnalysis;
  if (!la.submittedCpSlots || !la.submittedSpSlots) { la.submittedCpSlots = JSON.parse(JSON.stringify(appState.tactics.cpSlots)); la.submittedSpSlots = JSON.parse(JSON.stringify(appState.tactics.spSlots)); }
  const entries = getCombinedEntries(la.submittedCpSlots, la.submittedSpSlots), entry = entries[entryIdx]; if (!entry) return;
  const newPid = newPidStr ? Number(newPidStr) : null, assignInArr = (arr, slotIdx) => { if (slotIdx === null || !arr[slotIdx]) return; if (newPid) { const dup = arr.find(s => s.playerId === newPid && s.slotIdx !== slotIdx); if (dup) dup.playerId = arr[slotIdx].playerId; } arr[slotIdx].playerId = newPid; };
  assignInArr(la.submittedCpSlots, entry.cpSlotIdx); assignInArr(la.submittedSpSlots, entry.spSlotIdx);
  la.submittedFormationCP = detectTacticalSystem(la.submittedCpSlots).shape; la.submittedFormationSP = detectTacticalSystem(la.submittedSpSlots).shape; la.submittedStyle = appState.tactics.style; la.submittedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  saveState(); renderPartidoView();
}

function getAnalysisBaseSlots() { const la = appState.liveAnalysis; return { cpSlots: (la.submittedCpSlots && la.submittedCpSlots.length) ? la.submittedCpSlots : appState.tactics.cpSlots, spSlots: (la.submittedSpSlots && la.submittedSpSlots.length) ? la.submittedSpSlots : appState.tactics.spSlots, isSubmitted: Boolean(la.submittedCpSlots && la.submittedCpSlots.length) }; }
function formatMatchClock(sec) { const s = Math.max(0, Math.floor(sec || 0)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function getLiveMinuteNumber(sec) { const s = Math.max(0, Math.floor(sec || 0)); if (s === 0 && appState.liveAnalysis.period === 'PRE') return 0; return Math.floor(s / 60) + 1; }
function periodLabelText(period) { return { PRE: 'Previa', '1T': '1er Tiempo', HT: 'Entretiempo', '2T': '2do Tiempo', FT: 'Finalizado' }[period] || period; }

function ensureLiveTimerLoop() {
  const la = appState.liveAnalysis;
  if (la.running && !liveTimerInterval) {
    liveTimerInterval = setInterval(() => {
      if (!appState.liveAnalysis.running) { clearInterval(liveTimerInterval); liveTimerInterval = null; return; }
      appState.liveAnalysis.elapsedSeconds += 1; saveState();
      const clockEl = document.getElementById('liveClockDisplay'); if (clockEl) { clockEl.textContent = formatMatchClock(appState.liveAnalysis.elapsedSeconds); clockEl.classList.add('running'); }
      const minBadgeEl = document.getElementById('liveMinuteBadge'); if (minBadgeEl) minBadgeEl.textContent = `Min ${getLiveMinuteNumber(appState.liveAnalysis.elapsedSeconds)}'`;
    }, 1000);
  } else if (!la.running && liveTimerInterval) { clearInterval(liveTimerInterval); liveTimerInterval = null; }
}

function pushLiveEvent(ev) {
  const la = appState.liveAnalysis, sec = la.elapsedSeconds || 0, newEv = { id: 'lev_' + Date.now() + '_' + Math.floor(Math.random() * 1000), timestampSec: sec, minuteNum: getLiveMinuteNumber(sec), timeDisplay: formatMatchClock(sec), period: la.period, ...ev };
  la.events.unshift(newEv); saveState(); if (activePartidoTab === 'analysis') renderPartidoView(); return newEv;
}

function advanceMatchStage() {
  if (!requireEditPermission()) return;
  const la = appState.liveAnalysis;
  if (la.period === 'PRE') { la.elapsedSeconds = 0; la.period = '1T'; la.running = true; const dirTxt = (la.dir1T || 'right') === 'right' ? 'Ataca Derecha' : 'Ataca Izquierda'; pushLiveEvent({ category: 'Período', side: 'neutral', polarity: 'period', zoneLabel: 'General', detail: `Inicio 1er Tiempo (${dirTxt})` }); ensureLiveTimerLoop(); return showToast(`Minutero iniciado: 1er Tiempo (${dirTxt})`); }
  if (la.period === '1T') { if (!confirm('¿Confirmas cerrar el 1er Tiempo y pasar al Entretiempo?')) return; la.running = false; la.period = 'HT'; ensureLiveTimerLoop(); pushLiveEvent({ category: 'Período', side: 'neutral', polarity: 'period', zoneLabel: 'General', detail: `Fin 1er Tiempo (${formatMatchClock(la.elapsedSeconds)})` }); return showToast('1er Tiempo cerrado'); }
  if (la.period === 'HT') { const halfSec = (Math.max(1, Number(la.halfMinutes) || 45)) * 60; la.period = '2T'; if (la.elapsedSeconds < halfSec) la.elapsedSeconds = halfSec; la.running = true; const d2 = (la.dir1T || 'right') === 'right' ? 'left' : 'right', dirTxt = d2 === 'right' ? 'Ataca Derecha' : 'Ataca Izquierda'; pushLiveEvent({ category: 'Período', side: 'neutral', polarity: 'period', zoneLabel: 'General', detail: `Comienzo 2do Tiempo (${dirTxt})` }); ensureLiveTimerLoop(); return showToast(`Minutero iniciado: 2do Tiempo (${dirTxt})`); }
  if (la.period === '2T') { if (!confirm('¿Confirmas finalizar el partido y detener el minutero?')) return; la.running = false; la.period = 'FT'; ensureLiveTimerLoop(); pushLiveEvent({ category: 'Período', side: 'neutral', polarity: 'period', zoneLabel: 'General', detail: `Final del Partido (${la.goalsFor} - ${la.goalsAgainst})` }); return showToast('Partido finalizado'); }
}

function toggleLiveTimer() { if (!requireEditPermission()) return; const la = appState.liveAnalysis; if (la.period === 'PRE') return advanceMatchStage(); if (la.period === 'HT' || la.period === 'FT') return showToast('Usa el botón de etapa para continuar o finalizar'); la.running = !la.running; saveState(); ensureLiveTimerLoop(); renderPartidoView(); }
function nudgeLiveClock(deltaSec) { if (!requireEditPermission()) return; appState.liveAnalysis.elapsedSeconds = Math.max(0, (appState.liveAnalysis.elapsedSeconds || 0) + deltaSec); saveState(); renderPartidoView(); }
function setLiveClockManual(minVal) { if (!requireEditPermission()) return; appState.liveAnalysis.elapsedSeconds = Math.max(0, parseInt(minVal, 10) || 0) * 60; saveState(); renderPartidoView(); }
function loadMatchIntoLiveAnalysis(scheduledId) { const m = (appState.scheduledMatches || []).find(x => x.id === scheduledId); if (!m) return; const la = appState.liveAnalysis; la.scheduledId = m.id; la.date = m.date || TODAY; la.competition = m.competition || 'Liga Nacional'; la.rival = m.rival || ''; la.venue = m.venue || 'Local'; if (!isReadOnlyUser()) saveState(); renderPartidoView(); showToast(`Partido cargado: vs ${la.rival}`); }
function resetLiveAnalysis() { if (!requireEditPermission()) return; if (!confirm('¿Reiniciar el registro actual y borrar los datos de esta sesión?')) return; if (liveTimerInterval) { clearInterval(liveTimerInterval); liveTimerInterval = null; } const prevMode = appState.liveAnalysis.recordMode || 'analyzed'; appState.liveAnalysis = createDefaultLiveAnalysis(); appState.liveAnalysis.recordMode = prevMode; liveStatsPeriodFilter = 'ALL'; liveAnalysisViewMode = 'tagger'; saveState(); renderPartidoView(); showToast('Registro reiniciado'); }

function getLiveOnPitchPlayers() {
  const { cpSlots, spSlots } = getAnalysisBaseSlots(), starterIds = getCombinedEntries(cpSlots, spSlots).map(e => e.playerId).filter(Boolean), currentIds = [...starterIds];
  [...(appState.liveAnalysis.events || [])].reverse().filter(e => e.category === 'Cambio' && e.outId && e.inId).forEach(sb => { const idx = currentIds.indexOf(sb.outId); if (idx !== -1) currentIds[idx] = sb.inId; else if (!currentIds.includes(sb.inId)) currentIds.push(sb.inId); });
  return currentIds.map(id => appState.squad.find(p => p.id === id)).filter(Boolean);
}
function renderQuickPlayerModalContent(title, subtitle, players, skipText) { document.getElementById('qpModalTitle').textContent = title; document.getElementById('qpEventSubtitle').textContent = subtitle; document.getElementById('qpSkipBtn').textContent = skipText; document.getElementById('qpDorsalGrid').innerHTML = players.map(p => { const surname = p.name.trim().split(' ').slice(-1)[0]; return `<button type="button" class="qp-player-btn" onclick="assignQuickPlayerToEvent(${p.id})"><span class="qp-num">#${p.number}</span><span class="qp-name">${escapeHtml(surname)}</span></button>`; }).join('') || `<div class="empty-state" style="grid-column:span 3; padding:12px;">Sin titulares cargados aún. Rellénalos abajo en "Alineación Titular del Partido".</div>`; }
function openQuickPlayerPopup(eventId, title, subtitle, mode = 'normal') { pendingQuickPlayerCtx = { eventId, mode }; renderQuickPlayerModalContent(title, subtitle, getLiveOnPitchPlayers(), 'Omitir / Sin dorsal (Esc)'); openModal('quickPlayerModal'); }

function assignQuickPlayerToEvent(playerId) {
  if (!pendingQuickPlayerCtx) return closeModal('quickPlayerModal');
  const la = appState.liveAnalysis, ev = la.events.find(e => e.id === pendingQuickPlayerCtx.eventId), p = appState.squad.find(x => x.id === playerId);
  if (!ev || !p) { pendingQuickPlayerCtx = null; return closeModal('quickPlayerModal'); }
  const surname = p.name.trim().split(' ').slice(-1)[0];
  if (pendingQuickPlayerCtx.mode === 'goal_scorer') { ev.playerId = p.id; ev.playerNumber = p.number; ev.playerName = p.name; ev.scorerId = p.id; ev.detail = `Gol • #${p.number} ${surname}`; saveState(); renderPartidoView(); pendingQuickPlayerCtx = { eventId: ev.id, mode: 'goal_assist' }; renderQuickPlayerModalContent('¿Quién dio la asistencia?', `Gol de #${p.number} ${surname} • Paso 2 de 2`, getLiveOnPitchPlayers().filter(x => x.id !== p.id), 'Sin Asistencia / Confirmar Gol (Esc)'); return; }
  if (pendingQuickPlayerCtx.mode === 'goal_assist') { ev.assistId = p.id; ev.assistNumber = p.number; ev.assistName = p.name; const scNum = ev.playerNumber ? `#${ev.playerNumber} ` : '', scName = ev.playerName ? ev.playerName.trim().split(' ').slice(-1)[0] : 'Mi Club'; ev.detail = `Gol • ${scNum}${scName} (Asis: #${p.number} ${surname})`; saveState(); renderPartidoView(); showToast(`Gol de ${scNum}${scName} • Asistencia #${p.number} ${surname}`); pendingQuickPlayerCtx = null; return closeModal('quickPlayerModal'); }
  ev.playerId = p.id; ev.playerNumber = p.number; ev.playerName = p.name; ev.detail = `${ev.baseDetail || ev.detail} • #${p.number} ${surname}`; saveState(); renderPartidoView(); showToast(`${ev.category}: #${p.number} ${p.name}`); pendingQuickPlayerCtx = null; closeModal('quickPlayerModal');
}
function skipQuickPlayerAssign() { if (pendingQuickPlayerCtx && pendingQuickPlayerCtx.mode === 'goal_assist') { const ev = appState.liveAnalysis.events.find(e => e.id === pendingQuickPlayerCtx.eventId); if (ev && ev.playerName) showToast(`Gol confirmado: #${ev.playerNumber} ${ev.playerName}`); } pendingQuickPlayerCtx = null; closeModal('quickPlayerModal'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('quickPlayerModal')?.classList.contains('open')) skipQuickPlayerAssign(); });

function recordEdgeEvent(category, locationLabel, side) { if (!requireEditPermission()) return; const polarity = side === 'A Favor' ? 'favor' : 'contra', baseDetail = `${category} (${side}) • ${locationLabel}`; pushLiveEvent({ category, side, polarity, zoneLabel: locationLabel, baseDetail, detail: baseDetail }); showToast(`${category} ${side} (${locationLabel}) • ${getLiveMinuteNumber(appState.liveAnalysis.elapsedSeconds)}'`); }
function recordZoneEvent(zoneId, actionType) { if (!requireEditPermission()) return; const z = ANALYSIS_ZONES.find(x => x.id === zoneId); if (!z) return; const polarity = actionType === 'Recuperación' ? 'favor' : 'contra', side = actionType === 'Recuperación' ? 'A Favor' : 'En Contra', baseDetail = `${actionType} — ${z.label}`, ev = pushLiveEvent({ category: actionType, side, polarity, zoneId: z.id, zoneLabel: z.label, third: z.third, baseDetail, detail: baseDetail }); if (actionType === 'Recuperación') openQuickPlayerPopup(ev.id, 'Asignar Recuperación', `${z.label} • ${ev.timeDisplay} (${ev.minuteNum}')`, 'normal'); else showToast(`${actionType} (${z.short}) • ${ev.minuteNum}'`); }
function recordZoneFoul(zoneId, side) { if (!requireEditPermission()) return; const z = ANALYSIS_ZONES.find(x => x.id === zoneId); if (!z) return; const polarity = side === 'A Favor' ? 'favor' : 'contra', baseDetail = `Falta (${side}) — ${z.label}`, ev = pushLiveEvent({ category: 'Falta', side, polarity, zoneId: z.id, zoneLabel: z.label, third: z.third, baseDetail, detail: baseDetail }); openQuickPlayerPopup(ev.id, `Asignar Falta (${side})`, `${z.label} • ${ev.timeDisplay} (${ev.minuteNum}')`, 'normal'); }
function recordQuickPadEvent(category, side) { if (!requireEditPermission()) return; const polarity = side === 'A Favor' ? 'favor' : 'contra', baseDetail = `${category} (${side})`, ev = pushLiveEvent({ category, side, polarity, zoneLabel: 'Zona Ofensiva', baseDetail, detail: baseDetail }); if (side === 'A Favor' && (category === 'Disparo al Arco' || category === 'Disparo Desviado')) openQuickPlayerPopup(ev.id, `Asignar ${category}`, `${ev.timeDisplay} (${ev.minuteNum}')`, 'normal'); else showToast(`${category} ${side} • ${ev.minuteNum}'`); }
function recordLiveGoal(side) { if (!requireEditPermission()) return; const la = appState.liveAnalysis; if (side === 'A Favor') { la.goalsFor = (la.goalsFor || 0) + 1; const baseDetail = 'Gol A Favor (Mi Club FC)', ev = pushLiveEvent({ category: 'Gol', side: 'A Favor', polarity: 'favor', zoneLabel: 'Área Rival', baseDetail, detail: baseDetail }); openQuickPlayerPopup(ev.id, 'Gol A Favor — Seleccionar Autor', `${ev.timeDisplay} (${ev.minuteNum}') • Paso 1 de 2`, 'goal_scorer'); } else { la.goalsAgainst = (la.goalsAgainst || 0) + 1; const baseDetail = `Gol En Contra (${la.rival || 'Rival'})`; pushLiveEvent({ category: 'Gol', side: 'En Contra', polarity: 'contra', zoneLabel: 'Área Propia', baseDetail, detail: baseDetail }); showToast(`Gol del rival registrado • ${getLiveMinuteNumber(la.elapsedSeconds)}'`); } }

function openLiveEventModal(type) {
  if (!requireEditPermission()) return;
  const la = appState.liveAnalysis, curMin = getLiveMinuteNumber(la.elapsedSeconds), titleEl = document.getElementById('liveEvModalTitle'), bodyEl = document.getElementById('liveEvModalBody'), starterIds = getLiveOnPitchPlayers().map(p => p.id), bench = appState.squad.filter(p => !starterIds.includes(p.id)), playerOpts = (allowNone = false, list = appState.squad) => (allowNone ? `<option value="">-- Ninguno / Opcional --</option>` : '') + list.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join('');
  pendingLiveModalContext = { type };
  if (type === 'Amarilla' || type === 'Roja') { titleEl.textContent = `Registrar Tarjeta ${type}`; bodyEl.innerHTML = `<div class="form-grid-2"><div><label class="field-label">Equipo Amonestado</label><select id="leCardTeam" class="input-control"><option value="En Contra">Mi Club FC (En Contra)</option><option value="A Favor">Rival (A Favor)</option></select></div><div><label class="field-label">Minuto</label><input type="number" id="leMin" class="input-control tabular" value="${curMin}" min="0" max="130" /></div></div><div id="leCardPlayerWrap"><label class="field-label">Jugador de Mi Club (Opcional)</label><select id="leCardPlayer" class="input-control">${playerOpts(true)}</select></div>`; document.getElementById('leCardTeam').onchange = e => { document.getElementById('leCardPlayerWrap').style.display = e.target.value === 'En Contra' ? 'block' : 'none'; }; }
  else if (type === 'Cambio') { titleEl.textContent = 'Registrar Cambio Táctico'; const onPitch = getLiveOnPitchPlayers(); bodyEl.innerHTML = `<div class="form-grid-3"><div><label class="field-label">Minuto</label><input type="number" id="leMin" class="input-control tabular" value="${curMin}" min="0" max="130" /></div><div><label class="field-label text-danger">Sale</label><select id="leSubOut" class="input-control">${playerOpts(false, onPitch.length ? onPitch : appState.squad)}</select></div><div><label class="field-label text-success">Entra</label><select id="leSubIn" class="input-control">${playerOpts(false, bench.length ? bench : appState.squad)}</select></div></div>`; }
  openModal('liveEventModal');
}
document.getElementById('btnConfirmLiveEv').addEventListener('click', () => {
  if (!requireEditPermission() || !pendingLiveModalContext) return;
  const minVal = Math.max(0, parseInt(document.getElementById('leMin')?.value, 10) || 0), type = pendingLiveModalContext.type;
  if (type === 'Amarilla' || type === 'Roja') { const side = document.getElementById('leCardTeam').value, playerId = side === 'En Contra' && document.getElementById('leCardPlayer').value ? Number(document.getElementById('leCardPlayer').value) : null, p = appState.squad.find(x => x.id === playerId), detail = side === 'En Contra' ? `Tarjeta ${type} (Mi Club${p ? ': #' + p.number + ' ' + p.name : ''})` : `Tarjeta ${type} al Rival`; pushLiveEvent({ category: `Tarjeta ${type}`, cardType: type, side, polarity: side === 'A Favor' ? 'amber' : 'contra', playerId, playerNumber: p?.number || null, playerName: p?.name || '', zoneLabel: 'General', minuteNum: minVal, detail }); }
  else if (type === 'Cambio') { const outId = Number(document.getElementById('leSubOut').value), inId = Number(document.getElementById('leSubIn').value), pOut = appState.squad.find(x => x.id === outId), pIn = appState.squad.find(x => x.id === inId); pushLiveEvent({ category: 'Cambio', side: 'A Favor', polarity: 'favor', outId, inId, playerNumber: pIn?.number || null, playerName: pIn?.name || '', zoneLabel: 'Banca', minuteNum: minVal, detail: `Cambio: Sale #${pOut?.number || '-'} ${pOut ? pOut.name : '-'} -> Entra #${pIn?.number || '-'} ${pIn ? pIn.name : '-'}` }); }
  pendingLiveModalContext = null; closeModal('liveEventModal'); showToast(`${type} registrado`);
});
function deleteLiveEvent(evId) { if (!requireEditPermission()) return; const la = appState.liveAnalysis, ev = la.events.find(x => x.id === evId); if (ev && ev.category === 'Gol') { if (ev.side === 'A Favor') la.goalsFor = Math.max(0, (la.goalsFor || 0) - 1); else la.goalsAgainst = Math.max(0, (la.goalsAgainst || 0) - 1); } la.events = la.events.filter(x => x.id !== evId); saveState(); renderPartidoView(); showToast('Evento eliminado'); }
function undoLastLiveEvent() { if (!requireEditPermission()) return; if (!appState.liveAnalysis.events.length) return showToast('No hay eventos para deshacer'); deleteLiveEvent(appState.liveAnalysis.events[0].id); }
function setLiveStatsPeriodFilter(periodKey) { liveStatsPeriodFilter = periodKey; renderPartidoView(); }

function computeLiveStats(events, periodFilter = 'ALL') {
  const list = (events || []).filter(e => periodFilter === 'ALL' || e.period === periodFilter), s = { recTotal: 0, perTotal: 0, recByThird: { Defensivo: 0, 'Medio Propio': 0, 'Medio Rival': 0, Ofensivo: 0 }, perByThird: { Defensivo: 0, 'Medio Propio': 0, 'Medio Rival': 0, Ofensivo: 0 }, shotOnFavor: 0, shotOnContra: 0, shotOffFavor: 0, shotOffContra: 0, foulFavor: 0, foulContra: 0, cornerFavor: 0, cornerContra: 0, latFavor: 0, latContra: 0, gkFavor: 0, gkContra: 0, yellowOurs: 0, yellowRival: 0, redOurs: 0, redRival: 0, subs: 0, zoneCounts: {} };
  ANALYSIS_ZONES.forEach(z => { s.zoneCounts[z.id] = { rec: 0, per: 0, foul: 0 }; });
  list.forEach(e => {
    if (e.category === 'Recuperación') { s.recTotal++; if (e.zoneId && s.zoneCounts[e.zoneId]) s.zoneCounts[e.zoneId].rec++; if (e.third && s.recByThird[e.third] !== undefined) s.recByThird[e.third]++; }
    else if (e.category === 'Pérdida') { s.perTotal++; if (e.zoneId && s.zoneCounts[e.zoneId]) s.zoneCounts[e.zoneId].per++; if (e.third && s.perByThird[e.third] !== undefined) s.perByThird[e.third]++; }
    else if (e.category === 'Disparo al Arco') { e.side === 'A Favor' ? s.shotOnFavor++ : s.shotOnContra++; }
    else if (e.category === 'Disparo Desviado') { e.side === 'A Favor' ? s.shotOffFavor++ : s.shotOffContra++; }
    else if (e.category === 'Falta') { e.side === 'A Favor' ? s.foulFavor++ : s.foulContra++; if (e.zoneId && s.zoneCounts[e.zoneId]) s.zoneCounts[e.zoneId].foul++; }
    else if (e.category === 'Córner') { e.side === 'A Favor' ? s.cornerFavor++ : s.cornerContra++; }
    else if (e.category === 'Lateral') { e.side === 'A Favor' ? s.latFavor++ : s.latContra++; }
    else if (e.category === 'Saque de Puerta') { e.side === 'A Favor' ? s.gkFavor++ : s.gkContra++; }
    else if (e.category === 'Tarjeta Amarilla') { e.side === 'En Contra' ? s.yellowOurs++ : s.yellowRival++; }
    else if (e.category === 'Tarjeta Roja') { e.side === 'En Contra' ? s.redOurs++ : s.redRival++; }
    else if (e.category === 'Cambio') { s.subs++; }
  });
  return s;
}

// ===== MAPA DE CALOR TÁCTICO NORMALIZADO (1T Y 2T AL MISMO LADO) =====
function getHeatBgColor(count, maxCount, filterType, isEdge = false) {
  if (!count || maxCount <= 0) return isEdge ? 'var(--bg-subtle)' : 'rgba(11, 13, 17, 0.22)';
  const r = Math.min(1, Math.max(0.25, count / maxCount));
  if (filterType === 'Recuperación') return `rgba(22, 163, 74, ${(0.28 + r * 0.56).toFixed(2)})`;
  if (filterType === 'Pérdida') return `rgba(220, 38, 38, ${(0.28 + r * 0.58).toFixed(2)})`;
  if (filterType === 'Falta') return `rgba(217, 119, 6, ${(0.28 + r * 0.58).toFixed(2)})`;
  if (filterType === 'Lateral') return `rgba(2, 132, 199, ${(0.18 + r * 0.45).toFixed(2)})`;
  if (filterType === 'SetPieces') return `rgba(197, 143, 36, ${(0.24 + r * 0.52).toFixed(2)})`;
  if (filterType === 'Remates') return `rgba(234, 88, 12, ${(0.30 + r * 0.55).toFixed(2)})`;
  // Impacto Total: amarillo -> naranja -> rojo intenso
  if (r < 0.45) return `rgba(243, 210, 122, ${(0.32 + r * 0.45).toFixed(2)})`;
  if (r < 0.78) return `rgba(245, 158, 11, ${(0.45 + r * 0.35).toFixed(2)})`;
  return `rgba(220, 38, 38, ${(0.58 + r * 0.30).toFixed(2)})`;
}

function buildTacticalHeatmapHtml(events, scope = 'live') {
  const periodEvs = (events || []).filter(e => heatmapPeriodFilter === 'ALL' || e.period === heatmapPeriodFilter);
  const zMap = {};
  ANALYSIS_ZONES.forEach(z => { zMap[z.id] = { ...z, rec: 0, per: 0, foulF: 0, foulC: 0, shotOnF: 0, shotOnC: 0, shotOffF: 0, shotOffC: 0, goalF: 0, goalC: 0, count: 0 }; });

  const latZones = [
    { key: 'Lat. Salida Izq', label: 'Lat. Salida (Izq)', wing: 'top', favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Constr. Izq', label: 'Lat. Constr. (Izq)', wing: 'top', favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Creac. Izq', label: 'Lat. Creac. (Izq)', wing: 'top', favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Final. Izq', label: 'Lat. Final. (Izq)', wing: 'top', favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Salida Der', label: 'Lat. Salida (Der)', wing: 'bot', favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Constr. Der', label: 'Lat. Constr. (Der)', wing: 'bot', favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Creac. Der', label: 'Lat. Creac. (Der)', wing: 'bot', favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Final. Der', label: 'Lat. Final. (Der)', wing: 'bot', favor: 0, contra: 0, count: 0 }
  ];
  const corners = {
    'Córner Defensivo (Izq)': { label: 'Córner Def. (Izq)', count: 0 },
    'Córner Ofensivo (Izq)':  { label: 'Córner Of. (Izq)',  count: 0 },
    'Córner Defensivo (Der)': { label: 'Córner Def. (Der)', count: 0 },
    'Córner Ofensivo (Der)':  { label: 'Córner Of. (Der)',  count: 0 }
  };
  const goalsBox = { 'Arco Propio': { count: 0 }, 'Arco Rival': { count: 0 } };

  periodEvs.forEach(e => {
    if (e.zoneId && zMap[e.zoneId]) {
      const z = zMap[e.zoneId];
      if (e.category === 'Recuperación') z.rec++;
      else if (e.category === 'Pérdida') z.per++;
      else if (e.category === 'Falta') { e.side === 'A Favor' ? z.foulF++ : z.foulC++; }
    } else if (e.category === 'Disparo al Arco' || e.category === 'Disparo Desviado' || e.category === 'Gol') {
      const zId = e.side === 'A Favor' ? 'z_2_4' : 'z_2_1';
      if (e.category === 'Disparo al Arco') e.side === 'A Favor' ? zMap[zId].shotOnF++ : zMap[zId].shotOnC++;
      else if (e.category === 'Disparo Desviado') e.side === 'A Favor' ? zMap[zId].shotOffF++ : zMap[zId].shotOffC++;
      else if (e.category === 'Gol') e.side === 'A Favor' ? zMap[zId].goalF++ : zMap[zId].goalC++;
    } else if (e.category === 'Lateral') {
      const lz = latZones.find(l => l.key === e.zoneLabel);
      if (lz) { e.side === 'A Favor' ? lz.favor++ : lz.contra++; }
    } else if (e.category === 'Córner' && corners[e.zoneLabel]) {
      corners[e.zoneLabel].count++;
    } else if (e.category === 'Saque de Puerta' && goalsBox[e.zoneLabel]) {
      goalsBox[e.zoneLabel].count++;
    }
  });

  // Calculo de conteo activo por filtro
  ANALYSIS_ZONES.forEach(az => {
    const z = zMap[az.id];
    if (heatmapEventFilter === 'Recuperación') z.count = z.rec;
    else if (heatmapEventFilter === 'Pérdida') z.count = z.per;
    else if (heatmapEventFilter === 'Falta') z.count = z.foulF + z.foulC;
    else if (heatmapEventFilter === 'Remates') z.count = z.shotOnF + z.shotOnC + z.shotOffF + z.shotOffC + z.goalF + z.goalC;
    else if (heatmapEventFilter === 'Lateral' || heatmapEventFilter === 'SetPieces') z.count = 0;
    else z.count = z.rec + z.per + z.foulF + z.foulC + z.shotOnF + z.shotOnC + z.shotOffF + z.shotOffC + z.goalF + z.goalC;
  });
  latZones.forEach(lz => { lz.count = (heatmapEventFilter === 'ALL' || heatmapEventFilter === 'Lateral') ? (lz.favor + lz.contra) : 0; });

  const cornerActive = key => (heatmapEventFilter === 'ALL' || heatmapEventFilter === 'SetPieces') ? corners[key].count : 0;
  const goalActive = key => (heatmapEventFilter === 'ALL' || heatmapEventFilter === 'SetPieces') ? goalsBox[key].count : 0;

  const zoneCountsArr = ANALYSIS_ZONES.map(az => zMap[az.id].count);
  const latCountsArr = latZones.map(lz => lz.count);
  const setPieceCountsArr = [cornerActive('Córner Defensivo (Izq)'), cornerActive('Córner Ofensivo (Izq)'), cornerActive('Córner Defensivo (Der)'), cornerActive('Córner Ofensivo (Der)'), goalActive('Arco Propio'), goalActive('Arco Rival')];

  const maxZone = Math.max(0, ...zoneCountsArr);
  const maxLat = Math.max(0, ...latCountsArr);
  const maxSet = Math.max(0, ...setPieceCountsArr);

  const totalZoneEvs = zoneCountsArr.reduce((a, b) => a + b, 0);
  const totalLatEvs = latCountsArr.reduce((a, b) => a + b, 0);
  const totalSetEvs = setPieceCountsArr.reduce((a, b) => a + b, 0);
  const totalFiltered = heatmapEventFilter === 'Lateral' ? totalLatEvs : heatmapEventFilter === 'SetPieces' ? totalSetEvs : (totalZoneEvs + (heatmapEventFilter === 'ALL' ? totalLatEvs + totalSetEvs : 0));

  // Zona de mayor impacto
  let topLabel = 'Sin eventos en filtro', topCount = 0;
  if (heatmapEventFilter === 'Lateral') {
    latZones.forEach(l => { if (l.count > topCount) { topCount = l.count; topLabel = l.label; } });
  } else if (heatmapEventFilter === 'SetPieces') {
    Object.entries(corners).forEach(([k, v]) => { if (v.count > topCount) { topCount = v.count; topLabel = v.label; } });
    Object.entries(goalsBox).forEach(([k, v]) => { if (v.count > topCount) { topCount = v.count; topLabel = k; } });
  } else {
    ANALYSIS_ZONES.forEach(az => { const z = zMap[az.id]; if (z.count > topCount) { topCount = z.count; topLabel = z.label; } });
  }
  const topPct = totalFiltered ? Math.round((topCount / totalFiltered) * 100) : 0;

  // Tercios y carriles (sobre las 12 zonas)
  const thirdSums = { Defensivo: 0, 'Medio Propio': 0, 'Medio Rival': 0, Ofensivo: 0 };
  const laneSums = { Izquierda: 0, Centro: 0, Derecha: 0 };
  ANALYSIS_ZONES.forEach(az => {
    const c = zMap[az.id].count;
    thirdSums[az.third] += c;
    laneSums[az.lane] += c;
  });
  const pctOf = (v, tot) => tot ? Math.round((v / tot) * 100) : 0;
  const laneDenom = totalZoneEvs + (heatmapEventFilter === 'Lateral' ? totalLatEvs : 0);
  const izqTot = laneSums.Izquierda + (heatmapEventFilter === 'Lateral' ? latZones.filter(l => l.wing === 'top').reduce((a, b) => a + b.count, 0) : 0);
  const derTot = laneSums.Derecha + (heatmapEventFilter === 'Lateral' ? latZones.filter(l => l.wing === 'bot').reduce((a, b) => a + b.count, 0) : 0);

  const renderLatStrip = wing => `<div class="lateral-4-strip">${latZones.filter(l => l.wing === wing).map(l => {
    const bg = getHeatBgColor(l.count, maxLat, heatmapEventFilter === 'ALL' ? 'Lateral' : heatmapEventFilter, true);
    const pct = totalLatEvs ? Math.round((l.count / totalLatEvs) * 100) : 0;
    return `<div class="hm-edge-cell" style="background:${bg};"><span class="hm-edge-title">${escapeHtml(l.label)}</span><span class="hm-edge-val">${l.count} ${l.count ? `<span style="font-size:10px;">(${pct}%)</span>` : ''}</span><span class="hm-edge-sub">F:${l.favor} • C:${l.contra}</span></div>`;
  }).join('')}</div>`;

  const renderCornerCell = key => {
    const c = corners[key], cnt = cornerActive(key), bg = getHeatBgColor(cnt, maxSet, 'SetPieces', true);
    return `<div class="hm-edge-cell" style="background:${bg};"><span class="hm-edge-title">${escapeHtml(c.label)}</span><span class="hm-edge-val">${cnt}</span></div>`;
  };
  const renderGoalCell = key => {
    const cnt = goalActive(key), bg = getHeatBgColor(cnt, maxSet, 'SetPieces', true);
    return `<div class="hm-edge-cell" style="background:${bg}; padding:10px 6px;"><span class="hm-edge-title">${escapeHtml(key)}</span><span class="hm-edge-val">${cnt}</span><span class="hm-edge-sub">${key === 'Arco Propio' ? 'Saque +' : 'Saque -'}</span></div>`;
  };

  const filterBtns = [
    { k: 'ALL', l: 'Impacto Total' },
    { k: 'Recuperación', l: 'Recuperaciones' },
    { k: 'Pérdida', l: 'Pérdidas' },
    { k: 'Falta', l: 'Faltas' },
    { k: 'Lateral', l: 'Laterales' },
    { k: 'SetPieces', l: 'Córners y Saques' },
    { k: 'Remates', l: 'Remates y Goles' }
  ];

  const legendColors =
    heatmapEventFilter === 'Recuperación' ? 'linear-gradient(90deg, rgba(22,163,74,0.22), rgba(22,163,74,0.9))' :
    heatmapEventFilter === 'Pérdida' ? 'linear-gradient(90deg, rgba(220,38,38,0.22), rgba(220,38,38,0.9))' :
    heatmapEventFilter === 'Falta' ? 'linear-gradient(90deg, rgba(217,119,6,0.22), rgba(217,119,6,0.9))' :
    heatmapEventFilter === 'Lateral' ? 'linear-gradient(90deg, rgba(2,132,199,0.22), rgba(2,132,199,0.85))' :
    'linear-gradient(90deg, rgba(243,210,122,0.35), rgba(245,158,11,0.78), rgba(220,38,38,0.88))';

  return `
    <div class="heatmap-panel">
      <div class="heatmap-controls-bar">
        <div class="stats-period-tabs" style="margin-bottom:0; min-width:290px;">
          <button type="button" class="stats-period-tab ${heatmapPeriodFilter === 'ALL' ? 'active' : ''}" onclick="setHeatmapPeriod('ALL')">Partido Completo</button>
          <button type="button" class="stats-period-tab ${heatmapPeriodFilter === '1T' ? 'active' : ''}" onclick="setHeatmapPeriod('1T')">1er Tiempo</button>
          <button type="button" class="stats-period-tab ${heatmapPeriodFilter === '2T' ? 'active' : ''}" onclick="setHeatmapPeriod('2T')">2do Tiempo</button>
        </div>
        <div class="heatmap-filter-pills">
          ${filterBtns.map(b => `<button type="button" class="hm-filter-btn ${heatmapEventFilter === b.k ? 'active' : ''}" onclick="setHeatmapEventFilter('${b.k}')">${b.l}</button>`).join('')}
        </div>
      </div>

      <div class="heatmap-insights-row">
        <div class="hm-insight-box"><div class="hm-insight-lbl">Eventos Filtrados (${heatmapPeriodFilter === 'ALL' ? '1T+2T' : heatmapPeriodFilter})</div><div class="hm-insight-val tabular">${totalFiltered} acciones</div></div>
        <div class="hm-insight-box"><div class="hm-insight-lbl">Zona de Mayor Impacto</div><div class="hm-insight-val">${escapeHtml(topLabel)}${topCount ? ` (${topCount} • ${topPct}%)` : ''}</div></div>
        <div class="hm-insight-box"><div class="hm-insight-lbl">Tercios (Def / Med P / Med R / Of)</div><div class="hm-insight-val tabular">${pctOf(thirdSums.Defensivo, totalZoneEvs)}% / ${pctOf(thirdSums['Medio Propio'], totalZoneEvs)}% / ${pctOf(thirdSums['Medio Rival'], totalZoneEvs)}% / ${pctOf(thirdSums.Ofensivo, totalZoneEvs)}%</div></div>
        <div class="hm-insight-box"><div class="hm-insight-lbl">Carriles (Izq / Centro / Der)</div><div class="hm-insight-val tabular">${pctOf(izqTot, laneDenom)}% / ${pctOf(laneSums.Centro, laneDenom)}% / ${pctOf(derTot, laneDenom)}%</div></div>
      </div>

      <div class="hm-norm-banner">
        <span>← DEFENDEMOS (ARCO PROPIO)</span>
        <span>MAPA NORMALIZADO (${heatmapPeriodFilter === 'ALL' ? '1T Y 2T AL MISMO LADO' : heatmapPeriodFilter})</span>
        <span>ATACAMOS (ARCO RIVAL) →</span>
      </div>

      <div class="edge-strip">${renderCornerCell('Córner Defensivo (Izq)')}${renderLatStrip('top')}${renderCornerCell('Córner Ofensivo (Izq)')}</div>
      <div class="map-pitch-row">
        ${renderGoalCell('Arco Propio')}
        <div class="map-12-zones">
          ${ANALYSIS_ZONES.map(az => {
            const z = zMap[az.id], bg = getHeatBgColor(z.count, maxZone, heatmapEventFilter, false), isHot = z.count > 0 && z.count === maxZone, pct = totalZoneEvs ? Math.round((z.count / totalZoneEvs) * 100) : 0;
            let subTxt = `R:${z.rec} P:${z.per} F:${z.foulF + z.foulC}`;
            if (heatmapEventFilter === 'Recuperación') subTxt = `Recup: ${z.rec}`;
            else if (heatmapEventFilter === 'Pérdida') subTxt = `Pérdidas: ${z.per}`;
            else if (heatmapEventFilter === 'Falta') subTxt = `F+:${z.foulF} • F-:${z.foulC}`;
            else if (heatmapEventFilter === 'Remates') subTxt = az.id === 'z_2_4' ? `Gol:${z.goalF} • Arco:${z.shotOnF} • Desv:${z.shotOffF}` : az.id === 'z_2_1' ? `Gol C:${z.goalC} • Arco C:${z.shotOnC}` : '-';
            return `<div class="hm-zone-cell ${isHot ? 'is-hotspot' : ''}" style="background:${bg};">
              <span class="hm-zone-name">${escapeHtml(az.label)}</span>
              <span class="hm-zone-val">${z.count}</span>
              ${z.count ? `<span class="hm-zone-pct">${pct}%</span>` : `<span class="hm-zone-pct" style="opacity:0.45;">0%</span>`}
              <span class="hm-zone-sub">${subTxt}</span>
            </div>`;
          }).join('')}
        </div>
        ${renderGoalCell('Arco Rival')}
      </div>
      <div class="edge-strip">${renderCornerCell('Córner Defensivo (Der)')}${renderLatStrip('bot')}${renderCornerCell('Córner Ofensivo (Der)')}</div>

      <div class="hm-scale-legend">
        <span>Intensidad de calor: Baja <span class="hm-gradient-bar" style="background:${legendColors};"></span> Alta (Zona de mayor impacto marcada en dorado)</span>
        <span class="hint-text">1T y 2T unificados: izquierda siempre es salida propia, derecha siempre es ataque al arco rival.</span>
      </div>
    </div>`;
}

function computePlayerVideoStatsFromEvents(events, playerId) {
  let rec = 0, shotsOn = 0, shotsOff = 0, foulFavor = 0, foulContra = 0; const zoneFreq = new Map();
  (events || []).forEach(e => { if (e.playerId !== playerId) return; if (e.category === 'Recuperación') rec++; else if (e.category === 'Disparo al Arco' && e.side === 'A Favor') shotsOn++; else if (e.category === 'Disparo Desviado' && e.side === 'A Favor') shotsOff++; else if (e.category === 'Falta' && e.side === 'A Favor') foulFavor++; else if (e.category === 'Falta' && e.side === 'En Contra') foulContra++; if (e.zoneId && e.zoneLabel) zoneFreq.set(e.zoneLabel, (zoneFreq.get(e.zoneLabel) || 0) + 1); });
  return { rec, shotsOn, shotsOff, foulFavor, foulContra, zonesText: [...zoneFreq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(z => z[0]).join(', ') };
}

function exportLiveAnalysisReport() {
  const la = appState.liveAnalysis, chrono = [...(la.events || [])].reverse(), { cpSlots, spSlots, isSubmitted } = getAnalysisBaseSlots(), entries = getCombinedEntries(cpSlots, spSlots), sysCP = la.submittedFormationCP || detectTacticalSystem(cpSlots).shape, sysSP = la.submittedFormationSP || detectTacticalSystem(spSlots).shape, csvEsc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [['REPORTE FUTBOL IN - ANALISIS DE PARTIDO'].map(csvEsc).join(','), ['Fecha', la.date || TODAY, 'Competicion', la.competition || 'Liga', 'Rival', la.rival || 'Rival', 'Marcador', `${la.goalsFor} - ${la.goalsAgainst}`, 'Sistema CP/SP', `${sysCP} / ${sysSP}`].map(csvEsc).join(','), '', [isSubmitted ? 'ALINEACION TITULAR DEL PARTIDO' : 'ALINEACION TITULAR (TACTICA ACTUAL)'].map(csvEsc).join(','), ['Pos CP/SP', 'Dorsal', 'Titular', 'Rol CP', 'Rol SP'].map(csvEsc).join(',')];
  entries.forEach(e => { const p = appState.squad.find(x => x.id === e.playerId), posLbl = e.mode === 'both' ? (e.cpPos === e.spPos ? getPosObj(e.cpPos).short : `${getPosObj(e.cpPos).short}/${getPosObj(e.spPos).short}`) : getPosObj(e.cpPos || e.spPos).short; lines.push([posLbl, p ? `#${p.number}` : '-', p ? p.name : 'Sin asignar', e.cpRole || '-', e.spRole || '-'].map(csvEsc).join(',')); });
  lines.push('', ['REGISTRO CRONOLOGICO DE EVENTOS'].map(csvEsc).join(','), ['Tiempo (Periodo)', 'Minuto', 'Reloj', 'Categoria', 'Bando', 'Zona', 'Dorsal', 'Jugador', 'Asistencia', 'Detalle'].map(csvEsc).join(','));
  chrono.forEach(e => { lines.push([periodLabelText(e.period), `${e.minuteNum}'`, e.timeDisplay, e.category, e.side || '-', e.zoneLabel || 'General', e.playerNumber ? `#${e.playerNumber}` : '-', e.playerName || '-', e.assistName ? `#${e.assistNumber} ${e.assistName}` : '-', e.detail].map(csvEsc).join(',')); });
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' }), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = `Reporte_FutbolIn_${(la.rival || 'Partido').replace(/[^a-zA-Z0-9_-]/g, '_')}_${la.date || TODAY}.csv`; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url); showToast('Reporte CSV exportado');
}

function transferLiveAnalysisToHistory() {
  if (!requireEditPermission()) return;
  const la = appState.liveAnalysis; if (!la.rival.trim()) return showToast('Ingresa el nombre del rival antes de guardar');
  la.running = false; ensureLiveTimerLoop();
  const dur = Math.max(90, getLiveMinuteNumber(la.elapsedSeconds), (Number(la.halfMinutes) || 45) * 2), base = getAnalysisBaseSlots(), cpSlots = JSON.parse(JSON.stringify(base.cpSlots)), spSlots = JSON.parse(JSON.stringify(base.spSlots)), chronological = [...la.events].reverse();
  const goals = chronological.filter(e => e.category === 'Gol' && e.side === 'A Favor').map(e => ({ min: e.minuteNum || 1, scorerId: e.scorerId || e.playerId || '', assistId: e.assistId || '' })), cards = chronological.filter(e => (e.category === 'Tarjeta Amarilla' || e.category === 'Tarjeta Roja') && e.side === 'En Contra' && e.playerId).map(e => ({ min: e.minuteNum || 1, type: e.cardType, playerId: e.playerId })), subs = chronological.filter(e => e.category === 'Cambio' && e.outId && e.inId).map(e => ({ min: e.minuteNum || 1, outId: e.outId, inId: e.inId }));
  const map = new Map(); getCombinedEntries(cpSlots, spSlots).forEach(e => { if (!e.playerId) return; map.set(e.playerId, { playerId: e.playerId, posCode: e.cpPos || e.spPos, isStarter: true, minutes: dur, goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 7.0 }); });
  subs.forEach(sub => { const outP = map.get(sub.outId), outPos = outP ? outP.posCode : (appState.squad.find(x => x.id === sub.inId)?.posCode || 'MC_C'); if (outP) outP.minutes = Math.min(dur, Math.max(0, sub.min)); if (sub.inId && !map.has(sub.inId)) map.set(sub.inId, { playerId: sub.inId, posCode: outPos, isStarter: false, minutes: Math.max(0, dur - sub.min), goals: 0, assists: 0, yellow: 0, red: 0, coachRating: 6.8 }); });
  goals.forEach(g => { if (g.scorerId && map.has(g.scorerId)) map.get(g.scorerId).goals++; if (g.assistId && map.has(g.assistId)) map.get(g.assistId).assists++; });
  cards.forEach(c => { if (c.playerId && map.has(c.playerId)) { if (c.type === 'Amarilla') map.get(c.playerId).yellow++; else map.get(c.playerId).red++; } });
  const participants = Array.from(map.values()).map(ps => ({ ...ps, videoStats: computePlayerVideoStatsFromEvents(la.events, ps.playerId) })), st = computeLiveStats(la.events, 'ALL'), summaryNote = `Partido Analizado: Rec ${st.recTotal} / Pér ${st.perTotal} | Tiros Arco ${st.shotOnFavor}-${st.shotOnContra} | Desviados ${st.shotOffFavor}-${st.shotOffContra} | Córners ${st.cornerFavor}-${st.cornerContra} | Laterales ${st.latFavor}-${st.latContra} | Faltas ${st.foulFavor}-${st.foulContra}`, matchId = 'pm_' + Date.now();
  const record = { id: matchId, date: la.date || TODAY, competition: la.competition || 'Liga Nacional', rival: la.rival.trim(), venue: la.venue || 'Local', analysisType: 'analyzed', goalsFor: Number(la.goalsFor) || 0, goalsAgainst: Number(la.goalsAgainst) || 0, formationCP: la.submittedFormationCP || detectTacticalSystem(cpSlots).shape, formationSP: la.submittedFormationSP || detectTacticalSystem(spSlots).shape, style: la.submittedStyle || appState.tactics.style, mentality: appState.tactics.mentality, cpSlots, spSlots, events: { goals, cards, subs }, playerStats: participants, notes: summaryNote, videoAnalysis: { stats: st, events: JSON.parse(JSON.stringify(la.events)) } };
  appState.playedMatches.unshift(record);
  participants.forEach(ps => { const p = appState.squad.find(x => x.id === ps.playerId); if (!p) return; if (!p.matchLogs) p.matchLogs = []; const vs = ps.videoStats, playerVideoNote = `Videoanálisis: Recup: ${vs.rec} • Tiros Arco: ${vs.shotsOn} • Desviados: ${vs.shotsOff} • Faltas (F/C): ${vs.foulFavor}/${vs.foulContra}${vs.zonesText ? ' • Zonas: ' + vs.zonesText : ''}`; p.matchLogs.unshift({ id: `${matchId}_${p.id}`, matchId, date: record.date, competition: record.competition, opponent: record.rival, posCode: ps.posCode, minutes: ps.minutes, goals: ps.goals, assists: ps.assists, yellow: ps.yellow, red: ps.red, coachRating: ps.coachRating, analysisType: 'analyzed', videoStats: vs, notes: playerVideoNote }); p.history.unshift({ date: record.date, type: 'stat', category: `Partido Analizado • ${record.competition}`, summary: `vs ${record.rival} (${record.goalsFor}-${record.goalsAgainst}) • ${getPosObj(ps.posCode).short} — ${ps.minutes}' | G:${ps.goals} A:${ps.assists} | Nota DT: ${ps.coachRating.toFixed(1)}`, note: playerVideoNote }); });
  if (la.scheduledId) appState.scheduledMatches = (appState.scheduledMatches || []).filter(m => m.id !== la.scheduledId);
  selectedPlayedMatchId = matchId; appState.liveAnalysis = createDefaultLiveAnalysis(); liveAnalysisViewMode = 'tagger'; saveState(); updateOpponentBanner(); switchPartidoTab('history'); showToast('Partido analizado guardado en Historial y Competición');
}

// ===== REGISTRO BÁSICO =====
function computeBasicParticipants() {
  const bd = appState.liveAnalysis.basicData || createDefaultBasicData(), dur = Number(bd.duration) || 90, map = new Map(), { cpSlots, spSlots } = getAnalysisBaseSlots();
  getCombinedEntries(cpSlots, spSlots).forEach(e => { if (!e.playerId) return; map.set(e.playerId, { playerId: e.playerId, posCode: e.cpPos || e.spPos, isStarter: true, minutes: dur, goals: 0, assists: 0, yellow: 0, red: 0 }); });
  (bd.subs || []).forEach(sub => { const outP = map.get(sub.outId), outPos = outP ? outP.posCode : (appState.squad.find(x => x.id === sub.inId)?.posCode || 'MC_C'); if (outP) outP.minutes = Math.min(dur, Math.max(0, Number(sub.min) || 0)); if (sub.inId && !map.has(sub.inId)) { map.set(sub.inId, { playerId: sub.inId, posCode: outPos, isStarter: false, minutes: Math.max(0, dur - (Number(sub.min) || 0)), goals: 0, assists: 0, yellow: 0, red: 0 }); if (!bd.ratings[sub.inId]) bd.ratings[sub.inId] = 6.8; } });
  (bd.goals || []).forEach(g => { if (g.scorerId && map.has(g.scorerId)) map.get(g.scorerId).goals++; if (g.assistId && map.has(g.assistId)) map.get(g.assistId).assists++; });
  (bd.cards || []).forEach(c => { if (c.playerId && map.has(c.playerId)) { if (c.type === 'Amarilla') map.get(c.playerId).yellow++; else map.get(c.playerId).red++; } });
  return Array.from(map.values()).map(r => ({ ...r, minutes: bd.minOverrides[r.playerId] !== undefined ? bd.minOverrides[r.playerId] : r.minutes, coachRating: bd.ratings[r.playerId] ?? 7.0 }));
}
function addBasicGoal() { if (!requireEditPermission()) return; const bd = appState.liveAnalysis.basicData, f = appState.tactics.cpSlots.find(s => s.playerId)?.playerId || appState.squad[0]?.id; bd.goals.push({ min: 45, scorerId: f, assistId: '' }); bd.goalsFor = bd.goals.length; saveState(); renderPartidoView(); }
function addBasicCard() { if (!requireEditPermission()) return; const bd = appState.liveAnalysis, f = appState.tactics.cpSlots.find(s => s.playerId)?.playerId || appState.squad[0]?.id; bd.basicData.cards.push({ min: 55, type: 'Amarilla', playerId: f }); saveState(); renderPartidoView(); }
function addBasicSub() { if (!requireEditPermission()) return; const bd = appState.liveAnalysis, sIds = appState.tactics.cpSlots.map(s => s.playerId).filter(Boolean), bench = appState.squad.filter(p => !sIds.includes(p.id) && isPlayerAvailable(p)), outId = sIds[sIds.length - 1] || appState.squad[0]?.id, inId = bench[0]?.id || appState.squad.find(p => p.id !== outId)?.id; bd.basicData.subs.push({ min: 65, outId, inId }); saveState(); renderPartidoView(); }
function saveBasicMatchToHistory() {
  if (!requireEditPermission()) return; const la = appState.liveAnalysis, bd = la.basicData || createDefaultBasicData(); if (!la.rival.trim()) return showToast('Ingresa el nombre del rival');
  const participants = computeBasicParticipants(); if (!participants.length) return showToast('Asigna titulares antes de guardar');
  const base = getAnalysisBaseSlots(), cpSlots = JSON.parse(JSON.stringify(base.cpSlots)), spSlots = JSON.parse(JSON.stringify(base.spSlots)), matchId = 'pm_' + Date.now(), notesTxt = bd.notes.trim() || 'Registro básico sin videoanálisis.';
  const record = { id: matchId, date: la.date || TODAY, competition: la.competition.trim() || 'Liga Nacional', rival: la.rival.trim(), venue: la.venue || 'Local', analysisType: 'basic', goalsFor: Number(bd.goalsFor) || 0, goalsAgainst: Number(bd.goalsAgainst) || 0, formationCP: detectTacticalSystem(cpSlots).shape, formationSP: detectTacticalSystem(spSlots).shape, style: appState.tactics.style, mentality: appState.tactics.mentality, cpSlots, spSlots, events: { goals: JSON.parse(JSON.stringify(bd.goals)), cards: JSON.parse(JSON.stringify(bd.cards)), subs: JSON.parse(JSON.stringify(bd.subs)) }, playerStats: participants, notes: notesTxt };
  appState.playedMatches.unshift(record);
  participants.forEach(ps => { const p = appState.squad.find(x => x.id === ps.playerId); if (!p) return; if (!p.matchLogs) p.matchLogs = []; p.matchLogs.unshift({ id: `${matchId}_${p.id}`, matchId, date: record.date, competition: record.competition, opponent: record.rival, posCode: ps.posCode, minutes: ps.minutes, goals: ps.goals, assists: ps.assists, yellow: ps.yellow, red: ps.red, coachRating: Number(ps.coachRating) || 7.0, analysisType: 'basic', notes: notesTxt }); p.history.unshift({ date: record.date, type: 'stat', category: `Registro Básico • ${record.competition}`, summary: `vs ${record.rival} (${record.goalsFor}-${record.goalsAgainst}) • ${getPosObj(ps.posCode).short} — ${ps.minutes}' | G:${ps.goals} A:${ps.assists} | Nota DT: ${Number(ps.coachRating).toFixed(1)}`, note: notesTxt }); });
  if (la.scheduledId) appState.scheduledMatches = (appState.scheduledMatches || []).filter(m => m.id !== la.scheduledId);
  selectedPlayedMatchId = matchId; appState.liveAnalysis = createDefaultLiveAnalysis(); saveState(); updateOpponentBanner(); switchPartidoTab('history'); showToast(`Partido básico vs ${record.rival} guardado`);
}
function updateMatchPlayerRating(matchId, playerId, newVal) { if (!requireEditPermission()) return; const m = (appState.playedMatches || []).find(x => x.id === matchId); if (!m) return; const rating = Math.min(10, Math.max(1, parseFloat(newVal) || 7.0)), ps = (m.playerStats || []).find(x => x.playerId === playerId); if (ps) ps.coachRating = rating; const p = appState.squad.find(x => x.id === playerId); if (p && p.matchLogs) { const log = p.matchLogs.find(l => l.matchId === matchId); if (log) log.coachRating = rating; } saveState(); showToast(`Nota DT actualizada (${rating.toFixed(1)})`); }

function renderSmartCornerBox(endSide, verticalPos, attackDir) { const isAttackingEnd = (endSide === 'right' && attackDir === 'right') || (endSide === 'left' && attackDir === 'left'), side = isAttackingEnd ? 'A Favor' : 'En Contra', cls = isAttackingEnd ? 'favor' : 'contra', boxCls = isAttackingEnd ? 'is-favor' : 'is-contra', wing = attackDir === 'right' ? (verticalPos === 'top' ? 'Izq' : 'Der') : (verticalPos === 'top' ? 'Der' : 'Izq'), zoneLabel = `${isAttackingEnd ? 'Córner Ofensivo' : 'Córner Defensivo'} (${wing})`; return `<div class="corner-direct-box ${boxCls}"><div class="corner-direct-lbl">${isAttackingEnd ? 'Ataque' : 'Defensa'} • ${wing}</div><button class="corner-single-btn ${cls}" onclick="recordEdgeEvent('Córner','${escapeHtml(zoneLabel)}','${side}')">Córner (${isAttackingEnd ? '+' : '-'})</button></div>`; }
function renderLateralBandHtml(verticalPos, attackDir) { const cols = attackDir === 'right' ? LATERAL_COLUMNS : [...LATERAL_COLUMNS].reverse(), wingName = attackDir === 'right' ? (verticalPos === 'top' ? 'Izq' : 'Der') : (verticalPos === 'top' ? 'Der' : 'Izq'); return `<div class="lateral-4-strip">${cols.map(col => `<div class="lat-seg-box"><div class="lat-seg-lbl">${escapeHtml(col.label)} (${wingName})</div><div class="direct-fc-pair"><button class="mini-fc-btn favor" onclick="recordEdgeEvent('Lateral','${escapeHtml(col.label + ' ' + wingName)}','A Favor')">Favor</button><button class="mini-fc-btn contra" onclick="recordEdgeEvent('Lateral','${escapeHtml(col.label + ' ' + wingName)}','En Contra')">Contra</button></div></div>`).join('')}</div>`; }
function renderSmartGoalBox(endSide, attackDir) { const isRivalGoal = (endSide === 'right' && attackDir === 'right') || (endSide === 'left' && attackDir === 'left'); if (isRivalGoal) return `<div class="goal-zone-box rival"><span>Arco Rival</span><button class="gk-single-btn contra" onclick="recordEdgeEvent('Saque de Puerta','Arco Rival','En Contra')">Saque Puerta (-)</button></div>`; return `<div class="goal-zone-box ours"><span>Arco Propio</span><button class="gk-single-btn favor" onclick="recordEdgeEvent('Saque de Puerta','Arco Propio','A Favor')">Saque Puerta (+)</button></div>`; }

// ===== VISTA COMPARTIDA: PRÓXIMO PARTIDO =====
function buildNextMatchSharedHtml(isPlayerView = false) {
  const sortedSched = (appState.scheduledMatches || []).slice().sort((a, b) => a.date.localeCompare(b.date)), nextMatch = sortedSched[0] || { date: TODAY, time: '18:30', competition: 'Liga Nacional', rival: 'Por agendar', venue: 'Local', notes: '' };
  const cpSlots = appState.tactics.cpSlots, spSlots = appState.tactics.spSlots, combinedEntries = getCombinedEntries(cpSlots, spSlots), assignedCount = combinedEntries.filter(e => e.playerId).length, usedIds = new Set([...cpSlots, ...spSlots].map(s => s.playerId).filter(Boolean)), bench = appState.squad.filter(p => !usedIds.has(p.id) && isPlayerAvailable(p)), unavailable = appState.squad.filter(p => !isPlayerAvailable(p)), cpSys = detectTacticalSystem(cpSlots), spSys = detectTacticalSystem(spSlots), loggedP = isPlayerView ? getLoggedPlayer() : null;
  const pitchBtns = isPlayerView ? '' : `<div style="display:flex; gap:6px;"><button class="btn btn-gold btn-xs edit-only" onclick="switchPartidoTab('analysis')">Analizar / Registrar</button><button class="btn btn-xs" onclick="navigateTo('Táctica')">Ver en Táctica</button></div>`;
  return `<div class="kpi-strip"><div class="kpi-box"><div class="kpi-lbl">Próximo Partido</div><div class="kpi-val text-gold" style="font-size:17px;">vs ${escapeHtml(nextMatch.rival)}</div><div class="hint-text" style="margin-top:2px;">${escapeHtml(nextMatch.date)} • ${escapeHtml(nextMatch.time)} (${escapeHtml(nextMatch.venue)}) • ${escapeHtml(nextMatch.competition)}</div></div><div class="kpi-box"><div class="kpi-lbl">Sistemas CP / SP</div><div class="kpi-val tabular" style="font-size:17px;">${escapeHtml(cpSys.shape)} / ${escapeHtml(spSys.shape)}</div><div class="hint-text" style="margin-top:2px;">${escapeHtml(appState.tactics.style)} • ${escapeHtml(appState.tactics.mentality)}</div></div><div class="kpi-box"><div class="kpi-lbl">Titulares en Pizarra</div><div class="kpi-val tabular ${assignedCount === 11 ? 'text-success' : 'text-gold'}">${assignedCount} / 11</div></div><div class="kpi-box"><div class="kpi-lbl">Suplentes / Bajas</div><div class="kpi-val tabular"><span class="text-success">${bench.length}</span> / <span class="text-danger">${unavailable.length}</span></div></div></div>
    <div class="partido-next-layout"><div class="pitch-panel partido-next-pitch"><div class="pitch-panel-top"><span class="phase-tag">Profundidad por Posición</span>${pitchBtns}</div>${buildDepthChartPitchHtml(cpSlots, spSlots)}</div>
      <div class="stack-md"><div class="panel-box" style="padding:12px 14px;"><div class="fm-section-title mb-xs"><span>Alineación Promediada (CP / SP)</span><span class="hint-text">Sincronizado</span></div><table class="squad-table table-compact"><thead><tr><th>Pos (CP/SP)</th><th>Jugador</th><th>Roles (CP / SP)</th><th>Disp.</th></tr></thead><tbody>${combinedEntries.map(e => { const p = appState.squad.find(x => x.id === e.playerId), isMe = loggedP && p && p.id === loggedP.id, posLbl = e.mode === 'both' ? (e.cpPos === e.spPos ? getPosObj(e.cpPos).short : `${getPosObj(e.cpPos).short}/${getPosObj(e.spPos).short}`) : getPosObj(e.cpPos || e.spPos).short; return `<tr class="${isMe ? 'standings-row-ours' : ''}"><td><span class="sit-badge sit-cp">${escapeHtml(posLbl)}</span></td><td class="text-strong">${p ? `#${p.number} ${escapeHtml(p.name)}${isMe ? ' (Tú)' : ''}` : '<span class="text-muted">-- Sin titular --</span>'}</td><td style="font-size:11.5px;"><span class="text-royal">${escapeHtml(e.cpRole)}</span> / <span class="text-gold">${escapeHtml(e.spRole)}</span></td><td>${p ? availBadgeHtml(p, true) : '-'}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="form-grid-2"><div class="panel-box" style="padding:12px 14px;"><div class="fm-section-title mb-xs">Suplentes Disponibles (${bench.length})</div><div class="stack-sm" style="gap:5px;">${bench.map((p, i) => `<div class="bench-row" style="${loggedP && p.id === loggedP.id ? 'background:var(--rm-gold-tint); border-color:var(--rm-gold); font-weight:700;' : ''}"><span><strong class="text-royal">S${i + 1}</strong> #${p.number} ${escapeHtml(p.name)}${loggedP && p.id === loggedP.id ? ' (Tú)' : ''}</span><span class="hint-text">${escapeHtml(getPosObj(p.posCode).short)}</span></div>`).join('') || `<div class="hint-text">Sin suplentes.</div>`}</div></div><div class="panel-box" style="padding:12px 14px;"><div class="fm-section-title mb-xs">No Disponibles (${unavailable.length})</div><div class="stack-sm" style="gap:5px;">${unavailable.map(p => `<div class="unavail-row"><span>#${p.number} ${escapeHtml(p.name)}</span>${availBadgeHtml(p)}</div>`).join('') || `<div class="text-success text-xs">Todo el plantel disponible.</div>`}</div></div></div>${nextMatch.notes ? `<div class="panel-box" style="padding:11px 14px;"><div class="fm-section-title mb-xs">Indicaciones y Reglas del Encuentro</div><div class="text-xs text-secondary">${escapeHtml(nextMatch.notes)}</div></div>` : ''}</div></div>`;
}

// ===== MÓDULO PARTIDO =====
let activePartidoTab = 'next', selectedPlayedMatchId = appState.playedMatches[0]?.id || null;
function switchPartidoTab(tab) { activePartidoTab = tab; document.querySelectorAll('[data-partidotab]').forEach(b => b.classList.toggle('active', b.dataset.partidotab === tab)); renderPartidoView(); }
document.querySelectorAll('[data-partidotab]').forEach(b => b.addEventListener('click', () => switchPartidoTab(b.dataset.partidotab)));
function deletePlayedMatch(matchId) { if (!requireEditPermission()) return; appState.playedMatches = (appState.playedMatches || []).filter(m => m.id !== matchId); appState.squad.forEach(p => { if (p.matchLogs) p.matchLogs = p.matchLogs.filter(l => l.matchId !== matchId); }); selectedPlayedMatchId = appState.playedMatches[0]?.id || null; saveState(); renderPartidoView(); showToast('Partido eliminado'); }

let editingPlayedMatchId = null, editingRivalPlayersDraft = [], editingMatchEventsDraft = [];

function formatRivalTagDt(rp) {
  if (!rp) return '';
  const num = rp.number !== undefined && rp.number !== null && Number(rp.number) > 0 ? `#${Number(rp.number)}` : '';
  const nm = String(rp.name || '').trim();
  return num && nm ? `${num} ${nm}` : (num || nm || '');
}

function renderEditPlayedMatchRivals() {
  const box = document.getElementById('epmRivalsContainer');
  if (!box) return;
  if (!editingRivalPlayersDraft.length) {
    box.innerHTML = `<div class="hint-text">Sin jugadores rivales cargados todavía. Pulsa "+ Agregar Jugador Rival" para registrar dorsales y/o nombres post-partido.</div>`;
    return;
  }
  box.innerHTML = editingRivalPlayersDraft.map((rp, idx) => `
    <div style="display:grid; grid-template-columns:84px 1fr 34px; gap:8px; align-items:center;">
      <input type="number" min="1" max="99" class="input-control tabular" placeholder="Nº" value="${rp.number ? Number(rp.number) : ''}" oninput="editingRivalPlayersDraft[${idx}].number=this.value?Number(this.value):null;" />
      <input type="text" class="input-control" placeholder="Nombre del jugador rival (opcional)" value="${escapeHtml(rp.name || '')}" oninput="editingRivalPlayersDraft[${idx}].name=this.value;" />
      <button type="button" class="btn btn-icon-del" onclick="removeEditRivalRow(${idx})">&times;</button>
    </div>
  `).join('');
}

function addEditRivalRow() {
  editingRivalPlayersDraft.push({ id: `rp_${Date.now()}_${Math.floor(Math.random() * 1000)}`, number: null, name: '' });
  renderEditPlayedMatchRivals();
}

function removeEditRivalRow(idx) {
  editingRivalPlayersDraft.splice(idx, 1);
  renderEditPlayedMatchRivals();
}

function renderEditPlayedMatchEvents() {
  const sec = document.getElementById('epmEventsSection');
  const box = document.getElementById('epmEventsContainer');
  const lbl = document.getElementById('epmEventsCountLbl');
  if (!sec || !box) return;
  const editable = editingMatchEventsDraft.filter(e => e.category !== 'Período');
  if (!editable.length) {
    sec.style.display = 'none';
    return;
  }
  sec.style.display = '';
  if (lbl) lbl.textContent = `${editable.length} eventos`;
  const squadSorted = [...(appState.squad || [])].sort((a, b) => a.number - b.number);
  box.innerHTML = editingMatchEventsDraft.map((ev, idx) => {
    if (ev.category === 'Período') return '';
    const isRivalSide = (ev.side === 'En Contra' && (ev.category === 'Gol' || ev.category === 'Disparo al Arco' || ev.category === 'Disparo Desviado')) || (ev.side === 'A Favor' && (ev.category === 'Tarjeta Amarilla' || ev.category === 'Tarjeta Roja'));
    if (isRivalSide) {
      return `<div style="display:grid; grid-template-columns:64px 1.2fr 74px 1fr; gap:8px; align-items:center; padding:6px 8px; border:1px solid var(--border); border-radius:8px; background:#fff;">
        <span class="mono text-danger" style="font-size:11.5px;">${ev.minuteNum || 0}' ${escapeHtml(ev.period || '')}</span>
        <span class="text-xs text-strong">${escapeHtml(ev.category)} (${escapeHtml(ev.side)})</span>
        <input type="number" min="1" max="99" class="input-control tabular" style="padding:4px 6px; font-size:12px;" placeholder="Nº Riv" value="${ev.rivalPlayerNumber ? Number(ev.rivalPlayerNumber) : ''}" oninput="editingMatchEventsDraft[${idx}].rivalPlayerNumber=this.value?Number(this.value):null;" />
        <input type="text" class="input-control" style="padding:4px 8px; font-size:12px;" placeholder="Nombre rival (opcional)" value="${escapeHtml(ev.rivalPlayerName || '')}" oninput="editingMatchEventsDraft[${idx}].rivalPlayerName=this.value;" />
      </div>`;
    }
    const opts = `<option value="">-- Sin asignar (${ev.playerNumber ? '#' + ev.playerNumber : 'opcional'}) --</option>` + squadSorted.map(p => `<option value="${p.id}" ${Number(ev.playerId) === p.id ? 'selected' : ''}>#${p.number} ${escapeHtml(p.name)}</option>`).join('');
    return `<div style="display:grid; grid-template-columns:64px 1.2fr 1.4fr; gap:8px; align-items:center; padding:6px 8px; border:1px solid var(--border); border-radius:8px; background:#fff;">
      <span class="mono text-royal" style="font-size:11.5px;">${ev.minuteNum || 0}' ${escapeHtml(ev.period || '')}</span>
      <span class="text-xs text-strong">${escapeHtml(ev.category)} • ${escapeHtml(ev.zoneLabel || ev.side || '')}</span>
      <select class="input-control" style="padding:4px 8px; font-size:12px;" onchange="editingMatchEventsDraft[${idx}].playerId=this.value?Number(this.value):null;">${opts}</select>
    </div>`;
  }).join('');
}

function openEditPlayedMatchModal(matchId) {
  if (!requireEditPermission()) return;
  const m = (appState.playedMatches || []).find(x => x.id === matchId);
  if (!m) return;
  editingPlayedMatchId = m.id;
  editingRivalPlayersDraft = JSON.parse(JSON.stringify(m.rivalPlayers || []));
  editingMatchEventsDraft = JSON.parse(JSON.stringify(m.videoAnalysis?.events || []));
  document.getElementById('epmDate').value = m.date || TODAY;
  document.getElementById('epmComp').value = m.competition || 'Liga Nacional';
  document.getElementById('epmRival').value = m.rival || '';
  document.getElementById('epmVenue').value = m.venue === 'Visita' ? 'Visita' : 'Local';
  document.getElementById('epmGoalsFor').value = Number(m.goalsFor) || 0;
  document.getElementById('epmGoalsAgainst').value = Number(m.goalsAgainst) || 0;
  document.getElementById('epmNotes').value = m.notes || '';
  renderEditPlayedMatchRivals();
  renderEditPlayedMatchEvents();
  openModal('editPlayedMatchModal');
}

function saveEditPlayedMatchModal() {
  if (!requireEditPermission()) return;
  const m = (appState.playedMatches || []).find(x => x.id === editingPlayedMatchId);
  if (!m) return;
  m.date = document.getElementById('epmDate').value || m.date || TODAY;
  m.competition = document.getElementById('epmComp').value.trim() || 'Liga Nacional';
  m.rival = document.getElementById('epmRival').value.trim() || 'Rival';
  m.venue = document.getElementById('epmVenue').value === 'Visita' ? 'Visita' : 'Local';
  m.goalsFor = Math.max(0, Number(document.getElementById('epmGoalsFor').value) || 0);
  m.goalsAgainst = Math.max(0, Number(document.getElementById('epmGoalsAgainst').value) || 0);
  m.notes = document.getElementById('epmNotes').value.trim();

  const cleanedRivals = (editingRivalPlayersDraft || [])
    .map(rp => ({
      id: rp.id || `rp_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      number: rp.number && Number(rp.number) > 0 ? Math.trunc(Number(rp.number)) : null,
      name: String(rp.name || '').trim()
    }))
    .filter(rp => rp.number || rp.name);
  m.rivalPlayers = cleanedRivals;

  const rivalNameByNum = new Map();
  cleanedRivals.forEach(rp => {
    if (rp.number && rp.name) rivalNameByNum.set(Number(rp.number), rp.name);
  });

  if (m.videoAnalysis && Array.isArray(editingMatchEventsDraft) && editingMatchEventsDraft.length) {
    const updatedEvents = editingMatchEventsDraft.map(ev => {
      const next = { ...ev };
      const isRivalSide = (next.side === 'En Contra' && (next.category === 'Gol' || next.category === 'Disparo al Arco' || next.category === 'Disparo Desviado')) || (next.side === 'A Favor' && (next.category === 'Tarjeta Amarilla' || next.category === 'Tarjeta Roja'));
      if (isRivalSide) {
        const rNum = next.rivalPlayerNumber && Number(next.rivalPlayerNumber) > 0 ? Math.trunc(Number(next.rivalPlayerNumber)) : null;
        let rName = String(next.rivalPlayerName || '').trim();
        if (rNum && !rName && rivalNameByNum.has(rNum)) rName = rivalNameByNum.get(rNum);
        next.rivalPlayerNumber = rNum;
        next.rivalPlayerName = rName;
        const tag = formatRivalTagDt({ number: rNum, name: rName });
        const base = next.baseDetail || (next.category === 'Gol' ? `Gol En Contra (${m.rival})` : `${next.category} (${next.side})`);
        next.detail = tag ? `${base} • Rival ${tag}` : base;
      } else if (next.category !== 'Período' && next.playerId) {
        const sq = (appState.squad || []).find(p => p.id === Number(next.playerId));
        if (sq) {
          next.playerId = sq.id;
          next.playerNumber = sq.number;
          next.playerName = sq.name;
          if (next.category === 'Gol' && next.side === 'A Favor') {
            next.scorerId = sq.id;
            const surname = sq.name.trim().split(' ').slice(-1)[0];
            next.detail = next.assistName ? `Gol • #${sq.number} ${surname} (Asis: ${next.assistName})` : `Gol • #${sq.number} ${surname}`;
          } else {
            const surname = sq.name.trim().split(' ').slice(-1)[0];
            const base = next.baseDetail || `${next.category} — ${next.zoneLabel || next.side || ''}`;
            next.detail = `${base} • #${sq.number} ${surname}`;
          }
        }
      }
      return next;
    });
    m.videoAnalysis.events = updatedEvents;
    m.videoAnalysis.stats = computeLiveStats(updatedEvents, 'ALL');

    const chrono = [...updatedEvents].reverse();
    m.events = m.events || { goals: [], cards: [], subs: [] };
    m.events.goals = chrono.filter(e => e.category === 'Gol' && e.side === 'A Favor').map(e => ({ min: e.minuteNum || 1, scorerId: e.scorerId || e.playerId || '', assistId: e.assistId || '' }));
    m.events.cards = chrono.filter(e => (e.category === 'Tarjeta Amarilla' || e.category === 'Tarjeta Roja') && e.side === 'En Contra' && e.playerId).map(e => ({ min: e.minuteNum || 1, type: e.cardType || (e.category === 'Tarjeta Roja' ? 'Roja' : 'Amarilla'), playerId: Number(e.playerId) }));

    (m.playerStats || []).forEach(ps => {
      ps.videoStats = computePlayerVideoStatsFromEvents(updatedEvents, ps.playerId);
      ps.goals = m.events.goals.filter(g => Number(g.scorerId) === ps.playerId).length;
      ps.assists = m.events.goals.filter(g => Number(g.assistId) === ps.playerId).length;
      ps.yellow = m.events.cards.filter(c => Number(c.playerId) === ps.playerId && c.type === 'Amarilla').length;
      ps.red = m.events.cards.filter(c => Number(c.playerId) === ps.playerId && c.type === 'Roja').length;
    });
  }

  (appState.squad || []).forEach(p => {
    if (!p.matchLogs) return;
    const log = p.matchLogs.find(l => l.matchId === m.id);
    if (!log) return;
    log.date = m.date;
    log.competition = m.competition;
    log.opponent = m.rival;
    const ps = (m.playerStats || []).find(x => x.playerId === p.id);
    if (ps) {
      log.goals = ps.goals;
      log.assists = ps.assists;
      log.yellow = ps.yellow;
      log.red = ps.red;
    }
  });

  saveState();
  closeModal('editPlayedMatchModal');
  renderPartidoView();
  showToast('Datos post-partido actualizados');
}

function renderPartidoView() {
  const body = document.getElementById('partidoBody');
  if (activePartidoTab === 'next') { body.innerHTML = buildNextMatchSharedHtml(false); }
  else if (activePartidoTab === 'analysis') {
    const la = appState.liveAnalysis, mode = la.recordMode || 'analyzed';
    const modeBarHtml = `<div class="record-mode-bar"><div class="dir-group"><span class="dir-group-lbl">Modalidad de Registro:</span><div class="record-mode-switch"><button type="button" class="record-mode-btn ${mode === 'analyzed' ? 'active' : ''}" onclick="setRecordMode('analyzed')">Análisis en Vivo (Zonas y Mapa de Calor)</button><button type="button" class="record-mode-btn ${mode === 'basic' ? 'active is-basic' : ''}" onclick="setRecordMode('basic')">Registro Básico (Solo Resultado)</button></div></div>${mode === 'analyzed' ? `<div class="record-mode-switch"><button type="button" class="record-mode-btn ${liveAnalysisViewMode === 'tagger' ? 'active' : ''}" onclick="setLiveAnalysisViewMode('tagger')">Pizarra de Etiquetado</button><button type="button" class="record-mode-btn ${liveAnalysisViewMode === 'heatmap' ? 'active' : ''}" onclick="setLiveAnalysisViewMode('heatmap')">Mapa de Calor en Vivo (${la.events.length})</button></div>` : `<span class="hint-text">Carga rápida de marcador, goles, tarjetas y cambios.</span>`}</div>`;

    if (mode === 'basic') {
      const bd = la.basicData || (la.basicData = createDefaultBasicData()), participants = computeBasicParticipants(), playerOpts = (selId, allowNone = false) => (allowNone ? `<option value="">-- Ninguna --</option>` : '') + appState.squad.map(p => `<option value="${p.id}" ${Number(selId) === p.id ? 'selected' : ''}>#${p.number} ${escapeHtml(p.name)}</option>`).join('');
      body.innerHTML = `${modeBarHtml}<div class="panel-box"><div class="fm-section-title"><span>Datos Básicos del Partido</span><div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">${(appState.scheduledMatches || []).length ? `<select class="input-control select-auto" onchange="loadMatchIntoLiveAnalysis(this.value)"><option value="">Cargar de agenda...</option>${appState.scheduledMatches.map(m => `<option value="${m.id}" ${la.scheduledId === m.id ? 'selected' : ''}>${escapeHtml(m.date)} vs ${escapeHtml(m.rival)}</option>`).join('')}</select>` : ''}<button class="btn btn-danger btn-sm edit-only" onclick="resetLiveAnalysis()">Reiniciar</button></div></div><div class="form-grid-4 mb-sm"><div><label class="field-label">Fecha</label><input type="date" class="input-control" value="${escapeHtml(la.date || TODAY)}" oninput="appState.liveAnalysis.date=this.value; saveState();" /></div><div><label class="field-label">Competición</label><input type="text" list="compPresets" class="input-control" value="${escapeHtml(la.competition)}" oninput="appState.liveAnalysis.competition=this.value; saveState();" /></div><div><label class="field-label">Rival</label><input type="text" list="rivalPresets" class="input-control" value="${escapeHtml(la.rival)}" placeholder="Ej. Real Sporting" oninput="appState.liveAnalysis.rival=this.value; saveState();" /></div><div><label class="field-label">Condición</label><select class="input-control" onchange="appState.liveAnalysis.venue=this.value; saveState();"><option ${la.venue === 'Local' ? 'selected' : ''}>Local</option><option ${la.venue === 'Visita' ? 'selected' : ''}>Visita</option></select></div></div><div class="form-grid-4"><div><label class="field-label text-success">Goles Mi Club</label><input type="number" min="0" class="input-control tabular" value="${bd.goalsFor}" oninput="appState.liveAnalysis.basicData.goalsFor=Number(this.value)||0; saveState();" /></div><div><label class="field-label text-danger">Goles Rival</label><input type="number" min="0" class="input-control tabular" value="${bd.goalsAgainst}" oninput="appState.liveAnalysis.basicData.goalsAgainst=Number(this.value)||0; saveState();" /></div><div><label class="field-label">Duración (min)</label><input type="number" min="1" max="130" class="input-control tabular" value="${bd.duration}" onchange="appState.liveAnalysis.basicData.duration=Number(this.value)||90; saveState(); renderPartidoView();" /></div><div><label class="field-label">Observación</label><input type="text" class="input-control" value="${escapeHtml(bd.notes)}" placeholder="Resumen del partido..." oninput="appState.liveAnalysis.basicData.notes=this.value; saveState();" /></div></div></div>
        <div class="form-grid-3"><div class="panel-box"><div class="fm-section-title"><span>Goles y Asistencias</span><button class="btn btn-primary btn-xs edit-only" onclick="addBasicGoal()">+ Gol</button></div><div class="stack-sm">${bd.goals.map((g, i) => `<div class="event-row-grid"><input type="number" min="1" max="130" class="input-control tabular" value="${g.min}" oninput="appState.liveAnalysis.basicData.goals[${i}].min=Number(this.value)||1; saveState();" /><select class="input-control" onchange="appState.liveAnalysis.basicData.goals[${i}].scorerId=Number(this.value); saveState(); renderPartidoView();">${playerOpts(g.scorerId)}</select><select class="input-control" onchange="appState.liveAnalysis.basicData.goals[${i}].assistId=this.value?Number(this.value):''; saveState(); renderPartidoView();">${playerOpts(g.assistId, true)}</select><button class="btn btn-icon-del" onclick="appState.liveAnalysis.basicData.goals.splice(${i},1); appState.liveAnalysis.basicData.goalsFor=appState.liveAnalysis.basicData.goals.length; saveState(); renderPartidoView();">&times;</button></div>`).join('') || `<div class="hint-text">Sin goles cargados.</div>`}</div></div><div class="panel-box"><div class="fm-section-title"><span>Tarjetas / Expulsiones</span><button class="btn btn-gold btn-xs edit-only" onclick="addBasicCard()">+ Tarjeta</button></div><div class="stack-sm">${bd.cards.map((c, i) => `<div class="event-row-grid"><input type="number" min="1" max="130" class="input-control tabular" value="${c.min}" oninput="appState.liveAnalysis.basicData.cards[${i}].min=Number(this.value)||1; saveState();" /><select class="input-control" onchange="appState.liveAnalysis.basicData.cards[${i}].type=this.value; saveState(); renderPartidoView();"><option value="Amarilla" ${c.type === 'Amarilla' ? 'selected' : ''}>Amarilla</option><option value="Roja" ${c.type === 'Roja' ? 'selected' : ''}>Roja</option></select><select class="input-control" onchange="appState.liveAnalysis.basicData.cards[${i}].playerId=Number(this.value); saveState(); renderPartidoView();">${playerOpts(c.playerId)}</select><button class="btn btn-icon-del" onclick="appState.liveAnalysis.basicData.cards.splice(${i},1); saveState(); renderPartidoView();">&times;</button></div>`).join('') || `<div class="hint-text">Sin tarjetas cargadas.</div>`}</div></div><div class="panel-box"><div class="fm-section-title"><span>Cambios (Sale -> Entra)</span><button class="btn btn-xs edit-only" onclick="addBasicSub()">+ Cambio</button></div><div class="stack-sm">${bd.subs.map((sb, i) => `<div class="event-row-grid"><input type="number" min="1" max="130" class="input-control tabular" value="${sb.min}" onchange="appState.liveAnalysis.basicData.subs[${i}].min=Number(this.value)||1; saveState(); renderPartidoView();" /><select class="input-control" onchange="appState.liveAnalysis.basicData.subs[${i}].outId=Number(this.value); saveState(); renderPartidoView();">${playerOpts(sb.outId)}</select><select class="input-control" onchange="appState.liveAnalysis.basicData.subs[${i}].inId=Number(this.value); saveState(); renderPartidoView();">${playerOpts(sb.inId)}</select><button class="btn btn-icon-del" onclick="appState.liveAnalysis.basicData.subs.splice(${i},1); saveState(); renderPartidoView();">&times;</button></div>`).join('') || `<div class="hint-text">Sin cambios registrados.</div>`}</div></div></div>
        <div class="panel-box"><div class="fm-section-title"><span>Alineación Usada, Minutos y Nota DT (${participants.length} participantes)</span><button class="btn btn-primary edit-only" onclick="saveBasicMatchToHistory()">Guardar Registro Básico</button></div><table class="squad-table table-compact"><thead><tr><th>Pos</th><th>Rol</th><th>Jugador</th><th>Minutos</th><th>G</th><th>A</th><th>Ama</th><th>Roj</th><th>Nota DT (1-10)</th></tr></thead><tbody>${participants.map(ps => { const p = appState.squad.find(x => x.id === ps.playerId); return `<tr><td><span class="sit-badge ${ps.isStarter ? 'sit-cp' : 'sit-sub'}">${escapeHtml(getPosObj(ps.posCode).short)}</span></td><td>${ps.isStarter ? 'Titular' : '<span class="text-royal">Suplente</span>'}</td><td class="text-strong">#${p?.number || '-'} ${escapeHtml(p?.name || 'Jugador')}</td><td><input type="number" min="0" max="130" class="input-control tabular" style="width:66px; padding:3px 6px;" value="${ps.minutes}" oninput="appState.liveAnalysis.basicData.minOverrides[${ps.playerId}]=Number(this.value)||0; saveState();" /></td><td class="tabular text-success">${ps.goals}</td><td class="tabular text-royal">${ps.assists}</td><td class="tabular text-gold">${ps.yellow}</td><td class="tabular text-danger">${ps.red}</td><td><input type="number" step="0.1" min="1" max="10" class="input-control tabular" style="width:68px; padding:3px 6px;" value="${Number(ps.coachRating).toFixed(1)}" oninput="appState.liveAnalysis.basicData.ratings[${ps.playerId}]=parseFloat(this.value)||7.0; saveState();" /></td></tr>`; }).join('')}</tbody></table></div>`;
    } else {
      const d1 = la.dir1T || 'right', autoD2Label = d1 === 'right' ? 'Ataca Izquierda' : 'Ataca Derecha', activeDir = getActiveAttackDirection(), displayZones = activeDir === 'right' ? ANALYSIS_ZONES : [...ANALYSIS_ZONES].reverse(), baseLineup = getAnalysisBaseSlots(), baseEntries = getCombinedEntries(baseLineup.cpSlots, baseLineup.spSlots), assignedCount = baseEntries.filter(e => e.playerId).length, sysCPDisplay = la.submittedFormationCP || detectTacticalSystem(baseLineup.cpSlots).shape, sysSPDisplay = la.submittedFormationSP || detectTacticalSystem(baseLineup.spSlots).shape, st = computeLiveStats(la.events, liveStatsPeriodFilter), curMin = getLiveMinuteNumber(la.elapsedSeconds);
      ensureLiveTimerLoop();
      const stageBtnHtml = la.period === 'PRE' ? `<button class="btn btn-emerald edit-only" onclick="advanceMatchStage()">Iniciar 1T</button>` : la.period === '1T' ? `<button class="btn btn-gold edit-only" onclick="advanceMatchStage()">Terminar 1T</button>` : la.period === 'HT' ? `<button class="btn btn-primary edit-only" onclick="advanceMatchStage()">Iniciar 2T (${la.halfMinutes}:00)</button>` : la.period === '2T' ? `<button class="btn btn-danger edit-only" onclick="advanceMatchStage()">Finalizar Partido</button>` : `<span class="period-badge is-done">Partido Finalizado</span>`;
      const pauseBtnHtml = (la.period === '1T' || la.period === '2T') ? `<button class="btn edit-only" onclick="toggleLiveTimer()">${la.running ? 'Pausar Reloj' : 'Reanudar Reloj'}</button>` : '';
      const dirBannerHtml = activeDir === 'right' ? `<span class="text-success">DEFENDEMOS IZQUIERDA</span><span class="dir-banner-pill">ATACAMOS DERECHA (${la.period === '2T' || la.period === 'FT' ? '2T Auto' : '1T'})</span><span class="text-danger">ATACAMOS DERECHA</span>` : `<span class="text-danger">ATACAMOS IZQUIERDA</span><span class="dir-banner-pill">ATACAMOS IZQUIERDA (${la.period === '2T' || la.period === 'FT' ? '2T Auto' : '1T'})</span><span class="text-success">DEFENDEMOS DERECHA</span>`;

      const lineupRowsHtml = baseEntries.map(e => { const posRef = e.cpPos || e.spPos || 'MC_C', posLbl = e.mode === 'both' ? (e.cpPos === e.spPos ? getPosObj(e.cpPos).short : `${getPosObj(e.cpPos).short}/${getPosObj(e.spPos).short}`) : getPosObj(posRef).short, curPlayer = e.playerId ? appState.squad.find(x => x.id === e.playerId) : null, sortedSquad = [...appState.squad].sort((a, b) => (getSuitLevelRank(b, posRef) - getSuitLevelRank(a, posRef)) || (a.number - b.number)), opts = `<option value="">-- Seleccionar jugador --</option>` + sortedSquad.map(sq => { const rk = getSuitLevelRank(sq, posRef), suitTag = rk === 3 ? ' [Nat]' : rk === 2 ? ' [Efi]' : rk === 1 ? ' [Com]' : '', avTag = !isPlayerAvailable(sq) ? ` [No disp: ${sq.availability?.reason}]` : ''; return `<option value="${sq.id}" ${sq.id === e.playerId ? 'selected' : ''}>#${sq.number} ${escapeHtml(sq.name)}${suitTag}${avTag}</option>`; }).join(''); return `<tr><td><span class="sit-badge sit-cp">${escapeHtml(posLbl)}</span></td><td style="font-size:11.5px;"><span class="text-royal">${escapeHtml(e.cpRole)}</span><br><span class="text-gold">${escapeHtml(e.spRole)}</span></td><td><select class="input-control" style="padding:4px 8px; font-size:12.5px;" onchange="assignAnalysisStarter(${e.entryIdx}, this.value)">${opts}</select></td><td>${curPlayer ? availBadgeHtml(curPlayer, true) : '<span class="hint-text">Vacante</span>'}</td></tr>`; }).join('');

      const mainWorkspaceHtml = liveAnalysisViewMode === 'heatmap'
        ? buildTacticalHeatmapHtml(la.events, 'live')
        : `<div class="analysis-main-grid"><div class="stack-md"><div class="tactical-map-wrapper"><div class="map-direction-header">${dirBannerHtml}</div><div class="edge-strip">${renderSmartCornerBox('left', 'top', activeDir)}${renderLateralBandHtml('top', activeDir)}${renderSmartCornerBox('right', 'top', activeDir)}</div><div class="map-pitch-row">${renderSmartGoalBox('left', activeDir)}<div class="map-12-zones">${displayZones.map(z => { const zc = st.zoneCounts[z.id] || { rec: 0, per: 0, foul: 0 }; return `<div class="map-zone-cell"><div class="map-zone-top"><span class="map-zone-title">${escapeHtml(z.label)}</span><span class="map-zone-counts">R:${zc.rec} P:${zc.per} F:${zc.foul}</span></div><div class="zone-action-btns"><button class="z-btn z-btn-rec" onclick="recordZoneEvent('${z.id}','Recuperación')">Recup.</button><button class="z-btn z-btn-per" onclick="recordZoneEvent('${z.id}','Pérdida')">Pérdida</button></div><div class="zone-foul-row"><span class="zone-foul-lbl">Falta:</span><button class="zf-btn favor" onclick="recordZoneFoul('${z.id}','A Favor')">F+</button><button class="zf-btn contra" onclick="recordZoneFoul('${z.id}','En Contra')">F-</button></div></div>`; }).join('')}</div>${renderSmartGoalBox('right', activeDir)}</div><div class="edge-strip">${renderSmartCornerBox('left', 'bottom', activeDir)}${renderLateralBandHtml('bottom', activeDir)}${renderSmartCornerBox('right', 'bottom', activeDir)}</div></div>
        <div class="nacsport-pad"><div class="nac-card"><div class="nac-group-title"><span>Disparo al Arco</span><span class="mono">${st.shotOnFavor} - ${st.shotOnContra}</span></div><div class="nac-pair"><button class="nac-btn favor" onclick="recordQuickPadEvent('Disparo al Arco','A Favor')">A Favor</button><button class="nac-btn contra" onclick="recordQuickPadEvent('Disparo al Arco','En Contra')">En Contra</button></div></div><div class="nac-card"><div class="nac-group-title"><span>Disparo Desviado</span><span class="mono">${st.shotOffFavor} - ${st.shotOffContra}</span></div><div class="nac-pair"><button class="nac-btn favor" onclick="recordQuickPadEvent('Disparo Desviado','A Favor')">A Favor</button><button class="nac-btn contra" onclick="recordQuickPadEvent('Disparo Desviado','En Contra')">En Contra</button></div></div><div class="nac-card"><div class="nac-group-title"><span>Gol (+ Asistencia)</span><span class="mono">${la.goalsFor} - ${la.goalsAgainst}</span></div><div class="nac-pair"><button class="nac-btn favor" onclick="recordLiveGoal('A Favor')">Gol Favor</button><button class="nac-btn contra" onclick="recordLiveGoal('En Contra')">Gol Contra</button></div></div><div class="nac-card"><div class="nac-group-title"><span>Tarjetas y Cambios</span><span class="mono">${st.subs}</span></div><div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:5px;"><button class="nac-btn amber" onclick="openLiveEventModal('Amarilla')">Amar.</button><button class="nac-btn contra" onclick="openLiveEventModal('Roja')">Roja</button><button class="nac-btn cyan" onclick="openLiveEventModal('Cambio')">Cambio</button></div></div></div></div>
        <div class="live-right-col"><div class="panel-box" style="padding:12px;"><div class="fm-section-title mb-xs"><span>Resumen Estadístico en Vivo</span><span class="mono text-royal">${la.events.length} ev.</span></div><div class="stats-period-tabs"><button class="stats-period-tab ${liveStatsPeriodFilter === 'ALL' ? 'active' : ''}" onclick="setLiveStatsPeriodFilter('ALL')">Todo el Partido</button><button class="stats-period-tab ${liveStatsPeriodFilter === '1T' ? 'active' : ''}" onclick="setLiveStatsPeriodFilter('1T')">1er Tiempo</button><button class="stats-period-tab ${liveStatsPeriodFilter === '2T' ? 'active' : ''}" onclick="setLiveStatsPeriodFilter('2T')">2do Tiempo</button></div><div class="live-stats-grid"><div class="live-stat-tile"><span class="text-success">Recuperaciones</span><strong>${st.recTotal}</strong></div><div class="live-stat-tile"><span class="text-danger">Pérdidas</span><strong>${st.perTotal}</strong></div><div class="live-stat-tile"><span>Tiros Arco (F/C)</span><strong>${st.shotOnFavor} / ${st.shotOnContra}</strong></div><div class="live-stat-tile"><span>Desviados (F/C)</span><strong>${st.shotOffFavor} / ${st.shotOffContra}</strong></div><div class="live-stat-tile"><span>Laterales (F/C)</span><strong>${st.latFavor} / ${st.latContra}</strong></div><div class="live-stat-tile"><span>Córners (F/C)</span><strong>${st.cornerFavor} / ${st.cornerContra}</strong></div><div class="live-stat-tile"><span>Saque Puerta (F/C)</span><strong>${st.gkFavor} / ${st.gkContra}</strong></div><div class="live-stat-tile"><span>Faltas (F/C)</span><strong>${st.foulFavor} / ${st.foulContra}</strong></div><div class="live-stat-tile"><span class="text-gold">Amarillas (M/R)</span><strong>${st.yellowOurs} / ${st.yellowRival}</strong></div><div class="live-stat-tile"><span class="text-danger">Rojas (M/R)</span><strong>${st.redOurs} / ${st.redRival}</strong></div></div></div>
        <div class="live-timeline-box"><div class="fm-section-title" style="margin-bottom:2px;"><span>Línea de Tiempo Cronológica</span><button class="btn btn-xs edit-only" onclick="undoLastLiveEvent()">Deshacer último</button></div><div class="live-timeline-scroll">${la.events.map(e => { const cls = e.polarity === 'favor' ? 'ev-favor' : e.polarity === 'contra' ? 'ev-contra' : e.polarity === 'amber' ? 'ev-amber' : 'ev-period'; return `<div class="live-ev-row ${cls}"><div><div class="live-ev-time">${escapeHtml(e.period)} • ${escapeHtml(e.timeDisplay)} (${e.minuteNum}')</div><div class="text-strong" style="margin-top:1px;">${escapeHtml(e.detail)}</div></div><button class="btn btn-icon-del" onclick="deleteLiveEvent('${e.id}')">&times;</button></div>`; }).join('') || `<div class="empty-state">Elige dirección 1T, ajusta titulares abajo, pulsa "Iniciar 1T" y registra eventos en un clic.</div>`}</div></div></div></div>`;

      body.innerHTML = `${modeBarHtml}<div class="analysis-setup-wrap"><div class="analysis-match-setup"><div><label class="field-label">Cargar partido agendado</label><select class="input-control" onchange="loadMatchIntoLiveAnalysis(this.value)"><option value="">-- Partido personalizado --</option>${(appState.scheduledMatches || []).map(m => `<option value="${m.id}" ${la.scheduledId === m.id ? 'selected' : ''}>${escapeHtml(m.date)} • vs ${escapeHtml(m.rival)} (${escapeHtml(m.competition)})</option>`).join('')}</select></div><div><label class="field-label">Rival (Competición: ${escapeHtml(la.competition)})</label><input type="text" list="rivalPresets" class="input-control" value="${escapeHtml(la.rival)}" placeholder="Nombre del rival" oninput="appState.liveAnalysis.rival=this.value; saveState();" /></div><div><label class="field-label">Min / Tiempo</label><input type="number" min="5" max="60" class="input-control tabular" value="${la.halfMinutes}" onchange="appState.liveAnalysis.halfMinutes=Math.max(5,Number(this.value)||45); saveState(); renderPartidoView();" /></div><div style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-gold" onclick="exportLiveAnalysisReport()">Exportar CSV</button><button class="btn btn-primary edit-only" onclick="transferLiveAnalysisToHistory()">Guardar en Historial</button><button class="btn btn-danger edit-only" onclick="resetLiveAnalysis()">Reiniciar</button></div></div><div class="dir-config-bar"><div class="dir-group"><span class="dir-group-lbl">Competición:</span><input type="text" list="compPresets" class="input-control select-auto" value="${escapeHtml(la.competition)}" oninput="appState.liveAnalysis.competition=this.value; saveState();" /></div><div class="dir-group"><span class="dir-group-lbl">Dirección 1er Tiempo:</span><div class="dir-pills"><button type="button" class="dir-pill-btn ${d1 === 'left' ? 'active is-left' : ''}" onclick="setAttackDirection('left')">Ataca Izquierda</button><button type="button" class="dir-pill-btn ${d1 === 'right' ? 'active' : ''}" onclick="setAttackDirection('right')">Ataca Derecha</button></div><span class="period-badge is-done">2T: ${autoD2Label}</span></div></div></div>
        <div class="analysis-timer-bar"><div class="timer-cluster"><div id="liveClockDisplay" class="timer-display ${la.running ? 'running' : ''}">${formatMatchClock(la.elapsedSeconds)}</div><div class="stack-sm" style="gap:4px;"><div style="display:flex; align-items:center; gap:6px;"><span class="period-badge">${escapeHtml(periodLabelText(la.period))}</span><span id="liveMinuteBadge" class="mono text-gold" style="font-size:12.5px;">Min ${curMin}'</span></div><div style="display:flex; align-items:center; gap:5px;" class="hint-text edit-only"><span>Video sync:</span><button class="btn btn-xs" onclick="nudgeLiveClock(-60)">-1m</button><button class="btn btn-xs" onclick="nudgeLiveClock(60)">+1m</button><input type="number" min="0" max="130" class="input-control tabular" style="width:54px; padding:2px 6px; font-size:12px;" placeholder="Min" onchange="setLiveClockManual(this.value)" /></div></div><div class="live-score-pill">Mi Club ${la.goalsFor} - ${la.goalsAgainst} Rival</div></div><div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">${pauseBtnHtml}${stageBtnHtml}</div></div>
        ${mainWorkspaceHtml}
        <div class="live-lineup-panel"><div class="live-lineup-header"><div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;"><span class="fm-section-title mb-0 text-navy">Alineación Titular del Partido — ${escapeHtml(sysCPDisplay)} / ${escapeHtml(sysSPDisplay)}</span><span class="mono ${assignedCount === 11 ? 'text-success' : 'text-gold'}" style="font-size:12px;">${assignedCount} / 11 asignados</span>${baseLineup.isSubmitted ? `<span class="match-type-badge type-analyzed">Alineación cargada (${escapeHtml(la.submittedAt || 'Lista')})</span>` : `<span class="match-type-badge type-basic">Copiada de Táctica</span>`}</div><div style="display:flex; gap:7px; flex-wrap:wrap;"><button type="button" class="btn btn-primary edit-only" onclick="copyTacticsFullToAnalysis()">Traer Titulares de Táctica</button><button type="button" class="btn btn-gold edit-only" onclick="copyTacticsShapeEmptyToAnalysis()">Copiar Solo Formación</button><button type="button" class="btn edit-only" onclick="clearAnalysisLineup()">Limpiar Puestos</button></div></div><div class="live-lineup-grid"><div class="pitch-panel live-lineup-pitch"><div class="pitch-panel-top"><span class="phase-tag">Vista Combinada</span><span class="tabular hint-text">${escapeHtml(sysCPDisplay)}</span></div>${buildMiniCombinedPitchHtml(baseLineup.cpSlots, baseLineup.spSlots, true, false)}</div><div style="overflow-x:auto;"><table class="squad-table table-compact"><thead><tr><th>Pos.</th><th>Roles (CP / SP)</th><th>Jugador Titular</th><th>Disp.</th></tr></thead><tbody>${lineupRowsHtml}</tbody></table></div></div></div>`;
    }
  } else if (activePartidoTab === 'history') {
    const matches = appState.playedMatches || [], selMatch = matches.find(m => m.id === selectedPlayedMatchId) || matches[0];
    if (!selMatch) { body.innerHTML = `<div class="panel-box empty-state">Aún no hay partidos guardados.<br><br><button class="btn btn-primary" onclick="switchPartidoTab('analysis')">Ir a Análisis / Registro</button></div>`; applyReadOnlyUiState(); return; }
    const resClass = m => m.goalsFor > m.goalsAgainst ? 'res-W' : m.goalsFor === m.goalsAgainst ? 'res-D' : 'res-L', resLetter = m => m.goalsFor > m.goalsAgainst ? 'G' : m.goalsFor === m.goalsAgainst ? 'E' : 'P', typeBadgeHtml = m => (m.analysisType === 'analyzed' || m.videoAnalysis) ? `<span class="match-type-badge type-analyzed">Analizado</span>` : `<span class="match-type-badge type-basic">Básico</span>`;
    const pName = id => { const p = appState.squad.find(x => x.id === id); return p ? `#${p.number} ${p.name}` : 'Jugador'; }, ev = selMatch.events || { goals: [], cards: [], subs: [] }, pitchHtml = selMatch.cpSlots ? buildMiniCombinedPitchHtml(selMatch.cpSlots, selMatch.spSlots, true, false) : buildMiniCombinedPitchHtml(selMatch.slots, null, true, false), mCpShape = selMatch.cpSlots ? detectTacticalSystem(selMatch.cpSlots).shape : (selMatch.formationCP || '-'), mSpShape = selMatch.spSlots ? detectTacticalSystem(selMatch.spSlots).shape : (selMatch.formationSP || '-'), isAnalyzedMatch = selMatch.analysisType === 'analyzed' || Boolean(selMatch.videoAnalysis);
    const heatmapHtml = (selMatch.videoAnalysis && selMatch.videoAnalysis.events && selMatch.videoAnalysis.events.length) ? buildTacticalHeatmapHtml(selMatch.videoAnalysis.events, 'history') : '';
    const videoBoxHtml = selMatch.videoAnalysis ? (() => { const vs = selMatch.videoAnalysis.stats; return `<div class="panel-box" style="padding:12px 14px;"><div class="fm-section-title mb-xs">Resumen Total de Videoanálisis</div><div class="live-stats-grid" style="grid-template-columns:repeat(4,1fr);"><div class="live-stat-tile"><span class="text-success">Recup.</span><strong>${vs.recTotal}</strong></div><div class="live-stat-tile"><span class="text-danger">Pérdidas</span><strong>${vs.perTotal}</strong></div><div class="live-stat-tile"><span>Tiros Arco</span><strong>${vs.shotOnFavor} - ${vs.shotOnContra}</strong></div><div class="live-stat-tile"><span>Desviados</span><strong>${vs.shotOffFavor} - ${vs.shotOffContra}</strong></div><div class="live-stat-tile"><span>Córners</span><strong>${vs.cornerFavor} - ${vs.cornerContra}</strong></div><div class="live-stat-tile"><span>Laterales</span><strong>${vs.latFavor} - ${vs.latContra}</strong></div><div class="live-stat-tile"><span>Saque Puerta</span><strong>${vs.gkFavor} - ${vs.gkContra}</strong></div><div class="live-stat-tile"><span>Faltas</span><strong>${vs.foulFavor} - ${vs.foulContra}</strong></div></div></div>`; })() : '';
    const rivalBoxHtml = (selMatch.rivalPlayers && selMatch.rivalPlayers.length) ? `<div class="panel-box" style="padding:12px 14px;"><div class="fm-section-title mb-xs"><span>Jugadores Rivales Registrados (${selMatch.rivalPlayers.length})</span><button class="btn btn-gold btn-xs edit-only" onclick="openEditPlayedMatchModal('${selMatch.id}')">Completar Nombres</button></div><div style="display:flex; flex-wrap:wrap; gap:6px;">${selMatch.rivalPlayers.map(rp => `<span class="sit-badge" style="background:#fef2f2; color:#991b1b; border:1px solid #fecaca;">${escapeHtml(formatRivalTagDt(rp) || 'Jugador')}</span>`).join('')}</div></div>` : '';

    body.innerHTML = `<div class="match-history-layout"><div class="match-list-card"><div class="match-list-head">Partidos Jugados (${matches.length})</div>${matches.map(m => `<div class="match-hist-item ${m.id === selMatch.id ? 'selected' : ''}" onclick="selectedPlayedMatchId='${m.id}'; renderPartidoView();"><div class="flex-between"><span class="hint-text tabular">${escapeHtml(m.date)} • ${escapeHtml(m.competition)}</span><span class="score-badge ${resClass(m)}">${resLetter(m)} ${m.goalsFor}-${m.goalsAgainst}</span></div><div class="flex-between"><span class="text-strong">vs ${escapeHtml(m.rival)} <span class="hint-text">(${escapeHtml(m.venue)})</span></span>${typeBadgeHtml(m)}</div></div>`).join('')}</div>
      <div class="stack-md"><div class="scoreboard-hero"><div><div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;"><span style="font-size:12px; color:#cbd5e1;">${escapeHtml(selMatch.competition)} • ${escapeHtml(selMatch.date)} (${escapeHtml(selMatch.venue)})</span>${typeBadgeHtml(selMatch)}</div><div style="font-size:18px; margin-top:4px; font-weight:700;">Mi Club FC <span style="color:#cbd5e1; font-weight:400;">vs</span> ${escapeHtml(selMatch.rival)}</div><div style="font-size:12px; color:#cbd5e1; margin-top:3px;">Sistema: <span class="tabular" style="color:#f3d27a; font-weight:700;">CP ${escapeHtml(mCpShape)} / SP ${escapeHtml(mSpShape)}</span> • ${escapeHtml(selMatch.style)}</div></div><div style="text-align:right;"><div class="scoreboard-score tabular">${selMatch.goalsFor} - ${selMatch.goalsAgainst}</div><div style="display:flex; gap:6px; justify-content:flex-end; margin-top:6px;"><button class="btn btn-gold btn-xs edit-only" onclick="openEditPlayedMatchModal('${selMatch.id}')">Editar Datos Post-Partido</button><button class="btn btn-icon-del edit-only" onclick="deletePlayedMatch('${selMatch.id}')">Eliminar</button></div></div></div>${heatmapHtml}${videoBoxHtml}${rivalBoxHtml}
        <div class="partido-live-layout"><div class="pitch-panel partido-mini-pitch"><div class="pitch-panel-top"><span class="phase-tag">Alineación Combinada</span></div>${pitchHtml}</div><div class="stack-sm"><div class="form-grid-3"><div class="panel-box" style="padding:11px 12px;"><div class="fm-section-title mb-xs">Goles (${ev.goals.length})</div>${ev.goals.map(g => `<div class="text-xs" style="margin-bottom:4px;"><strong class="tabular text-success">${g.min}'</strong> ${g.scorerId ? escapeHtml(pName(g.scorerId)) : 'Mi Club FC'}${g.assistId ? ` <span class="text-muted">(Asis: ${escapeHtml(pName(g.assistId))})</span>` : ''}</div>`).join('') || `<div class="hint-text">Sin goles</div>`}</div><div class="panel-box" style="padding:11px 12px;"><div class="fm-section-title mb-xs">Tarjetas (${ev.cards.length})</div>${ev.cards.map(c => `<div class="text-xs" style="margin-bottom:4px;"><strong class="tabular">${c.min}'</strong> <span class="${c.type === 'Amarilla' ? 'text-gold' : 'text-danger'}">${escapeHtml(c.type)}</span> • ${escapeHtml(pName(c.playerId))}</div>`).join('') || `<div class="hint-text">Sin tarjetas</div>`}</div><div class="panel-box" style="padding:11px 12px;"><div class="fm-section-title mb-xs">Cambios (${ev.subs.length})</div>${ev.subs.map(sb => `<div class="text-xs" style="margin-bottom:4px;"><strong class="tabular text-royal">${sb.min}'</strong> <span class="text-danger">Sale:</span> ${escapeHtml(pName(sb.outId))} -> <span class="text-success">Entra:</span> ${escapeHtml(pName(sb.inId))}</div>`).join('') || `<div class="hint-text">Sin cambios</div>`}</div></div>
        <div class="panel-box" style="padding:12px 14px;"><div class="fm-section-title mb-xs"><span>Rendimiento Individual y Nota DT</span><span class="hint-text">Nota editable</span></div><table class="squad-table table-compact"><thead><tr><th>Pos</th><th>Rol</th><th>Jugador</th><th>Min</th><th>G/A</th><th>Tarj.</th>${isAnalyzedMatch ? '<th>Rec</th><th>Tir</th><th>Fal</th>' : ''}<th>Nota DT</th></tr></thead><tbody>${selMatch.playerStats.map(ps => { const vs = ps.videoStats; return `<tr><td><span class="sit-badge ${ps.isStarter ? 'sit-cp' : 'sit-sub'}">${escapeHtml(getPosObj(ps.posCode).short)}</span></td><td>${ps.isStarter ? 'Tit.' : 'Sup.'}</td><td class="text-strong">${escapeHtml(pName(ps.playerId))}</td><td class="tabular">${ps.minutes}'</td><td class="tabular">${ps.goals}/${ps.assists}</td><td class="tabular"><span class="text-gold">${ps.yellow}</span>/<span class="text-danger">${ps.red}</span></td>${isAnalyzedMatch ? `<td class="tabular text-success">${vs ? vs.rec : 0}</td><td class="tabular">${vs ? `${vs.shotsOn}/${vs.shotsOff}` : '0/0'}</td><td class="tabular">${vs ? `${vs.foulFavor}/${vs.foulContra}` : '0/0'}</td>` : ''}<td><input type="number" step="0.1" min="1" max="10" class="input-control tabular" style="width:60px; padding:2px 5px; font-size:12px;" value="${Number(ps.coachRating).toFixed(1)}" onchange="updateMatchPlayerRating('${selMatch.id}', ${ps.playerId}, this.value)" /></td></tr>`; }).join('')}</tbody></table>${selMatch.notes ? `<div class="hint-text" style="margin-top:8px;">Resumen: <span class="text-navy">${escapeHtml(selMatch.notes)}</span></div>` : ''}</div></div></div></div></div>`;
  }
  applyReadOnlyUiState();
}
// ===== MÓDULO CALENDARIO (PARTIDOS + SOLO ENTRENAMIENTOS SIN TESTS) =====
let activeCalTab = 'fixtures', fixtureFilter = 'all', selectedFixtureKey = null, calViewYear = 2026, calViewMonth = 11, selectedTrainingDate = TODAY;
const MONTH_NAMES_ES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const WEEKDAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function normCssToken(str) { return String(str || 'Tactico').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function pad2(n) { return String(n).padStart(2, '0'); }
function toIsoDate(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
function formatShortDateEs(iso) { if (!iso) return '-'; const [y, m, d] = iso.split('-').map(Number), dt = new Date(y, m - 1, d); return `${WEEKDAYS_ES[dt.getDay()]} ${pad2(d)} ${MONTH_NAMES_ES[m - 1].slice(0, 3)} ${y}`; }

function getAllCalendarFixtures() {
  const played = (appState.playedMatches || []).map(m => ({ key: 'played_' + m.id, id: m.id, isPlayed: true, date: m.date, time: 'Final', competition: m.competition || 'Liga Nacional', rival: m.rival, venue: m.venue || 'Local', goalsFor: m.goalsFor, goalsAgainst: m.goalsAgainst, notes: m.notes || '', raw: m }));
  const scheduled = (appState.scheduledMatches || []).map(m => ({ key: 'sched_' + m.id, id: m.id, isPlayed: false, date: m.date, time: m.time || '18:30', competition: m.competition || 'Liga Nacional', rival: m.rival, venue: m.venue || 'Local', goalsFor: null, goalsAgainst: null, notes: m.notes || 'Sin observaciones de convocatoria.', raw: m }));
  return [...played, ...scheduled].sort((a, b) => a.date.localeCompare(b.date));
}

function shiftCalendarMonth(delta) {
  const d = new Date(calViewYear, calViewMonth + delta, 1); calViewYear = d.getFullYear(); calViewMonth = d.getMonth();
  if (isPlayerUser() || (document.getElementById('playerCardView').style.display === 'flex' && activeCardTab === 'training')) { renderPlayerCard(); return; }
  if (activeCalTab === 'training' && document.getElementById('viewCalendario').classList.contains('active-flex')) renderCalendarioView();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
}

function goCalendarToday() {
  const [y, m] = TODAY.split('-').map(Number); calViewYear = y; calViewMonth = m - 1; selectedTrainingDate = TODAY;
  if (isPlayerUser() || (document.getElementById('playerCardView').style.display === 'flex' && activeCardTab === 'training')) { renderPlayerCard(); return; }
  if (activeCalTab === 'training' && document.getElementById('viewCalendario').classList.contains('active-flex')) renderCalendarioView();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
}

function updateWeekStyle(mondayIso, styleVal) { if (!requireEditPermission()) return; if (!appState.weekStyles) appState.weekStyles = {}; appState.weekStyles[mondayIso] = styleVal; saveState(); showToast(`Estilo semanal actualizado: ${styleVal}`); }

function renderMonthlyTrainingCalendarHtml(context = 'cal', playerId = null) {
  const firstDay = new Date(calViewYear, calViewMonth, 1), lastDay = new Date(calViewYear, calViewMonth + 1, 0), startOffset = (firstDay.getDay() + 6) % 7, gridStart = new Date(calViewYear, calViewMonth, 1 - startOffset), endOffset = 6 - ((lastDay.getDay() + 6) % 7), totalDays = Math.round((lastDay - gridStart) / 86400000) + 1 + endOffset, weeksCount = Math.ceil(totalDays / 7);
  const fixtures = getAllCalendarFixtures(), groupSessions = appState.groupTrainings || [], weekStyles = appState.weekStyles || {}, styleOpts = ['Ataque', 'Posesión', 'Físico', 'Equilibrado', 'Defensa'];
  const pObj = playerId ? appState.squad.find(x => x.id === Number(playerId)) : null, indSessions = pObj ? (pObj.individualTrainings || []) : [], addScope = pObj ? 'individual' : 'group', addPidArg = pObj ? pObj.id : 'null';

  let weeksHtml = '';
  for (let w = 0; w < weeksCount; w++) {
    const monDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + w * 7), monIso = toIsoDate(monDate), curStyle = weekStyles[monIso] || 'Equilibrado';
    let daysHtml = '';
    for (let dIdx = 0; dIdx < 7; dIdx++) {
      const curDate = new Date(monDate.getFullYear(), monDate.getMonth(), monDate.getDate() + dIdx), iso = toIsoDate(curDate), isOther = curDate.getMonth() !== calViewMonth, isToday = iso === TODAY, isSel = iso === selectedTrainingDate;
      const dayFixtures = fixtures.filter(f => f.date === iso), dayTrainings = groupSessions.filter(g => g.date === iso), dayInd = indSessions.filter(ind => ind.date === iso), slots = [];

      dayFixtures.forEach(fx => {
        const resTxt = fx.isPlayed ? ` (${fx.goalsFor}-${fx.goalsAgainst})` : ` ${fx.time}`, clickAct = (context === 'player' || context === 'train_player') ? '' : `onclick="event.stopPropagation(); openFixtureFromTrainingCal('${fx.key}')"`;
        slots.push(`<div class="cal-slot-pill slot-match" ${clickAct} title="${escapeHtml(fx.competition)} vs ${escapeHtml(fx.rival)}">vs ${escapeHtml(fx.rival)}${resTxt}</div>`);
      });
      dayTrainings.forEach(tr => {
        const mainType = tr.activities?.[0]?.type || 'Táctico', typeCls = `slot-train-${normCssToken(mainType)}`;
        slots.push(`<div class="cal-slot-pill ${typeCls}" onclick="event.stopPropagation(); if(!isReadOnlyUser() && '${context}'!=='player') openTrainingSessionModal('group', null, '${tr.id}'); else selectTrainingDay('${iso}', '${context}');" title="Grupal: ${escapeHtml(tr.title)} (${escapeHtml(tr.load)})">${escapeHtml(tr.title)}</div>`);
      });
      dayInd.forEach(ind => {
        slots.push(`<div class="cal-slot-pill slot-train-ind" onclick="event.stopPropagation(); if(!isReadOnlyUser() && '${context}'!=='player') openTrainingSessionModal('individual', ${pObj.id}, '${ind.id}'); else selectTrainingDay('${iso}', '${context}');" title="Individual: ${escapeHtml(ind.title)}">Ind: ${escapeHtml(ind.title)}</div>`);
      });
      const dayPhys = getScheduledPhysicalTestsForDate(iso, pObj ? pObj.id : null, !pObj).filter(pt => !isStaffOnlyPhysicalEntry(pt));
      dayPhys.forEach(pt => {
        slots.push(`<div class="cal-slot-pill slot-phystest" onclick="event.stopPropagation(); selectTrainingDay('${iso}', '${context}');" title="Prueba Física: ${escapeHtml(pt.testName)}">Prueba: ${escapeHtml(pt.testName)}</div>`);
      });
      if (!slots.length) slots.push(`<div class="cal-slot-pill slot-rest">Descanso</div>`);

      daysHtml += `<div class="train-day-cell ${isOther ? 'is-other-month' : ''} ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" onclick="selectTrainingDay('${iso}', '${context}')"><div class="train-day-top"><span class="train-day-num">${curDate.getDate()}</span><span class="train-day-add edit-only" onclick="event.stopPropagation(); openTrainingSessionModal('${addScope}', ${addPidArg}, null, '${iso}')">+ Sesión</span></div>${slots.slice(0, 3).join('')}</div>`;
    }
    weeksHtml += `<div class="train-cal-week"><div class="train-week-style-box"><span class="week-style-lbl">Estilo Semanal</span><select class="week-style-select" onchange="updateWeekStyle('${monIso}', this.value)">${styleOpts.map(op => `<option value="${op}" ${curStyle === op ? 'selected' : ''}>${op}</option>`).join('')}</select></div>${daysHtml}</div>`;
  }

  return `<div class="cal-toolbar"><div class="cal-nav-group"><button class="btn btn-sm" onclick="shiftCalendarMonth(-1)">&lt;</button><span class="cal-month-title">${MONTH_NAMES_ES[calViewMonth]} ${calViewYear}</span><button class="btn btn-sm" onclick="shiftCalendarMonth(1)">&gt;</button><button class="btn btn-sm" onclick="goCalendarToday()">Hoy</button></div><div class="cal-legend"><span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--success);"></span>Físico</span><span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--rm-navy-soft);"></span>Técnico</span><span class="cal-leg-item"><span class="cal-leg-dot" style="background:#cbd5e1;"></span>Táctico</span><span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--rm-gold);"></span>Recuperación</span><span class="cal-leg-item"><span class="cal-leg-dot" style="background:#ea580c;"></span>Prueba Física</span>${pObj ? `<span class="cal-leg-item"><span class="cal-leg-dot" style="background:#7c3aed;"></span>Individual</span>` : ''}<span class="cal-leg-item"><span class="cal-leg-dot" style="background:#0B0D11; border-left:2px solid var(--rm-gold);"></span>Partido</span></div></div>
    <div class="train-cal-wrap"><div class="train-cal-head"><div>Enfoque</div><div>Lunes</div><div>Martes</div><div>Miércoles</div><div>Jueves</div><div>Viernes</div><div>Sábado</div><div>Domingo</div></div>${weeksHtml}</div>`;
}

function selectTrainingDay(iso, context) {
  selectedTrainingDate = iso;
  if (context === 'cal') renderCalendarioView();
  else if (context === 'player') renderPlayerCard();
  else renderEntrenamientoView();
}

function openFixtureFromTrainingCal(fxKey) { selectedFixtureKey = fxKey; activeCalTab = 'fixtures'; document.querySelectorAll('[data-caltab]').forEach(b => b.classList.toggle('active', b.dataset.caltab === 'fixtures')); navigateTo('Calendario'); }
function switchCalendarioTab(tab) { activeCalTab = tab; document.querySelectorAll('[data-caltab]').forEach(b => b.classList.toggle('active', b.dataset.caltab === tab)); renderCalendarioView(); }
document.querySelectorAll('[data-caltab]').forEach(b => b.addEventListener('click', () => switchCalendarioTab(b.dataset.caltab)));
function deleteScheduledFixture(id) { if (!requireEditPermission()) return; appState.scheduledMatches = (appState.scheduledMatches || []).filter(m => m.id !== id); if (appState.liveAnalysis?.scheduledId === id) appState.liveAnalysis.scheduledId = null; selectedFixtureKey = null; saveState(); updateOpponentBanner(); renderCalendarioView(); showToast('Partido eliminado de la agenda'); }

function renderCalendarioView() {
  const body = document.getElementById('calendarioBody');
  if (activeCalTab === 'fixtures') {
    const allFixtures = getAllCalendarFixtures(), filtered = allFixtures.filter(f => fixtureFilter === 'all' ? true : fixtureFilter === 'pending' ? !f.isPlayed : f.isPlayed), sel = filtered.find(f => f.key === selectedFixtureKey) || filtered.find(f => !f.isPlayed) || filtered[0] || null;
    if (sel) selectedFixtureKey = sel.key;
    let lastMonthKey = '', rowsHtml = '';
    filtered.forEach(fx => {
      const [y, m] = fx.date.split('-').map(Number), mKey = `${y}-${m}`;
      if (mKey !== lastMonthKey) { lastMonthKey = mKey; rowsHtml += `<tr class="fixture-month-row"><td colspan="7">${MONTH_NAMES_ES[m - 1]} ${y}</td></tr>`; }
      const resHtml = fx.isPlayed ? (() => { const cls = fx.goalsFor > fx.goalsAgainst ? 'res-W' : fx.goalsFor === fx.goalsAgainst ? 'res-D' : 'res-L'; return `<span class="score-badge ${cls}">${fx.goalsFor} - ${fx.goalsAgainst}</span>`; })() : `<span class="score-badge res-pending">Por jugar</span>`;
      rowsHtml += `<tr class="fixture-row ${sel && sel.key === fx.key ? 'selected' : ''}" onclick="selectedFixtureKey='${fx.key}'; renderCalendarioView();"><td><span class="fixture-sel-dot"></span></td><td class="tabular text-strong">${escapeHtml(formatShortDateEs(fx.date))}</td><td class="tabular">${escapeHtml(fx.time)}</td><td><span class="comp-pill">${escapeHtml(fx.competition)}</span></td><td class="text-strong">${escapeHtml(fx.rival)}</td><td><span class="venue-badge">${fx.venue === 'Local' ? 'L' : 'V'} • ${escapeHtml(fx.venue)}</span></td><td>${resHtml}</td></tr>`;
    });
    const unavailable = appState.squad.filter(p => !isPlayerAvailable(p)), upcoming = (appState.scheduledMatches || []).slice().sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
    const detailHtml = sel ? `<div class="fixture-hero-card"><div class="fixture-hero-meta">${escapeHtml(formatShortDateEs(sel.date))} • ${escapeHtml(sel.competition)}</div><div class="fixture-hero-meta">${sel.venue === 'Local' ? 'Estadio Local (Mi Club FC)' : 'Estadio Visitante'}</div><div class="fixture-hero-teams"><span>${sel.venue === 'Local' ? 'Mi Club FC' : escapeHtml(sel.rival)}</span><span class="fixture-hero-score">${sel.isPlayed ? `${sel.goalsFor} - ${sel.goalsAgainst}` : escapeHtml(sel.time)}</span><span>${sel.venue === 'Local' ? escapeHtml(sel.rival) : 'Mi Club FC'}</span></div><div style="display:flex; justify-content:center; gap:8px; margin-top:4px; flex-wrap:wrap;">${sel.isPlayed ? `<button class="btn btn-sm btn-gold" onclick="selectedPlayedMatchId='${sel.id}'; navigateTo('Partido'); switchPartidoTab('history');">Ver Informe en Partido</button>` : `<button class="btn btn-sm btn-gold edit-only" onclick="loadMatchIntoLiveAnalysis('${sel.id}'); navigateTo('Partido'); switchPartidoTab('analysis');">Analizar / Registrar</button><button class="btn btn-sm btn-danger edit-only" onclick="deleteScheduledFixture('${sel.id}')">Quitar</button>`}</div></div>
      <div class="panel-box"><div class="fm-section-title mb-xs">Novedades de Plantilla (Mi Club FC)</div>${unavailable.length ? `<div class="stack-sm" style="gap:5px;">${unavailable.map(p => `<div class="unavail-row"><span>#${p.number} ${escapeHtml(p.name)}</span>${availBadgeHtml(p)}</div>`).join('')}</div>` : `<div class="text-success text-xs">Todo el plantel disponible para la convocatoria.</div>`}</div><div class="panel-box"><div class="fm-section-title mb-xs">Reglas y Notas del Partido</div><div class="text-xs text-secondary">${escapeHtml(sel.notes)}</div></div>` : `<div class="panel-box empty-state">No hay partidos en este filtro.</div>`;

    body.innerHTML = `<div class="cal-toolbar"><div class="cal-nav-group"><span class="text-navy">Temporada 2026 / 2027</span><div class="squad-filters"><button class="filter-pill ${fixtureFilter === 'all' ? 'active' : ''}" onclick="fixtureFilter='all'; renderCalendarioView();">Todos (${allFixtures.length})</button><button class="filter-pill ${fixtureFilter === 'pending' ? 'active' : ''}" onclick="fixtureFilter='pending'; renderCalendarioView();">Por Jugar</button><button class="filter-pill ${fixtureFilter === 'played' ? 'active' : ''}" onclick="fixtureFilter='played'; renderCalendarioView();">Jugados</button></div></div><button class="btn btn-primary btn-sm edit-only" onclick="openScheduleMatchModal()">+ Agendar Partido</button></div><div class="fixture-layout"><div class="fixture-table-card"><table class="squad-table" style="border:none; border-radius:0;"><thead><tr><th style="width:30px;">Sel.</th><th>Fecha</th><th>Hora</th><th>Competición</th><th>Rival</th><th>Sede</th><th>Resultado</th></tr></thead><tbody>${rowsHtml || `<tr><td colspan="7" class="empty-state">No hay encuentros registrados.</td></tr>`}</tbody></table></div><div class="fixture-detail-col">${detailHtml}<div class="panel-box"><div class="fm-section-title mb-xs">Próximos Partidos en Agenda</div>${upcoming.map(u => `<div class="mini-fixture-row"><span class="tabular text-muted">${escapeHtml(u.date)}</span><span class="text-strong">${escapeHtml(u.rival)}</span><span class="venue-badge">${u.venue === 'Local' ? 'L' : 'V'} • ${escapeHtml(u.time)}</span></div>`).join('') || `<div class="hint-text">Sin partidos pendientes.</div>`}</div></div></div>`;
  } else {
    const daySessions = (appState.groupTrainings || []).filter(g => g.date === selectedTrainingDate);
    body.innerHTML = `${renderMonthlyTrainingCalendarHtml('cal')}<div class="panel-box"><div class="fm-section-title"><span>Sesiones Grupales del ${escapeHtml(formatShortDateEs(selectedTrainingDate))} (${daySessions.length})</span><div style="display:flex; gap:8px;"><button class="btn btn-sm" onclick="navigateTo('Entrenamiento')">Ir al Módulo Entrenamiento</button><button class="btn btn-sm btn-primary edit-only" onclick="openTrainingSessionModal('group', null, null, '${selectedTrainingDate}')">+ Programar Sesión Grupal</button></div></div>${daySessions.length ? `<div class="${daySessions.length === 1 ? 'stack-sm' : 'form-grid-2'}">${daySessions.map(s => renderTrainingSessionCardHtml(s, 'group', null)).join('')}</div>` : `<div class="empty-state" style="padding:14px;">No hay entrenamiento grupal asignado este día.</div>`}</div>`;
  }
  applyReadOnlyUiState();
}

function openScheduleMatchModal() { if (!requireEditPermission()) return; refreshCompetitionPresets(); document.getElementById('smDate').value = TODAY; document.getElementById('smTime').value = '18:30'; document.getElementById('smComp').value = appState.competitions?.[0]?.name || 'Liga Nacional'; document.getElementById('smVenue').value = 'Local'; document.getElementById('smRival').value = ''; document.getElementById('smNotes').value = ''; openModal('scheduleMatchModal'); }
document.getElementById('btnOpenScheduleMatch').addEventListener('click', openScheduleMatchModal);
document.getElementById('btnOpenNewGroupTrainingFromCal').addEventListener('click', () => openTrainingSessionModal('group', null, null, selectedTrainingDate || TODAY));
document.getElementById('btnSaveScheduledMatch').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const rival = document.getElementById('smRival').value.trim(); if (!rival) return showToast('Ingresa el nombre del rival');
  const newMatch = { id: 'm_' + Date.now(), date: document.getElementById('smDate').value || TODAY, time: document.getElementById('smTime').value || '18:30', competition: document.getElementById('smComp').value.trim() || 'Liga Nacional', venue: document.getElementById('smVenue').value, rival, notes: document.getElementById('smNotes').value.trim() };
  appState.scheduledMatches.push(newMatch); selectedFixtureKey = 'sched_' + newMatch.id; saveState(); updateOpponentBanner(); closeModal('scheduleMatchModal'); activeCalTab = 'fixtures'; document.querySelectorAll('[data-caltab]').forEach(b => b.classList.toggle('active', b.dataset.caltab === 'fixtures')); renderCalendarioView(); showToast(`Partido agendado en ${newMatch.competition}: vs ${rival}`);
});

// ===== MÓDULO ENTRENAMIENTO =====
let activeTrainTab = 'group', selectedTrainPlayerId = appState.squad[0]?.id || null, trainPlayerQuery = '', trainTestsScope = 'player';
function switchEntrenamientoTab(tab) { activeTrainTab = tab; document.querySelectorAll('[data-traintab]').forEach(b => b.classList.toggle('active', b.dataset.traintab === tab)); renderEntrenamientoView(); }
document.querySelectorAll('[data-traintab]').forEach(b => b.addEventListener('click', () => switchEntrenamientoTab(b.dataset.traintab)));
document.getElementById('btnOpenNewGroupTraining').addEventListener('click', () => openTrainingSessionModal('group', null, null, selectedTrainingDate || TODAY));
document.getElementById('btnOpenPhysTestFromTrain')?.addEventListener('click', () => {
  const defTarget = activeTrainTab === 'tests' && selectedTrainPlayerId && trainTestsScope === 'player' ? selectedTrainPlayerId : 'ALL';
  openSchedulePhysicalTestModal(selectedTrainingDate || TODAY, defTarget, 'Plataformas de Fuerza (CMJ / DJ)', 'physical');
});

const sessionObjectUrls = {};
function sanitizeActivityVideoUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^(javascript|data|vbscript):/i.test(s)) return '';
  const candidate = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.href;
  } catch {
    return '';
  }
}
function extractYouTubeId(urlStr) {
  try {
    const u = new URL(urlStr);
    const host = u.hostname.replace(/^www\./i, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = u.pathname.split('/').filter(Boolean)[0] || '';
      return /^[A-Za-z0-9_-]{6,15}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const v = u.searchParams.get('v');
      if (v && /^[A-Za-z0-9_-]{6,15}$/.test(v)) return v;
      const m = u.pathname.match(/^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{6,15})/i);
      if (m) return m[1];
    }
  } catch { /* fallback below */ }
  const fb = urlStr.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/i);
  return fb ? fb[1] : null;
}
function getActivityVideoEmbedInfo(url) {
  const clean = sanitizeActivityVideoUrl(url);
  if (!clean) return null;
  const ytId = extractYouTubeId(clean);
  if (ytId) return { kind: 'iframe', src: `https://www.youtube.com/embed/${ytId}?rel=0&playsinline=1`, original: clean };
  const vmMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d{5,12})/i);
  if (vmMatch) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vmMatch[1]}`, original: clean };
  const gdMatch = clean.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (gdMatch) return { kind: 'iframe', src: `https://drive.google.com/file/d/${gdMatch[1]}/preview`, original: clean };
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(clean)) return { kind: 'video', src: clean, original: clean };
  return { kind: 'link', src: clean, original: clean };
}
function renderActivityVideoBtnHtml(sessionId, actIdx, act) {
  const clean = sanitizeActivityVideoUrl(act?.videoUrl);
  if (!clean) return '';
  return `<button type="button" class="act-video-btn" onclick="openActivityVideoPreview('${escapeHtml(sessionId)}', ${actIdx})" title="Ver video adjunto de esta actividad">&#9654; Ver video</button>`;
}
function openDirectVideoUrlPreview(rawUrl, label = 'Video de Actividad') {
  const info = getActivityVideoEmbedInfo(rawUrl);
  if (!info) return showToast('El enlace de video no es válido (usa https://...)');
  document.getElementById('mpModalTitle').textContent = label || 'Video de Actividad';
  const body = document.getElementById('mpModalBody');
  const safeHref = escapeHtml(info.original);
  if (info.kind === 'iframe') {
    body.innerHTML = `<div class="stack-sm"><iframe class="act-video-embed" src="${escapeHtml(info.src)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="flex-between" style="flex-wrap:wrap; gap:8px;"><span class="hint-text" style="word-break:break-all;">${safeHref}</span><a class="btn btn-sm btn-primary" href="${safeHref}" target="_blank" rel="noopener noreferrer">Abrir en nueva pestaña</a></div></div>`;
  } else if (info.kind === 'video') {
    body.innerHTML = `<div class="stack-sm"><video class="video-player-box" controls autoplay src="${safeHref}"></video><div style="display:flex; justify-content:flex-end;"><a class="btn btn-sm btn-primary" href="${safeHref}" target="_blank" rel="noopener noreferrer">Abrir en nueva pestaña</a></div></div>`;
  } else {
    body.innerHTML = `<div class="stack-sm"><p class="text-xs text-secondary">Enlace de video adjunto a esta actividad:</p><div class="validation-banner" style="word-break:break-all;">${safeHref}</div><div style="display:flex; justify-content:flex-end;"><a class="btn btn-primary" href="${safeHref}" target="_blank" rel="noopener noreferrer">Abrir Video en Nueva Pestaña</a></div></div>`;
  }
  openModal('mediaPreviewModal');
}
function openActivityVideoPreview(sessionId, actIdx) {
  const found = findTrainingSessionById(sessionId);
  const act = found?.session?.activities?.[actIdx];
  if (!act || !act.videoUrl) return showToast('Esta actividad no tiene enlace de video.');
  openDirectVideoUrlPreview(act.videoUrl, `Video: ${act.exercise || 'Actividad'}`);
}
function renderMediaBadgeButton(s) { if (!s.media || s.media.type === 'none') return ''; const typeLbl = s.media.type === 'video' ? 'Ver Video MP4' : s.media.type === 'pdf' ? 'Abrir PDF' : 'Abrir Enlace', nameTxt = s.media.label || s.media.fileName || typeLbl; return `<button type="button" class="media-chip-btn" onclick="openSessionMediaPreview('${s.id}')">${typeLbl}: ${escapeHtml(nameTxt)}</button>`; }
function findTrainingSessionById(sessionId) {
  const grp = (appState.groupTrainings || []).find(s => s.id === sessionId); if (grp) return { session: grp, scope: 'group', player: null };
  const grpRec = (appState.groupRecoverySessions || []).find(s => s.id === sessionId); if (grpRec) return { session: grpRec, scope: 'group_recovery', player: null };
  for (const p of appState.squad) { const ind = (p.individualTrainings || []).find(s => s.id === sessionId); if (ind) return { session: ind, scope: 'individual', player: p }; const kin = (p.kinesioSessions || []).find(s => s.id === sessionId); if (kin) return { session: kin, scope: 'kinesio', player: p }; }
  return null;
}
function openSessionMediaPreview(sessionId) {
  const found = findTrainingSessionById(sessionId); if (!found || !found.session.media) return;
  const media = found.session.media; let src = sessionObjectUrls[sessionId] || media.url;
  if (!src) return showToast('Este archivo excedía el límite local; vuelve a adjuntarlo o usa un enlace.');
  if (media.type === 'link') { openDirectVideoUrlPreview(src, media.label || media.fileName || 'Enlace de Sesión'); return; }
  document.getElementById('mpModalTitle').textContent = media.label || media.fileName || 'Recurso de Sesión';
  const body = document.getElementById('mpModalBody');
  if (media.type === 'video') { const isDirectVideo = src.startsWith('blob:') || src.startsWith('data:video') || /\.(mp4|webm|ogg)(\?|$)/i.test(src); if (isDirectVideo) body.innerHTML = `<video class="video-player-box" controls autoplay src="${escapeHtml(src)}"></video>`; else { openDirectVideoUrlPreview(src, media.label || 'Video de Sesión'); return; } }
  else if (media.type === 'pdf') body.innerHTML = `<iframe class="pdf-frame-box" src="${escapeHtml(src)}"></iframe><div style="display:flex; justify-content:flex-end;"><a class="btn btn-primary btn-sm" href="${escapeHtml(src)}" target="_blank" rel="noopener noreferrer">Abrir PDF completo</a></div>`;
  openModal('mediaPreviewModal');
}
function closeMediaPreview() { document.getElementById('mpModalBody').innerHTML = ''; closeModal('mediaPreviewModal'); }

function getPlayerGroupGradeInSession(session, playerId) {
  if (!session || !session.playerGrades || typeof session.playerGrades !== 'object') return null;
  const raw = session.playerGrades[String(playerId)];
  if (raw === undefined || raw === null || raw === '') return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0 || n > 7) return null;
  return Math.round(n * 10) / 10;
}

function getGroupGradeToneAndLabel(val) {
  if (val === null || val === undefined || !Number.isFinite(Number(val))) {
    return { tone: 'empty', label: 'Sin notas' };
  }
  const n = Number(val);
  if (n >= 6.0) return { tone: 'great', label: 'Sobresaliente' };
  if (n >= 5.0) return { tone: 'good', label: 'Bueno' };
  if (n >= 4.0) return { tone: 'warn', label: 'Regular' };
  return { tone: 'alert', label: 'A mejorar' };
}

function computePlayerGroupTrainingGrade(playerId) {
  const entries = [];
  (appState.groupTrainings || []).forEach(s => {
    const g = getPlayerGroupGradeInSession(s, playerId);
    if (g !== null) {
      entries.push({ sessionId: s.id, date: s.date, title: s.title, turn: s.turn || 'Mañana', grade: g });
    }
  });
  entries.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  if (!entries.length) {
    return { avg: null, avgText: '—', count: 0, tone: 'empty', label: 'Sin notas', entries: [] };
  }
  const avg = Math.round((entries.reduce((acc, e) => acc + e.grade, 0) / entries.length) * 10) / 10;
  const { tone, label } = getGroupGradeToneAndLabel(avg);
  return { avg, avgText: avg.toFixed(1), count: entries.length, tone, label, entries };
}

function renderGroupGradePillHtml(gradeOrSummary, compact = false) {
  if (gradeOrSummary && typeof gradeOrSummary === 'object') {
    if (!gradeOrSummary.count) return `<span class="train-grade-pill tone-empty">Sin nota</span>`;
    return `<span class="train-grade-pill tone-${gradeOrSummary.tone}">${compact ? `${gradeOrSummary.avgText} / 7` : `Prom. ${gradeOrSummary.avgText} / 7.0 (${gradeOrSummary.label})`}</span>`;
  }
  const n = Number(gradeOrSummary);
  if (!Number.isFinite(n)) return `<span class="train-grade-pill tone-empty">Sin nota</span>`;
  const { tone, label } = getGroupGradeToneAndLabel(n);
  return `<span class="train-grade-pill tone-${tone}">${compact ? `${n.toFixed(1)} / 7` : `Nota ${n.toFixed(1)} / 7.0 · ${label}`}</span>`;
}

function isGroupSessionCompletedByPlayer(s, playerId) {
  if (!s || !s.completedBy || typeof s.completedBy !== 'object') return false;
  return Boolean(s.completedBy[String(playerId)]);
}

function isKinesioSessionCompletedByPlayer(s, scope, playerId) {
  if (!s) return false;
  if (scope === 'individual') return Boolean(s.completed);
  if (s.completedBy && s.completedBy[String(playerId)]) return true;
  const mirrored = (appState.groupTrainings || []).find(g => g.id === 'gt_' + s.id);
  return Boolean(mirrored && mirrored.completedBy && mirrored.completedBy[String(playerId)]);
}

function getPlayerTrainingStatusForDate(p, isoDate = TODAY) {
  if (!p) {
    return {
      total: 0, completed: 0, pending: 0,
      indTotal: 0, indCompleted: 0, indPending: 0,
      grpTotal: 0, grpCompleted: 0, grpPending: 0,
      kinTotal: 0, kinCompleted: 0, kinPending: 0,
      missingReasons: [], primaryUnlockAction: 'training',
      hasSessions: false, allCompleted: false, canAnswerPostTraining: false
    };
  }
  const indDay = (p.individualTrainings || []).filter(s => s.date === isoDate);
  const allGrpDay = (appState.groupTrainings || []).filter(g => g.date === isoDate);
  const kinIndDay = (p.kinesioSessions || []).filter(k => k.date === isoDate);
  const kinGrpDay = (appState.groupRecoverySessions || []).filter(k => k.date === isoDate);
  const mirroredKineIds = new Set(kinGrpDay.map(k => 'gt_' + k.id));
  const grpDay = allGrpDay.filter(g => !mirroredKineIds.has(g.id));

  const indTotal = indDay.length, indCompleted = indDay.filter(s => Boolean(s.completed)).length, indPending = Math.max(0, indTotal - indCompleted);
  const grpTotal = grpDay.length, grpCompleted = grpDay.filter(g => isGroupSessionCompletedByPlayer(g, p.id)).length, grpPending = Math.max(0, grpTotal - grpCompleted);
  const kinTotal = kinIndDay.length + kinGrpDay.length;
  const kinCompleted = kinIndDay.filter(k => isKinesioSessionCompletedByPlayer(k, 'individual', p.id)).length + kinGrpDay.filter(k => isKinesioSessionCompletedByPlayer(k, 'group', p.id)).length;
  const kinPending = Math.max(0, kinTotal - kinCompleted);

  const total = indTotal + grpTotal + kinTotal;
  const completed = indCompleted + grpCompleted + kinCompleted;
  const pending = Math.max(0, total - completed);
  const missingReasons = [];
  if (indPending > 0) missingReasons.push(indTotal === 1 ? 'Entrenamiento individual' : `Entrenamiento individual (${indCompleted}/${indTotal})`);
  if (grpPending > 0) missingReasons.push(grpTotal === 1 ? 'Entrenamiento grupal' : `Entrenamiento grupal (${grpCompleted}/${grpTotal})`);
  if (kinPending > 0) missingReasons.push(kinTotal === 1 ? 'Sesión de kinesiología' : `Sesiones de kinesiología (${kinCompleted}/${kinTotal})`);
  const primaryUnlockAction = (indPending === 0 && grpPending === 0 && kinPending > 0) ? 'kinesio' : 'training';
  const hasSessions = total > 0;
  const allCompleted = hasSessions && pending === 0;
  return {
    total, completed, pending,
    indTotal, indCompleted, indPending,
    grpTotal, grpCompleted, grpPending,
    kinTotal, kinCompleted, kinPending,
    missingReasons, primaryUnlockAction,
    hasSessions, allCompleted, canAnswerPostTraining: allCompleted
  };
}

function markKinesioSessionCompletedByPlayer(scope, playerId, sessionId) {
  const pid = playerId || currentAccount?.playerId;
  const p = (appState.squad || []).find(x => Number(x.id) === Number(pid));
  if (!p) return;
  if (isPlayerUser() && Number(currentAccount?.playerId) !== Number(p.id)) {
    return showToast('Solo puedes marcar tus propias sesiones de kinesiología.');
  }
  const pidKey = String(p.id);
  let targetDate = TODAY;
  let title = 'Sesión de kinesiología';
  if (scope === 'group') {
    const target = (appState.groupRecoverySessions || []).find(k => String(k.id) === String(sessionId));
    if (!target) return;
    if (isKinesioSessionCompletedByPlayer(target, 'group', p.id)) {
      return showToast('Esta sesión ya fue completada y no se puede modificar. Puedes seguir viendo los ejercicios y videos.');
    }
    if (!target.completedBy || typeof target.completedBy !== 'object') target.completedBy = {};
    target.completedBy[pidKey] = TODAY;
    const mirrored = (appState.groupTrainings || []).find(g => String(g.id) === 'gt_' + String(sessionId));
    if (mirrored) {
      if (!mirrored.completedBy || typeof mirrored.completedBy !== 'object') mirrored.completedBy = {};
      mirrored.completedBy[pidKey] = TODAY;
    }
    targetDate = target.date || TODAY;
    title = target.title || title;
  } else {
    const target = (p.kinesioSessions || []).find(k => String(k.id) === String(sessionId));
    if (!target) return;
    if (target.completed) {
      return showToast('Esta sesión ya fue completada y no se puede modificar. Puedes seguir viendo los ejercicios y videos.');
    }
    target.completed = true;
    target.completedAt = TODAY;
    targetDate = target.date || TODAY;
    title = target.title || title;
  }
  saveState();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  const daySt = getPlayerTrainingStatusForDate(p, targetDate);
  showToast(daySt.allCompleted
    ? '¡Sesiones del día listas! Ya se habilitó el Test Post-Entreno (s-RPE).'
    : `Sesión "${title}" completada (ejercicios y videos siguen visibles).`);
}

function getPlayerTestEntryOnDate(p, instKey, isoDate = TODAY) {
  if (!p) return null;
  ensurePlayerMedicalData(p);
  const list = (p.medicalAssessments && p.medicalAssessments[instKey]) || [];
  return list.find(e => e.date === isoDate) || null;
}

function toggleIndividualSessionCompleted(playerId, sessionId) {
  const p = (appState.squad || []).find(x => Number(x.id) === Number(playerId));
  if (!p || !Array.isArray(p.individualTrainings)) return;
  if (isPlayerUser() && Number(currentAccount?.playerId) !== Number(playerId)) {
    return showToast('Solo puedes marcar tus propias sesiones individuales.');
  }
  const target = p.individualTrainings.find(s => String(s.id) === String(sessionId));
  if (!target) return;
  if (isPlayerUser() && target.completed) {
    return showToast('Esta sesión ya fue marcada como completada y no se puede modificar. Puedes seguir viendo los ejercicios y videos.');
  }
  target.completed = isPlayerUser() ? true : !target.completed;
  target.completedAt = target.completed ? TODAY : '';
  saveState();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  if (isPlayerUser() && target.completed) {
    const daySt = getPlayerTrainingStatusForDate(p, target.date);
    showToast(daySt.allCompleted
      ? '¡Entrenamiento listo! Ya se habilitó el Test Post-Entreno (s-RPE).'
      : `Sesión "${target.title}" marcada como completada (puedes seguir viendo ejercicios y videos).`);
  } else {
    showToast(target.completed ? `Sesión "${target.title}" marcada como completada` : `Sesión "${target.title}" marcada como pendiente`);
  }
}

function markGroupSessionCompletedByPlayer(playerId, sessionId) {
  const p = (appState.squad || []).find(x => Number(x.id) === Number(playerId));
  if (!p) return;
  if (isPlayerUser() && Number(currentAccount?.playerId) !== Number(playerId)) {
    return showToast('Solo puedes marcar tus propios entrenamientos.');
  }
  const target = (appState.groupTrainings || []).find(g => String(g.id) === String(sessionId));
  if (!target) return;
  if (isGroupSessionCompletedByPlayer(target, playerId)) {
    return showToast('Esta sesión ya fue marcada como completada y no se puede modificar. Puedes seguir viendo los ejercicios y videos.');
  }
  if (!target.completedBy || typeof target.completedBy !== 'object') target.completedBy = {};
  target.completedBy[String(playerId)] = TODAY;
  saveState();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  const daySt = getPlayerTrainingStatusForDate(p, target.date);
  showToast(daySt.allCompleted
    ? '¡Entrenamiento listo! Ya se habilitó el Test Post-Entreno (s-RPE).'
    : `Sesión "${target.title}" completada (puedes seguir viendo los ejercicios y videos).`);
}

let activeGroupGradesSessionId = null;
function updateGroupGradesModalAvg() {
  const inputs = Array.from(document.querySelectorAll('#ggPlayersList .gg-grade-inp'));
  const vals = inputs.map(i => i.value.trim()).filter(v => v !== '').map(Number).filter(n => Number.isFinite(n) && n >= 0 && n <= 7);
  const badge = document.getElementById('ggModalAvgBadge');
  if (!badge) return;
  if (!vals.length) { badge.textContent = 'Prom: — (0 eval.)'; return; }
  const avg = (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
  badge.textContent = `Prom: ${avg} / 7.0 (${vals.length}/${inputs.length})`;
}

function openGroupGradesModal(sessionId) {
  if (!requireEditPermission()) return;
  const s = (appState.groupTrainings || []).find(g => String(g.id) === String(sessionId));
  if (!s) return showToast('No se encontró la sesión grupal.');
  activeGroupGradesSessionId = s.id;
  document.getElementById('ggModalTitle').textContent = 'Evaluar Entrenamiento Grupal (0 a 7)';
  document.getElementById('ggSessionTitle').textContent = s.title || 'Sesión Grupal';
  document.getElementById('ggSessionMeta').textContent = `${formatShortDateEs(s.date)} • ${s.turn || 'Mañana'} • Carga ${s.load || 'Media'}`;
  const grades = s.playerGrades || {};
  const list = document.getElementById('ggPlayersList');
  list.innerHTML = (appState.squad || []).map(p => {
    const cur = getPlayerGroupGradeInSession(s, p.id);
    const valStr = cur !== null ? cur.toFixed(1) : '';
    return `<div class="train-grade-row">
      <div class="train-grade-player">
        <img class="player-mini-photo" src="${p.photo}" alt="" style="width:32px; height:32px;" />
        <div style="min-width:0;">
          <div class="player-cell-name" style="font-size:12.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><span class="player-cell-num">#${p.number}</span>${escapeHtml(p.name)}</div>
          <div class="hint-text" style="font-size:10.5px;">${escapeHtml(getPosObj(p.posCode).short)}</div>
        </div>
      </div>
      <input type="number" class="input-control train-grade-input gg-grade-inp" data-pid="${p.id}" min="0" max="7" step="0.1" placeholder="0–7" value="${valStr}" oninput="updateGroupGradesModalAvg()" />
    </div>`;
  }).join('') || `<div class="empty-state">No hay jugadores en la plantilla.</div>`;
  updateGroupGradesModalAvg();
  openModal('groupGradesModal');
}

function applyBulkGroupGrade() {
  const raw = parseFloat(document.getElementById('ggBulkVal').value);
  if (!Number.isFinite(raw) || raw < 0 || raw > 7) return showToast('Ingresa una nota entre 0.0 y 7.0');
  const clamped = Math.round(Math.max(0, Math.min(7, raw)) * 10) / 10;
  document.querySelectorAll('#ggPlayersList .gg-grade-inp').forEach(inp => {
    if (inp.value.trim() === '') inp.value = clamped.toFixed(1);
  });
  updateGroupGradesModalAvg();
}

function saveGroupGradesModal() {
  if (!requireEditPermission()) return;
  const s = (appState.groupTrainings || []).find(g => String(g.id) === String(activeGroupGradesSessionId));
  if (!s) return;
  const nextGrades = {};
  let count = 0;
  document.querySelectorAll('#ggPlayersList .gg-grade-inp').forEach(inp => {
    const raw = inp.value.trim();
    if (raw === '') return;
    const n = Number(raw);
    if (!Number.isFinite(n)) return;
    const clamped = Math.round(Math.max(0, Math.min(7, n)) * 10) / 10;
    nextGrades[String(inp.dataset.pid)] = clamped;
    count++;
  });
  s.playerGrades = nextGrades;
  saveState();
  closeModal('groupGradesModal');
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  showToast(`Notas de entrenamiento grupal guardadas (${count} jugadores evaluados)`);
}

function renderTrainingSessionCardHtml(s, scope, playerId, compact = false) {
  const acts = s.activities || [], pidArg = playerId ? playerId : 'null';
  const hasAnyVideo = acts.some(a => sanitizeActivityVideoUrl(a.videoUrl));
  const activitiesHtml = compact
    ? `<div class="compact-act-list">${acts.map((a, idx) => { const vBtn = renderActivityVideoBtnHtml(s.id, idx, a); return `<div class="compact-act-card"><div class="compact-act-top"><div style="display:flex; gap:5px; align-items:center;"><span class="comp-pill">${escapeHtml(a.type)}</span><span class="load-pill load-${normCssToken(a.load)}">${escapeHtml(a.load)}</span></div><span class="tabular text-royal text-xs"><strong>${escapeHtml(a.measureValue)}</strong></span></div><div class="compact-act-title">${escapeHtml(a.exercise)}</div>${a.description ? `<div class="compact-act-desc">${escapeHtml(a.description)}</div>` : ''}${vBtn ? `<div style="margin-top:6px;">${vBtn}</div>` : ''}</div>`; }).join('')}</div>`
    : `<div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Tipo</th><th>Ejercicio</th><th>Descripción</th><th>Carga</th><th>Medición</th>${hasAnyVideo ? '<th>Video</th>' : ''}</tr></thead><tbody>${acts.map((a, idx) => { const vBtn = renderActivityVideoBtnHtml(s.id, idx, a); return `<tr><td><span class="comp-pill">${escapeHtml(a.type)}</span></td><td class="text-strong">${escapeHtml(a.exercise)}</td><td class="text-xs">${escapeHtml(a.description || '-')}</td><td><span class="load-pill load-${normCssToken(a.load)}">${escapeHtml(a.load)}</span></td><td class="tabular text-royal">${escapeHtml(a.measureType)}: <strong>${escapeHtml(a.measureValue)}</strong></td>${hasAnyVideo ? `<td>${vBtn || '<span class="text-muted">—</span>'}</td>` : ''}</tr>`; }).join('')}</tbody></table></div>`;
  const scopeTag = scope === 'individual' ? `<span class="match-type-badge type-analyzed" style="background:#7c3aed;border-color:#7c3aed;color:#fff;">Individual</span>` : `<span class="comp-pill">Grupal</span>`;

  let extraBadgeHtml = '';
  let extraActionHtml = '';
  if (scope === 'individual' && playerId) {
    const isDone = Boolean(s.completed);
    extraBadgeHtml = `<span class="avail-pill ${isDone ? 'avail-ok' : 'avail-warn'}">${isDone ? '✓ Completado' : 'Pendiente'}</span>`;
    extraActionHtml = (isPlayerUser() && isDone)
      ? `<span class="avail-pill avail-ok" title="Puedes seguir viendo los ejercicios y videos">🔒 Completado (no modificable)</span>`
      : `<button type="button" class="btn-complete-toggle ${isDone ? 'is-done' : ''}" onclick="toggleIndividualSessionCompleted(${playerId}, '${s.id}')">${isDone ? '✓ Completado' : 'Marcar completado'}</button>`;
  } else if (scope === 'group') {
    if (playerId) {
      const pGrade = getPlayerGroupGradeInSession(s, playerId);
      const isGrpDone = isGroupSessionCompletedByPlayer(s, playerId);
      extraBadgeHtml = `${isGrpDone ? `<span class="avail-pill avail-ok">✓ Completado</span>` : ''}${pGrade !== null ? renderGroupGradePillHtml(pGrade, false) : ''}`;
      if (isPlayerUser()) {
        extraActionHtml = isGrpDone
          ? `<span class="avail-pill avail-ok" title="Puedes seguir viendo los ejercicios y videos">🔒 Completado (no modificable)</span>`
          : `<button type="button" class="btn-complete-toggle" onclick="markGroupSessionCompletedByPlayer(${playerId}, '${s.id}')">Marcar completado</button>`;
      }
    } else {
      const gradeVals = Object.values(s.playerGrades || {}).map(Number).filter(n => Number.isFinite(n) && n >= 0 && n <= 7);
      if (gradeVals.length) {
        const gAvg = Math.round((gradeVals.reduce((a, b) => a + b, 0) / gradeVals.length) * 10) / 10;
        const { tone } = getGroupGradeToneAndLabel(gAvg);
        extraBadgeHtml = `<span class="train-grade-pill tone-${tone}" title="Promedio del grupo en esta sesión">Notas: ${gradeVals.length}/${(appState.squad || []).length} · Prom ${gAvg.toFixed(1)}/7</span>`;
      }
      extraActionHtml = `<button type="button" class="btn btn-xs btn-gold edit-only" onclick="openGroupGradesModal('${s.id}')">★ Notas (0–7)</button>`;
    }
  }

  return `<div class="session-card" style="${scope === 'individual' ? (s.completed ? 'border-left-color:#059669;' : 'border-left-color:#7c3aed;') : ''}"><div class="session-card-head"><div><div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;"><div class="session-title">${escapeHtml(s.title)}</div>${scopeTag}${extraBadgeHtml}</div><div class="session-meta tabular">${escapeHtml(formatShortDateEs(s.date))} • ${escapeHtml(s.turn)} • ${acts.length} act.${scope === 'individual' && s.completed && s.completedAt ? ` • Completado ${escapeHtml(formatShortDateEs(s.completedAt))}` : ''}</div></div><div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;"><span class="load-pill load-${normCssToken(s.load)}">Carga ${escapeHtml(s.load)}</span>${extraActionHtml}<button class="btn btn-xs edit-only" onclick="openTrainingSessionModal('${scope}', ${pidArg}, '${s.id}')">Editar</button><button class="btn btn-icon-del" onclick="deleteTrainingSession('${scope}', ${pidArg}, '${s.id}')">&times;</button></div></div>${activitiesHtml}${s.notes ? `<div class="hint-text">Notas: <span class="text-secondary">${escapeHtml(s.notes)}</span></div>` : ''}</div>`;
}

function deleteTrainingSession(scope, playerId, sessionId) {
  if (!requireEditPermission()) return;
  if (scope === 'group') appState.groupTrainings = (appState.groupTrainings || []).filter(s => s.id !== sessionId);
  else { const p = appState.squad.find(x => x.id === playerId); if (p && p.individualTrainings) p.individualTrainings = p.individualTrainings.filter(s => s.id !== sessionId); }
  saveState();
  if (document.getElementById('viewCalendario').classList.contains('active-flex')) renderCalendarioView();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  showToast('Sesión eliminada');
}

function savePlayerWorkload(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === playerId); if (!p) return;
  const workload = document.getElementById('tpWorkload').value, objective = document.getElementById('tpObjective').value.trim(), notes = document.getElementById('tpNotes').value.trim();
  p.trainingProfile = { workload, objective, notes };
  p.history.unshift({ date: TODAY, type: 'test', category: 'Carga de Entrenamiento', summary: `Carga asignada: ${workload}${objective ? ' • ' + objective : ''}`, note: notes });
  saveState(); renderEntrenamientoView(); showToast(`Carga de ${p.name} actualizada a ${workload}`);
}

function renderEntrenamientoView() {
  const body = document.getElementById('entrenamientoBody');
  if (activeTrainTab === 'group') {
    const daySessions = (appState.groupTrainings || []).filter(g => g.date === selectedTrainingDate), upcomingSessions = (appState.groupTrainings || []).slice().sort((a, b) => a.date.localeCompare(b.date));
    const dayGroupPhys = getScheduledPhysicalTestsForDate(selectedTrainingDate, null, true).filter(pt => !isStaffOnlyPhysicalEntry(pt));
    body.innerHTML = `<div class="train-group-layout"><div class="stack-md">${renderMonthlyTrainingCalendarHtml('train')}<div class="panel-box"><div class="fm-section-title"><span>Todas las Sesiones Grupales Programadas (${upcomingSessions.length})</span><button class="btn btn-sm btn-primary edit-only" onclick="openTrainingSessionModal('group', null, null, '${selectedTrainingDate}')">+ Nueva Sesión Grupal</button></div><div class="stack-sm">${upcomingSessions.map(s => renderTrainingSessionCardHtml(s, 'group', null)).join('') || `<div class="empty-state">No hay sesiones grupales programadas.</div>`}</div></div></div><div class="stack-md"><div class="panel-box"><div class="fm-section-title" style="flex-wrap:wrap; gap:6px;"><span>Día: ${escapeHtml(formatShortDateEs(selectedTrainingDate))}</span><div style="display:flex; gap:5px;"><button class="btn btn-xs btn-gold edit-only" onclick="openSchedulePhysicalTestModal('${selectedTrainingDate}', 'ALL', 'Plataformas de Fuerza (CMJ / DJ)', 'physical')">+ Prueba</button><button class="btn btn-xs btn-primary edit-only" onclick="openTrainingSessionModal('group', null, null, '${selectedTrainingDate}')">+ Sesión</button></div></div><div class="stack-sm">${dayGroupPhys.map(pt => `<div class="phystest-day-card" style="flex-direction:column; align-items:stretch; gap:7px;"><div><div class="text-strong">${escapeHtml(pt.testName)}</div><div class="hint-text" style="margin-top:3px;">Grupal · ${escapeHtml(pt.frequency)}${pt.time ? ' · ' + escapeHtml(pt.time) : ''}</div></div><div style="display:flex; justify-content:space-between; align-items:center; gap:6px;"><button class="btn btn-xs btn-primary edit-only" onclick="openLogTest(null, '${selectedTrainingDate}', '${escapeHtml(pt.testName)}', detectPhysicalProtocolFromName('${escapeHtml(pt.testName)}'))">Aplicar / Registrar</button><button class="btn btn-icon-del edit-only" onclick="deleteScheduledPhysicalTest('${pt.id}')">&times;</button></div></div>`).join('')}${daySessions.map(s => renderTrainingSessionCardHtml(s, 'group', null, true)).join('')}${(!daySessions.length && !dayGroupPhys.length) ? `<div class="empty-state" style="padding:18px 8px;">Sin sesión grupal ni pruebas físicas en esta fecha.</div>` : ''}</div></div></div></div>`;
  } else if (activeTrainTab === 'tests') {
    const filteredSquad = appState.squad.filter(p => { const q = trainPlayerQuery.toLowerCase(); return !q || p.name.toLowerCase().includes(q) || String(p.number).includes(q); });
    const selPlayer = filteredSquad.find(p => p.id === selectedTrainPlayerId) || filteredSquad[0] || appState.squad[0] || null;
    if (selPlayer) selectedTrainPlayerId = selPlayer.id;
    const canEdit = !isReadOnlyUser();
    const effectiveScope = selPlayer && trainTestsScope === 'player' ? 'player' : 'ALL';
    const targetPlayer = effectiveScope === 'player' ? selPlayer : null;
    const targetArg = targetPlayer ? targetPlayer.id : `'ALL'`;
    const pidArg = targetPlayer ? targetPlayer.id : 'null';
    const physProtos = PHYSICAL_EVAL_PROTOCOLS.filter(pr => !pr.staffOnly);

    const sidebarHtml = `<div class="player-train-list"><div style="padding:10px 12px; border-bottom:1px solid var(--border); background:var(--bg-subtle);"><input type="text" class="search-input" style="width:100%;" placeholder="Buscar jugador..." value="${escapeHtml(trainPlayerQuery)}" oninput="trainPlayerQuery=this.value; renderEntrenamientoView();" /></div><div class="player-train-scroll">${filteredSquad.map(p => {
      const cnt = (p.physicalTests || []).filter(t => !isStaffOnlyPhysicalEntry(t)).length;
      return `<div class="player-train-item ${selPlayer && p.id === selPlayer.id ? 'selected' : ''}" onclick="selectedTrainPlayerId=${p.id}; trainTestsScope='player'; renderEntrenamientoView();"><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:36px; height:36px;" /><div><div class="player-cell-name" style="font-size:13px;"><span class="player-cell-num">#${p.number}</span>${escapeHtml(p.name)}</div><div class="hint-text">${escapeHtml(getPosObj(p.posCode).short)} • ${cnt} eval. físicas</div></div></div><span class="comp-pill tabular">${cnt}</span></div>`;
    }).join('') || `<div class="empty-state">${appState.squad.length ? 'Sin coincidencias.' : 'Agrega jugadores en Plantilla.'}</div>`}</div></div>`;

    body.innerHTML = `<div class="train-players-layout">${sidebarHtml}<div class="stack-md">
      <div class="panel-box">
        <div class="flex-between" style="flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-size:15.5px; font-weight:700; color:var(--rm-navy);">${targetPlayer ? `Pruebas Físicas — #${targetPlayer.number} ${escapeHtml(targetPlayer.name)}` : 'Pruebas Físicas — Equipo Completo'}</div>
            <div class="hint-text">Plataformas (CMJ/DJ), Perfil F-V (10/20/30m), NordBord, ForceFrame, Velocidad 30m, Test Yo-Yo, Salto CMJ, Agilidad T-Test y % Grasa · Preparación Física</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            ${selPlayer ? `<div class="med-scope-switch">
              <button type="button" class="med-scope-btn ${effectiveScope === 'player' ? 'active' : ''}" onclick="trainTestsScope='player'; renderEntrenamientoView();">Individual (#${selPlayer.number})</button>
              <button type="button" class="med-scope-btn ${effectiveScope === 'ALL' ? 'active' : ''}" onclick="trainTestsScope='ALL'; renderEntrenamientoView();">Equipo Completo</button>
            </div>` : ''}
            <button class="btn btn-xs btn-primary edit-only" onclick="openLogTest(${pidArg}, '${selectedTrainingDate}', '', 'force_platform')">+ Aplicar / Fórmula</button>
            <button class="btn btn-xs btn-gold edit-only" onclick="openSchedulePhysicalTestModal('${selectedTrainingDate}', ${targetArg}, 'Plataformas de Fuerza (CMJ / DJ)', 'physical')">+ Agendar Prueba</button>
          </div>
        </div>
      </div>
      ${renderPhysicalEvalCardsHtml(targetPlayer, selectedTrainingDate, canEdit, true)}
      ${targetPlayer ? renderPhysicalResultsPanelHtml(targetPlayer, true) : ''}
      <div class="panel-box"><div class="fm-section-title">Fórmulas y Referencias de Pruebas Físicas (Preparación Física)</div><div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Prueba Física</th><th>Área</th><th>Fórmulas Automáticas y Referencias</th></tr></thead><tbody>${physProtos.map(pr => `<tr><td class="text-navy text-strong">${escapeHtml(pr.name)}</td><td><span class="comp-pill">${escapeHtml(pr.group)}</span></td><td class="hint-text tabular">${escapeHtml(pr.formulaDesc)}</td></tr>`).join('')}</tbody></table></div></div>
    </div></div>`;
  } else {
    const filteredSquad = appState.squad.filter(p => { const q = trainPlayerQuery.toLowerCase(); return !q || p.name.toLowerCase().includes(q) || String(p.number).includes(q); });
    const selPlayer = filteredSquad.find(p => p.id === selectedTrainPlayerId) || filteredSquad[0] || appState.squad[0];
    if (selPlayer) selectedTrainPlayerId = selPlayer.id;
    if (selPlayer && !selPlayer.trainingProfile) selPlayer.trainingProfile = { workload: isPlayerAvailable(selPlayer) ? 'Media' : 'Descarga', objective: 'Mantenimiento físico y táctico', notes: '' };
    if (selPlayer && !selPlayer.individualTrainings) selPlayer.individualTrainings = [];
    const latestTest = (selPlayer?.physicalTests || []).find(t => !isStaffOnlyPhysicalEntry(t));
    const latestTestLabel = latestTest
      ? ((latestTest.protocolLabel && !/bater[íi]a/i.test(latestTest.protocolLabel)) ? latestTest.protocolLabel : (latestTest.sprint30 ? `30m: ${latestTest.sprint30}s` : 'Pruebas Físicas'))
      : 'Sin pruebas';
    const perfTotal = selPlayer ? aggregateMatchStats(selPlayer.matchLogs, 'competition', 'ALL').total : { pj: 0, avgRating: '-' }, tp = selPlayer?.trainingProfile || { workload: 'Media', objective: '', notes: '' }, indSessions = (selPlayer?.individualTrainings || []).slice().sort((a, b) => b.date.localeCompare(a.date));
    const selGrpGrade = selPlayer ? computePlayerGroupTrainingGrade(selPlayer.id) : { avg: null, avgText: '—', count: 0, tone: 'empty', label: 'Sin notas', entries: [] };
    const selIndDone = indSessions.filter(s => s.completed).length;
    const allGroupSorted = (appState.groupTrainings || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    body.innerHTML = `<div class="train-players-layout"><div class="player-train-list"><div style="padding:10px 12px; border-bottom:1px solid var(--border); background:var(--bg-subtle);"><input type="text" class="search-input" style="width:100%;" placeholder="Buscar jugador..." value="${escapeHtml(trainPlayerQuery)}" oninput="trainPlayerQuery=this.value; renderEntrenamientoView();" /></div><div class="player-train-scroll">${filteredSquad.map(p => { const pLoad = p.trainingProfile?.workload || (isPlayerAvailable(p) ? 'Media' : 'Descarga'), sCount = (p.individualTrainings || []).length, pGrpG = computePlayerGroupTrainingGrade(p.id); return `<div class="player-train-item ${selPlayer && p.id === selPlayer.id ? 'selected' : ''}" onclick="selectedTrainPlayerId=${p.id}; renderEntrenamientoView();"><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:36px; height:36px;" /><div><div class="player-cell-name" style="font-size:13px;"><span class="player-cell-num">#${p.number}</span>${escapeHtml(p.name)} ${renderMedIconOnlyHtml(p)}</div><div class="hint-text">${escapeHtml(getPosObj(p.posCode).short)} • ${sCount} ses. ind.</div></div></div><div style="display:flex; flex-direction:column; align-items:flex-end; gap:3px;"><span class="load-pill load-${normCssToken(pLoad)}">${escapeHtml(pLoad)}</span>${pGrpG.count ? `<span class="train-grade-pill tone-${pGrpG.tone}">Entreno ${pGrpG.avgText}/7</span>` : availBadgeHtml(p, true)}</div></div>`; }).join('') || `<div class="empty-state">Sin coincidencias.</div>`}</div></div>
      ${selPlayer ? `<div class="stack-md"><div class="panel-box"><div class="flex-between" style="flex-wrap:wrap; gap:12px;"><div class="player-cell"><img class="player-mini-photo" src="${selPlayer.photo}" alt="" style="width:54px; height:54px; border-radius:8px;" /><div><div style="font-size:16.5px; font-weight:700; color:var(--rm-navy);">#${selPlayer.number} ${escapeHtml(selPlayer.name)}</div><div class="hint-text">${escapeHtml(getPosObj(selPlayer.posCode).label)} • ${selPlayer.age} años • ${escapeHtml(selPlayer.foot)}</div><div style="margin-top:4px; display:flex; gap:6px; align-items:center; flex-wrap:wrap;">${availBadgeHtml(selPlayer)}${renderMedStatusBadgeHtml(selPlayer.clinicalStatus)}<span class="comp-pill tabular">Nota DT: ${perfTotal.avgRating} (${perfTotal.pj} PJ)</span><span class="train-grade-pill tone-${selGrpGrade.tone}">Nota Entren. Grupal: ${selGrpGrade.count ? `${selGrpGrade.avgText}/7 (${selGrpGrade.count})` : 'Sin notas'}</span></div></div></div><div style="display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-sm btn-gold" onclick="selectedTrainPlayerId=${selPlayer.id}; trainTestsScope='player'; switchEntrenamientoTab('tests');">Pruebas Físicas</button><button class="btn btn-sm" onclick="navigateTo('Plantilla'); openPlayerCard(${selPlayer.id});">Ver Ficha Completa</button><button class="btn btn-sm btn-primary edit-only" onclick="openTrainingSessionModal('individual', ${selPlayer.id}, null, '${TODAY}')">+ Nueva Sesión Individual</button></div></div><div class="kpi-strip" style="margin-top:12px;"><div class="kpi-box"><div class="kpi-lbl">Nota Entren. Grupal (0–7)</div><div class="kpi-val tabular" style="font-size:16px; display:flex; align-items:center; gap:6px; flex-wrap:wrap;"><span>${selGrpGrade.count ? `${selGrpGrade.avgText} / 7.0` : 'Sin notas'}</span>${selGrpGrade.count ? renderGroupGradePillHtml(selGrpGrade, true) : ''}</div><div class="hint-text">${selGrpGrade.count ? `${selGrpGrade.count} ses. evaluadas` : 'Sin evaluar'}</div></div><div class="kpi-box"><div class="kpi-lbl">Carga Actual</div><div class="kpi-val" style="font-size:15px;"><span class="load-pill load-${normCssToken(tp.workload)}">${escapeHtml(tp.workload)}</span></div></div><div class="kpi-box"><div class="kpi-lbl">Última Prueba Física</div><div class="kpi-val tabular" style="font-size:13px;">${escapeHtml(latestTestLabel)}</div></div><div class="kpi-box"><div class="kpi-lbl">Sesiones Personales</div><div class="kpi-val tabular">${indSessions.length} <span class="hint-text">(${selIndDone} comp.)</span></div></div></div></div>
      <div class="panel-box stack-sm">
        <div class="fm-section-title mb-0">
          <span>Nota de Entrenamiento Grupal del Jugador (0 a 7)</span>
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            ${renderGroupGradePillHtml(selGrpGrade, false)}
            <button class="btn btn-xs btn-gold edit-only" onclick="switchEntrenamientoTab('group')">Ir a Grupales →</button>
          </div>
        </div>
        ${allGroupSorted.length ? `<div class="stack-sm">${allGroupSorted.slice(0, 8).map(gs => {
          const gVal = getPlayerGroupGradeInSession(gs, selPlayer.id);
          return `<div class="dt-compact-session-row">
            <div>
              <div class="text-strong" style="font-size:12.5px;">${escapeHtml(gs.title)}</div>
              <div class="hint-text">${escapeHtml(formatShortDateEs(gs.date))} · ${escapeHtml(gs.turn || 'Mañana')} · Carga ${escapeHtml(gs.load || 'Media')}</div>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              ${gVal !== null ? renderGroupGradePillHtml(gVal, false) : `<span class="train-grade-pill tone-empty">Sin nota</span>`}
              <button class="btn btn-xs edit-only" onclick="openGroupGradesModal('${gs.id}')">${gVal !== null ? 'Cambiar' : '+ Nota'}</button>
            </div>
          </div>`;
        }).join('')}</div>` : `<div class="empty-state" style="padding:12px;">No hay entrenamientos grupales programados todavía.</div>`}
      </div>
      ${renderMonthlyTrainingCalendarHtml('train_player', selPlayer.id)}
      <div class="panel-box"><div class="fm-section-title">Gestión de Carga de Trabajo Individual</div><div class="form-grid-3 mb-sm"><div><label class="field-label">Nivel de Carga</label><select id="tpWorkload" class="input-control"><option value="Baja" ${tp.workload === 'Baja' ? 'selected' : ''}>Baja</option><option value="Media" ${tp.workload === 'Media' ? 'selected' : ''}>Media</option><option value="Alta" ${tp.workload === 'Alta' ? 'selected' : ''}>Alta</option><option value="Descarga" ${tp.workload === 'Descarga' ? 'selected' : ''}>Descarga / Readaptación</option></select></div><div><label class="field-label">Objetivo Individual</label><input type="text" id="tpObjective" class="input-control" value="${escapeHtml(tp.objective || '')}" placeholder="Ej. Potencia explosiva y definición" /></div><div><label class="field-label">Observación Médica / Física</label><input type="text" id="tpNotes" class="input-control" value="${escapeHtml(tp.notes || '')}" placeholder="Ej. Controlar carga en isquiotibiales" /></div></div><div style="display:flex; justify-content:flex-end;"><button class="btn btn-primary btn-sm edit-only" onclick="savePlayerWorkload(${selPlayer.id})">Guardar Carga de Trabajo</button></div></div>
      <div class="panel-box"><div class="fm-section-title"><span>Sesiones Individuales Asignadas (${selIndDone}/${indSessions.length} completadas)</span><button class="btn btn-xs btn-primary edit-only" onclick="openTrainingSessionModal('individual', ${selPlayer.id}, null, '${TODAY}')">+ Agregar Sesión Personal</button></div><div class="stack-sm">${indSessions.map(s => renderTrainingSessionCardHtml(s, 'individual', selPlayer.id)).join('') || `<div class="empty-state">Este jugador aún no tiene sesiones individuales asignadas.</div>`}</div></div></div>` : `<div class="panel-box empty-state">Selecciona un jugador para gestionar su carga.</div>`}</div>`;
  }
  applyReadOnlyUiState();
}

// ===== MODAL UNIFICADO DE SESIÓN DE ENTRENAMIENTO =====
let trModalCtx = { scope: 'group', playerId: null, sessionId: null }, tempTrActivities = [];
function createEmptyActivity() { return { type: 'Táctico', exercise: '', description: '', load: 'Media', measureType: 'Tiempo', measureValue: '15 min', videoUrl: '' }; }
function renderTrainingActivitiesBuilder() {
  const container = document.getElementById('trActivitiesContainer'); document.getElementById('trActivitiesCount').textContent = `${tempTrActivities.length} / 5 actividades`; document.getElementById('btnAddTrainingActivity').disabled = tempTrActivities.length >= 5;
  container.innerHTML = tempTrActivities.map((act, idx) => { const placeholder = act.measureType === 'Tiempo' ? 'Ej. 20 min' : act.measureType === 'Repeticiones' ? 'Ej. 4 x 10 reps' : 'Ej. 60 kg • 3 x 8'; return `<div class="activity-builder-card"><div class="activity-builder-head"><span>Actividad ${idx + 1} de 5</span>${tempTrActivities.length > 1 ? `<button type="button" class="btn btn-icon-del" onclick="removeTrainingActivityRow(${idx})">&times;</button>` : ''}</div><div class="activity-row-grid"><div><label class="field-label">Tipo</label><select class="input-control" onchange="tempTrActivities[${idx}].type=this.value;">${['Físico', 'Técnico', 'Táctico', 'Recuperación'].map(t => `<option value="${t}" ${act.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div><label class="field-label">Ejercicio</label><input type="text" class="input-control" value="${escapeHtml(act.exercise)}" placeholder="Nombre del ejercicio..." oninput="tempTrActivities[${idx}].exercise=this.value;" /></div><div><label class="field-label">Carga</label><select class="input-control" onchange="tempTrActivities[${idx}].load=this.value;">${['Baja', 'Media', 'Alta'].map(l => `<option value="${l}" ${act.load === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div><label class="field-label">Medición</label><select class="input-control" onchange="tempTrActivities[${idx}].measureType=this.value; renderTrainingActivitiesBuilder();">${['Tiempo', 'Repeticiones', 'Peso'].map(m => `<option value="${m}" ${act.measureType === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div><div><label class="field-label">Valor (${escapeHtml(act.measureType)})</label><input type="text" class="input-control tabular" value="${escapeHtml(act.measureValue)}" placeholder="${placeholder}" oninput="tempTrActivities[${idx}].measureValue=this.value;" /></div></div><div class="act-video-url-row"><div><label class="field-label">Descripción / Indicaciones</label><input type="text" class="input-control" value="${escapeHtml(act.description || '')}" placeholder="Espacio, consignas tácticas o serie..." oninput="tempTrActivities[${idx}].description=this.value;" /></div><div><label class="field-label">Enlace de Video (1 por actividad, opcional)</label><input type="url" class="input-control" value="${escapeHtml(act.videoUrl || '')}" placeholder="https://youtu.be/... o enlace de video" oninput="tempTrActivities[${idx}].videoUrl=this.value;" /></div></div></div>`; }).join('');
}
function removeTrainingActivityRow(idx) { if (tempTrActivities.length <= 1) return; tempTrActivities.splice(idx, 1); renderTrainingActivitiesBuilder(); }
document.getElementById('btnAddTrainingActivity').addEventListener('click', () => { if (tempTrActivities.length >= 5) return showToast('Máximo 5 actividades por sesión'); tempTrActivities.push(createEmptyActivity()); renderTrainingActivitiesBuilder(); });
function getMondayIsoOf(iso) { const [y, m, d] = (iso || TODAY).split('-').map(Number), dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() - ((dt.getDay() + 6) % 7)); return toIsoDate(dt); }

function openTrainingSessionModal(scope = 'group', playerId = null, sessionId = null, defaultDate = TODAY) {
  if (!requireEditPermission()) return; trModalCtx = { scope, playerId, sessionId };
  let existing = null; if (sessionId) existing = scope === 'group' ? (appState.groupTrainings || []).find(s => s.id === sessionId) : (appState.squad.find(p => p.id === playerId)?.individualTrainings || []).find(s => s.id === sessionId);
  const p = playerId ? appState.squad.find(x => x.id === playerId) : null;
  document.getElementById('tsModalTitle').textContent = existing ? (scope === 'group' ? 'Editar Entrenamiento Grupal' : `Editar Sesión Individual — ${p ? p.name : ''}`) : (scope === 'group' ? 'Nuevo Entrenamiento Grupal (Equipo)' : `Nueva Sesión Individual — ${p ? p.name : ''}`);
  const badge = document.getElementById('trScopeBadge'); badge.textContent = scope === 'group' ? 'Equipo Completo' : (p ? `#${p.number} ${p.name}` : 'Individual'); badge.className = `match-type-badge ${scope === 'group' ? 'type-analyzed' : 'type-basic'}`;
  const dateVal = existing?.date || defaultDate || TODAY; document.getElementById('trDate').value = dateVal; document.getElementById('trTurn').value = existing?.turn || 'Mañana (09:30)'; document.getElementById('trLoad').value = existing?.load || 'Media'; document.getElementById('trTitle').value = existing?.title || ''; document.getElementById('trNotes').value = existing?.notes || '';
  const weekWrap = document.getElementById('trWeekStyleWrap'); weekWrap.style.display = scope === 'group' ? 'block' : 'none'; if (scope === 'group') document.getElementById('trWeekStyle').value = (appState.weekStyles || {})[getMondayIsoOf(dateVal)] || 'Equilibrado';
  const gradesWrap = document.getElementById('trGroupGradesWrap');
  const gradesList = document.getElementById('trGroupGradesList');
  if (gradesWrap && gradesList) {
    if (scope === 'group') {
      gradesWrap.style.display = 'block';
      gradesList.innerHTML = (appState.squad || []).map(pl => {
        const cur = existing ? getPlayerGroupGradeInSession(existing, pl.id) : null;
        return `<div class="train-grade-row">
          <div class="train-grade-player">
            <img class="player-mini-photo" src="${pl.photo}" alt="" style="width:28px; height:28px;" />
            <div style="min-width:0; font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><span class="player-cell-num">#${pl.number}</span>${escapeHtml(pl.name)}</div>
          </div>
          <input type="number" class="input-control train-grade-input tr-grp-grade-inp" data-pid="${pl.id}" min="0" max="7" step="0.1" placeholder="0–7" value="${cur !== null ? cur.toFixed(1) : ''}" />
        </div>`;
      }).join('') || `<div class="hint-text">Agrega jugadores en Plantilla para calificarlos.</div>`;
    } else {
      gradesWrap.style.display = 'none';
      gradesList.innerHTML = '';
    }
  }
  tempTrActivities = existing?.activities?.length ? JSON.parse(JSON.stringify(existing.activities)).slice(0, 5) : [createEmptyActivity()]; renderTrainingActivitiesBuilder(); openModal('trainingSessionModal');
}

document.getElementById('btnSaveTrainingSession').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const date = document.getElementById('trDate').value || TODAY, title = document.getElementById('trTitle').value.trim(); if (!title) return showToast('Ingresa un título para la sesión');
  const validActivities = tempTrActivities.filter(a => a.exercise.trim()).slice(0, 5); if (!validActivities.length) return showToast('Agrega al menos un ejercicio en las actividades');
  const newId = trModalCtx.sessionId || `${trModalCtx.scope === 'group' ? 'gt' : 'ind'}_${Date.now()}`;
  const sessionObj = { id: newId, date, turn: document.getElementById('trTurn').value, title, load: document.getElementById('trLoad').value, media: { type: 'none', url: '', label: '', fileName: '' }, activities: validActivities.map(a => ({ ...a, exercise: a.exercise.trim(), description: (a.description || '').trim(), measureValue: (a.measureValue || '').trim() || '-', videoUrl: sanitizeActivityVideoUrl(a.videoUrl || '') })), notes: document.getElementById('trNotes').value.trim() };

  if (trModalCtx.scope === 'group') {
    if (!appState.groupTrainings) appState.groupTrainings = []; if (!appState.weekStyles) appState.weekStyles = {}; appState.weekStyles[getMondayIsoOf(date)] = document.getElementById('trWeekStyle').value;
    const inlineGrades = {};
    document.querySelectorAll('#trGroupGradesList .tr-grp-grade-inp').forEach(inp => {
      const raw = inp.value.trim();
      if (raw === '') return;
      const n = Number(raw);
      if (Number.isFinite(n)) inlineGrades[String(inp.dataset.pid)] = Math.round(Math.max(0, Math.min(7, n)) * 10) / 10;
    });
    sessionObj.playerGrades = inlineGrades;
    const idx = appState.groupTrainings.findIndex(s => s.id === newId); if (idx !== -1) appState.groupTrainings[idx] = sessionObj; else appState.groupTrainings.unshift(sessionObj); selectedTrainingDate = date;
  } else {
    const p = appState.squad.find(x => x.id === trModalCtx.playerId); if (!p) return; if (!p.individualTrainings) p.individualTrainings = [];
    const idx = p.individualTrainings.findIndex(s => s.id === newId);
    if (idx !== -1) {
      sessionObj.completed = Boolean(p.individualTrainings[idx].completed);
      sessionObj.completedAt = p.individualTrainings[idx].completedAt || '';
      p.individualTrainings[idx] = sessionObj;
    } else {
      sessionObj.completed = false;
      sessionObj.completedAt = '';
      p.individualTrainings.unshift(sessionObj);
      p.history.unshift({ date, type: 'test', category: 'Entrenamiento Individual', summary: `${title} (${validActivities.length} act. • Carga ${sessionObj.load})`, note: sessionObj.notes });
    }
    selectedTrainingDate = date;
  }
  saveState(); closeModal('trainingSessionModal');
  if (document.getElementById('viewCalendario').classList.contains('active-flex')) renderCalendarioView();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  showToast('Sesión de entrenamiento guardada');
});

// ===== MÓDULO COMPETICIONES =====
let selectedCompId = appState.competitions[0]?.id || '__FRIENDLIES__', editingCompTeamsTemp = [], editingCompTeamsId = null, compMatchCtx = { compId: null, scheduledId: null };
function normCompName(str) { return String(str || '').trim().toLowerCase(); }
function refreshCompetitionPresets() {
  const compDl = document.getElementById('compPresets'); if (compDl) { const names = [...new Set([...(appState.competitions || []).map(c => c.name), 'Amistoso'])]; compDl.innerHTML = names.map(n => `<option value="${escapeHtml(n)}"></option>`).join(''); }
  const rivalDl = document.getElementById('rivalPresets'); if (rivalDl) { const rivals = new Set(); (appState.competitions || []).forEach(c => (c.teams || []).forEach(t => { if (normCompName(t.name) !== 'mi club fc') rivals.add(t.name); })); rivalDl.innerHTML = Array.from(rivals).map(r => `<option value="${escapeHtml(r)}"></option>`).join(''); }
}
function getCompetitionBadgeClass(type) { return type === 'Liga' ? 'fmt-Liga' : type === 'Copa' ? 'fmt-Copa' : type === 'Grupos + Copa' ? 'fmt-Grupos' : 'fmt-Amistoso'; }
function getTeamGroupLabel(comp, teamName) { const found = (comp.teams || []).find(t => normCompName(t.name) === normCompName(teamName)); return found?.group ? `Grupo ${found.group}` : 'Grupo A'; }
function getCompetitionCompletedMatches(comp) {
  const cname = normCompName(comp.name);
  const fromPlayed = (appState.playedMatches || []).filter(pm => normCompName(pm.competition) === cname).map(pm => { const isAway = pm.venue === 'Visita'; return { id: pm.id, date: pm.date, round: comp.type === 'Copa' ? 'Eliminatoria' : comp.type === 'Grupos + Copa' ? getTeamGroupLabel(comp, 'Mi Club FC') : 'Partido Jugado', homeTeam: isAway ? pm.rival : 'Mi Club FC', awayTeam: isAway ? 'Mi Club FC' : pm.rival, homeGoals: isAway ? Number(pm.goalsAgainst) || 0 : Number(pm.goalsFor) || 0, awayGoals: isAway ? Number(pm.goalsFor) || 0 : Number(pm.goalsAgainst) || 0, source: 'played', analysisType: pm.analysisType || (pm.videoAnalysis ? 'analyzed' : 'basic'), notes: pm.notes || '' }; });
  return [...fromPlayed, ...(comp.matches || []).map(m => ({ ...m, homeGoals: Number(m.homeGoals) || 0, awayGoals: Number(m.awayGoals) || 0, source: 'manual' }))].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}
function computeCompetitionStandings(comp, groupLetter = null) {
  const tableMap = new Map(), ensureTeam = (name, grp = 'A', isOurs = false) => { const key = normCompName(name); if (!key) return null; if (!tableMap.has(key)) tableMap.set(key, { name, group: grp, isOurs: isOurs || key === 'mi club fc', pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, dif: 0, pts: 0 }); return tableMap.get(key); };
  (comp.teams || []).forEach(t => { if (!groupLetter || (t.group || 'A') === groupLetter) ensureTeam(t.name, t.group || 'A', Boolean(t.isOurs)); });
  getCompetitionCompletedMatches(comp).forEach(m => {
    const roundLow = normCompName(m.round), isKnockout = ['octavos', 'cuartos', 'semifinal', 'final', 'eliminatoria'].some(k => roundLow.includes(k)); if (comp.type === 'Grupos + Copa' && isKnockout) return;
    if (groupLetter) { const targetGrp = `grupo ${groupLetter.toLowerCase()}`, homeObj = (comp.teams || []).find(t => normCompName(t.name) === normCompName(m.homeTeam)), awayObj = (comp.teams || []).find(t => normCompName(t.name) === normCompName(m.awayTeam)), sameGrp = (homeObj?.group || 'A') === groupLetter && (awayObj?.group || 'A') === groupLetter; if (roundLow.startsWith('grupo ') && roundLow !== targetGrp) return; if (!roundLow.startsWith('grupo ') && !sameGrp) return; }
    const h = ensureTeam(m.homeTeam, groupLetter || 'A'), a = ensureTeam(m.awayTeam, groupLetter || 'A'); if (!h || !a) return;
    h.pj++; a.pj++; h.gf += m.homeGoals; h.gc += m.awayGoals; a.gf += m.awayGoals; a.gc += m.homeGoals; h.dif = h.gf - h.gc; a.dif = a.gf - a.gc;
    if (m.homeGoals > m.awayGoals) { h.g++; h.pts += 3; a.p++; } else if (m.homeGoals < m.awayGoals) { a.g++; a.pts += 3; h.p++; } else { h.e++; a.e++; h.pts += 1; a.pts += 1; }
  });
  return Array.from(tableMap.values()).sort((x, y) => (y.pts - x.pts) || (y.dif - x.dif) || (y.gf - x.gf) || x.name.localeCompare(y.name));
}
function renderStandingsTableHtml(rows) { return `<table class="squad-table table-compact"><thead><tr><th style="width:36px;">#</th><th>Equipo</th><th>PJ</th><th>G</th><th>E</th><th>P</th><th>GF</th><th>GC</th><th>DIF</th><th>PTS</th></tr></thead><tbody>${rows.map((r, idx) => `<tr class="${r.isOurs ? 'standings-row-ours' : ''}"><td class="tabular ${idx < 2 ? 'standings-rank-top' : ''}">${idx + 1}</td><td class="${r.isOurs ? 'text-navy' : 'text-strong'}">${escapeHtml(r.name)}</td><td class="tabular">${r.pj}</td><td class="tabular text-success">${r.g}</td><td class="tabular">${r.e}</td><td class="tabular text-danger">${r.p}</td><td class="tabular">${r.gf}</td><td class="tabular">${r.gc}</td><td class="tabular">${r.dif > 0 ? '+' + r.dif : r.dif}</td><td class="tabular text-navy"><strong>${r.pts}</strong></td></tr>`).join('') || `<tr><td colspan="10" class="empty-state">Sin equipos asignados.</td></tr>`}</tbody></table>`; }
function deleteCompManualMatch(compId, matchId) { if (!requireEditPermission()) return; const comp = (appState.competitions || []).find(c => c.id === compId); if (!comp) return; comp.matches = (comp.matches || []).filter(m => m.id !== matchId); saveState(); renderCompeticionesView(); showToast('Resultado eliminado'); }
function deleteCompetition(compId) { if (!requireEditPermission()) return; const comp = (appState.competitions || []).find(c => c.id === compId); if (!comp) return; if (!confirm(`¿Eliminar la competición "${comp.name}"? (Tus partidos del historial no se borrarán)`)) return; appState.competitions = (appState.competitions || []).filter(c => c.id !== compId); selectedCompId = appState.competitions[0]?.id || '__FRIENDLIES__'; saveState(); refreshCompetitionPresets(); renderCompeticionesView(); showToast('Competición eliminada'); }

function renderCompeticionesView() {
  refreshCompetitionPresets();
  const body = document.getElementById('compBody'), comps = appState.competitions || [], selComp = selectedCompId === '__FRIENDLIES__' ? null : (comps.find(c => c.id === selectedCompId) || comps[0] || null);
  if (selectedCompId !== '__FRIENDLIES__' && selComp) selectedCompId = selComp.id;
  const sidebarHtml = `<div class="comp-sidebar-card"><div class="match-list-head">Tus Competiciones (${comps.length})</div>${comps.map(c => `<div class="comp-item ${selComp && selComp.id === c.id ? 'selected' : ''}" onclick="selectedCompId='${c.id}'; renderCompeticionesView();"><div class="flex-between"><span class="text-strong">${escapeHtml(c.name)}</span><span class="comp-format-badge ${getCompetitionBadgeClass(c.type)}">${escapeHtml(c.type)}</span></div><span class="hint-text tabular">${(c.teams || []).length} equipos • ${getCompetitionCompletedMatches(c).length} resultados</span></div>`).join('') || `<div class="empty-state">Sin competiciones creadas.</div>`}<div class="comp-item ${selectedCompId === '__FRIENDLIES__' ? 'selected' : ''}" onclick="selectedCompId='__FRIENDLIES__'; renderCompeticionesView();"><div class="flex-between"><span class="text-strong">Amistosos</span><span class="comp-format-badge fmt-Amistoso">Amistoso</span></div><span class="hint-text">Partidos de preparación (sin puntos)</span></div></div>`;
  let mainHtml = '';
  if (selectedCompId === '__FRIENDLIES__' || !selComp) {
    const compNamesSet = new Set(comps.map(c => normCompName(c.name))), friendlyPlayed = (appState.playedMatches || []).filter(pm => normCompName(pm.competition).includes('amistoso') || !compNamesSet.has(normCompName(pm.competition))), friendlySched = (appState.scheduledMatches || []).filter(sm => normCompName(sm.competition).includes('amistoso') || !compNamesSet.has(normCompName(sm.competition)));
    mainHtml = `<div class="stack-md"><div class="comp-hero-card"><div><span class="comp-format-badge fmt-Amistoso">Preparación</span><div class="comp-hero-title">Partidos Amistosos</div><div class="comp-hero-sub">Conteo de goles y rendimiento sin sumar puntos a ligas o copas.</div></div><button class="btn btn-gold btn-sm edit-only" onclick="openScheduleMatchModal(); document.getElementById('smComp').value='Amistoso';">+ Agendar Amistoso</button></div><div class="panel-box"><div class="fm-section-title">Amistosos Jugados (${friendlyPlayed.length})</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Competición</th><th>Rival</th><th>Sede</th><th>Marcador</th><th></th></tr></thead><tbody>${friendlyPlayed.map(m => { const cls = m.goalsFor > m.goalsAgainst ? 'res-W' : m.goalsFor === m.goalsAgainst ? 'res-D' : 'res-L'; return `<tr><td class="tabular">${escapeHtml(m.date)}</td><td>${escapeHtml(m.competition)}</td><td class="text-strong">${escapeHtml(m.rival)}</td><td>${escapeHtml(m.venue)}</td><td><span class="score-badge ${cls}">${m.goalsFor} - ${m.goalsAgainst}</span></td><td><button class="btn btn-xs" onclick="selectedPlayedMatchId='${m.id}'; navigateTo('Partido'); switchPartidoTab('history');">Ver Informe</button></td></tr>`; }).join('') || `<tr><td colspan="6" class="empty-state">No hay amistosos jugados aún.</td></tr>`}</tbody></table></div><div class="panel-box"><div class="fm-section-title">Amistosos Agendados (${friendlySched.length})</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Hora</th><th>Rival</th><th>Sede</th><th></th></tr></thead><tbody>${friendlySched.map(s => `<tr><td class="tabular">${escapeHtml(s.date)}</td><td class="tabular">${escapeHtml(s.time)}</td><td class="text-strong">${escapeHtml(s.rival)}</td><td>${escapeHtml(s.venue)}</td><td><button class="btn btn-xs btn-primary edit-only" onclick="loadMatchIntoLiveAnalysis('${s.id}'); navigateTo('Partido'); switchPartidoTab('analysis');">Analizar</button></td></tr>`).join('') || `<tr><td colspan="5" class="empty-state">Sin amistosos pendientes.</td></tr>`}</tbody></table></div></div>`;
  } else {
    const allMatches = getCompetitionCompletedMatches(selComp), pendingSched = (appState.scheduledMatches || []).filter(sm => normCompName(sm.competition) === normCompName(selComp.name)).sort((a, b) => a.date.localeCompare(b.date)), ourMatches = allMatches.filter(m => normCompName(m.homeTeam) === 'mi club fc' || normCompName(m.awayTeam) === 'mi club fc');
    let ourPts = 0, ourGF = 0, ourGC = 0, ourW = 0, ourD = 0, ourL = 0; ourMatches.forEach(m => { const weHome = normCompName(m.homeTeam) === 'mi club fc', gf = weHome ? m.homeGoals : m.awayGoals, gc = weHome ? m.awayGoals : m.homeGoals; ourGF += gf; ourGC += gc; if (gf > gc) { ourW++; ourPts += 3; } else if (gf === gc) { ourD++; ourPts += 1; } else { ourL++; } });
    let formatBodyHtml = '';
    if (selComp.type === 'Liga') formatBodyHtml = `<div class="panel-box"><div class="fm-section-title">Tabla de Posiciones — ${escapeHtml(selComp.name)}</div><div class="session-table-wrap">${renderStandingsTableHtml(computeCompetitionStandings(selComp))}</div></div>`;
    else if (selComp.type === 'Grupos + Copa') { const letters = ['A', 'B', 'C', 'D'].slice(0, Number(selComp.groupsCount) || 2), koMatches = allMatches.filter(m => ['octavos', 'cuartos', 'semifinal', 'final', 'eliminatoria'].some(k => normCompName(m.round).includes(k))); formatBodyHtml = `<div class="comp-groups-grid">${letters.map(ltr => `<div class="panel-box"><div class="fm-section-title">Grupo ${ltr}</div><div class="session-table-wrap">${renderStandingsTableHtml(computeCompetitionStandings(selComp, ltr))}</div></div>`).join('')}</div><div class="panel-box"><div class="fm-section-title"><span>Fase Eliminatoria / Playoffs</span><button class="btn btn-xs btn-primary edit-only" onclick="openCompMatchModal('${selComp.id}', null, 'Semifinal')">+ Cruce Eliminatorio</button></div>${koMatches.length ? `<div class="comp-rounds-grid">${koMatches.map(m => { const isOurs = normCompName(m.homeTeam) === 'mi club fc' || normCompName(m.awayTeam) === 'mi club fc'; return `<div class="comp-bracket-match ${isOurs ? 'is-ours' : ''}"><div class="flex-between"><span class="comp-pill">${escapeHtml(m.round)}</span><span class="hint-text tabular">${escapeHtml(m.date)}</span></div><div class="flex-between" style="margin-top:4px;"><span class="${normCompName(m.homeTeam) === 'mi club fc' ? 'text-royal' : 'text-strong'}">${escapeHtml(m.homeTeam)}</span><strong class="mono text-navy">${m.homeGoals} - ${m.awayGoals}</strong><span class="${normCompName(m.awayTeam) === 'mi club fc' ? 'text-royal' : 'text-strong'}">${escapeHtml(m.awayTeam)}</span></div></div>`; }).join('')}</div>` : `<div class="empty-state" style="padding:12px;">Sin cruces de fase final registrados.</div>`}</div>`; }
    else { const roundMap = new Map(); allMatches.forEach(m => { const rName = m.round || 'Eliminatoria'; if (!roundMap.has(rName)) roundMap.set(rName, []); roundMap.get(rName).push(m); }); formatBodyHtml = `<div class="panel-box"><div class="fm-section-title"><span>Cuadro y Rondas de Copa</span><button class="btn btn-xs btn-primary edit-only" onclick="openCompMatchModal('${selComp.id}')">+ Enfrentar Equipos</button></div>${roundMap.size ? `<div class="comp-rounds-grid">${Array.from(roundMap.entries()).map(([rName, rMatches]) => `<div class="comp-round-card"><div class="text-navy" style="font-size:12.5px;">${escapeHtml(rName)}</div>${rMatches.map(m => { const isOurs = normCompName(m.homeTeam) === 'mi club fc' || normCompName(m.awayTeam) === 'mi club fc'; return `<div class="comp-bracket-match ${isOurs ? 'is-ours' : ''}"><div class="flex-between"><span class="${m.homeGoals > m.awayGoals ? 'text-navy' : ''}">${escapeHtml(m.homeTeam)}</span><strong class="mono">${m.homeGoals} - ${m.awayGoals}</strong><span class="${m.awayGoals > m.homeGoals ? 'text-navy' : ''}">${escapeHtml(m.awayTeam)}</span></div><div class="hint-text tabular" style="font-size:10.5px;">${escapeHtml(m.date)}${m.notes ? ' • ' + escapeHtml(m.notes) : ''}</div></div>`; }).join('')}</div>`).join('')}</div>` : `<div class="empty-state" style="padding:14px;">Sin cruces de copa registrados aún.</div>`}</div>`; }
    mainHtml = `<div class="stack-md"><div class="comp-hero-card"><div><span class="comp-format-badge ${getCompetitionBadgeClass(selComp.type)}">${escapeHtml(selComp.type)}</span><div class="comp-hero-title">${escapeHtml(selComp.name)}</div><div class="comp-hero-sub tabular">${(selComp.teams || []).length} equipos • Mi Club FC: ${ourW}G-${ourD}E-${ourL}P (${ourGF}:${ourGC} goles • ${ourPts} pts)</div></div><div style="display:flex; gap:7px; flex-wrap:wrap;"><button class="btn btn-sm btn-gold edit-only" onclick="openEditCompTeamsModal('${selComp.id}')">Personalizar Equipos</button><button class="btn btn-sm btn-primary edit-only" onclick="openCompMatchModal('${selComp.id}')">+ Registrar Resultado</button><button class="btn btn-sm btn-danger edit-only" onclick="deleteCompetition('${selComp.id}')">Eliminar</button></div></div>
      <div class="kpi-strip"><div class="kpi-box"><div class="kpi-lbl">Puntos Mi Club</div><div class="kpi-val tabular text-royal">${selComp.type === 'Copa' ? 'Eliminatoria' : ourPts + ' pts'}</div></div><div class="kpi-box"><div class="kpi-lbl">Partidos Jugados</div><div class="kpi-val tabular">${ourMatches.length}</div></div><div class="kpi-box"><div class="kpi-lbl">G / E / P</div><div class="kpi-val tabular"><span class="text-success">${ourW}</span> / ${ourD} / <span class="text-danger">${ourL}</span></div></div><div class="kpi-box"><div class="kpi-lbl">Goles (GF / GC)</div><div class="kpi-val tabular">${ourGF} / ${ourGC}</div></div></div>
      ${formatBodyHtml}
      ${pendingSched.length ? `<div class="panel-box"><div class="fm-section-title"><span>Próximos Partidos Agendados (${pendingSched.length})</span><button class="btn btn-xs edit-only" onclick="openScheduleMatchModal(); document.getElementById('smComp').value='${escapeHtml(selComp.name)}';">+ Agendar</button></div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Hora</th><th>Rival</th><th>Sede</th><th class="edit-only">Acciones</th></tr></thead><tbody>${pendingSched.map(s => `<tr><td class="tabular">${escapeHtml(s.date)}</td><td class="tabular">${escapeHtml(s.time)}</td><td class="text-strong">${escapeHtml(s.rival)}</td><td><span class="venue-badge">${escapeHtml(s.venue)}</span></td><td class="edit-only" style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-xs btn-primary" onclick="loadMatchIntoLiveAnalysis('${s.id}'); navigateTo('Partido'); switchPartidoTab('analysis');">Analizar en Vivo</button><button class="btn btn-xs btn-gold" onclick="openCompMatchModal('${selComp.id}', '${s.id}')">Resultado Rápido</button></td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="panel-box"><div class="fm-section-title"><span>Resultados de la Competición (${allMatches.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openCompMatchModal('${selComp.id}')">+ Enfrentar Equipos</button></div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Fase / Jornada</th><th>Local</th><th>Marcador</th><th>Visitante</th><th>Origen</th><th></th></tr></thead><tbody>${allMatches.map(m => { const homeOurs = normCompName(m.homeTeam) === 'mi club fc', awayOurs = normCompName(m.awayTeam) === 'mi club fc', originBadge = m.source === 'played' ? `<span class="match-type-badge ${m.analysisType === 'analyzed' ? 'type-analyzed' : 'type-basic'}">${m.analysisType === 'analyzed' ? 'Analizado' : 'Básico'}</span>` : `<span class="comp-pill">Manual</span>`, actBtn = m.source === 'played' ? `<button class="btn btn-xs" onclick="selectedPlayedMatchId='${m.id}'; navigateTo('Partido'); switchPartidoTab('history');">Informe</button>` : `<button class="btn btn-icon-del" onclick="deleteCompManualMatch('${selComp.id}', '${m.id}')">&times;</button>`; return `<tr><td class="tabular">${escapeHtml(m.date)}</td><td><span class="comp-pill">${escapeHtml(m.round || '-')}</span></td><td class="${homeOurs ? 'text-royal' : 'text-strong'}">${escapeHtml(m.homeTeam)}</td><td><span class="score-badge res-pending">${m.homeGoals} - ${m.awayGoals}</span></td><td class="${awayOurs ? 'text-royal' : 'text-strong'}">${escapeHtml(m.awayTeam)}</td><td>${originBadge}</td><td>${actBtn}</td></tr>`; }).join('') || `<tr><td colspan="7" class="empty-state">Sin resultados registrados.</td></tr>`}</tbody></table></div></div>`;
  }
  body.innerHTML = `<div class="comp-layout">${sidebarHtml}<div>${mainHtml}</div></div>`;
  applyReadOnlyUiState();
}

const DEFAULT_RIVAL_NAMES = ['Real Sporting', 'Deportivo Norte', 'Unión Metropolitano', 'Atlético del Sur', 'Club Atlético Norte', 'Racing del Valle', 'Estrella Roja', 'Central del Sur', 'Sporting Capital', 'Atlético Bahía', 'Club Pacífico', 'Deportivo Cordillera'];
let tempCreateTeams = [];
function renderCreateCompTeamsInputs() {
  const count = Math.min(24, Math.max(2, parseInt(document.getElementById('ccTeamCount').value, 10) || 8)), type = document.getElementById('ccType').value, grpCount = parseInt(document.getElementById('ccGroupsCount').value, 10) || 2, grpLetters = ['A', 'B', 'C', 'D'].slice(0, grpCount);
  document.getElementById('ccGroupsWrap').style.display = type === 'Grupos + Copa' ? 'block' : 'none'; const newArr = [];
  for (let i = 0; i < count; i++) { const prev = tempCreateTeams[i], defName = i === 0 ? 'Mi Club FC' : (DEFAULT_RIVAL_NAMES[i - 1] || `Equipo ${i + 1}`); newArr.push({ name: prev ? prev.name : defName, group: prev ? prev.group : grpLetters[i % grpCount], isOurs: i === 0 }); }
  tempCreateTeams = newArr;
  document.getElementById('ccTeamsList').innerHTML = tempCreateTeams.map((t, i) => `<div class="comp-team-edit-row"><span class="mono hint-text">${i + 1}.</span><input type="text" class="input-control" value="${escapeHtml(t.name)}" oninput="tempCreateTeams[${i}].name=this.value;" />${type === 'Grupos + Copa' ? `<select class="input-control select-auto" onchange="tempCreateTeams[${i}].group=this.value;">${grpLetters.map(g => `<option value="${g}" ${t.group === g ? 'selected' : ''}>Grp ${g}</option>`).join('')}</select>` : `<span class="hint-text">${t.isOurs ? 'Propio' : ''}</span>`}</div>`).join('');
}
document.getElementById('btnOpenNewComp').addEventListener('click', () => { if (!requireEditPermission()) return; document.getElementById('ccName').value = ''; document.getElementById('ccType').value = 'Liga'; document.getElementById('ccTeamCount').value = 8; document.getElementById('ccGroupsCount').value = '2'; tempCreateTeams = []; renderCreateCompTeamsInputs(); openModal('createCompetitionModal'); });
document.getElementById('ccType').addEventListener('change', renderCreateCompTeamsInputs); document.getElementById('ccTeamCount').addEventListener('input', renderCreateCompTeamsInputs); document.getElementById('ccGroupsCount').addEventListener('change', renderCreateCompTeamsInputs);
document.getElementById('btnSaveNewComp').addEventListener('click', () => {
  if (!requireEditPermission()) return; const name = document.getElementById('ccName').value.trim(); if (!name) return showToast('Ingresa el nombre de la competición');
  const type = document.getElementById('ccType').value, groupsCount = type === 'Grupos + Copa' ? (parseInt(document.getElementById('ccGroupsCount').value, 10) || 2) : 1, teams = tempCreateTeams.map((t, idx) => ({ name: t.name.trim() || `Equipo ${idx + 1}`, group: t.group || 'A', isOurs: idx === 0 || normCompName(t.name) === 'mi club fc' })), newComp = { id: 'comp_' + Date.now(), name, type, groupsCount, teams, matches: [] };
  if (!appState.competitions) appState.competitions = []; appState.competitions.push(newComp); selectedCompId = newComp.id; saveState(); refreshCompetitionPresets(); closeModal('createCompetitionModal'); renderCompeticionesView(); showToast(`Competición "${name}" creada`);
});
function openEditCompTeamsModal(compId) { if (!requireEditPermission()) return; const comp = (appState.competitions || []).find(c => c.id === compId); if (!comp) return; editingCompTeamsId = compId; editingCompTeamsTemp = JSON.parse(JSON.stringify(comp.teams || [])); document.getElementById('ecCompTitle').textContent = `Personalizar Equipos — ${comp.name}`; document.getElementById('ecTeamCount').value = editingCompTeamsTemp.length || 8; renderEditCompTeamsGrid(comp); openModal('editCompTeamsModal'); }
function renderEditCompTeamsGrid(comp) { const grpLetters = ['A', 'B', 'C', 'D'].slice(0, Number(comp.groupsCount) || 2); document.getElementById('ecTeamsList').innerHTML = editingCompTeamsTemp.map((t, i) => `<div class="comp-team-edit-row"><span class="mono hint-text">${i + 1}.</span><input type="text" class="input-control" value="${escapeHtml(t.name)}" oninput="editingCompTeamsTemp[${i}].name=this.value;" />${comp.type === 'Grupos + Copa' ? `<select class="input-control select-auto" onchange="editingCompTeamsTemp[${i}].group=this.value;">${grpLetters.map(g => `<option value="${g}" ${t.group === g ? 'selected' : ''}>Grp ${g}</option>`).join('')}</select>` : `<span class="hint-text">${t.isOurs ? 'Propio' : ''}</span>`}</div>`).join(''); }
document.getElementById('btnApplyEcCount').addEventListener('click', () => { const comp = (appState.competitions || []).find(c => c.id === editingCompTeamsId); if (!comp) return; const cnt = Math.min(24, Math.max(2, parseInt(document.getElementById('ecTeamCount').value, 10) || 8)), grpLetters = ['A', 'B', 'C', 'D'].slice(0, Number(comp.groupsCount) || 2); while (editingCompTeamsTemp.length < cnt) { const idx = editingCompTeamsTemp.length; editingCompTeamsTemp.push({ name: DEFAULT_RIVAL_NAMES[idx] || `Equipo ${idx + 1}`, group: grpLetters[idx % grpLetters.length], isOurs: false }); } if (editingCompTeamsTemp.length > cnt) editingCompTeamsTemp = editingCompTeamsTemp.slice(0, cnt); renderEditCompTeamsGrid(comp); });
document.getElementById('btnSaveCompTeams').addEventListener('click', () => { if (!requireEditPermission()) return; const comp = (appState.competitions || []).find(c => c.id === editingCompTeamsId); if (!comp) return; comp.teams = editingCompTeamsTemp.map((t, idx) => ({ name: t.name.trim() || `Equipo ${idx + 1}`, group: t.group || 'A', isOurs: Boolean(t.isOurs) || normCompName(t.name) === 'mi club fc' })); saveState(); refreshCompetitionPresets(); closeModal('editCompTeamsModal'); renderCompeticionesView(); showToast('Equipos actualizados'); });
function openCompMatchModal(compId, scheduledId = null, defaultRound = '') {
  if (!requireEditPermission()) return; const comp = (appState.competitions || []).find(c => c.id === compId); if (!comp) return; compMatchCtx = { compId, scheduledId }; const sched = scheduledId ? (appState.scheduledMatches || []).find(m => m.id === scheduledId) : null;
  document.getElementById('cmModalTitle').textContent = `${comp.name} — Registrar Resultado`; document.getElementById('cmDate').value = sched ? sched.date : TODAY; document.getElementById('cmRound').value = defaultRound || (comp.type === 'Copa' ? 'Cuartos de Final' : comp.type === 'Grupos + Copa' ? 'Grupo A' : 'Jornada 1'); document.getElementById('cmHomeGoals').value = 1; document.getElementById('cmAwayGoals').value = 0; document.getElementById('cmNotes').value = '';
  const teamNames = [...new Set([...(comp.teams || []).map(t => t.name), ...(sched ? [sched.rival] : [])])], optsHtml = teamNames.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join(''), homeSel = document.getElementById('cmHomeTeam'), awaySel = document.getElementById('cmAwayTeam'); homeSel.innerHTML = optsHtml; awaySel.innerHTML = optsHtml;
  if (sched) { homeSel.value = sched.venue === 'Visita' ? sched.rival : 'Mi Club FC'; awaySel.value = sched.venue === 'Visita' ? 'Mi Club FC' : sched.rival; } else { homeSel.value = teamNames[0] || ''; awaySel.value = teamNames[1] || teamNames[0] || ''; }
  openModal('compMatchModal');
}
document.getElementById('btnSaveCompMatch').addEventListener('click', () => {
  if (!requireEditPermission()) return; const comp = (appState.competitions || []).find(c => c.id === compMatchCtx.compId); if (!comp) return;
  const homeTeam = document.getElementById('cmHomeTeam').value, awayTeam = document.getElementById('cmAwayTeam').value; if (!homeTeam || !awayTeam || normCompName(homeTeam) === normCompName(awayTeam)) return showToast('Selecciona dos equipos distintos');
  const homeGoals = Math.max(0, parseInt(document.getElementById('cmHomeGoals').value, 10) || 0), awayGoals = Math.max(0, parseInt(document.getElementById('cmAwayGoals').value, 10) || 0), date = document.getElementById('cmDate').value || TODAY, round = document.getElementById('cmRound').value.trim() || 'Jornada', notes = document.getElementById('cmNotes').value.trim();
  if (!comp.matches) comp.matches = []; comp.matches.unshift({ id: 'cm_' + Date.now(), date, round, homeTeam, awayTeam, homeGoals, awayGoals, notes });
  if (compMatchCtx.scheduledId) appState.scheduledMatches = (appState.scheduledMatches || []).filter(m => m.id !== compMatchCtx.scheduledId);
  saveState(); updateOpponentBanner(); closeModal('compMatchModal'); renderCompeticionesView(); showToast(`Resultado guardado: ${homeTeam} ${homeGoals}-${awayGoals} ${awayTeam}`);
});
// ===== MÓDULO ÁREA MÉDICA: KINESIOLOGÍA · NUTRICIÓN DEPORTIVA · PSICOLOGÍA DEPORTIVA =====
let activeMedTab = 'kinesio', activeKinesioSubTab = 'clinical', activeNutriSubTab = 'periodization', activePsySubTab = 'tests';
let medCatalogScope = 'player', medStatusFilter = 'ALL', selectedMedPlayerId = appState.squad[0]?.id || null, medPlayerQuery = '';
let medCalViewYear = 2026, medCalViewMonth = 11, selectedMedDate = TODAY, medCalPlayerFilter = 'ALL';
let activeMedTestCtx = { instrument: 'hooper' }, ksModalCtx = { scope: 'individual', playerId: null, sessionId: null };
let tempKsActivities = [];
function switchKinesioSubTab(tab) { activeKinesioSubTab = tab; renderAreaMedicaView(); }
function switchNutriSubTab(tab) { activeNutriSubTab = tab; renderAreaMedicaView(); }
function switchPsySubTab(tab) { activePsySubTab = tab; renderAreaMedicaView(); }
function setMedCatalogScope(scope) { medCatalogScope = scope; renderAreaMedicaView(); }

function updateMedBadge() {
  const count = appState.squad.filter(p => (p.clinicalStatus || 'Óptimo') !== 'Óptimo').length, badge = document.getElementById('sidebarMedBadge');
  if (!badge) return; badge.textContent = count; badge.classList.toggle('hidden', count === 0);
}
function addDaysToIso(isoDate, days) { const [y, m, d] = (isoDate || TODAY).split('-').map(Number), dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() + (parseInt(days, 10) || 0)); return toIsoDate(dt); }
function calcDaysBetweenIso(fromIso, toIso) { if (!fromIso || !toIso) return null; const [y1, m1, d1] = fromIso.split('-').map(Number), [y2, m2, d2] = toIso.split('-').map(Number); return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000); }
function getReturnCountdownLabel(returnDate) { if (!returnDate) return 'Sin fecha'; const diff = calcDaysBetweenIso(TODAY, returnDate); if (diff === null) return '-'; if (diff > 1) return `Faltan ${diff} días`; if (diff === 1) return 'Falta 1 día'; if (diff === 0) return 'Regresa hoy'; return 'Plazo cumplido'; }

const PLAYER_FRIENDLY_SURVEY_NAMES = {
  hooper: '¿Cómo llegas hoy? (Hooper)',
  tqr: 'Tu batería hoy (TQR)',
  srpe: '¿Qué tan duro estuvo? (s-RPE)',
  restq36: 'Balance semanal (RESTQ-36)'
};

function getPlayerSurveyStatus(p, dateIso = TODAY) {
  if (!p) return { total: 0, answered: 0, pending: [], completed: [], items: [], isUpToDate: true, state: 'complete', pct: 100 };
  ensurePlayerMedicalData(p);
  const scheduled = getScheduledTestsForDate(dateIso, p.id);
  const items = scheduled.map(t => {
    const inst = MEDICAL_INSTRUMENTS.find(i => i.key === t.instrument);
    const done = hasPlayerAnsweredTestOnDate(p, t.instrument, dateIso);
    return {
      instrument: t.instrument,
      name: inst ? inst.name : t.instrument,
      shortName: t.instrument === 'hooper' ? 'Hooper' : t.instrument === 'tqr' ? 'TQR' : t.instrument === 'srpe' ? 's-RPE' : 'RESTQ-36',
      friendlyName: PLAYER_FRIENDLY_SURVEY_NAMES[t.instrument] || (inst ? inst.name : t.instrument),
      done
    };
  });
  const pending = items.filter(i => !i.done);
  const completed = items.filter(i => i.done);
  const total = items.length;
  const answered = completed.length;
  const isUpToDate = pending.length === 0;
  const state = isUpToDate ? 'complete' : (answered === 0 ? 'none' : 'partial');
  const pct = total === 0 ? 100 : Math.round((answered / total) * 100);
  return { total, answered, pending, completed, items, isUpToDate, state, pct };
}

function renderSurveyStatusPillHtml(p, dateIso = TODAY, compact = false) {
  const st = getPlayerSurveyStatus(p, dateIso);
  if (st.state === 'complete') {
    const lbl = st.total === 0 ? 'Al día' : (compact ? `Completo (${st.answered}/${st.total})` : `Tests: Completo (${st.answered}/${st.total})`);
    return `<span class="avail-pill avail-ok" title="Todos los tests respondidos">${lbl}</span>`;
  }
  const missingNames = st.pending.map(x => x.shortName).join(', ');
  if (st.state === 'none') {
    const lbl = compact ? `Sin responder (0/${st.total})` : `Alerta: Sin responder (0/${st.total})`;
    return `<span class="avail-pill avail-no" title="Falta responder todos: ${escapeHtml(missingNames)}">${lbl}</span>`;
  }
  const lbl = compact ? `En progreso (${st.answered}/${st.total})` : `En progreso (${st.answered}/${st.total})`;
  return `<span class="avail-pill avail-warn" title="Falta responder: ${escapeHtml(missingNames)}">${lbl}</span>`;
}

function renderPlayerSurveyAlertBannerHtml(p, isPl, dateIso = TODAY, options = {}) {
  const st = getPlayerSurveyStatus(p, dateIso);
  const alwaysShow = Boolean(options && options.alwaysShow);
  if (st.state === 'complete' && !alwaysShow) return '';
  const isToday = dateIso === TODAY;
  const dateTxt = isToday ? 'hoy' : `el ${formatShortDateEs(dateIso)}`;
  const trSt = getPlayerTrainingStatusForDate(p, dateIso);
  const blockedPending = st.pending.filter(item => item.instrument === 'srpe' && !trSt.canAnswerPostTraining);
  const availablePending = st.pending.filter(item => !(item.instrument === 'srpe' && !trSt.canAnswerPostTraining));
  const missingAvailableSummary = availablePending.map(x => isPl ? x.friendlyName : x.shortName).join(' • ');
  const blockedReasonText = trSt.hasSessions
    ? `falta completar ${trSt.missingReasons.join(' + ')}`
    : 'sin entrenamiento ni sesión de kinesiología hoy';
  const blockedSummary = blockedPending.map(x => `${isPl ? x.friendlyName : x.shortName} (${blockedReasonText})`).join(' • ');
  const doneSummary = st.completed.map(x => isPl ? x.friendlyName : x.shortName).join(' • ');

  const bannerCls = st.state === 'complete' ? 'is-ok' : st.state === 'none' ? 'is-none' : 'is-partial';
  const fillCls = st.state === 'complete' ? 'is-ok' : st.state === 'none' ? 'is-none' : 'is-partial';
  const pillCls = st.state === 'complete' ? 'avail-ok' : st.state === 'none' ? 'avail-no' : 'avail-warn';
  const iconGlyph = st.state === 'complete' ? '✓' : st.state === 'none' ? '!' : '◐';

  const pillLabel = st.state === 'complete'
    ? (st.total === 0 ? 'Sin pendientes' : `Completo (${st.answered}/${st.total})`)
    : `${st.answered} listos · ${availablePending.length} faltan${blockedPending.length ? ` · ${blockedPending.length} bloqueado` : ''}`;

  let titleTxt = '';
  let subParts = [];
  if (st.state === 'complete') {
    titleTxt = st.total === 0
      ? (isPl ? `Sin tests pendientes (${dateTxt})` : `Sin tests programados (${dateTxt})`)
      : (isPl ? `¡Tests completos (${dateTxt})!` : `Tests completos (${dateTxt})`);
    subParts.push(st.total === 0
      ? (isPl ? 'No tienes cuestionarios programados para esta fecha.' : 'No hay cuestionarios programados para esta fecha.')
      : `Completados: <strong>${escapeHtml(doneSummary)}</strong>.`);
  } else {
    titleTxt = st.state === 'none'
      ? (isPl ? `Tests del día (${dateTxt}): 0 de ${st.total} completados` : `Tests pendientes (${dateTxt}): 0/${st.total}`)
      : (isPl ? `Tests del día (${dateTxt}): ${st.answered} de ${st.total} completados` : `Tests en progreso (${dateTxt}): ${st.answered}/${st.total}`);
    subParts.push(`Completados: <strong>${doneSummary ? escapeHtml(doneSummary) : 'Ninguno'}</strong>`);
    if (missingAvailableSummary) subParts.push(`Faltan hoy: <strong>${escapeHtml(missingAvailableSummary)}</strong>`);
    if (blockedSummary) subParts.push(`Bloqueados: <strong>${escapeHtml(blockedSummary)}</strong>`);
  }
  const subHtml = subParts.join(' &nbsp;·&nbsp; ');

  const progressHtml = st.total > 0
    ? `<div class="survey-progress-row">
        <div class="survey-progress-track"><div class="survey-progress-fill ${fillCls}" style="width:${st.pct}%;"></div></div>
        <span class="survey-progress-pct">${st.answered}/${st.total} (${st.pct}%)</span>
      </div>`
    : '';

  const actionsHtml = st.state === 'complete'
    ? ''
    : (isPl
        ? `<div class="survey-banner-actions">
            ${availablePending.map(item => `<button type="button" class="btn btn-xs btn-primary" onclick="openMedicalTestModal('${item.instrument}', ${p.id}, '${dateIso}')">Responder ${escapeHtml(item.shortName)}</button>`).join('')}
            ${blockedPending.map(() => {
              const goKine = trSt.primaryUnlockAction === 'kinesio';
              return `<button type="button" class="btn btn-xs" onclick="${goKine ? "document.getElementById('playerDayAgendaBox')?.scrollIntoView({behavior:'smooth'})" : "switchPlayerCardTab('training')"}">${goKine ? 'Completar Kinesiología' : 'Ir a Entrenamiento'}</button>`;
            }).join('')}
          </div>`
        : `<div class="survey-banner-actions">
            ${activeCardTab !== 'tests' ? `<button type="button" class="btn btn-xs" onclick="switchPlayerCardTab('tests')">Ver en Área Médica</button>` : ''}
            ${!isReadOnlyUser() ? st.pending.map(item => `<button type="button" class="btn btn-xs btn-primary edit-only" onclick="openMedicalTestModal('${item.instrument}', ${p.id}, '${dateIso}')">Aplicar ${escapeHtml(item.shortName)}</button>`).join('') : ''}
          </div>`);

  return `<div class="survey-status-banner ${bannerCls}">
    <div class="survey-banner-main">
      <span class="survey-banner-icon" aria-hidden="true">${iconGlyph}</span>
      <div class="survey-banner-body">
        <div class="survey-banner-title"><span>${escapeHtml(titleTxt)}</span><span class="avail-pill ${pillCls}">${escapeHtml(pillLabel)}</span></div>
        <div class="survey-banner-sub">${subHtml}</div>
        ${progressHtml}
      </div>
    </div>
    ${actionsHtml}
  </div>`;
}

function renderMedPendingSurveysReminderHtml(dateIso = TODAY) {
  if (!appState.squad || !appState.squad.length) return '';
  const nonePlayers = [];
  const partialPlayers = [];
  let upToDateCount = 0;
  appState.squad.forEach(p => {
    const st = getPlayerSurveyStatus(p, dateIso);
    if (st.state === 'complete') upToDateCount++;
    else if (st.state === 'none') nonePlayers.push({ player: p, st });
    else partialPlayers.push({ player: p, st });
  });
  const pendingPlayers = [...nonePlayers, ...partialPlayers];
  if (!pendingPlayers.length) {
    return `<div class="survey-status-banner is-ok">
      <div class="survey-banner-main">
        <span class="survey-banner-icon" aria-hidden="true">✓</span>
        <div class="survey-banner-body">
          <div class="survey-banner-title"><span>Control de Tests Hoy: ¡Plantel completo!</span><span class="avail-pill avail-ok">Completos (${upToDateCount}/${appState.squad.length})</span></div>
          <div class="survey-banner-sub">Todos los jugadores del plantel completaron sus cuestionarios programados para hoy.</div>
        </div>
      </div>
    </div>`;
  }
  const bannerCls = nonePlayers.length > 0 ? 'is-none' : 'is-partial';
  const iconGlyph = nonePlayers.length > 0 ? '!' : '◐';
  return `<div class="survey-status-banner ${bannerCls}" style="flex-direction:column; align-items:stretch;">
    <div class="survey-banner-main">
      <span class="survey-banner-icon" aria-hidden="true">${iconGlyph}</span>
      <div class="survey-banner-body">
        <div class="survey-banner-title">
          <span>Control de Tests Hoy:</span>
          ${nonePlayers.length ? `<span class="avail-pill avail-no">Sin responder (${nonePlayers.length})</span>` : ''}
          ${partialPlayers.length ? `<span class="avail-pill avail-warn">En progreso (${partialPlayers.length})</span>` : ''}
          <span class="avail-pill avail-ok">Completos (${upToDateCount})</span>
        </div>
        <div class="survey-banner-sub">Rojo: aún no responde nada · Amarillo: respondió parte de sus tests · Haz clic en un jugador para revisar o aplicar en Psicología Deportiva.</div>
      </div>
    </div>
    <div class="survey-reminder-list">
      ${pendingPlayers.map(({ player, st }) => `<button type="button" class="survey-reminder-chip ${st.state === 'none' ? 'is-none' : 'is-partial'}" onclick="selectedMedPlayerId=${player.id}; activePsySubTab='tests'; switchAreaMedicaTab('psychology');"><strong>#${player.number} ${escapeHtml(player.name)}</strong><span class="chip-missing">${st.answered}/${st.total} · Falta: ${escapeHtml(st.pending.map(x => x.shortName).join(', '))}</span></button>`).join('')}
    </div>
  </div>`;
}

function shiftMedCalendarMonth(delta) {
  const d = new Date(medCalViewYear, medCalViewMonth + delta, 1); medCalViewYear = d.getFullYear(); medCalViewMonth = d.getMonth();
  if (isPlayerUser() || (document.getElementById('playerCardView').style.display === 'flex' && activeCardTab === 'tests')) { renderPlayerCard(); return; }
  renderAreaMedicaView();
}

function goMedCalendarToday() {
  const [y, m] = TODAY.split('-').map(Number); medCalViewYear = y; medCalViewMonth = m - 1; selectedMedDate = TODAY;
  if (isPlayerUser() || (document.getElementById('playerCardView').style.display === 'flex' && activeCardTab === 'tests')) { renderPlayerCard(); return; }
  renderAreaMedicaView();
}

function selectMedDay(iso, context = 'med') {
  selectedMedDate = iso;
  if (context === 'player') renderPlayerCard();
  else renderAreaMedicaView();
}

function renderMonthlyMedicalCalendarHtml(context = 'med_group', playerId = null) {
  const firstDay = new Date(medCalViewYear, medCalViewMonth, 1), lastDay = new Date(medCalViewYear, medCalViewMonth + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7, gridStart = new Date(medCalViewYear, medCalViewMonth, 1 - startOffset);
  const endOffset = 6 - ((lastDay.getDay() + 6) % 7), totalDays = Math.round((lastDay - gridStart) / 86400000) + 1 + endOffset, weeksCount = Math.ceil(totalDays / 7);
  const isGroupOnly = context === 'med_group';
  const pObj = !isGroupOnly && playerId ? appState.squad.find(x => x.id === Number(playerId)) : null;
  const grpRecSessions = appState.groupRecoverySessions || [];

  let weeksHtml = '';
  for (let w = 0; w < weeksCount; w++) {
    const monDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + w * 7);
    let daysHtml = '';
    for (let dIdx = 0; dIdx < 7; dIdx++) {
      const curDate = new Date(monDate.getFullYear(), monDate.getMonth(), monDate.getDate() + dIdx);
      const iso = toIsoDate(curDate), isOther = curDate.getMonth() !== medCalViewMonth, isToday = iso === TODAY, isSel = iso === selectedMedDate;
      const slots = [];

      if (isGroupOnly) {
        const dayGroupClinTests = getScheduledPhysicalTestsForDate(iso, null, true).filter(pt => isStaffOnlyPhysicalEntry(pt));
        dayGroupClinTests.forEach(pt => {
          slots.push(`<div class="cal-slot-pill slot-phystest" title="Evaluación Corporal CT: ${escapeHtml(pt.testName)}">CT: ${escapeHtml(pt.testName)}</div>`);
        });
        grpRecSessions.filter(s => s.date === iso).forEach(s => {
          slots.push(`<div class="cal-slot-pill slot-kinesio" title="Kinesiología / Recup. Grupal: ${escapeHtml(s.title)}">Recup.: ${escapeHtml(s.title)}</div>`);
        });
        if (!slots.length) slots.push(`<div class="cal-slot-pill slot-rest">Sin actividad grupal</div>`);

        daysHtml += `<div class="train-day-cell ${isOther ? 'is-other-month' : ''} ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" onclick="selectMedDay('${iso}', '${context}')"><div class="train-day-top"><span class="train-day-num">${curDate.getDate()}</span><span class="train-day-add edit-only" onclick="event.stopPropagation(); openKinesioSessionModal(null, null, 'group', '${iso}')">+ Recup.</span></div>${slots.slice(0, 3).join('')}</div>`;
      } else {
        const dayMedTests = getScheduledTestsForDate(iso, playerId);
        const dayClinTests = (context === 'player' && isPlayerUser())
          ? []
          : getScheduledPhysicalTestsForDate(iso, playerId, false).filter(pt => isStaffOnlyPhysicalEntry(pt));

        if (dayMedTests.length) {
          const allDone = pObj && dayMedTests.every(t => hasPlayerAnsweredTestOnDate(pObj, t.instrument, iso));
          const hasInd = dayMedTests.some(t => t.target !== 'ALL');
          const names = dayMedTests.map(t => t.instrument === 'hooper' ? 'Hooper' : t.instrument === 'tqr' ? 'TQR' : t.instrument === 'srpe' ? 's-RPE' : 'RESTQ').join(', ');
          const indStyle = hasInd && !allDone ? 'style="background:#f3e8ff;color:#6b21a8;border-color:#d8b4fe;border-left:3px solid #7c3aed;"' : '';
          slots.push(`<div class="cal-slot-pill slot-medtest ${allDone ? 'is-done' : ''}" ${indStyle} title="Cuestionarios: ${escapeHtml(names)}">${allDone ? '✓ ' : ''}${hasInd ? 'Ind: ' : 'Tests: '}${escapeHtml(names)}</div>`);
        }

        dayClinTests.forEach(pt => {
          const donePhys = pObj && hasPlayerPhysicalTestOnDate(pObj, iso);
          slots.push(`<div class="cal-slot-pill slot-phystest ${donePhys ? 'is-done' : ''}" title="Evaluación Corporal CT: ${escapeHtml(pt.testName)}">${donePhys ? '✓ ' : ''}CT: ${escapeHtml(pt.testName)}</div>`);
        });

        grpRecSessions.filter(s => s.date === iso).forEach(s => {
          slots.push(`<div class="cal-slot-pill slot-kinesio" title="Recuperación Grupal: ${escapeHtml(s.title)}">Recup. (Grp): ${escapeHtml(s.title)}</div>`);
        });

        if (pObj) {
          (pObj.kinesioSessions || []).filter(s => s.date === iso).forEach(s => {
            slots.push(`<div class="cal-slot-pill slot-kinesio" title="Kinesiología Individual: ${escapeHtml(s.title)}">Kinesio: ${escapeHtml(s.title)}</div>`);
          });
        }

        if (!slots.length) slots.push(`<div class="cal-slot-pill slot-rest">Sin evaluaciones</div>`);

        const addBtnHtml = context === 'med_player' && pObj
          ? `<span class="train-day-add edit-only" onclick="event.stopPropagation(); openScheduleMedTestModal('${iso}', ${pObj.id})">+ Test</span>`
          : `<span class="train-day-add edit-only" onclick="event.stopPropagation(); openScheduleMedTestModal('${iso}', ${pObj ? pObj.id : `'ALL'`})">+ Test</span>`;

        daysHtml += `<div class="train-day-cell ${isOther ? 'is-other-month' : ''} ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" onclick="selectMedDay('${iso}', '${context}')"><div class="train-day-top"><span class="train-day-num">${curDate.getDate()}</span>${addBtnHtml}</div>${slots.slice(0, 3).join('')}</div>`;
      }
    }
    weeksHtml += `<div class="med-cal-week">${daysHtml}</div>`;
  }

  const legendHtml = isGroupOnly
    ? `<div class="cal-legend">
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--rm-gold);"></span>Kinesiología / Recup. (Grupal)</span>
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:#ea580c;"></span>Evaluación Corporal · Solo CT</span>
      </div>`
    : `<div class="cal-legend">
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:#7c3aed;"></span>Cuestionario Individual</span>
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:#0369a1;"></span>Tests Equipo</span>
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--rm-gold);"></span>Kinesiología / Recup.</span>
      </div>`;

  return `<div class="cal-toolbar">
      <div class="cal-nav-group">
        <button class="btn btn-sm" onclick="shiftMedCalendarMonth(-1)">&lt;</button>
        <span class="cal-month-title">${MONTH_NAMES_ES[medCalViewMonth]} ${medCalViewYear}</span>
        <button class="btn btn-sm" onclick="shiftMedCalendarMonth(1)">&gt;</button>
        <button class="btn btn-sm" onclick="goMedCalendarToday()">Hoy</button>
      </div>
      ${legendHtml}
    </div>
    <div class="train-cal-wrap"><div class="med-cal-head"><div>Lunes</div><div>Martes</div><div>Miércoles</div><div>Jueves</div><div>Viernes</div><div>Sábado</div><div>Domingo</div></div>${weeksHtml}</div>`;
}

function switchAreaMedicaTab(tab) {
  const mapped = (tab === 'calendar' || tab === 'clinical') ? 'kinesio' : tab === 'instruments' ? 'psychology' : tab;
  activeMedTab = mapped;
  document.querySelectorAll('[data-medtab]').forEach(b => b.classList.toggle('active', b.dataset.medtab === mapped));
  renderAreaMedicaView();
}
document.querySelectorAll('[data-medtab]').forEach(b => b.addEventListener('click', () => switchAreaMedicaTab(b.dataset.medtab)));
document.getElementById('btnOpenMedStatusFromTop').addEventListener('click', () => openMedicalStatusModal(selectedMedPlayerId));
document.getElementById('btnOpenKinesioFromTop').addEventListener('click', () => {
  if (activeMedTab === 'kinesio' && activeKinesioSubTab === 'sessions' && !selectedMedPlayerId) openKinesioSessionModal(null, null, 'group', selectedMedDate);
  else openKinesioSessionModal(selectedMedPlayerId, null, selectedMedPlayerId ? 'individual' : 'group', selectedMedDate);
});
document.getElementById('btnOpenScheduleMedTestFromTop').addEventListener('click', () => {
  const defTarget = activeMedTab === 'psychology' && selectedMedPlayerId ? selectedMedPlayerId : 'ALL';
  openScheduleMedTestModal(selectedMedDate, defTarget);
});

function renderKinesioSessionCardHtml(s, scope = 'individual', playerId = null, compact = false) {
  const acts = s.activities || [], pidArg = playerId ? playerId : 'null', isGroup = scope === 'group';
  const hasAnyVideo = acts.some(a => sanitizeActivityVideoUrl(a.videoUrl));
  const loggedPid = isPlayerUser() ? currentAccount?.playerId : playerId;
  const isDone = loggedPid ? isKinesioSessionCompletedByPlayer(s, scope, loggedPid) : Boolean(s.completed);
  const playerCompleteBtn = isPlayerUser()
    ? (isDone
        ? `<span class="avail-pill avail-ok">Completada · Solo lectura</span>`
        : `<button type="button" class="btn btn-xs btn-primary" onclick="markKinesioSessionCompletedByPlayer('${scope}', ${loggedPid}, '${s.id}')">✓ Marcar completada</button>`)
    : '';
  const actsHtml = compact
    ? `<div class="compact-act-list">${acts.map((a, idx) => { const vBtn = renderActivityVideoBtnHtml(s.id, idx, a); return `<div class="compact-act-card"><div class="compact-act-top"><div style="display:flex; gap:5px; align-items:center;"><span class="comp-pill">${escapeHtml(a.type)}</span><span class="load-pill load-${normCssToken(a.load)}">${escapeHtml(a.load)}</span></div><span class="tabular text-royal text-xs"><strong>${escapeHtml(a.measureValue)}</strong></span></div><div class="compact-act-title">${escapeHtml(a.exercise)}</div>${a.description ? `<div class="compact-act-desc">${escapeHtml(a.description)}</div>` : ''}${vBtn ? `<div style="margin-top:6px;">${vBtn}</div>` : ''}</div>`; }).join('')}</div>`
    : `<div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Intervención</th><th>Ejercicio / Tratamiento</th><th>Descripción</th><th>Carga</th><th>Medición</th>${hasAnyVideo ? '<th>Video</th>' : ''}</tr></thead><tbody>${acts.map((a, idx) => { const vBtn = renderActivityVideoBtnHtml(s.id, idx, a); return `<tr><td><span class="comp-pill">${escapeHtml(a.type)}</span></td><td class="text-strong">${escapeHtml(a.exercise)}</td><td class="text-xs">${escapeHtml(a.description || '-')}</td><td><span class="load-pill load-${normCssToken(a.load)}">${escapeHtml(a.load)}</span></td><td class="tabular text-royal">${escapeHtml(a.measureType)}: <strong>${escapeHtml(a.measureValue)}</strong></td>${hasAnyVideo ? `<td>${vBtn || '<span class="text-muted">—</span>'}</td>` : ''}</tr>`; }).join('')}</tbody></table></div>`;
  return `<div class="session-card" style="border-left-color:${isGroup ? 'var(--rm-navy)' : 'var(--rm-gold)'};"><div class="session-card-head"><div><div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;"><div class="session-title">${escapeHtml(s.title)}</div>${isGroup ? `<span class="match-type-badge type-analyzed">Grupal</span>` : ''}</div><div class="session-meta tabular">${escapeHtml(formatShortDateEs(s.date))} • ${escapeHtml(s.turn)} • ${escapeHtml(s.kinesiologist || 'Kinesiología')}</div></div><div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;"><span class="comp-pill">${escapeHtml(s.phase)}</span>${!compact ? `<span class="eva-badge">EVA: ${s.painPre ?? '-'}/10 → ${s.painPost ?? '-'}/10</span>` : ''}<span class="load-pill load-${normCssToken(s.load)}">Carga ${escapeHtml(s.load)}</span>${playerCompleteBtn}<button class="btn btn-xs edit-only" onclick="openKinesioSessionModal(${pidArg}, '${s.id}', '${scope}')">Editar</button><button class="btn btn-icon-del" onclick="deleteKinesioSession('${scope}', ${pidArg}, '${s.id}')">&times;</button></div></div>${actsHtml}${s.notes ? `<div class="hint-text">Evolución: <span class="text-secondary">${escapeHtml(s.notes)}</span></div>` : ''}</div>`;
}

function deleteKinesioSession(scope, playerId, sessionId) {
  if (!requireEditPermission()) return;
  if (scope === 'group') { appState.groupRecoverySessions = (appState.groupRecoverySessions || []).filter(s => s.id !== sessionId); appState.groupTrainings = (appState.groupTrainings || []).filter(g => g.id !== 'gt_' + sessionId); }
  else { const p = appState.squad.find(x => x.id === playerId); if (p && p.kinesioSessions) p.kinesioSessions = p.kinesioSessions.filter(s => s.id !== sessionId); }
  saveState(); renderAreaMedicaView(); if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard(); showToast('Sesión de kinesiología eliminada');
}

function deleteMedicalAssessment(playerId, instKey, itemId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === playerId); if (!p || !p.medicalAssessments?.[instKey]) return;
  p.medicalAssessments[instKey] = p.medicalAssessments[instKey].filter(x => x.id !== itemId);
  saveState(); renderAreaMedicaView(); showToast('Evaluación eliminada');
}

// ===== HANDLERS NUTRICIÓN DEPORTIVA Y PSICOLOGÍA DEPORTIVA =====
function saveTeamNutritionPlan() {
  if (!requireEditPermission()) return;
  const dayType = document.getElementById('nutriTeamDayType')?.value || 'Carga Baja/Media';
  const preset = NUTRITION_DAY_PRESETS[dayType] || NUTRITION_DAY_PRESETS['Carga Baja/Media'];
  const hydrationGoalL = parseFloat(document.getElementById('nutriTeamWater')?.value) || 2.5;
  const notes = (document.getElementById('nutriTeamNotes')?.value || '').trim();
  appState.teamNutritionPlan = {
    dayType,
    hydrationGoalL,
    preTip: (document.getElementById('nutriTeamPre')?.value || '').trim() || preset.preTip,
    duringTip: (document.getElementById('nutriTeamDuring')?.value || '').trim() || preset.duringTip,
    postTip: (document.getElementById('nutriTeamPost')?.value || '').trim() || preset.postTip,
    notes
  };
  saveState();
  renderAreaMedicaView();
  showToast(`Periodización nutricional del equipo actualizada (${dayType})`);
}

function applyNutritionPresetToTeamForm(dayType) {
  const preset = NUTRITION_DAY_PRESETS[dayType];
  if (!preset) return;
  const pre = document.getElementById('nutriTeamPre');
  const dur = document.getElementById('nutriTeamDuring');
  const post = document.getElementById('nutriTeamPost');
  if (pre) pre.value = preset.preTip;
  if (dur) dur.value = preset.duringTip;
  if (post) post.value = preset.postTip;
}

function savePlayerNutritionProfile(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  p.nutrition.dayType = document.getElementById('nutriPlDayType')?.value || 'Auto';
  p.nutrition.hydrationGoalL = parseFloat(document.getElementById('nutriPlWater')?.value) || p.nutrition.hydrationGoalL || 2.5;
  p.nutrition.electrolytes = (document.getElementById('nutriPlElectrolytes')?.value || '').trim();
  p.nutrition.playerTip = (document.getElementById('nutriPlTip')?.value || '').trim();
  saveState();
  renderAreaMedicaView();
  showToast(`Pauta nutricional guardada para ${p.name}`);
}

function addPlayerHydrationLog(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  const date = document.getElementById('hydDate')?.value || TODAY;
  const pre = parseFloat(document.getElementById('hydPre')?.value) || 0;
  const post = parseFloat(document.getElementById('hydPost')?.value) || 0;
  const urineColor = parseInt(document.getElementById('hydUrine')?.value, 10) || 2;
  const notes = (document.getElementById('hydNotes')?.value || '').trim();
  const calc = calcHydrationSweatMetrics(pre, post);
  if (!calc) return showToast('Ingresa peso pre y peso post entrenamiento (kg)');
  p.nutrition.hydrationLogs.unshift({ id: 'hyd_' + Date.now(), date, ...calc, urineColor, notes });
  saveState();
  renderAreaMedicaView();
  showToast(`Hidratación registrada: ${calc.sweatLossPct}% pérdida · Reponer ${calc.litersToReplace} L`);
}

function deletePlayerHydrationLog(playerId, logId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  p.nutrition.hydrationLogs = p.nutrition.hydrationLogs.filter(x => x.id !== logId);
  saveState();
  renderAreaMedicaView();
  showToast('Registro de hidratación eliminado');
}

function fillSuppPreset(name, dose, timing) {
  const nEl = document.getElementById('suppName'), dEl = document.getElementById('suppDose'), tEl = document.getElementById('suppTiming');
  if (nEl) nEl.value = name;
  if (dEl) dEl.value = dose;
  if (tEl) tEl.value = timing;
}

function addPlayerSupplement(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  const name = (document.getElementById('suppName')?.value || '').trim();
  const dose = (document.getElementById('suppDose')?.value || '').trim();
  const timing = (document.getElementById('suppTiming')?.value || '').trim();
  const notes = (document.getElementById('suppNotes')?.value || '').trim();
  if (!name) return showToast('Ingresa el nombre del suplemento');
  p.nutrition.supplements.unshift({ id: 'sup_' + Date.now(), name, dose: dose || 'Según pauta', timing: timing || 'Diario', status: 'Activo', notes });
  saveState();
  renderAreaMedicaView();
  showToast(`Suplemento agregado: ${name}`);
}

function togglePlayerSupplementStatus(playerId, suppId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  const s = p.nutrition.supplements.find(x => x.id === suppId); if (!s) return;
  s.status = s.status === 'Pausado' ? 'Activo' : 'Pausado';
  saveState();
  renderAreaMedicaView();
}

function deletePlayerSupplement(playerId, suppId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  p.nutrition.supplements = p.nutrition.supplements.filter(x => x.id !== suppId);
  saveState();
  renderAreaMedicaView();
  showToast('Suplemento eliminado');
}

function addPlayerBodyCompLog(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  const date = document.getElementById('bcDate')?.value || TODAY;
  const weightKg = parseFloat(document.getElementById('bcWeight')?.value) || 0;
  const fatPct = parseFloat(document.getElementById('bcFat')?.value) || 0;
  const musclePct = parseFloat(document.getElementById('bcMuscle')?.value) || 0;
  const sum6FoldsMm = parseFloat(document.getElementById('bcSum6')?.value) || 0;
  const notes = (document.getElementById('bcNotes')?.value || '').trim();
  const calc = calcBodyCompMetrics(weightKg, p.height || 175, fatPct, musclePct, sum6FoldsMm);
  if (!calc) return showToast('Ingresa el peso corporal (kg)');
  p.nutrition.bodyCompLogs.unshift({ id: 'bc_' + Date.now(), date, ...calc, notes });
  p.weight = weightKg;
  saveState();
  renderAreaMedicaView();
  showToast(`Composición corporal guardada (${weightKg} kg · IMC ${calc.bmi})`);
}

function deletePlayerBodyCompLog(playerId, logId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  p.nutrition.bodyCompLogs = p.nutrition.bodyCompLogs.filter(x => x.id !== logId);
  saveState();
  renderAreaMedicaView();
  showToast('Registro antropométrico eliminado');
}

function savePlayerFocusRoutine(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  p.psychology.focusRoutine = document.getElementById('psyFocusRoutine')?.value || PSYCHOLOGY_FOCUS_ROUTINES[0];
  p.psychology.playerFocusTip = (document.getElementById('psyPlayerTip')?.value || '').trim();
  saveState();
  renderAreaMedicaView();
  showToast(`Rutina mental actualizada para ${p.name}`);
}

function addPlayerMentalLog(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  const date = document.getElementById('psyLogDate')?.value || TODAY;
  const stressLevel = Math.min(10, Math.max(1, parseInt(document.getElementById('psyStress')?.value, 10) || 5));
  const confidenceLevel = Math.min(10, Math.max(1, parseInt(document.getElementById('psyConfidence')?.value, 10) || 7));
  const mentalRest = Math.min(10, Math.max(1, parseInt(document.getElementById('psyRest')?.value, 10) || 7));
  const trigger = (document.getElementById('psyTrigger')?.value || '').trim();
  const tool = (document.getElementById('psyTool')?.value || '').trim();
  const staffNotes = (document.getElementById('psyStaffNotes')?.value || '').trim();
  p.psychology.mentalLogs.unshift({ id: 'psy_' + Date.now(), date, stressLevel, confidenceLevel, mentalRest, trigger, tool, staffNotes });
  saveState();
  renderAreaMedicaView();
  showToast(`Control de carga mental registrado para ${p.name}`);
}

function deletePlayerMentalLog(playerId, logId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  p.psychology.mentalLogs = p.psychology.mentalLogs.filter(x => x.id !== logId);
  saveState();
  renderAreaMedicaView();
  showToast('Control mental eliminado');
}

function savePlayerRehabAdherence(playerId) {
  if (!requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === Number(playerId)); if (!p) return;
  ensurePlayerMedicalData(p);
  p.psychology.rehabAdherence = {
    adherencePct: Math.min(100, Math.max(0, parseInt(document.getElementById('rehabPct')?.value, 10) || 0)),
    mood: document.getElementById('rehabMood')?.value || 'Estable',
    weeklyGoal: (document.getElementById('rehabGoal')?.value || '').trim(),
    lastUpdate: TODAY,
    notes: (document.getElementById('rehabNotes')?.value || '').trim()
  };
  saveState();
  renderAreaMedicaView();
  showToast(`Adherencia a rehabilitación guardada para ${p.name}`);
}

function renderAreaMedicaView() {
  updateMedBadge();
  if (!appState.teamNutritionPlan) appState.teamNutritionPlan = createDefaultTeamNutritionPlan();
  appState.squad.forEach(p => ensurePlayerMedicalData(p));
  const body = document.getElementById('areaMedicaBody'), counts = { 'Óptimo': 0, 'Molestia': 0, 'Sobrecarga': 0, 'Probable Lesión': 0, 'Lesión': 0 };
  let alertCount = 0;
  appState.squad.forEach(p => {
    const st = p.clinicalStatus || 'Óptimo'; if (counts[st] !== undefined) counts[st]++;
    const lastH = p.medicalAssessments?.hooper?.[0], lastT = p.medicalAssessments?.tqr?.[0];
    if ((lastH && lastH.total >= 18) || (lastT && lastT.score < 13)) alertCount++;
  });

  const canEdit = !isReadOnlyUser();
  const sortedSquad = [...appState.squad].sort((a, b) => ((a.clinicalStatus || 'Óptimo') !== 'Óptimo' ? 0 : 1) - ((b.clinicalStatus || 'Óptimo') !== 'Óptimo' ? 0 : 1) || (a.number - b.number));
  const filteredList = sortedSquad.filter(p => { const q = medPlayerQuery.toLowerCase(); return !q || p.name.toLowerCase().includes(q) || String(p.number).includes(q); });
  const selPlayer = filteredList.find(p => p.id === selectedMedPlayerId) || filteredList[0] || appState.squad[0] || null;
  if (selPlayer) selectedMedPlayerId = selPlayer.id;

  const buildMedSidebar = (mode) => `<div class="player-train-list"><div style="padding:10px 12px; border-bottom:1px solid var(--border); background:var(--bg-subtle);"><input type="text" class="search-input" style="width:100%;" placeholder="Buscar jugador..." value="${escapeHtml(medPlayerQuery)}" oninput="medPlayerQuery=this.value; renderAreaMedicaView();" /></div><div class="player-train-scroll">${filteredList.map(p => {
    let subText = '';
    let rightTag = '';
    if (mode === 'nutrition') {
      const np = getEffectiveNutritionPlan(p);
      subText = `${escapeHtml(getPosObj(p.posCode).short)} • ${escapeHtml(np.dayType)}`;
      rightTag = `<span class="comp-pill tabular">${np.hydrationGoalL} L</span>`;
    } else if (mode === 'psychology') {
      const st = getPlayerSurveyStatus(p, TODAY);
      subText = `${escapeHtml(getPosObj(p.posCode).short)} • Hoy ${st.answered}/${st.total}`;
      rightTag = renderSurveyStatusPillHtml(p, TODAY, true);
    } else {
      const clinCnt = (p.physicalTests || []).filter(t => isStaffOnlyPhysicalEntry(t)).length;
      subText = `${escapeHtml(getPosObj(p.posCode).short)} • ${(p.kinesioSessions || []).length} ses. • ${clinCnt} eval.`;
      rightTag = renderMedStatusBadgeHtml(p.clinicalStatus);
    }
    return `<div class="player-train-item ${selPlayer && p.id === selPlayer.id ? 'selected' : ''}" onclick="selectedMedPlayerId=${p.id}; renderAreaMedicaView();"><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:36px; height:36px;" /><div><div class="player-cell-name" style="font-size:13px;"><span class="player-cell-num">#${p.number}</span>${escapeHtml(p.name)} ${renderMedIconOnlyHtml(p)}</div><div class="hint-text">${subText}</div></div></div>${rightTag}</div>`;
  }).join('') || `<div class="empty-state">${appState.squad.length ? 'Sin coincidencias.' : 'Agrega jugadores en Plantilla.'}</div>`}</div></div>`;

  // ==================== 1. ÁREA DE KINESIOLOGÍA ====================
  if (activeMedTab === 'kinesio') {
    const subTabsHtml = `<div class="med-subtabs-bar" role="tablist">
      <button type="button" class="med-subtab-btn ${activeKinesioSubTab === 'clinical' ? 'active' : ''}" onclick="switchKinesioSubTab('clinical')">Diagnóstico y Lesiones</button>
      <button type="button" class="med-subtab-btn ${activeKinesioSubTab === 'mobility' ? 'active' : ''}" onclick="switchKinesioSubTab('mobility')">Evaluación Corporal · Solo CT (4)</button>
      <button type="button" class="med-subtab-btn ${activeKinesioSubTab === 'sessions' ? 'active' : ''}" onclick="switchKinesioSubTab('sessions')">Sesiones y Calendario</button>
    </div>`;

    if (activeKinesioSubTab === 'clinical') {
      const nonOptimal = appState.squad.filter(p => (p.clinicalStatus || 'Óptimo') !== 'Óptimo');
      const filtered = appState.squad.filter(p => medStatusFilter === 'ALL' || (p.clinicalStatus || 'Óptimo') === medStatusFilter);
      body.innerHTML = `<div class="stack-md">
        ${subTabsHtml}
        <div class="kpi-strip"><div class="kpi-box"><div class="kpi-lbl">Óptimos</div><div class="kpi-val tabular text-success">${counts['Óptimo']}</div></div><div class="kpi-box"><div class="kpi-lbl">Molestia / Sobrecarga</div><div class="kpi-val tabular text-gold">${counts['Molestia'] + counts['Sobrecarga']}</div></div><div class="kpi-box"><div class="kpi-lbl">Probable Lesión</div><div class="kpi-val tabular" style="color:#c2410c;">${counts['Probable Lesión']}</div></div><div class="kpi-box"><div class="kpi-lbl">Lesión Activa</div><div class="kpi-val tabular text-danger">${counts['Lesión']}</div></div><div class="kpi-box"><div class="kpi-lbl">Alertas Fatiga / TQR</div><div class="kpi-val tabular text-royal">${alertCount}</div></div></div>
        ${renderMedPendingSurveysReminderHtml(TODAY)}
        <div class="panel-box"><div class="fm-section-title"><span>Jugadores Lesionados y en Tratamiento Kinésico (${nonOptimal.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openMedicalStatusModal(${nonOptimal[0]?.id || appState.squad[0]?.id || 'null'})">+ Actualizar Jugador</button></div>${nonOptimal.length ? `<div class="med-clinical-grid">${nonOptimal.map(p => { const meta = getClinicalStatusMeta(p.clinicalStatus), inj = p.injuryData || {}, countdown = getReturnCountdownLabel(inj.returnDate); return `<div class="injury-card ${meta.cardCls}"><div class="flex-between"><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:40px; height:40px;" /><div><div class="player-cell-name">#${p.number} ${escapeHtml(p.name)}</div><div class="hint-text">${escapeHtml(getPosObj(p.posCode).short)} • ${availBadgeHtml(p, true)}</div></div></div>${renderMedStatusBadgeHtml(p.clinicalStatus)}</div><div class="text-xs"><strong>Diagnóstico:</strong> <span class="text-navy">${escapeHtml(inj.diagnosis || 'En evaluación clínica')}</span>${inj.severity ? `<span class="comp-pill" style="margin-left:4px;">${escapeHtml(inj.severity)}</span>` : ''}</div><div class="prognosis-bar"><div><div class="prog-lbl">Inicio</div><div class="prog-val tabular">${escapeHtml(inj.startDate || '-')}</div></div><div><div class="prog-lbl">Baja Estimada</div><div class="prog-val tabular">${inj.daysOut ? inj.daysOut + ' días' : 'Por definir'}</div></div><div><div class="prog-lbl">Regreso a Jugar</div><div class="prog-val tabular text-royal">${escapeHtml(inj.returnDate || '-')} <span class="hint-text">(${escapeHtml(countdown)})</span></div></div></div>${inj.notes ? `<div class="hint-text">${escapeHtml(inj.notes)}</div>` : ''}<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:2px;"><button class="btn btn-xs edit-only" onclick="openMedicalStatusModal(${p.id})">Editar Pronóstico</button><button class="btn btn-xs btn-gold" onclick="selectedMedPlayerId=${p.id}; switchKinesioSubTab('sessions');">Sesiones (${(p.kinesioSessions || []).length})</button><button class="btn btn-xs" onclick="selectedMedPlayerId=${p.id}; activePsySubTab='rehab'; switchAreaMedicaTab('psychology');">Adherencia Rehab</button></div></div>`; }).join('')}</div>` : `<div class="empty-state" style="padding:14px;">Todo el plantel se encuentra en estado Óptimo sin lesiones activas.</div>`}</div>
        <div class="panel-box"><div class="fm-section-title" style="flex-wrap:wrap;"><span>Clasificación Clínica del Primer Equipo</span><div class="squad-filters" style="flex-wrap:wrap;">${['ALL', 'Óptimo', 'Molestia', 'Sobrecarga', 'Probable Lesión', 'Lesión'].map(f => `<button class="filter-pill ${medStatusFilter === f ? 'active' : ''}" onclick="medStatusFilter='${f}'; renderAreaMedicaView();">${f === 'ALL' ? 'Todos' : f}</button>`).join('')}</div></div><div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Jugador</th><th>Pos.</th><th>Estado Clínico</th><th>Encuestas Hoy</th><th>Diagnóstico / Zona</th><th>Regreso Est.</th><th>Hooper</th><th>TQR</th><th>Acciones</th></tr></thead><tbody>${filtered.map(p => { const hp = p.medicalAssessments?.hooper?.[0], tq = p.medicalAssessments?.tqr?.[0]; return `<tr><td><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:34px; height:34px;" /><div><span class="player-cell-num">#${p.number}</span><span class="player-cell-name">${escapeHtml(p.name)}</span></div></div></td><td>${escapeHtml(getPosObj(p.posCode).short)}</td><td>${renderMedStatusBadgeHtml(p.clinicalStatus)}</td><td>${renderSurveyStatusPillHtml(p, TODAY, true)}</td><td class="text-xs">${escapeHtml(p.clinicalStatus === 'Óptimo' ? 'Sin novedades' : (p.injuryData?.diagnosis || '-'))}</td><td class="tabular text-xs">${p.clinicalStatus === 'Óptimo' ? '-' : escapeHtml(p.injuryData?.returnDate || 'Por definir')}</td><td class="tabular">${hp ? `<span class="${hp.total >= 18 ? 'text-danger' : hp.total >= 13 ? 'text-gold' : 'text-success'}">${hp.total}/28</span>` : '-'}</td><td class="tabular">${tq ? `<span class="${tq.score >= 13 ? 'text-success' : 'text-danger'}">${tq.score}/20</span>` : '-'}</td><td style="display:flex; gap:5px; flex-wrap:wrap;"><button class="btn btn-xs edit-only" onclick="openMedicalStatusModal(${p.id})">Estado</button><button class="btn btn-xs btn-gold" onclick="selectedMedPlayerId=${p.id}; switchKinesioSubTab('mobility');">Eval. Corporal</button></td></tr>`; }).join('') || `<tr><td colspan="9" class="empty-state">No hay jugadores cargados en la plantilla.</td></tr>`}</tbody></table></div></div>
      </div>`;
    } else if (activeKinesioSubTab === 'mobility') {
      const clinProtos = PHYSICAL_EVAL_PROTOCOLS.filter(pr => pr.staffOnly);
      const rightHtml = `<div class="stack-md">
        ${subTabsHtml}
        ${renderClinicalMobilityCardsHtml(selPlayer || null, selectedMedDate, canEdit, true)}
        ${selPlayer ? renderPhysicalResultsPanelHtml(selPlayer, false, true) : ''}
        <div class="panel-box"><div class="fm-section-title">Referencias y Fórmulas de Evaluación Corporal (Solo CT)</div><div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Evaluación Corporal</th><th>Fórmulas Automáticas y Banderas Rojas</th></tr></thead><tbody>${clinProtos.map(pr => `<tr><td class="text-navy text-strong">${escapeHtml(pr.name)}</td><td class="hint-text tabular">${escapeHtml(pr.formulaDesc)}</td></tr>`).join('')}</tbody></table></div></div>
      </div>`;
      body.innerHTML = `<div class="med-split-layout">${buildMedSidebar('kinesio')}<div>${rightHtml}</div></div>`;
    } else {
      const allGroupRec = (appState.groupRecoverySessions || []).slice().sort((a, b) => b.date.localeCompare(a.date));
      const dayGroupRec = allGroupRec.filter(s => s.date === selectedMedDate);
      const kSessions = selPlayer ? (selPlayer.kinesioSessions || []).slice().sort((a, b) => b.date.localeCompare(a.date)) : [];
      const inj = selPlayer?.injuryData || {}, countdown = getReturnCountdownLabel(inj.returnDate);
      const rightHtml = `<div class="stack-md">
        ${subTabsHtml}
        <div class="med-agenda-grid">
          ${renderMonthlyMedicalCalendarHtml('med_group', null)}
          <div class="panel-box">
            <div class="fm-section-title" style="flex-wrap:wrap; gap:6px;">
              <span>Día: ${escapeHtml(formatShortDateEs(selectedMedDate))}</span>
              <button class="btn btn-xs btn-gold edit-only" onclick="openKinesioSessionModal(null, null, 'group', '${selectedMedDate}')">+ Recup. Grupal</button>
            </div>
            <div class="stack-sm">
              ${dayGroupRec.map(s => renderKinesioSessionCardHtml(s, 'group', null, true)).join('') || `<div class="empty-state" style="padding:16px 8px;">Sin sesiones grupales de recuperación en esta fecha.</div>`}
            </div>
          </div>
        </div>
        <div class="panel-box"><div class="fm-section-title"><span>Sesiones Grupales de Recuperación — Equipo Completo (${allGroupRec.length})</span><button class="btn btn-xs btn-gold edit-only" onclick="openKinesioSessionModal(null, null, 'group', '${selectedMedDate}')">+ Enviar Sesión al Equipo</button></div><div class="stack-sm">${allGroupRec.map(s => renderKinesioSessionCardHtml(s, 'group', null)).join('') || `<div class="empty-state" style="padding:12px;">No hay sesiones grupales de recuperación programadas.</div>`}</div></div>
        ${selPlayer ? `<div class="panel-box"><div class="flex-between" style="flex-wrap:wrap; gap:12px;"><div class="player-cell"><img class="player-mini-photo" src="${selPlayer.photo}" alt="" style="width:48px; height:48px; border-radius:8px;" /><div><div style="font-size:15.5px; font-weight:700; color:var(--rm-navy);">#${selPlayer.number} ${escapeHtml(selPlayer.name)}</div><div style="margin-top:4px; display:flex; gap:6px; align-items:center; flex-wrap:wrap;">${renderMedStatusBadgeHtml(selPlayer.clinicalStatus)}${availBadgeHtml(selPlayer)}${selPlayer.clinicalStatus !== 'Óptimo' && inj.diagnosis ? `<span class="comp-pill">${escapeHtml(inj.diagnosis)}</span>` : ''}</div></div></div><div style="display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-sm edit-only" onclick="openMedicalStatusModal(${selPlayer.id})">Pronóstico / Alta</button><button class="btn btn-sm btn-primary edit-only" onclick="openKinesioSessionModal(${selPlayer.id}, null, 'individual', '${selectedMedDate}')">+ Sesión Individual</button></div></div>${selPlayer.clinicalStatus !== 'Óptimo' ? `<div class="prognosis-bar" style="margin-top:12px;"><div><div class="prog-lbl">Inicio</div><div class="prog-val tabular">${escapeHtml(inj.startDate || '-')}</div></div><div><div class="prog-lbl">Días Pronosticados</div><div class="prog-val tabular">${inj.daysOut ? inj.daysOut + ' días' : 'Por definir'}</div></div><div><div class="prog-lbl">Regreso Estimado</div><div class="prog-val tabular text-royal">${escapeHtml(inj.returnDate || '-')} (${escapeHtml(countdown)})</div></div></div>` : ''}</div>
        <div class="panel-box"><div class="fm-section-title"><span>Sesiones Individuales de Kinesiología (${kSessions.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openKinesioSessionModal(${selPlayer.id}, null, 'individual', '${selectedMedDate}')">+ Agregar Sesión Individual</button></div><div class="stack-sm">${kSessions.map(s => renderKinesioSessionCardHtml(s, 'individual', selPlayer.id)).join('') || `<div class="empty-state">Este jugador aún no tiene sesiones individuales de kinesiología.</div>`}</div></div>` : `<div class="panel-box empty-state">Agrega jugadores en Plantilla para gestionar sesiones individuales de kinesiología.</div>`}
      </div>`;
      body.innerHTML = `<div class="med-split-layout">${buildMedSidebar('kinesio')}<div>${rightHtml}</div></div>`;
    }

  // ==================== 2. NUTRICIÓN DEPORTIVA ====================
  } else if (activeMedTab === 'nutrition') {
    const subTabsHtml = `<div class="med-subtabs-bar" role="tablist">
      <button type="button" class="med-subtab-btn ${activeNutriSubTab === 'periodization' ? 'active' : ''}" onclick="switchNutriSubTab('periodization')">Periodización e Hidratación</button>
      <button type="button" class="med-subtab-btn ${activeNutriSubTab === 'supplements' ? 'active' : ''}" onclick="switchNutriSubTab('supplements')">Suplementación Ergogénica</button>
      <button type="button" class="med-subtab-btn ${activeNutriSubTab === 'bodycomp' ? 'active' : ''}" onclick="switchNutriSubTab('bodycomp')">Composición Corporal</button>
    </div>`;
    const teamPlan = appState.teamNutritionPlan || createDefaultTeamNutritionPlan();
    const dayKeys = Object.keys(NUTRITION_DAY_PRESETS);
    const eff = getEffectiveNutritionPlan(selPlayer);

    let rightBody = '';
    if (activeNutriSubTab === 'periodization') {
      const hydLogs = selPlayer?.nutrition?.hydrationLogs || [];
      rightBody = `<div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Periodización Nutricional del Día (Base del Equipo)</span><span class="comp-pill">${escapeHtml(teamPlan.dayType)}</span></div>
        <div class="form-grid-3">
          <div><label class="field-label">Tipo de Jornada / Carga</label><select id="nutriTeamDayType" class="input-control" onchange="applyNutritionPresetToTeamForm(this.value)">${dayKeys.map(k => `<option value="${escapeHtml(k)}" ${teamPlan.dayType === k ? 'selected' : ''}>${escapeHtml(k)}</option>`).join('')}</select></div>
          <div><label class="field-label">Meta Base Agua (Litros/día)</label><input type="number" step="0.1" min="1" max="6" id="nutriTeamWater" class="input-control tabular" value="${teamPlan.hydrationGoalL || 2.5}" /></div>
          <div><label class="field-label">Nota General para Jugadores</label><input type="text" id="nutriTeamNotes" class="input-control" value="${escapeHtml(teamPlan.notes || '')}" placeholder="Ej. Priorizar pastas y buena hidratación hoy" /></div>
        </div>
        <div class="form-grid-3">
          <div><label class="field-label">Pauta Pre-Sesión</label><input type="text" id="nutriTeamPre" class="input-control" value="${escapeHtml(teamPlan.preTip || '')}" /></div>
          <div><label class="field-label">Pauta Durante</label><input type="text" id="nutriTeamDuring" class="input-control" value="${escapeHtml(teamPlan.duringTip || '')}" /></div>
          <div><label class="field-label">Pauta Post-Sesión</label><input type="text" id="nutriTeamPost" class="input-control" value="${escapeHtml(teamPlan.postTip || '')}" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-primary edit-only" onclick="saveTeamNutritionPlan()">Guardar Pauta del Equipo</button></div>
      </div>

      ${selPlayer ? `<div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Plan Individual — #${selPlayer.number} ${escapeHtml(selPlayer.name)} (${selPlayer.weight || 70} kg)</span><span class="comp-pill">${escapeHtml(eff.dayType)}</span></div>
        <div>
          <div class="nutri-plate-bar">
            <div class="nutri-seg-carb" style="width:${eff.preset.plate.carb}%;"></div>
            <div class="nutri-seg-prot" style="width:${eff.preset.plate.prot}%;"></div>
            <div class="nutri-seg-veg" style="width:${eff.preset.plate.veg}%;"></div>
          </div>
          <div class="nutri-plate-legend">
            <span class="nutri-legend-item"><span class="nutri-swatch" style="background:#d97706;"></span>Carbohidratos ${eff.preset.plate.carb}%</span>
            <span class="nutri-legend-item"><span class="nutri-swatch" style="background:#0f172a;"></span>Proteína ${eff.preset.plate.prot}%</span>
            <span class="nutri-legend-item"><span class="nutri-swatch" style="background:#059669;"></span>Verduras y Frutas ${eff.preset.plate.veg}%</span>
          </div>
        </div>
        <div class="nutri-macro-grid">
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">Carbohidratos</div><div class="nutri-macro-val">${eff.choGrams} g</div><div class="nutri-macro-sub">${eff.preset.choGkg} g/kg</div></div>
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">Proteínas</div><div class="nutri-macro-val">${eff.protGrams} g</div><div class="nutri-macro-sub">${eff.preset.protGkg} g/kg</div></div>
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">Grasas</div><div class="nutri-macro-val">${eff.fatGrams} g</div><div class="nutri-macro-sub">${eff.preset.fatGkg} g/kg</div></div>
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">Hidratación Meta</div><div class="nutri-macro-val">${eff.hydrationGoalL} L</div><div class="nutri-macro-sub">${Math.round(eff.hydrationGoalL * 4)} vasos/día</div></div>
        </div>
        <div class="form-grid-3">
          <div><label class="field-label">Ajuste Individual de Jornada</label><select id="nutriPlDayType" class="input-control"><option value="Auto" ${selPlayer.nutrition.dayType === 'Auto' ? 'selected' : ''}>Automático (Plan Equipo)</option>${dayKeys.map(k => `<option value="${escapeHtml(k)}" ${selPlayer.nutrition.dayType === k ? 'selected' : ''}>${escapeHtml(k)}</option>`).join('')}</select></div>
          <div><label class="field-label">Meta Diaria Agua (L)</label><input type="number" step="0.1" min="1" max="6" id="nutriPlWater" class="input-control tabular" value="${selPlayer.nutrition.hydrationGoalL || eff.hydrationGoalL}" /></div>
          <div><label class="field-label">Protocolo Electrolitos</label><input type="text" id="nutriPlElectrolytes" class="input-control" value="${escapeHtml(selPlayer.nutrition.electrolytes || '')}" placeholder="Ej. 500 ml isotónica en sesiones >60 min" /></div>
        </div>
        <div><label class="field-label">Consejo Simple Visible para el Jugador</label><input type="text" id="nutriPlTip" class="input-control" value="${escapeHtml(selPlayer.nutrition.playerTip || '')}" placeholder="Ej. Suma un plátano antes de entrenar y 1 vaso de leche al terminar" /></div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-primary edit-only" onclick="savePlayerNutritionProfile(${selPlayer.id})">Guardar Pauta Individual</button></div>
      </div>

      <div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Control de Hidratación y Tasa de Sudoración (Pre vs Post)</span><span class="hint-text">Fórmula reposición: (Peso Pre − Post) × 1.5 L</span></div>
        <div class="form-grid-3">
          <div><label class="field-label">Fecha</label><input type="date" id="hydDate" class="input-control" value="${TODAY}" /></div>
          <div><label class="field-label">Peso Pre-Sesión (kg)</label><input type="number" step="0.1" id="hydPre" class="input-control tabular" placeholder="Ej. 72.4" /></div>
          <div><label class="field-label">Peso Post-Sesión (kg)</label><input type="number" step="0.1" id="hydPost" class="input-control tabular" placeholder="Ej. 71.2" /></div>
        </div>
        <div class="form-grid-2">
          <div><label class="field-label">Color de Orina (Escala Armstrong 1–8)</label><select id="hydUrine" class="input-control"><option value="1">1–2 · Claro (Óptimo)</option><option value="3">3–4 · Amarillo claro (Aceptable)</option><option value="5">5–6 · Amarillo oscuro (Deshidratado)</option><option value="7">7–8 · Muy oscuro (Alerta)</option></select></div>
          <div><label class="field-label">Observaciones</label><input type="text" id="hydNotes" class="input-control" placeholder="Ej. Calor intenso, sudoración alta" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-gold edit-only" onclick="addPlayerHydrationLog(${selPlayer.id})">+ Registrar Hidratación</button></div>
        <div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Pre / Post</th><th>% Pérdida</th><th>Reponer (150%)</th><th>Orina</th><th>Estado</th><th></th></tr></thead><tbody>${hydLogs.map(h => `<tr><td class="tabular">${escapeHtml(h.date)}</td><td class="tabular">${h.weightPre} → ${h.weightPost} kg</td><td class="tabular text-strong">${h.sweatLossPct}%</td><td class="tabular text-royal">${h.litersToReplace} L</td><td class="tabular">${h.urineColor}/8</td><td><span class="avail-pill ${h.status === 'Alerta' ? 'avail-no' : h.status === 'Precaución' ? 'avail-warn' : 'avail-ok'}">${escapeHtml(h.status)}</span></td><td><button type="button" class="btn btn-icon-del edit-only" onclick="deletePlayerHydrationLog(${selPlayer.id}, '${h.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="7" class="empty-state">Sin controles de sudoración registrados.</td></tr>`}</tbody></table></div>
      </div>` : `<div class="panel-box empty-state">Agrega jugadores en Plantilla para gestionar pautas individuales de nutrición e hidratación.</div>`}`;
    } else if (activeNutriSubTab === 'supplements') {
      const supps = selPlayer?.nutrition?.supplements || [];
      rightBody = selPlayer ? `<div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Suplementación Ergogénica — #${selPlayer.number} ${escapeHtml(selPlayer.name)}</span><span class="hint-text">Solo suplementos activos aparecen en modo jugador</span></div>
        <div class="supp-preset-bar">
          <button type="button" class="supp-preset-btn edit-only" onclick="fillSuppPreset('Creatina Monohidrato', '3–5 g', 'Post-entreno con comida')">+ Creatina</button>
          <button type="button" class="supp-preset-btn edit-only" onclick="fillSuppPreset('Proteína Whey / Recuperador', '25–30 g', '30 min post-sesión')">+ Proteína</button>
          <button type="button" class="supp-preset-btn edit-only" onclick="fillSuppPreset('Electrolitos / Sales', '500 ml', 'Durante entrenos >60 min')">+ Electrolitos</button>
          <button type="button" class="supp-preset-btn edit-only" onclick="fillSuppPreset('Cafeína (solo adultos/partido)', '3 mg/kg', '45 min pre-partido')">+ Cafeína</button>
          <button type="button" class="supp-preset-btn edit-only" onclick="fillSuppPreset('Vitamina D3', '1000–2000 UI', 'Con el desayuno')">+ Vitamina D3</button>
          <button type="button" class="supp-preset-btn edit-only" onclick="fillSuppPreset('Omega-3 EPA/DHA', '2 g', 'Con almuerzo/cena')">+ Omega-3</button>
        </div>
        <div class="form-grid-3">
          <div><label class="field-label">Suplemento</label><input type="text" id="suppName" class="input-control" placeholder="Ej. Creatina Monohidrato" /></div>
          <div><label class="field-label">Dosis</label><input type="text" id="suppDose" class="input-control" placeholder="Ej. 5 g diarios" /></div>
          <div><label class="field-label">Momento de Toma</label><input type="text" id="suppTiming" class="input-control" placeholder="Ej. Post-entreno" /></div>
        </div>
        <div><label class="field-label">Indicaciones / Protocolo</label><input type="text" id="suppNotes" class="input-control" placeholder="Ej. Acompañar con carbohidratos y agua" /></div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-primary edit-only" onclick="addPlayerSupplement(${selPlayer.id})">+ Agregar al Protocolo</button></div>
        <div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Suplemento</th><th>Dosis</th><th>Momento</th><th>Estado</th><th>Notas</th><th></th></tr></thead><tbody>${supps.map(s => `<tr><td class="text-strong">${escapeHtml(s.name)}</td><td class="tabular">${escapeHtml(s.dose)}</td><td>${escapeHtml(s.timing)}</td><td><button type="button" class="avail-pill ${s.status === 'Pausado' ? 'avail-warn' : 'avail-ok'}" style="cursor:pointer;" onclick="togglePlayerSupplementStatus(${selPlayer.id}, '${s.id}')" title="Cambiar Activo / Pausado">${escapeHtml(s.status || 'Activo')}</button></td><td class="text-xs text-muted">${escapeHtml(s.notes || '-')}</td><td><button type="button" class="btn btn-icon-del edit-only" onclick="deletePlayerSupplement(${selPlayer.id}, '${s.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="6" class="empty-state">Sin suplementación ergogénica asignada.</td></tr>`}</tbody></table></div>
      </div>` : `<div class="panel-box empty-state">Agrega jugadores en Plantilla para asignar suplementación ergogénica.</div>`;
    } else {
      const bcLogs = selPlayer?.nutrition?.bodyCompLogs || [];
      const lastBc = bcLogs[0];
      rightBody = selPlayer ? `<div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Control de Composición Corporal — #${selPlayer.number} ${escapeHtml(selPlayer.name)}</span><span class="hint-text">Talla: ${selPlayer.height || 175} cm</span></div>
        <div class="nutri-macro-grid">
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">Peso Actual</div><div class="nutri-macro-val">${lastBc ? lastBc.weightKg : (selPlayer.weight || '-')} kg</div><div class="nutri-macro-sub">IMC: ${lastBc ? lastBc.bmi : '-'}</div></div>
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">% Grasa</div><div class="nutri-macro-val">${lastBc && lastBc.fatPct ? lastBc.fatPct + '%' : '-'}</div><div class="nutri-macro-sub">${lastBc && lastBc.fatKg ? lastBc.fatKg + ' kg grasa' : 'Sin medición'}</div></div>
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">Masa Magra / Músculo</div><div class="nutri-macro-val">${lastBc && lastBc.musclePct ? lastBc.musclePct + '%' : (lastBc && lastBc.leanKg ? lastBc.leanKg + ' kg' : '-')}</div><div class="nutri-macro-sub">${lastBc && lastBc.leanKg ? lastBc.leanKg + ' kg magra' : 'Sin medición'}</div></div>
          <div class="nutri-macro-tile"><div class="nutri-macro-lbl">Σ 6 Pliegues</div><div class="nutri-macro-val">${lastBc && lastBc.sum6FoldsMm ? lastBc.sum6FoldsMm + ' mm' : '-'}</div><div class="nutri-macro-sub">Ref. fútbol: 40–55 mm</div></div>
        </div>
        <div class="form-grid-3">
          <div><label class="field-label">Fecha</label><input type="date" id="bcDate" class="input-control" value="${TODAY}" /></div>
          <div><label class="field-label">Peso Corporal (kg)</label><input type="number" step="0.1" id="bcWeight" class="input-control tabular" value="${selPlayer.weight || ''}" placeholder="Ej. 72.5" /></div>
          <div><label class="field-label">% Grasa Corporal</label><input type="number" step="0.1" id="bcFat" class="input-control tabular" placeholder="Ej. 10.2" /></div>
        </div>
        <div class="form-grid-3">
          <div><label class="field-label">% Masa Muscular</label><input type="number" step="0.1" id="bcMuscle" class="input-control tabular" placeholder="Ej. 48.5" /></div>
          <div><label class="field-label">Sumatoria 6 Pliegues (mm)</label><input type="number" step="0.5" id="bcSum6" class="input-control tabular" placeholder="Ej. 46.5" /></div>
          <div><label class="field-label">Observaciones</label><input type="text" id="bcNotes" class="input-control" placeholder="Ej. ISAK nivel 1, buen mantenimiento" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-primary edit-only" onclick="addPlayerBodyCompLog(${selPlayer.id})">+ Guardar Evaluación Corporal</button></div>
        <div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Peso</th><th>IMC</th><th>% Grasa</th><th>% Músculo</th><th>Σ 6 Pliegues</th><th>Masa Magra</th><th>Notas</th><th></th></tr></thead><tbody>${bcLogs.map(b => `<tr><td class="tabular">${escapeHtml(b.date)}</td><td class="tabular text-strong">${b.weightKg} kg</td><td class="tabular">${b.bmi || '-'}</td><td class="tabular">${b.fatPct ? b.fatPct + '%' : '-'}</td><td class="tabular">${b.musclePct ? b.musclePct + '%' : '-'}</td><td class="tabular">${b.sum6FoldsMm ? b.sum6FoldsMm + ' mm' : '-'}</td><td class="tabular">${b.leanKg ? b.leanKg + ' kg' : '-'}</td><td class="text-xs text-muted">${escapeHtml(b.notes || '-')}</td><td><button type="button" class="btn btn-icon-del edit-only" onclick="deletePlayerBodyCompLog(${selPlayer.id}, '${b.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="9" class="empty-state">Sin evaluaciones de composición corporal registradas.</td></tr>`}</tbody></table></div>
      </div>` : `<div class="panel-box empty-state">Agrega jugadores en Plantilla para controlar composición corporal.</div>`;
    }
    body.innerHTML = `<div class="med-split-layout">${buildMedSidebar('nutrition')}<div class="stack-md">${subTabsHtml}${rightBody}</div></div>`;

  // ==================== 3. PSICOLOGÍA DEPORTIVA ====================
  } else {
    const allMedSched = appState.scheduledMedTests || [];
    const freqOpts = ['Diario', 'Semanal', 'Quincenal', 'Mensual'];
    const effectiveScope = selPlayer && medCatalogScope === 'player' ? 'player' : 'ALL';
    const targetArg = effectiveScope === 'player' ? selPlayer.id : `'ALL'`;
    const firstName = selPlayer ? selPlayer.name.trim().split(' ')[0] : 'Equipo';
    const ma = selPlayer?.medicalAssessments || { hooper: [], tqr: [], srpe: [], restq36: [] };
    const lastHp = ma.hooper[0], lastTq = ma.tqr[0], lastRp = ma.srpe[0], lastRq = ma.restq36[0];
    const subTabsHtml = `<div class="med-subtabs-bar" role="tablist">
      <button type="button" class="med-subtab-btn ${activePsySubTab === 'tests' ? 'active' : ''}" onclick="switchPsySubTab('tests')">Tests y Cuestionarios (4)</button>
      <button type="button" class="med-subtab-btn ${activePsySubTab === 'mental' ? 'active' : ''}" onclick="switchPsySubTab('mental')">Carga Mental y Estrés</button>
      <button type="button" class="med-subtab-btn ${activePsySubTab === 'rehab' ? 'active' : ''}" onclick="switchPsySubTab('rehab')">Adherencia Rehabilitación</button>
      <button type="button" class="med-subtab-btn ${activePsySubTab === 'protocols' ? 'active' : ''}" onclick="switchPsySubTab('protocols')">Protocolos Validados</button>
    </div>`;

    const getSchedForInst = (k) =>
      (selPlayer ? allMedSched.find(t => t.instrument === k && t.target !== 'ALL' && Number(t.target) === Number(selPlayer.id)) : null) ||
      allMedSched.find(t => t.instrument === k && t.target === 'ALL');

    const renderFreqCtrl = (instKey) => {
      const sc = getSchedForInst(instKey);
      const isInd = Boolean(sc && sc.target !== 'ALL');
      const curFreq = sc ? sc.frequency : (MED_TEST_AUTO_PROTOCOL[instKey]?.frequency || 'Diario');
      const nextIso = sc ? getNextScheduledDateForItem(sc, TODAY) : TODAY;
      return `<div style="margin-top:8px; padding-top:8px; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; gap:6px;"><span class="hint-text" style="font-size:10.5px;">${isInd ? '<strong style="color:#7c3aed;">Ind.</strong>' : 'Equipo'} · Próx: <strong class="tabular">${escapeHtml(formatShortDateEs(nextIso))}</strong></span><select class="input-control select-auto edit-only" style="padding:3px 6px; font-size:11px; height:auto;" onchange="setMedTestAutoFrequency('${instKey}', this.value, null, ${targetArg})">${freqOpts.map(f => `<option value="${f}" ${curFreq === f ? 'selected' : ''}>${f}</option>`).join('')}</select></div>`;
    };

    const headerCardHtml = selPlayer
      ? (() => {
          const surveySt = getPlayerSurveyStatus(selPlayer, TODAY);
          return `<div class="panel-box">
            <div class="flex-between" style="flex-wrap:wrap; gap:10px;">
              <div class="player-cell">
                <img class="player-mini-photo" src="${selPlayer.photo}" alt="" style="width:46px; height:46px; border-radius:8px;" />
                <div>
                  <div style="font-size:15.5px; font-weight:700; color:var(--rm-navy);">#${selPlayer.number} ${escapeHtml(selPlayer.name)}</div>
                  <div class="hint-text">${escapeHtml(getPosObj(selPlayer.posCode).short)} · Hoy ${surveySt.answered}/${surveySt.total} cuestionarios${surveySt.pending.length ? ` (Falta: ${escapeHtml(surveySt.pending.map(x => x.shortName).join(', '))})` : ''}</div>
                </div>
              </div>
              <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
                ${renderSurveyStatusPillHtml(selPlayer, TODAY, false)}
                <div class="med-scope-switch">
                  <button type="button" class="med-scope-btn ${effectiveScope === 'player' ? 'active' : ''}" onclick="setMedCatalogScope('player')">Individual (${escapeHtml(firstName)})</button>
                  <button type="button" class="med-scope-btn ${effectiveScope === 'ALL' ? 'active' : ''}" onclick="setMedCatalogScope('ALL')">Equipo</button>
                </div>
                <button class="btn btn-xs btn-primary edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', ${targetArg})">+ Agendar Test</button>
              </div>
            </div>
            <div style="margin-top:10px;">${subTabsHtml}</div>
          </div>`;
        })()
      : `<div class="panel-box">
          <div class="flex-between" style="flex-wrap:wrap; gap:8px;">
            <div><div style="font-size:14.5px; font-weight:700; color:var(--rm-navy);">Psicología Deportiva — Cuestionarios, Carga Mental y Adherencia</div><div class="hint-text">Agrega jugadores en Plantilla para seguimiento individual o programa la frecuencia base del equipo.</div></div>
            <button class="btn btn-xs btn-primary edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', 'ALL')">+ Agendar Test Equipo</button>
          </div>
          <div style="margin-top:10px;">${subTabsHtml}</div>
        </div>`;

    let psyBodyHtml = '';
    if (activePsySubTab === 'tests') {
      const playerMedSched = selPlayer
        ? allMedSched.filter(t => t.target === 'ALL' || Number(t.target) === Number(selPlayer.id))
        : allMedSched.filter(t => t.target === 'ALL');
      const dayMedTests = selPlayer ? getScheduledTestsForDate(selectedMedDate, selPlayer.id) : getScheduledTestsForDate(selectedMedDate, null);

      psyBodyHtml = `${selPlayer ? renderPlayerSurveyAlertBannerHtml(selPlayer, false, selectedMedDate, { alwaysShow: true }) : ''}<div class="inst-cards-grid">
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">Índice de Hooper</div><div class="kpi-val tabular" style="font-size:18px;">${lastHp ? `${lastHp.total} / 28` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastHp ? `S:${lastHp.sleep} F:${lastHp.fatigue} E:${lastHp.stress} D:${lastHp.doms}` : 'Pre-entreno (~30m)'}</div>${renderFreqCtrl('hooper')}</div><div style="display:flex; gap:5px; margin-top:8px;">${selPlayer ? `<button class="btn btn-xs btn-primary edit-only" style="flex:1;" onclick="openMedicalTestModal('hooper', ${selPlayer.id})">+ Evaluar</button>` : ''}<button class="btn btn-xs edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', ${targetArg}, 'hooper')">Agendar</button></div></div>
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">TQR (6–20)</div><div class="kpi-val tabular" style="font-size:18px;">${lastTq ? `${lastTq.score} / 20` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastTq ? (lastTq.score >= 13 ? 'Recuperación adecuada' : 'Alerta recuperación') : 'Antes 1ra sesión'}</div>${renderFreqCtrl('tqr')}</div><div style="display:flex; gap:5px; margin-top:8px;">${selPlayer ? `<button class="btn btn-xs btn-primary edit-only" style="flex:1;" onclick="openMedicalTestModal('tqr', ${selPlayer.id})">+ Evaluar</button>` : ''}<button class="btn btn-xs edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', ${targetArg}, 'tqr')">Agendar</button></div></div>
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">s-RPE (CR-10)</div><div class="kpi-val tabular" style="font-size:18px;">${lastRp ? `${lastRp.ua} UA` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastRp ? `RPE ${lastRp.rpe} × ${lastRp.minutes} min` : 'Post-sesión (15–30m)'}</div>${renderFreqCtrl('srpe')}</div><div style="display:flex; gap:5px; margin-top:8px;">${selPlayer ? `<button class="btn btn-xs btn-primary edit-only" style="flex:1;" onclick="openMedicalTestModal('srpe', ${selPlayer.id})">+ Registrar</button>` : ''}<button class="btn btn-xs edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', ${targetArg}, 'srpe')">Agendar</button></div></div>
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">RESTQ-Sport-36</div><div class="kpi-val tabular" style="font-size:18px;">${lastRq ? `Bal: ${lastRq.balance > 0 ? '+' : ''}${lastRq.balance}` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastRq ? `Est:${lastRq.stressAvg} | Rec:${lastRq.recoveryAvg}` : 'Semanal / Quincenal'}</div>${renderFreqCtrl('restq36')}</div><div style="display:flex; gap:5px; margin-top:8px;">${selPlayer ? `<button class="btn btn-xs btn-primary edit-only" style="flex:1;" onclick="openMedicalTestModal('restq36', ${selPlayer.id})">+ Aplicar</button>` : ''}<button class="btn btn-xs edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', ${targetArg}, 'restq36')">Agendar</button></div></div>
      </div>

      <div class="med-agenda-grid">
        ${renderMonthlyMedicalCalendarHtml(selPlayer ? 'med_player' : 'med_group', selPlayer ? selPlayer.id : null)}
        <div class="panel-box">
          <div class="fm-section-title" style="flex-wrap:wrap; gap:6px;">
            <span>Día: ${escapeHtml(formatShortDateEs(selectedMedDate))}</span>
            <button class="btn btn-xs btn-primary edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', ${targetArg})">+ Cuestionario</button>
          </div>
          <div class="stack-sm">
            ${dayMedTests.map(t => {
              const instMeta = MEDICAL_INSTRUMENTS.find(i => i.key === t.instrument) || { name: t.instrument };
              const done = selPlayer ? hasPlayerAnsweredTestOnDate(selPlayer, t.instrument, selectedMedDate) : false;
              const isInd = t.target !== 'ALL';
              return `<div class="medtest-day-card ${done ? 'is-done' : ''}" style="${isInd ? 'border-left-color:#7c3aed;' : ''}; flex-direction:column; align-items:stretch; gap:6px;">
                <div class="flex-between" style="gap:6px;"><div class="text-strong" style="font-size:12.5px;">${escapeHtml(instMeta.name)}</div>${selPlayer ? `<span class="avail-pill ${done ? 'avail-ok' : 'avail-warn'}">${done ? 'Respondido' : 'Pendiente'}</span>` : `<span class="comp-pill">${escapeHtml(t.frequency)}</span>`}</div>
                <div class="hint-text">${isInd ? 'Individual' : 'Equipo'} · ${escapeHtml(t.frequency)}${t.time ? ' · ' + escapeHtml(t.time) : ''}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  ${selPlayer ? `<button class="btn btn-xs ${done ? '' : 'btn-primary'} edit-only" onclick="openMedicalTestModal('${t.instrument}', ${selPlayer.id}, '${selectedMedDate}')">${done ? 'Repetir' : 'Aplicar'}</button>` : '<span></span>'}
                  <button class="btn btn-icon-del edit-only" onclick="deleteScheduledMedTest('${t.id}')">&times;</button>
                </div>
              </div>`;
            }).join('') || `<div class="empty-state" style="padding:16px 8px;">Sin cuestionarios programados en esta fecha.</div>`}
          </div>
        </div>
      </div>

      <div class="panel-box"><div class="fm-section-title"><span>Programación Automática de Tests (${playerMedSched.length})</span><div style="display:flex; gap:5px; flex-wrap:wrap;"><button type="button" class="btn btn-xs edit-only" onclick="resetMedTestsAutoProtocol()">Protocolo Auto</button><button type="button" class="btn btn-xs btn-primary edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}', ${targetArg})">+ Agendar</button></div></div><table class="squad-table table-compact"><thead><tr><th>Instrumento</th><th>Alcance</th><th>Frecuencia</th><th>Próximo</th><th></th></tr></thead><tbody>${playerMedSched.map(t => { const nm = MEDICAL_INSTRUMENTS.find(i => i.key === t.instrument)?.name || t.instrument; const nextIso = getNextScheduledDateForItem(t, TODAY); const isInd = t.target !== 'ALL'; return `<tr><td class="text-strong">${escapeHtml(nm)}</td><td>${isInd ? `<span class="match-type-badge type-analyzed" style="background:#7c3aed;border-color:#7c3aed;color:#fff;">Individual</span>` : `<span class="comp-pill">Equipo</span>`}</td><td><select class="input-control select-auto edit-only" style="padding:3px 6px; font-size:11px; height:auto;" onchange="setMedTestAutoFrequency('${t.instrument}', this.value, '${t.id}')">${['Diario', 'Semanal', 'Quincenal', 'Mensual', 'Única vez'].map(f => `<option value="${f}" ${t.frequency === f ? 'selected' : ''}>${f}</option>`).join('')}</select></td><td class="tabular text-xs">${escapeHtml(formatShortDateEs(nextIso))}</td><td><button type="button" class="btn btn-icon-del" onclick="deleteScheduledMedTest('${t.id}')">&times;</button></td></tr>`; }).join('') || `<tr><td colspan="5" class="empty-state">Sin cuestionarios agendados.</td></tr>`}</tbody></table></div>

      ${selPlayer ? `<div class="form-grid-2">
        <div class="panel-box"><div class="fm-section-title">Historial Hooper y TQR</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Test</th><th>Resultado</th><th></th></tr></thead><tbody>${[...ma.hooper.map(h => ({ id: h.id, key: 'hooper', date: h.date, label: 'Hooper', val: `${h.total}/28 (S:${h.sleep} F:${h.fatigue} E:${h.stress} D:${h.doms})` })), ...ma.tqr.map(t => ({ id: t.id, key: 'tqr', date: t.date, label: 'TQR', val: `${t.score}/20 (${t.score >= 13 ? 'Adecuada' : 'Insuficiente'})` }))].sort((a, b) => b.date.localeCompare(a.date)).map(r => `<tr><td class="tabular">${escapeHtml(r.date)}</td><td><span class="comp-pill">${r.label}</span></td><td class="tabular text-xs">${escapeHtml(r.val)}</td><td><button class="btn btn-icon-del" onclick="deleteMedicalAssessment(${selPlayer.id}, '${r.key}', '${r.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="4" class="empty-state">Sin evaluaciones pre-sesión.</td></tr>`}</tbody></table></div>
        <div class="panel-box"><div class="fm-section-title">Historial s-RPE y RESTQ-Sport-36</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Test</th><th>Resultado</th><th></th></tr></thead><tbody>${[...ma.srpe.map(s => ({ id: s.id, key: 'srpe', date: s.date, label: 's-RPE', val: `${s.ua} UA (CR-10: ${s.rpe} × ${s.minutes}')` })), ...ma.restq36.map(q => ({ id: q.id, key: 'restq36', date: q.date, label: 'RESTQ-36', val: `Bal ${q.balance > 0 ? '+' : ''}${q.balance} (Est:${q.stressAvg} / Rec:${q.recoveryAvg})` }))].sort((a, b) => b.date.localeCompare(a.date)).map(r => `<tr><td class="tabular">${escapeHtml(r.date)}</td><td><span class="comp-pill">${r.label}</span></td><td class="tabular text-xs">${escapeHtml(r.val)}</td><td><button class="btn btn-icon-del" onclick="deleteMedicalAssessment(${selPlayer.id}, '${r.key}', '${r.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="4" class="empty-state">Sin cargas post-sesión ni RESTQ.</td></tr>`}</tbody></table></div>
      </div>` : ''}`;
    } else if (activePsySubTab === 'mental') {
      const psy = selPlayer?.psychology || { focusRoutine: PSYCHOLOGY_FOCUS_ROUTINES[0], playerFocusTip: '', mentalLogs: [] };
      psyBodyHtml = selPlayer ? `<div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Rutina de Foco Visible para el Jugador</span><span class="comp-pill">App Jugador</span></div>
        <div class="form-grid-2">
          <div><label class="field-label">Rutina Mental Asignada</label><select id="psyFocusRoutine" class="input-control">${PSYCHOLOGY_FOCUS_ROUTINES.map(r => `<option value="${escapeHtml(r)}" ${psy.focusRoutine === r ? 'selected' : ''}>${escapeHtml(r)}</option>`).join('')}</select></div>
          <div><label class="field-label">Mensaje Simple de Foco (visible para el jugador)</label><input type="text" id="psyPlayerTip" class="input-control" value="${escapeHtml(psy.playerFocusTip || '')}" placeholder="Ej. Concéntrate en disfrutar y comunicar en los primeros 10 minutos" /></div>
        </div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-primary edit-only" onclick="savePlayerFocusRoutine(${selPlayer.id})">Guardar Rutina para Jugador</button></div>
      </div>

      <div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Seguimiento de Carga Mental y Estrés Competitivo</span><span class="match-type-badge type-analyzed" style="background:#0f172a;border-color:#0f172a;color:#f3d27a;">Solo Cuerpo Técnico</span></div>
        <div class="form-grid-3">
          <div><label class="field-label">Fecha</label><input type="date" id="psyLogDate" class="input-control" value="${TODAY}" /></div>
          <div><label class="field-label">Estrés Competitivo (1–10)</label><input type="number" min="1" max="10" id="psyStress" class="input-control tabular" value="5" /></div>
          <div><label class="field-label">Foco / Confianza (1–10)</label><input type="number" min="1" max="10" id="psyConfidence" class="input-control tabular" value="7" /></div>
        </div>
        <div class="form-grid-3">
          <div><label class="field-label">Descanso Mental (1–10)</label><input type="number" min="1" max="10" id="psyRest" class="input-control tabular" value="7" /></div>
          <div><label class="field-label">Detonante / Contexto</label><input type="text" id="psyTrigger" class="input-control" placeholder="Ej. Presión pre-partido, exámenes escolares" /></div>
          <div><label class="field-label">Herramienta Trabajada</label><input type="text" id="psyTool" class="input-control" placeholder="Ej. Respiración diafragmática y autodiálogo" /></div>
        </div>
        <div><label class="field-label">Notas Confidenciales (Solo CT — oculto para el jugador)</label><textarea id="psyStaffNotes" class="input-control" rows="2" placeholder="Observación psicológica interna del cuerpo técnico..."></textarea></div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-gold edit-only" onclick="addPlayerMentalLog(${selPlayer.id})">+ Registrar Seguimiento Mental</button></div>
        <div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Estrés</th><th>Confianza</th><th>Descanso</th><th>Contexto / Herramienta</th><th>Nota Confidencial (Solo CT)</th><th></th></tr></thead><tbody>${(psy.mentalLogs || []).map(m => `<tr><td class="tabular">${escapeHtml(m.date)}</td><td class="tabular"><span class="${m.stressLevel >= 8 ? 'text-danger' : m.stressLevel >= 6 ? 'text-gold' : 'text-success'}">${m.stressLevel}/10</span></td><td class="tabular">${m.confidenceLevel}/10</td><td class="tabular">${m.mentalRest}/10</td><td class="text-xs"><strong>${escapeHtml(m.trigger || '-')}</strong>${m.tool ? ` · ${escapeHtml(m.tool)}` : ''}</td><td class="text-xs text-muted">${escapeHtml(m.staffNotes || '-')}</td><td><button type="button" class="btn btn-icon-del edit-only" onclick="deletePlayerMentalLog(${selPlayer.id}, '${m.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="7" class="empty-state">Sin seguimientos de carga mental registrados.</td></tr>`}</tbody></table></div>
      </div>` : `<div class="panel-box empty-state">Agrega jugadores en Plantilla para gestionar carga mental y estrés competitivo.</div>`;
    } else if (activePsySubTab === 'rehab') {
      const injuredList = appState.squad.filter(p => (p.clinicalStatus || 'Óptimo') !== 'Óptimo');
      const ra = selPlayer?.psychology?.rehabAdherence || { adherencePct: 100, mood: 'Motivado', weeklyGoal: '', lastUpdate: TODAY, notes: '' };
      psyBodyHtml = `<div class="panel-box stack-sm">
        <div class="fm-section-title mb-0"><span>Jugadores en Rehabilitación o Seguimiento (${injuredList.length})</span><span class="hint-text">Adherencia psicológica al proceso de recuperación</span></div>
        ${injuredList.length ? `<div class="psy-adherence-grid">${injuredList.map(p => {
          const pr = p.psychology?.rehabAdherence || { adherencePct: 100, mood: 'Estable', weeklyGoal: '' };
          const pct = Math.min(100, Math.max(0, Number(pr.adherencePct) || 0));
          const fillCol = pct >= 80 ? '#059669' : pct >= 50 ? '#d97706' : '#dc2626';
          return `<div class="psy-adherence-card" style="cursor:pointer;" onclick="selectedMedPlayerId=${p.id}; renderAreaMedicaView();">
            <div class="flex-between"><strong>#${p.number} ${escapeHtml(p.name)}</strong>${renderMedStatusBadgeHtml(p.clinicalStatus)}</div>
            <div class="text-xs text-muted">${escapeHtml(p.injuryData?.diagnosis || 'En seguimiento')} · Ánimo: <strong class="text-navy">${escapeHtml(pr.mood || 'Estable')}</strong></div>
            <div><div class="flex-between text-xs mb-xs"><span>Adherencia</span><strong class="tabular">${pct}%</strong></div><div class="psy-meter-track"><div class="psy-meter-fill" style="width:${pct}%; background:${fillCol};"></div></div></div>
            ${pr.weeklyGoal ? `<div class="hint-text">Meta semanal: ${escapeHtml(pr.weeklyGoal)}</div>` : ''}
          </div>`;
        }).join('')}</div>` : `<div class="empty-state" style="padding:12px;">Sin jugadores lesionados actualmente. Puedes igualmente registrar seguimiento de adherencia abajo.</div>`}
      </div>
      ${selPlayer ? `<div class="panel-box stack-md">
        <div class="fm-section-title mb-0"><span>Adherencia a Rehabilitación — #${selPlayer.number} ${escapeHtml(selPlayer.name)}</span><span class="hint-text">Actualizado: ${escapeHtml(ra.lastUpdate || TODAY)}</span></div>
        <div class="form-grid-3">
          <div><label class="field-label">Adherencia al Plan (%)</label><input type="number" min="0" max="100" id="rehabPct" class="input-control tabular" value="${ra.adherencePct ?? 100}" /></div>
          <div><label class="field-label">Estado Anímico en Rehab</label><select id="rehabMood" class="input-control">${['Motivado', 'Estable', 'Ansioso por volver', 'Frustrado', 'Con dudas'].map(m => `<option value="${m}" ${ra.mood === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
          <div><label class="field-label">Objetivo Semanal (visible para jugador)</label><input type="text" id="rehabGoal" class="input-control" value="${escapeHtml(ra.weeklyGoal || '')}" placeholder="Ej. Completar 100% de movilidad sin apurar plazos" /></div>
        </div>
        <div><label class="field-label">Notas Psicológicas de Rehabilitación (Solo CT)</label><textarea id="rehabNotes" class="input-control" rows="2" placeholder="Observaciones sobre confianza, miedo a recaída o adherencia...">${escapeHtml(ra.notes || '')}</textarea></div>
        <div style="display:flex; justify-content:flex-end;"><button type="button" class="btn btn-sm btn-primary edit-only" onclick="savePlayerRehabAdherence(${selPlayer.id})">Guardar Adherencia</button></div>
      </div>` : ''}`;
    } else {
      psyBodyHtml = `<div class="panel-box"><div class="fm-section-title">Protocolo de Instrumentos Validados (Psicología y Bienestar)</div><div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Instrumento</th><th>Qué mide</th><th>Escala original</th><th>Cuándo aplicarlo</th><th>Respaldo clave</th></tr></thead><tbody>${MEDICAL_INSTRUMENTS.map(inst => `<tr><td class="text-navy text-strong">${escapeHtml(inst.name)}</td><td>${escapeHtml(inst.measures)}</td><td class="tabular text-royal">${escapeHtml(inst.scale)}</td><td>${escapeHtml(inst.when)}</td><td class="hint-text">${escapeHtml(inst.ref)}</td></tr>`).join('')}</tbody></table></div></div>`;
    }

    body.innerHTML = `${renderMedPendingSurveysReminderHtml(TODAY)}<div class="med-split-layout">${buildMedSidebar('psychology')}<div class="stack-md">${headerCardHtml}${psyBodyHtml}</div></div>`;
  }
  applyReadOnlyUiState();
}

// ===== MODAL ESTADO CLÍNICO Y PRONÓSTICO =====
function syncMedicalModalFields() { document.getElementById('msInjuryDetailsWrap').style.display = document.getElementById('msStatus').value !== 'Óptimo' ? 'flex' : 'none'; }
document.getElementById('msStatus').addEventListener('change', () => { syncMedicalModalFields(); const st = document.getElementById('msStatus').value; document.getElementById('msSyncAvail').checked = (st === 'Lesión' || st === 'Probable Lesión'); });
document.getElementById('msDaysOut').addEventListener('input', () => { const start = document.getElementById('msStartDate').value || TODAY, days = parseInt(document.getElementById('msDaysOut').value, 10) || 0; if (days > 0) document.getElementById('msReturnDate').value = addDaysToIso(start, days); });
document.getElementById('msStartDate').addEventListener('change', () => { const days = parseInt(document.getElementById('msDaysOut').value, 10) || 0; if (days > 0) document.getElementById('msReturnDate').value = addDaysToIso(document.getElementById('msStartDate').value || TODAY, days); });
function openMedicalStatusModal(playerId = null) {
  if (!requireEditPermission()) return;
  if (!appState.squad.length) return showToast('Primero agrega al menos un jugador en Plantilla');
  const pSel = document.getElementById('msPlayerSelect'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)} (${escapeHtml(p.clinicalStatus || 'Óptimo')})</option>`).join(''); const targetId = playerId || selectedMedPlayerId || appState.squad[0]?.id; if (targetId) pSel.value = targetId;
  const loadSelectedIntoModal = () => { const p = appState.squad.find(x => x.id === Number(pSel.value)); if (!p) return; ensurePlayerMedicalData(p); document.getElementById('msStatus').value = p.clinicalStatus || 'Óptimo'; document.getElementById('msDiagnosis').value = p.injuryData?.diagnosis || ''; document.getElementById('msSeverity').value = p.injuryData?.severity || 'Leve'; document.getElementById('msStartDate').value = p.injuryData?.startDate || TODAY; document.getElementById('msDaysOut').value = p.injuryData?.daysOut || 0; document.getElementById('msReturnDate').value = p.injuryData?.returnDate || ''; document.getElementById('msNotes').value = p.injuryData?.notes || ''; document.getElementById('msSyncAvail').checked = !isPlayerAvailable(p) || p.clinicalStatus === 'Lesión' || p.clinicalStatus === 'Probable Lesión'; syncMedicalModalFields(); };
  pSel.onchange = loadSelectedIntoModal; loadSelectedIntoModal(); openModal('medicalStatusModal');
}
document.getElementById('btnSaveMedicalStatus').addEventListener('click', () => {
  if (!requireEditPermission()) return; const pid = Number(document.getElementById('msPlayerSelect').value), p = appState.squad.find(x => x.id === pid); if (!p) return;
  const status = document.getElementById('msStatus').value, diagnosis = status === 'Óptimo' ? '' : document.getElementById('msDiagnosis').value.trim(), severity = document.getElementById('msSeverity').value, startDate = document.getElementById('msStartDate').value || TODAY, daysOut = status === 'Óptimo' ? 0 : Math.max(0, parseInt(document.getElementById('msDaysOut').value, 10) || 0), returnDate = status === 'Óptimo' ? '' : (document.getElementById('msReturnDate').value || (daysOut ? addDaysToIso(startDate, daysOut) : '')), notes = document.getElementById('msNotes').value.trim(), syncAvail = document.getElementById('msSyncAvail').checked;
  p.clinicalStatus = status; p.injuryData = { diagnosis, severity, startDate, daysOut, returnDate, notes };
  if (status === 'Óptimo') { p.medical.status = 'Apto'; p.medical.lastCheck = TODAY; p.medical.notes = notes || 'Alta médica completa.'; if (p.availability?.reason === 'Lesión') p.availability = { status: 'Disponible', reason: '', until: '', note: '' }; }
  else { p.medical.status = (status === 'Lesión' || status === 'Probable Lesión') ? 'Lesionado' : 'Precaución'; p.medical.lastCheck = startDate; p.medical.notes = diagnosis ? `${status}: ${diagnosis}${notes ? ' • ' + notes : ''}` : notes; if (syncAvail) p.availability = { status: 'No disponible', reason: 'Lesión', until: returnDate, note: diagnosis || status }; }
  p.history.unshift({ date: startDate, type: 'med', category: `Área Médica • ${status}`, summary: status === 'Óptimo' ? 'Alta médica: Estado Óptimo' : `${diagnosis || status}${daysOut ? ` • Pronóstico: ${daysOut} días` : ''}${returnDate ? ` (Regreso: ${returnDate})` : ''}`, note: notes });
  selectedMedPlayerId = p.id; saveState(); closeModal('medicalStatusModal'); updateMedBadge(); renderSquadTable(); if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView(); showToast(`Estado clínico actualizado: ${p.name} (${status})`);
});

// ===== PROGRAMAR TESTS MÉDICOS Y PRUEBAS DE ENTRENAMIENTO =====
function syncScheduleMedTestDefaults() {
  const inst = document.getElementById('smtInstrument').value;
  const proto = MED_TEST_AUTO_PROTOCOL[inst] || MED_TEST_AUTO_PROTOCOL.hooper;
  document.getElementById('smtFrequency').value = proto.frequency;
  document.getElementById('smtTime').value = proto.time;
}
document.getElementById('smtInstrument').addEventListener('change', syncScheduleMedTestDefaults);
function openScheduleMedTestModal(defaultDate = null, defaultTarget = 'ALL', defaultInstrument = null) {
  if (!requireEditPermission()) return;
  const tgt = document.getElementById('smtTarget');
  tgt.innerHTML = `<option value="ALL">Equipo Completo</option>` + appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join('');
  if (defaultTarget && defaultTarget !== 'ALL' && appState.squad.some(p => Number(p.id) === Number(defaultTarget))) {
    tgt.value = String(defaultTarget);
  } else {
    tgt.value = 'ALL';
  }
  const instEl = document.getElementById('smtInstrument');
  if (defaultInstrument && instEl && Array.from(instEl.options).some(o => o.value === defaultInstrument)) {
    instEl.value = defaultInstrument;
  }
  document.getElementById('smtStartDate').value = defaultDate || selectedMedDate || TODAY;
  syncScheduleMedTestDefaults();
  openModal('scheduleMedTestModal');
}
function setMedTestAutoFrequency(instKey, frequency, smtId = null, targetScope = 'ALL') {
  if (!requireEditPermission()) return;
  if (!appState.scheduledMedTests) appState.scheduledMedTests = [];
  const proto = MED_TEST_AUTO_PROTOCOL[instKey] || MED_TEST_AUTO_PROTOCOL.hooper;
  const targetVal = targetScope && targetScope !== 'ALL' ? String(targetScope) : 'ALL';
  const existing = smtId
    ? appState.scheduledMedTests.find(t => t.id === smtId)
    : appState.scheduledMedTests.find(t => t.instrument === instKey && String(t.target) === targetVal);
  let targetItem;
  if (existing) {
    existing.frequency = frequency;
    if (frequency === 'Semanal' || frequency === 'Quincenal' || frequency === 'Mensual') {
      if (isoDayDiff(existing.startDate, TODAY) > 30) existing.startDate = TODAY;
    }
    targetItem = existing;
  } else {
    targetItem = { id: 'smt_' + instKey + '_' + targetVal + '_' + Date.now(), instrument: instKey, frequency, target: targetVal, startDate: TODAY, time: proto.time };
    appState.scheduledMedTests.unshift(targetItem);
  }
  const instName = MEDICAL_INSTRUMENTS.find(i => i.key === instKey)?.name || instKey;
  const nextIso = getNextScheduledDateForItem(targetItem, TODAY);
  const plName = targetItem.target !== 'ALL' ? appState.squad.find(x => Number(x.id) === Number(targetItem.target))?.name : null;
  saveState();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  showToast(`${instName}${plName ? ` (${plName})` : ''}: ${frequency} automático (próx: ${formatShortDateEs(nextIso)})`);
}
function resetMedTestsAutoProtocol() {
  if (!requireEditPermission()) return;
  appState.scheduledMedTests = createDefaultScheduledMedTests();
  saveState();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  showToast('Protocolo automático restaurado (Hooper/TQR/s-RPE Diario • RESTQ-36 Quincenal)');
}
document.getElementById('btnSaveScheduleMedTest').addEventListener('click', () => {
  if (!requireEditPermission()) return; if (!appState.scheduledMedTests) appState.scheduledMedTests = []; const dt = document.getElementById('smtStartDate').value || TODAY;
  const inst = document.getElementById('smtInstrument').value, freq = document.getElementById('smtFrequency').value, target = document.getElementById('smtTarget').value, time = document.getElementById('smtTime').value.trim();
  const existing = appState.scheduledMedTests.find(t => t.instrument === inst && String(t.target) === String(target));
  if (existing) {
    existing.frequency = freq; existing.startDate = dt; existing.time = time || existing.time;
  } else {
    appState.scheduledMedTests.unshift({ id: 'smt_' + Date.now(), instrument: inst, frequency: freq, target, startDate: dt, time });
  }
  selectedMedDate = dt; saveState(); closeModal('scheduleMedTestModal'); if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView(); if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard(); showToast(`Cuestionario configurado (${freq})`);
});
function deleteScheduledMedTest(smtId) { if (!requireEditPermission()) return; appState.scheduledMedTests = (appState.scheduledMedTests || []).filter(t => t.id !== smtId); saveState(); renderAreaMedicaView(); showToast('Cuestionario eliminado'); }

const SPT_PHYSICAL_OPTIONS_HTML = `
  <optgroup label="Pruebas Físicas">
    <option value="Plataformas de Fuerza (CMJ / DJ)">Plataformas de Fuerza — CMJ / Drop Jump (ForceDecks / Hawkin)</option>
    <option value="Perfil Fuerza-Velocidad Horizontal (Sprints 10/20/30m)">Perfil Fuerza-Velocidad Horizontal (Sprints 10 / 20 / 30 m)</option>
    <option value="NordBord (Isquiotibiales)">NordBord — Fuerza Excéntrica Isquiotibiales</option>
    <option value="ForceFrame (Aductores/Abductores 45°/60°)">ForceFrame — Cadera Aductores/Abductores (45° / 60°)</option>
    <option value="Velocidad 30m">Velocidad 30m (seg)</option>
    <option value="Test Yo-Yo">Resistencia — Test Yo-Yo (Nivel)</option>
    <option value="Salto Vertical (CMJ)">Salto Vertical (CMJ) (cm)</option>
    <option value="Agilidad T-Test">Agilidad T-Test (seg)</option>
    <option value="% Grasa Corporal">% Grasa Corporal</option>
    <option value="Personalizada">Otra Prueba Física Personalizada</option>
  </optgroup>`;

const SPT_CLINICAL_OPTIONS_HTML = `
  <optgroup label="Movilidad Clínica y Screening (Solo Cuerpo Técnico)">
    <option value="Tobillo Dorsiflexión (WBLT)">1. Tobillo Dorsiflexión — WBLT Estocada contra Pared</option>
    <option value="Cadera Clínica (RI/RE · Thomas · BKFO)">2. Cadera — Rotaciones RI/RE, Thomas Modificado y BKFO</option>
    <option value="Isquiotibiales Extensibilidad (AKE 90-90 / SLR)">3. Complejo Isquiotibial — AKE (90-90) y SLR</option>
    <option value="Movilidad Torácica (Lumbar Locked Rotation)">4. Movilidad Torácica — Lumbar Locked Rotation T1–T2</option>
  </optgroup>`;

document.getElementById('sptTestSelect').addEventListener('change', e => { document.getElementById('sptCustomWrap').style.display = e.target.value === 'Personalizada' ? 'block' : 'none'; });
function openSchedulePhysicalTestModal(defaultDate = null, defaultTarget = 'ALL', defaultTestName = null, mode = null) {
  if (!requireEditPermission()) return;
  const resolvedMode = mode || (defaultTestName && isStaffOnlyPhysicalTestName(defaultTestName) ? 'clinical' : 'physical');
  const isClinical = resolvedMode === 'clinical';
  const tgt = document.getElementById('sptTarget');
  tgt.innerHTML = `<option value="ALL">Equipo Completo</option>` + appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join('');
  if (defaultTarget && defaultTarget !== 'ALL' && appState.squad.some(p => Number(p.id) === Number(defaultTarget))) {
    tgt.value = String(defaultTarget);
  } else {
    tgt.value = 'ALL';
  }
  const titleEl = document.getElementById('sptModalTitle');
  const lblEl = document.getElementById('sptTestSelectLabel');
  const noticeEl = document.getElementById('sptStaffOnlyNotice');
  if (titleEl) titleEl.textContent = isClinical ? 'Agendar Screening de Movilidad Clínica (Solo Cuerpo Técnico)' : 'Agendar Prueba de Entrenamiento / Física';
  if (lblEl) lblEl.textContent = isClinical ? 'Evaluación Clínica de Movilidad (Solo CT)' : 'Prueba de Entrenamiento / Física';
  if (noticeEl) noticeEl.style.display = isClinical ? 'block' : 'none';

  const selEl = document.getElementById('sptTestSelect');
  selEl.innerHTML = isClinical ? SPT_CLINICAL_OPTIONS_HTML : SPT_PHYSICAL_OPTIONS_HTML;
  const desiredTest = defaultTestName || (isClinical ? 'Tobillo Dorsiflexión (WBLT)' : 'Plataformas de Fuerza (CMJ / DJ)');
  const hasOpt = Array.from(selEl.options).some(o => o.value === desiredTest);
  selEl.value = hasOpt ? desiredTest : selEl.options[0].value;
  document.getElementById('sptCustomWrap').style.display = 'none';
  document.getElementById('sptCustomName').value = '';
  document.getElementById('sptFrequency').value = 'Única vez';
  document.getElementById('sptStartDate').value = defaultDate || selectedMedDate || TODAY;
  document.getElementById('sptTime').value = isClinical ? '09:00 • Sala Kinesiología' : '09:30 • Laboratorio / Cancha';
  document.getElementById('sptEvaluator').value = getActiveUser()?.fullName || 'Franco R. López';
  document.getElementById('sptNotes').value = '';
  openModal('schedulePhysicalTestModal');
}
function setPhysicalTestFrequency(sptId, newFreq) {
  if (!requireEditPermission()) return;
  const item = (appState.scheduledPhysicalTests || []).find(t => t.id === sptId);
  if (!item) return;
  item.frequency = newFreq;
  saveState();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  showToast(`Frecuencia actualizada: ${item.testName} (${newFreq})`);
}
document.getElementById('btnSaveSchedulePhysicalTest').addEventListener('click', () => {
  if (!requireEditPermission()) return; const sel = document.getElementById('sptTestSelect').value, custom = document.getElementById('sptCustomName').value.trim(), testName = sel === 'Personalizada' ? custom : sel; if (!testName) return showToast('Ingresa el nombre de la prueba personalizada');
  if (!appState.scheduledPhysicalTests) appState.scheduledPhysicalTests = []; const dt = document.getElementById('sptStartDate').value || TODAY;
  const staffOnly = isStaffOnlyPhysicalTestName(testName);
  appState.scheduledPhysicalTests.unshift({ id: 'spt_' + Date.now(), testName, staffOnly, frequency: document.getElementById('sptFrequency').value, target: document.getElementById('sptTarget').value, startDate: dt, time: document.getElementById('sptTime').value.trim(), evaluator: document.getElementById('sptEvaluator').value.trim() || 'Prep. Física', notes: document.getElementById('sptNotes').value.trim() });
  selectedMedDate = dt; selectedTrainingDate = dt; saveState(); closeModal('schedulePhysicalTestModal');
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  showToast(`Evaluación agendada: ${testName}${staffOnly ? ' (Solo Cuerpo Técnico)' : ''}`);
});
function deleteScheduledPhysicalTest(sptId) {
  if (!requireEditPermission()) return;
  appState.scheduledPhysicalTests = (appState.scheduledPhysicalTests || []).filter(t => t.id !== sptId);
  saveState();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
  showToast('Prueba eliminada');
}

// ===== MODAL EVALUACIÓN CIENTÍFICA & MENSAJES JUGADOR (DIDÁCTICO PARA JUGADORES) =====
const KID_HOOPER_DEF = [
  { id: 'hpSleep', title: '1. ¿Qué tal dormiste anoche?', help: 'Piensa si dormiste de corrido y amaneciste con ganas, o si te costó dormir.', low: '1 · Dormí súper bien', high: '7 · Dormí muy mal', words: ['', 'Súper bien', 'Muy bien', 'Bien', 'Más o menos', 'Algo mal', 'Mal', 'Muy mal'] },
  { id: 'hpFatigue', title: '2. ¿Qué tan cansado sientes el cuerpo?', help: '¿Piernas livianas y con energía, o pesadas como tras 3 partidos seguidos?', low: '1 · Lleno de energía', high: '7 · Sin pilas', words: ['', 'Lleno de energía', 'Muy bien', 'Con energía', 'Algo cansado', 'Cansado', 'Muy cansado', 'Agotado'] },
  { id: 'hpStress', title: '3. ¿Cómo está tu cabeza hoy?', help: '¿Tranquilo y de buen humor, o preocupado por el colegio, la casa o los partidos?', low: '1 · Súper tranquilo', high: '7 · Muy estresado', words: ['', 'Súper tranquilo', 'Tranquilo', 'Bien', 'Algo tenso', 'Nervioso', 'Estresado', 'Muy estresado'] },
  { id: 'hpDoms', title: '4. ¿Te duelen las piernas o los músculos?', help: 'Fíjate si sientes muslos, gemelos o espalda duros o adoloridos al moverte.', low: '1 · Cero dolor', high: '7 · Me duele mucho', words: ['', 'Cero dolor', 'Casi nada', 'Muy leve', 'Algo apretado', 'Me molesta', 'Me duele', 'Duele mucho'] }
];
const KID_TQR_ZONES = [
  { title: 'Todavía cansado (6 a 12)', hint: 'Me falta descanso · bueno avisarle al profe', cls: 'z-low', items: [[6,'Nada','No me recuperé nada'],[7,'Casi 0','Muy, muy baja'],[8,'Muy baja','Todavía muy cansado'],[9,'Baja','Me falta bastante descanso'],[10,'Poca','Apenas recuperé'],[11,'Algo baja','Piernas algo pesadas'],[12,'Casi listo','Falta poquito']] },
  { title: 'Bien recuperado (13 a 16 — meta desde 13)', hint: 'Ya estoy listo para entrenar bien', cls: 'z-good', items: [[13,'Listo','Recuperación razonable · listo'],[14,'Bien','Me siento bien para entrenar'],[15,'Buena','Buena recuperación'],[16,'Muy bien','Bastante buena recuperación']] },
  { title: 'Al 100% — Batería llena (17 a 20)', hint: '¡Me siento nuevo y con toda la energía!', cls: 'z-dark', items: [[17,'Súper','Muy buena recuperación'],[18,'Excelente','Excelente · piernas frescas'],[19,'Casi 100%','Muy, muy buena'],[20,'Al 100%','¡Batería al máximo!']] }
];
const KID_BORG_DEF = [
  { v: 0, l: 'Descanso', h: 'No hice esfuerzo', c: '#10b981' },
  { v: 1, l: 'Muy fácil', h: 'Casi no me cansé', c: '#10b981' },
  { v: 2, l: 'Fácil', h: 'Podía hablar tranquilo', c: '#22c55e' },
  { v: 3, l: 'Suave / Medio', h: 'Empecé a sudar un poco', c: '#84cc16' },
  { v: 4, l: 'Un poco duro', h: 'Ya costaba un poquito', c: '#eab308' },
  { v: 5, l: 'Duro', h: 'Me cansé bastante', c: '#f59e0b' },
  { v: 6, l: 'Bastante duro', h: 'Costó seguir el ritmo', c: '#f97316' },
  { v: 7, l: 'Muy duro', h: 'Me costaba hablar corriendo', c: '#ea580c' },
  { v: 8, l: 'Súper duro', h: 'Piernas muy pesadas', c: '#ef4444' },
  { v: 9, l: 'Casi al límite', h: 'A punto de no dar más', c: '#dc2626' },
  { v: 10, l: 'Máximo total', h: '¡El esfuerzo más fuerte!', c: '#991b1b' }
];
const KID_RESTQ_WORDS = ['Nunca', 'Casi nunca', 'Pocas veces', 'A veces', 'Seguido', 'Muy seguido', 'Siempre'];
const KID_RESTQ_STRESS = [
  ['¿Te sentiste agobiado o sin ganas?', 'Como cuando tienes muchas cosas encima y todo te pesa.'],
  ['¿Te sentiste enojado, triste o frustrado?', 'Por algo del fútbol, del colegio o de tu día.'],
  ['¿Tuviste roces o problemas con otros?', 'Discusiones o mala onda con compañeros, amigos o familia.'],
  ['¿Sentiste mucha presión o nervios?', 'Sentir que tienes que hacerlo perfecto o miedo a equivocarte.'],
  ['¿Te sentiste muy cansado o sin fuerzas?', 'Cansancio acumulado de entrenar, estudiar y moverte.'],
  ['¿Sentiste molestias o el cuerpo sin pila?', 'Dolores musculares, tirones o sentirte lento en la cancha.']
];
const KID_RESTQ_RECOV = [
  ['¿Sentiste que jugaste o entrenaste bien?', 'Salir contento de la cancha y notar que estás mejorando.'],
  ['¿Lo pasaste bien con amigos o familia?', 'Reírte, compartir y desconectarte un rato del fútbol.'],
  ['¿Sentiste el cuerpo fresco y recuperado?', 'Comer bien, elongar, descansar y sentirte ágil.'],
  ['¿Estuviste de buen humor y contento?', 'Sentirte feliz, motivado y con buena energía.'],
  ['¿Dormiste profundo y descansaste bien?', 'Dormir tus horas completas y despertar con ganas.'],
  ['¿Pudiste concentrarte y calmarte bien?', 'Mantener la cabeza fría cuando algo sale mal y seguir intentando.']
];
let kidRestqActiveTab = 'stress';

function kidFaceSvgHtml(lvl) {
  const c = lvl === 'great' ? '#34d399' : lvl === 'mid' ? '#fbbf24' : '#fb7185';
  const bg = lvl === 'great' ? 'rgba(52,211,153,0.18)' : lvl === 'mid' ? 'rgba(251,191,36,0.18)' : 'rgba(251,113,133,0.18)';
  const mouth = lvl === 'great'
    ? `<circle cx="17" cy="20" r="2.6" fill="${c}"/><circle cx="31" cy="20" r="2.6" fill="${c}"/><path d="M15 28.5C17.2 33 20.5 34.8 24 34.8C27.5 34.8 30.8 33 33 28.5" stroke="${c}" stroke-width="2.8" stroke-linecap="round"/>`
    : lvl === 'mid'
      ? `<circle cx="17" cy="20" r="2.5" fill="${c}"/><circle cx="31" cy="20" r="2.5" fill="${c}"/><line x1="16.5" y1="31" x2="31.5" y2="31" stroke="${c}" stroke-width="2.8" stroke-linecap="round"/>`
      : `<path d="M14.5 18.5L19.5 21.5M33.5 18.5L28.5 21.5" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="22.5" r="2" fill="${c}"/><circle cx="31" cy="22.5" r="2" fill="${c}"/><path d="M16 33.5C18.4 29.8 21.2 28.6 24 28.6C26.8 28.6 29.6 29.8 32 33.5" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
  return `<svg width="46" height="46" viewBox="0 0 48 48" fill="none" style="flex-shrink:0;"><circle cx="24" cy="24" r="21" fill="${bg}" stroke="${c}" stroke-width="2.5"/>${mouth}</svg>`;
}
function kidBatterySvgHtml(score) {
  const pct = Math.max(4, Math.min(100, Math.round(((score - 6) / 14) * 100)));
  const c = score >= 17 ? '#34d399' : score >= 13 ? '#f3d27a' : '#fb7185';
  const fillW = Math.round((pct / 100) * 62);
  return `<svg width="86" height="44" viewBox="0 0 86 44" fill="none" style="flex-shrink:0;"><rect x="3" y="6" width="72" height="32" rx="8" stroke="rgba(255,255,255,0.28)" stroke-width="2.2" fill="rgba(255,255,255,0.06)"/><rect x="77" y="15" width="6" height="14" rx="2.5" fill="rgba(255,255,255,0.35)"/><rect x="8" y="11" width="${fillW}" height="22" rx="4.5" fill="${c}"/><line x1="39" y1="8" x2="39" y2="36" stroke="rgba(11,13,17,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/><text x="39" y="26" text-anchor="middle" fill="#0B0D11" font-size="11" font-weight="800" font-family="monospace">${pct}%</text></svg>`;
}
function kidGaugeSvgHtml(rpe) {
  const deg = -90 + (rpe / 10) * 180;
  const c = rpe <= 3 ? '#34d399' : rpe <= 6 ? '#fbbf24' : '#fb7185';
  const off = 101 - (rpe / 10) * 101;
  return `<svg width="82" height="48" viewBox="0 0 84 50" fill="none" style="flex-shrink:0;"><path d="M10 42 A32 32 0 0 1 74 42" stroke="rgba(255,255,255,0.16)" stroke-width="7" stroke-linecap="round"/><path d="M10 42 A32 32 0 0 1 74 42" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="101" stroke-dashoffset="${off}"/><g transform="translate(42,42) rotate(${deg})"><line x1="0" y1="0" x2="0" y2="-24" stroke="#f3d27a" stroke-width="2.8" stroke-linecap="round"/><circle cx="0" cy="0" r="4" fill="#f3d27a"/></g></svg>`;
}
function kidBalanceSvgHtml(stAvg, rcAvg) {
  const diff = Math.max(-3, Math.min(3, rcAvg - stAvg));
  const tilt = Math.round(diff * 5);
  const c = rcAvg >= stAvg ? '#34d399' : '#fbbf24';
  return `<svg width="84" height="46" viewBox="0 0 86 48" fill="none" style="flex-shrink:0;"><line x1="43" y1="14" x2="43" y2="41" stroke="rgba(255,255,255,0.35)" stroke-width="2.4" stroke-linecap="round"/><line x1="29" y1="41" x2="57" y2="41" stroke="rgba(255,255,255,0.35)" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(43,18) rotate(${tilt})"><line x1="-28" y1="0" x2="28" y2="0" stroke="#f3d27a" stroke-width="2.8" stroke-linecap="round"/><circle cx="-25" cy="7" r="6.5" fill="rgba(251,113,133,0.28)" stroke="#fb7185" stroke-width="2"/><circle cx="25" cy="7" r="6.5" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="2"/></g><circle cx="43" cy="18" r="3.2" fill="${c}"/></svg>`;
}

function setKidMedVal(inputId, val, groupSelector) {
  const inp = document.getElementById(inputId);
  if (inp) inp.value = val;
  if (groupSelector) {
    document.querySelectorAll(groupSelector).forEach(btn => {
      btn.classList.toggle('is-active', String(btn.dataset.val) === String(val));
    });
  }
  const lbl = document.getElementById('kidVal_' + inputId);
  if (lbl) {
    const def = KID_HOOPER_DEF.find(x => x.id === inputId);
    if (def) lbl.textContent = `${val} · ${def.words[val] || ''}`;
  }
  updateMedTestLivePreview();
}
function stepKidSrpeMinutes(delta) {
  const inp = document.getElementById('rpMinutes');
  if (!inp) return;
  const next = Math.min(180, Math.max(15, (Number(inp.value) || 75) + delta));
  setKidMedVal('rpMinutes', next, '[data-kid-min]');
  const lbl = document.getElementById('kidMinVal');
  if (lbl) lbl.textContent = `${next} min`;
}
function setKidRestqVal(kind, idx, val) {
  const cls = kind === 'stress' ? '.rq-stress-inp' : '.rq-recov-inp';
  const inputs = document.querySelectorAll(cls);
  if (inputs[idx]) inputs[idx].value = val;
  document.querySelectorAll(`[data-kid-rq="${kind}_${idx}"]`).forEach(btn => {
    btn.classList.toggle('is-active', Number(btn.dataset.val) === Number(val));
  });
  const lbl = document.getElementById(`kidRqLbl_${kind}_${idx}`);
  if (lbl) lbl.textContent = `${val} · ${KID_RESTQ_WORDS[val]}`;
  updateMedTestLivePreview();
}
function switchKidRestqTab(tab) {
  kidRestqActiveTab = tab;
  document.getElementById('kidRqPanelStress')?.style && (document.getElementById('kidRqPanelStress').style.display = tab === 'stress' ? 'flex' : 'none');
  document.getElementById('kidRqPanelRecov')?.style && (document.getElementById('kidRqPanelRecov').style.display = tab === 'recovery' ? 'flex' : 'none');
  document.getElementById('kidRqTabStress')?.classList.toggle('is-active', tab === 'stress');
  document.getElementById('kidRqTabRecov')?.classList.toggle('is-active', tab === 'recovery');
}

function updateMedTestLivePreview() {
  const inst = activeMedTestCtx.instrument, prev = document.getElementById('mtLiveScorePreview');
  const isKid = isPlayerUser();
  if (inst === 'hooper') {
    const s = Number(document.getElementById('hpSleep')?.value) || 1, f = Number(document.getElementById('hpFatigue')?.value) || 1, st = Number(document.getElementById('hpStress')?.value) || 1, d = Number(document.getElementById('hpDoms')?.value) || 1, sum = s + f + st + d;
    if (isKid) {
      const mood = sum >= 18 ? 'low' : sum >= 13 ? 'mid' : 'great';
      const msg = sum >= 18 ? 'Muy cansado o con dolor · le avisamos al profe' : sum >= 13 ? 'Un poco cansado · te vamos a cuidar hoy' : '¡Súper bien! Listo para entrenar';
      const col = sum >= 18 ? '#fda4af' : sum >= 13 ? '#fcd34d' : '#6ee7b7';
      prev.innerHTML = `<div class="kid-test-hero">${kidFaceSvgHtml(mood)}<div class="kid-hero-copy"><div class="kid-hero-kicker">Tu estado de hoy (Índice de Hooper)</div><div class="kid-hero-msg" style="color:${col};">${msg}</div></div><div><div class="kid-hero-score">${sum}</div><div class="kid-hero-sub">de 28</div></div></div>`;
    } else {
      prev.innerHTML = `<div class="flex-between"><span>Suma Índice de Hooper: <strong class="mono">${sum} / 28</strong></span><span class="${sum >= 18 ? 'text-danger' : sum >= 13 ? 'text-gold' : 'text-success'}">${sum >= 18 ? 'Alerta de fatiga / sobrecarga' : sum >= 13 ? 'Precaución: vigilar carga' : 'Bienestar óptimo pre-entreno'}</span></div>`;
    }
  } else if (inst === 'tqr') {
    const sc = Number(document.getElementById('tqScore')?.value) || 6, ok = sc >= 13;
    if (isKid) {
      const flat = KID_TQR_ZONES.flatMap(z => z.items);
      const found = flat.find(x => x[0] === sc) || [sc, '', ''];
      const col = sc >= 17 ? '#6ee7b7' : sc >= 13 ? '#f3d27a' : '#fda4af';
      prev.innerHTML = `<div class="kid-test-hero">${kidBatterySvgHtml(sc)}<div class="kid-hero-copy"><div class="kid-hero-kicker">Tu batería de recuperación · Nivel ${sc}/20</div><div class="kid-hero-msg" style="color:${col};">${escapeHtml(found[2])}</div></div></div>`;
    } else {
      prev.innerHTML = `<div class="flex-between"><span>Puntaje TQR: <strong class="mono">${sc} / 20</strong></span><span class="${ok ? 'text-success' : 'text-danger'}">${ok ? 'Recuperación adecuada (13+)' : 'Recuperación insuficiente (<13)'}</span></div>`;
    }
  } else if (inst === 'srpe') {
    const rpe = Number(document.getElementById('rpScale')?.value) || 0, min = Number(document.getElementById('rpMinutes')?.value) || 0, ua = Math.round(rpe * min);
    if (isKid) {
      const b = KID_BORG_DEF.find(x => x.v === Math.round(rpe)) || KID_BORG_DEF[5];
      const minLbl = document.getElementById('kidMinVal');
      if (minLbl) minLbl.textContent = `${min} min`;
      prev.innerHTML = `<div class="kid-test-hero">${kidGaugeSvgHtml(rpe)}<div class="kid-hero-copy"><div class="kid-hero-kicker">Esfuerzo ${rpe}/10 · ${min} minutos</div><div class="kid-hero-msg">${escapeHtml(b.l)} — ${escapeHtml(b.h)}</div><div class="kid-hero-sub">Carga total: ${ua} UA</div></div></div>`;
    } else {
      prev.innerHTML = `<div class="flex-between"><span>Carga Interna (CR-10 × min): <strong class="mono text-royal">${ua} UA</strong></span><span class="hint-text">Borg ${rpe}/10 durante ${min} min</span></div>`;
    }
  } else if (inst === 'restq36') {
    const stVals = Array.from(document.querySelectorAll('.rq-stress-inp')).map(i => Number(i.value) || 0), rcVals = Array.from(document.querySelectorAll('.rq-recov-inp')).map(i => Number(i.value) || 0), stAvg = (stVals.reduce((a, b) => a + b, 0) / (stVals.length || 1)).toFixed(2), rcAvg = (rcVals.reduce((a, b) => a + b, 0) / (rcVals.length || 1)).toFixed(2), bal = (rcAvg - stAvg).toFixed(2);
    if (isKid) {
      const bNum = Number(bal);
      const col = bNum >= 1 ? '#6ee7b7' : bNum >= 0 ? '#f3d27a' : '#fda4af';
      const msg = bNum >= 1 ? '¡Muy buen equilibrio esta semana!' : bNum >= 0 ? 'Equilibrado · sigue descansando bien' : 'Semana pesada · bueno avisarle al profe';
      prev.innerHTML = `<div class="kid-test-hero">${kidBalanceSvgHtml(Number(stAvg), Number(rcAvg))}<div class="kid-hero-copy"><div class="kid-hero-kicker">Balanza de tu semana</div><div class="kid-hero-msg" style="color:${col};">${msg}</div><div class="kid-hero-sub">Desgaste ${stAvg} · Recarga ${rcAvg} · Bal. ${bNum >= 0 ? '+' : ''}${bal}</div></div></div>`;
    } else {
      prev.innerHTML = `<div class="flex-between"><span>Estrés: <strong class="mono text-danger">${stAvg}/6</strong> • Recuperación: <strong class="mono text-success">${rcAvg}/6</strong></span><span>Balance: <strong class="mono ${bal >= 0 ? 'text-success' : 'text-danger'}">${bal > 0 ? '+' : ''}${bal}</strong></span></div>`;
    }
  }
}

function openMedicalTestModal(instrument, playerId = null, defaultDate = null) {
  if (isReadOnlyUser() && !isPlayerUser()) return requireEditPermission();
  if (!appState.squad.length) return showToast('Primero agrega al menos un jugador en Plantilla');
  const loggedP = isPlayerUser() ? getLoggedPlayer() : null;
  const targetDate = defaultDate || selectedMedDate || TODAY;
  const existingEntry = loggedP ? getPlayerTestEntryOnDate(loggedP, instrument, targetDate) : null;
  const isReadOnlyPlayer = Boolean(loggedP && existingEntry);

  if (loggedP && !isReadOnlyPlayer && instrument === 'srpe') {
    const trSt = getPlayerTrainingStatusForDate(loggedP, targetDate);
    if (!trSt.canAnswerPostTraining) {
      showToast(trSt.missingReasons.length
        ? `Test Post-Entreno bloqueado · Falta completar: ${trSt.missingReasons.join(' · ')}.`
        : 'Completa tus entrenamientos y sesiones de kinesiología del día para habilitar el Test Post-Entreno (s-RPE).');
      if (trSt.primaryUnlockAction === 'kinesio') {
        document.getElementById('playerDayAgendaBox')?.scrollIntoView({ behavior: 'smooth' });
      } else if (typeof switchPlayerCardTab === 'function') {
        switchPlayerCardTab('training');
      }
      return;
    }
  }

  activeMedTestCtx = { instrument, readOnly: isReadOnlyPlayer };
  const pSel = document.getElementById('mtPlayerSelect'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join(''); pSel.value = loggedP ? loggedP.id : (playerId || selectedMedPlayerId || appState.squad[0]?.id); pSel.disabled = Boolean(loggedP);
  const dateEl = document.getElementById('mtDate');
  const timeEl = document.getElementById('mtTime');
  dateEl.value = targetDate;
  dateEl.disabled = isReadOnlyPlayer;
  const meta = MEDICAL_INSTRUMENTS.find(i => i.key === instrument) || MEDICAL_INSTRUMENTS[0];
  const kidTitles = { hooper: '¿Cómo dormiste y llegas hoy?', tqr: '¿Qué tan recargado estás?', srpe: '¿Qué tan duro estuvo hoy?', restq36: '¿Cómo estuvo tu semana?' };
  document.getElementById('mtModalTitle').textContent = loggedP ? kidTitles[instrument] || meta.name : meta.name;
  document.getElementById('mtInstrumentBadge').textContent = isReadOnlyPlayer ? '🔒 Solo lectura' : (loggedP ? meta.name : meta.scale);
  timeEl.value = (isReadOnlyPlayer && existingEntry?.time) ? existingEntry.time : (instrument === 'hooper' ? '09:00 (~30m pre)' : instrument === 'tqr' ? '08:45 (1ra sesión)' : instrument === 'srpe' ? '11:30 (~20m post)' : 'Control');
  timeEl.disabled = isReadOnlyPlayer;
  const saveBtn = document.getElementById('btnSaveMedicalTest');
  if (saveBtn) {
    saveBtn.style.display = isReadOnlyPlayer ? 'none' : '';
    saveBtn.textContent = loggedP ? 'Enviar mis respuestas al Profe' : 'Guardar Evaluación';
  }

  const body = document.getElementById('mtFormBody');
  const lockBannerHtml = isReadOnlyPlayer
    ? `<div class="kid-test-intro" style="background:#ecfdf5; border-color:#a7f3d0; color:#065f46;"><strong>🔒 Test enviado · Solo lectura (no modificable).</strong> Puedes revisar tus respuestas, pero ya no se pueden cambiar.</div>`
    : '';
  const disAttr = isReadOnlyPlayer ? 'disabled' : '';

  if (loggedP) {
    if (instrument === 'hooper') {
      const vals = {
        hpSleep: existingEntry?.sleep ?? 2,
        hpFatigue: existingEntry?.fatigue ?? 2,
        hpStress: existingEntry?.stress ?? 2,
        hpDoms: existingEntry?.doms ?? 2,
      };
      body.innerHTML = `${lockBannerHtml || '<div class="kid-test-intro">Responde estas 4 preguntas rápidas en la mañana antes de entrenar. Una vez enviado, tus respuestas quedan fijas.</div>'}
        <div class="stack-sm">${KID_HOOPER_DEF.map(item => {
          const curVal = vals[item.id] ?? 2;
          return `
          <div class="kid-q-card">
            <input type="hidden" id="${item.id}" value="${curVal}" />
            <div class="kid-q-head">
              <div style="flex:1; min-width:0;">
                <div class="flex-between" style="gap:8px;"><span class="kid-q-title">${escapeHtml(item.title)}</span><span class="kid-q-val text-gold" id="kidVal_${item.id}">${curVal} · ${escapeHtml(item.words[curVal] || '')}</span></div>
                <div class="kid-q-help">${escapeHtml(item.help)}</div>
              </div>
            </div>
            <div class="kid-scale-7">${[1,2,3,4,5,6,7].map(n => {
              const z = n <= 2 ? 'z-good' : n <= 4 ? 'z-mid' : 'z-low';
              return `<button type="button" ${disAttr} class="kid-scale-btn ${z} ${n === curVal ? 'is-active' : ''}" data-kid-${item.id}="1" data-val="${n}" onclick="setKidMedVal('${item.id}', ${n}, '[data-kid-${item.id}]')">${n}</button>`;
            }).join('')}</div>
            <div class="kid-scale-ends"><span style="color:#047857;">${escapeHtml(item.low)}</span><span style="color:#be123c;">${escapeHtml(item.high)}</span></div>
          </div>`;
        }).join('')}</div>`;
    } else if (instrument === 'tqr') {
      const curScore = existingEntry?.score ?? 15;
      body.innerHTML = `${lockBannerHtml || '<div class="kid-test-intro">Imagina que tu cuerpo es una batería. Elige cuánta energía recuperaste desde el último entrenamiento o partido (una vez enviado no es modificable).</div>'}
        <input type="hidden" id="tqScore" value="${curScore}" />
        <div class="stack-sm">${KID_TQR_ZONES.map(z => `
          <div class="kid-q-card">
            <div><div class="kid-q-title">${escapeHtml(z.title)}</div><div class="kid-q-help">${escapeHtml(z.hint)}</div></div>
            <div class="kid-tqr-grid">${z.items.map(([v, shortLbl]) => `<button type="button" ${disAttr} class="kid-tqr-btn kid-scale-btn ${z.cls} ${v === curScore ? 'is-active' : ''}" data-kid-tqr="1" data-val="${v}" onclick="setKidMedVal('tqScore', ${v}, '[data-kid-tqr]')"><span class="num">${v}</span><span class="lbl">${escapeHtml(shortLbl)}</span></button>`).join('')}</div>
          </div>`).join('')}</div>`;
    } else if (instrument === 'srpe') {
      const curMin = existingEntry?.minutes ?? 75;
      const curRpe = existingEntry?.rpe ?? 5;
      body.innerHTML = `${lockBannerHtml || '<div class="kid-test-intro">Cuéntanos cuántos minutos duró la sesión y qué tan difícil se sintió para ti al terminar (una vez enviado no es modificable).</div>'}
        <input type="hidden" id="rpScale" value="${curRpe}" />
        <input type="hidden" id="rpMinutes" value="${curMin}" />
        <div class="kid-q-card">
          <div class="flex-between"><div><div class="kid-q-title">1. ¿Cuántos minutos entrenaste o jugaste?</div><div class="kid-q-help">Cuenta desde el calentamiento hasta que terminó la práctica.</div></div><span class="kid-q-val text-gold" id="kidMinVal">${curMin} min</span></div>
          <div class="kid-min-bar">
            <button type="button" ${disAttr} class="kid-min-btn" onclick="stepKidSrpeMinutes(-5)">−5'</button>
            ${[45,60,75,90].map(m => `<button type="button" ${disAttr} class="kid-min-btn ${m === curMin ? 'is-active' : ''}" data-kid-min="1" data-val="${m}" onclick="setKidMedVal('rpMinutes', ${m}, '[data-kid-min]')">${m}'</button>`).join('')}
            <button type="button" ${disAttr} class="kid-min-btn" onclick="stepKidSrpeMinutes(5)">+5'</button>
          </div>
        </div>
        <div class="kid-q-card">
          <div><div class="kid-q-title">2. ¿Qué tan duro se sintió? (0 a 10)</div><div class="kid-q-help">Elige la frase que mejor describe cómo terminaste.</div></div>
          <div class="kid-borg-list">${KID_BORG_DEF.map(b => `
            <button type="button" ${disAttr} class="kid-borg-btn ${b.v === curRpe ? 'is-active' : ''}" data-kid-rpe="1" data-val="${b.v}" onclick="setKidMedVal('rpScale', ${b.v}, '[data-kid-rpe]')">
              <span class="kid-borg-num">${b.v}</span>
              <div style="flex:1; min-width:0;">
                <div style="font-size:12.5px; font-weight:700;">${escapeHtml(b.l)}</div>
                <div style="font-size:11px; opacity:0.8;">${escapeHtml(b.h)}</div>
                <div class="kid-borg-bar"><div style="width:${Math.max(8, b.v * 10)}%; background:${b.c};"></div></div>
              </div>
            </button>`).join('')}</div>
        </div>`;
    } else if (instrument === 'restq36') {
      kidRestqActiveTab = 'stress';
      const stArr = Array.isArray(existingEntry?.stVals) && existingEntry.stVals.length === 6 ? existingEntry.stVals : null;
      const rcArr = Array.isArray(existingEntry?.rcVals) && existingEntry.rcVals.length === 6 ? existingEntry.rcVals : null;
      const renderRqItems = (list, kind, defVal, savedArr) => list.map(([q, help], idx) => {
        const curV = savedArr ? Math.round(Number(savedArr[idx]) || 0) : defVal;
        return `
        <div class="kid-q-card">
          <input type="hidden" class="${kind === 'stress' ? 'rq-stress-inp' : 'rq-recov-inp'}" value="${curV}" />
          <div class="flex-between" style="gap:8px; align-items:flex-start;">
            <div><div class="kid-q-title">${idx + 1}. ${escapeHtml(q)}</div><div class="kid-q-help">${escapeHtml(help)}</div></div>
            <span class="kid-q-val text-gold" id="kidRqLbl_${kind}_${idx}">${curV} · ${KID_RESTQ_WORDS[curV] || ''}</span>
          </div>
          <div class="kid-scale-7">${[0,1,2,3,4,5,6].map(n => {
            const z = kind === 'stress' ? (n <= 2 ? 'z-good' : n <= 4 ? 'z-mid' : 'z-low') : (n >= 4 ? 'z-good' : n >= 2 ? 'z-mid' : 'z-low');
            return `<button type="button" ${disAttr} class="kid-scale-btn ${z} ${n === curV ? 'is-active' : ''}" data-kid-rq="${kind}_${idx}" data-val="${n}" onclick="setKidRestqVal('${kind}', ${idx}, ${n})">${n}</button>`;
          }).join('')}</div>
          <div class="kid-scale-ends"><span>0 · Nunca</span><span>3 · A veces</span><span>6 · Siempre</span></div>
        </div>`;
      }).join('');
      body.innerHTML = `${lockBannerHtml || '<div class="kid-test-intro">Piensa en los <strong>últimos 3 días</strong> (fútbol, colegio y casa) y marca cuántas veces te pasó cada cosa.</div>'}
        <div class="kid-tabs">
          <button type="button" id="kidRqTabStress" class="kid-tab-btn is-active" onclick="switchKidRestqTab('stress')">1. Desgaste y presión (6)</button>
          <button type="button" id="kidRqTabRecov" class="kid-tab-btn" onclick="switchKidRestqTab('recovery')">2. Cosas buenas (6)</button>
        </div>
        <div id="kidRqPanelStress" class="stack-sm">${renderRqItems(KID_RESTQ_STRESS, 'stress', 1, stArr)}<button type="button" class="btn btn-full" onclick="switchKidRestqTab('recovery')">Seguir con Parte 2: Cosas buenas &rarr;</button></div>
        <div id="kidRqPanelRecov" class="stack-sm" style="display:none;">${renderRqItems(KID_RESTQ_RECOV, 'recovery', 4, rcArr)}</div>`;
    }
  } else {
    if (instrument === 'hooper') body.innerHTML = `<div class="hint-text">Escala 1 a 7 por ítem (1 = muy bueno / sin molestia, 7 = muy malo / extremo).</div><div class="form-grid-2"><div><label class="field-label">Calidad de Sueño (1–7)</label><input type="number" id="hpSleep" class="input-control tabular" min="1" max="7" value="2" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Fatiga Percibida (1–7)</label><input type="number" id="hpFatigue" class="input-control tabular" min="1" max="7" value="3" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Nivel de Estrés (1–7)</label><input type="number" id="hpStress" class="input-control tabular" min="1" max="7" value="2" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Dolor Muscular / DOMS (1–7)</label><input type="number" id="hpDoms" class="input-control tabular" min="1" max="7" value="3" oninput="updateMedTestLivePreview()" /></div></div>`;
    else if (instrument === 'tqr') body.innerHTML = `<div class="hint-text">Escala Total Quality Recovery (6 = sin recuperación, 13 = recuperación razonable, 20 = recuperación máxima).</div><div><label class="field-label">Puntaje TQR (6–20)</label><input type="number" id="tqScore" class="input-control tabular" min="6" max="20" value="15" oninput="updateMedTestLivePreview()" /></div>`;
    else if (instrument === 'srpe') body.innerHTML = `<div class="hint-text">Borg CR-10 modificada (0 = reposo, 10 = esfuerzo máximo) multiplicada por duración en minutos.</div><div class="form-grid-2"><div><label class="field-label">Intensidad RPE CR-10 (0–10)</label><input type="number" step="0.5" id="rpScale" class="input-control tabular" min="0" max="10" value="6" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Duración de Sesión / Partido (min)</label><input type="number" id="rpMinutes" class="input-control tabular" min="1" max="180" value="75" oninput="updateMedTestLivePreview()" /></div></div>`;
    else if (instrument === 'restq36') body.innerHTML = `<div class="hint-text">Evalúa las 12 escalas del RESTQ-Sport-36 en escala 0 (nunca) a 6 (siempre).</div><div class="restq-grid"><div class="restq-col"><div class="fm-section-title mb-0 text-danger">6 Escalas de Estrés (0–6)</div>${RESTQ_SCALES.stress.map(lbl => `<div class="scale-input-row"><span>${escapeHtml(lbl)}</span><input type="number" step="0.5" min="0" max="6" value="2" class="input-control tabular rq-stress-inp" oninput="updateMedTestLivePreview()" /></div>`).join('')}</div><div class="restq-col"><div class="fm-section-title mb-0 text-success">6 Escalas de Recuperación (0–6)</div>${RESTQ_SCALES.recovery.map(lbl => `<div class="scale-input-row"><span>${escapeHtml(lbl)}</span><input type="number" step="0.5" min="0" max="6" value="4" class="input-control tabular rq-recov-inp" oninput="updateMedTestLivePreview()" /></div>`).join('')}</div></div>`;
  }
  updateMedTestLivePreview(); openModal('medicalTestModal');
}
document.getElementById('btnSaveMedicalTest').addEventListener('click', () => {
  if (isReadOnlyUser() && !isPlayerUser()) return requireEditPermission();
  const loggedP = isPlayerUser() ? getLoggedPlayer() : null, pid = loggedP ? loggedP.id : Number(document.getElementById('mtPlayerSelect').value), p = appState.squad.find(x => x.id === pid); if (!p) return; ensurePlayerMedicalData(p);
  const inst = activeMedTestCtx.instrument, date = document.getElementById('mtDate').value || TODAY, time = document.getElementById('mtTime').value.trim(); let summaryText = '';
  if (loggedP) {
    if (activeMedTestCtx.readOnly || hasPlayerAnsweredTestOnDate(loggedP, inst, date)) {
      closeModal('medicalTestModal');
      return showToast('Este test ya fue enviado y no se puede modificar.');
    }
    if (inst === 'srpe' && !getPlayerTrainingStatusForDate(loggedP, date).canAnswerPostTraining) {
      closeModal('medicalTestModal');
      return showToast('Completa tus entrenamientos del día antes de enviar el Test Post-Entreno.');
    }
  }
  if (inst === 'hooper') { const sleep = Math.min(7, Math.max(1, Number(document.getElementById('hpSleep').value) || 1)), fatigue = Math.min(7, Math.max(1, Number(document.getElementById('hpFatigue').value) || 1)), stress = Math.min(7, Math.max(1, Number(document.getElementById('hpStress').value) || 1)), doms = Math.min(7, Math.max(1, Number(document.getElementById('hpDoms').value) || 1)), total = sleep + fatigue + stress + doms; summaryText = `Índice de Hooper: ${total}/28 (Sueño:${sleep} Fatiga:${fatigue} Estrés:${stress} DOMS:${doms})`; p.medicalAssessments.hooper.unshift({ id: 'hp_' + Date.now(), date, time, sleep, fatigue, stress, doms, total }); p.history.unshift({ date, type: 'med', category: 'Índice de Hooper', summary: summaryText, note: time }); }
  else if (inst === 'tqr') { const score = Math.min(20, Math.max(6, Number(document.getElementById('tqScore').value) || 6)); summaryText = `TQR: ${score}/20 (${score >= 13 ? 'Adecuada' : 'Insuficiente'})`; p.medicalAssessments.tqr.unshift({ id: 'tq_' + Date.now(), date, time, score }); p.history.unshift({ date, type: 'med', category: 'TQR (Recuperación)', summary: summaryText, note: time }); }
  else if (inst === 'srpe') { const rpe = Math.min(10, Math.max(0, Number(document.getElementById('rpScale').value) || 0)), minutes = Math.max(1, Number(document.getElementById('rpMinutes').value) || 60), ua = Math.round(rpe * minutes); summaryText = `s-RPE: ${ua} UA (CR-10: ${rpe} × ${minutes} min)`; p.medicalAssessments.srpe.unshift({ id: 'rp_' + Date.now(), date, time, rpe, minutes, ua }); p.history.unshift({ date, type: 'test', category: 'Carga Interna s-RPE', summary: summaryText, note: time }); }
  else if (inst === 'restq36') { const stVals = Array.from(document.querySelectorAll('.rq-stress-inp')).map(i => Math.min(6, Math.max(0, Number(i.value) || 0))), rcVals = Array.from(document.querySelectorAll('.rq-recov-inp')).map(i => Math.min(6, Math.max(0, Number(i.value) || 0))), stressAvg = Number((stVals.reduce((a, b) => a + b, 0) / stVals.length).toFixed(2)), recoveryAvg = Number((rcVals.reduce((a, b) => a + b, 0) / rcVals.length).toFixed(2)), balance = Number((recoveryAvg - stressAvg).toFixed(2)); summaryText = `RESTQ-Sport-36 — Estrés: ${stressAvg}/6 • Recup: ${recoveryAvg}/6 • Balance: ${balance > 0 ? '+' : ''}${balance}`; p.medicalAssessments.restq36.unshift({ id: 'rq_' + Date.now(), date, time, stressAvg, recoveryAvg, balance, stVals, rcVals }); p.history.unshift({ date, type: 'med', category: 'RESTQ-Sport-36', summary: summaryText, note: time }); }
  selectedMedPlayerId = p.id; saveState(); updateMedBadge(); closeModal('medicalTestModal'); if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView(); if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard(); showToast(loggedP ? 'Respuestas enviadas — tu test quedó registrado y bloqueado' : 'Evaluación guardada');
});
function sendPlayerMessageToStaff(playerId) {
  if (!isPlayerUser()) return showToast('Solo el jugador puede enviar mensajes al Cuerpo Técnico desde su portal');
  const p = appState.squad.find(x => x.id === playerId); if (!p) return;
  const subjEl = document.getElementById('playerMsgSubject');
  const bodyEl = document.getElementById('playerMsgBody');
  const to = document.getElementById('playerMsgTo').value, subject = subjEl.value.trim(), bodyTxt = bodyEl.value.trim();
  if (!subject || !bodyTxt) return showToast('Completa el asunto y el mensaje');
  subjEl.value = '';
  bodyEl.value = '';
  const newId = `cm_${p.id}_${Date.now()}`;
  appState.messages.unshift({ id: newId, folder: 'inbox', type: 'individual', unread: true, playerId: p.id, sender: `#${p.number} ${p.name} (Jugador)`, recipients: to, date: 'Ahora', subject, thread: [{ author: `#${p.number} ${p.name} (Jugador)`, mine: false, time: 'Ahora', text: bodyTxt }] });
  saveState(); updateUnreadBadge(); renderPlayerCard(); showToast(`Mensaje enviado a ${to}`);
}
function sendPlayerThreadReply(playerId, msgId) {
  if (!isPlayerUser()) return showToast('Solo el jugador puede responder como jugador');
  const p = appState.squad.find(x => x.id === playerId), msg = (appState.messages || []).find(m => String(m.id) === String(msgId)), inp = document.getElementById('pReply_' + msgId), txt = inp?.value.trim();
  if (!p || !msg || !txt) return;
  msg.folder = 'inbox';
  msg.unread = true;
  msg.thread.push({ author: `#${p.number} ${p.name} (Jugador)`, mine: false, time: 'Ahora', text: txt });
  saveState(); updateUnreadBadge(); renderPlayerCard(); showToast('Respuesta enviada');
}
function sendStaffMessageToPlayer(playerId) {
  if (isPlayerUser() || !requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === playerId); if (!p) return;
  const subject = document.getElementById('staffMsgSubject')?.value.trim(), bodyTxt = document.getElementById('staffMsgBody')?.value.trim();
  if (!subject || !bodyTxt) return showToast('Completa el asunto y el mensaje personal');
  const u = getActiveUser();
  const senderLbl = u ? `${u.fullName} (${u.role})` : 'Cuerpo Técnico';
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  appState.messages.unshift({
    id: Date.now(),
    folder: 'sent',
    type: 'individual',
    unread: false,
    playerId: p.id,
    sender: senderLbl,
    recipients: `#${p.number} ${p.name}`,
    date: `Hoy ${timeStr}`,
    subject,
    thread: [{ author: senderLbl, mine: true, time: timeStr, text: bodyTxt }]
  });
  saveState(); updateUnreadBadge(); renderPlayerCard(); showToast(`Mensaje personal enviado a #${p.number} ${p.name}`);
}
function sendStaffThreadReply(playerId, msgId) {
  if (isPlayerUser() || !requireEditPermission()) return;
  const p = appState.squad.find(x => x.id === playerId), msg = (appState.messages || []).find(m => String(m.id) === String(msgId)), inp = document.getElementById('sReply_' + msgId), txt = inp?.value.trim();
  if (!p || !msg || !txt) return;
  const u = getActiveUser();
  const senderLbl = u ? `${u.fullName} (${u.role})` : 'Cuerpo Técnico';
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  msg.unread = false;
  msg.thread.push({ author: senderLbl, mine: true, time: timeStr, text: txt });
  saveState(); updateUnreadBadge(); renderPlayerCard(); showToast(`Respuesta enviada a #${p.number} ${p.name}`);
}

// ===== MODAL KINESIOLOGÍA Y RECUPERACIÓN =====
function createEmptyKinesioActivity() { return { type: 'Terapia Manual', exercise: '', description: '', load: 'Baja', measureType: 'Tiempo', measureValue: '15 min', videoUrl: '' }; }
function syncKsScopeFields() { const scope = document.getElementById('ksScope').value, isGroup = scope === 'group'; document.getElementById('ksPlayerWrap').style.display = isGroup ? 'none' : 'block'; document.getElementById('ksMirrorCalendarWrap').style.display = isGroup ? 'block' : 'none'; const badge = document.getElementById('ksPlayerBadge'); if (isGroup) { badge.textContent = 'Equipo Completo'; badge.className = 'match-type-badge type-analyzed'; } else { const p = appState.squad.find(x => x.id === Number(document.getElementById('ksPlayerSelect').value)); badge.textContent = p ? `#${p.number} ${p.name}` : 'Individual'; badge.className = 'match-type-badge type-basic'; } }
document.getElementById('ksScope').addEventListener('change', syncKsScopeFields); document.getElementById('ksPlayerSelect').addEventListener('change', syncKsScopeFields);
function renderKinesioActivitiesBuilder() {
  const container = document.getElementById('ksActivitiesContainer'); document.getElementById('ksActivitiesCount').textContent = `${tempKsActivities.length} / 5 actividades`; document.getElementById('btnAddKinesioActivity').disabled = tempKsActivities.length >= 5;
  const kTypes = ['Terapia Manual', 'Fisioterapia / Agentes', 'Movilidad / Flexibilidad', 'Fortalecimiento / Excéntrico', 'Readaptación en Campo'];
  container.innerHTML = tempKsActivities.map((act, idx) => { const placeholder = act.measureType === 'Tiempo' ? 'Ej. 20 min' : act.measureType === 'Repeticiones' ? 'Ej. 3 x 12 reps' : 'Ej. 15 kg • 3 x 10'; return `<div class="activity-builder-card"><div class="activity-builder-head"><span>Actividad Kinésica ${idx + 1} de 5</span>${tempKsActivities.length > 1 ? `<button type="button" class="btn btn-icon-del" onclick="removeKinesioActivityRow(${idx})">&times;</button>` : ''}</div><div class="activity-row-grid"><div><label class="field-label">Intervención</label><select class="input-control" onchange="tempKsActivities[${idx}].type=this.value;">${kTypes.map(t => `<option value="${t}" ${act.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div><label class="field-label">Ejercicio / Tratamiento</label><input type="text" class="input-control" value="${escapeHtml(act.exercise)}" placeholder="Nombre de la tarea o terapia..." oninput="tempKsActivities[${idx}].exercise=this.value;" /></div><div><label class="field-label">Carga</label><select class="input-control" onchange="tempKsActivities[${idx}].load=this.value;">${['Baja', 'Media', 'Alta'].map(l => `<option value="${l}" ${act.load === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div><label class="field-label">Medición</label><select class="input-control" onchange="tempKsActivities[${idx}].measureType=this.value; renderKinesioActivitiesBuilder();">${['Tiempo', 'Repeticiones', 'Peso'].map(m => `<option value="${m}" ${act.measureType === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div><div><label class="field-label">Valor (${escapeHtml(act.measureType)})</label><input type="text" class="input-control tabular" value="${escapeHtml(act.measureValue)}" placeholder="${placeholder}" oninput="tempKsActivities[${idx}].measureValue=this.value;" /></div></div><div class="act-video-url-row"><div><label class="field-label">Descripción / Consignas</label><input type="text" class="input-control" value="${escapeHtml(act.description || '')}" placeholder="Zona tratada, rango de movimiento o progresión..." oninput="tempKsActivities[${idx}].description=this.value;" /></div><div><label class="field-label">Enlace de Video (1 por actividad, opcional)</label><input type="url" class="input-control" value="${escapeHtml(act.videoUrl || '')}" placeholder="https://youtu.be/... o enlace de video" oninput="tempKsActivities[${idx}].videoUrl=this.value;" /></div></div></div>`; }).join('');
}
function removeKinesioActivityRow(idx) { if (tempKsActivities.length <= 1) return; tempKsActivities.splice(idx, 1); renderKinesioActivitiesBuilder(); }
document.getElementById('btnAddKinesioActivity').addEventListener('click', () => { if (tempKsActivities.length >= 5) return showToast('Máximo 5 actividades por sesión'); tempKsActivities.push(createEmptyKinesioActivity()); renderKinesioActivitiesBuilder(); });

function openKinesioSessionModal(playerId = null, sessionId = null, scope = 'individual', defaultDate = null) {
  if (!requireEditPermission()) return;
  if (scope !== 'group' && !appState.squad.length) return showToast('Primero agrega al menos un jugador en Plantilla');
  const pSel = document.getElementById('ksPlayerSelect'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)} (${escapeHtml(p.clinicalStatus || 'Óptimo')})</option>`).join(''); const targetPid = playerId || selectedMedPlayerId || appState.squad[0]?.id; if (targetPid) pSel.value = targetPid;
  let existing = null; if (sessionId) existing = scope === 'group' ? (appState.groupRecoverySessions || []).find(s => s.id === sessionId) : (appState.squad.find(x => x.id === Number(pSel.value))?.kinesioSessions || []).find(s => s.id === sessionId);
  ksModalCtx = { scope, playerId: Number(pSel.value), sessionId }; document.getElementById('ksScope').value = scope; document.getElementById('ksScope').disabled = Boolean(existing); pSel.disabled = Boolean(existing);
  document.getElementById('ksModalTitle').textContent = existing ? 'Editar Sesión de Kinesiología / Recuperación' : 'Nueva Sesión de Kinesiología y Recuperación';
  document.getElementById('ksDate').value = existing?.date || defaultDate || selectedMedDate || TODAY; document.getElementById('ksTurn').value = existing?.turn || 'Mañana (09:00)'; document.getElementById('ksPhase').value = existing?.phase || (scope === 'group' ? 'Recuperación Post-Partido' : 'Movilidad y Control'); document.getElementById('ksTitle').value = existing?.title || ''; document.getElementById('ksLoad').value = existing?.load || 'Baja'; document.getElementById('ksPainPre').value = existing?.painPre ?? 3; document.getElementById('ksPainPost').value = existing?.painPost ?? 1; document.getElementById('ksKinesiologist').value = existing?.kinesiologist || 'Franco R. López (Kinesiólogo)'; document.getElementById('ksNotes').value = existing?.notes || ''; document.getElementById('ksMirrorCalendar').checked = true; syncKsScopeFields();
  tempKsActivities = existing?.activities?.length ? JSON.parse(JSON.stringify(existing.activities)).slice(0, 5) : [createEmptyKinesioActivity()]; renderKinesioActivitiesBuilder(); openModal('kinesioSessionModal');
}

document.getElementById('btnSaveKinesioSession').addEventListener('click', () => {
  if (!requireEditPermission()) return; const scope = document.getElementById('ksScope').value, title = document.getElementById('ksTitle').value.trim(); if (!title) return showToast('Ingresa un título para la sesión de recuperación');
  const validActs = tempKsActivities.filter(a => a.exercise.trim()).slice(0, 5); if (!validActs.length) return showToast('Agrega al menos una actividad o tratamiento');
  const newId = ksModalCtx.sessionId || `${scope === 'group' ? 'kgrp' : 'ks'}_${Date.now()}`;
  const sessionObj = { id: newId, date: document.getElementById('ksDate').value || TODAY, turn: document.getElementById('ksTurn').value, phase: document.getElementById('ksPhase').value, title, load: document.getElementById('ksLoad').value, painPre: Math.min(10, Math.max(0, Number(document.getElementById('ksPainPre').value) || 0)), painPost: Math.min(10, Math.max(0, Number(document.getElementById('ksPainPost').value) || 0)), kinesiologist: document.getElementById('ksKinesiologist').value.trim() || 'Kinesiología', media: { type: 'none', url: '', label: '', fileName: '' }, activities: validActs.map(a => ({ ...a, exercise: a.exercise.trim(), description: (a.description || '').trim(), measureValue: (a.measureValue || '').trim() || '-', videoUrl: sanitizeActivityVideoUrl(a.videoUrl || '') })), notes: document.getElementById('ksNotes').value.trim() };

  if (scope === 'group') {
    if (!appState.groupRecoverySessions) appState.groupRecoverySessions = []; const idx = appState.groupRecoverySessions.findIndex(s => s.id === newId); if (idx !== -1) appState.groupRecoverySessions[idx] = sessionObj; else appState.groupRecoverySessions.unshift(sessionObj);
    if (document.getElementById('ksMirrorCalendar').checked) { if (!appState.groupTrainings) appState.groupTrainings = []; const gtId = 'gt_' + newId, mirrored = { id: gtId, date: sessionObj.date, turn: sessionObj.turn, title: `Recuperación: ${sessionObj.title}`, load: sessionObj.load, media: { type: 'none', url: '', label: '', fileName: '' }, activities: sessionObj.activities.map(a => ({ type: 'Recuperación', exercise: a.exercise, description: `[${a.type}] ${a.description}`.trim(), load: a.load, measureType: a.measureType, measureValue: a.measureValue, videoUrl: a.videoUrl || '' })), notes: `${sessionObj.kinesiologist} • ${sessionObj.notes}`.trim() }, gIdx = appState.groupTrainings.findIndex(g => g.id === gtId); if (gIdx !== -1) appState.groupTrainings[gIdx] = mirrored; else appState.groupTrainings.unshift(mirrored); }
    showToast('Sesión grupal de recuperación enviada al equipo');
  } else {
    const pid = Number(document.getElementById('ksPlayerSelect').value), p = appState.squad.find(x => x.id === pid); if (!p) return; ensurePlayerMedicalData(p);
    const idx = p.kinesioSessions.findIndex(s => s.id === newId); if (idx !== -1) p.kinesioSessions[idx] = sessionObj; else { p.kinesioSessions.unshift(sessionObj); p.history.unshift({ date: sessionObj.date, type: 'med', category: `Kinesiología • ${sessionObj.phase}`, summary: `${title} (${validActs.length} act. • EVA ${sessionObj.painPre}→${sessionObj.painPost})`, note: sessionObj.notes }); }
    selectedMedPlayerId = p.id; showToast(`Sesión de kinesiología guardada para ${p.name}`);
  }
  selectedMedDate = sessionObj.date; saveState(); closeModal('kinesioSessionModal');
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  if (document.getElementById('viewCalendario').classList.contains('active-flex')) renderCalendarioView();
  if (document.getElementById('viewEntrenamiento').classList.contains('active-flex')) renderEntrenamientoView();
  if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard();
});

// ===== IDENTIDAD DEL EQUIPO, MODO INDIVIDUAL Y PANEL SUPER ADMIN =====
function renderClubCrestHtml(clubCrest, clubName) {
  if (clubCrest && typeof clubCrest === 'string' && clubCrest.startsWith('data:image/')) {
    return `<img src="${clubCrest}" alt="Escudo ${escapeHtml(clubName || 'Equipo')}" />`;
  }
  return buildClubCrestPlaceholderSvg(clubName || 'FI');
}

function updateSidebarClubBrandingUi() {
  const ws = getActiveWorkspace();
  const box = document.getElementById('sidebarClubBox');
  if (!ws || !box) return;
  const crestEl = document.getElementById('sidebarClubCrest');
  const nameEl = document.getElementById('sidebarClubName');
  const modeEl = document.getElementById('sidebarClubMode');
  const btnBrand = document.getElementById('btnOpenClubBranding');
  const btnHub = document.getElementById('btnOpenAdminHub');
  const navHub = document.getElementById('navItemAdminHub');
  const isSA = isSuperAdminSession();

  if (crestEl) {
    crestEl.innerHTML = ws.mode === 'solo'
      ? buildClubCrestPlaceholderSvg('IN')
      : renderClubCrestHtml(ws.clubCrest, ws.clubName);
  }
  if (nameEl) nameEl.textContent = ws.mode === 'solo' ? 'Carpeta Individuales' : ws.clubName;
  if (modeEl) modeEl.textContent = ws.mode === 'solo' ? 'Modo Individual · Admin DT' : `Plantel · DT ${ws.dtName || ''}`.trim();
  if (btnBrand) btnBrand.style.display = canCustomizeClubBranding() ? 'inline-flex' : 'none';
  if (btnHub) btnHub.style.display = isSA ? 'inline-flex' : 'none';
  if (navHub) navHub.style.display = isSA ? 'flex' : 'none';
}

function applyWorkspaceModeUi() {
  const solo = isSoloWorkspace();
  document.body.classList.toggle('is-solo-workspace', solo);

  const collectiveSections = new Set(['Táctica', 'Partido', 'Competiciones']);
  document.querySelectorAll('#fmMenu .fm-nav-item').forEach(item => {
    const sec = item.dataset.section;
    if (collectiveSections.has(sec)) {
      item.style.display = solo ? 'none' : '';
    }
    if (sec === 'Plantilla') {
      const span = item.querySelector('span');
      if (span) span.textContent = solo ? 'Individuales' : 'Plantilla';
    }
  });

  const squadHeaderTitle = document.querySelector('#squadListView .top-bar-title');
  if (squadHeaderTitle) {
    const badge = document.getElementById('squadCountBadge');
    const titleNode = squadHeaderTitle.firstChild;
    if (titleNode && titleNode.nodeType === Node.TEXT_NODE) {
      titleNode.textContent = solo ? 'Carpeta de Jugadores Individuales ' : 'Plantilla del Primer Equipo ';
    } else if (badge) {
      squadHeaderTitle.innerHTML = `${solo ? 'Carpeta de Jugadores Individuales' : 'Plantilla del Primer Equipo'} <span id="squadCountBadge" class="title-subcount">${badge.textContent}</span>`;
    }
  }

  const nextMatchSubtab = document.getElementById('subtabNextMatch');
  if (nextMatchSubtab) {
    nextMatchSubtab.style.display = solo ? 'none' : '';
    if (solo && nextMatchSubtab.classList.contains('active')) {
      const firstSub = document.querySelector('.subtab-btn[data-subtab="ficha"]');
      if (firstSub) firstSub.click();
    }
  }

  // Hide group training tab in Entrenamiento when in solo mode
  const grpTrainTab = document.querySelector('[data-traintab="group"]');
  if (grpTrainTab) {
    grpTrainTab.style.display = solo ? 'none' : '';
    if (solo && typeof activeTrainTab !== 'undefined' && activeTrainTab === 'group') {
      activeTrainTab = 'individual';
      document.querySelectorAll('[data-traintab]').forEach(b => b.classList.toggle('active', b.dataset.traintab === 'individual'));
    }
  }
}

function refreshWorkspaceAfterSwitch() {
  selectedPlayerId = appState.squad[0]?.id || null;
  selectedMsgId = null;
  if (typeof selectedTrainPlayerId !== 'undefined') selectedTrainPlayerId = appState.squad[0]?.id || null;
  if (typeof selectedMedPlayerId !== 'undefined') selectedMedPlayerId = appState.squad[0]?.id || null;
  if (typeof selectedPlayedMatchId !== 'undefined') selectedPlayedMatchId = appState.playedMatches[0]?.id || null;
  enforceSingleGoalkeeper();
  initComposeModal();
  initTacticsControls();
  refreshCompetitionPresets();
  updateUnreadBadge();
  updateOpponentBanner();
  updateMedBadge();
  updateSidebarClubBrandingUi();
  applyWorkspaceModeUi();
}

function renderAdminHubView() {
  const teams = getTeamWorkspaces();
  const soloWs = getSoloWorkspace();
  const soloSquad = soloWs?.data?.squad || [];
  const activeWsId = workspaceStore.activeWorkspaceId;

  const summaryEl = document.getElementById('adminHubSummaryCount');
  if (summaryEl) {
    summaryEl.textContent = `${teams.length} ${teams.length === 1 ? 'plantel' : 'planteles'} · ${soloSquad.length} ${soloSquad.length === 1 ? 'jugador individual' : 'jugadores individuales'}`;
  }
  const teamsCountEl = document.getElementById('adminTeamsCount');
  if (teamsCountEl) teamsCountEl.textContent = `${teams.length} ${teams.length === 1 ? 'plantel' : 'planteles'}`;

  const grid = document.getElementById('adminTeamsGrid');
  if (grid) {
    if (!teams.length) {
      grid.innerHTML = `<div class="admin-solo-empty"><div><strong>Aún no hay planteles creados.</strong><div class="hint-text">Crea el primer plantel asignando un Director Técnico.</div></div><button type="button" class="btn btn-primary" onclick="openAdminTeamModal()">+ Crear Primer Plantel</button></div>`;
    } else {
      grid.innerHTML = teams.map(ws => {
        const sqCount = (ws.data?.squad || []).length;
        const staffCount = (ws.data?.accounts || []).filter(a => a.role !== 'Jugador' && a.active !== false).length;
        const matchCount = (ws.data?.playedMatches || []).length + (ws.data?.scheduledMatches || []).length;
        const isCurrent = ws.id === activeWsId;
        const dtAcc = (ws.data?.accounts || []).find(a => a.role === 'DT');
        return `
          <article class="admin-team-card ${isCurrent ? 'is-active' : ''}">
            <div class="admin-team-top">
              <div class="admin-team-crest">${renderClubCrestHtml(ws.clubCrest, ws.clubName)}</div>
              <div class="admin-team-info">
                <div class="admin-team-name">${escapeHtml(ws.clubName)}</div>
                <div class="admin-team-dt">DT: <strong>${escapeHtml(dtAcc?.fullName || ws.dtName || 'Sin DT')}</strong></div>
              </div>
            </div>
            <div class="admin-team-stats">
              <div class="admin-team-stat"><span class="admin-team-stat-label">Jugadores</span><span class="admin-team-stat-val">${sqCount}</span></div>
              <div class="admin-team-stat"><span class="admin-team-stat-label">Cuerpo Téc.</span><span class="admin-team-stat-val">${staffCount}</span></div>
              <div class="admin-team-stat"><span class="admin-team-stat-label">Partidos</span><span class="admin-team-stat-val">${matchCount}</span></div>
            </div>
            <div class="admin-team-actions">
              <button type="button" class="btn btn-sm btn-primary" onclick="openWorkspaceFromAdmin('${ws.id}', 'Plantilla')">Entrar al Plantel →</button>
              <button type="button" class="btn btn-sm" onclick="openAdminTeamModal('${ws.id}')">Editar</button>
              ${teams.length > 1 ? `<button type="button" class="btn btn-sm btn-danger" onclick="openDeleteTeamModal('${ws.id}')" title="Eliminar plantel">&times;</button>` : ''}
            </div>
          </article>
        `;
      }).join('');
    }
  }

  const soloBox = document.getElementById('adminSoloFolderBox');
  if (soloBox) {
    if (!soloSquad.length) {
      soloBox.innerHTML = `
        <div class="admin-solo-empty">
          <div>
            <strong>Carpeta de Jugadores Individuales vacía</strong>
            <div class="hint-text">Agrega futbolistas sin plantel para gestionarlos directamente como su DT (entrenamientos, tests médicos, kinesiología, nutrición y seguimiento).</div>
          </div>
          <button type="button" class="btn btn-primary" onclick="openNewSoloPlayerFromAdmin()">+ Agregar Jugador Individual</button>
        </div>
      `;
    } else {
      soloBox.innerHTML = `
        <div class="admin-solo-list">
          ${soloSquad.map(p => {
            const pos = getPosObj(p.posCode);
            const indCount = (p.individualTrainings || []).length;
            return `
              <div class="admin-solo-card" onclick="openSoloFolderFromAdmin(${p.id})">
                <img class="admin-solo-avatar" src="${p.photo}" alt="${escapeHtml(p.name)}" />
                <div class="admin-solo-meta">
                  <div class="admin-solo-name">#${p.number} ${escapeHtml(p.name)}</div>
                  <div class="admin-solo-sub">${escapeHtml(pos.label)} · ${escapeHtml(p.clinicalStatus || 'Óptimo')} · ${indCount} ses. ind.</div>
                </div>
                <span class="comp-pill">Abrir →</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }
}

function openWorkspaceFromAdmin(wsId, targetSection = 'Plantilla') {
  const ws = switchActiveWorkspace(wsId);
  if (!ws) return;
  refreshWorkspaceAfterSwitch();
  navigateTo(targetSection);
  showToast(`Plantel activo: ${ws.clubName}`);
}

function openSoloFolderFromAdmin(playerId = null) {
  const ws = switchActiveWorkspace(SOLO_WORKSPACE_ID);
  if (!ws) return;
  refreshWorkspaceAfterSwitch();
  navigateTo('Plantilla');
  if (playerId !== null && playerId !== undefined) {
    openPlayerCard(Number(playerId));
  }
  showToast('Carpeta de Jugadores Individuales abierta (Admin como DT)');
}

function openNewSoloPlayerFromAdmin() {
  switchActiveWorkspace(SOLO_WORKSPACE_ID);
  refreshWorkspaceAfterSwitch();
  navigateTo('Plantilla');
  document.getElementById('btnOpenAddPlayer')?.click();
}

// ===== MODAL PERSONALIZAR ESCUDO Y NOMBRE (DT / SUPER ADMIN) =====
let pendingClubBrandingCrest = '';
function openClubBrandingModal() {
  if (!canCustomizeClubBranding()) return showToast('Solo el DT del plantel o el Administrador pueden personalizar el equipo');
  const ws = getActiveWorkspace();
  if (!ws) return;
  pendingClubBrandingCrest = ws.clubCrest || '';
  document.getElementById('cbClubNameInput').value = ws.clubName || '';
  document.getElementById('cbClubCrestFile').value = '';
  document.getElementById('cbClubCrestPreview').innerHTML = renderClubCrestHtml(pendingClubBrandingCrest, ws.clubName);
  openModal('clubBrandingModal');
}

document.getElementById('btnOpenClubBranding')?.addEventListener('click', openClubBrandingModal);
document.getElementById('btnOpenAdminHub')?.addEventListener('click', () => navigateTo('AdminHub'));
document.getElementById('btnAdminSeedDemo')?.addEventListener('click', () => {
  if (typeof seedDemoChile2015AndSoloPlayers !== 'function') return;
  seedDemoChile2015AndSoloPlayers(true);
  saveState();
  refreshWorkspaceAfterSwitch();
  renderAdminHubView();
  showToast('Base de prueba cargada: Selección Chilena 2015 (23 jugadores) + 2 Individuales');
});
document.getElementById('btnAdminNewTeam')?.addEventListener('click', () => openAdminTeamModal(''));
document.getElementById('btnAdminNewSoloPlayer')?.addEventListener('click', openNewSoloPlayerFromAdmin);
document.getElementById('btnOpenSoloFolder')?.addEventListener('click', () => openSoloFolderFromAdmin(null));

document.getElementById('cbClubNameInput')?.addEventListener('input', e => {
  if (!pendingClubBrandingCrest) {
    document.getElementById('cbClubCrestPreview').innerHTML = renderClubCrestHtml('', e.target.value);
  }
});
document.getElementById('cbClubCrestFile')?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  compressCrestFileToDataUrl(file, dataUrl => {
    if (!dataUrl) return showToast('No se pudo procesar la imagen del escudo (usa PNG/JPG/WEBP)');
    pendingClubBrandingCrest = dataUrl;
    document.getElementById('cbClubCrestPreview').innerHTML = renderClubCrestHtml(pendingClubBrandingCrest, document.getElementById('cbClubNameInput').value);
  });
});
document.getElementById('btnClearClubCrest')?.addEventListener('click', () => {
  pendingClubBrandingCrest = '';
  document.getElementById('cbClubCrestFile').value = '';
  document.getElementById('cbClubCrestPreview').innerHTML = renderClubCrestHtml('', document.getElementById('cbClubNameInput').value);
});
document.getElementById('btnSaveClubBranding')?.addEventListener('click', () => {
  if (!canCustomizeClubBranding()) return;
  const ws = getActiveWorkspace();
  const name = document.getElementById('cbClubNameInput').value.trim();
  if (!name) return showToast('Ingresa el nombre del equipo');
  updateWorkspaceBranding(ws.id, { clubName: name, clubCrest: pendingClubBrandingCrest });
  saveState();
  updateSidebarClubBrandingUi();
  if (document.getElementById('viewAdminHub')?.classList.contains('active-flex')) renderAdminHubView();
  closeModal('clubBrandingModal');
  showToast(`Equipo personalizado: ${name}`);
});

// ===== MODAL CREAR / EDITAR PLANTEL (SUPER ADMIN) =====
let pendingAdminTeamCrest = '';
function openAdminTeamModal(editWsId = '') {
  if (!isSuperAdminSession()) return showToast('Solo el Administrador Global puede gestionar planteles');
  const errEl = document.getElementById('atErrorMsg');
  if (errEl) errEl.style.display = 'none';
  document.getElementById('atEditWorkspaceId').value = editWsId || '';
  document.getElementById('atCrestFile').value = '';

  if (editWsId && workspaceStore.workspaces[editWsId]) {
    const ws = workspaceStore.workspaces[editWsId];
    const dtAcc = (ws.data?.accounts || []).find(a => a.role === 'DT');
    pendingAdminTeamCrest = ws.clubCrest || '';
    document.getElementById('atModalTitle').textContent = 'Editar Plantel y DT';
    document.getElementById('atClubNameInput').value = ws.clubName || '';
    document.getElementById('atDtNameInput').value = dtAcc?.fullName || ws.dtName || '';
    document.getElementById('atDtPassInput').value = dtAcc?.password || '1902';
    document.getElementById('atCrestPreview').innerHTML = renderClubCrestHtml(pendingAdminTeamCrest, ws.clubName);
  } else {
    pendingAdminTeamCrest = '';
    document.getElementById('atModalTitle').textContent = 'Crear Nuevo Plantel';
    document.getElementById('atClubNameInput').value = '';
    document.getElementById('atDtNameInput').value = '';
    document.getElementById('atDtPassInput').value = '';
    document.getElementById('atCrestPreview').innerHTML = renderClubCrestHtml('', 'FC');
  }
  openModal('adminTeamModal');
}

document.getElementById('atClubNameInput')?.addEventListener('input', e => {
  if (!pendingAdminTeamCrest) {
    document.getElementById('atCrestPreview').innerHTML = renderClubCrestHtml('', e.target.value || 'FC');
  }
});
document.getElementById('atCrestFile')?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  compressCrestFileToDataUrl(file, dataUrl => {
    if (!dataUrl) return showToast('No se pudo procesar el escudo');
    pendingAdminTeamCrest = dataUrl;
    document.getElementById('atCrestPreview').innerHTML = renderClubCrestHtml(pendingAdminTeamCrest, document.getElementById('atClubNameInput').value);
  });
});
document.getElementById('btnClearAdminTeamCrest')?.addEventListener('click', () => {
  pendingAdminTeamCrest = '';
  document.getElementById('atCrestFile').value = '';
  document.getElementById('atCrestPreview').innerHTML = renderClubCrestHtml('', document.getElementById('atClubNameInput').value || 'FC');
});
document.getElementById('btnSaveAdminTeam')?.addEventListener('click', () => {
  if (!isSuperAdminSession()) return;
  const editId = document.getElementById('atEditWorkspaceId').value.trim();
  const clubName = document.getElementById('atClubNameInput').value.trim();
  const dtFullName = document.getElementById('atDtNameInput').value.trim();
  const dtPassword = document.getElementById('atDtPassInput').value.trim();
  const errEl = document.getElementById('atErrorMsg');
  if (!clubName || !dtFullName || !dtPassword) {
    errEl.textContent = 'Completa el nombre del plantel, nombre del DT y contraseña.';
    errEl.style.display = 'block';
    return;
  }
  if (editId && workspaceStore.workspaces[editId]) {
    updateWorkspaceBranding(editId, { clubName, clubCrest: pendingAdminTeamCrest });
    updateTeamWorkspaceDt(editId, { dtFullName, dtPassword });
    saveState();
    updateSidebarClubBrandingUi();
    renderAdminHubView();
    closeModal('adminTeamModal');
    showToast(`Plantel "${clubName}" actualizado`);
  } else {
    const res = createTeamWorkspace({ clubName, clubCrest: pendingAdminTeamCrest, dtFullName, dtPassword });
    if (!res.ok) {
      errEl.textContent = res.error || 'No se pudo crear el plantel.';
      errEl.style.display = 'block';
      return;
    }
    saveState();
    renderAdminHubView();
    closeModal('adminTeamModal');
    showToast(`Plantel "${clubName}" creado (DT: ${dtFullName})`);
  }
});

let pendingDeleteTeamId = '';
function openDeleteTeamModal(wsId) {
  if (!isSuperAdminSession()) return;
  const ws = workspaceStore.workspaces[wsId];
  if (!ws || ws.mode !== 'team') return;
  pendingDeleteTeamId = wsId;
  document.getElementById('adtConfirmText').textContent = `¿Seguro que deseas eliminar el plantel "${ws.clubName}" y todos sus jugadores, entrenamientos y registros locales? Esta acción no se puede deshacer.`;
  openModal('adminDeleteTeamModal');
}
document.getElementById('btnConfirmDeleteTeam')?.addEventListener('click', () => {
  if (!pendingDeleteTeamId || !isSuperAdminSession()) return;
  const ws = workspaceStore.workspaces[pendingDeleteTeamId];
  const label = ws?.clubName || 'Plantel';
  deleteTeamWorkspace(pendingDeleteTeamId);
  pendingDeleteTeamId = '';
  refreshWorkspaceAfterSwitch();
  saveState();
  renderAdminHubView();
  closeModal('adminDeleteTeamModal');
  showToast(`Plantel "${label}" eliminado`);
});

// ===== REPORTE IMPRIMIBLE DEL JUGADOR CON ESCUDO Y NOMBRE DEL EQUIPO =====
function printActivePlayerReport() {
  const p = appState.squad.find(x => x.id === selectedPlayerId) || getLoggedPlayer();
  if (!p) return showToast('Selecciona un jugador para generar su reporte');
  ensurePlayerMedicalData(p);
  const ws = getActiveWorkspace();
  const isSolo = ws?.mode === 'solo';
  const clubTitle = isSolo ? 'Fútbol in · Seguimiento Individual' : (ws?.clubName || 'Plantel Principal');
  const clubSub = isSolo ? 'Dirección Técnica Individual (Administrador)' : `Dirección Técnica · DT ${ws?.dtName || ''}`.trim();
  const crestHtml = isSolo ? buildClubCrestPlaceholderSvg('IN') : renderClubCrestHtml(ws?.clubCrest || '', ws?.clubName || 'FI');
  const pos = getPosObj(p.posCode);
  const lastHooper = (p.medicalAssessments?.hooper || []).slice(-1)[0];
  const lastTqr = (p.medicalAssessments?.tqr || []).slice(-1)[0];
  const lastSrpe = (p.medicalAssessments?.srpe || []).slice(-1)[0];
  const lastTest = (p.physicalTests || [])[0];
  const recentInd = (p.individualTrainings || []).slice(0, 6);

  const host = document.getElementById('printableReportHost');
  if (!host) return;
  host.innerHTML = `
    <div class="pr-header">
      <div class="pr-club-wrap">
        <div class="pr-club-crest">${crestHtml}</div>
        <div>
          <h1 class="pr-club-name">${escapeHtml(clubTitle)}</h1>
          <div class="pr-club-sub">${escapeHtml(clubSub)}</div>
        </div>
      </div>
      <div class="pr-meta-right">
        <div><strong>Ficha Individual de Rendimiento</strong></div>
        <div>Emitido: ${TODAY}</div>
      </div>
    </div>

    <div class="pr-player-band">
      <div>
        <div style="font-size:18px; font-weight:800;">#${p.number} ${escapeHtml(p.name)}</div>
        <div style="font-size:12px; color:#475569; margin-top:2px;">${escapeHtml(pos.label)} · ${p.age} años · ${p.height} cm / ${p.weight} kg · Pie ${escapeHtml(p.foot)}</div>
      </div>
      <div style="text-align:right; font-size:12px;">
        <div><strong>Estado Clínico:</strong> ${escapeHtml(p.clinicalStatus || 'Óptimo')}</div>
        <div><strong>Disponibilidad:</strong> ${escapeHtml(p.availability?.status || 'Disponible')}</div>
      </div>
    </div>

    <div class="pr-grid">
      <div class="pr-metric"><div class="pr-metric-label">Hooper (Último)</div><div class="pr-metric-val">${lastHooper ? `${lastHooper.total} pts` : 'Sin dato'}</div></div>
      <div class="pr-metric"><div class="pr-metric-label">TQR Recuperación</div><div class="pr-metric-val">${lastTqr ? `${lastTqr.score}/20` : 'Sin dato'}</div></div>
      <div class="pr-metric"><div class="pr-metric-label">s-RPE Carga</div><div class="pr-metric-val">${lastSrpe ? `${lastSrpe.ua} UA` : 'Sin dato'}</div></div>
      <div class="pr-metric"><div class="pr-metric-label">Carga Semanal</div><div class="pr-metric-val">${escapeHtml(p.trainingProfile?.workload || 'Media')}</div></div>
    </div>

    <div class="pr-section-title">Última Batería Física y Roles</div>
    <table class="pr-table">
      <thead><tr><th>Rol con Balón (CP)</th><th>Rol sin Balón (SP)</th><th>Última Evaluación Física</th><th>Objetivo Actual</th></tr></thead>
      <tbody>
        <tr>
          <td>${escapeHtml(p.roleCP || '-')}</td>
          <td>${escapeHtml(p.roleSP || '-')}</td>
          <td>${lastTest ? `${lastTest.date} · CMJ ${lastTest.cmj ?? '-'}cm · 30m ${lastTest.s30m ?? '-'}s` : 'Sin evaluaciones registradas'}</td>
          <td>${escapeHtml(p.trainingProfile?.objective || '-')}</td>
        </tr>
      </tbody>
    </table>

    <div class="pr-section-title">Sesiones Individuales Recientes</div>
    <table class="pr-table">
      <thead><tr><th>Fecha</th><th>Turno</th><th>Sesión</th><th>Carga</th><th>Estado</th></tr></thead>
      <tbody>
        ${recentInd.length
          ? recentInd.map(s => `<tr><td>${escapeHtml(s.date)}</td><td>${escapeHtml(s.turn || '-')}</td><td>${escapeHtml(s.title)}</td><td>${escapeHtml(s.load || '-')}</td><td>${s.completed ? 'Completado' : 'Pendiente'}</td></tr>`).join('')
          : '<tr><td colspan="5">Sin sesiones individuales registradas.</td></tr>'}
      </tbody>
    </table>

    <div class="pr-footer">
      <span>${escapeHtml(clubTitle)} · Plataforma Fútbol in</span>
      <span>Franco R. López · Kinesiólogo</span>
    </div>
  `;
  window.print();
}
document.getElementById('btnPrintPlayerReport')?.addEventListener('click', printActivePlayerReport);

// Bridge helper for parent React studio to sync active workspace selection
window.fiSwitchWorkspaceExternal = function (workspaceId) {
  if (!workspaceId || !workspaceStore.workspaces[workspaceId]) return false;
  if (workspaceStore.activeWorkspaceId !== workspaceId) {
    switchActiveWorkspace(workspaceId);
    refreshWorkspaceAfterSwitch();
  }
  return true;
};

// ===== SISTEMA DE ACCESO PRIVADO, CUENTAS Y CLAVES (FONDO 100% OCULTO AL CERRAR SESIÓN) =====
function openLoginModal() {
  const ov = document.getElementById('loginModalOverlay');
  if (!ov) return;
  ov.classList.add('open');
  const inp = document.getElementById('loginFullName');
  if (inp) setTimeout(() => inp.focus(), 60);
}
function closeLoginModal() {
  const ov = document.getElementById('loginModalOverlay');
  if (ov) ov.classList.remove('open');
}
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLoginModal();
});

function updateAuthUi() {
  const user = getActiveUser(), loginEl = document.getElementById('loginScreen');
  if (!user) {
    document.body.classList.add('is-logged-out');
    loginEl.classList.add('open');
    applyReadOnlyUiState();
    return;
  }
  closeLoginModal();
  document.body.classList.remove('is-logged-out');
  loginEl.classList.remove('open');
  document.getElementById('activeUserName').textContent = user.fullName;
  document.getElementById('activeUserRoleBadge').textContent = ROLE_PERMISSIONS[user.role]?.label || user.role;
  const isPl = isPlayerUser();
  document.getElementById('activeUserReadOnlyTag').style.display = (isReadOnlyUser() && !isPl) ? 'inline-block' : 'none';
  document.getElementById('btnOpenAccountsMgr').style.display = canManageAccounts() ? 'inline-flex' : 'none';
  document.getElementById('sidebarSubRoleTitle').textContent = isPl
    ? 'Portal del Jugador'
    : (isSuperAdminSession() ? 'Admin Global · DT' : 'Dirección Técnica');

  updateSidebarClubBrandingUi();
  applyWorkspaceModeUi();

  const psBox = document.getElementById('playerSidebarBox');
  if (isPl) {
    const p = getLoggedPlayer();
    if (p) { document.getElementById('psAvatar').src = p.photo; document.getElementById('psName').textContent = `#${p.number} ${p.name}`; document.getElementById('psPos').textContent = getPosObj(p.posCode).label; psBox.style.display = 'flex'; navigateTo('Plantilla'); }
  } else { psBox.style.display = 'none'; applyReadOnlyUiState(); }
}

document.getElementById('btnToggleLoginPass').addEventListener('click', () => { const inp = document.getElementById('loginPassword'), btn = document.getElementById('btnToggleLoginPass'); inp.type = inp.type === 'password' ? 'text' : 'password'; btn.textContent = inp.type === 'password' ? 'Ver' : 'Ocultar'; });
function normalizeLoginName(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\./g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const fullName = document.getElementById('loginFullName').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginErrorMsg');
  const auth = authenticateAcrossWorkspaces(fullName, password);
  if (!auth.ok) {
    errEl.textContent = auth.error || 'Credenciales inválidas.';
    errEl.style.display = 'block';
    return;
  }
  errEl.style.display = 'none';
  document.getElementById('loginFullName').value = '';
  document.getElementById('loginPassword').value = '';

  if (auth.kind === 'superadmin') {
    sessionStorage.setItem(SESSION_SUPERADMIN_KEY, '1');
    sessionStorage.removeItem(SESSION_USER_KEY);
    refreshWorkspaceAfterSwitch();
    updateAuthUi();
    navigateTo('AdminHub');
    showToast(`Bienvenido, ${auth.account.fullName} (Administrador Global)`);
    return;
  }

  sessionStorage.removeItem(SESSION_SUPERADMIN_KEY);
  switchActiveWorkspace(auth.workspaceId);
  sessionStorage.setItem(SESSION_USER_KEY, auth.account.id);
  refreshWorkspaceAfterSwitch();
  updateAuthUi();
  if (!isPlayerUser()) {
    const startSec = isSoloWorkspace() ? 'Plantilla' : 'Mensajes';
    navigateTo(startSec);
  }
  const ws = getActiveWorkspace();
  showToast(`Bienvenido, ${auth.account.fullName} · ${ws?.clubName || ''}`);
});
document.getElementById('btnLogoutUser').addEventListener('click', () => {
  sessionStorage.removeItem(SESSION_USER_KEY);
  sessionStorage.removeItem(SESSION_SUPERADMIN_KEY);
  document.getElementById('loginFullName').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('loginErrorMsg').style.display = 'none';
  updateAuthUi();
});

function syncNewAccountPlayerPicker() { const role = document.getElementById('acNewRole').value, wrap = document.getElementById('acNewPlayerWrap'); wrap.style.display = role === 'Jugador' ? 'block' : 'none'; if (role === 'Jugador') { const pSel = document.getElementById('acNewPlayerId'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join(''); const chosen = appState.squad.find(x => x.id === Number(pSel.value)); if (chosen) document.getElementById('acNewName').value = chosen.name; } }
document.getElementById('acNewRole').addEventListener('change', syncNewAccountPlayerPicker);
document.getElementById('acNewPlayerId').addEventListener('change', () => { const chosen = appState.squad.find(x => x.id === Number(document.getElementById('acNewPlayerId').value)); if (chosen) document.getElementById('acNewName').value = chosen.name; });

function renderAccountsManagerTable() {
  const tbody = document.getElementById('acAccountsTableBody'), activeUser = getActiveUser(), nonAdminRoles = Object.keys(ROLE_PERMISSIONS).filter(r => r !== 'DT' && r !== 'SuperAdmin');
  tbody.innerHTML = (appState.accounts || []).map(acc => {
    const isAdminDT = acc.role === 'DT', isSelf = activeUser && acc.id === activeUser.id, isPl = acc.role === 'Jugador', isRo = ROLE_PERMISSIONS[acc.role]?.readOnly, permBadge = isAdminDT ? `<span class="avail-pill avail-ok">Admin Plantel</span>` : isPl ? `<span class="comp-pill">Portal Jugador</span>` : isRo ? `<span class="avail-pill avail-warn">Solo Ver</span>` : `<span class="avail-pill avail-ok">Edición</span>`;
    return `<tr><td style="text-align:center;"><input type="checkbox" ${acc.active !== false ? 'checked' : ''} ${(isAdminDT || isSelf) ? 'disabled title="El administrador DT siempre tiene acceso"' : ''} onchange="toggleAccountAccess('${acc.id}', this.checked)" /></td><td><input type="text" class="input-control" style="padding:4px 7px; font-size:12.5px;" value="${escapeHtml(acc.fullName)}" onchange="updateAccountField('${acc.id}', 'fullName', this.value)" /></td><td>${isAdminDT ? `<span class="comp-pill text-navy">DT (Administrador)</span>` : `<select class="input-control" style="padding:4px 7px; font-size:12.5px;" onchange="updateAccountField('${acc.id}', 'role', this.value)">${nonAdminRoles.map(r => `<option value="${r}" ${acc.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select>`}</td><td>${permBadge}</td><td><input type="text" class="input-control mono" style="padding:4px 7px; font-size:12.5px; width:120px;" value="${escapeHtml(acc.password)}" onchange="updateAccountField('${acc.id}', 'password', this.value)" /></td><td>${(isAdminDT || isSelf) ? `<span class="hint-text">Único</span>` : `<button type="button" class="btn btn-icon-del" onclick="deleteAccount('${acc.id}')">&times;</button>`}</td></tr>`;
  }).join('');
}
function toggleAccountAccess(accId, enabled) { if (!canManageAccounts()) return; const acc = (appState.accounts || []).find(a => a.id === accId); if (!acc || acc.role === 'DT') return; acc.active = enabled; saveState(); showToast(`Acceso de ${acc.fullName}: ${enabled ? 'Habilitado' : 'Deshabilitado'}`); }
function updateAccountField(accId, field, value) { if (!canManageAccounts()) return; const acc = (appState.accounts || []).find(a => a.id === accId); if (!acc) return; if (field === 'role' && (acc.role === 'DT' || value === 'DT')) { renderAccountsManagerTable(); return showToast('Solo puede existir 1 Administrador DT por plantel'); } const val = String(value || '').trim(); if (!val) { renderAccountsManagerTable(); return showToast('El campo no puede estar vacío'); } acc[field] = val; saveState(); renderAccountsManagerTable(); updateSidebarClubBrandingUi(); updateAuthUi(); showToast('Cuenta / clave actualizada'); }
function deleteAccount(accId) { if (!canManageAccounts()) return; const acc = (appState.accounts || []).find(a => a.id === accId); if (!acc || acc.role === 'DT') return showToast('No se puede eliminar al Administrador DT'); appState.accounts = (appState.accounts || []).filter(a => a.id !== accId); saveState(); initComposeModal(); renderAccountsManagerTable(); showToast('Cuenta eliminada'); }
document.getElementById('btnOpenAccountsMgr').addEventListener('click', () => { if (!canManageAccounts()) return showToast('Solo el DT o Administrador puede gestionar cuentas y claves'); syncNewAccountPlayerPicker(); renderAccountsManagerTable(); openModal('accountsManagerModal'); });
document.getElementById('btnSyncSquadAccounts').addEventListener('click', () => { if (!canManageAccounts()) return; let added = 0; appState.squad.forEach(p => { const exists = (appState.accounts || []).some(a => a.role === 'Jugador' && (Number(a.playerId) === p.id || a.fullName.toLowerCase() === p.name.toLowerCase())); if (!exists) { appState.accounts.push({ id: 'acc_p' + p.id, fullName: p.name, role: 'Jugador', playerId: p.id, password: '1902', active: true }); added++; } }); saveState(); initComposeModal(); renderAccountsManagerTable(); showToast(added ? `${added} cuentas de jugadores creadas (clave inicial: 1902)` : 'Todos los jugadores ya tienen cuenta'); });
document.getElementById('btnCreateAccount').addEventListener('click', () => { if (!canManageAccounts()) return; const role = document.getElementById('acNewRole').value; if (role === 'DT' || role === 'SuperAdmin') return showToast('Solo puede existir 1 DT por plantel'); const fullName = document.getElementById('acNewName').value.trim(), password = document.getElementById('acNewPass').value.trim(), playerId = role === 'Jugador' ? Number(document.getElementById('acNewPlayerId').value) : null; if (!fullName || !password) return showToast('Ingresa nombre, apellido y contraseña'); if ((appState.accounts || []).some(a => normalizeLoginName(a.fullName) === normalizeLoginName(fullName))) return showToast('Ya existe una cuenta con ese nombre y apellido'); appState.accounts.push({ id: 'acc_' + Date.now(), fullName, role, playerId, password, active: true }); document.getElementById('acNewName').value = ''; saveState(); initComposeModal(); renderAccountsManagerTable(); showToast(`Cuenta creada: ${fullName} (${role})`); });

// ===== NAVEGACIÓN PRINCIPAL =====
function navigateTo(section) {
  if (isPlayerUser()) {
    const loggedP = getLoggedPlayer();
    document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active-flex'));
    document.getElementById('viewPlantilla').classList.add('active-flex');
    document.getElementById('viewPlaceholder').classList.remove('active');
    if (loggedP) openPlayerCard(loggedP.id);
    applyReadOnlyUiState();
    return;
  }

  if (section === 'AdminHub' && !isSuperAdminSession()) {
    section = 'Mensajes';
  }
  if (isSoloWorkspace() && ['Táctica', 'Partido', 'Competiciones'].includes(section)) {
    section = 'Plantilla';
  }

  document.querySelectorAll('.fm-nav-item').forEach(i => i.classList.toggle('active', i.dataset.section === section));
  const adminHubEl = document.getElementById('viewAdminHub');
  if (adminHubEl) adminHubEl.classList.toggle('active-flex', section === 'AdminHub');
  document.getElementById('viewMensajes').classList.toggle('active-flex', section === 'Mensajes');
  document.getElementById('viewPlantilla').classList.toggle('active-flex', section === 'Plantilla');
  document.getElementById('viewTactica').classList.toggle('active-flex', section === 'Táctica');
  document.getElementById('viewPartido').classList.toggle('active-flex', section === 'Partido');
  document.getElementById('viewCalendario').classList.toggle('active-flex', section === 'Calendario');
  document.getElementById('viewEntrenamiento').classList.toggle('active-flex', section === 'Entrenamiento');
  document.getElementById('viewAreaMedica').classList.toggle('active-flex', section === 'Área Médica');
  document.getElementById('viewCompeticiones').classList.toggle('active-flex', section === 'Competiciones');

  const isOther = !['AdminHub', 'Mensajes', 'Plantilla', 'Táctica', 'Partido', 'Calendario', 'Entrenamiento', 'Área Médica', 'Competiciones'].includes(section);
  document.getElementById('viewPlaceholder').classList.toggle('active', isOther);
  if (isOther) { document.getElementById('placeholderTitle').textContent = section; document.getElementById('placeholderDesc').textContent = `Sección "${section}" lista para construir en el siguiente paso.`; }
  if (section === 'AdminHub') renderAdminHubView();
  if (section === 'Mensajes') { updateOpponentBanner(); updateUnreadBadge(); renderMessageList(); renderReader(); }
  if (section === 'Plantilla') { document.getElementById('playerCardView').style.display = 'none'; document.getElementById('squadListView').style.display = 'flex'; renderSquadTable(); }
  if (section === 'Táctica') renderTacticsView();
  if (section === 'Partido') renderPartidoView();
  if (section === 'Calendario') renderCalendarioView();
  if (section === 'Entrenamiento') renderEntrenamientoView();
  if (section === 'Área Médica') renderAreaMedicaView();
  if (section === 'Competiciones') renderCompeticionesView();
  applyReadOnlyUiState();
}
document.querySelectorAll('.fm-nav-item').forEach(item => item.addEventListener('click', () => navigateTo(item.dataset.section)));

// ===== INICIALIZACIÓN =====
mountFutbolInLogos();
replaySplash();
enforceSingleGoalkeeper();
initComposeModal();
initTacticsControls();
refreshCompetitionPresets();
updateUnreadBadge();
updateOpponentBanner();
updateMedBadge();
updateSidebarClubBrandingUi();
applyWorkspaceModeUi();
renderMessageList();
renderReader();
renderSquadTable();
renderTacticsView();
updateAuthUi();
if (isSuperAdminSession()) {
  navigateTo('AdminHub');
}