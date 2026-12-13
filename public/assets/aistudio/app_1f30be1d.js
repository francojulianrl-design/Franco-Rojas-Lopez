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
let selectedMsgId = appState.messages[0]?.id || null;
let composeMode = 'individual';
let selectedGroupMembers = new Set(['c2', 'c3', 'c6']);

function updateUnreadBadge() {
  const count = appState.messages.filter(m => m.folder === 'inbox' && m.unread).length;
  const badge = document.getElementById('sidebarUnreadBadge');
  if (!badge) return;
  badge.textContent = count;
  badge.classList.toggle('hidden', count === 0);
}

function renderMessageList() {
  const list = document.getElementById('msgList');
  const filtered = appState.messages.filter(m => {
    if (activeMsgFilter === 'sent') return m.folder === 'sent';
    if (m.folder !== 'inbox') return false;
    if (activeMsgFilter === 'unread') return m.unread;
    if (activeMsgFilter === 'alert') return m.type === 'alert';
    return true;
  });
  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state">No hay mensajes en esta vista.</div>`;
    return;
  }
  list.innerHTML = filtered.map(m => {
    const tag = m.folder === 'sent'
      ? `<span class="tag tag-sent">Enviado • ${m.type === 'group' ? 'Grupal' : 'Individual'}</span>`
      : m.type === 'alert'
        ? `<span class="tag tag-alert">Rival Agendado</span>`
        : m.type === 'group'
          ? `<span class="tag tag-group">Grupal</span>`
          : `<span class="tag tag-indiv">Individual</span>`;
    return `<div class="msg-item ${m.unread ? 'unread' : ''} ${m.id === selectedMsgId ? 'selected' : ''} ${m.type === 'alert' ? 'is-alert' : ''}" data-id="${m.id}">
      <div class="msg-item-top"><span class="msg-sender">${m.unread ? '<span class="unread-dot"></span>' : ''}${escapeHtml(m.folder === 'sent' ? 'Para: ' + m.recipients : m.sender)}</span><span class="msg-date">${escapeHtml(m.date)}</span></div>
      <div class="msg-subject">${escapeHtml(m.subject)}</div><div class="msg-tags">${tag}</div></div>`;
  }).join('');
  list.querySelectorAll('.msg-item').forEach(el => el.addEventListener('click', () => selectMessage(Number(el.dataset.id))));
}

function selectMessage(id) {
  selectedMsgId = id;
  const msg = appState.messages.find(m => m.id === id);
  if (msg && msg.unread && !isReadOnlyUser()) { msg.unread = false; saveState(); updateUnreadBadge(); }
  renderMessageList();
  renderReader();
}

function renderReader() {
  const reader = document.getElementById('msgReader'), msg = appState.messages.find(m => m.id === selectedMsgId);
  if (!msg) {
    reader.innerHTML = `<div class="empty-state" style="margin:auto;">Selecciona un mensaje para leerlo.</div>`;
    return;
  }
  const scoutHtml = msg.opponentData ? `
    <div class="scout-card">
      <div><div class="scout-stat-label">Partido Agendado</div><div class="scout-stat-val text-gold">${escapeHtml(msg.opponentData.rival)}</div><div class="hint-text" style="margin-top:2px;">${escapeHtml(msg.opponentData.matchTime)}</div></div>
      <div><div class="scout-stat-label">Formación Probable</div><div class="scout-stat-val">${escapeHtml(msg.opponentData.formation)}</div></div>
      <div><div class="scout-stat-label">Amenaza Principal</div><div class="scout-stat-val">${escapeHtml(msg.opponentData.threat)}</div></div>
      <div><div class="scout-stat-label">Últimos 5 Partidos</div><div class="form-badges">${msg.opponentData.form.map(r => `<span class="form-b form-${r}">${r}</span>`).join('')}</div></div>
    </div>` : '';
  reader.innerHTML = `
    <div class="reader-scroll">
      <div class="reader-header"><div class="reader-subject">${escapeHtml(msg.subject)}</div><div class="reader-meta"><span>De: <strong>${escapeHtml(msg.sender)}</strong></span><span>Para: <strong>${escapeHtml(msg.recipients)}</strong></span><span>Fecha: <strong>${escapeHtml(msg.date)}</strong></span></div></div>
      ${scoutHtml}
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

function initComposeModal() {
  document.getElementById('selectIndividual').innerHTML = contacts.map(c => `<option value="${c.id}">${escapeHtml(c.name)} (${escapeHtml(c.role)})</option>`).join('');
  const presetsEl = document.getElementById('groupPresets');
  presetsEl.innerHTML = groupPresets.map(g => `<span class="chip" data-preset="${g.id}">${escapeHtml(g.label)}</span>`).join('');
  presetsEl.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
    selectedGroupMembers = new Set(groupPresets.find(p => p.id === ch.dataset.preset).members);
    renderMultiContacts();
  }));
  renderMultiContacts();
}

function renderMultiContacts() {
  const container = document.getElementById('multiContacts');
  container.innerHTML = contacts.map(c => `<span class="chip ${selectedGroupMembers.has(c.id) ? 'selected' : ''}" data-cid="${c.id}">${escapeHtml(c.name)}</span>`).join('');
  container.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
    selectedGroupMembers.has(ch.dataset.cid) ? selectedGroupMembers.delete(ch.dataset.cid) : selectedGroupMembers.add(ch.dataset.cid);
    renderMultiContacts();
  }));
}

document.getElementById('btnCompose').addEventListener('click', () => { if (requireEditPermission()) openModal('composeModal'); });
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
  let recipientLabel = '', replyAuthor = '';
  if (composeMode === 'individual') {
    const c = contacts.find(x => x.id === document.getElementById('selectIndividual').value);
    recipientLabel = c.name; replyAuthor = c.name;
  } else {
    if (!selectedGroupMembers.size) return showToast('Selecciona al menos un destinatario');
    const names = contacts.filter(c => selectedGroupMembers.has(c.id)).map(c => c.name);
    recipientLabel = names.length > 2 ? `Grupo (${names.length} integrantes)` : names.join(', ');
    replyAuthor = names[0];
  }
  const u = getActiveUser();
  const senderLbl = u ? `${u.fullName} (${u.role})` : 'Tú (Entrenador)';
  const newId = Date.now();
  appState.messages.unshift({
    id: newId, folder: 'sent', type: composeMode === 'grupal' ? 'group' : 'individual', unread: false,
    sender: senderLbl, recipients: recipientLabel, date: 'Ahora', subject,
    thread: [{ author: senderLbl, mine: true, time: 'Ahora', text: body }]
  });
  saveState();
  document.getElementById('msgSubjectInput').value = '';
  document.getElementById('msgBodyInput').value = '';
  closeModal('composeModal');
  activeMsgFilter = 'sent';
  document.querySelectorAll('[data-filter]').forEach(p => p.classList.toggle('active', p.dataset.filter === 'sent'));
  selectedMsgId = newId; renderMessageList(); renderReader(); showToast(`Mensaje ${composeMode} enviado`);
  setTimeout(() => {
    appState.messages.unshift({
      id: Date.now() + 1, folder: 'inbox', type: composeMode === 'grupal' ? 'group' : 'individual', unread: true,
      sender: replyAuthor, recipients: 'Entrenador', date: 'Recién', subject: `Re: ${subject}`,
      thread: [{ author: senderLbl, mine: true, time: 'Hace un momento', text: body }, { author: replyAuthor, mine: false, time: 'Recién', text: 'Recibido míster, quedamos totalmente alineados.' }]
    });
    saveState(); updateUnreadBadge(); renderMessageList(); showToast(`Nuevo mensaje recibido de ${replyAuthor}`);
  }, 1700);
});

const sampleRivals = [
  { rival: 'Atlético del Sur', matchTime: 'Miércoles • 21:00 (Visita)', formation: '4-4-2 Clásica', threat: 'R. Gómez (Goleador)', form: ['W', 'D', 'W', 'L', 'W'] },
  { rival: 'Unión Metropolitano', matchTime: 'Sábado • 16:00 (Local)', formation: '3-5-2 Carrileros', threat: 'D. Paredes (Mediapunta)', form: ['D', 'W', 'W', 'W', 'W'] }
];
let rivalIdx = 0;
document.getElementById('btnSimAlert').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const r = sampleRivals[rivalIdx++ % sampleRivals.length];
  appState.messages.unshift({
    id: Date.now(), folder: 'inbox', type: 'alert', unread: true, sender: 'Sistema de Competición y Ojeo', recipients: 'Entrenador', date: 'Recién',
    subject: `Alerta Rival Agendado: ${r.rival}`, opponentData: r,
    thread: [{ author: 'Iván Torres (Ojeador Jefe)', mine: false, time: 'Recién', text: `Alerta previa activada para el encuentro contra ${r.rival} (${r.matchTime}).` }]
  });
  if (!appState.scheduledMatches.some(m => m.rival === r.rival)) {
    appState.scheduledMatches.push({ id: 'm_' + Date.now(), date: TODAY, time: '20:00', competition: 'Liga Nacional', rival: r.rival, venue: 'Local' });
  }
  saveState(); updateUnreadBadge(); renderMessageList(); showToast(`Alerta recibida: ${r.rival}`);
});
document.getElementById('btnSimIncoming').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const c = contacts[Math.floor(Math.random() * contacts.length)];
  appState.messages.unshift({
    id: Date.now(), folder: 'inbox', type: 'individual', unread: true, sender: `${c.name} (${c.role})`, recipients: 'Entrenador', date: 'Recién',
    subject: 'Comentario rápido tras la sesión',
    thread: [{ author: c.name, mine: false, time: 'Recién', text: 'Míster, cuando tengas un minuto repasamos las jugadas de balón parado.' }]
  });
  saveState(); updateUnreadBadge(); renderMessageList(); showToast(`Nuevo mensaje de ${c.name}`);
});
document.getElementById('btnOpenLatestAlert').addEventListener('click', () => {
  const a = appState.messages.find(m => m.type === 'alert');
  if (a) {
    activeMsgFilter = 'all';
    document.querySelectorAll('[data-filter]').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
    selectMessage(a.id);
  }
});
document.querySelectorAll('[data-filter]').forEach(pill => pill.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(p => p.classList.remove('active'));
  pill.classList.add('active'); activeMsgFilter = pill.dataset.filter; renderMessageList();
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

function openPlayerCard(pid) {
  activePlayerId = pid; activeCardTab = 'overview'; perfCompFilter = 'ALL';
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
  btn.classList.add('active'); activeCardTab = btn.dataset.cardtab; renderPlayerCard();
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
function renderPlayerCard() {
  const p = appState.squad.find(x => x.id === activePlayerId); if (!p) return;
  ensurePlayerMedicalData(p);
  const isPl = isPlayerUser();
  const posObj = getPosObj(p.posCode);
  document.getElementById('cardHeaderPlayerName').textContent = `#${p.number} ${p.name} — ${posObj.label}`;
  const body = document.getElementById('playerCardBody'), keyAttrs = new Set(KEY_ATTRS_BY_LINE[posObj.line] || []);

  if (activeCardTab === 'overview') {
    const renderAttrCol = (title, obj, isPhys = false) => `<div><div class="attr-head">${title}</div>${Object.entries(obj).map(([k, v]) => `<div class="attr-line ${keyAttrs.has(k)?'key-attr':''}"><span class="attr-n">${escapeHtml(k)}</span><span class="attr-v ${attrClass(v)}">${v}</span></div>`).join('')}${isPhys?`<div class="phys-extra-rows"><div class="attr-line"><span class="attr-n">Altura</span><span class="attr-v">${p.height} cm</span></div><div class="attr-line"><span class="attr-n">Peso</span><span class="attr-v">${p.weight} kg</span></div></div>`:''}</div>`;
    const { pros, cons, unevaluated } = getTopStrengthsAndWeaknesses(p), latestTest = p.physicalTests[0], cpDesc = findRoleDesc(p.roleCP, 'cp'), spDesc = findRoleDesc(p.roleSP, 'sp'), perfAgg = aggregateMatchStats(p.matchLogs, overviewPerfMode, 'ALL');
    const pitchNodesHtml = POSITIONS_CATALOG.map(pos => { const lvl = p.positions?.[pos.code] || (pos.code === p.posCode ? 'Natural' : ''); return `<div class="pitch-node ${lvl?'lvl-'+lvl:''}" style="left:${pos.coord.x}%; top:${pos.coord.y}%;" title="${escapeHtml(pos.label)}"></div>`; }).join('');
    const av = p.availability || { status: 'Disponible', reason: '', until: '', note: '' };

    const staffAvailCard = !isPl ? `<div class="fm-card"><div class="fitness-split"><div><div class="fm-section-title" style="margin-bottom:4px;"><span>Disponibilidad</span><button class="btn btn-xs edit-only" onclick="openAvailabilityModal()">Cambiar</button></div><div style="margin-bottom:4px;">${availBadgeHtml(p)}</div><div class="text-xs text-muted">${av.status==='No disponible'?`${av.until?'Regreso: '+escapeHtml(av.until)+' • ':''}${escapeHtml(av.note||'Sin observación')}`:escapeHtml(p.medical.notes)}</div></div><div class="fitness-divider"><div class="fm-section-title" style="margin-bottom:4px;">Última Prueba Física</div>${latestTest?`<div class="text-xs tabular"><div class="text-success">Fecha: ${escapeHtml(latestTest.date)}</div><div class="text-muted" style="margin-top:2px;">30m: ${latestTest.sprint30}s • Yo-Yo: Nv ${latestTest.yoyo} • CMJ: ${latestTest.cmj}cm</div></div>`:`<div class="hint-text">Sin pruebas aplicadas</div>`}</div></div></div>` : '';
    const staffMedicalCard = !isPl ? `<div class="fm-card"><div class="fm-section-title">Registro Médico</div><div class="emergency-box-compact"><div class="em-row"><span class="em-k">Estado Médico</span><span class="em-v">${escapeHtml(p.medical.status)}</span></div><div class="em-row"><span class="em-k">Alergias</span><span class="em-v">${escapeHtml(p.medical.allergies)}</span></div><div class="em-row"><span class="em-k">Último chequeo</span><span class="em-v tabular">${escapeHtml(p.medical.lastCheck)}</span></div></div></div>` : '';

    body.innerHTML = `<div class="fm-profile-3col">
      <div class="fm-col">
        <div class="fm-card">
          <div class="enzo-top-id"><img class="enzo-portrait" src="${p.photo}" alt="" /><div class="enzo-side-badges"><span class="enzo-club-tag">${escapeHtml(posObj.short)} • #${p.number}</span><span class="text-xs">${escapeHtml(p.nat)}</span>${availBadgeHtml(p)}${renderMedStatusBadgeHtml(p.clinicalStatus)}<span class="hint-text tabular">${p.height} cm • ${p.weight} kg</span></div></div>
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
    const dayGrp = grpSessions.filter(s => s.date === selectedTrainingDate), dayInd = indSessions.filter(s => s.date === selectedTrainingDate);

    body.innerHTML = `
      <div class="kpi-strip">
        <div class="kpi-box"><div class="kpi-lbl">Carga Asignada</div><div class="kpi-val" style="font-size:16px;"><span class="load-pill load-${normCssToken(tp.workload)}">${escapeHtml(tp.workload)}</span></div></div>
        <div class="kpi-box"><div class="kpi-lbl">Objetivo Técnico / Físico</div><div class="kpi-val" style="font-size:14px;">${escapeHtml(tp.objective || 'Mantenimiento del plantel')}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Entrenamientos Grupales</div><div class="kpi-val tabular text-navy">${grpSessions.length}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Entrenamientos Individuales</div><div class="kpi-val tabular text-royal">${indSessions.length}</div></div>
      </div>
      ${renderMonthlyTrainingCalendarHtml('player', p.id)}
      <div class="panel-box"><div class="fm-section-title"><span>Entrenamientos del ${escapeHtml(formatShortDateEs(selectedTrainingDate))} (Grupales e Individuales)</span><button class="btn btn-xs btn-primary edit-only" onclick="openTrainingSessionModal('individual', ${p.id}, null, '${selectedTrainingDate}')">+ Sesión Individual</button></div><div class="stack-sm">${dayGrp.map(s => renderTrainingSessionCardHtml(s, 'group', null)).join('')}${dayInd.map(s => renderTrainingSessionCardHtml(s, 'individual', p.id)).join('')}${(!dayGrp.length && !dayInd.length) ? `<div class="hint-text">Sin entrenamientos grupales ni individuales asignados en esta fecha.</div>` : ''}</div></div>
      <div class="panel-box"><div class="fm-section-title"><span>Todos tus Entrenamientos Individuales (${indSessions.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openTrainingSessionModal('individual', ${p.id}, null, '${TODAY}')">+ Nueva Sesión Individual</button></div><div class="stack-sm">${indSessions.map(s => renderTrainingSessionCardHtml(s, 'individual', p.id)).join('') || `<div class="empty-state" style="padding:12px;">Sin sesiones individuales asignadas.</div>`}</div></div>`;
  } else if (activeCardTab === 'tests') {
    const ma = p.medicalAssessments || { hooper: [], tqr: [], srpe: [], restq36: [] }, lastHp = ma.hooper[0], lastTq = ma.tqr[0], lastRp = ma.srpe[0], lastRq = ma.restq36[0], weekUa = ma.srpe.reduce((acc, x) => acc + (Number(x.ua) || 0), 0), canAnswer = isPl || !isReadOnlyUser();
    const dayMedTests = getScheduledTestsForDate(selectedMedDate, p.id), dayPhysTests = getScheduledPhysicalTestsForDate(selectedMedDate, p.id);
    const kinInd = (p.kinesioSessions || []).slice().sort((a, b) => b.date.localeCompare(a.date)), kinGrp = (appState.groupRecoverySessions || []).slice().sort((a, b) => b.date.localeCompare(a.date));
    const dayKin = [...kinGrp.filter(s => s.date === selectedMedDate).map(s => ({ s, sc: 'group' })), ...kinInd.filter(s => s.date === selectedMedDate).map(s => ({ s, sc: 'individual' }))];

    body.innerHTML = `
      ${renderMonthlyMedicalCalendarHtml('player', p.id)}
      <div class="panel-box"><div class="fm-section-title"><span>Agenda Área Médica y Pruebas — ${escapeHtml(formatShortDateEs(selectedMedDate))}</span><div style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-xs edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}')">+ Agendar Test</button><button class="btn btn-xs btn-gold edit-only" onclick="openSchedulePhysicalTestModal('${selectedMedDate}')">+ Agendar Prueba Entreno</button></div></div>
        <div class="stack-sm">
          ${dayMedTests.map(t => { const instMeta = MEDICAL_INSTRUMENTS.find(i => i.key === t.instrument) || { name: t.instrument, scale: '' }, done = hasPlayerAnsweredTestOnDate(p, t.instrument, selectedMedDate); return `<div class="medtest-day-card ${done ? 'is-done' : ''}"><div><div class="text-strong">${escapeHtml(instMeta.name)} <span class="comp-pill" style="margin-left:5px;">Test Médico • ${escapeHtml(t.frequency)}</span></div><div class="hint-text">${escapeHtml(instMeta.scale)} • ${escapeHtml(t.time || '')}</div></div><div style="display:flex; gap:8px; align-items:center;"><span class="avail-pill ${done ? 'avail-ok' : 'avail-warn'}">${done ? 'Respondido' : 'Pendiente'}</span>${canAnswer ? `<button type="button" class="btn btn-xs ${done ? '' : 'btn-primary'}" onclick="openMedicalTestModal('${t.instrument}', ${p.id}, '${selectedMedDate}')">${done ? 'Responder de nuevo' : 'Responder Test'}</button>` : ''}</div></div>`; }).join('')}
          ${dayPhysTests.map(pt => { const donePhys = hasPlayerPhysicalTestOnDate(p, selectedMedDate); return `<div class="phystest-day-card"><div><div class="text-strong">${escapeHtml(pt.testName)} <span class="comp-pill" style="margin-left:5px;">Prueba de Entrenamiento • ${escapeHtml(pt.frequency)}</span></div><div class="hint-text">${escapeHtml(pt.time || '')} • Evaluador: ${escapeHtml(pt.evaluator || 'Prep. Física')}${pt.notes ? ' • ' + escapeHtml(pt.notes) : ''}</div></div><div style="display:flex; gap:8px; align-items:center;"><span class="avail-pill ${donePhys ? 'avail-ok' : 'avail-warn'}">${donePhys ? 'Evaluado' : 'Agendada'}</span><button type="button" class="btn btn-xs btn-primary edit-only" onclick="openLogTest(${p.id}, '${selectedMedDate}', '${escapeHtml(pt.testName)}')">Registrar Resultado</button></div></div>`; }).join('')}
          ${dayKin.map(k => renderKinesioSessionCardHtml(k.s, k.sc, k.sc === 'individual' ? p.id : null)).join('')}
          ${(!dayMedTests.length && !dayPhysTests.length && !dayKin.length) ? `<div class="hint-text">No hay tests médicos, pruebas de entrenamiento ni sesiones de kinesiología para este día.</div>` : ''}
        </div>
      </div>
      <div class="inst-cards-grid">
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">Índice de Hooper</div><div class="kpi-val tabular" style="font-size:18px;">${lastHp ? `${lastHp.total} / 28` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastHp ? `S:${lastHp.sleep} F:${lastHp.fatigue} E:${lastHp.stress} D:${lastHp.doms}` : 'Pre-entreno (~30m)'}</div></div>${canAnswer ? `<button class="btn btn-xs btn-primary" onclick="openMedicalTestModal('hooper', ${p.id})">+ Responder</button>` : ''}</div>
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">TQR (6–20)</div><div class="kpi-val tabular" style="font-size:18px;">${lastTq ? `${lastTq.score} / 20` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastTq ? (lastTq.score >= 13 ? 'Recuperación adecuada' : 'Alerta recuperación') : 'Antes 1ra sesión'}</div></div>${canAnswer ? `<button class="btn btn-xs btn-primary" onclick="openMedicalTestModal('tqr', ${p.id})">+ Responder</button>` : ''}</div>
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">s-RPE (Borg CR-10)</div><div class="kpi-val tabular" style="font-size:18px;">${lastRp ? `${lastRp.ua} UA` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">Acumulado: ${weekUa} UA</div></div>${canAnswer ? `<button class="btn btn-xs btn-primary" onclick="openMedicalTestModal('srpe', ${p.id})">+ Responder</button>` : ''}</div>
        <div class="inst-action-card"><div><div class="fm-section-title mb-xs">RESTQ-Sport-36</div><div class="kpi-val tabular" style="font-size:18px;">${lastRq ? `Bal: ${lastRq.balance > 0 ? '+' : ''}${lastRq.balance}` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastRq ? `Est:${lastRq.stressAvg} | Rec:${lastRq.recoveryAvg}` : 'Semanal / Quincenal'}</div></div>${canAnswer ? `<button class="btn btn-xs btn-primary" onclick="openMedicalTestModal('restq36', ${p.id})">+ Responder</button>` : ''}</div>
      </div>
      <div class="form-grid-2"><div class="panel-box"><div class="fm-section-title">Tests Zona Médica: Hooper y TQR</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Instrumento</th><th>Resultado</th></tr></thead><tbody>${[...ma.hooper.map(h => ({ date: h.date, label: 'Hooper', val: `${h.total}/28 (S:${h.sleep} F:${h.fatigue} E:${h.stress} D:${h.doms})` })), ...ma.tqr.map(t => ({ date: t.date, label: 'TQR', val: `${t.score}/20 (${t.score >= 13 ? 'Adecuada' : 'Insuficiente'})` }))].sort((a, b) => b.date.localeCompare(a.date)).map(r => `<tr><td class="tabular">${escapeHtml(r.date)}</td><td><span class="comp-pill">${r.label}</span></td><td class="tabular text-xs">${escapeHtml(r.val)}</td></tr>`).join('') || `<tr><td colspan="3" class="empty-state">Sin tests Hooper/TQR registrados.</td></tr>`}</tbody></table></div>
      <div class="panel-box"><div class="fm-section-title">Tests Zona Médica: s-RPE y RESTQ-Sport-36</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Instrumento</th><th>Resultado</th></tr></thead><tbody>${[...ma.srpe.map(s => ({ date: s.date, label: 's-RPE', val: `${s.ua} UA (CR-10: ${s.rpe} × ${s.minutes}')` })), ...ma.restq36.map(q => ({ date: q.date, label: 'RESTQ-36', val: `Bal ${q.balance > 0 ? '+' : ''}${q.balance} (Est:${q.stressAvg} / Rec:${q.recoveryAvg})` }))].sort((a, b) => b.date.localeCompare(a.date)).map(r => `<tr><td class="tabular">${escapeHtml(r.date)}</td><td><span class="comp-pill">${r.label}</span></td><td class="tabular text-xs">${escapeHtml(r.val)}</td></tr>`).join('') || `<tr><td colspan="3" class="empty-state">Sin s-RPE ni RESTQ-36 registrados.</td></tr>`}</tbody></table></div></div>
      <div class="panel-box"><div class="flex-between mb-sm"><span class="fm-section-title mb-0">Resultados de Pruebas Físicas / de Entrenamiento</span><button class="btn btn-primary edit-only" onclick="openLogTest(${p.id})">+ Registrar Prueba</button></div><table class="squad-table"><thead><tr><th>Fecha</th><th>30m</th><th>Yo-Yo</th><th>CMJ</th><th>Agilidad</th><th>% Grasa</th><th>Pruebas Extras</th><th>Notas</th></tr></thead><tbody>${p.physicalTests.map(t=>`<tr><td class="tabular text-success">${escapeHtml(t.date)}</td><td class="tabular">${t.sprint30?t.sprint30+'s':'-'}</td><td class="tabular">${t.yoyo?'Nv '+t.yoyo:'-'}</td><td class="tabular">${t.cmj?t.cmj+'cm':'-'}</td><td class="tabular">${t.agility?t.agility+'s':'-'}</td><td class="tabular">${t.fat?t.fat+'%':'-'}</td><td>${(t.extras&&t.extras.length)?t.extras.map(ex=>`<span class="extra-pill">${escapeHtml(ex.name)}: ${escapeHtml(ex.value)} ${escapeHtml(ex.unit)}</span>`).join(''):'-'}</td><td class="text-muted">${escapeHtml(t.notes||t.evaluator)}</td></tr>`).join('')||`<tr><td colspan="8" class="empty-state">No hay pruebas físicas registradas.</td></tr>`}</tbody></table></div>`;
  } else if (activeCardTab === 'nextmatch') {
    body.innerHTML = buildNextMatchSharedHtml(isPl);
  } else if (activeCardTab === 'messages') {
    const myMsgs = (appState.messages || []).filter(m => m.playerId === p.id || m.sender.toLowerCase().includes(p.name.toLowerCase()) || m.recipients.toLowerCase().includes(p.name.toLowerCase())), staffOpts = (appState.accounts || []).filter(a => !ROLE_PERMISSIONS[a.role]?.readOnly && a.active !== false);
    body.innerHTML = `<div class="player-msg-layout"><div class="panel-box stack-sm"><div class="fm-section-title mb-0">Enviar Mensaje al Cuerpo Técnico</div><div><label class="field-label">Destinatario</label><select id="playerMsgTo" class="input-control" data-player-action="1"><option value="Todo el Cuerpo Técnico">Todo el Cuerpo Técnico (DT y Staff)</option>${staffOpts.map(a => `<option value="${escapeHtml(a.fullName)} (${escapeHtml(a.role)})">${escapeHtml(a.fullName)} — ${escapeHtml(a.role)}</option>`).join('')}</select></div><div><label class="field-label">Asunto</label><input type="text" id="playerMsgSubject" class="input-control" data-player-action="1" placeholder="Ej. Consulta física o táctica" /></div><div><label class="field-label">Mensaje</label><textarea id="playerMsgBody" class="input-control" rows="4" data-player-action="1" placeholder="Escribe al entrenador o kinesiólogo..."></textarea></div><button type="button" class="btn btn-primary btn-full" onclick="sendPlayerMessageToStaff(${p.id})">Enviar Mensaje</button></div><div class="panel-box stack-md"><div class="fm-section-title mb-0">Mis Conversaciones (${myMsgs.length})</div>${myMsgs.map(m => `<div class="session-card" style="padding:12px;"><div class="flex-between"><div><div class="text-strong">${escapeHtml(m.subject)}</div><div class="hint-text">Para: ${escapeHtml(m.recipients)} • ${escapeHtml(m.date)}</div></div><span class="comp-pill">${m.thread.length} msj.</span></div><div class="thread-box">${m.thread.map(t => `<div class="thread-msg ${t.mine ? 'mine' : ''}" style="margin-left:${t.mine ? '18px' : '0'}; padding:9px 12px;"><div class="thread-author"><span>${escapeHtml(t.author)}</span><span class="text-muted">${escapeHtml(t.time)}</span></div><div>${escapeHtml(t.text)}</div></div>`).join('')}</div><div style="display:flex; gap:8px;"><input type="text" id="pReply_${m.id}" class="input-control" data-player-action="1" placeholder="Responder en este hilo..." /><button type="button" class="btn btn-sm btn-primary" onclick="sendPlayerThreadReply(${p.id}, ${m.id})">Responder</button></div></div>`).join('') || `<div class="empty-state">No tienes conversaciones aún. Envía tu primer mensaje a la izquierda.</div>`}</div></div>`;
  } else if (activeCardTab === 'performance') {
    const logs = p.matchLogs || [], competitions = [...new Set(logs.map(l => l.competition))], byComp = aggregateMatchStats(logs, 'competition', 'ALL'), byPos = aggregateMatchStats(logs, 'posCode', perfCompFilter);
    body.innerHTML = `<div class="flex-between"><div class="fm-section-title mb-0">Estadísticas por Competencia, Videoanálisis y Nota Media</div><button class="btn btn-primary edit-only" onclick="openLogMatchModal()">+ Registrar Partido</button></div>
      <div class="kpi-strip"><div class="kpi-box"><div class="kpi-lbl">Partidos</div><div class="kpi-val tabular">${byComp.total.pj}</div></div><div class="kpi-box"><div class="kpi-lbl">Minutos</div><div class="kpi-val tabular">${byComp.total.min}'</div></div><div class="kpi-box"><div class="kpi-lbl">Goles / Asist.</div><div class="kpi-val tabular"><span class="text-success">${byComp.total.goals}</span> / <span class="text-royal">${byComp.total.assists}</span></div></div><div class="kpi-box"><div class="kpi-lbl">Recuperaciones</div><div class="kpi-val tabular text-success">${byComp.total.rec}</div></div><div class="kpi-box"><div class="kpi-lbl">Tiros (Arco/Desv)</div><div class="kpi-val tabular">${byComp.total.shotsOn} / ${byComp.total.shotsOff}</div></div><div class="kpi-box"><div class="kpi-lbl">Faltas (Fav/Con)</div><div class="kpi-val tabular">${byComp.total.foulFavor} / ${byComp.total.foulContra}</div></div><div class="kpi-box"><div class="kpi-lbl">Nota Promedio DT</div><div class="kpi-val tabular text-navy">${byComp.total.avgRating}</div></div></div>
      <div class="form-grid-2"><div class="panel-box"><div class="fm-section-title">Por Competición</div><table class="squad-table table-compact"><thead><tr><th>Competencia</th><th>PJ</th><th>Min</th><th>G</th><th>A</th><th>Ama</th><th>Roj</th><th>Nota DT</th></tr></thead><tbody>${byComp.rows.map(r=>`<tr><td class="text-strong">${escapeHtml(r.key)}</td><td class="tabular">${r.pj}</td><td class="tabular">${r.min}'</td><td class="tabular">${r.goals}</td><td class="tabular">${r.assists}</td><td class="tabular text-gold">${r.yellow}</td><td class="tabular text-danger">${r.red}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(r.avgRating)}">${r.avgRating}</span></td></tr>`).join('')||`<tr><td colspan="8" class="empty-state">Sin datos.</td></tr>`}</tbody></table></div>
      <div class="panel-box"><div class="fm-section-title"><span>Por Posición Jugada</span><select class="input-control select-auto" data-allow-ro="1" onchange="setPerfCompFilter(this.value)"><option value="ALL" ${perfCompFilter==='ALL'?'selected':''}>Todas</option>${competitions.map(c=>`<option value="${escapeHtml(c)}" ${perfCompFilter===c?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select></div><table class="squad-table table-compact"><thead><tr><th>Posición</th><th>PJ</th><th>Min</th><th>G</th><th>A</th><th>Ama</th><th>Roj</th><th>Nota DT</th></tr></thead><tbody>${byPos.rows.map(r=>`<tr><td class="text-strong">${escapeHtml(getPosObj(r.key).label)}</td><td class="tabular">${r.pj}</td><td class="tabular">${r.min}'</td><td class="tabular">${r.goals}</td><td class="tabular">${r.assists}</td><td class="tabular text-gold">${r.yellow}</td><td class="tabular text-danger">${r.red}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(r.avgRating)}">${r.avgRating}</span></td></tr>`).join('')||`<tr><td colspan="8" class="empty-state">Sin datos.</td></tr>`}</tbody></table></div></div>
      <div class="panel-box"><div class="fm-section-title">Historial Partido a Partido</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Tipo</th><th>Competencia</th><th>Rival</th><th>Pos.</th><th>Min</th><th>G/A</th><th>Videoanálisis Individual</th><th>Nota DT</th><th></th></tr></thead><tbody>${logs.map(l=>{ const isAn = l.analysisType === 'analyzed' || Boolean(l.videoStats), typeBadge = isAn ? `<span class="match-type-badge type-analyzed">Analizado</span>` : `<span class="match-type-badge type-basic">Básico</span>`, vs = l.videoStats, vidCell = vs ? `<span class="video-mini-pill">Rec:${vs.rec}</span> <span class="video-mini-pill">T:${vs.shotsOn}/${vs.shotsOff}</span> <span class="video-mini-pill">F:${vs.foulFavor}/${vs.foulContra}</span>` : `<span class="hint-text">Solo resultado</span>`; return `<tr><td class="tabular text-royal">${escapeHtml(l.date)}</td><td>${typeBadge}</td><td>${escapeHtml(l.competition)}</td><td class="text-strong">${escapeHtml(l.opponent)}</td><td>${escapeHtml(getPosObj(l.posCode).short)}</td><td class="tabular">${l.minutes}'</td><td class="tabular">${l.goals} / ${l.assists}</td><td>${vidCell}</td><td class="tabular"><span class="rating-pill ${ratingPillClass(l.coachRating)}">${Number(l.coachRating).toFixed(1)}</span></td><td><button class="btn btn-icon-del" onclick="deleteMatchLog('${l.id}')">&times;</button></td></tr>`; }).join('')||`<tr><td colspan="10" class="empty-state">Sin partidos registrados.</td></tr>`}</tbody></table></div>`;
  } else if (activeCardTab === 'medical') {
    const av = p.availability || { status: 'Disponible', reason: '', until: '', note: '' };
    body.innerHTML = `<div class="panel-box"><div class="fm-section-title"><span>Estado de Disponibilidad y Clasificación Clínica</span><button class="btn btn-primary edit-only" onclick="openAvailabilityModal()">Editar Disponibilidad</button></div><div class="flex-between" style="justify-content:flex-start; gap:14px; flex-wrap:wrap; font-size:13.5px;"><div>${availBadgeHtml(p)}</div><div>${renderMedStatusBadgeHtml(p.clinicalStatus)}</div>${av.status==='No disponible'?`<div>Regreso: <strong class="tabular">${escapeHtml(av.until||'Sin fecha')}</strong></div>`:''}<div class="text-muted">${escapeHtml(av.note||'Sin observaciones.')}</div></div></div>
      <div class="form-grid-2"><div class="panel-box"><div class="fm-section-title">Contacto de Emergencia</div><div class="stack-sm"><div><label class="field-label">Nombre</label><input id="edEmName" class="input-control" value="${escapeHtml(p.emergency.name)}" /></div><div><label class="field-label">Parentesco</label><input id="edEmRel" class="input-control" value="${escapeHtml(p.emergency.relation)}" /></div><div><label class="field-label">Teléfono</label><input id="edEmPhone" class="input-control" value="${escapeHtml(p.emergency.phone)}" /></div><div><label class="field-label">Notas</label><input id="edEmNotes" class="input-control" value="${escapeHtml(p.emergency.notes||'')}" /></div></div></div>
      <div class="panel-box"><div class="fm-section-title">Registro Médico</div><div class="stack-sm"><div class="form-grid-2"><div><label class="field-label">Estado</label><select id="edMedStatus" class="input-control"><option value="Apto" ${p.medical.status==='Apto'?'selected':''}>Apto</option><option value="Precaución" ${p.medical.status==='Precaución'?'selected':''}>Precaución</option><option value="Lesionado" ${p.medical.status==='Lesionado'?'selected':''}>Lesionado</option></select></div><div><label class="field-label">Fecha</label><input type="date" id="edMedDate" class="input-control" value="${TODAY}" /></div></div><div class="form-grid-2"><div><label class="field-label">Sangre</label><input id="edMedBlood" class="input-control" value="${escapeHtml(p.medical.blood)}" /></div><div><label class="field-label">Alergias</label><input id="edMedAllergies" class="input-control" value="${escapeHtml(p.medical.allergies)}" /></div></div><div><label class="field-label">Observaciones</label><textarea id="edMedNotes" class="input-control" rows="2">${escapeHtml(p.medical.notes)}</textarea></div></div></div></div>
      <div style="display:flex; justify-content:flex-end;"><button class="btn btn-primary edit-only" onclick="saveMedicalAndEmergency()">Guardar Ficha Médica y Emergencia</button></div>`;
  } else if (activeCardTab === 'history') {
    body.innerHTML = `<div class="panel-box"><div class="fm-section-title">Historial Completo de Fechas</div><div class="timeline-list">${p.history.map(h=>`<div class="timeline-item ${h.type==='test'?'is-test':h.type==='med'?'is-med':''}"><div class="timeline-top"><span class="timeline-cat">${escapeHtml(h.category)}</span><span class="tabular">${escapeHtml(h.date)}</span></div><div class="timeline-summary">${escapeHtml(h.summary)}</div>${h.note?`<div class="timeline-note">${escapeHtml(h.note)}</div>`:''}</div>`).join('')||`<div class="empty-state">Sin registros.</div>`}</div></div>`;
  }
  applyReadOnlyUiState();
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
  p.emergency = { name: document.getElementById('edEmName').value.trim(), relation: document.getElementById('edEmRel').value.trim(), phone: document.getElementById('edEmPhone').value.trim(), notes: document.getElementById('edEmNotes').value.trim() };
  const ns = document.getElementById('edMedStatus').value, dv = document.getElementById('edMedDate').value || TODAY, notes = document.getElementById('edMedNotes').value.trim();
  p.medical = { status: ns, blood: document.getElementById('edMedBlood').value.trim(), allergies: document.getElementById('edMedAllergies').value.trim(), lastCheck: dv, notes };
  p.history.unshift({ date: dv, type: 'med', category: 'Actualización Médica', summary: `Estado: ${prev !== ns ? prev + ' → ' + ns : ns}`, note: notes });
  saveState(); renderPlayerCard(); showToast('Ficha médica guardada');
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

function addExtraTestRow(name = '', value = '', unit = '') {
  const row = document.createElement('div'); row.className = 'extra-test-row';
  row.innerHTML = `<input type="text" class="input-control ext-name" placeholder="Nombre (ej. Test Cooper)" value="${escapeHtml(name)}" /><input type="text" class="input-control ext-val tabular" placeholder="Resultado" value="${escapeHtml(value)}" /><input type="text" class="input-control ext-unit" placeholder="Unidad" value="${escapeHtml(unit)}" /><button type="button" class="btn btn-icon-del" onclick="this.parentElement.remove()">&times;</button>`;
  document.getElementById('extraTestsContainer').appendChild(row);
}
document.getElementById('btnAddExtraTestRow').addEventListener('click', () => addExtraTestRow());
function openLogTest(playerId = null, defaultDate = null, defaultNote = '') {
  if (!requireEditPermission()) return;
  const pSel = document.getElementById('testPlayerSelect'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join('');
  const targetPid = playerId || activePlayerId || selectedMedPlayerId || appState.squad[0]?.id; if (targetPid) pSel.value = targetPid;
  document.getElementById('testDateInput').value = defaultDate || TODAY; document.getElementById('testNoteInput').value = defaultNote || '';
  document.getElementById('extraTestsContainer').innerHTML = ''; addExtraTestRow(); openModal('logTestModal');
}
document.getElementById('btnLogTestModal').addEventListener('click', () => openLogTest(activePlayerId));
document.getElementById('btnSaveTest').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const targetPid = Number(document.getElementById('testPlayerSelect').value) || activePlayerId, p = appState.squad.find(x => x.id === targetPid); if (!p) return;
  const dateVal = document.getElementById('testDateInput').value || TODAY, extras = [];
  document.querySelectorAll('.extra-test-row').forEach(row => { const name = row.querySelector('.ext-name').value.trim(), value = row.querySelector('.ext-val').value.trim(), unit = row.querySelector('.ext-unit').value.trim(); if (name && value) extras.push({ name, value, unit }); });
  const testObj = { date: dateVal, evaluator: document.getElementById('testEvalInput').value.trim() || 'Cuerpo Técnico', sprint30: parseFloat(document.getElementById('testSprint').value) || 0, yoyo: parseFloat(document.getElementById('testYoyo').value) || 0, cmj: parseInt(document.getElementById('testCmj').value, 10) || 0, agility: parseFloat(document.getElementById('testAgility').value) || 0, fat: parseFloat(document.getElementById('testFat').value) || 0, extras, notes: document.getElementById('testNoteInput').value.trim() };
  const parts = []; if (testObj.sprint30) parts.push(`30m: ${testObj.sprint30}s`); if (testObj.yoyo) parts.push(`Yo-Yo: Nv ${testObj.yoyo}`); if (testObj.cmj) parts.push(`CMJ: ${testObj.cmj}cm`); if (extras.length) parts.push(`Extras: ${extras.map(e => `${e.name} (${e.value} ${e.unit})`.trim()).join(', ')}`);
  p.physicalTests.unshift(testObj);
  p.history.unshift({ date: dateVal, type: 'test', category: extras.length ? 'Prueba Física + Extras' : 'Prueba Física Aplicada', summary: parts.join(' • ') || 'Evaluación registrada', note: testObj.notes || `Evaluado por ${testObj.evaluator}` });
  saveState(); closeModal('logTestModal');
  if (document.getElementById('playerCardView').style.display === 'flex' && activePlayerId === p.id) renderPlayerCard();
  if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView();
  showToast(`Pruebas guardadas para ${p.name} (${dateVal})`);
});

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
  const np = { id: Date.now(), name, number: num, posCode: npPrincipalPos, positions: { ...npPositions }, roleCP: npRoleCP, roleSP: npRoleSP, age: parseInt(document.getElementById('npAge').value, 10) || 20, nat: document.getElementById('npNat').value.trim() || 'Chileno', height: parseInt(document.getElementById('npHeight').value, 10) || 180, weight: parseFloat(document.getElementById('npWeight').value) || 75, foot: document.getElementById('npFoot').value, phone: document.getElementById('npPhone').value.trim(), personality: document.getElementById('npPersonality').value.trim() || 'Equilibrado', photo, availability: { status: 'Disponible', reason: '', until: '', note: '' }, trainingProfile: { workload: 'Media', objective: 'Mantenimiento físico y táctico', notes: '' }, individualTrainings: [], emergency: { name: document.getElementById('npEmName').value.trim() || 'Por registrar', relation: document.getElementById('npEmRel').value.trim() || '-', phone: document.getElementById('npEmPhone').value.trim() || '-', notes: '' }, medical: { status: document.getElementById('npMedStatus').value, blood: document.getElementById('npBlood').value.trim() || 'O+', allergies: document.getElementById('npAllergies').value.trim() || 'Ninguna', lastCheck: TODAY, notes: 'Ingreso al plantel.' }, stats: buildZeroStats(), matchLogs: [], physicalTests: [], history: [{ date: TODAY, type: 'med', category: 'Alta en Plantilla', summary: `Incorporado en ${getPosObj(npPrincipalPos).label} (Stats en 0)`, note: `CP: ${npRoleCP} • SP: ${npRoleSP}` }] };
  ensurePlayerMedicalData(np); appState.squad.push(np); saveState(); closeModal('addPlayerModal'); renderSquadTable(); showToast(`${name} agregado`);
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

function buildMiniCombinedPitchHtml(cpSlots, spSlots, compact = true, interactive = false) {
  const entries = getCombinedEntries(cpSlots, spSlots), nodes = entries.map(e => {
    const p = appState.squad.find(x => x.id === e.playerId), leftPct = ((e.midCol + 0.5) / 5) * 100, topPct = ((e.midRow + 0.5) / 6) * 100, cpAbbr = e.cpPos ? getRoleAbbr(e.cpPos, e.cpRole, 'cp') : '-', spAbbr = e.spPos ? getRoleAbbr(e.spPos, e.spRole, 'sp') : '-', rolePill = e.mode === 'both' ? `${cpAbbr}/${spAbbr}` : e.mode === 'cpOnly' ? `${cpAbbr} (CP)` : `${spAbbr} (SP)`, posRef = e.cpPos || e.spPos || 'MC_C', posText = e.mode === 'both' ? (e.cpPos === e.spPos ? getPosObj(e.cpPos).short : `${getPosObj(e.cpPos).short}/${getPosObj(e.spPos).short}`) : getPosObj(posRef).short, unavail = p && !isPlayerAvailable(p), surname = p ? p.name.trim().split(' ').slice(-1)[0] : 'Vacío';
    return `<div style="position:absolute; left:${leftPct.toFixed(2)}%; top:${topPct.toFixed(2)}%; transform:translate(-50%,-50%); z-index:3;"><div class="tac-player-node ${unavail ? 'unavailable-node' : ''}" ${interactive ? `draggable="true" data-combidx="${e.entryIdx}"` : ''} style="${interactive ? 'cursor:grab;' : 'cursor:default;'} ${!p ? 'opacity:0.75;' : ''}" title="${p ? escapeHtml(p.name + ' (Promedio CP / SP)') : 'Sin asignar'}"><span class="tac-shirt-num tabular">${p ? p.number : '-'}</span><span class="tac-role-pill ${roleLineColorClass(posRef)}">${escapeHtml(rolePill)}</span>${!compact ? `<span class="tac-pos-sub">${escapeHtml(posText)}</span>` : ''}<span class="tac-pname">${escapeHtml(p ? surname : posText)}</span></div></div>`;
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
  if (phase === 'combined') return `<div class="pitch-panel"><div class="pitch-panel-top"><span class="phase-tag">Vista Combinada (Promedio CP / SP)</span><span class="hint-text">Arrastra sobre otro jugador para intercambiar</span></div>${buildMiniCombinedPitchHtml(appState.tactics.cpSlots, appState.tactics.spSlots, false, true)}</div>`;
  const slots = getPhaseSlots(phase), otherPhase = phase === 'cp' ? 'sp' : 'cp', otherSlots = getPhaseSlots(otherPhase), sys = detectTacticalSystem(slots), cellMap = new Map(); slots.forEach(s => cellMap.set(`${s.row}-${s.col}`, s));
  let cellsHtml = '';
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) {
    const slot = cellMap.get(`${r}-${c}`);
    if (slot) { const p = appState.squad.find(x => x.id === slot.playerId), abbr = getRoleAbbr(slot.pos, slot.role, phase), suit = getPosSuitabilityText(p, slot.pos), unavail = p && !isPlayerAvailable(p), surname = p ? p.name.trim().split(' ').slice(-1)[0] : 'Vacío', otherSlot = p ? otherSlots.find(o => o.playerId === p.id) : null, similHtml = !p ? '' : otherSlot ? `<span class="tac-simil-sub is-${otherPhase}">${otherPhase.toUpperCase()}: ${escapeHtml(getPosObj(otherSlot.pos).short)}</span>` : `<span class="tac-simil-sub is-none">${otherPhase.toUpperCase()}: Sin asignar</span>`; cellsHtml += `<div class="vp-cell" data-vphase="${phase}" data-vrow="${r}" data-vcol="${c}" data-slotidx="${slot.slotIdx}"><div class="tac-player-node ${!suit.ok ? 'unfamiliar' : ''} ${unavail ? 'unavailable-node' : ''}" draggable="true" data-dragslot="${slot.slotIdx}" data-dragphase="${phase}" data-pid="${p ? p.id : ''}"><span class="tac-shirt-num tabular">${p ? p.number : '-'}</span><span class="tac-role-pill ${roleLineColorClass(slot.pos)}">${escapeHtml(abbr)}</span><span class="tac-pos-sub">${escapeHtml(getPosObj(slot.pos).short)}</span>${similHtml}<span class="tac-pname">${escapeHtml(surname)}</span></div></div>`; }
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
    grid.querySelectorAll('[data-combidx]').forEach(node => { const idx = Number(node.dataset.combidx); node.addEventListener('dragstart', e => { if (isReadOnlyUser()) { e.preventDefault(); return; } dragCombinedIdx = idx; e.dataTransfer.effectAllowed = 'move'; }); node.addEventListener('dragover', e => { if (dragCombinedIdx !== null && dragCombinedIdx !== idx) { e.preventDefault(); node.classList.add('simil-active-node'); } }); node.addEventListener('dragleave', () => node.classList.remove('simil-active-node')); node.addEventListener('drop', e => { e.preventDefault(); node.classList.remove('simil-active-node'); if (!requireEditPermission()) return; if (dragCombinedIdx === null || dragCombinedIdx === idx) return; swapCombinedPlayers(entries[dragCombinedIdx], entries[idx]); dragCombinedIdx = null; saveState(); renderTacticsView(); showToast('Jugadores intercambiados en Con posesión y Sin posesión'); }); node.addEventListener('click', () => openTacCombinedModal(entries[idx])); });
  } else {
    grid.querySelectorAll('.tac-player-node').forEach(node => {
      node.addEventListener('dragstart', e => { if (isReadOnlyUser()) { e.preventDefault(); return; } dragPayload = { slotIdx: Number(node.dataset.dragslot), phase: node.dataset.dragphase }; e.dataTransfer.effectAllowed = 'move'; });
      node.addEventListener('click', () => openTacSlotModal(Number(node.dataset.dragslot), node.dataset.dragphase));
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
function changeSlotRoleFromTable(phase, slotIdx, roleName) { if (!requireEditPermission()) return; const s = getPhaseSlots(phase)[slotIdx]; if (!s) return; s.role = roleName; saveState(); renderTacticsView(); }
function formatPlayerKnownPositions(p) { return p ? Object.keys(p.positions || { [p.posCode]: 'Natural' }).map(c => getPosObj(c).short).join(', ') : '-'; }
function assignCombinedPlayerFromTable(entryIdx, newPidStr) { if (!requireEditPermission()) return; const entries = getCombinedEntries(appState.tactics.cpSlots, appState.tactics.spSlots), entry = entries[entryIdx]; if (!entry) return; const newPid = newPidStr ? Number(newPidStr) : null, assignInArr = (arr, slotIdx) => { if (slotIdx === null) return; if (newPid) { const dup = arr.find(s => s.playerId === newPid && s.slotIdx !== slotIdx); if (dup) dup.playerId = arr[slotIdx].playerId; } arr[slotIdx].playerId = newPid; }; assignInArr(appState.tactics.cpSlots, entry.cpSlotIdx); assignInArr(appState.tactics.spSlots, entry.spSlotIdx); saveState(); renderTacticsView(); showToast('Jugador actualizado en ambas fases'); }

function renderTacticsRosterAndSubs() {
  const phase = appState.tactics.phaseView, cpSlots = appState.tactics.cpSlots, spSlots = appState.tactics.spSlots, activeUsedIds = phase === 'cp' ? new Set(cpSlots.map(s => s.playerId).filter(Boolean)) : phase === 'sp' ? new Set(spSlots.map(s => s.playerId).filter(Boolean)) : new Set([...cpSlots, ...spSlots].map(s => s.playerId).filter(Boolean)), benchPlayers = appState.squad.filter(p => !activeUsedIds.has(p.id)), subsIds = benchPlayers.slice(0, 9).map(p => p.id);
  appState.tactics.subs = subsIds; document.getElementById('subsCountLabel').textContent = `${subsIds.length} de 9`;
  document.getElementById('subsGrid').innerHTML = subsIds.map((pid, i) => { const p = appState.squad.find(x => x.id === pid), unavail = !isPlayerAvailable(p); return `<div class="sub-chip ${unavail ? 'is-unavail' : ''}" onclick="openSwapSubPrompt(${p.id})"><span><strong class="text-royal">S${i + 1}</strong> ${escapeHtml(p.name.split(' ').slice(-1)[0])}</span><span class="sub-pos-lbl">${unavail ? escapeHtml(p.availability.reason) : escapeHtml(getPosObj(p.posCode).short)}</span></div>`; }).join('');
  document.getElementById('tacSquadTotal').textContent = `${appState.squad.length} en plantel`;
  const thead = document.querySelector('.tac-roster-panel thead');
  if (phase === 'both') {
    thead.innerHTML = `<tr><th>CP</th><th>Jugador (Con Balón)</th><th>SP</th><th>Jugador (Sin Balón)</th></tr>`;
    const rows = cpSlots.map((cs, i) => { const ss = spSlots[i], optsCP = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === cs.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)}</option>`).join(''), optsSP = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === ss.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)}</option>`).join(''); return `<tr><td><span class="sit-badge sit-cp">${escapeHtml(getPosObj(cs.pos).short)}</span></td><td><select class="input-control" style="padding:3px 6px; font-size:12px;" onchange="assignPlayerToSlot('cp', ${i}, this.value)">${optsCP}</select></td><td><span class="sit-badge sit-sp">${escapeHtml(getPosObj(ss.pos).short)}</span></td><td><select class="input-control" style="padding:3px 6px; font-size:12px;" onchange="assignPlayerToSlot('sp', ${i}, this.value)">${optsSP}</select></td></tr>`; }).join('');
    document.getElementById('tacSelectionTableBody').innerHTML = rows + benchPlayers.map((p, i) => `<tr class="row-dimmed"><td><span class="sit-badge sit-sub">S${i + 1}</span></td><td colspan="2" class="text-strong">${p.number}. ${escapeHtml(p.name)} (${escapeHtml(getPosObj(p.posCode).short)})</td><td>${availBadgeHtml(p, true)}</td></tr>`).join(''); return;
  }
  if (phase === 'combined') {
    const entries = getCombinedEntries(cpSlots, spSlots); thead.innerHTML = `<tr><th>Pos CP</th><th>Pos SP</th><th>Roles (CP / SP)</th><th>Jugador (Ambos)</th><th>Posiciones</th><th>Disp.</th><th>Gol</th><th>Asis</th><th>Ama</th><th>Roj</th><th>Media</th></tr>`;
    const rows = entries.map(e => { const p = appState.squad.find(x => x.id === e.playerId), agg = p ? aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total : { goals: 0, assists: 0, yellow: 0, red: 0, avgRating: '-', pj: 0 }, opts = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === e.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)} (${getPosObj(sq.posCode).short})${!isPlayerAvailable(sq) ? ' [No disp.]' : ''}</option>`).join(''); return `<tr><td>${e.cpPos ? `<span class="sit-badge sit-cp">${escapeHtml(getPosObj(e.cpPos).short)}</span>` : '<span class="text-muted">-</span>'}</td><td>${e.spPos ? `<span class="sit-badge sit-sp">${escapeHtml(getPosObj(e.spPos).short)}</span>` : '<span class="text-muted">-</span>'}</td><td style="font-size:11.5px; cursor:pointer;" onclick="openTacCombinedModalByIdx(${e.entryIdx})" title="Clic para editar roles CP y SP"><span class="text-royal">${escapeHtml(e.cpRole)}</span><br><span class="text-gold">${escapeHtml(e.spRole)}</span></td><td><select class="input-control" style="padding:3px 6px; font-size:12px; min-width:160px;" onchange="assignCombinedPlayerFromTable(${e.entryIdx}, this.value)">${opts}</select></td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${p ? availBadgeHtml(p, true) : '-'}</td><td class="tabular">${p ? agg.goals : '-'}</td><td class="tabular">${p ? agg.assists : '-'}</td><td class="tabular text-gold">${p ? agg.yellow : '-'}</td><td class="tabular text-danger">${p ? agg.red : '-'}</td><td class="tabular">${p && agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join('');
    document.getElementById('tacSelectionTableBody').innerHTML = rows + benchPlayers.map((p, i) => { const agg = aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total; return `<tr class="row-dimmed"><td><span class="sit-badge sit-sub">S${i + 1}</span></td><td>-</td><td class="hint-text">${escapeHtml(p.roleCP)} / ${escapeHtml(p.roleSP)}</td><td class="text-strong">${p.number}. ${escapeHtml(p.name)}</td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${availBadgeHtml(p, true)}</td><td class="tabular">${agg.goals}</td><td class="tabular">${agg.assists}</td><td class="tabular text-gold">${agg.yellow}</td><td class="tabular text-danger">${agg.red}</td><td class="tabular">${agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join(''); return;
  }
  const slots = getPhaseSlots(phase), otherPhase = phase === 'cp' ? 'sp' : 'cp', otherSlots = getPhaseSlots(otherPhase), roleHeader = phase === 'sp' ? 'Rol Sin Balón (SP)' : 'Rol Con Balón (CP)', similHeader = phase === 'cp' ? 'Símil SP' : 'Símil CP';
  thead.innerHTML = `<tr><th>Pos</th><th>${similHeader}</th><th>${roleHeader}</th><th>Nombre</th><th>Posiciones</th><th>Disp.</th><th>Gol</th><th>Asis</th><th>Ama</th><th>Roj</th><th>Media</th></tr>`;
  const starterRows = slots.map(s => { const p = appState.squad.find(x => x.id === s.playerId), agg = p ? aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total : { goals: 0, assists: 0, yellow: 0, red: 0, avgRating: '-', pj: 0 }, opts = `<option value="">-- Vacío --</option>` + appState.squad.map(sq => `<option value="${sq.id}" ${sq.id === s.playerId ? 'selected' : ''}>${sq.number}. ${escapeHtml(sq.name)} (${getPosObj(sq.posCode).short})${!isPlayerAvailable(sq) ? ' [No disp.]' : ''}</option>`).join(''), rList = getRolesForPos(s.pos, phase), otherSlot = p ? otherSlots.find(o => o.playerId === p.id) : null, similCell = !p ? '-' : otherSlot ? `<span class="sit-badge ${otherPhase === 'sp' ? 'sit-sp' : 'sit-cp'}">${escapeHtml(getPosObj(otherSlot.pos).short)}</span> <span class="hint-text">${escapeHtml(getRoleAbbr(otherSlot.pos, otherSlot.role, otherPhase))}</span>` : `<span class="hint-text">No en ${otherPhase.toUpperCase()}</span>`; return `<tr><td><span class="sit-badge ${phase === 'sp' ? 'sit-sp' : 'sit-cp'}">${escapeHtml(getPosObj(s.pos).short)}</span></td><td style="white-space:nowrap;">${similCell}</td><td><select class="input-control" style="padding:3px 6px; font-size:12px; min-width:160px;" onchange="changeSlotRoleFromTable('${phase}', ${s.slotIdx}, this.value)">${rList.map(r => `<option value="${escapeHtml(r.name)}" ${r.name === s.role ? 'selected' : ''}>${escapeHtml(r.name)}</option>`).join('')}</select></td><td><select class="input-control" style="padding:3px 6px; font-size:12px; min-width:160px;" onchange="assignPlayerToSlot('${phase}', ${s.slotIdx}, this.value)">${opts}</select></td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${p ? availBadgeHtml(p, true) : '-'}</td><td class="tabular">${p ? agg.goals : '-'}</td><td class="tabular">${p ? agg.assists : '-'}</td><td class="tabular text-gold">${p ? agg.yellow : '-'}</td><td class="tabular text-danger">${p ? agg.red : '-'}</td><td class="tabular">${p && agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join('');
  document.getElementById('tacSelectionTableBody').innerHTML = starterRows + benchPlayers.map((p, i) => { const agg = aggregateMatchStats(p.matchLogs, 'competition', 'ALL').total, otherSlot = otherSlots.find(o => o.playerId === p.id), similCell = otherSlot ? `<span class="sit-badge ${otherPhase === 'sp' ? 'sit-sp' : 'sit-cp'}">${escapeHtml(getPosObj(otherSlot.pos).short)}</span>` : '-'; return `<tr class="row-dimmed"><td><span class="sit-badge sit-sub">S${i + 1}</span></td><td>${similCell}</td><td class="hint-text">${escapeHtml(phase === 'sp' ? p.roleSP : p.roleCP)}</td><td class="text-strong">${p.number}. ${escapeHtml(p.name)}</td><td class="hint-text">${escapeHtml(formatPlayerKnownPositions(p))}</td><td>${availBadgeHtml(p, true)}</td><td class="tabular">${agg.goals}</td><td class="tabular">${agg.assists}</td><td class="tabular text-gold">${agg.yellow}</td><td class="tabular text-danger">${agg.red}</td><td class="tabular">${agg.pj ? `<span class="rating-pill ${ratingPillClass(agg.avgRating)}">${agg.avgRating}</span>` : '-'}</td></tr>`; }).join('');
}

function assignPlayerToSlot(phase, slotIdx, playerIdStr) { if (!requireEditPermission()) return; const pid = playerIdStr ? Number(playerIdStr) : null, slots = getPhaseSlots(phase); if (pid) { const ex = slots.find(s => s.playerId === pid && s.slotIdx !== slotIdx); if (ex) ex.playerId = slots[slotIdx].playerId; } slots[slotIdx].playerId = pid; saveState(); renderTacticsView(); }
function openSwapSubPrompt(subPid) { if (!requireEditPermission()) return; const sub = appState.squad.find(p => p.id === subPid); if (!sub) return; if (appState.tactics.phaseView === 'combined') { const entries = getCombinedEntries(appState.tactics.cpSlots, appState.tactics.spSlots), targetEntry = entries.find(e => e.cpPos === sub.posCode) || entries.find(e => getPosObj(e.cpPos || e.spPos).line === getPosObj(sub.posCode).line) || entries[entries.length - 1]; return openTacCombinedModal(targetEntry, subPid); } const ph = appState.tactics.phaseView === 'sp' ? 'sp' : 'cp', slots = getPhaseSlots(ph), target = slots.find(s => s.pos === sub.posCode) || slots.find(s => getPosObj(s.pos).line === getPosObj(sub.posCode).line) || slots[10]; openTacSlotModal(target.slotIdx, ph, subPid); }
function openTacCombinedModalByIdx(entryIdx) { const entries = getCombinedEntries(appState.tactics.cpSlots, appState.tactics.spSlots); if (entries[entryIdx]) openTacCombinedModal(entries[entryIdx]); }

function openTacCombinedModal(entry, preselectPid = null) {
  if (!requireEditPermission()) return;
  tsEditPhase = 'combined'; tsEditCpIdx = entry.cpSlotIdx; tsEditSpIdx = entry.spSlotIdx; tsTempPlayerId = preselectPid !== null ? preselectPid : entry.playerId; tsTempRoleCP = entry.cpSlotIdx !== null ? appState.tactics.cpSlots[entry.cpSlotIdx].role : ''; tsTempRoleSP = entry.spSlotIdx !== null ? appState.tactics.spSlots[entry.spSlotIdx].role : ''; tsActiveMode = entry.cpSlotIdx !== null ? 'cp' : 'sp';
  document.getElementById('tacSlotModalTitle').textContent = 'Combinada: Jugador en Ambas Fases y Roles CP / SP'; document.getElementById('tsPhasePosLabel').textContent = 'Posición en Combinada (CP / SP)';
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
  container.innerHTML = roles.map(r => `<div class="role-option-card ${r.name === selected ? 'selected' : ''}" data-tsrole="${escapeHtml(r.name)}"><div class="role-opt-title flex-between"><span>${escapeHtml(r.name)}</span>${r.name === playerPref ? '<span class="text-success" style="font-size:11px;">Rol propio</span>' : ''}</div><div class="role-opt-desc">${escapeHtml(r.desc)}</div></div>`).join('');
  container.querySelectorAll('[data-tsrole]').forEach(card => card.addEventListener('click', () => { if (tsEditPhase === 'combined') { if (mode === 'cp') tsTempRoleCP = card.dataset.tsrole; else tsTempRoleSP = card.dataset.tsrole; } else tsTempRole = card.dataset.tsrole; renderTacSlotValidation(); renderTacSlotRoles(); }));
}
document.getElementById('btnSaveTacSlot').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  if (tsEditPhase === 'combined') { const updatePhase = (arr, idx, roleVal) => { if (idx === null) return; if (tsTempPlayerId) { const dup = arr.find(s => s.playerId === tsTempPlayerId && s.slotIdx !== idx); if (dup) dup.playerId = arr[idx].playerId; } arr[idx].playerId = tsTempPlayerId; arr[idx].role = roleVal; }; updatePhase(appState.tactics.cpSlots, tsEditCpIdx, tsTempRoleCP); updatePhase(appState.tactics.spSlots, tsEditSpIdx, tsTempRoleSP); saveState(); closeModal('tacSlotModal'); renderTacticsView(); return showToast('Jugador y roles actualizados en ambas fases'); }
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
  selectedPlayedMatchId = matchId; appState.liveAnalysis = createDefaultLiveAnalysis(); liveAnalysisViewMode = 'tagger'; saveState(); switchPartidoTab('history'); showToast('Partido analizado guardado en Historial y Competición');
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
  selectedPlayedMatchId = matchId; appState.liveAnalysis = createDefaultLiveAnalysis(); saveState(); switchPartidoTab('history'); showToast(`Partido básico vs ${record.rival} guardado`);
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

    body.innerHTML = `<div class="match-history-layout"><div class="match-list-card"><div class="match-list-head">Partidos Jugados (${matches.length})</div>${matches.map(m => `<div class="match-hist-item ${m.id === selMatch.id ? 'selected' : ''}" onclick="selectedPlayedMatchId='${m.id}'; renderPartidoView();"><div class="flex-between"><span class="hint-text tabular">${escapeHtml(m.date)} • ${escapeHtml(m.competition)}</span><span class="score-badge ${resClass(m)}">${resLetter(m)} ${m.goalsFor}-${m.goalsAgainst}</span></div><div class="flex-between"><span class="text-strong">vs ${escapeHtml(m.rival)} <span class="hint-text">(${escapeHtml(m.venue)})</span></span>${typeBadgeHtml(m)}</div></div>`).join('')}</div>
      <div class="stack-md"><div class="scoreboard-hero"><div><div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;"><span style="font-size:12px; color:#cbd5e1;">${escapeHtml(selMatch.competition)} • ${escapeHtml(selMatch.date)} (${escapeHtml(selMatch.venue)})</span>${typeBadgeHtml(selMatch)}</div><div style="font-size:18px; margin-top:4px; font-weight:700;">Mi Club FC <span style="color:#cbd5e1; font-weight:400;">vs</span> ${escapeHtml(selMatch.rival)}</div><div style="font-size:12px; color:#cbd5e1; margin-top:3px;">Sistema: <span class="tabular" style="color:#f3d27a; font-weight:700;">CP ${escapeHtml(mCpShape)} / SP ${escapeHtml(mSpShape)}</span> • ${escapeHtml(selMatch.style)}</div></div><div style="text-align:right;"><div class="scoreboard-score tabular">${selMatch.goalsFor} - ${selMatch.goalsAgainst}</div><button class="btn btn-icon-del edit-only" style="margin-top:4px;" onclick="deletePlayedMatch('${selMatch.id}')">Eliminar</button></div></div>${heatmapHtml}${videoBoxHtml}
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
      if (!slots.length) slots.push(`<div class="cal-slot-pill slot-rest">Descanso</div>`);

      daysHtml += `<div class="train-day-cell ${isOther ? 'is-other-month' : ''} ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" onclick="selectTrainingDay('${iso}', '${context}')"><div class="train-day-top"><span class="train-day-num">${curDate.getDate()}</span><span class="train-day-add edit-only" onclick="event.stopPropagation(); openTrainingSessionModal('${addScope}', ${addPidArg}, null, '${iso}')">+ Sesión</span></div>${slots.slice(0, 3).join('')}</div>`;
    }
    weeksHtml += `<div class="train-cal-week"><div class="train-week-style-box"><span class="week-style-lbl">Estilo Semanal</span><select class="week-style-select" onchange="updateWeekStyle('${monIso}', this.value)">${styleOpts.map(op => `<option value="${op}" ${curStyle === op ? 'selected' : ''}>${op}</option>`).join('')}</select></div>${daysHtml}</div>`;
  }

  return `<div class="cal-toolbar"><div class="cal-nav-group"><button class="btn btn-sm" onclick="shiftCalendarMonth(-1)">&lt;</button><span class="cal-month-title">${MONTH_NAMES_ES[calViewMonth]} ${calViewYear}</span><button class="btn btn-sm" onclick="shiftCalendarMonth(1)">&gt;</button><button class="btn btn-sm" onclick="goCalendarToday()">Hoy</button></div><div class="cal-legend"><span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--success);"></span>Físico</span><span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--rm-navy-soft);"></span>Técnico</span><span class="cal-leg-item"><span class="cal-leg-dot" style="background:#cbd5e1;"></span>Táctico</span><span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--rm-gold);"></span>Recuperación</span>${pObj ? `<span class="cal-leg-item"><span class="cal-leg-dot" style="background:#7c3aed;"></span>Individual</span>` : ''}<span class="cal-leg-item"><span class="cal-leg-dot" style="background:#0B0D11; border-left:2px solid var(--rm-gold);"></span>Partido</span></div></div>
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
function deleteScheduledFixture(id) { if (!requireEditPermission()) return; appState.scheduledMatches = (appState.scheduledMatches || []).filter(m => m.id !== id); if (appState.liveAnalysis?.scheduledId === id) appState.liveAnalysis.scheduledId = null; selectedFixtureKey = null; saveState(); renderCalendarioView(); showToast('Partido eliminado de la agenda'); }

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
  appState.scheduledMatches.push(newMatch); selectedFixtureKey = 'sched_' + newMatch.id; saveState(); closeModal('scheduleMatchModal'); activeCalTab = 'fixtures'; document.querySelectorAll('[data-caltab]').forEach(b => b.classList.toggle('active', b.dataset.caltab === 'fixtures')); renderCalendarioView(); showToast(`Partido agendado en ${newMatch.competition}: vs ${rival}`);
});

// ===== MÓDULO ENTRENAMIENTO =====
let activeTrainTab = 'group', selectedTrainPlayerId = appState.squad[0]?.id || null, trainPlayerQuery = '';
function switchEntrenamientoTab(tab) { activeTrainTab = tab; document.querySelectorAll('[data-traintab]').forEach(b => b.classList.toggle('active', b.dataset.traintab === tab)); renderEntrenamientoView(); }
document.querySelectorAll('[data-traintab]').forEach(b => b.addEventListener('click', () => switchEntrenamientoTab(b.dataset.traintab)));
document.getElementById('btnOpenNewGroupTraining').addEventListener('click', () => openTrainingSessionModal('group', null, null, selectedTrainingDate || TODAY));

const sessionObjectUrls = {};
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
  if (media.type === 'link') { if (!/^https?:\/\//i.test(src) && !src.startsWith('blob:') && !src.startsWith('data:')) src = 'https://' + src; window.open(src, '_blank', 'noopener'); return; }
  document.getElementById('mpModalTitle').textContent = media.label || media.fileName || 'Recurso de Sesión';
  const body = document.getElementById('mpModalBody');
  if (media.type === 'video') { const isDirectVideo = src.startsWith('blob:') || src.startsWith('data:video') || /\.(mp4|webm|ogg)(\?|$)/i.test(src); body.innerHTML = isDirectVideo ? `<video class="video-player-box" controls autoplay src="${escapeHtml(src)}"></video>` : `<div class="stack-sm"><p class="text-xs text-muted">Enlace externo de video:</p><a class="btn btn-primary" href="${escapeHtml(src)}" target="_blank" rel="noopener">Abrir Video en Nueva Pestaña</a></div>`; }
  else if (media.type === 'pdf') body.innerHTML = `<iframe class="pdf-frame-box" src="${escapeHtml(src)}"></iframe><div style="display:flex; justify-content:flex-end;"><a class="btn btn-primary btn-sm" href="${escapeHtml(src)}" target="_blank" rel="noopener">Abrir PDF completo</a></div>`;
  openModal('mediaPreviewModal');
}
function closeMediaPreview() { document.getElementById('mpModalBody').innerHTML = ''; closeModal('mediaPreviewModal'); }

function renderTrainingSessionCardHtml(s, scope, playerId, compact = false) {
  const acts = s.activities || [], pidArg = playerId ? playerId : 'null';
  const activitiesHtml = compact
    ? `<div class="compact-act-list">${acts.map(a => `<div class="compact-act-card"><div class="compact-act-top"><div style="display:flex; gap:5px; align-items:center;"><span class="comp-pill">${escapeHtml(a.type)}</span><span class="load-pill load-${normCssToken(a.load)}">${escapeHtml(a.load)}</span></div><span class="tabular text-royal text-xs"><strong>${escapeHtml(a.measureValue)}</strong></span></div><div class="compact-act-title">${escapeHtml(a.exercise)}</div>${a.description ? `<div class="compact-act-desc">${escapeHtml(a.description)}</div>` : ''}</div>`).join('')}</div>`
    : `<div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Tipo</th><th>Ejercicio</th><th>Descripción</th><th>Carga</th><th>Medición</th></tr></thead><tbody>${acts.map(a => `<tr><td><span class="comp-pill">${escapeHtml(a.type)}</span></td><td class="text-strong">${escapeHtml(a.exercise)}</td><td class="text-xs">${escapeHtml(a.description || '-')}</td><td><span class="load-pill load-${normCssToken(a.load)}">${escapeHtml(a.load)}</span></td><td class="tabular text-royal">${escapeHtml(a.measureType)}: <strong>${escapeHtml(a.measureValue)}</strong></td></tr>`).join('')}</tbody></table></div>`;
  const scopeTag = scope === 'individual' ? `<span class="match-type-badge type-analyzed" style="background:#7c3aed;border-color:#7c3aed;color:#fff;">Individual</span>` : `<span class="comp-pill">Grupal</span>`;
  return `<div class="session-card" style="${scope === 'individual' ? 'border-left-color:#7c3aed;' : ''}"><div class="session-card-head"><div><div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;"><div class="session-title">${escapeHtml(s.title)}</div>${scopeTag}</div><div class="session-meta tabular">${escapeHtml(formatShortDateEs(s.date))} • ${escapeHtml(s.turn)} • ${acts.length} act.</div></div><div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;"><span class="load-pill load-${normCssToken(s.load)}">Carga ${escapeHtml(s.load)}</span><button class="btn btn-xs edit-only" onclick="openTrainingSessionModal('${scope}', ${pidArg}, '${s.id}')">Editar</button><button class="btn btn-icon-del" onclick="deleteTrainingSession('${scope}', ${pidArg}, '${s.id}')">&times;</button></div></div>${renderMediaBadgeButton(s) ? `<div>${renderMediaBadgeButton(s)}</div>` : ''}${activitiesHtml}${s.notes ? `<div class="hint-text">Notas: <span class="text-secondary">${escapeHtml(s.notes)}</span></div>` : ''}</div>`;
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
    body.innerHTML = `<div class="train-group-layout"><div class="stack-md">${renderMonthlyTrainingCalendarHtml('train')}<div class="panel-box"><div class="fm-section-title"><span>Todas las Sesiones Grupales Programadas (${upcomingSessions.length})</span><button class="btn btn-sm btn-primary edit-only" onclick="openTrainingSessionModal('group', null, null, '${selectedTrainingDate}')">+ Nueva Sesión Grupal</button></div><div class="stack-sm">${upcomingSessions.map(s => renderTrainingSessionCardHtml(s, 'group', null)).join('') || `<div class="empty-state">No hay sesiones grupales programadas.</div>`}</div></div></div><div class="stack-md"><div class="panel-box"><div class="fm-section-title"><span>Día: ${escapeHtml(formatShortDateEs(selectedTrainingDate))}</span><button class="btn btn-xs btn-primary edit-only" onclick="openTrainingSessionModal('group', null, null, '${selectedTrainingDate}')">+ Añadir</button></div><div class="stack-sm">${daySessions.length ? daySessions.map(s => renderTrainingSessionCardHtml(s, 'group', null, true)).join('') : `<div class="empty-state" style="padding:18px 8px;">Sin sesión grupal en esta fecha.</div>`}</div></div></div></div>`;
  } else {
    const filteredSquad = appState.squad.filter(p => { const q = trainPlayerQuery.toLowerCase(); return !q || p.name.toLowerCase().includes(q) || String(p.number).includes(q); });
    const selPlayer = filteredSquad.find(p => p.id === selectedTrainPlayerId) || filteredSquad[0] || appState.squad[0];
    if (selPlayer) selectedTrainPlayerId = selPlayer.id;
    if (selPlayer && !selPlayer.trainingProfile) selPlayer.trainingProfile = { workload: isPlayerAvailable(selPlayer) ? 'Media' : 'Descarga', objective: 'Mantenimiento físico y táctico', notes: '' };
    if (selPlayer && !selPlayer.individualTrainings) selPlayer.individualTrainings = [];
    const latestTest = selPlayer?.physicalTests?.[0], perfTotal = selPlayer ? aggregateMatchStats(selPlayer.matchLogs, 'competition', 'ALL').total : { pj: 0, avgRating: '-' }, tp = selPlayer?.trainingProfile || { workload: 'Media', objective: '', notes: '' }, indSessions = (selPlayer?.individualTrainings || []).slice().sort((a, b) => b.date.localeCompare(a.date));

    body.innerHTML = `<div class="train-players-layout"><div class="player-train-list"><div style="padding:10px 12px; border-bottom:1px solid var(--border); background:var(--bg-subtle);"><input type="text" class="search-input" style="width:100%;" placeholder="Buscar jugador..." value="${escapeHtml(trainPlayerQuery)}" oninput="trainPlayerQuery=this.value; renderEntrenamientoView();" /></div><div class="player-train-scroll">${filteredSquad.map(p => { const pLoad = p.trainingProfile?.workload || (isPlayerAvailable(p) ? 'Media' : 'Descarga'), sCount = (p.individualTrainings || []).length; return `<div class="player-train-item ${selPlayer && p.id === selPlayer.id ? 'selected' : ''}" onclick="selectedTrainPlayerId=${p.id}; renderEntrenamientoView();"><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:36px; height:36px;" /><div><div class="player-cell-name" style="font-size:13px;"><span class="player-cell-num">#${p.number}</span>${escapeHtml(p.name)} ${renderMedIconOnlyHtml(p)}</div><div class="hint-text">${escapeHtml(getPosObj(p.posCode).short)} • ${sCount} ses. ind.</div></div></div><div style="display:flex; flex-direction:column; align-items:flex-end; gap:3px;"><span class="load-pill load-${normCssToken(pLoad)}">${escapeHtml(pLoad)}</span>${availBadgeHtml(p, true)}</div></div>`; }).join('') || `<div class="empty-state">Sin coincidencias.</div>`}</div></div>
      ${selPlayer ? `<div class="stack-md"><div class="panel-box"><div class="flex-between" style="flex-wrap:wrap; gap:12px;"><div class="player-cell"><img class="player-mini-photo" src="${selPlayer.photo}" alt="" style="width:54px; height:54px; border-radius:8px;" /><div><div style="font-size:16.5px; font-weight:700; color:var(--rm-navy);">#${selPlayer.number} ${escapeHtml(selPlayer.name)}</div><div class="hint-text">${escapeHtml(getPosObj(selPlayer.posCode).label)} • ${selPlayer.age} años • ${escapeHtml(selPlayer.foot)}</div><div style="margin-top:4px; display:flex; gap:6px; align-items:center; flex-wrap:wrap;">${availBadgeHtml(selPlayer)}${renderMedStatusBadgeHtml(selPlayer.clinicalStatus)}<span class="comp-pill tabular">Nota DT: ${perfTotal.avgRating} (${perfTotal.pj} PJ)</span></div></div></div><div style="display:flex; gap:8px;"><button class="btn btn-sm" onclick="navigateTo('Plantilla'); openPlayerCard(${selPlayer.id});">Ver Ficha Completa</button><button class="btn btn-sm btn-primary edit-only" onclick="openTrainingSessionModal('individual', ${selPlayer.id}, null, '${TODAY}')">+ Nueva Sesión Individual</button></div></div><div class="kpi-strip" style="margin-top:12px;"><div class="kpi-box"><div class="kpi-lbl">Carga Actual</div><div class="kpi-val" style="font-size:15px;"><span class="load-pill load-${normCssToken(tp.workload)}">${escapeHtml(tp.workload)}</span></div></div><div class="kpi-box"><div class="kpi-lbl">Último Control Físico</div><div class="kpi-val tabular" style="font-size:14px;">${latestTest ? `30m: ${latestTest.sprint30}s • Yo-Yo: ${latestTest.yoyo}` : 'Sin pruebas'}</div></div><div class="kpi-box"><div class="kpi-lbl">Sesiones Personales</div><div class="kpi-val tabular">${indSessions.length}</div></div></div></div>
      ${renderMonthlyTrainingCalendarHtml('train_player', selPlayer.id)}
      <div class="panel-box"><div class="fm-section-title">Gestión de Carga de Trabajo Individual</div><div class="form-grid-3 mb-sm"><div><label class="field-label">Nivel de Carga</label><select id="tpWorkload" class="input-control"><option value="Baja" ${tp.workload === 'Baja' ? 'selected' : ''}>Baja</option><option value="Media" ${tp.workload === 'Media' ? 'selected' : ''}>Media</option><option value="Alta" ${tp.workload === 'Alta' ? 'selected' : ''}>Alta</option><option value="Descarga" ${tp.workload === 'Descarga' ? 'selected' : ''}>Descarga / Readaptación</option></select></div><div><label class="field-label">Objetivo Individual</label><input type="text" id="tpObjective" class="input-control" value="${escapeHtml(tp.objective || '')}" placeholder="Ej. Potencia explosiva y definición" /></div><div><label class="field-label">Observación Médica / Física</label><input type="text" id="tpNotes" class="input-control" value="${escapeHtml(tp.notes || '')}" placeholder="Ej. Controlar carga en isquiotibiales" /></div></div><div style="display:flex; justify-content:flex-end;"><button class="btn btn-primary btn-sm edit-only" onclick="savePlayerWorkload(${selPlayer.id})">Guardar Carga de Trabajo</button></div></div>
      <div class="panel-box"><div class="fm-section-title"><span>Sesiones Individuales Asignadas (${indSessions.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openTrainingSessionModal('individual', ${selPlayer.id}, null, '${TODAY}')">+ Agregar Sesión Personal</button></div><div class="stack-sm">${indSessions.map(s => renderTrainingSessionCardHtml(s, 'individual', selPlayer.id)).join('') || `<div class="empty-state">Este jugador aún no tiene sesiones individuales asignadas.</div>`}</div></div></div>` : `<div class="panel-box empty-state">Selecciona un jugador para gestionar su carga.</div>`}</div>`;
  }
  applyReadOnlyUiState();
}

// ===== MODAL UNIFICADO DE SESIÓN DE ENTRENAMIENTO =====
let trModalCtx = { scope: 'group', playerId: null, sessionId: null }, tempTrActivities = [], tempTrMediaData = { type: 'none', url: '', label: '', fileName: '', tempBlobUrl: '' };
function createEmptyActivity() { return { type: 'Táctico', exercise: '', description: '', load: 'Media', measureType: 'Tiempo', measureValue: '15 min' }; }
function syncTrMediaFields() { const type = document.getElementById('trMediaType').value; document.getElementById('trMediaFileWrap').style.display = (type === 'video' || type === 'pdf') ? 'block' : 'none'; document.getElementById('trMediaUrlWrap').style.display = type !== 'none' ? 'block' : 'none'; document.getElementById('trMediaLabelWrap').style.display = type !== 'none' ? 'block' : 'none'; }
document.getElementById('trMediaType').addEventListener('change', syncTrMediaFields);
document.getElementById('trMediaFile').addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; const statusEl = document.getElementById('trMediaFileStatus'); tempTrMediaData.fileName = file.name; if (!document.getElementById('trMediaLabel').value.trim()) document.getElementById('trMediaLabel').value = file.name; if (file.size <= 1200000) { const reader = new FileReader(); reader.onload = ev => { tempTrMediaData.url = ev.target.result; tempTrMediaData.tempBlobUrl = ''; statusEl.textContent = `Guardado local: ${file.name}`; }; reader.readAsDataURL(file); } else { tempTrMediaData.tempBlobUrl = URL.createObjectURL(file); tempTrMediaData.url = ''; statusEl.textContent = `Listo para reproducir en sesión: ${file.name}`; } });
function renderTrainingActivitiesBuilder() {
  const container = document.getElementById('trActivitiesContainer'); document.getElementById('trActivitiesCount').textContent = `${tempTrActivities.length} / 5 actividades`; document.getElementById('btnAddTrainingActivity').disabled = tempTrActivities.length >= 5;
  container.innerHTML = tempTrActivities.map((act, idx) => { const placeholder = act.measureType === 'Tiempo' ? 'Ej. 20 min' : act.measureType === 'Repeticiones' ? 'Ej. 4 x 10 reps' : 'Ej. 60 kg • 3 x 8'; return `<div class="activity-builder-card"><div class="activity-builder-head"><span>Actividad ${idx + 1} de 5</span>${tempTrActivities.length > 1 ? `<button type="button" class="btn btn-icon-del" onclick="removeTrainingActivityRow(${idx})">&times;</button>` : ''}</div><div class="activity-row-grid"><div><label class="field-label">Tipo</label><select class="input-control" onchange="tempTrActivities[${idx}].type=this.value;">${['Físico', 'Técnico', 'Táctico', 'Recuperación'].map(t => `<option value="${t}" ${act.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div><label class="field-label">Ejercicio</label><input type="text" class="input-control" value="${escapeHtml(act.exercise)}" placeholder="Nombre del ejercicio..." oninput="tempTrActivities[${idx}].exercise=this.value;" /></div><div><label class="field-label">Carga</label><select class="input-control" onchange="tempTrActivities[${idx}].load=this.value;">${['Baja', 'Media', 'Alta'].map(l => `<option value="${l}" ${act.load === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div><label class="field-label">Medición</label><select class="input-control" onchange="tempTrActivities[${idx}].measureType=this.value; renderTrainingActivitiesBuilder();">${['Tiempo', 'Repeticiones', 'Peso'].map(m => `<option value="${m}" ${act.measureType === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div><div><label class="field-label">Valor (${escapeHtml(act.measureType)})</label><input type="text" class="input-control tabular" value="${escapeHtml(act.measureValue)}" placeholder="${placeholder}" oninput="tempTrActivities[${idx}].measureValue=this.value;" /></div></div><div><label class="field-label">Descripción / Indicaciones</label><input type="text" class="input-control" value="${escapeHtml(act.description)}" placeholder="Espacio, consignas tácticas o serie..." oninput="tempTrActivities[${idx}].description=this.value;" /></div></div>`; }).join('');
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
  const m = existing?.media || { type: 'none', url: '', label: '', fileName: '' }; tempTrMediaData = { ...m, tempBlobUrl: (sessionId && sessionObjectUrls[sessionId]) || '' };
  document.getElementById('trMediaType').value = m.type || 'none'; document.getElementById('trMediaUrl').value = m.url || ''; document.getElementById('trMediaLabel').value = m.label || ''; document.getElementById('trMediaFile').value = ''; document.getElementById('trMediaFileStatus').textContent = m.fileName ? `Actual: ${m.fileName}` : '';
  syncTrMediaFields(); tempTrActivities = existing?.activities?.length ? JSON.parse(JSON.stringify(existing.activities)).slice(0, 5) : [createEmptyActivity()]; renderTrainingActivitiesBuilder(); openModal('trainingSessionModal');
}

document.getElementById('btnSaveTrainingSession').addEventListener('click', () => {
  if (!requireEditPermission()) return;
  const date = document.getElementById('trDate').value || TODAY, title = document.getElementById('trTitle').value.trim(); if (!title) return showToast('Ingresa un título para la sesión');
  const validActivities = tempTrActivities.filter(a => a.exercise.trim()).slice(0, 5); if (!validActivities.length) return showToast('Agrega al menos un ejercicio en las actividades');
  const mediaType = document.getElementById('trMediaType').value, urlInput = document.getElementById('trMediaUrl').value.trim(), labelInput = document.getElementById('trMediaLabel').value.trim(), newId = trModalCtx.sessionId || `${trModalCtx.scope === 'group' ? 'gt' : 'ind'}_${Date.now()}`;
  if (tempTrMediaData.tempBlobUrl) sessionObjectUrls[newId] = tempTrMediaData.tempBlobUrl;
  const sessionObj = { id: newId, date, turn: document.getElementById('trTurn').value, title, load: document.getElementById('trLoad').value, media: { type: mediaType, url: urlInput || tempTrMediaData.url || '', label: labelInput || tempTrMediaData.fileName || '', fileName: tempTrMediaData.fileName || '' }, activities: validActivities.map(a => ({ ...a, exercise: a.exercise.trim(), description: a.description.trim(), measureValue: a.measureValue.trim() || '-' })), notes: document.getElementById('trNotes').value.trim() };

  if (trModalCtx.scope === 'group') {
    if (!appState.groupTrainings) appState.groupTrainings = []; if (!appState.weekStyles) appState.weekStyles = {}; appState.weekStyles[getMondayIsoOf(date)] = document.getElementById('trWeekStyle').value;
    const idx = appState.groupTrainings.findIndex(s => s.id === newId); if (idx !== -1) appState.groupTrainings[idx] = sessionObj; else appState.groupTrainings.unshift(sessionObj); selectedTrainingDate = date;
  } else {
    const p = appState.squad.find(x => x.id === trModalCtx.playerId); if (!p) return; if (!p.individualTrainings) p.individualTrainings = [];
    const idx = p.individualTrainings.findIndex(s => s.id === newId);
    if (idx !== -1) p.individualTrainings[idx] = sessionObj; else { p.individualTrainings.unshift(sessionObj); p.history.unshift({ date, type: 'test', category: 'Entrenamiento Individual', summary: `${title} (${validActivities.length} act. • Carga ${sessionObj.load})`, note: sessionObj.notes }); }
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
  saveState(); closeModal('compMatchModal'); renderCompeticionesView(); showToast(`Resultado guardado: ${homeTeam} ${homeGoals}-${awayGoals} ${awayTeam}`);
});
// ===== MÓDULO ÁREA MÉDICA, CALENDARIO MÉDICO APARTE, PRUEBAS Y KINESIOLOGÍA =====
let activeMedTab = 'calendar', medStatusFilter = 'ALL', selectedMedPlayerId = appState.squad[0]?.id || null, medPlayerQuery = '';
let medCalViewYear = 2026, medCalViewMonth = 11, selectedMedDate = TODAY, medCalPlayerFilter = 'ALL';
let activeMedTestCtx = { instrument: 'hooper' }, ksModalCtx = { scope: 'individual', playerId: null, sessionId: null };
let tempKsActivities = [], tempKsMediaData = { type: 'none', url: '', label: '', fileName: '', tempBlobUrl: '' };

function updateMedBadge() {
  const count = appState.squad.filter(p => (p.clinicalStatus || 'Óptimo') !== 'Óptimo').length, badge = document.getElementById('sidebarMedBadge');
  if (!badge) return; badge.textContent = count; badge.classList.toggle('hidden', count === 0);
}
function addDaysToIso(isoDate, days) { const [y, m, d] = (isoDate || TODAY).split('-').map(Number), dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() + (parseInt(days, 10) || 0)); return toIsoDate(dt); }
function calcDaysBetweenIso(fromIso, toIso) { if (!fromIso || !toIso) return null; const [y1, m1, d1] = fromIso.split('-').map(Number), [y2, m2, d2] = toIso.split('-').map(Number); return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000); }
function getReturnCountdownLabel(returnDate) { if (!returnDate) return 'Sin fecha'; const diff = calcDaysBetweenIso(TODAY, returnDate); if (diff === null) return '-'; if (diff > 1) return `Faltan ${diff} días`; if (diff === 1) return 'Falta 1 día'; if (diff === 0) return 'Regresa hoy'; return 'Plazo cumplido'; }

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

function renderMonthlyMedicalCalendarHtml(context = 'med', playerId = null) {
  const firstDay = new Date(medCalViewYear, medCalViewMonth, 1), lastDay = new Date(medCalViewYear, medCalViewMonth + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7, gridStart = new Date(medCalViewYear, medCalViewMonth, 1 - startOffset);
  const endOffset = 6 - ((lastDay.getDay() + 6) % 7), totalDays = Math.round((lastDay - gridStart) / 86400000) + 1 + endOffset, weeksCount = Math.ceil(totalDays / 7);
  const pObj = playerId ? appState.squad.find(x => x.id === Number(playerId)) : null;
  const grpRecSessions = appState.groupRecoverySessions || [];

  let weeksHtml = '';
  for (let w = 0; w < weeksCount; w++) {
    const monDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + w * 7);
    let daysHtml = '';
    for (let dIdx = 0; dIdx < 7; dIdx++) {
      const curDate = new Date(monDate.getFullYear(), monDate.getMonth(), monDate.getDate() + dIdx);
      const iso = toIsoDate(curDate), isOther = curDate.getMonth() !== medCalViewMonth, isToday = iso === TODAY, isSel = iso === selectedMedDate;
      const dayMedTests = getScheduledTestsForDate(iso, playerId), dayPhysTests = getScheduledPhysicalTestsForDate(iso, playerId), slots = [];

      if (dayMedTests.length) {
        const allDone = pObj && dayMedTests.every(t => hasPlayerAnsweredTestOnDate(pObj, t.instrument, iso));
        const names = dayMedTests.map(t => t.instrument === 'hooper' ? 'Hooper' : t.instrument === 'tqr' ? 'TQR' : t.instrument === 'srpe' ? 's-RPE' : 'RESTQ').join(', ');
        slots.push(`<div class="cal-slot-pill slot-medtest ${allDone ? 'is-done' : ''}" title="Tests Médicos: ${escapeHtml(names)}">${allDone ? '✓ ' : ''}Tests: ${escapeHtml(names)}</div>`);
      }

      dayPhysTests.forEach(pt => {
        const donePhys = pObj && hasPlayerPhysicalTestOnDate(pObj, iso);
        slots.push(`<div class="cal-slot-pill slot-phystest ${donePhys ? 'is-done' : ''}" title="Prueba de Entrenamiento: ${escapeHtml(pt.testName)}">${donePhys ? '✓ ' : ''}Prueba: ${escapeHtml(pt.testName)}</div>`);
      });

      grpRecSessions.filter(s => s.date === iso).forEach(s => {
        slots.push(`<div class="cal-slot-pill slot-kinesio" title="Recuperación Grupal: ${escapeHtml(s.title)}">Kinesio (Grp): ${escapeHtml(s.title)}</div>`);
      });

      if (pObj) {
        (pObj.kinesioSessions || []).filter(s => s.date === iso).forEach(s => {
          slots.push(`<div class="cal-slot-pill slot-kinesio" title="Kinesiología: ${escapeHtml(s.title)}">Kinesio: ${escapeHtml(s.title)}</div>`);
        });
      } else {
        appState.squad.forEach(sq => {
          (sq.kinesioSessions || []).filter(s => s.date === iso).forEach(s => {
            const surname = sq.name.trim().split(' ').slice(-1)[0];
            slots.push(`<div class="cal-slot-pill slot-kinesio" title="Kinesiología ${escapeHtml(sq.name)}: ${escapeHtml(s.title)}">Kinesio (${escapeHtml(surname)})</div>`);
          });
        });
      }

      if (!slots.length) slots.push(`<div class="cal-slot-pill slot-rest">Sin evaluaciones</div>`);

      daysHtml += `<div class="train-day-cell ${isOther ? 'is-other-month' : ''} ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" onclick="selectMedDay('${iso}', '${context}')"><div class="train-day-top"><span class="train-day-num">${curDate.getDate()}</span><span class="train-day-add edit-only" onclick="event.stopPropagation(); openSchedulePhysicalTestModal('${iso}')">+ Prueba</span></div>${slots.slice(0, 3).join('')}</div>`;
    }
    weeksHtml += `<div class="med-cal-week">${daysHtml}</div>`;
  }

  return `<div class="cal-toolbar">
      <div class="cal-nav-group">
        <button class="btn btn-sm" onclick="shiftMedCalendarMonth(-1)">&lt;</button>
        <span class="cal-month-title">${MONTH_NAMES_ES[medCalViewMonth]} ${medCalViewYear}</span>
        <button class="btn btn-sm" onclick="shiftMedCalendarMonth(1)">&gt;</button>
        <button class="btn btn-sm" onclick="goMedCalendarToday()">Hoy</button>
      </div>
      <div class="cal-legend">
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:#0369a1;"></span>Tests Médicos</span>
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:#ea580c;"></span>Pruebas de Entreno</span>
        <span class="cal-leg-item"><span class="cal-leg-dot" style="background:var(--rm-gold);"></span>Kinesiología / Recup.</span>
      </div>
    </div>
    <div class="train-cal-wrap"><div class="med-cal-head"><div>Lunes</div><div>Martes</div><div>Miércoles</div><div>Jueves</div><div>Viernes</div><div>Sábado</div><div>Domingo</div></div>${weeksHtml}</div>`;
}

function switchAreaMedicaTab(tab) { activeMedTab = tab; document.querySelectorAll('[data-medtab]').forEach(b => b.classList.toggle('active', b.dataset.medtab === tab)); renderAreaMedicaView(); }
document.querySelectorAll('[data-medtab]').forEach(b => b.addEventListener('click', () => switchAreaMedicaTab(b.dataset.medtab)));
document.getElementById('btnOpenMedStatusFromTop').addEventListener('click', () => openMedicalStatusModal(selectedMedPlayerId));
document.getElementById('btnOpenKinesioFromTop').addEventListener('click', () => openKinesioSessionModal(selectedMedPlayerId, null, 'individual', selectedMedDate));
document.getElementById('btnOpenScheduleMedTestFromTop').addEventListener('click', () => openScheduleMedTestModal(selectedMedDate));
document.getElementById('btnOpenSchedulePhysTestFromTop').addEventListener('click', () => openSchedulePhysicalTestModal(selectedMedDate));

function renderKinesioSessionCardHtml(s, scope = 'individual', playerId = null) {
  const acts = s.activities || [], pidArg = playerId ? playerId : 'null', isGroup = scope === 'group';
  return `<div class="session-card" style="border-left-color:${isGroup ? 'var(--rm-navy)' : 'var(--rm-gold)'};"><div class="session-card-head"><div><div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;"><div class="session-title">${escapeHtml(s.title)}</div>${isGroup ? `<span class="match-type-badge type-analyzed">Equipo Completo</span>` : ''}</div><div class="session-meta tabular">${escapeHtml(formatShortDateEs(s.date))} • ${escapeHtml(s.turn)} • ${escapeHtml(s.kinesiologist || 'Kinesiología')}</div></div><div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;"><span class="comp-pill">${escapeHtml(s.phase)}</span><span class="eva-badge">EVA: ${s.painPre ?? '-'}/10 → ${s.painPost ?? '-'}/10</span><span class="load-pill load-${normCssToken(s.load)}">Carga ${escapeHtml(s.load)}</span><button class="btn btn-xs edit-only" onclick="openKinesioSessionModal(${pidArg}, '${s.id}', '${scope}')">Editar</button><button class="btn btn-icon-del" onclick="deleteKinesioSession('${scope}', ${pidArg}, '${s.id}')">&times;</button></div></div>${renderMediaBadgeButton(s) ? `<div>${renderMediaBadgeButton(s)}</div>` : ''}<div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Intervención</th><th>Ejercicio / Tratamiento</th><th>Descripción</th><th>Carga</th><th>Medición</th></tr></thead><tbody>${acts.map(a => `<tr><td><span class="comp-pill">${escapeHtml(a.type)}</span></td><td class="text-strong">${escapeHtml(a.exercise)}</td><td class="text-xs">${escapeHtml(a.description || '-')}</td><td><span class="load-pill load-${normCssToken(a.load)}">${escapeHtml(a.load)}</span></td><td class="tabular text-royal">${escapeHtml(a.measureType)}: <strong>${escapeHtml(a.measureValue)}</strong></td></tr>`).join('')}</tbody></table></div>${s.notes ? `<div class="hint-text">Evolución: <span class="text-secondary">${escapeHtml(s.notes)}</span></div>` : ''}</div>`;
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

function renderAreaMedicaView() {
  updateMedBadge(); appState.squad.forEach(p => ensurePlayerMedicalData(p));
  const body = document.getElementById('areaMedicaBody'), counts = { 'Óptimo': 0, 'Molestia': 0, 'Sobrecarga': 0, 'Probable Lesión': 0, 'Lesión': 0 };
  let alertCount = 0;
  appState.squad.forEach(p => {
    const st = p.clinicalStatus || 'Óptimo'; if (counts[st] !== undefined) counts[st]++;
    const lastH = p.medicalAssessments?.hooper?.[0], lastT = p.medicalAssessments?.tqr?.[0];
    if ((lastH && lastH.total >= 18) || (lastT && lastT.score < 13)) alertCount++;
  });

  if (activeMedTab === 'calendar') {
    const filterPid = medCalPlayerFilter === 'ALL' ? null : Number(medCalPlayerFilter), dayMedTests = getScheduledTestsForDate(selectedMedDate, filterPid), dayPhysTests = getScheduledPhysicalTestsForDate(selectedMedDate, filterPid);
    const grpKin = (appState.groupRecoverySessions || []).filter(s => s.date === selectedMedDate).map(s => ({ s, sc: 'group', pid: null })), indKin = [];
    appState.squad.forEach(sq => { if (filterPid && sq.id !== filterPid) return; (sq.kinesioSessions || []).filter(s => s.date === selectedMedDate).forEach(s => indKin.push({ s, sc: 'individual', pid: sq.id })); });
    const medSchedCount = (appState.scheduledMedTests || []).length, physSchedCount = (appState.scheduledPhysicalTests || []).length;

    body.innerHTML = `<div class="kpi-strip"><div class="kpi-box"><div class="kpi-lbl">Tests Médicos Agendados</div><div class="kpi-val tabular text-royal">${medSchedCount}</div></div><div class="kpi-box"><div class="kpi-lbl">Pruebas Entreno Agendadas</div><div class="kpi-val tabular" style="color:#c2410c;">${physSchedCount}</div></div><div class="kpi-box"><div class="kpi-lbl">Alertas Fatiga / TQR</div><div class="kpi-val tabular text-danger">${alertCount}</div></div><div class="kpi-box"><div class="kpi-lbl">En Seguimiento Clínico</div><div class="kpi-val tabular text-gold">${appState.squad.length - counts['Óptimo']}</div></div></div>
      <div class="cal-toolbar"><div class="cal-nav-group"><span class="field-label mb-0">Filtrar Calendario Médico:</span><select class="input-control select-auto" data-allow-ro="1" onchange="medCalPlayerFilter=this.value; if(this.value!=='ALL') selectedMedPlayerId=Number(this.value); renderAreaMedicaView();"><option value="ALL" ${medCalPlayerFilter === 'ALL' ? 'selected' : ''}>Todo el Plantel</option>${appState.squad.map(sq => `<option value="${sq.id}" ${String(sq.id) === String(medCalPlayerFilter) ? 'selected' : ''}>#${sq.number} ${escapeHtml(sq.name)}</option>`).join('')}</select></div><div style="display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-sm edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}')">+ Agendar Test Médico</button><button class="btn btn-sm btn-primary edit-only" onclick="openSchedulePhysicalTestModal('${selectedMedDate}')">+ Agendar Prueba de Entreno</button></div></div>
      ${renderMonthlyMedicalCalendarHtml('med', filterPid)}
      <div class="panel-box"><div class="fm-section-title"><span>Agenda del ${escapeHtml(formatShortDateEs(selectedMedDate))} (Tests Médicos, Pruebas de Entreno y Kinesiología)</span><div style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-xs edit-only" onclick="openScheduleMedTestModal('${selectedMedDate}')">+ Test Médico</button><button class="btn btn-xs btn-gold edit-only" onclick="openSchedulePhysicalTestModal('${selectedMedDate}')">+ Prueba Entreno</button><button class="btn btn-xs btn-primary edit-only" onclick="openKinesioSessionModal(${filterPid || selectedMedPlayerId}, null, 'individual', '${selectedMedDate}')">+ Kinesiología</button></div></div>
        <div class="stack-sm">
          ${dayMedTests.map(t => { const instMeta = MEDICAL_INSTRUMENTS.find(i => i.key === t.instrument) || { name: t.instrument, scale: '' }, tg = t.target === 'ALL' ? 'Equipo Completo' : (appState.squad.find(x => x.id === Number(t.target))?.name || 'Jugador'); return `<div class="medtest-day-card"><div><div class="text-strong">${escapeHtml(instMeta.name)} <span class="comp-pill" style="margin-left:5px;">Test Médico • ${escapeHtml(t.frequency)}</span> <span class="comp-pill">${escapeHtml(tg)}</span></div><div class="hint-text">${escapeHtml(instMeta.scale)} • ${escapeHtml(t.time || '')}</div></div><div style="display:flex; gap:6px; align-items:center;"><button class="btn btn-xs btn-primary edit-only" onclick="openMedicalTestModal('${t.instrument}', ${filterPid || selectedMedPlayerId}, '${selectedMedDate}')">Aplicar Test</button><button class="btn btn-icon-del edit-only" onclick="deleteScheduledMedTest('${t.id}')">&times;</button></div></div>`; }).join('')}
          ${dayPhysTests.map(pt => { const tg = pt.target === 'ALL' ? 'Equipo Completo' : (appState.squad.find(x => x.id === Number(pt.target))?.name || 'Jugador'); return `<div class="phystest-day-card"><div><div class="text-strong">${escapeHtml(pt.testName)} <span class="comp-pill" style="margin-left:5px;">Prueba de Entrenamiento • ${escapeHtml(pt.frequency)}</span> <span class="comp-pill">${escapeHtml(tg)}</span></div><div class="hint-text">${escapeHtml(pt.time || '')} • ${escapeHtml(pt.evaluator || 'Prep. Física')}${pt.notes ? ' • ' + escapeHtml(pt.notes) : ''}</div></div><div style="display:flex; gap:6px; align-items:center;"><button class="btn btn-xs btn-primary edit-only" onclick="openLogTest(${filterPid || selectedMedPlayerId}, '${selectedMedDate}', '${escapeHtml(pt.testName)}')">Registrar Resultado</button><button class="btn btn-icon-del edit-only" onclick="deleteScheduledPhysicalTest('${pt.id}')">&times;</button></div></div>`; }).join('')}
          ${grpKin.map(k => renderKinesioSessionCardHtml(k.s, 'group', null)).join('')}
          ${indKin.map(k => renderKinesioSessionCardHtml(k.s, 'individual', k.pid)).join('')}
          ${(!dayMedTests.length && !dayPhysTests.length && !grpKin.length && !indKin.length) ? `<div class="empty-state" style="padding:14px;">Sin tests médicos, pruebas de entrenamiento ni sesiones de kinesiología en esta fecha.</div>` : ''}
        </div>
      </div>`;
  } else if (activeMedTab === 'clinical') {
    const nonOptimal = appState.squad.filter(p => (p.clinicalStatus || 'Óptimo') !== 'Óptimo'), filtered = appState.squad.filter(p => medStatusFilter === 'ALL' || (p.clinicalStatus || 'Óptimo') === medStatusFilter);
    body.innerHTML = `<div class="kpi-strip"><div class="kpi-box"><div class="kpi-lbl">Óptimos</div><div class="kpi-val tabular text-success">${counts['Óptimo']}</div></div><div class="kpi-box"><div class="kpi-lbl">Molestia / Sobrecarga</div><div class="kpi-val tabular text-gold">${counts['Molestia'] + counts['Sobrecarga']}</div></div><div class="kpi-box"><div class="kpi-lbl">Probable Lesión</div><div class="kpi-val tabular" style="color:#c2410c;">${counts['Probable Lesión']}</div></div><div class="kpi-box"><div class="kpi-lbl">Lesión Activa</div><div class="kpi-val tabular text-danger">${counts['Lesión']}</div></div><div class="kpi-box"><div class="kpi-lbl">Alertas Fatiga / TQR</div><div class="kpi-val tabular text-royal">${alertCount}</div></div></div>
      <div class="panel-box"><div class="fm-section-title"><span>Jugadores Lesionados y en Seguimiento Clínico (${nonOptimal.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openMedicalStatusModal(${nonOptimal[0]?.id || appState.squad[0]?.id})">+ Actualizar Jugador</button></div>${nonOptimal.length ? `<div class="med-clinical-grid">${nonOptimal.map(p => { const meta = getClinicalStatusMeta(p.clinicalStatus), inj = p.injuryData || {}, countdown = getReturnCountdownLabel(inj.returnDate); return `<div class="injury-card ${meta.cardCls}"><div class="flex-between"><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:40px; height:40px;" /><div><div class="player-cell-name">#${p.number} ${escapeHtml(p.name)}</div><div class="hint-text">${escapeHtml(getPosObj(p.posCode).short)} • ${availBadgeHtml(p, true)}</div></div></div>${renderMedStatusBadgeHtml(p.clinicalStatus)}</div><div class="text-xs"><strong>Diagnóstico:</strong> <span class="text-navy">${escapeHtml(inj.diagnosis || 'En evaluación clínica')}</span>${inj.severity ? `<span class="comp-pill" style="margin-left:4px;">${escapeHtml(inj.severity)}</span>` : ''}</div><div class="prognosis-bar"><div><div class="prog-lbl">Inicio</div><div class="prog-val tabular">${escapeHtml(inj.startDate || '-')}</div></div><div><div class="prog-lbl">Baja Estimada</div><div class="prog-val tabular">${inj.daysOut ? inj.daysOut + ' días' : 'Por definir'}</div></div><div><div class="prog-lbl">Regreso a Jugar</div><div class="prog-val tabular text-royal">${escapeHtml(inj.returnDate || '-')} <span class="hint-text">(${escapeHtml(countdown)})</span></div></div></div>${inj.notes ? `<div class="hint-text">${escapeHtml(inj.notes)}</div>` : ''}<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:2px;"><button class="btn btn-xs edit-only" onclick="openMedicalStatusModal(${p.id})">Editar Pronóstico</button><button class="btn btn-xs btn-gold" onclick="selectedMedPlayerId=${p.id}; switchAreaMedicaTab('kinesio');">Kinesiología (${(p.kinesioSessions || []).length})</button><button class="btn btn-xs" onclick="selectedMedPlayerId=${p.id}; switchAreaMedicaTab('instruments');">Tests y Pruebas</button></div></div>`; }).join('')}</div>` : `<div class="empty-state" style="padding:14px;">Todo el plantel se encuentra en estado Óptimo sin lesiones activas.</div>`}</div>
      <div class="panel-box"><div class="fm-section-title" style="flex-wrap:wrap;"><span>Clasificación Médica del Primer Equipo</span><div class="squad-filters" style="flex-wrap:wrap;">${['ALL', 'Óptimo', 'Molestia', 'Sobrecarga', 'Probable Lesión', 'Lesión'].map(f => `<button class="filter-pill ${medStatusFilter === f ? 'active' : ''}" onclick="medStatusFilter='${f}'; renderAreaMedicaView();">${f === 'ALL' ? 'Todos' : f}</button>`).join('')}</div></div><div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Jugador</th><th>Pos.</th><th>Estado Clínico</th><th>Diagnóstico / Zona</th><th>Regreso Est.</th><th>Hooper</th><th>TQR</th><th>Últ. s-RPE</th><th>Acciones</th></tr></thead><tbody>${filtered.map(p => { const hp = p.medicalAssessments?.hooper?.[0], tq = p.medicalAssessments?.tqr?.[0], rp = p.medicalAssessments?.srpe?.[0]; return `<tr><td><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:34px; height:34px;" /><div><span class="player-cell-num">#${p.number}</span><span class="player-cell-name">${escapeHtml(p.name)}</span></div></div></td><td>${escapeHtml(getPosObj(p.posCode).short)}</td><td>${renderMedStatusBadgeHtml(p.clinicalStatus)}</td><td class="text-xs">${escapeHtml(p.clinicalStatus === 'Óptimo' ? 'Sin novedades' : (p.injuryData?.diagnosis || '-'))}</td><td class="tabular text-xs">${p.clinicalStatus === 'Óptimo' ? '-' : escapeHtml(p.injuryData?.returnDate || 'Por definir')}</td><td class="tabular">${hp ? `<span class="${hp.total >= 18 ? 'text-danger' : hp.total >= 13 ? 'text-gold' : 'text-success'}">${hp.total}/28</span>` : '-'}</td><td class="tabular">${tq ? `<span class="${tq.score >= 13 ? 'text-success' : 'text-danger'}">${tq.score}/20</span>` : '-'}</td><td class="tabular">${rp ? `${rp.ua} UA` : '-'}</td><td style="display:flex; gap:5px; flex-wrap:wrap;"><button class="btn btn-xs edit-only" onclick="openMedicalStatusModal(${p.id})">Estado</button><button class="btn btn-xs btn-gold" onclick="selectedMedPlayerId=${p.id}; switchAreaMedicaTab('kinesio');">Kinesio</button></td></tr>`; }).join('')}</tbody></table></div></div>`;
  } else {
    const sortedSquad = [...appState.squad].sort((a, b) => ((a.clinicalStatus || 'Óptimo') !== 'Óptimo' ? 0 : 1) - ((b.clinicalStatus || 'Óptimo') !== 'Óptimo' ? 0 : 1) || (a.number - b.number)), filteredList = sortedSquad.filter(p => { const q = medPlayerQuery.toLowerCase(); return !q || p.name.toLowerCase().includes(q) || String(p.number).includes(q); }), selPlayer = filteredList.find(p => p.id === selectedMedPlayerId) || filteredList[0] || appState.squad[0];
    if (selPlayer) selectedMedPlayerId = selPlayer.id;
    const sidebarHtml = `<div class="player-train-list"><div style="padding:10px 12px; border-bottom:1px solid var(--border); background:var(--bg-subtle);"><input type="text" class="search-input" style="width:100%;" placeholder="Buscar jugador..." value="${escapeHtml(medPlayerQuery)}" oninput="medPlayerQuery=this.value; renderAreaMedicaView();" /></div><div class="player-train-scroll">${filteredList.map(p => `<div class="player-train-item ${selPlayer && p.id === selPlayer.id ? 'selected' : ''}" onclick="selectedMedPlayerId=${p.id}; renderAreaMedicaView();"><div class="player-cell"><img class="player-mini-photo" src="${p.photo}" alt="" style="width:36px; height:36px;" /><div><div class="player-cell-name" style="font-size:13px;"><span class="player-cell-num">#${p.number}</span>${escapeHtml(p.name)}</div><div class="hint-text">${escapeHtml(getPosObj(p.posCode).short)} • ${(p.kinesioSessions || []).length} ses. kinesio</div></div></div>${renderMedIconOnlyHtml(p) || `<span class="avail-pill avail-ok">Ópt.</span>`}</div>`).join('') || `<div class="empty-state">Sin coincidencias.</div>`}</div></div>`;

    let rightHtml = '';
    if (selPlayer && activeMedTab === 'instruments') {
      const ma = selPlayer.medicalAssessments || { hooper: [], tqr: [], srpe: [], restq36: [] }, lastHp = ma.hooper[0], lastTq = ma.tqr[0], lastRp = ma.srpe[0], lastRq = ma.restq36[0], weekUa = ma.srpe.reduce((acc, x) => acc + (Number(x.ua) || 0), 0), schedList = appState.scheduledMedTests || [], physSchedList = appState.scheduledPhysicalTests || [];
      rightHtml = `<div class="stack-md"><div class="panel-box"><div class="flex-between" style="flex-wrap:wrap; gap:10px;"><div class="player-cell"><img class="player-mini-photo" src="${selPlayer.photo}" alt="" style="width:50px; height:50px; border-radius:8px;" /><div><div style="font-size:16px; font-weight:700; color:var(--rm-navy);">#${selPlayer.number} ${escapeHtml(selPlayer.name)}</div><div style="margin-top:3px; display:flex; gap:6px; align-items:center; flex-wrap:wrap;">${renderMedStatusBadgeHtml(selPlayer.clinicalStatus)}${availBadgeHtml(selPlayer)}<span class="comp-pill tabular">Carga Interna Acumulada: ${weekUa} UA</span></div></div></div><div style="display:flex; gap:6px;"><button class="btn btn-sm edit-only" onclick="openMedicalStatusModal(${selPlayer.id})">Estado / Lesión</button><button class="btn btn-sm btn-primary edit-only" onclick="openLogTest(${selPlayer.id})">+ Registrar Prueba Física</button></div></div></div>
        <div class="inst-cards-grid">
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs">Índice de Hooper</div><div class="kpi-val tabular" style="font-size:18px;">${lastHp ? `${lastHp.total} / 28` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastHp ? `S:${lastHp.sleep} F:${lastHp.fatigue} E:${lastHp.stress} D:${lastHp.doms}` : 'Pre-entreno (~30m)'}</div></div><button class="btn btn-sm btn-primary edit-only" onclick="openMedicalTestModal('hooper', ${selPlayer.id})">+ Evaluar Hooper</button></div>
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs">TQR (6–20)</div><div class="kpi-val tabular" style="font-size:18px;">${lastTq ? `${lastTq.score} / 20` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastTq ? (lastTq.score >= 13 ? 'Recuperación adecuada' : 'Alerta recuperación') : 'Antes 1ra sesión'}</div></div><button class="btn btn-sm btn-primary edit-only" onclick="openMedicalTestModal('tqr', ${selPlayer.id})">+ Evaluar TQR</button></div>
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs">s-RPE (CR-10)</div><div class="kpi-val tabular" style="font-size:18px;">${lastRp ? `${lastRp.ua} UA` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastRp ? `RPE ${lastRp.rpe} × ${lastRp.minutes} min` : 'Post-sesión (15–30m)'}</div></div><button class="btn btn-sm btn-primary edit-only" onclick="openMedicalTestModal('srpe', ${selPlayer.id})">+ Registrar s-RPE</button></div>
          <div class="inst-action-card"><div><div class="fm-section-title mb-xs">RESTQ-Sport-36</div><div class="kpi-val tabular" style="font-size:18px;">${lastRq ? `Bal: ${lastRq.balance > 0 ? '+' : ''}${lastRq.balance}` : 'Sin datos'}</div><div class="hint-text" style="margin-top:3px;">${lastRq ? `Est:${lastRq.stressAvg} | Rec:${lastRq.recoveryAvg}` : 'Semanal / Quincenal'}</div></div><button class="btn btn-sm btn-primary edit-only" onclick="openMedicalTestModal('restq36', ${selPlayer.id})">+ Aplicar RESTQ-36</button></div>
        </div>
        <div class="form-grid-2">
          <div class="panel-box"><div class="fm-section-title"><span>Tests Médicos Agendados (${schedList.length})</span><button type="button" class="btn btn-xs btn-primary edit-only" onclick="openScheduleMedTestModal()">+ Agendar Test</button></div><table class="squad-table table-compact"><thead><tr><th>Instrumento</th><th>Frecuencia</th><th>Inicio</th><th></th></tr></thead><tbody>${schedList.map(t => { const nm = MEDICAL_INSTRUMENTS.find(i => i.key === t.instrument)?.name || t.instrument; return `<tr><td class="text-strong">${escapeHtml(nm)}</td><td><span class="comp-pill">${escapeHtml(t.frequency)}</span></td><td class="tabular">${escapeHtml(t.startDate)}</td><td><button type="button" class="btn btn-icon-del" onclick="deleteScheduledMedTest('${t.id}')">&times;</button></td></tr>`; }).join('') || `<tr><td colspan="4" class="empty-state">Sin tests agendados.</td></tr>`}</tbody></table></div>
          <div class="panel-box"><div class="fm-section-title"><span>Pruebas de Entreno Agendadas (${physSchedList.length})</span><button type="button" class="btn btn-xs btn-gold edit-only" onclick="openSchedulePhysicalTestModal()">+ Agendar Prueba</button></div><table class="squad-table table-compact"><thead><tr><th>Prueba</th><th>Frecuencia</th><th>Fecha</th><th></th></tr></thead><tbody>${physSchedList.map(pt => `<tr><td class="text-strong">${escapeHtml(pt.testName)}</td><td><span class="comp-pill">${escapeHtml(pt.frequency)}</span></td><td class="tabular">${escapeHtml(pt.startDate)}</td><td><button type="button" class="btn btn-icon-del" onclick="deleteScheduledPhysicalTest('${pt.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="4" class="empty-state">Sin pruebas agendadas.</td></tr>`}</tbody></table></div>
        </div>
        <div class="panel-box"><div class="fm-section-title"><span>Resultados de Pruebas de Entrenamiento / Físicas (${selPlayer.physicalTests.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openLogTest(${selPlayer.id})">+ Registrar Resultado</button></div><div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>30m</th><th>Yo-Yo</th><th>CMJ</th><th>Agilidad</th><th>% Grasa</th><th>Pruebas Extras</th><th>Notas</th></tr></thead><tbody>${selPlayer.physicalTests.map(t => `<tr><td class="tabular text-success">${escapeHtml(t.date)}</td><td class="tabular">${t.sprint30 ? t.sprint30 + 's' : '-'}</td><td class="tabular">${t.yoyo ? 'Nv ' + t.yoyo : '-'}</td><td class="tabular">${t.cmj ? t.cmj + 'cm' : '-'}</td><td class="tabular">${t.agility ? t.agility + 's' : '-'}</td><td class="tabular">${t.fat ? t.fat + '%' : '-'}</td><td>${(t.extras && t.extras.length) ? t.extras.map(ex => `<span class="extra-pill">${escapeHtml(ex.name)}: ${escapeHtml(ex.value)} ${escapeHtml(ex.unit)}</span>`).join('') : '-'}</td><td class="text-muted">${escapeHtml(t.notes || t.evaluator)}</td></tr>`).join('') || `<tr><td colspan="8" class="empty-state">No hay pruebas físicas registradas.</td></tr>`}</tbody></table></div></div>
        <div class="form-grid-2"><div class="panel-box"><div class="fm-section-title">Historial Hooper y TQR</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Test</th><th>Resultado</th><th></th></tr></thead><tbody>${[...ma.hooper.map(h => ({ id: h.id, key: 'hooper', date: h.date, label: 'Hooper', val: `${h.total}/28 (S:${h.sleep} F:${h.fatigue} E:${h.stress} D:${h.doms})` })), ...ma.tqr.map(t => ({ id: t.id, key: 'tqr', date: t.date, label: 'TQR', val: `${t.score}/20 (${t.score >= 13 ? 'Adecuada' : 'Insuficiente'})` }))].sort((a, b) => b.date.localeCompare(a.date)).map(r => `<tr><td class="tabular">${escapeHtml(r.date)}</td><td><span class="comp-pill">${r.label}</span></td><td class="tabular text-xs">${escapeHtml(r.val)}</td><td><button class="btn btn-icon-del" onclick="deleteMedicalAssessment(${selPlayer.id}, '${r.key}', '${r.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="4" class="empty-state">Sin evaluaciones pre-sesión.</td></tr>`}</tbody></table></div>
        <div class="panel-box"><div class="fm-section-title">Historial s-RPE y RESTQ-Sport-36</div><table class="squad-table table-compact"><thead><tr><th>Fecha</th><th>Test</th><th>Resultado</th><th></th></tr></thead><tbody>${[...ma.srpe.map(s => ({ id: s.id, key: 'srpe', date: s.date, label: 's-RPE', val: `${s.ua} UA (CR-10: ${s.rpe} × ${s.minutes}')` })), ...ma.restq36.map(q => ({ id: q.id, key: 'restq36', date: q.date, label: 'RESTQ-36', val: `Bal ${q.balance > 0 ? '+' : ''}${q.balance} (Est:${q.stressAvg} / Rec:${q.recoveryAvg})` }))].sort((a, b) => b.date.localeCompare(a.date)).map(r => `<tr><td class="tabular">${escapeHtml(r.date)}</td><td><span class="comp-pill">${r.label}</span></td><td class="tabular text-xs">${escapeHtml(r.val)}</td><td><button class="btn btn-icon-del" onclick="deleteMedicalAssessment(${selPlayer.id}, '${r.key}', '${r.id}')">&times;</button></td></tr>`).join('') || `<tr><td colspan="4" class="empty-state">Sin cargas post-sesión ni RESTQ.</td></tr>`}</tbody></table></div></div>
        <div class="panel-box"><div class="fm-section-title">Protocolo de Instrumentos Validados</div><div class="session-table-wrap"><table class="squad-table table-compact"><thead><tr><th>Instrumento</th><th>Qué mide</th><th>Escala original</th><th>Cuándo aplicarlo</th><th>Respaldo clave</th></tr></thead><tbody>${MEDICAL_INSTRUMENTS.map(inst => `<tr><td class="text-navy">${escapeHtml(inst.name)}</td><td>${escapeHtml(inst.measures)}</td><td class="tabular text-royal">${escapeHtml(inst.scale)}</td><td>${escapeHtml(inst.when)}</td><td class="hint-text">${escapeHtml(inst.ref)}</td></tr>`).join('')}</tbody></table></div></div></div>`;
    } else if (selPlayer && activeMedTab === 'kinesio') {
      const kSessions = (selPlayer.kinesioSessions || []).slice().sort((a, b) => b.date.localeCompare(a.date)), groupRecSessions = (appState.groupRecoverySessions || []).slice().sort((a, b) => b.date.localeCompare(a.date)), inj = selPlayer.injuryData || {}, countdown = getReturnCountdownLabel(inj.returnDate);
      rightHtml = `<div class="stack-md"><div class="panel-box"><div class="fm-section-title"><span>Sesiones Grupales de Recuperación — Equipo Completo (${groupRecSessions.length})</span><button class="btn btn-xs btn-gold edit-only" onclick="openKinesioSessionModal(null, null, 'group')">+ Enviar Sesión al Equipo</button></div><div class="stack-sm">${groupRecSessions.map(s => renderKinesioSessionCardHtml(s, 'group', null)).join('') || `<div class="empty-state" style="padding:12px;">No hay sesiones grupales de recuperación enviadas.</div>`}</div></div>
        <div class="panel-box"><div class="flex-between" style="flex-wrap:wrap; gap:12px;"><div class="player-cell"><img class="player-mini-photo" src="${selPlayer.photo}" alt="" style="width:52px; height:52px; border-radius:8px;" /><div><div style="font-size:16.5px; font-weight:700; color:var(--rm-navy);">#${selPlayer.number} ${escapeHtml(selPlayer.name)}</div><div style="margin-top:4px; display:flex; gap:6px; align-items:center; flex-wrap:wrap;">${renderMedStatusBadgeHtml(selPlayer.clinicalStatus)}${availBadgeHtml(selPlayer)}${selPlayer.clinicalStatus !== 'Óptimo' && inj.diagnosis ? `<span class="comp-pill">${escapeHtml(inj.diagnosis)}</span>` : ''}</div></div></div><div style="display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-sm edit-only" onclick="openMedicalStatusModal(${selPlayer.id})">Actualizar Pronóstico / Alta</button><button class="btn btn-sm btn-primary edit-only" onclick="openKinesioSessionModal(${selPlayer.id}, null, 'individual')">+ Nueva Sesión Individual</button></div></div>${selPlayer.clinicalStatus !== 'Óptimo' ? `<div class="prognosis-bar" style="margin-top:12px;"><div><div class="prog-lbl">Inicio</div><div class="prog-val tabular">${escapeHtml(inj.startDate || '-')}</div></div><div><div class="prog-lbl">Días Pronosticados</div><div class="prog-val tabular">${inj.daysOut ? inj.daysOut + ' días' : 'Por definir'}</div></div><div><div class="prog-lbl">Regreso Estimado</div><div class="prog-val tabular text-royal">${escapeHtml(inj.returnDate || '-')} (${escapeHtml(countdown)})</div></div></div>` : ''}</div>
        <div class="panel-box"><div class="fm-section-title"><span>Sesiones Individuales de Kinesiología (${kSessions.length})</span><button class="btn btn-xs btn-primary edit-only" onclick="openKinesioSessionModal(${selPlayer.id}, null, 'individual')">+ Agregar Sesión Individual</button></div><div class="stack-sm">${kSessions.map(s => renderKinesioSessionCardHtml(s, 'individual', selPlayer.id)).join('') || `<div class="empty-state">Este jugador aún no tiene sesiones individuales de kinesiología.</div>`}</div></div></div>`;
    }
    body.innerHTML = `<div class="med-split-layout">${sidebarHtml}<div>${rightHtml || `<div class="panel-box empty-state">Selecciona un jugador.</div>`}</div></div>`;
  }
  applyReadOnlyUiState();
}

// ===== MODAL ESTADO CLÍNICO Y PRONÓSTICO =====
function syncMedicalModalFields() { document.getElementById('msInjuryDetailsWrap').style.display = document.getElementById('msStatus').value !== 'Óptimo' ? 'flex' : 'none'; }
document.getElementById('msStatus').addEventListener('change', () => { syncMedicalModalFields(); const st = document.getElementById('msStatus').value; document.getElementById('msSyncAvail').checked = (st === 'Lesión' || st === 'Probable Lesión'); });
document.getElementById('msDaysOut').addEventListener('input', () => { const start = document.getElementById('msStartDate').value || TODAY, days = parseInt(document.getElementById('msDaysOut').value, 10) || 0; if (days > 0) document.getElementById('msReturnDate').value = addDaysToIso(start, days); });
document.getElementById('msStartDate').addEventListener('change', () => { const days = parseInt(document.getElementById('msDaysOut').value, 10) || 0; if (days > 0) document.getElementById('msReturnDate').value = addDaysToIso(document.getElementById('msStartDate').value || TODAY, days); });
function openMedicalStatusModal(playerId = null) {
  if (!requireEditPermission()) return; const pSel = document.getElementById('msPlayerSelect'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)} (${escapeHtml(p.clinicalStatus || 'Óptimo')})</option>`).join(''); const targetId = playerId || selectedMedPlayerId || appState.squad[0]?.id; if (targetId) pSel.value = targetId;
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
function openScheduleMedTestModal(defaultDate = null) { if (!requireEditPermission()) return; const tgt = document.getElementById('smtTarget'); tgt.innerHTML = `<option value="ALL">Equipo Completo</option>` + appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join(''); document.getElementById('smtStartDate').value = defaultDate || selectedMedDate || TODAY; document.getElementById('smtTime').value = '~30 min pre-entreno'; openModal('scheduleMedTestModal'); }
document.getElementById('btnSaveScheduleMedTest').addEventListener('click', () => {
  if (!requireEditPermission()) return; if (!appState.scheduledMedTests) appState.scheduledMedTests = []; const dt = document.getElementById('smtStartDate').value || TODAY;
  appState.scheduledMedTests.unshift({ id: 'smt_' + Date.now(), instrument: document.getElementById('smtInstrument').value, frequency: document.getElementById('smtFrequency').value, target: document.getElementById('smtTarget').value, startDate: dt, time: document.getElementById('smtTime').value.trim() });
  selectedMedDate = dt; saveState(); closeModal('scheduleMedTestModal'); if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView(); if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard(); showToast('Test médico agendado en el Calendario del Área Médica');
});
function deleteScheduledMedTest(smtId) { if (!requireEditPermission()) return; appState.scheduledMedTests = (appState.scheduledMedTests || []).filter(t => t.id !== smtId); saveState(); renderAreaMedicaView(); showToast('Test médico eliminado'); }

document.getElementById('sptTestSelect').addEventListener('change', e => { document.getElementById('sptCustomWrap').style.display = e.target.value === 'Personalizada' ? 'block' : 'none'; });
function openSchedulePhysicalTestModal(defaultDate = null) {
  if (!requireEditPermission()) return; const tgt = document.getElementById('sptTarget'); tgt.innerHTML = `<option value="ALL">Equipo Completo</option>` + appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join('');
  document.getElementById('sptTestSelect').value = 'Batería Física Completa'; document.getElementById('sptCustomWrap').style.display = 'none'; document.getElementById('sptCustomName').value = ''; document.getElementById('sptFrequency').value = 'Única vez'; document.getElementById('sptStartDate').value = defaultDate || selectedMedDate || TODAY; document.getElementById('sptTime').value = '09:30 • Cancha 1'; document.getElementById('sptEvaluator').value = 'Sofía Vargas (Prep. Física)'; document.getElementById('sptNotes').value = ''; openModal('schedulePhysicalTestModal');
}
document.getElementById('btnSaveSchedulePhysicalTest').addEventListener('click', () => {
  if (!requireEditPermission()) return; const sel = document.getElementById('sptTestSelect').value, custom = document.getElementById('sptCustomName').value.trim(), testName = sel === 'Personalizada' ? custom : sel; if (!testName) return showToast('Ingresa el nombre de la prueba personalizada');
  if (!appState.scheduledPhysicalTests) appState.scheduledPhysicalTests = []; const dt = document.getElementById('sptStartDate').value || TODAY;
  appState.scheduledPhysicalTests.unshift({ id: 'spt_' + Date.now(), testName, frequency: document.getElementById('sptFrequency').value, target: document.getElementById('sptTarget').value, startDate: dt, time: document.getElementById('sptTime').value.trim(), evaluator: document.getElementById('sptEvaluator').value.trim() || 'Prep. Física', notes: document.getElementById('sptNotes').value.trim() });
  selectedMedDate = dt; saveState(); closeModal('schedulePhysicalTestModal'); if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView(); if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard(); showToast(`Prueba agendada en Área Médica: ${testName}`);
});
function deleteScheduledPhysicalTest(sptId) { if (!requireEditPermission()) return; appState.scheduledPhysicalTests = (appState.scheduledPhysicalTests || []).filter(t => t.id !== sptId); saveState(); renderAreaMedicaView(); showToast('Prueba de entrenamiento eliminada'); }

// ===== MODAL EVALUACIÓN CIENTÍFICA & MENSAJES JUGADOR =====
function updateMedTestLivePreview() {
  const inst = activeMedTestCtx.instrument, prev = document.getElementById('mtLiveScorePreview');
  if (inst === 'hooper') { const s = Number(document.getElementById('hpSleep')?.value) || 1, f = Number(document.getElementById('hpFatigue')?.value) || 1, st = Number(document.getElementById('hpStress')?.value) || 1, d = Number(document.getElementById('hpDoms')?.value) || 1, sum = s + f + st + d; prev.innerHTML = `<div class="flex-between"><span>Suma Índice de Hooper: <strong class="mono">${sum} / 28</strong></span><span class="${sum >= 18 ? 'text-danger' : sum >= 13 ? 'text-gold' : 'text-success'}">${sum >= 18 ? 'Alerta de fatiga / sobrecarga' : sum >= 13 ? 'Precaución: vigilar carga' : 'Bienestar óptimo pre-entreno'}</span></div>`; }
  else if (inst === 'tqr') { const sc = Number(document.getElementById('tqScore')?.value) || 6, ok = sc >= 13; prev.innerHTML = `<div class="flex-between"><span>Puntaje TQR: <strong class="mono">${sc} / 20</strong></span><span class="${ok ? 'text-success' : 'text-danger'}">${ok ? 'Recuperación adecuada (13+)' : 'Recuperación insuficiente (<13)'}</span></div>`; }
  else if (inst === 'srpe') { const rpe = Number(document.getElementById('rpScale')?.value) || 0, min = Number(document.getElementById('rpMinutes')?.value) || 0, ua = Math.round(rpe * min); prev.innerHTML = `<div class="flex-between"><span>Carga Interna (CR-10 × min): <strong class="mono text-royal">${ua} UA</strong></span><span class="hint-text">Borg ${rpe}/10 durante ${min} min</span></div>`; }
  else if (inst === 'restq36') { const stVals = Array.from(document.querySelectorAll('.rq-stress-inp')).map(i => Number(i.value) || 0), rcVals = Array.from(document.querySelectorAll('.rq-recov-inp')).map(i => Number(i.value) || 0), stAvg = (stVals.reduce((a, b) => a + b, 0) / (stVals.length || 1)).toFixed(2), rcAvg = (rcVals.reduce((a, b) => a + b, 0) / (rcVals.length || 1)).toFixed(2), bal = (rcAvg - stAvg).toFixed(2); prev.innerHTML = `<div class="flex-between"><span>Estrés: <strong class="mono text-danger">${stAvg}/6</strong> • Recuperación: <strong class="mono text-success">${rcAvg}/6</strong></span><span>Balance: <strong class="mono ${bal >= 0 ? 'text-success' : 'text-danger'}">${bal > 0 ? '+' : ''}${bal}</strong></span></div>`; }
}
function openMedicalTestModal(instrument, playerId = null, defaultDate = null) {
  if (isReadOnlyUser() && !isPlayerUser()) return requireEditPermission(); activeMedTestCtx = { instrument };
  const loggedP = isPlayerUser() ? getLoggedPlayer() : null, pSel = document.getElementById('mtPlayerSelect'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join(''); pSel.value = loggedP ? loggedP.id : (playerId || selectedMedPlayerId || appState.squad[0]?.id); pSel.disabled = Boolean(loggedP);
  document.getElementById('mtDate').value = defaultDate || selectedMedDate || TODAY; const meta = MEDICAL_INSTRUMENTS.find(i => i.key === instrument) || MEDICAL_INSTRUMENTS[0]; document.getElementById('mtModalTitle').textContent = meta.name; document.getElementById('mtInstrumentBadge').textContent = meta.scale; document.getElementById('mtTime').value = instrument === 'hooper' ? '09:00 (~30m pre)' : instrument === 'tqr' ? '08:45 (1ra sesión)' : instrument === 'srpe' ? '11:30 (~20m post)' : 'Control';
  const body = document.getElementById('mtFormBody');
  if (instrument === 'hooper') body.innerHTML = `<div class="hint-text">Escala 1 a 7 por ítem (1 = muy bueno / sin molestia, 7 = muy malo / extremo).</div><div class="form-grid-2"><div><label class="field-label">Calidad de Sueño (1–7)</label><input type="number" id="hpSleep" class="input-control tabular" min="1" max="7" value="2" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Fatiga Percibida (1–7)</label><input type="number" id="hpFatigue" class="input-control tabular" min="1" max="7" value="3" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Nivel de Estrés (1–7)</label><input type="number" id="hpStress" class="input-control tabular" min="1" max="7" value="2" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Dolor Muscular / DOMS (1–7)</label><input type="number" id="hpDoms" class="input-control tabular" min="1" max="7" value="3" oninput="updateMedTestLivePreview()" /></div></div>`;
  else if (instrument === 'tqr') body.innerHTML = `<div class="hint-text">Escala Total Quality Recovery (6 = sin recuperación, 13 = recuperación razonable, 20 = recuperación máxima).</div><div><label class="field-label">Puntaje TQR (6–20)</label><input type="number" id="tqScore" class="input-control tabular" min="6" max="20" value="15" oninput="updateMedTestLivePreview()" /></div>`;
  else if (instrument === 'srpe') body.innerHTML = `<div class="hint-text">Borg CR-10 modificada (0 = reposo, 10 = esfuerzo máximo) multiplicada por duración en minutos.</div><div class="form-grid-2"><div><label class="field-label">Intensidad RPE CR-10 (0–10)</label><input type="number" step="0.5" id="rpScale" class="input-control tabular" min="0" max="10" value="6" oninput="updateMedTestLivePreview()" /></div><div><label class="field-label">Duración de Sesión / Partido (min)</label><input type="number" id="rpMinutes" class="input-control tabular" min="1" max="180" value="75" oninput="updateMedTestLivePreview()" /></div></div>`;
  else if (instrument === 'restq36') body.innerHTML = `<div class="hint-text">Evalúa las 12 escalas del RESTQ-Sport-36 en escala 0 (nunca) a 6 (siempre).</div><div class="restq-grid"><div class="restq-col"><div class="fm-section-title mb-0 text-danger">6 Escalas de Estrés (0–6)</div>${RESTQ_SCALES.stress.map(lbl => `<div class="scale-input-row"><span>${escapeHtml(lbl)}</span><input type="number" step="0.5" min="0" max="6" value="2" class="input-control tabular rq-stress-inp" oninput="updateMedTestLivePreview()" /></div>`).join('')}</div><div class="restq-col"><div class="fm-section-title mb-0 text-success">6 Escalas de Recuperación (0–6)</div>${RESTQ_SCALES.recovery.map(lbl => `<div class="scale-input-row"><span>${escapeHtml(lbl)}</span><input type="number" step="0.5" min="0" max="6" value="4" class="input-control tabular rq-recov-inp" oninput="updateMedTestLivePreview()" /></div>`).join('')}</div></div>`;
  updateMedTestLivePreview(); openModal('medicalTestModal');
}
document.getElementById('btnSaveMedicalTest').addEventListener('click', () => {
  if (isReadOnlyUser() && !isPlayerUser()) return requireEditPermission();
  const loggedP = isPlayerUser() ? getLoggedPlayer() : null, pid = loggedP ? loggedP.id : Number(document.getElementById('mtPlayerSelect').value), p = appState.squad.find(x => x.id === pid); if (!p) return; ensurePlayerMedicalData(p);
  const inst = activeMedTestCtx.instrument, date = document.getElementById('mtDate').value || TODAY, time = document.getElementById('mtTime').value.trim(); let summaryText = '';
  if (inst === 'hooper') { const sleep = Math.min(7, Math.max(1, Number(document.getElementById('hpSleep').value) || 1)), fatigue = Math.min(7, Math.max(1, Number(document.getElementById('hpFatigue').value) || 1)), stress = Math.min(7, Math.max(1, Number(document.getElementById('hpStress').value) || 1)), doms = Math.min(7, Math.max(1, Number(document.getElementById('hpDoms').value) || 1)), total = sleep + fatigue + stress + doms; summaryText = `Índice de Hooper: ${total}/28 (Sueño:${sleep} Fatiga:${fatigue} Estrés:${stress} DOMS:${doms})`; p.medicalAssessments.hooper.unshift({ id: 'hp_' + Date.now(), date, time, sleep, fatigue, stress, doms, total }); p.history.unshift({ date, type: 'med', category: 'Índice de Hooper', summary: summaryText, note: time }); }
  else if (inst === 'tqr') { const score = Math.min(20, Math.max(6, Number(document.getElementById('tqScore').value) || 6)); summaryText = `TQR: ${score}/20 (${score >= 13 ? 'Adecuada' : 'Insuficiente'})`; p.medicalAssessments.tqr.unshift({ id: 'tq_' + Date.now(), date, time, score }); p.history.unshift({ date, type: 'med', category: 'TQR (Recuperación)', summary: summaryText, note: time }); }
  else if (inst === 'srpe') { const rpe = Math.min(10, Math.max(0, Number(document.getElementById('rpScale').value) || 0)), minutes = Math.max(1, Number(document.getElementById('rpMinutes').value) || 60), ua = Math.round(rpe * minutes); summaryText = `s-RPE: ${ua} UA (CR-10: ${rpe} × ${minutes} min)`; p.medicalAssessments.srpe.unshift({ id: 'rp_' + Date.now(), date, time, rpe, minutes, ua }); p.history.unshift({ date, type: 'test', category: 'Carga Interna s-RPE', summary: summaryText, note: time }); }
  else if (inst === 'restq36') { const stVals = Array.from(document.querySelectorAll('.rq-stress-inp')).map(i => Math.min(6, Math.max(0, Number(i.value) || 0))), rcVals = Array.from(document.querySelectorAll('.rq-recov-inp')).map(i => Math.min(6, Math.max(0, Number(i.value) || 0))), stressAvg = Number((stVals.reduce((a, b) => a + b, 0) / stVals.length).toFixed(2)), recoveryAvg = Number((rcVals.reduce((a, b) => a + b, 0) / rcVals.length).toFixed(2)), balance = Number((recoveryAvg - stressAvg).toFixed(2)); summaryText = `RESTQ-Sport-36 — Estrés: ${stressAvg}/6 • Recup: ${recoveryAvg}/6 • Balance: ${balance > 0 ? '+' : ''}${balance}`; p.medicalAssessments.restq36.unshift({ id: 'rq_' + Date.now(), date, time, stressAvg, recoveryAvg, balance, stVals, rcVals }); p.history.unshift({ date, type: 'med', category: 'RESTQ-Sport-36', summary: summaryText, note: time }); }
  if (loggedP) { appState.messages.unshift({ id: Date.now(), folder: 'inbox', type: 'individual', unread: true, playerId: p.id, sender: `#${p.number} ${p.name} (Jugador)`, recipients: 'Marcos Videla (Kinesiólogo)', date: `${date} ${time || 'Hoy'}`, subject: `Respuesta Test Kinesiología: ${summaryText}`, thread: [{ author: `#${p.number} ${p.name}`, mine: false, time: date, text: `Test enviado directamente al Kinesiólogo:\n${summaryText}` }] }); updateUnreadBadge(); }
  selectedMedPlayerId = p.id; saveState(); closeModal('medicalTestModal'); if (document.getElementById('viewAreaMedica').classList.contains('active-flex')) renderAreaMedicaView(); if (document.getElementById('playerCardView').style.display === 'flex') renderPlayerCard(); showToast(loggedP ? 'Test enviado directo al Kinesiólogo' : 'Evaluación guardada');
});
function sendPlayerMessageToStaff(playerId) { const p = appState.squad.find(x => x.id === playerId); if (!p) return; const to = document.getElementById('playerMsgTo').value, subject = document.getElementById('playerMsgSubject').value.trim(), bodyTxt = document.getElementById('playerMsgBody').value.trim(); if (!subject || !bodyTxt) return showToast('Completa el asunto y el mensaje'); appState.messages.unshift({ id: Date.now(), folder: 'inbox', type: 'individual', unread: true, playerId: p.id, sender: `#${p.number} ${p.name} (Jugador)`, recipients: to, date: 'Ahora', subject, thread: [{ author: `#${p.number} ${p.name}`, mine: false, time: 'Ahora', text: bodyTxt }] }); saveState(); updateUnreadBadge(); renderPlayerCard(); showToast(`Mensaje enviado a ${to}`); }
function sendPlayerThreadReply(playerId, msgId) { const p = appState.squad.find(x => x.id === playerId), msg = (appState.messages || []).find(m => m.id === msgId), inp = document.getElementById('pReply_' + msgId), txt = inp?.value.trim(); if (!p || !msg || !txt) return; msg.unread = true; msg.thread.push({ author: `#${p.number} ${p.name} (Jugador)`, mine: false, time: 'Ahora', text: txt }); saveState(); updateUnreadBadge(); renderPlayerCard(); showToast('Respuesta enviada'); }

// ===== MODAL KINESIOLOGÍA Y RECUPERACIÓN =====
function createEmptyKinesioActivity() { return { type: 'Terapia Manual', exercise: '', description: '', load: 'Baja', measureType: 'Tiempo', measureValue: '15 min' }; }
function syncKsScopeFields() { const scope = document.getElementById('ksScope').value, isGroup = scope === 'group'; document.getElementById('ksPlayerWrap').style.display = isGroup ? 'none' : 'block'; document.getElementById('ksMirrorCalendarWrap').style.display = isGroup ? 'block' : 'none'; const badge = document.getElementById('ksPlayerBadge'); if (isGroup) { badge.textContent = 'Equipo Completo'; badge.className = 'match-type-badge type-analyzed'; } else { const p = appState.squad.find(x => x.id === Number(document.getElementById('ksPlayerSelect').value)); badge.textContent = p ? `#${p.number} ${p.name}` : 'Individual'; badge.className = 'match-type-badge type-basic'; } }
document.getElementById('ksScope').addEventListener('change', syncKsScopeFields); document.getElementById('ksPlayerSelect').addEventListener('change', syncKsScopeFields);
function syncKsMediaFields() { const type = document.getElementById('ksMediaType').value; document.getElementById('ksMediaFileWrap').style.display = (type === 'video' || type === 'pdf') ? 'block' : 'none'; document.getElementById('ksMediaUrlWrap').style.display = type !== 'none' ? 'block' : 'none'; document.getElementById('ksMediaLabelWrap').style.display = type !== 'none' ? 'block' : 'none'; }
document.getElementById('ksMediaType').addEventListener('change', syncKsMediaFields);
document.getElementById('ksMediaFile').addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; const statusEl = document.getElementById('ksMediaFileStatus'); tempKsMediaData.fileName = file.name; if (!document.getElementById('ksMediaLabel').value.trim()) document.getElementById('ksMediaLabel').value = file.name; if (file.size <= 1200000) { const reader = new FileReader(); reader.onload = ev => { tempKsMediaData.url = ev.target.result; tempKsMediaData.tempBlobUrl = ''; statusEl.textContent = `Guardado local: ${file.name}`; }; reader.readAsDataURL(file); } else { tempKsMediaData.tempBlobUrl = URL.createObjectURL(file); tempKsMediaData.url = ''; statusEl.textContent = `Listo para reproducir en sesión: ${file.name}`; } });
function renderKinesioActivitiesBuilder() {
  const container = document.getElementById('ksActivitiesContainer'); document.getElementById('ksActivitiesCount').textContent = `${tempKsActivities.length} / 5 actividades`; document.getElementById('btnAddKinesioActivity').disabled = tempKsActivities.length >= 5;
  const kTypes = ['Terapia Manual', 'Fisioterapia / Agentes', 'Movilidad / Flexibilidad', 'Fortalecimiento / Excéntrico', 'Readaptación en Campo'];
  container.innerHTML = tempKsActivities.map((act, idx) => { const placeholder = act.measureType === 'Tiempo' ? 'Ej. 20 min' : act.measureType === 'Repeticiones' ? 'Ej. 3 x 12 reps' : 'Ej. 15 kg • 3 x 10'; return `<div class="activity-builder-card"><div class="activity-builder-head"><span>Actividad Kinésica ${idx + 1} de 5</span>${tempKsActivities.length > 1 ? `<button type="button" class="btn btn-icon-del" onclick="removeKinesioActivityRow(${idx})">&times;</button>` : ''}</div><div class="activity-row-grid"><div><label class="field-label">Intervención</label><select class="input-control" onchange="tempKsActivities[${idx}].type=this.value;">${kTypes.map(t => `<option value="${t}" ${act.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div><label class="field-label">Ejercicio / Tratamiento</label><input type="text" class="input-control" value="${escapeHtml(act.exercise)}" placeholder="Nombre de la tarea o terapia..." oninput="tempKsActivities[${idx}].exercise=this.value;" /></div><div><label class="field-label">Carga</label><select class="input-control" onchange="tempKsActivities[${idx}].load=this.value;">${['Baja', 'Media', 'Alta'].map(l => `<option value="${l}" ${act.load === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div><label class="field-label">Medición</label><select class="input-control" onchange="tempKsActivities[${idx}].measureType=this.value; renderKinesioActivitiesBuilder();">${['Tiempo', 'Repeticiones', 'Peso'].map(m => `<option value="${m}" ${act.measureType === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div><div><label class="field-label">Valor (${escapeHtml(act.measureType)})</label><input type="text" class="input-control tabular" value="${escapeHtml(act.measureValue)}" placeholder="${placeholder}" oninput="tempKsActivities[${idx}].measureValue=this.value;" /></div></div><div><label class="field-label">Descripción / Consignas</label><input type="text" class="input-control" value="${escapeHtml(act.description)}" placeholder="Zona tratada, rango de movimiento o progresión..." oninput="tempKsActivities[${idx}].description=this.value;" /></div></div>`; }).join('');
}
function removeKinesioActivityRow(idx) { if (tempKsActivities.length <= 1) return; tempKsActivities.splice(idx, 1); renderKinesioActivitiesBuilder(); }
document.getElementById('btnAddKinesioActivity').addEventListener('click', () => { if (tempKsActivities.length >= 5) return showToast('Máximo 5 actividades por sesión'); tempKsActivities.push(createEmptyKinesioActivity()); renderKinesioActivitiesBuilder(); });

function openKinesioSessionModal(playerId = null, sessionId = null, scope = 'individual', defaultDate = null) {
  if (!requireEditPermission()) return; const pSel = document.getElementById('ksPlayerSelect'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)} (${escapeHtml(p.clinicalStatus || 'Óptimo')})</option>`).join(''); const targetPid = playerId || selectedMedPlayerId || appState.squad[0]?.id; if (targetPid) pSel.value = targetPid;
  let existing = null; if (sessionId) existing = scope === 'group' ? (appState.groupRecoverySessions || []).find(s => s.id === sessionId) : (appState.squad.find(x => x.id === Number(pSel.value))?.kinesioSessions || []).find(s => s.id === sessionId);
  ksModalCtx = { scope, playerId: Number(pSel.value), sessionId }; document.getElementById('ksScope').value = scope; document.getElementById('ksScope').disabled = Boolean(existing); pSel.disabled = Boolean(existing);
  document.getElementById('ksModalTitle').textContent = existing ? 'Editar Sesión de Kinesiología / Recuperación' : 'Nueva Sesión de Kinesiología y Recuperación';
  document.getElementById('ksDate').value = existing?.date || defaultDate || selectedMedDate || TODAY; document.getElementById('ksTurn').value = existing?.turn || 'Mañana (09:00)'; document.getElementById('ksPhase').value = existing?.phase || (scope === 'group' ? 'Recuperación Post-Partido' : 'Movilidad y Control'); document.getElementById('ksTitle').value = existing?.title || ''; document.getElementById('ksLoad').value = existing?.load || 'Baja'; document.getElementById('ksPainPre').value = existing?.painPre ?? 3; document.getElementById('ksPainPost').value = existing?.painPost ?? 1; document.getElementById('ksKinesiologist').value = existing?.kinesiologist || 'Lic. Marcos Videla (Kinesiología)'; document.getElementById('ksNotes').value = existing?.notes || ''; document.getElementById('ksMirrorCalendar').checked = true; syncKsScopeFields();
  const m = existing?.media || { type: 'none', url: '', label: '', fileName: '' }; tempKsMediaData = { ...m, tempBlobUrl: (sessionId && sessionObjectUrls[sessionId]) || '' }; document.getElementById('ksMediaType').value = m.type || 'none'; document.getElementById('ksMediaUrl').value = m.url || ''; document.getElementById('ksMediaLabel').value = m.label || ''; document.getElementById('ksMediaFile').value = ''; document.getElementById('ksMediaFileStatus').textContent = m.fileName ? `Actual: ${m.fileName}` : ''; syncKsMediaFields(); tempKsActivities = existing?.activities?.length ? JSON.parse(JSON.stringify(existing.activities)).slice(0, 5) : [createEmptyKinesioActivity()]; renderKinesioActivitiesBuilder(); openModal('kinesioSessionModal');
}

document.getElementById('btnSaveKinesioSession').addEventListener('click', () => {
  if (!requireEditPermission()) return; const scope = document.getElementById('ksScope').value, title = document.getElementById('ksTitle').value.trim(); if (!title) return showToast('Ingresa un título para la sesión de recuperación');
  const validActs = tempKsActivities.filter(a => a.exercise.trim()).slice(0, 5); if (!validActs.length) return showToast('Agrega al menos una actividad o tratamiento');
  const mediaType = document.getElementById('ksMediaType').value, newId = ksModalCtx.sessionId || `${scope === 'group' ? 'kgrp' : 'ks'}_${Date.now()}`; if (tempKsMediaData.tempBlobUrl) sessionObjectUrls[newId] = tempKsMediaData.tempBlobUrl;
  const sessionObj = { id: newId, date: document.getElementById('ksDate').value || TODAY, turn: document.getElementById('ksTurn').value, phase: document.getElementById('ksPhase').value, title, load: document.getElementById('ksLoad').value, painPre: Math.min(10, Math.max(0, Number(document.getElementById('ksPainPre').value) || 0)), painPost: Math.min(10, Math.max(0, Number(document.getElementById('ksPainPost').value) || 0)), kinesiologist: document.getElementById('ksKinesiologist').value.trim() || 'Kinesiología', media: { type: mediaType, url: document.getElementById('ksMediaUrl').value.trim() || tempKsMediaData.url || '', label: document.getElementById('ksMediaLabel').value.trim() || tempKsMediaData.fileName || '', fileName: tempKsMediaData.fileName || '' }, activities: validActs.map(a => ({ ...a, exercise: a.exercise.trim(), description: a.description.trim(), measureValue: a.measureValue.trim() || '-' })), notes: document.getElementById('ksNotes').value.trim() };

  if (scope === 'group') {
    if (!appState.groupRecoverySessions) appState.groupRecoverySessions = []; const idx = appState.groupRecoverySessions.findIndex(s => s.id === newId); if (idx !== -1) appState.groupRecoverySessions[idx] = sessionObj; else appState.groupRecoverySessions.unshift(sessionObj);
    if (document.getElementById('ksMirrorCalendar').checked) { if (!appState.groupTrainings) appState.groupTrainings = []; const gtId = 'gt_' + newId, mirrored = { id: gtId, date: sessionObj.date, turn: sessionObj.turn, title: `Recuperación: ${sessionObj.title}`, load: sessionObj.load, media: JSON.parse(JSON.stringify(sessionObj.media)), activities: sessionObj.activities.map(a => ({ type: 'Recuperación', exercise: a.exercise, description: `[${a.type}] ${a.description}`.trim(), load: a.load, measureType: a.measureType, measureValue: a.measureValue })), notes: `${sessionObj.kinesiologist} • ${sessionObj.notes}`.trim() }, gIdx = appState.groupTrainings.findIndex(g => g.id === gtId); if (gIdx !== -1) appState.groupTrainings[gIdx] = mirrored; else appState.groupTrainings.unshift(mirrored); if (tempKsMediaData.tempBlobUrl) sessionObjectUrls[gtId] = tempKsMediaData.tempBlobUrl; }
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

// ===== SISTEMA DE ACCESO PRIVADO, CUENTAS Y CLAVES (FONDO 100% OCULTO AL CERRAR SESIÓN) =====
function updateAuthUi() {
  const user = getActiveUser(), loginEl = document.getElementById('loginScreen');
  if (!user) {
    document.body.classList.add('is-logged-out');
    loginEl.classList.add('open');
    applyReadOnlyUiState();
    return;
  }
  document.body.classList.remove('is-logged-out');
  loginEl.classList.remove('open');
  document.getElementById('activeUserName').textContent = user.fullName;
  document.getElementById('activeUserRoleBadge').textContent = user.role;
  const isPl = isPlayerUser();
  document.getElementById('activeUserReadOnlyTag').style.display = (isReadOnlyUser() && !isPl) ? 'inline-block' : 'none';
  document.getElementById('btnOpenAccountsMgr').style.display = canManageAccounts() ? 'inline-flex' : 'none';
  document.getElementById('sidebarSubRoleTitle').textContent = isPl ? 'Portal del Jugador' : 'Dirección Técnica';

  const psBox = document.getElementById('playerSidebarBox');
  if (isPl) {
    const p = getLoggedPlayer();
    if (p) { document.getElementById('psAvatar').src = p.photo; document.getElementById('psName').textContent = `#${p.number} ${p.name}`; document.getElementById('psPos').textContent = getPosObj(p.posCode).label; psBox.style.display = 'flex'; navigateTo('Plantilla'); }
  } else { psBox.style.display = 'none'; applyReadOnlyUiState(); }
}

document.getElementById('btnToggleLoginPass').addEventListener('click', () => { const inp = document.getElementById('loginPassword'), btn = document.getElementById('btnToggleLoginPass'); inp.type = inp.type === 'password' ? 'text' : 'password'; btn.textContent = inp.type === 'password' ? 'Ver' : 'Ocultar'; });
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault(); const fullName = document.getElementById('loginFullName').value.trim(), password = document.getElementById('loginPassword').value, errEl = document.getElementById('loginErrorMsg'), acc = (appState.accounts || []).find(a => a.fullName.trim().toLowerCase() === fullName.toLowerCase());
  if (!acc) { errEl.textContent = 'Nombre y apellido no registrados.'; errEl.style.display = 'block'; return; }
  if (acc.active === false) { errEl.textContent = 'Cuenta deshabilitada por el Director Técnico.'; errEl.style.display = 'block'; return; }
  if (acc.password !== password) { errEl.textContent = 'Contraseña incorrecta.'; errEl.style.display = 'block'; return; }
  errEl.style.display = 'none'; document.getElementById('loginFullName').value = ''; document.getElementById('loginPassword').value = ''; sessionStorage.setItem(SESSION_USER_KEY, acc.id); updateAuthUi();
  if (!isPlayerUser()) { const activeNav = document.querySelector('.fm-nav-item.active')?.dataset.section || 'Mensajes'; navigateTo(activeNav); }
  showToast(`Bienvenido, ${acc.fullName} (${acc.role})`);
});
document.getElementById('btnLogoutUser').addEventListener('click', () => { sessionStorage.removeItem(SESSION_USER_KEY); document.getElementById('loginFullName').value = ''; document.getElementById('loginPassword').value = ''; document.getElementById('loginErrorMsg').style.display = 'none'; updateAuthUi(); });

function syncNewAccountPlayerPicker() { const role = document.getElementById('acNewRole').value, wrap = document.getElementById('acNewPlayerWrap'); wrap.style.display = role === 'Jugador' ? 'block' : 'none'; if (role === 'Jugador') { const pSel = document.getElementById('acNewPlayerId'); pSel.innerHTML = appState.squad.map(p => `<option value="${p.id}">#${p.number} ${escapeHtml(p.name)}</option>`).join(''); const chosen = appState.squad.find(x => x.id === Number(pSel.value)); if (chosen) document.getElementById('acNewName').value = chosen.name; } }
document.getElementById('acNewRole').addEventListener('change', syncNewAccountPlayerPicker);
document.getElementById('acNewPlayerId').addEventListener('change', () => { const chosen = appState.squad.find(x => x.id === Number(document.getElementById('acNewPlayerId').value)); if (chosen) document.getElementById('acNewName').value = chosen.name; });

function renderAccountsManagerTable() {
  const tbody = document.getElementById('acAccountsTableBody'), activeUser = getActiveUser(), nonAdminRoles = Object.keys(ROLE_PERMISSIONS).filter(r => r !== 'DT');
  tbody.innerHTML = (appState.accounts || []).map(acc => {
    const isAdminDT = acc.role === 'DT', isSelf = activeUser && acc.id === activeUser.id, isPl = acc.role === 'Jugador', isRo = ROLE_PERMISSIONS[acc.role]?.readOnly, permBadge = isAdminDT ? `<span class="avail-pill avail-ok">Admin Único</span>` : isPl ? `<span class="comp-pill">Portal Jugador</span>` : isRo ? `<span class="avail-pill avail-warn">Solo Ver</span>` : `<span class="avail-pill avail-ok">Edición</span>`;
    return `<tr><td style="text-align:center;"><input type="checkbox" ${acc.active !== false ? 'checked' : ''} ${(isAdminDT || isSelf) ? 'disabled title="El administrador DT siempre tiene acceso"' : ''} onchange="toggleAccountAccess('${acc.id}', this.checked)" /></td><td><input type="text" class="input-control" style="padding:4px 7px; font-size:12.5px;" value="${escapeHtml(acc.fullName)}" onchange="updateAccountField('${acc.id}', 'fullName', this.value)" /></td><td>${isAdminDT ? `<span class="comp-pill text-navy">DT (Administrador)</span>` : `<select class="input-control" style="padding:4px 7px; font-size:12.5px;" onchange="updateAccountField('${acc.id}', 'role', this.value)">${nonAdminRoles.map(r => `<option value="${r}" ${acc.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select>`}</td><td>${permBadge}</td><td><input type="text" class="input-control mono" style="padding:4px 7px; font-size:12.5px; width:120px;" value="${escapeHtml(acc.password)}" onchange="updateAccountField('${acc.id}', 'password', this.value)" /></td><td>${(isAdminDT || isSelf) ? `<span class="hint-text">Único</span>` : `<button type="button" class="btn btn-icon-del" onclick="deleteAccount('${acc.id}')">&times;</button>`}</td></tr>`;
  }).join('');
}
function toggleAccountAccess(accId, enabled) { if (!canManageAccounts()) return; const acc = (appState.accounts || []).find(a => a.id === accId); if (!acc || acc.role === 'DT') return; acc.active = enabled; saveState(); showToast(`Acceso de ${acc.fullName}: ${enabled ? 'Habilitado' : 'Deshabilitado'}`); }
function updateAccountField(accId, field, value) { if (!canManageAccounts()) return; const acc = (appState.accounts || []).find(a => a.id === accId); if (!acc) return; if (field === 'role' && (acc.role === 'DT' || value === 'DT')) { renderAccountsManagerTable(); return showToast('Solo puede existir 1 Administrador DT'); } const val = String(value || '').trim(); if (!val) { renderAccountsManagerTable(); return showToast('El campo no puede estar vacío'); } acc[field] = val; saveState(); renderAccountsManagerTable(); updateAuthUi(); showToast('Cuenta / clave actualizada por el DT'); }
function deleteAccount(accId) { if (!canManageAccounts()) return; const acc = (appState.accounts || []).find(a => a.id === accId); if (!acc || acc.role === 'DT') return showToast('No se puede eliminar al Administrador DT'); appState.accounts = (appState.accounts || []).filter(a => a.id !== accId); saveState(); renderAccountsManagerTable(); showToast('Cuenta eliminada'); }
document.getElementById('btnOpenAccountsMgr').addEventListener('click', () => { if (!canManageAccounts()) return showToast('Solo el 1 Administrador (DT) puede gestionar cuentas y claves'); syncNewAccountPlayerPicker(); renderAccountsManagerTable(); openModal('accountsManagerModal'); });
document.getElementById('btnSyncSquadAccounts').addEventListener('click', () => { if (!canManageAccounts()) return; let added = 0; appState.squad.forEach(p => { const exists = (appState.accounts || []).some(a => a.role === 'Jugador' && (Number(a.playerId) === p.id || a.fullName.toLowerCase() === p.name.toLowerCase())); if (!exists) { appState.accounts.push({ id: 'acc_p' + p.id, fullName: p.name, role: 'Jugador', playerId: p.id, password: '1902', active: true }); added++; } }); saveState(); renderAccountsManagerTable(); showToast(added ? `${added} cuentas de jugadores creadas (clave inicial: 1902)` : 'Todos los jugadores ya tienen cuenta'); });
document.getElementById('btnCreateAccount').addEventListener('click', () => { if (!canManageAccounts()) return; const role = document.getElementById('acNewRole').value; if (role === 'DT') return showToast('Solo puede existir 1 Administrador DT'); const fullName = document.getElementById('acNewName').value.trim(), password = document.getElementById('acNewPass').value.trim(), playerId = role === 'Jugador' ? Number(document.getElementById('acNewPlayerId').value) : null; if (!fullName || !password) return showToast('Ingresa nombre, apellido y contraseña'); if ((appState.accounts || []).some(a => a.fullName.toLowerCase() === fullName.toLowerCase())) return showToast('Ya existe una cuenta con ese nombre y apellido'); appState.accounts.push({ id: 'acc_' + Date.now(), fullName, role, playerId, password, active: true }); document.getElementById('acNewName').value = ''; saveState(); renderAccountsManagerTable(); showToast(`Cuenta creada: ${fullName} (${role})`); });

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

  document.querySelectorAll('.fm-nav-item').forEach(i => i.classList.toggle('active', i.dataset.section === section));
  document.getElementById('viewMensajes').classList.toggle('active-flex', section === 'Mensajes');
  document.getElementById('viewPlantilla').classList.toggle('active-flex', section === 'Plantilla');
  document.getElementById('viewTactica').classList.toggle('active-flex', section === 'Táctica');
  document.getElementById('viewPartido').classList.toggle('active-flex', section === 'Partido');
  document.getElementById('viewCalendario').classList.toggle('active-flex', section === 'Calendario');
  document.getElementById('viewEntrenamiento').classList.toggle('active-flex', section === 'Entrenamiento');
  document.getElementById('viewAreaMedica').classList.toggle('active-flex', section === 'Área Médica');
  document.getElementById('viewCompeticiones').classList.toggle('active-flex', section === 'Competiciones');

  const isOther = !['Mensajes', 'Plantilla', 'Táctica', 'Partido', 'Calendario', 'Entrenamiento', 'Área Médica', 'Competiciones'].includes(section);
  document.getElementById('viewPlaceholder').classList.toggle('active', isOther);
  if (isOther) { document.getElementById('placeholderTitle').textContent = section; document.getElementById('placeholderDesc').textContent = `Sección "${section}" lista para construir en el siguiente paso.`; }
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
updateMedBadge();
renderMessageList();
renderReader();
renderSquadTable();
renderTacticsView();
updateAuthUi();