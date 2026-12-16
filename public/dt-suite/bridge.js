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

  function buildWorkspacesIndex() {
    if (typeof workspaceStore === 'undefined' || !workspaceStore || !workspaceStore.workspaces) return [];
    return Object.values(workspaceStore.workspaces).map((ws) => ({
      id: ws.id,
      mode: ws.mode || 'team',
      clubName: ws.clubName || 'Plantel Principal',
      clubCrest: ws.clubCrest || '',
      dtName: ws.dtName || '',
      squadCount: Array.isArray(ws.data?.squad) ? ws.data.squad.length : 0,
    }));
  }

  function broadcastFullState() {
    if (typeof appState === 'undefined' || !appState) return;
    const ws = typeof getActiveWorkspace === 'function' ? getActiveWorkspace() : null;
    const stateClone = JSON.parse(JSON.stringify(appState));
    if (ws) {
      stateClone.clubId = ws.id;
      stateClone.workspaceMode = ws.mode;
      stateClone.clubName = ws.clubName;
      stateClone.clubCrest = ws.clubCrest || '';
    }
    safePostToParent({
      type: 'FI_DT_STATE_SYNC',
      state: stateClone,
      activeWorkspaceId: ws?.id || stateClone.clubId || 'mi-club-fc',
      workspaceMode: ws?.mode || stateClone.workspaceMode || 'team',
      clubName: ws?.clubName || stateClone.clubName || 'Plantel Principal',
      clubCrest: ws?.clubCrest || stateClone.clubCrest || '',
      workspacesIndex: buildWorkspacesIndex(),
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
      if (typeof updateSidebarClubBrandingUi === 'function') updateSidebarClubBrandingUi();
      if (typeof applyWorkspaceModeUi === 'function') applyWorkspaceModeUi();
      const adminHub = document.getElementById('viewAdminHub');
      if (adminHub && adminHub.classList.contains('active-flex') && typeof renderAdminHubView === 'function') {
        renderAdminHubView();
      }
      const areaMed = document.getElementById('viewAreaMedica');
      if (areaMed && areaMed.classList.contains('active-flex') && typeof renderAreaMedicaView === 'function') {
        renderAreaMedicaView();
      }
      const msgs = document.getElementById('viewMensajes');
      if (msgs && msgs.classList.contains('active-flex')) {
        if (typeof updateOpponentBanner === 'function') updateOpponentBanner();
        if (typeof renderMessageList === 'function') renderMessageList();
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
      const partido = document.getElementById('viewPartido');
      if (partido && partido.classList.contains('active-flex') && typeof renderPartidoView === 'function') {
        renderPartidoView();
      }
      const comp = document.getElementById('viewCompeticiones');
      if (comp && comp.classList.contains('active-flex') && typeof renderCompeticionesView === 'function') {
        renderCompeticionesView();
      }
      const cal = document.getElementById('viewCalendario');
      if (cal && cal.classList.contains('active-flex') && typeof renderCalendarioView === 'function') {
        renderCalendarioView();
      }
      const ent = document.getElementById('viewEntrenamiento');
      if (ent && ent.classList.contains('active-flex') && typeof renderEntrenamientoView === 'function') {
        renderEntrenamientoView();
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

    if (data.type === 'FI_SWITCH_WORKSPACE' && data.workspaceId) {
      if (typeof window.fiSwitchWorkspaceExternal === 'function') {
        window.fiSwitchWorkspaceExternal(String(data.workspaceId));
      }
      refreshActiveDtViews();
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
      return;
    }

    function hasDuplicateMessageInDt(candidateId, sender, subject, body) {
      if (!Array.isArray(appState.messages)) return false;
      const cid = String(candidateId || '');
      const tsMatch = cid.match(/^cm_\d+_(\d+)$/);
      const baseSubj = String(subject || '').replace(/^re:\s*/i, '').trim().toLowerCase();
      const sdr = String(sender || '').trim().toLowerCase();
      const txt = String(body || '').trim().toLowerCase();

      return appState.messages.some((m) => {
        const mid = String(m.id || '');
        if (cid && mid === cid) return true;
        if (tsMatch && mid === tsMatch[1]) return true;
        const mTsMatch = mid.match(/^cm_\d+_(\d+)$/);
        if (mTsMatch && cid === mTsMatch[1]) return true;

        const mBaseSubj = String(m.subject || '').replace(/^re:\s*/i, '').trim().toLowerCase();
        if (mBaseSubj !== baseSubj) return false;
        const thread = Array.isArray(m.thread) ? m.thread : [];
        return thread.some(
          (t) =>
            String(t.author || '').trim().toLowerCase() === sdr &&
            String(t.text || '').trim().toLowerCase() === txt
        );
      });
    }

    if (data.type === 'FI_MOBILE_MESSAGE_CREATE' && data.message) {
      if (typeof appState === 'undefined' || !appState) return;
      if (!Array.isArray(appState.messages)) appState.messages = [];
      const incoming = data.message;
      const firstBody = incoming.thread && incoming.thread[0] ? incoming.thread[0].text : '';
      if (!hasDuplicateMessageInDt(incoming.id, incoming.sender, incoming.subject, firstBody)) {
        appState.messages.unshift(incoming);
        if (typeof originalSaveState === 'function') originalSaveState();
        refreshActiveDtViews();
        if (data.notifyToast && typeof showToast === 'function') {
          showToast(data.notifyToast);
        }
      }
      return;
    }

    if (data.type === 'FI_MOBILE_MESSAGE_REPLY' && data.msgId !== undefined && data.reply) {
      if (typeof appState === 'undefined' || !appState || !Array.isArray(appState.messages)) return;
      const target = appState.messages.find((m) => String(m.id) === String(data.msgId));
      if (!target) return;
      if (!Array.isArray(target.thread)) target.thread = [];
      const dup = target.thread.some(
        (t) =>
          t.author === data.reply.author &&
          t.time === data.reply.time &&
          t.text === data.reply.text
      );
      if (!dup) {
        target.folder = 'inbox';
        target.unread = true;
        target.date = data.dateLabel || target.date;
        target.thread.push(data.reply);
        if (typeof originalSaveState === 'function') originalSaveState();
        refreshActiveDtViews();
        if (data.notifyToast && typeof showToast === 'function') {
          showToast(data.notifyToast);
        }
      }
      return;
    }

    if (data.type === 'FI_MOBILE_MESSAGES_BATCH' && Array.isArray(data.messages)) {
      if (typeof appState === 'undefined' || !appState) return;
      if (!Array.isArray(appState.messages)) appState.messages = [];
      let changed = false;
      data.messages.forEach((docMsg) => {
        const cloudId = String(docMsg.id);
        const subjLower = String(docMsg.subject || '').trim().toLowerCase();
        if (
          subjLower.startsWith('test médico') ||
          subjLower.startsWith('respuesta test') ||
          subjLower.startsWith('confirmación test')
        ) {
          return;
        }
        if (hasDuplicateMessageInDt(cloudId, docMsg.sender, docMsg.subject, docMsg.body)) return;
        const isFromPlayer = /\(Jugador\)/i.test(docMsg.sender || '') || /^#\d+/.test(docMsg.sender || '');
        appState.messages.unshift({
          id: cloudId,
          folder: isFromPlayer ? 'inbox' : 'sent',
          type: Number(docMsg.playerId) === 0 ? 'group' : 'individual',
          unread: isFromPlayer,
          playerId: Number(docMsg.playerId) || undefined,
          sender: docMsg.sender,
          recipients: docMsg.recipients,
          date: docMsg.dateLabel || 'Hoy',
          subject: docMsg.subject,
          thread: [
            {
              author: docMsg.sender,
              mine: !isFromPlayer,
              time: docMsg.dateLabel || 'Hoy',
              text: docMsg.body,
            },
          ],
        });
        changed = true;
      });
      if (changed) {
        if (typeof originalSaveState === 'function') originalSaveState();
        refreshActiveDtViews();
      }
      return;
    }

    if (data.type === 'FI_MOBILE_MATCH_SAVE' && data.record) {
      if (typeof appState === 'undefined' || !appState) return;
      if (!Array.isArray(appState.playedMatches)) appState.playedMatches = [];
      const record = data.record;
      if (!appState.playedMatches.some((m) => String(m.id) === String(record.id))) {
        appState.playedMatches.unshift(record);
        (record.playerStats || []).forEach((ps) => {
          const p = (appState.squad || []).find((x) => Number(x.id) === Number(ps.playerId));
          if (!p) return;
          if (!Array.isArray(p.matchLogs)) p.matchLogs = [];
          if (!Array.isArray(p.history)) p.history = [];
          const vs = ps.videoStats || { rec: 0, shotsOn: 0, shotsOff: 0, foulFavor: 0, foulContra: 0, zonesText: '' };
          const posShort = typeof getPosObj === 'function' ? getPosObj(ps.posCode).short : ps.posCode;
          const playerVideoNote = `Videoanálisis: Recup: ${vs.rec} • Tiros Arco: ${vs.shotsOn} • Desviados: ${vs.shotsOff} • Faltas (F/C): ${vs.foulFavor}/${vs.foulContra}${vs.zonesText ? ' • Zonas: ' + vs.zonesText : ''}`;
          p.matchLogs.unshift({
            id: `${record.id}_${p.id}`,
            matchId: record.id,
            date: record.date,
            competition: record.competition,
            opponent: record.rival,
            posCode: ps.posCode,
            minutes: ps.minutes,
            goals: ps.goals,
            assists: ps.assists,
            yellow: ps.yellow,
            red: ps.red,
            coachRating: ps.coachRating,
            analysisType: 'analyzed',
            videoStats: vs,
            notes: playerVideoNote,
          });
          p.history.unshift({
            date: record.date,
            type: 'stat',
            category: `Partido Analizado • ${record.competition}`,
            summary: `vs ${record.rival} (${record.goalsFor}-${record.goalsAgainst}) • ${posShort} — ${ps.minutes}' | G:${ps.goals} A:${ps.assists} | Nota DT: ${Number(ps.coachRating || 7).toFixed(1)}`,
            note: playerVideoNote,
          });
        });
        if (data.scheduledId && Array.isArray(appState.scheduledMatches)) {
          appState.scheduledMatches = appState.scheduledMatches.filter(
            (m) => String(m.id) !== String(data.scheduledId)
          );
        }
        try {
          if (typeof selectedPlayedMatchId !== 'undefined') {
            selectedPlayedMatchId = record.id;
          }
        } catch (e) {
          // ignore
        }
        if (typeof originalSaveState === 'function') originalSaveState();
        if (typeof updateOpponentBanner === 'function') updateOpponentBanner();
        refreshActiveDtViews();
        broadcastFullState();
        if (data.notifyToast && typeof showToast === 'function') {
          showToast(data.notifyToast);
        }
      }
      return;
    }

    if (data.type === 'FI_MOBILE_IND_TRAINING_COMPLETE' && data.sessionId) {
      if (typeof appState === 'undefined' || !appState || !Array.isArray(appState.squad)) return;
      const p = appState.squad.find((x) => Number(x.id) === Number(data.playerId));
      if (!p || !Array.isArray(p.individualTrainings)) return;
      const target = p.individualTrainings.find((s) => String(s.id) === String(data.sessionId));
      if (!target) return;
      target.completed = Boolean(data.completed);
      target.completedAt = target.completed ? String(data.completedAt || '') : '';
      if (typeof originalSaveState === 'function') originalSaveState();
      refreshActiveDtViews();
      broadcastFullState();
      if (data.notifyToast && typeof showToast === 'function') {
        showToast(data.notifyToast);
      }
      return;
    }

    if (data.type === 'FI_MOBILE_GROUP_TRAINING_COMPLETE' && data.sessionId && data.playerId !== undefined) {
      if (typeof appState === 'undefined' || !appState || !Array.isArray(appState.groupTrainings)) return;
      const target = appState.groupTrainings.find((g) => String(g.id) === String(data.sessionId));
      if (!target) return;
      if (!target.completedBy || typeof target.completedBy !== 'object') {
        target.completedBy = {};
      }
      target.completedBy[String(data.playerId)] = String(data.completedAt || '');
      if (typeof originalSaveState === 'function') originalSaveState();
      refreshActiveDtViews();
      broadcastFullState();
      if (data.notifyToast && typeof showToast === 'function') {
        showToast(data.notifyToast);
      }
      return;
    }

    if (data.type === 'FI_MOBILE_KINESIO_COMPLETE' && data.sessionId && data.playerId !== undefined) {
      if (typeof appState === 'undefined' || !appState) return;
      const pidKey = String(data.playerId);
      const completedAt = String(data.completedAt || '');
      let changed = false;
      if (data.scope === 'group') {
        if (Array.isArray(appState.groupRecoverySessions)) {
          const target = appState.groupRecoverySessions.find((k) => String(k.id) === String(data.sessionId));
          if (target) {
            if (!target.completedBy || typeof target.completedBy !== 'object') target.completedBy = {};
            target.completedBy[pidKey] = completedAt;
            changed = true;
          }
        }
        if (Array.isArray(appState.groupTrainings)) {
          const mirrored = appState.groupTrainings.find((g) => String(g.id) === 'gt_' + String(data.sessionId));
          if (mirrored) {
            if (!mirrored.completedBy || typeof mirrored.completedBy !== 'object') mirrored.completedBy = {};
            mirrored.completedBy[pidKey] = completedAt;
            changed = true;
          }
        }
      } else if (Array.isArray(appState.squad)) {
        const p = appState.squad.find((x) => Number(x.id) === Number(data.playerId));
        const target = p && Array.isArray(p.kinesioSessions)
          ? p.kinesioSessions.find((k) => String(k.id) === String(data.sessionId))
          : null;
        if (target) {
          target.completed = true;
          target.completedAt = completedAt;
          changed = true;
        }
      }
      if (changed) {
        if (typeof originalSaveState === 'function') originalSaveState();
        refreshActiveDtViews();
        broadcastFullState();
        if (data.notifyToast && typeof showToast === 'function') {
          showToast(data.notifyToast);
        }
      }
      return;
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
