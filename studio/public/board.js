// Tito AI Studio main board: a Figma-style canvas with updates (agent activity + what's waiting on Jeff), the live workflow,
// the Flow clip inbox, the final-approval queue, the content calendar and sticky notes.
// Uses globals from app.js (state, api, esc, who, toast, openFile, openNewRun, switchTab, copyText, STATUS_LABEL, ago).
(() => {
  const B = {view: {x: 40, y: 70, z: 0.62}, tool: 'move', notes: [], handoffs: [], schedule: [], chat: null, newChat: false,
    month: null, selected: null, ready: false};
  const vp = () => $('#fgViewport');
  const world = () => $('#fgWorld');

  // ---------- frames (world coordinates) ----------
  const FRAMES = [
    // 'Waiting on you · your tasks' frame removed Dec 18 (Jeff): he asks Claude Code for the day's list each morning. tasks.json stays.
    {id: 'insights', name: 'Numbers', x: 0, y: 0, w: 1720, h: 540},
    {id: 'flow', name: 'Workflow · live', x: 0, y: 2110, w: 1720, h: 720},
    // Flow clip inbox + approvals frames removed Dec 15 (Jeff): approvals show under Waiting on you and in Approve & Post.
    {id: 'cal', name: 'Content calendar', x: 0, y: 600, w: 1720, h: 1450},
  ];

  // ---------- workflow nodes (inside the Workflow frame) ----------
  // Business lane (Tito Benta, Ate Kasosyo, Tito Numero) removed from the board Nov 24 (Jeff): they run in the background (automation/tito-background.py); their runs still show under Agent activity.
  const NODES = [
    {id: 'jeff', x: 30, y: 210, emoji: '💡', name: 'Jeff', role: 'Idea / request', color: 'gray'},
    {id: 'tito-main', x: 240, y: 210, emoji: '🎙️', name: 'Tito AI', role: 'Chief of Staff · plans + runs team', color: 'navy', agent: 'tito-main'},
    {id: 'tito-researcher', x: 450, y: 210, emoji: '🔎', name: 'Tita Saliksik', role: 'Research · task summary only', color: 'teal', agent: 'tito-researcher', stage: 'research'},
    {id: 'tito-scriptwriter', x: 660, y: 210, emoji: '✍️', name: 'Kuya Sulat', role: 'Script + captions', color: 'teal', agent: 'tito-scriptwriter', stage: 'script'},
    {id: 'flow', x: 870, y: 50, emoji: '🎥', name: 'Google Flow', role: 'Claude Code drives it · Gemini after', color: 'green'},
    {id: 'screen-rec', x: 450, y: 50, emoji: '📱', name: 'Jeff records', role: 'Real screen recording', color: 'gray'},
    {id: 'voice', x: 660, y: 50, emoji: '🗣️', name: 'AI voice · Finn', role: 'Gemini TTS · Claude Code makes it', color: 'green'},
    {id: 'claude', x: 1080, y: 50, emoji: '🤝', name: 'Claude Code', role: 'Checks frames + finishes', color: 'coral'},
    {id: 'video-producer', x: 1080, y: 210, emoji: '🎬', name: 'Kuya Kamera', role: 'Render + audio level', color: 'teal', agent: 'video-producer', stage: 'video'},
    {id: 'tito-content-creator', x: 870, y: 370, emoji: '🎨', name: 'Ate Disenyo', role: 'carousel.json (fallback)', color: 'teal', agent: 'tito-content-creator', stage: 'create'},
    {id: 'carousel-render', x: 1080, y: 370, emoji: '🖼️', name: 'Slide render', role: 'Branded PNG slides', color: 'teal', agent: 'carousel-render'},
    {id: 'tito-qa', x: 1290, y: 210, emoji: '🧐', name: 'Lola Suri', role: 'QA · verdict', color: 'teal', agent: 'tito-qa', stage: 'qa'},
    {id: 'final', x: 1500, y: 210, emoji: '✅', name: 'Your approval', role: 'Final video + post only', color: 'gold'},
  ];
  const NW = 180, NH = 100;
  const EDGES = [
    ['jeff', 'tito-main'], ['tito-main', 'tito-researcher'], ['tito-researcher', 'tito-scriptwriter'],
    ['tito-scriptwriter', 'flow', 'script + Flow prompts'], ['flow', 'claude', 'moving chibi'], ['tito-scriptwriter', 'voice', 'voice lines'], ['voice', 'claude'], ['screen-rec', 'claude', 'screen demo'], ['claude', 'video-producer'],
    ['tito-scriptwriter', 'tito-content-creator', 'no credits → carousel'], ['tito-content-creator', 'carousel-render'],
    ['video-producer', 'tito-qa'], ['carousel-render', 'tito-qa'], ['tito-qa', 'final'],
  ];

  // ---------- helpers ----------
  const runsOf = (agent) => Object.values(state.runs).filter((r) => r.agent === agent).sort((a, b) => b.updatedAt - a.updatedAt);
  const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const pendingPosts = () => state.posts.filter((p) => !p.state.approved);
  const pendingVideos = () => runsOf('video-producer').filter((r) => r.status === 'review');
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

  // ---------- skeleton ----------
  function build() {
    world().innerHTML = FRAMES.map((f) => `<div class="fg-frame" id="fr-${f.id}" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px">
      <div class="fg-label" data-frame="${f.id}">${esc(f.name)}</div><div class="fg-body" id="fb-${f.id}"></div></div>`).join('') +
      '<div id="fgNotes"></div><div id="fgCursors"></div>';
    $('#fgLayers').innerHTML = '<div class="fg-ph">Layers</div>' + FRAMES.map((f) => `<div class="fg-layer" data-zoom="${f.id}"><span class="fg-hash">#</span>${esc(f.name)}</div>`).join('') +
      '<div class="fg-ph mt">Sticky notes</div><div id="fgNoteLayers"></div>' +
      '<div class="fg-ph mt">Shortcuts</div><div class="fg-keys">Drag or scroll to move<br>⌘ + scroll or pinch to zoom<br>Double-click to add a sticky<br>Press 1 to fit</div>';
    if ($('#fb-updates')) $('#fb-updates').innerHTML = `<div class="ins upd"><div class="ins-col fg-scroll"><div class="fg-ph">⏳ Waiting on you</div><div id="updPending"></div></div>
      <div class="ins-col fg-scroll"><div class="fg-ph">✅ Your tasks</div><div id="updTasks"></div></div></div>`;
    // Workflow frame
    $('#fb-flow').innerHTML = `<svg class="fg-edges" id="fgEdges" width="1720" height="660"></svg>
      <div class="lane-label" style="left:870px;top:18px">VIDEO LANE · Flow first, Gemini after credits</div>
      <div class="lane-label" style="left:870px;top:478px">CAROUSEL FALLBACK · no video credits</div>
      <div id="fgNodes"></div>`;
    $('#fb-insights').innerHTML = '<div class="ins" id="insBody"><div class="hand-empty">Loading results…</div></div>';
    $('#fb-cal').innerHTML = `<div class="cal-head"><button class="fg-btn" id="calPrev">‹</button><h3 id="calTitle"></h3><button class="fg-btn" id="calNext">›</button>
      <button class="fg-btn" id="calToday">Today</button><span class="cal-legend"><i class="st-posted"></i>Posted <i class="st-scheduled"></i>Scheduled <i class="st-ready"></i>Ready <i class="st-draft"></i>Draft <i class="st-planned"></i>Planned</span></div>
      <div class="cal-grid" id="calGrid"></div>`;
    drawEdges();
  }

  // ---------- workflow ----------
  const nodeById = (id) => NODES.find((n) => n.id === id);
  function drawEdges() {
    const svg = $('#fgEdges');
    svg.innerHTML = `<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8C8C8C"/></marker></defs>` +
      EDGES.map(([a, b, label]) => {
        const A = nodeById(a), C = nodeById(b);
        let x1, y1, x2, y2;
        if (A.x === C.x) { x1 = x2 = A.x + NW / 2; y1 = A.y + NH; y2 = C.y; if (C.y < A.y) { y1 = A.y; y2 = C.y + NH; } }
        else { x1 = A.x + NW; y1 = A.y + NH / 2; x2 = C.x; y2 = C.y + NH / 2; }
        const mx = (x1 + x2) / 2;
        const d = A.x === C.x ? `M${x1},${y1} L${x2},${y2}` : `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
        const lx = A.x === C.x ? x1 + 8 : mx, ly = A.x === C.x ? (y1 + y2) / 2 : (y1 + y2) / 2 - 8;
        return `<path d="${d}" class="edge" data-edge="${a}-${b}" marker-end="url(#arr)"/>${label ? `<text x="${lx}" y="${ly}" class="edge-label" text-anchor="${A.x === C.x ? 'start' : 'middle'}">${esc(label)}</text>` : ''}`;
      }).join('');
  }
  function nodeState(n) {
    if (n.id === 'jeff') return {live: false, line: 'Send a message to start'};
    if (n.id === 'jeff-sends') return {live: false, line: 'Drafts from the business lane'};
    const ext = (B.activity || []).find((a) => a.node === n.id);
    if (n.id === 'flow' && !B.handoffs.some((h) => h.state.status === 'new') && ext) return {live: false, line: `Done · ${ext.title}`};
    if (n.id === 'claude' && !B.handoffs.some((h) => h.state.status === 'with-claude') && ext) return {live: false, line: `Done · ${ext.title}`};
    if (n.agent && ext && !runsOf(n.agent).some((r) => r.status === 'running') && ext.at > ((runsOf(n.agent)[0] || {}).updatedAt || 0)) return {live: false, line: `Done · ${ext.title}`};
    if (n.id === 'flow') { const k = B.handoffs.filter((h) => h.state.status === 'new').length; return {live: false, badge: k, line: k ? `${k} new clip${k > 1 ? 's' : ''} to check` : 'Clips land in handoff/flow/'}; }
    if (n.id === 'claude') { const k = B.handoffs.filter((h) => h.state.status === 'with-claude').length; return {live: k > 0, badge: k, line: k ? `${k} being finished` : 'Ready for the next clip'}; }
    if (n.id === 'final') { const k = pendingPosts().length + pendingVideos().length; return {live: false, badge: k, line: k ? `${k} waiting on you` : 'Nothing to approve', warn: k > 0}; }
    const rs = runsOf(n.agent);
    const running = rs.filter((r) => r.status === 'running');
    const last = rs[0];
    return {live: running.length > 0, badge: running.length, line: running.length ? `Working: ${running[0].title}` : last ? `${STATUS_LABEL[last.status] || last.status} · ${last.title}` : 'Idle'};
  }
  function renderNodes() {
    $('#fgNodes').innerHTML = NODES.map((n) => {
      const s = nodeState(n);
      return `<div class="node c-${n.color} ${s.live ? 'live' : ''} ${s.warn ? 'warn' : ''} ${B.selected === 'node:' + n.id ? 'sel' : ''}" data-node="${n.id}" style="left:${n.x}px;top:${n.y}px;width:${NW}px;height:${NH}px">
        <div class="nh"><span>${n.emoji}</span><b>${esc(n.name)}</b>${s.badge ? `<em>${s.badge}</em>` : ''}</div>
        <div class="nr">${esc(n.role)}</div><div class="nl">${esc(s.line)}</div></div>`;
    }).join('');
    // live edges: light the path into a working node
    document.querySelectorAll('#fgEdges .edge').forEach((p) => {
      const to = p.dataset.edge.split('-').slice(-1)[0];
      p.classList.toggle('on', !!(nodeById(to) && nodeState(nodeById(to)).live));
    });
    renderCursors();
  }
  // Figma-style multiplayer cursors for agents that are working right now.
  function renderCursors() {
    const fl = FRAMES.find((f) => f.id === 'flow');
    const COLORS = ['#0D99FF', '#F24E1E', '#14AE5C', '#9747FF', '#FFA629'];
    const live = NODES.filter((n) => n.agent && nodeState(n).live);
    $('#fgCursors').innerHTML = live.map((n, i) => {
      const r = runsOf(n.agent).find((x) => x.status === 'running');
      const c = COLORS[i % COLORS.length];
      return `<div class="fg-cursor" style="left:${fl.x + n.x + NW - 30}px;top:${fl.y + 44 + n.y + NH - 20}px;--c:${c};animation-delay:${i * 0.7}s">
        <svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1 L1 16 L5 12 L8 19 L11 18 L8 11 L14 11 Z" fill="${c}" stroke="#fff" stroke-width="1.5"/></svg>
        <span>${esc(persona(n.agent).display || n.name)}${r ? ' · ' + esc(r.title.slice(0, 28)) : ''}</span></div>`;
    }).join('');
  }

  // ---------- handoff ----------
  async function loadHandoffs() { B.handoffs = await api('/api/handoffs'); renderHandoffs(); renderNodes(); renderUpdates(); }
  function renderHandoffs() {
    if (!$('#handList')) return;
    const LBL = {new: 'New clip', 'with-claude': 'With Claude', done: 'Done'};
    $('#handList').innerHTML = B.handoffs.map((h) => {
      const st = h.state.status || 'new';
      const thumb = !h.media ? '<div class="thumb doc">📝</div>' : /\.(mp4|mov)$/i.test(h.media)
        ? `<video class="thumb" src="${fileUrl(h.media)}#t=1" preload="metadata" muted></video>` : `<img class="thumb" src="${fileUrl(h.media)}">`;
      return `<div class="hand ${st}">${thumb}<div class="hb"><b>${esc(h.id)}</b><span class="pill st-${st}">${LBL[st]}</span>
        <p>${esc((h.noteText || 'No note.').replace(/^#.*\n/, '').slice(0, 160))}</p>
        <div class="row">${h.media ? `<button class="fg-btn" data-open-file="${esc(h.media)}">Preview</button>` : ''}
        ${st === 'new' ? `<button class="fg-btn primary" data-hand="${esc(h.id)}">Hand to Claude</button>` : ''}
        ${st === 'with-claude' ? `<button class="fg-btn" data-chat-id="${h.state.chatId}">Open conversation</button><button class="fg-btn" data-hand-done="${esc(h.id)}">Mark done</button>` : ''}
        ${st === 'done' ? `<button class="fg-btn" data-hand-reopen="${esc(h.id)}">Reopen</button>` : ''}</div></div></div>`;
    }).join('') || `<div class="hand-empty"><b>No new clips.</b> Claude Code makes clips in Google Flow (Gemini after credits run out) and saves each with a same-name <code>.md</code> note in <code>handoff/flow/</code>. It shows up here, and <b>Hand to Claude</b> sends it to your chief of staff to check the chibi frames, then finish it.</div>`;
  }

  // ---------- updates: what's waiting on Jeff + recent agent activity ----------
  function renderUpdates() {
    if (!$('#updPending')) return;
    const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
    const soon = new Date(Date.now() + (8 + 7 * 24) * 3600e3).toISOString().slice(0, 16);
    const item = (icon, text, sub, attrs) => `<div class="upd-item" ${attrs}><span>${icon}</span><div><b>${esc(text)}</b><em>${esc(sub)}</em></div></div>`;
    const pending = [
      ...pendingVideos().map((r) => item('🎬', `Approve video: ${r.title}`, `${who(r.agent)} · ${ago(r.updatedAt)}`, `data-goto-post=""`)),
      ...pendingPosts().map((p) => item('📝', `Approve post: ${p.title}`, p.slot ? `Post on ${fmtPHT(p.slot)} PHT` : (p.series || ''), `data-goto-post="${esc(p.id)}"`)),
      ...B.handoffs.filter((h) => (h.state.status || 'new') === 'new').map((h) => item('🎥', `New Flow clip: ${h.id}`, 'Claude Code checks it', 'data-zoom="flow"')),
      ...(B.schedule || []).filter((p) => p.status === 'planned' && p.date >= today && p.date <= soon.slice(0, 10) && !/^TBD/.test(p.title))
        .map((p) => item('🛠️', `Not made yet: ${p.title}`, `Posts ${p.date.slice(5)} · ask Claude Code to make it`, 'data-zoom="cal"')),
      // "Post it yourself" items removed Dec 15 (Jeff): the calendar shows what's scheduled and posted.
      ...Object.values(state.runs).filter((r) => r.status === 'failed' && Date.now() - r.updatedAt < 2 * 86400e3)
        .map((r) => item('❗', `Failed: ${r.title}`, `${who(r.agent)} · ${ago(r.updatedAt)} · retry or ask Tito AI`, `data-goto="${r.id}"`)),
    ];
    $('#updPending').innerHTML = pending.join('') || '<div class="hand-empty">Nothing waiting on you. 🎉</div>';
    renderTasks();
  }

  // Jeff's task list (studio/data/tasks.json): tick to mark done; done items stay 2 days, then hide.
  async function loadTasks() { B.tasks = await api('/api/tasks'); renderTasks(); }
  function fmtDue(d) { return new Date(d.length > 10 ? d + ':00+08:00' : d + 'T12:00:00+08:00').toLocaleString('en-US', {timeZone: 'Asia/Manila', weekday: 'short', month: 'short', day: 'numeric', ...(d.length > 10 ? {hour: 'numeric', minute: '2-digit'} : {})}); }
  function renderTasks() {
    if (!$('#updTasks')) return;
    const list = (B.tasks || []).filter((t) => !t.done || Date.now() - (t.doneAt || 0) < 2 * 864e5)
      .sort((a, b) => (!!a.done - !!b.done) || String(a.due || '9').localeCompare(String(b.due || '9')));
    $('#updTasks').innerHTML = list.map((t) => `<label class="task ${t.done ? 'done' : ''}"><input type="checkbox" data-task="${esc(t.id)}" ${t.done ? 'checked' : ''}>
      <div><b>${esc(t.title)}</b>${t.due || t.note ? `<em>${t.due ? esc(fmtDue(t.due)) : ''}${t.due && t.note ? ' · ' : ''}${esc(t.note || '')}</em>` : ''}</div></label>`).join('')
      || '<div class="hand-empty">No tasks. 🎉</div>';
  }
  document.addEventListener('change', async (e) => {
    const c = e.target.closest('[data-task]'); if (!c) return;
    try { await api(`/api/tasks/${c.dataset.task}/${c.checked ? 'done' : 'reopen'}`, {}); loadTasks(); } catch (err) { toast(err.message); c.checked = !c.checked; }
  });

  // ---------- approvals (final only) ----------
  const link = (f) => `${location.origin}${fileUrl(f)}`;
  const linkBox = (f) => `<a class="thumb vid" href="${esc(link(f))}" target="_blank" rel="noopener" title="Open video">🔗</a>`;
  const linkRow = (f) => `<p class="appr-link"><a href="${esc(link(f))}" target="_blank" rel="noopener">${esc(f.split('/').pop())}</a></p>`;
  function renderApprovals() {
    if (!$('#apprList')) return;
    const posts = pendingPosts(), vids = pendingVideos();
    $('#apprList').innerHTML = [
      ...vids.map((r) => `<div class="appr">${r.files[0] ? linkBox(r.files[0]) : '<div class="thumb vid">🎬</div>'}<div class="hb"><b>${esc(r.title)}</b><span class="pill st-draft">Final video</span>
        ${r.files[0] ? linkRow(r.files[0]) : ''}<div class="row">${r.files[0] ? `<button class="fg-btn" data-copy-link="${esc(link(r.files[0]))}">Copy link</button>` : ''}
        <button class="fg-btn primary" data-approve-run="${r.id}">Approve video</button></div></div></div>`),
      ...posts.map((p) => `<div class="appr">${p.type === 'video' ? linkBox(p.media[0] || '') : `<img class="thumb" src="${fileUrl(p.media[0] || '')}">`}
        <div class="hb"><b>${esc(p.title)}</b><span class="pill st-draft">${esc(p.type)} · ${esc(p.series || '')}</span>
        ${p.type === 'video' && p.media[0] ? linkRow(p.media[0]) : ''}
        <div class="row">${p.type === 'video' && p.media[0] ? `<button class="fg-btn" data-copy-link="${esc(link(p.media[0]))}">Copy link</button>` : ''}<button class="fg-btn primary" data-goto-post="${esc(p.id)}">Review captions &amp; approve</button></div></div></div>`),
    ].join('') || '<div class="hand-empty">Nothing waiting. Research, scripts and other steps flow on their own; only final videos and posts land here.</div>';
  }

  // ---------- results (Tito Numero) ----------
  // ---------- business launch (content/business/sales/launch-status.json) ----------
  async function loadInsights() { try { B.insights = await api('/api/insights'); renderInsights(); } catch {} }
  function renderInsights() {
    const I = B.insights, el = $('#insBody');
    if (!el || !I) return;
    if (!I.metrics) { el.innerHTML = '<div class="hand-empty">No numbers yet. Ask Claude Code for a stats pull.</div>'; return; }
    const m = I.metrics, has = (v) => v !== undefined && v !== null && v !== '';
    const n = (v) => (!has(v) ? '–' : typeof v === 'number' ? v.toLocaleString() : esc(v));
    const age = Math.floor((Date.now() - new Date(I.date + 'T12:00:00+08:00')) / 864e5);
    const tt = m.tiktok_account_28d || m.tiktok_account_7d || {}, ttLabel = m.tiktok_account_28d ? 'last 28 days' : 'last 7 days', fb = m.meta_facebook_28d || {}, ig = m.meta_instagram_28d || {};
    const tile = (label, v, d, w) => has(v) ? `<div class="kpi"><span>${label}</span><b>${n(v)}</b>${d ? `<em class="${/^(-|lost)/.test(String(d)) ? 'down' : 'up'}">${esc(d)}</em>` : ''}${w ? `<small class="kpi-when">${esc(w)}</small>` : ''}</div>` : '';
    const nf = m.new_followers || {};
    const md = (d) => d ? new Date(d + 'T12:00:00').toLocaleString('en', {month: 'short', day: 'numeric'}) : '';
    const win = (w) => String(w || '').replace(/, \d{4}/g, '').replace(/\s*-\s*/, '–');
    const key = (t) => String(t || '').replace(/\s*\([^)]*\)\s*$/, '').trim().toLowerCase();
    const metaBy = {};
    (m.meta_posts_ig_fb_crossposted || []).forEach((p) => {
      const k = key(p.post), a = metaBy[k] || (metaBy[k] = {views: 0, comments: 0, fb: null, ig: null, play: []});
      a.views += Number(p.views) || 0; a.comments += Number(p.comments) || 0; a.saves = (a.saves || 0) + (Number(p.saves) || 0);
      if (p.platform === 'facebook' || p.platform === 'crossposted') a.fb = (a.fb || 0) + (Number(p.views) || 0);
      if (p.platform === 'instagram') a.ig = (a.ig || 0) + (Number(p.views) || 0);
      if (has(p.avg_play_s)) a.play.push(p.avg_play_s);
    });
    const posts = (m.tiktok_posts || []).filter((p) => !p.pinned).slice(0, 10);
    const f = m.followers, ch = (x) => x && has(x.change) ? (x.change > 0 ? '+' : '') + x.change + ' since ' + esc((f.baseline_date || '').slice(5)) : '';
    const biz = m.business || {}, ins = m.insights || {};
    const list = (title, cls, arr) => arr && arr.length ? `<div class="ins-block ${cls}"><span>${title}</span><ul>${arr.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : '';
    el.innerHTML = `
      <div class="fg-scroll ins-col ins-kpis">
        <div class="ins-meta">As of ${esc(I.date)}${age > 7 ? ` · <span class="stale">${age} days old</span>` : ''}</div>
        <h4>TikTok <small>${ttLabel}</small></h4>
        <div class="kpi-row">${tile('Views', tt.video_views_display || tt.video_views, tt.video_views_change)}${tile('Likes', tt.likes, tt.likes_change)}${tile('Profile views', tt.profile_views, tt.profile_views_change)}${nf.tiktok ? tile('New followers', nf.tiktok.net > 0 ? '+' + nf.tiktok.net : String(nf.tiktok.net).replace('-', '−'), '', nf.window) : tile('New followers', has(tt.net_followers) ? String(tt.net_followers).replace('-', '−') : undefined, '', win(tt.window))}${tile('Total followers', f && f.tiktok ? f.tiktok.total : m.tiktok_followers)}</div>
        <h4>Instagram <small>last 28 days</small></h4>
        <div class="kpi-row">${tile('Views', ig.views, ig.views_change)}${tile('Reach', ig.reach, ig.reach_change)}${tile('Interactions', ig.interactions, ig.interactions_change)}${tile('New followers', has(ig.new_followers) ? ig.new_followers : (f && f.instagram ? f.instagram.change : undefined), has(ig.new_followers) ? '' : '', nf.instagram ? nf.instagram.window : (f ? md(f.baseline_date) + '–' + md(f.as_of || I.date) : ''))}${tile('Total followers', f && f.instagram ? f.instagram.total : undefined)}</div>
        <h4>Facebook <small>last 28 days</small></h4>
        <div class="kpi-row">${tile('Views', fb.views, fb.views_change)}${tile('Viewers', fb.viewers, fb.viewers_change)}${tile('Interactions', fb.interactions, fb.interactions_change)}${nf.facebook ? tile('New followers', nf.facebook.follows, nf.facebook.change, nf.window) : tile('New followers', fb.follows, fb.follows_change, win(fb.window))}${tile('Total followers', f && f.facebook ? f.facebook.total : undefined)}</div>
        <div class="ins-note">Green/red % = change vs the previous period of the same length (TikTok, IG, FB: the 28 days before). Small numbers swing big: 1 → 5 follows = +400%. IG new followers start Nov 18: Meta hides IG follows under 100 followers and we have no Nov 1 count.</div>
        <div class="ins-biz">${f && f.all ? `All followers <b>${n(f.all.total)}</b> (${ch(f.all)}) · ` : ''}Leads <b>${n(biz.leads)}</b> · Waitlist <b>${n(biz.waitlist)}</b> · Seats sold <b>${n(biz.class_seats_sold)}</b></div>
        ${m.website ? `<h4>Website <small>Google Search · ${esc(m.website.window || '')}</small></h4><div class="kpi-row">${tile('Clicks', m.website.clicks)}${tile('Impressions', m.website.impressions)}${tile('CTR', m.website.ctr)}</div><div class="ins-note">${esc(m.website.indexing || '')}${m.website.console ? ` · <a href="${esc(m.website.console)}" target="_blank" rel="noopener">Search Console</a>` : ''}</div>` : ''}
      </div>
      <div class="fg-scroll ins-col ins-posts">
        <h4>Per post <small>newest first</small></h4>
        <table><thead><tr><th>Post</th><th>TikTok views</th><th>FB views</th><th>IG views</th><th>Saves</th><th>Avg watch</th></tr></thead>
        <tbody>${posts.map((p) => { const mp = metaBy[key(p.post)] || {}; const play = (mp.play || []).length ? Math.round(mp.play.reduce((a, b) => a + b, 0) / mp.play.length) + ' s' : (p.avg_watch ? Math.round(parseFloat(p.avg_watch)) + ' s' : '–'); return `<tr><td>${esc(p.post)}<small>${esc((p.date || '').slice(5, 10))}${p.note ? ' · ' + esc(p.note) : ''}</small></td><td>${n(p.views)}</td><td>${n(mp.fb)}</td><td>${n(mp.ig)}</td><td>${has(p.saves) || has(mp.saves) ? n((Number(p.saves) || 0) + (mp.saves || 0)) : '–'}</td><td>${play}</td></tr>`; }).join('')}</tbody></table>
      </div>
      <div class="fg-scroll ins-col ins-read">
        <h4>Insights</h4>
        ${ins.headline ? `<p class="ins-head">${esc(ins.headline)}</p>` : '<div class="hand-empty">No insights written for this pull yet.</div>'}
        ${list('Working', 'good', ins.working)}${list('Problems', 'bad', ins.problems)}${list('Do next', 'next', ins.next)}
      </div>`;
  }

  // ---------- calendar ----------
  const PLAT = [['tiktok', 'TT', 'TikTok'], ['instagram', 'IG', 'Instagram'], ['facebook', 'FB', 'Facebook']];
  function calLinks(p) {
    const ps = p.posted || {};
    const items = PLAT.filter(([k]) => ps[k]).map(([k, s, n]) => ps[k].link
      ? `<a class="cal-lk" href="${esc(ps[k].link)}" target="_blank" rel="noopener" title="Open on ${n}">${s}</a>`
      : `<span class="cal-lk off" title="Posted on ${n} (no link saved)">${s}</span>`);
    return items.length ? `<span class="cal-lks">${items.join('')}</span>` : '';
  }
  function postedBlock(p) {
    const ps = p.posted || {};
    const rows = PLAT.filter(([k]) => ps[k]).map(([k, , n]) => {
      const at = ps[k].at ? new Date(ps[k].at).toLocaleString('en', {month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'}) : '';
      return `<li><b>${n}</b> ${at ? '· ' + esc(at) : ''} ${ps[k].link ? `· <a href="${esc(ps[k].link)}" target="_blank" rel="noopener">Open post</a>` : '· <span class="fg-muted">no link saved</span>'}</li>`;
    });
    return rows.length ? `<div class="fg-ph mt">Posted</div><ul class="ins-ol">${rows.join('')}</ul>` : '';
  }
  async function loadSchedule() { B.schedule = await api('/api/schedule'); renderCal(); renderUpdates(); }
  function renderCal() {
    const now = new Date();
    if (!B.month) B.month = {y: now.getFullYear(), m: now.getMonth()};
    const {y, m} = B.month;
    $('#calTitle').textContent = new Date(y, m, 1).toLocaleString('en', {month: 'long', year: 'numeric'});
    const first = new Date(y, m, 1), start = new Date(y, m, 1 - first.getDay());
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const today = iso(now);
    let html = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const k = iso(d);
      const items = B.schedule.filter((p) => p.date === k);
      html += `<div class="cal-day ${d.getMonth() !== m ? 'out' : ''} ${k === today ? 'today' : ''}"><span class="dn">${d.getDate()}</span>
        ${items.map((p) => `<div class="cal-post st-${esc(p.status || 'planned')} ${B.selected === 'post:' + p.week + p.day ? 'sel' : ''}" data-cal-post="${esc(p.week + '|' + p.day + '|' + p.date)}" title="${esc(p.title)}">
          ${p.thumb ? `<img class="cal-th" src="${fileUrl(p.thumb)}" loading="lazy" alt="">` : ''}${p.options ? `<span class="cal-tt"><b>${esc(p.week)} ${esc(p.day)}</b> ${esc((p.tag || '').split(' · ')[0])} · pick one</span><ol class="cal-opts">${p.options.map((o) => `<li class="${o.startsWith('★') ? 'rec' : ''}">${esc(o)}</li>`).join('')}</ol>` : `<span class="cal-tt"><b>${esc(p.week)} ${esc(p.day)}</b> ${esc(p.title)}</span>`}${calLinks(p)}</div>`).join('')}</div>`;
    }
    $('#calGrid').innerHTML = html;
    fitCal();
    $('#calGrid').querySelectorAll('img').forEach((im) => im.complete || im.addEventListener('load', fitCal, {once: true}));
  }

  // Grow the calendar frame to fit its month (thumbnails can make rows tall) and push the frames below it down.
  function fitCal() {
    const cal = FRAMES.find((f) => f.id === 'cal'), fr = document.getElementById('fr-cal'), fb = $('#fb-cal');
    if (!fr || !fb) return;
    const head = fb.querySelector('.cal-head'), grid = $('#calGrid');
    const h = Math.max(cal.h, (head ? head.offsetHeight : 0) + (grid ? grid.offsetHeight : 0) + 12), extra = h - cal.h;
    fr.style.height = h + 'px';
    FRAMES.filter((f) => f.y > cal.y).forEach((f) => { const el = document.getElementById('fr-' + f.id); if (el) el.style.top = (f.y + extra) + 'px'; });
  }

  // ---------- inspector ----------
  function inspect(kind, id) {
    B.selected = kind && `${kind}:${id}`;
    const el = $('#fgInspector');
    let html = '';
    if (kind === 'node') {
      const n = nodeById(id), s = nodeState(n);
      html = `<div class="fg-ph">${n.emoji} ${esc(n.name)}</div><p class="fg-muted">${esc(n.role)}</p><p>${esc(s.line)}</p>`;
      if (n.agent && n.agent !== 'tito-main') {
        const rs = runsOf(n.agent).slice(0, 6);
        html += `<div class="fg-ph mt">Recent runs</div>` + (rs.map((r) => `<div class="ins-run ${r.status}" data-goto="${r.id}"><b>${esc(r.title)}</b><span>${STATUS_LABEL[r.status] || r.status} · ${ago(r.updatedAt)}</span></div>`).join('') || '<p class="fg-muted">No runs yet.</p>');
        if (n.stage) html += `<button class="fg-btn primary mt" data-new-run="${n.stage}">+ New run</button>`;
      }
      if (id === 'tito-main') html += '<button class="fg-btn primary mt" data-goto-main>Open Tito AI chat</button>';
      if (id === 'flow') html += `<div class="fg-ph mt">How Claude Code makes clips</div><ol class="ins-ol"><li>Kuya Sulat writes <code>drafts/flow-prompts.md</code> (one 8s shot per prompt).</li><li>In Claude Code, ask: <i>Make the Flow clips for &lt;slot&gt;</i>. It drives Google Flow in your Tito AI Chrome profile (Veo 3.1 Lite, 9:16, x1, silent ON, approved chibi as Ingredient), then Gemini only after Flow credits run out.</li><li>Each clip lands in <code>handoff/flow/</code> with a same-name <code>.md</code> note. Drifted clips are rejected and regenerated.</li></ol><button class="fg-btn mt" data-copy-flow>Copy Flow prompt</button>`;
      if (id === 'voice') html += '<p class="fg-muted">Claude Code makes the voiceover in Google AI Studio (free Gemini TTS, voice Finn, warm Filipino tito Taglish), checks every word, levels it to -14 LUFS and times the captions. Captions say "AI voice ang gamit dito." Your own recording replaces it whenever you send one.</p>';
      if (id === 'screen-rec') html += '<p class="fg-muted">You record the real AI run (phone or Snagit) and send the file. Claude Code shows the whole window, uncropped, between moving chibi clips. Say "libre" only if it was a free account.</p>';
      if (id === 'claude') html += '<p class="fg-muted">Claude Code owns the finish: checks the chibi frames, places the file, writes captions, renders and sends it to Lola Suri.</p>';
      if (id === 'final') html += '<p class="fg-muted">You approve only finished videos and posts. Everything before that flows on automatically.</p>';
      if (id === 'tito-researcher') html += '<p class="fg-muted">Returns a short task summary, not a long report. No approval needed.</p>';
    } else if (kind === 'post') {
      const [wk, day, date] = id.split('|');
      const p = B.schedule.find((x) => x.week === wk && x.day === day && x.date === date);
      if (p) html = `<div class="fg-ph">${esc(p.week)} ${esc(p.day)} · ${esc(p.date)}</div><h4 class="ins-title">${esc(p.title)}</h4>
        ${p.thumb ? `<img class="ins-th" src="${fileUrl(p.thumb)}" alt="">` : ''}<span class="pill st-${esc(p.status)}">${esc(p.status)}</span><p class="fg-muted">${esc(p.tag || '')}</p><p class="ins-note">${esc(p.note || '')}</p>
        ${p.url ? `<a class="fg-btn" href="${/^https?:/.test(p.url) ? esc(p.url) : PAGES + esc(p.url)}" target="_blank">Open link</a>` : ''}
        ${postedBlock(p)}
        <button class="fg-btn primary mt" data-ask-cos="${esc(`Let's work on ${p.week} ${p.day} (${p.date}): "${p.title}". What's the status and what's next?`)}">Ask Tito AI</button>`;
    } else if (kind === 'note') {
      html = '<div class="fg-ph">Sticky note</div><div class="note-colors">' + ['yellow', 'pink', 'green', 'blue', 'purple'].map((c) => `<button class="sw n-${c}" data-note-color="${c}"></button>`).join('') +
        `</div><button class="fg-btn mt" data-note-del="${id}">Delete note</button>`;
    }
    el.innerHTML = html || `<div class="fg-ph">Main board</div><p class="fg-muted">Click a workflow step, a calendar post or a sticky note to see details here.</p>
      <div class="fg-ph mt">Shortcuts</div><ul class="ins-ol"><li>Scroll or drag the background to move</li><li>⌘/Ctrl + scroll or pinch to zoom</li><li>Double-click the background to add a sticky</li><li>V move · H hand · S sticky · 1 fit</li></ul>`;
    document.body.classList.toggle('fg-has-sel', !!kind);
    renderNodes(); renderCal(); renderNotes();
  }

  // ---------- sticky notes ----------
  let noteTimer = null;
  function saveNotes() { clearTimeout(noteTimer); noteTimer = setTimeout(() => api('/api/board', {notes: B.notes}).catch((e) => toast(e.message)), 500); }
  function renderNotes() {
    const editing = document.activeElement && document.activeElement.closest('.sticky');
    if (editing) return;
    $('#fgNotes').innerHTML = B.notes.map((n) => `<div class="sticky n-${esc(n.color)} ${B.selected === 'note:' + n.id ? 'sel' : ''}" data-note="${n.id}" style="left:${n.x}px;top:${n.y}px">
      <div class="sticky-grip" data-note-grip="${n.id}"></div><div class="sticky-text" contenteditable="true" data-note-text="${n.id}">${esc(n.text)}</div></div>`).join('');
    $('#fgNoteLayers').innerHTML = B.notes.map((n) => `<div class="fg-layer" data-note-go="${n.id}"><span class="fg-hash">▢</span>${esc((n.text || 'Empty note').slice(0, 26))}</div>`).join('') || '<p class="fg-muted small">Double-click the canvas.</p>';
  }
  function addNote(x, y) {
    const n = {id: Math.random().toString(36).slice(2, 9), x: Math.round(x - 100), y: Math.round(y - 20), text: '', color: 'yellow'};
    B.notes.push(n); renderNotes(); saveNotes();
    setTimeout(() => { const t = document.querySelector(`[data-note-text="${n.id}"]`); if (t) t.focus(); }, 30);
    setTool('move');
  }

  // ---------- pan / zoom ----------
  function apply() {
    world().style.transform = `translate(${B.view.x}px, ${B.view.y}px) scale(${B.view.z})`;
    vp().style.backgroundSize = `${20 * B.view.z}px ${20 * B.view.z}px`;
    vp().style.backgroundPosition = `${B.view.x}px ${B.view.y}px`;
    $('#fgZoom').textContent = `${Math.round(B.view.z * 100)}%`;
    store('fg-view4', B.view);
  }
  function zoomAt(z, cx, cy) {
    z = Math.min(3, Math.max(0.15, z));
    const wx = (cx - B.view.x) / B.view.z, wy = (cy - B.view.y) / B.view.z;
    B.view = {x: cx - wx * z, y: cy - wy * z, z};
    apply();
  }
  function fit(ids) {
    const fs = FRAMES.filter((f) => !ids || ids.includes(f.id));
    const x0 = Math.min(...fs.map((f) => f.x)), y0 = Math.min(...fs.map((f) => f.y)) - 30;
    const x1 = Math.max(...fs.map((f) => f.x + f.w)), y1 = Math.max(...fs.map((f) => f.y + f.h));
    const r = vp().getBoundingClientRect(), pad = 40;
    const z = Math.min(2, Math.min((r.width - pad * 2) / (x1 - x0), (r.height - pad * 2) / (y1 - y0)));
    B.view = {z, x: (r.width - (x1 - x0) * z) / 2 - x0 * z, y: (r.height - (y1 - y0) * z) / 2 - y0 * z};
    world().classList.add('anim'); apply(); setTimeout(() => world().classList.remove('anim'), 400);
  }
  const toWorld = (cx, cy) => { const r = vp().getBoundingClientRect(); return {x: (cx - r.left - B.view.x) / B.view.z, y: (cy - r.top - B.view.y) / B.view.z}; };
  function setTool(t) { B.tool = t; document.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('on', b.dataset.tool === t)); vp().dataset.mode = t; }

  function canScroll(el, dx, dy) {
    for (let n = el; n && n !== vp(); n = n.parentElement) {
      if (n.classList && n.classList.contains('fg-scroll')) {
        if (dy && n.scrollHeight > n.clientHeight && !((dy < 0 && n.scrollTop <= 0) || (dy > 0 && n.scrollTop + n.clientHeight >= n.scrollHeight - 1))) return true;
        if (dx && n.scrollWidth > n.clientWidth) return true;
      }
    }
    return false;
  }
  function wire() {
    const v = vp();
    v.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.metaKey) { e.preventDefault(); const r = v.getBoundingClientRect(); zoomAt(B.view.z * Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top); return; }
      if (canScroll(e.target, e.deltaX, e.deltaY)) return;
      e.preventDefault(); B.view.x -= e.deltaX; B.view.y -= e.deltaY; apply();
    }, {passive: false});

    const ptrs = new Map();
    let pan = null, pinch = null, drag = null, space = false;
    const isBg = (t) => t === v || t === world() || t.id === 'fgNotes' || t.classList.contains('fg-label') || t.classList.contains('fg-body') || !!t.closest('svg.fg-edges') || t.classList.contains('lane-label');
    // Anything that isn't a control, text field or scroll list can be dragged to pan (needed on phones).
    const canPan = (t) => !t.closest('button,input,textarea,select,a,video,[contenteditable="true"],.hand,.appr,.upd .ins-col');
    let swallowClick = false;
    v.addEventListener('click', (e) => { if (swallowClick) { e.stopPropagation(); e.preventDefault(); swallowClick = false; } }, true);
    v.addEventListener('pointerdown', (e) => {
      ptrs.set(e.pointerId, {x: e.clientX, y: e.clientY});
      const grip = e.target.closest('[data-note-grip]');
      if (grip && ptrs.size === 1) {
        const n = B.notes.find((x) => x.id === grip.dataset.noteGrip);
        drag = {n, sx: e.clientX, sy: e.clientY, ox: n.x, oy: n.y}; v.setPointerCapture(e.pointerId); inspect('note', n.id); return;
      }
      if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        pinch = {d: Math.hypot(a.x - b.x, a.y - b.y), z: B.view.z}; pan = null; return;
      }
      if (B.tool === 'sticky' && isBg(e.target)) { const w = toWorld(e.clientX, e.clientY); addNote(w.x, w.y); return; }
      if (B.tool === 'hand' || space || e.button === 1 || canPan(e.target)) {
        pan = {sx: e.clientX, sy: e.clientY, ox: B.view.x, oy: B.view.y, moved: false, id: e.pointerId, bg: isBg(e.target)};
        e.preventDefault();                                     // no text selection while dragging the canvas
      }
    });
    v.addEventListener('pointermove', (e) => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (drag) { drag.n.x = Math.round(drag.ox + (e.clientX - drag.sx) / B.view.z); drag.n.y = Math.round(drag.oy + (e.clientY - drag.sy) / B.view.z); const el = document.querySelector(`[data-note="${drag.n.id}"]`); if (el) { el.style.left = drag.n.x + 'px'; el.style.top = drag.n.y + 'px'; } return; }
      if (pinch && ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        const r = v.getBoundingClientRect();
        zoomAt(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); return;
      }
      if (pan) {
        if (!pan.moved && Math.abs(e.clientX - pan.sx) + Math.abs(e.clientY - pan.sy) > 4) { pan.moved = true; v.setPointerCapture(pan.id); v.classList.add('grabbing'); }
        if (pan.moved) { B.view.x = pan.ox + e.clientX - pan.sx; B.view.y = pan.oy + e.clientY - pan.sy; apply(); }
      }
    });
    const end = (e) => {
      ptrs.delete(e.pointerId);
      if (drag) { saveNotes(); drag = null; }
      if (pan && pan.moved) swallowClick = true;
      else if (pan && pan.bg && B.selected) inspect(null);
      if (ptrs.size < 2) pinch = null;
      if (!ptrs.size) { pan = null; v.classList.remove('grabbing'); }
    };
    v.addEventListener('pointerup', end); v.addEventListener('pointercancel', end);
    v.addEventListener('dblclick', (e) => { if (isBg(e.target)) { const w = toWorld(e.clientX, e.clientY); addNote(w.x, w.y); } });

    document.addEventListener('keydown', (e) => {
      if (!$('#canvas').classList.contains('active') || e.target.closest('input,textarea,[contenteditable="true"],select')) return;
      if (e.code === 'Space') { space = true; v.dataset.mode = 'hand'; e.preventDefault(); }
      if (e.key === 'v' || e.key === 'V') setTool('move');
      if (e.key === 'h' || e.key === 'H') setTool('hand');
      if (e.key === 's' || e.key === 'S') setTool('sticky');
      if (e.key === '1' && !e.shiftKey) fit();
      if ((e.key === '=' || e.key === '+')) zoomAt(B.view.z * 1.2, v.clientWidth / 2, v.clientHeight / 2);
      if (e.key === '-') zoomAt(B.view.z / 1.2, v.clientWidth / 2, v.clientHeight / 2);
      if ((e.key === 'Backspace' || e.key === 'Delete') && B.selected && B.selected.startsWith('note:')) { delNote(B.selected.slice(5)); }
      if (e.key === 'Escape') inspect(null);
    });
    document.addEventListener('keyup', (e) => { if (e.code === 'Space') { space = false; v.dataset.mode = B.tool; } });

    // clicks inside the board
    $('#canvas').addEventListener('click', async (e) => {
      const t = e.target, g = (s) => t.closest(s);
      let el;
      if ((el = g('[data-tool]'))) return setTool(el.dataset.tool);
      if (g('#fgFit')) return fit();
      if (g('#fgZoomIn')) return zoomAt(B.view.z * 1.25, v.clientWidth / 2, v.clientHeight / 2);
      if (g('#fgZoomOut')) return zoomAt(B.view.z / 1.25, v.clientWidth / 2, v.clientHeight / 2);
      if (g('#fgInsClose')) return inspect(null);
      if ((el = g('[data-zoom]'))) { fit([el.dataset.zoom]); if (window.innerWidth <= 760) inspect(null); return; }
      if ((el = g('[data-node]'))) return inspect('node', el.dataset.node);
      if ((el = g('[data-cal-post]'))) return inspect('post', el.dataset.calPost);
      if ((el = g('[data-note]')) && !g('[data-note-grip]')) { if (B.selected !== 'note:' + el.dataset.note) inspect('note', el.dataset.note); return; }
      if ((el = g('[data-note-go]'))) { const n = B.notes.find((x) => x.id === el.dataset.noteGo); const r = v.getBoundingClientRect(); B.view.x = r.width / 2 - (n.x + 100) * B.view.z; B.view.y = r.height / 2 - (n.y + 80) * B.view.z; apply(); return inspect('note', n.id); }
      if ((el = g('[data-note-color]'))) { const n = B.notes.find((x) => 'note:' + x.id === B.selected); if (n) { n.color = el.dataset.noteColor; renderNotes(); saveNotes(); } return; }
      if ((el = g('[data-note-del]'))) return delNote(el.dataset.noteDel);
      if (g('[data-chat-id]') || g('[data-goto-main]')) { switchTab('main'); renderMain(); return; }
      if ((el = g('[data-ask-cos]'))) { switchTab('main'); $('#mainInput').value = el.dataset.askCos; setTimeout(() => $('#mainInput').focus(), 60); return; }
      if ((el = g('[data-copy-link]'))) return copyText(el.dataset.copyLink);
      if ((el = g('[data-open-file]'))) return el.dataset.openFile && openFile(el.dataset.openFile);
      if ((el = g('[data-hand]'))) { el.disabled = true; el.textContent = 'Sending…'; try { const run = await api(`/api/handoffs/${el.dataset.hand}/claude`, {}); B.chat = run.id; B.newChat = false; toast('Handed to Claude. Tito AI is reviewing it.'); loadHandoffs(); } catch (err) { toast(err.message); el.disabled = false; el.textContent = 'Hand to Claude'; } return; }
      if ((el = g('[data-hand-done]'))) { await api(`/api/handoffs/${el.dataset.handDone}/done`, {}); return loadHandoffs(); }
      if ((el = g('[data-hand-reopen]'))) { await api(`/api/handoffs/${el.dataset.handReopen}/reopen`, {}); return loadHandoffs(); }
      if ((el = g('[data-approve-run]'))) { try { await api(`/api/runs/${el.dataset.approveRun}/approve`, {}); toast('Video approved'); } catch (err) { toast(err.message); } return; }
      if ((el = g('[data-goto-post]'))) { const c = document.querySelector(`[data-post-id="${el.dataset.gotoPost}"]`); switchTab(c && c.closest('#postedList') ? 'posted' : 'posting'); setTimeout(() => (c || document.querySelector('#posts')).scrollIntoView({behavior: 'smooth'}), 60); return; }
      if ((el = g('[data-new-run]'))) return openNewRun(el.dataset.newRun);
      if (g('[data-copy-flow]')) return copyText(DEFAULT_PROMPT);
      if (g('#calPrev')) { B.month.m--; if (B.month.m < 0) { B.month.m = 11; B.month.y--; } return renderCal(); }
      if (g('#calNext')) { B.month.m++; if (B.month.m > 11) { B.month.m = 0; B.month.y++; } return renderCal(); }
      if (g('#calToday')) { B.month = null; return renderCal(); }
    });
    $('#canvas').addEventListener('input', (e) => {
      const id = e.target.dataset && e.target.dataset.noteText;
      if (!id) return;
      const n = B.notes.find((x) => x.id === id); n.text = e.target.innerText; saveNotes();
      const l = document.querySelector(`[data-note-go="${id}"]`); if (l) l.lastChild.textContent = (n.text || 'Empty note').slice(0, 26);
    });
    $('#canvas').addEventListener('focusout', (e) => { if (e.target.dataset && e.target.dataset.noteText) setTimeout(renderNotes, 0); });
  }
  function delNote(id) { B.notes = B.notes.filter((n) => n.id !== id); inspect(null); saveNotes(); }

  function renderAll() { if (!B.ready) return; renderUpdates(); renderNodes(); renderHandoffs(); renderApprovals(); }

  // ---------- hooks from app.js ----------
  window.boardInit = async () => {
    const size = () => { $('#canvas').style.height = `${window.innerHeight - $('.top').offsetHeight}px`; };
    size(); window.addEventListener('resize', size);
    build(); wire(); setTool('move');
    const saved = load('fg-view4');
    B.ready = true;
    renderAll(); inspect(null);
    if (saved && saved.z) { B.view = saved; apply(); } else setTimeout(() => fit(['insights', 'flow']), 120);
    try { const bd = await api('/api/board'); B.notes = bd.notes || []; B.activity = bd.activity || []; renderNotes(); renderAll(); } catch {}
    loadHandoffs(); loadSchedule(); loadInsights(); loadTasks();
    setInterval(loadInsights, 300000);
    setInterval(loadSchedule, 60000);
    const firstShow = !saved;
    document.querySelector('.tab[data-tab="canvas"]').addEventListener('click', () => { if (firstShow) requestAnimationFrame(() => fit(['insights', 'flow'])); });
  };
  let t = null;
  window.boardUpdate = (msg) => {
    if (msg.type === 'handoffs') return loadHandoffs();
    if (msg.type === 'tasks') return loadTasks();
    if (msg.type === 'board') { B.activity = msg.board.activity || []; if (!document.activeElement || !document.activeElement.closest('.sticky')) { B.notes = msg.board.notes; renderNotes(); } renderUpdates(); renderNodes(); return; }
    clearTimeout(t); t = setTimeout(renderAll, 120);
  };
  const origRenderPosts = renderPosts;
  renderPosts = function () { origRenderPosts(); renderStatus(); if (B.ready) { renderUpdates(); renderApprovals(); renderNodes(); } };   // eslint-disable-line no-global-assign
})();
