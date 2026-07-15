const STORAGE_KEY = "forge-maintenance-pl-v1";

const icons = {
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="18" rx="1.5"/><rect x="14" y="3" width="7" height="11" rx="1.5"/></svg>',
  machine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16M6 17V9h12v8M9 9V5h6v4M9 13h.01M12 13h.01M15 13h.01"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v4m0 3h.01"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m5 12 4 4L19 6"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 9.6 6 7.3 3.7a4 4 0 0 0 5 5L20 16.4a2.1 2.1 0 0 1-3 3L9.3 11.7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  archive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16v13H4zM3 3h18v4H3zM9 11h6"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
};

const statuses = {
  open: { label: "Nowe", action: "Rozpocznij pracę", next: "in_progress" },
  in_progress: { label: "W realizacji", action: "Oczekuj na części", next: "waiting" },
  waiting: { label: "Oczekuje", action: "Wznów pracę", next: "in_progress" },
  done: { label: "Zakończone", action: "Otwórz ponownie", next: "open" }
};

const priorityLabels = { urgent: "Pilne", high: "Wysoki", normal: "Normalny" };

const seed = {
  jobs: [
    { id: "j1", number: 1042, title: "Taśma przenośnika ślizga się pod obciążeniem", client: "Aurelia Cosmetics", site: "Zakład A", area: "Hala napełniania · Linia 3", equipmentId: "eq1", assignee: "Marek K.", priority: "urgent", status: "in_progress", due: "2026-07-15", notes: "Naprężenie taśmy spada po około 20 minutach. Nowy napinacz jest przygotowywany w warsztacie.", created: "2026-07-15T06:45:00", updated: "2026-07-15T08:20:00", history: [{ status: "open", at: "2026-07-15T06:45:00", by: "Dyspozytor" }, { status: "in_progress", at: "2026-07-15T08:20:00", by: "Marek K." }] },
    { id: "j2", number: 1041, title: "Wymiana zużytej uszczelki dolnej", client: "Aurelia Cosmetics", site: "Zakład A", area: "Hala mieszania", equipmentId: "eq2", assignee: "Piotr W.", priority: "high", status: "open", due: "2026-07-16", notes: "Podczas mycia zgłoszono niewielki wyciek produktu. Zestaw uszczelek jest dostępny w magazynie.", created: "2026-07-14T14:10:00", updated: "2026-07-14T14:10:00", history: [{ status: "open", at: "2026-07-14T14:10:00", by: "Anna R." }] },
    { id: "j3", number: 1040, title: "Kwartalny serwis filtra wlotowego", client: "Aurelia Cosmetics", site: "Zakład A", area: "Media techniczne · Sprężarkownia", equipmentId: "eq3", assignee: "Tomasz L.", priority: "normal", status: "open", due: "2026-07-18", notes: "Przegląd okresowy. Zestaw filtrów znajduje się w szafie U-04.", created: "2026-07-13T09:00:00", updated: "2026-07-13T09:00:00", history: [{ status: "open", at: "2026-07-13T09:00:00", by: "Harmonogram systemowy" }] },
    { id: "j4", number: 1039, title: "Niestabilny sygnał czujnika fotoelektrycznego", client: "NovaPack", site: "Centrum dystrybucyjne", area: "Pakowanie · Stanowisko 2", equipmentId: "eq4", assignee: "Marek K.", priority: "high", status: "waiting", due: "2026-07-14", notes: "Tymczasowe ustawienie przywróciło pracę. Właściwy czujnik zamówiono u dostawcy; dostawa spodziewana jutro.", created: "2026-07-12T11:30:00", updated: "2026-07-14T12:05:00", history: [{ status: "open", at: "2026-07-12T11:30:00", by: "Dyspozytor" }, { status: "in_progress", at: "2026-07-12T12:00:00", by: "Marek K." }, { status: "waiting", at: "2026-07-14T12:05:00", by: "Marek K." }] },
    { id: "j5", number: 1038, title: "Brama rolowana nie zamyka się całkowicie", client: "NovaPack", site: "Centrum dystrybucyjne", area: "Rampa załadunkowa 2", equipmentId: "eq5", assignee: "Piotr W.", priority: "urgent", status: "done", due: "2026-07-14", notes: "Wymieniono wyłącznik krańcowy, sprawdzono siłę zamykania i wykonano 10 cykli testowych.", created: "2026-07-14T06:30:00", updated: "2026-07-14T10:44:00", history: [{ status: "open", at: "2026-07-14T06:30:00", by: "Dyspozytor" }, { status: "in_progress", at: "2026-07-14T07:10:00", by: "Piotr W." }, { status: "done", at: "2026-07-14T10:44:00", by: "Piotr W." }] },
    { id: "j6", number: 1037, title: "Kontrola nadmiernych drgań silnika", client: "Aurelia Cosmetics", site: "Zakład A", area: "Etykietowanie · Linia 1", equipmentId: "eq6", assignee: "Tomasz L.", priority: "normal", status: "done", due: "2026-07-13", notes: "Dokręcono śruby mocujące i skorygowano osiowanie sprzęgła. Drgania wróciły do prawidłowego poziomu.", created: "2026-07-12T07:45:00", updated: "2026-07-13T15:22:00", history: [{ status: "open", at: "2026-07-12T07:45:00", by: "Anna R." }, { status: "in_progress", at: "2026-07-13T13:10:00", by: "Tomasz L." }, { status: "done", at: "2026-07-13T15:22:00", by: "Tomasz L." }] }
  ],
  equipment: [
    { id: "eq1", code: "CV-L3-014", name: "Przenośnik transferowy linii 3", site: "Zakład A", area: "Hala napełniania", health: "attention", nextService: "2026-08-04", jobs: 7, hours: 12.5, history: [{date:"15 lip 2026", text:"Rozpoczęto diagnostykę naprężenia taśmy"},{date:"02 cze 2026", text:"Nasmarowano i sprawdzono łańcuch napędowy"},{date:"17 mar 2026", text:"Wyregulowano zespół prowadnic"}] },
    { id: "eq2", code: "MX-B-002", name: "Mieszalnik zbiornikowy B", site: "Zakład A", area: "Hala mieszania", health: "attention", nextService: "2026-07-28", jobs: 4, hours: 8, history: [{date:"14 lip 2026", text:"Zgłoszono wymianę uszczelki dolnej"},{date:"28 kwi 2026", text:"Sprawdzono olej w przekładni"}] },
    { id: "eq3", code: "CP-UT-003", name: "Sprężarka śrubowa 3", site: "Zakład A", area: "Media techniczne", health: "good", nextService: "2026-07-18", jobs: 2, hours: 3.5, history: [{date:"13 lip 2026", text:"Zaplanowano kwartalny serwis filtrów"},{date:"18 kwi 2026", text:"Wymieniono filtry wlotowe"}] },
    { id: "eq4", code: "PK-C2-011", name: "Zespół czujników stanowiska 2", site: "Centrum dystrybucyjne", area: "Pakowanie", health: "attention", nextService: "2026-09-10", jobs: 5, hours: 6.5, history: [{date:"14 lip 2026", text:"Zamówiono zamienny czujnik fotoelektryczny"},{date:"10 maj 2026", text:"Wyczyszczono i skalibrowano zespół czujników"}] },
    { id: "eq5", code: "DR-D2-002", name: "Brama rolowana rampy 2", site: "Centrum dystrybucyjne", area: "Załadunek", health: "good", nextService: "2026-10-02", jobs: 3, hours: 5, history: [{date:"14 lip 2026", text:"Wymieniono i przetestowano wyłącznik krańcowy"},{date:"02 kwi 2026", text:"Sprawdzono listwę bezpieczeństwa"}] },
    { id: "eq6", code: "LB-L1-006", name: "Silnik etykieciarki linii 1", site: "Zakład A", area: "Etykietowanie", health: "good", nextService: "2026-08-13", jobs: 3, hours: 4.5, history: [{date:"13 lip 2026", text:"Wyosiowano sprzęgło i dokręcono mocowania"},{date:"21 lut 2026", text:"Sprawdzono łożyska silnika"}] }
  ]
};

let data = loadData();
let state = { view: "board", search: "", priority: "all", scope: "active", selectedJob: null, selectedEquipment: data.equipment[0]?.id || null, modal: false, toast: "" };

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function loadData() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || clone(seed); }
  catch { return clone(seed); }
}
function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function esc(value = "") { return String(value).replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c])); }
function initials(name = "Nieprzypisane") { return name.split(/\s+/).map(x => x[0]).join("").slice(0, 2).toUpperCase(); }
function formatDate(value) { return new Intl.DateTimeFormat("pl-PL", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value)); }
function formatDateTime(value) { return new Intl.DateTimeFormat("pl-PL", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(value)); }
function isOverdue(job) { return job.status !== "done" && new Date(job.due + "T23:59:00") < new Date("2026-07-15T12:00:00"); }
function equipmentFor(id) { return data.equipment.find(e => e.id === id); }

function visibleJobs() {
  const q = state.search.trim().toLowerCase();
  return data.jobs.filter(job => {
    const equipment = equipmentFor(job.equipmentId);
    const text = [job.title, job.number, job.client, job.site, job.area, job.assignee, equipment?.name, equipment?.code].join(" ").toLowerCase();
    return !job.archived && (!q || text.includes(q)) && (state.priority === "all" || job.priority === state.priority);
  });
}

function metricCard(type, label, value, context, icon) {
  return `<div class="metric ${type}"><div class="metric-top"><span class="metric-label">${label}</span><span class="metric-icon">${icons[icon]}</span></div><div class="metric-value">${value}</div><div class="metric-context">${context}</div></div>`;
}

function navigation() {
  const active = data.jobs.filter(j => !j.archived && j.status !== "done").length;
  return `<div class="nav">
    <button class="nav-button ${state.view === "board" ? "active" : ""}" data-action="view" data-view="board" aria-label="Tablica zleceń">${icons.board}<span>Tablica zleceń</span><span class="nav-count">${active}</span></button>
    <button class="nav-button ${state.view === "equipment" ? "active" : ""}" data-action="view" data-view="equipment" aria-label="Maszyny">${icons.machine}<span>Maszyny</span><span class="nav-count">${data.equipment.length}</span></button>
  </div>`;
}

function shell(content) {
  return `<div class="app-shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark"></div><div><div class="brand-name">FORGE</div><div class="brand-sub">Utrzymanie ruchu</div></div></div>
      <div class="nav-group-label">Panel</div>${navigation()}
      <div class="sidebar-footer"><div class="team-card"><div class="team-row"><div class="avatar">AR</div><div><div class="team-name">Zespół serwisowy</div><div class="team-status">Wersja demo · dane lokalne</div></div></div></div></div>
    </aside>
    <div class="mobile-header"><div class="brand"><div class="brand-mark"></div><div><div class="brand-name">FORGE</div><div class="brand-sub">Utrzymanie ruchu</div></div></div><div class="mobile-nav">${navigation()}</div></div>
    <main class="main">${content}</main>
    ${state.modal ? newJobModal() : ""}
    ${state.selectedJob ? jobDrawer(state.selectedJob) : ""}
    ${state.toast ? `<div class="toast">${icons.check}<span>${esc(state.toast)}</span></div>` : ""}
  </div>`;
}

function boardView() {
  const all = data.jobs.filter(j => !j.archived);
  const urgent = all.filter(j => j.priority === "urgent" && j.status !== "done").length;
  const active = all.filter(j => j.status === "in_progress").length;
  const waiting = all.filter(j => j.status === "waiting").length;
  const completed = all.filter(j => j.status === "done").length;
  const jobs = visibleJobs();
  return shell(`<div class="topbar"><div><div class="eyebrow">Środa · 15 lipca</div><h1 class="page-heading">Tablica zleceń</h1></div><div class="top-actions"><button class="btn" data-action="export" aria-label="Eksportuj zlecenia">${icons.download}<span>Eksportuj</span></button><button class="btn btn-primary" data-action="open-modal" aria-label="Nowe zlecenie">${icons.plus}<span>Nowe zlecenie</span></button></div></div>
    <section class="metrics" aria-label="Podsumowanie prac serwisowych">
      ${metricCard("alert", "Pilne", urgent, urgent ? "Wymaga natychmiastowej reakcji" : "Brak pilnych zleceń", "alert")}
      ${metricCard("active", "W realizacji", active, `${waiting} oczekuje na części lub dostęp`, "wrench")}
      ${metricCard("", "Na ten tydzień", all.filter(j => j.status !== "done").length, "W 2 lokalizacjach klientów", "calendar")}
      ${metricCard("good", "Zakończone", completed, "W bieżącym okresie", "check")}
    </section>
    <div class="toolbar">
      <div class="toolbar-left"><label class="search-wrap" aria-label="Szukaj zleceń">${icons.search}<input id="search" class="input" type="search" placeholder="Szukaj zleceń, maszyn, osób…" value="${esc(state.search)}"></label></div>
      <div class="toolbar-right"><select id="priority-filter" class="select" aria-label="Filtruj według priorytetu"><option value="all" ${state.priority === "all" ? "selected" : ""}>Wszystkie priorytety</option><option value="urgent" ${state.priority === "urgent" ? "selected" : ""}>Pilne</option><option value="high" ${state.priority === "high" ? "selected" : ""}>Wysokie</option><option value="normal" ${state.priority === "normal" ? "selected" : ""}>Normalne</option></select><div class="filter-tabs" aria-label="Zakres zleceń"><button class="filter-tab ${state.scope === "active" ? "active" : ""}" data-action="scope" data-scope="active">Aktywne</button><button class="filter-tab ${state.scope === "all" ? "active" : ""}" data-action="scope" data-scope="all">Wszystkie</button></div></div>
    </div>
    ${renderBoard(jobs)}
  `);
}

function renderBoard(jobs) {
  const columns = state.scope === "active" ? ["open", "in_progress", "waiting"] : ["open", "in_progress", "waiting", "done"];
  if (!jobs.length) return `<div class="no-results"><strong>Brak pasujących zleceń</strong>Zmień wyszukiwaną frazę lub priorytet.</div>`;
  return `<section class="board" aria-label="Zlecenia według statusu">${columns.map(status => {
    const items = jobs.filter(j => j.status === status);
    return `<div class="board-column"><div class="column-head"><span class="status-dot ${status}"></span><span class="column-name">${statuses[status].label}</span><span class="column-count">${items.length}</span></div><div class="column-body">${items.length ? items.map(jobCard).join("") : `<div class="empty-column">Brak zleceń</div>`}</div></div>`;
  }).join("")}</section>`;
}

function jobCard(job) {
  const equipment = equipmentFor(job.equipmentId);
  return `<article class="job-card ${job.priority === "urgent" ? "urgent" : ""}" data-action="select-job" data-id="${job.id}" role="button" tabindex="0" aria-label="Otwórz zlecenie ${job.number}: ${esc(job.title)}">
    <div class="job-top"><span class="job-number">#${job.number}</span><span class="priority ${job.priority}">${priorityLabels[job.priority]}</span><span class="due ${isOverdue(job) ? "overdue" : ""}">${isOverdue(job) ? "Po terminie · " : "Termin · "}${formatDate(job.due)}</span></div>
    <div class="job-title">${esc(job.title)}</div>
    <div class="job-meta"><div class="job-meta-row">${icons.machine}<span>${esc(equipment?.name || "Nie wybrano maszyny")}</span></div><div class="job-meta-row">${icons.pin}<span>${esc(job.site)} · ${esc(job.area)}</span></div></div>
    <div class="job-footer"><div class="assignee"><div class="avatar">${initials(job.assignee)}</div><span>${esc(job.assignee || "Nieprzypisane")}</span></div><button class="card-action" data-action="quick-advance" data-id="${job.id}" aria-label="${statuses[job.status].action}">${icons.chevron}</button></div>
  </article>`;
}

function equipmentView() {
  const selected = data.equipment.find(e => e.id === state.selectedEquipment) || data.equipment[0];
  return shell(`<div class="topbar"><div><div class="eyebrow">Rejestr urządzeń</div><h1 class="page-heading">Historia maszyn</h1></div><div class="top-actions"><button class="btn btn-primary" data-action="open-modal" aria-label="Nowe zlecenie">${icons.plus}<span>Nowe zlecenie</span></button></div></div>
    <div class="equipment-layout"><section class="section-panel"><div class="panel-head"><div class="panel-title">Zarejestrowane urządzenia</div><div class="mini-label">Liczba maszyn: ${data.equipment.length}</div></div>${data.equipment.map(e => `<div class="equipment-row ${e.id === selected?.id ? "selected" : ""}" data-action="select-equipment" data-id="${e.id}" role="button" tabindex="0" aria-label="Pokaż ${esc(e.name)}"><div><div class="equipment-name">${esc(e.name)}</div><div class="equipment-id">${esc(e.code)}</div></div><div><div class="health ${e.health === "attention" ? "attention" : ""}">${e.health === "attention" ? "Wymaga uwagi" : "Sprawna"}</div><div class="cell-muted">${esc(e.area)}</div></div><div><div class="equipment-name">${formatDate(e.nextService)}</div><div class="cell-muted">Następny serwis</div></div><div><div class="equipment-name">${e.jobs}</div><div class="cell-muted">Zlecenia</div></div></div>`).join("")}</section>${equipmentDetail(selected)}</div>`);
}

function equipmentDetail(e) {
  if (!e) return "";
  return `<aside class="section-panel"><div class="equipment-detail"><div class="equipment-hero"><div class="equipment-icon">${icons.machine}</div><div><h2 class="detail-title">${esc(e.name)}</h2><div class="detail-sub">${esc(e.code)} · ${esc(e.site)} / ${esc(e.area)}</div></div></div><div class="detail-stats"><div class="detail-stat"><strong>${e.jobs}</strong><span>Wszystkie zlecenia</span></div><div class="detail-stat"><strong>${e.hours} godz.</strong><span>Czas serwisu</span></div></div><button class="btn btn-primary" data-action="job-for-equipment" data-id="${e.id}">${icons.plus} Utwórz zlecenie</button><div class="mini-label history-title">Ostatnie zdarzenia</div>${e.history.map(h => `<div class="history-item"><div class="history-date">${esc(h.date)}</div><div class="history-text">${esc(h.text)}</div></div>`).join("")}</div></aside>`;
}

function jobDrawer(id) {
  const job = data.jobs.find(j => j.id === id);
  if (!job) return "";
  const eq = equipmentFor(job.equipmentId);
  return `<div class="overlay" data-action="close-drawer"><aside class="drawer" role="dialog" aria-modal="true" aria-label="Szczegóły zlecenia" data-stop><div class="drawer-head"><div><div class="eyebrow">Zlecenie #${job.number}</div><div class="mini-label">Aktualizacja: ${formatDateTime(job.updated)}</div></div><button class="btn icon-btn btn-ghost" data-action="close-drawer" aria-label="Zamknij">${icons.close}</button></div><div class="drawer-body"><span class="priority ${job.priority}">${priorityLabels[job.priority]}</span><h2 class="drawer-title">${esc(job.title)}</h2><div class="detail-grid"><div class="detail-cell"><span>Status</span><strong>${statuses[job.status].label}</strong></div><div class="detail-cell"><span>Przypisano do</span><strong>${esc(job.assignee || "Nieprzypisane")}</strong></div><div class="detail-cell"><span>Klient / lokalizacja</span><strong>${esc(job.client)} · ${esc(job.site)}</strong></div><div class="detail-cell"><span>Maszyna</span><strong>${esc(eq?.name || "Nie określono")}</strong></div><div class="detail-cell"><span>Obszar</span><strong>${esc(job.area)}</strong></div><div class="detail-cell"><span>Termin</span><strong>${formatDate(job.due)}</strong></div></div><h3 class="section-title">Notatki z prac</h3><div class="notes-box">${esc(job.notes || "Nie dodano jeszcze notatek z prac.")}</div><h3 class="section-title">Historia aktywności</h3><div class="timeline">${[...job.history].reverse().map((h, i) => `<div class="timeline-item ${i === 0 ? "current" : ""}"><div class="timeline-status">${statuses[h.status].label}</div><div class="timeline-time">${formatDateTime(h.at)} · ${esc(h.by)}</div></div>`).join("")}</div><div class="drawer-actions"><button class="btn btn-primary" data-action="advance" data-id="${job.id}">${statuses[job.status].action} ${icons.chevron}</button>${job.status !== "done" ? `<button class="btn" data-action="complete" data-id="${job.id}">${icons.check} Oznacz jako zakończone</button>` : ""}<button class="btn btn-danger" data-action="archive" data-id="${job.id}">${icons.archive} Archiwizuj</button></div></div></aside></div>`;
}

function newJobModal() {
  const selected = state.prefillEquipment || "";
  return `<div class="overlay modal-wrap" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="new-job-title" data-stop><div class="modal-head"><div><div class="eyebrow">Zlecenie serwisowe</div><h2 id="new-job-title" class="modal-title">Utwórz nowe zlecenie</h2></div><button class="btn icon-btn btn-ghost" data-action="close-modal" aria-label="Zamknij">${icons.close}</button></div><form id="job-form"><div class="modal-body"><div class="form-grid"><label class="form-field full"><span class="field-label">Co wymaga uwagi? <span class="required">*</span></span><input class="input" name="title" required autofocus placeholder="Opisz usterkę lub planowane prace"></label><label class="form-field"><span class="field-label">Klient <span class="required">*</span></span><input class="input" name="client" required value="Aurelia Cosmetics"></label><label class="form-field"><span class="field-label">Lokalizacja <span class="required">*</span></span><input class="input" name="site" required value="Zakład A"></label><label class="form-field"><span class="field-label">Maszyna</span><select class="select" name="equipmentId"><option value="">Nie wybrano maszyny</option>${data.equipment.map(e => `<option value="${e.id}" ${e.id === selected ? "selected" : ""}>${esc(e.code)} — ${esc(e.name)}</option>`).join("")}</select></label><label class="form-field"><span class="field-label">Obszar / miejsce <span class="required">*</span></span><input class="input" name="area" required placeholder="np. Hala napełniania · Linia 3"></label><label class="form-field"><span class="field-label">Przypisany technik</span><select class="select" name="assignee"><option value="">Nieprzypisane</option><option>Marek K.</option><option>Piotr W.</option><option>Tomasz L.</option></select></label><label class="form-field"><span class="field-label">Priorytet</span><select class="select" name="priority"><option value="normal">Normalny</option><option value="high">Wysoki</option><option value="urgent">Pilny</option></select></label><label class="form-field"><span class="field-label">Termin <span class="required">*</span></span><input class="input" type="date" name="due" required value="2026-07-16"></label><label class="form-field full"><span class="field-label">Notatki początkowe</span><textarea class="textarea" name="notes" placeholder="Objawy, informacje o dostępie, zamówione części…"></textarea></label></div><div id="form-error" class="validation" role="alert"></div></div><div class="modal-foot"><button type="button" class="btn" data-action="close-modal">Anuluj</button><button type="submit" class="btn btn-primary">${icons.plus} Dodaj do tablicy</button></div></form></section></div>`;
}

function render() {
  document.getElementById("app").innerHTML = state.view === "equipment" ? equipmentView() : boardView();
  const search = document.getElementById("search");
  if (search && state.search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); }
}

function showToast(message) {
  state.toast = message;
  render();
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => { state.toast = ""; render(); }, 2400);
}

function advanceJob(id, forcedStatus) {
  const job = data.jobs.find(j => j.id === id);
  if (!job) return;
  const next = forcedStatus || statuses[job.status].next;
  const now = new Date().toISOString();
  job.status = next;
  job.updated = now;
  job.history.push({ status: next, at: now, by: "Zespół serwisowy" });
  saveData();
  state.selectedJob = state.selectedJob ? id : null;
  showToast(`Zlecenie #${job.number}: status „${statuses[next].label}”`);
}

function exportCsv() {
  const rows = [["Numer zlecenia","Tytuł","Klient","Lokalizacja","Obszar","Maszyna","Przypisano do","Priorytet","Status","Termin","Notatki"], ...data.jobs.filter(j => !j.archived).map(j => [j.number,j.title,j.client,j.site,j.area,equipmentFor(j.equipmentId)?.name || "",j.assignee,priorityLabels[j.priority],statuses[j.status].label,j.due,j.notes])];
  const csv = rows.map(row => row.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `forge-zlecenia-${new Date().toISOString().slice(0,10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("Zlecenia wyeksportowano do pliku CSV");
}

document.addEventListener("click", event => {
  const stop = event.target.closest("[data-stop]");
  const el = event.target.closest("[data-action]");
  if (stop && (!el || !stop.contains(el))) return;
  if (!el) return;
  const action = el.dataset.action;
  if (action === "view") { state.view = el.dataset.view; state.selectedJob = null; render(); }
  if (action === "open-modal") { state.modal = true; state.prefillEquipment = ""; render(); }
  if (action === "close-modal") { state.modal = false; state.prefillEquipment = ""; render(); }
  if (action === "select-job") { state.selectedJob = el.dataset.id; render(); }
  if (action === "close-drawer") { state.selectedJob = null; render(); }
  if (action === "quick-advance") { event.stopPropagation(); advanceJob(el.dataset.id); }
  if (action === "advance") advanceJob(el.dataset.id);
  if (action === "complete") advanceJob(el.dataset.id, "done");
  if (action === "archive") {
    const job = data.jobs.find(j => j.id === el.dataset.id);
    if (job && confirm(`Zarchiwizować zlecenie #${job.number}? Zniknie z aktywnej tablicy, ale pozostanie w lokalnej historii.`)) { job.archived = true; saveData(); state.selectedJob = null; showToast(`Zlecenie #${job.number} zarchiwizowano`); }
  }
  if (action === "scope") { state.scope = el.dataset.scope; render(); }
  if (action === "export") exportCsv();
  if (action === "select-equipment") { state.selectedEquipment = el.dataset.id; render(); }
  if (action === "job-for-equipment") { state.prefillEquipment = el.dataset.id; state.modal = true; render(); }
});

document.addEventListener("input", event => {
  if (event.target.id === "search") { state.search = event.target.value; render(); }
});

document.addEventListener("change", event => {
  if (event.target.id === "priority-filter") { state.priority = event.target.value; render(); }
});

document.addEventListener("submit", event => {
  if (event.target.id !== "job-form") return;
  event.preventDefault();
  const form = new FormData(event.target);
  const title = String(form.get("title") || "").trim();
  const area = String(form.get("area") || "").trim();
  if (!title || !area) { document.getElementById("form-error").textContent = "Przed zapisaniem podaj tytuł zlecenia i miejsce prac."; return; }
  const nextNumber = Math.max(...data.jobs.map(j => j.number), 1000) + 1;
  const now = new Date().toISOString();
  const job = { id: `j${Date.now()}`, number: nextNumber, title, client: String(form.get("client")).trim(), site: String(form.get("site")).trim(), area, equipmentId: String(form.get("equipmentId") || ""), assignee: String(form.get("assignee") || ""), priority: String(form.get("priority") || "normal"), status: "open", due: String(form.get("due")), notes: String(form.get("notes") || "").trim(), created: now, updated: now, history: [{ status: "open", at: now, by: "Zespół serwisowy" }] };
  data.jobs.unshift(job);
  const eq = equipmentFor(job.equipmentId);
  if (eq) { eq.jobs += 1; eq.history.unshift({ date: formatDate(now), text: `Utworzono zlecenie #${nextNumber}: ${title}` }); }
  saveData();
  state.modal = false;
  state.prefillEquipment = "";
  state.view = "board";
  state.scope = "active";
  showToast(`Zlecenie #${nextNumber} dodano do tablicy`);
});

document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches('[role="button"][data-action]')) {
    event.preventDefault();
    event.target.click();
    return;
  }
  if (event.key === "Escape") {
    if (state.modal) { state.modal = false; state.prefillEquipment = ""; render(); }
    else if (state.selectedJob) { state.selectedJob = null; render(); }
  }
});

render();
