// ===== PUENTE EN TIEMPO REAL: PÁGINA ORIGINAL DT <-> APP MÓVIL + FIREBASE =====
(function () {
  if (typeof window === 'undefined') return;

  function safePostToParent(payload) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, window.location.origin);
      }
    } catch (e) {
      // ignore cross-origin postMessage errors
    }
  }

  function broadcastFullState() {
    if (typeof appState === 'undefined' || !appState) return;
    safePostToParent({
      type: 'FI_DT_STATE_SYNC',
      state: JSON.parse(JSON.stringify(appState)),
    });
  }

  // Wrap original saveState() so every DT edit syncs immediately to the Mobile App & Cloud
  const originalSaveState = window.saveState;
  if (typeof originalSaveState === 'function') {
    window.saveState = function patchedSaveState() {
      const res = originalSaveState.apply(this, arguments);
      broadcastFullState();
      return res;
    };
  }

  function refreshActiveDtViews() {
    try {
      if (typeof updateUnreadBadge === 'function') updateUnreadBadge();
      if (typeof updateMedBadge === 'function') updateMedBadge();
      const areaMed = document.getElementById('viewAreaMedica');
      if (areaMed && areaMed.classList.contains('active-flex') && typeof renderAreaMedicaView === 'function') {
        renderAreaMedicaView();
      }
      const msgs = document.getElementById('viewMensajes');
      if (msgs && msgs.classList.contains('active-flex') && typeof renderMessageList === 'function') {
        renderMessageList();
        if (typeof renderReader === 'function') renderReader();
      }
      const plant = document.getElementById('viewPlantilla');
      if (plant && plant.classList.contains('active-flex') && typeof renderSquadTable === 'function') {
        renderSquadTable();
      }
      const pCard = document.getElementById('playerCardView');
      if (pCard && pCard.style.display === 'flex' && typeof renderPlayerCard === 'function') {
        renderPlayerCard();
      }
    } catch (e) {
      // ignore UI refresh timing issues
    }
  }

  function applyMedicalResponseIntoDt(resp) {
    if (typeof appState === 'undefined' || !appState || !Array.isArray(appState.squad)) return false;
    const player = appState.squad.find((p) => Number(p.id) === Number(resp.playerId));
    if (!player) return false;
    if (typeof ensurePlayerMedicalData === 'function') {
      ensurePlayerMedicalData(player);
    }
    if (!player.medicalAssessments) {
      player.medicalAssessments = { hooper: [], tqr: [], srpe: [], restq36: [] };
    }

    const inst = resp.instrument;
    const list = player.medicalAssessments[inst] || [];
    if (list.some((x) => x.id === resp.id)) return false;

    let entry = null;
    if (inst === 'hooper') {
      entry = {
        id: resp.id,
        date: resp.date,
        time: resp.time,
        sleep: Number(resp.metrics?.sleep ?? 2),
        fatigue: Number(resp.metrics?.fatigue ?? 2),
        stress: Number(resp.metrics?.stress ?? 2),
        doms: Number(resp.metrics?.doms ?? 2),
        total: Number(resp.primaryValue ?? 8),
      };
    } else if (inst === 'tqr') {
      entry = {
        id: resp.id,
        date: resp.date,
        time: resp.time,
        score: Number(resp.primaryValue ?? 15),
      };
    } else if (inst === 'srpe') {
      entry = {
        id: resp.id,
        date: resp.date,
        time: resp.time,
        rpe: Number(resp.metrics?.rpe ?? 5),
        minutes: Number(resp.metrics?.minutes ?? 60),
        ua: Number(resp.primaryValue ?? 300),
      };
    } else if (inst === 'restq36') {
      entry = {
        id: resp.id,
        date: resp.date,
        time: resp.time,
        stressAvg: Number(resp.metrics?.stressAvg ?? 2),
        recoveryAvg: Number(resp.metrics?.recoveryAvg ?? 4),
        balance: Number(resp.primaryValue ?? 2),
        stVals: Array.isArray(resp.stVals) ? resp.stVals : [2, 2, 2, 2, 2, 2],
        rcVals: Array.isArray(resp.rcVals) ? resp.rcVals : [4, 4, 4, 4, 4, 4],
      };
    }

    if (!entry) return false;
    player.medicalAssessments[inst] = [...list.filter((x) => x.date !== entry.date), entry];

    // Also add notification message in DT Inbox if not already added
    const msgId = 'mob_msg_' + resp.id;
    const alreadyMsg = (appState.messages || []).some((m) => String(m.id) === msgId);
    if (!alreadyMsg) {
      appState.messages.unshift({
        id: msgId,
        folder: 'inbox',
        type: 'individual',
        unread: true,
        playerId: player.id,
        sender: `#${player.number} ${player.name} (App Móvil)`,
        recipients: 'Marcos Videla (Kinesiólogo)',
        date: `${resp.date} ${resp.time || ''}`.trim(),
        subject: `Respuesta Test Móvil (${inst.toUpperCase()}): ${resp.summaryText}`,
        thread: [
          {
            author: `#${player.number} ${player.name}`,
            mine: false,
            time: resp.time || resp.date,
            text: `Test enviado desde la App Móvil del Jugador (${resp.date}):\n${resp.summaryText}`,
          },
        ],
      });
    }
    return true;
  }

  // Receive live survey responses from Mobile App / Firestore into the original DT page
  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;

    if (data.type === 'FI_REQUEST_DT_STATE') {
      broadcastFullState();
      return;
    }

    if (data.type === 'FI_MOBILE_MEDICAL_BATCH' && Array.isArray(data.responses)) {
      let changed = false;
      data.responses.forEach((resp) => {
        if (applyMedicalResponseIntoDt(resp)) changed = true;
      });
      if (changed) {
        if (typeof originalSaveState === 'function') originalSaveState();
        refreshActiveDtViews();
        if (data.notifyToast && typeof showToast === 'function') {
          showToast(data.notifyToast);
        }
      }
    }
  });

  // Skip duplicate splash inside the DT iframe if parent already played the Fútbol in launch animation
  if (window.parent && window.parent !== window) {
    if (typeof hideSplash === 'function') {
      hideSplash();
    }
  }

  // Broadcast initial DT state right after boot
  window.setTimeout(broadcastFullState, 150);
})();
