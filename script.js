/* ============================================================
   CONTENT — edit this block to update the site's data
   ============================================================ */
const DATA = {
  name: "Parshav Pagaria",
  handle: "ParshCodes",
  tagline: "Software Engineer · ML / Systems Researcher",
  location: "San Diego, CA",
  github: "https://github.com/ParshCodes",
  linkedin: "https://www.linkedin.com/in/parshav-pagaria-66aa94205",
  email: "parsh.pagariya123@yahoo.com",

  about: [
    "Software developer who likes taking things apart to see how they work — from",
    "distributed systems down to GPU kernels. Currently based in San Diego, finishing",
    "an MS in Computer Engineering at San Diego State University.",
    "",
    "Most recently worked as an Associate Software Engineer at BNP Paribas CIB, and",
    "spent the last year researching multi-agent reinforcement learning for UAV-based",
    "Wi-Fi networks — work that was accepted for publication at IEEE ICOIN 2026.",
    "",
    "Type 'projects' to see what I've been building, or 'research' for the paper."
  ],

  experience: [
    { role: "Associate Software Engineer", org: "BNP Paribas CIB", period: "2024 — 2025", blurb: "Corporate & institutional banking engineering — building and maintaining internal financial services software." },
    { role: "Graduate Researcher", org: "San Diego State University", period: "2024 — 2026", blurb: "MS Computer Engineering. Thesis on multi-agent reinforcement learning for UAV Wi-Fi network placement, advised by Prof. Mahasweta Sarkar." },
  ],

  research: {
    title: "Optimizing Throughput in Wi-Fi UAV Networks using Multi-Agent Reinforcement Learning",
    venue: "40th IEEE International Conference on Information Networking (ICOIN) 2026 — Hanoi, Vietnam",
    blurb: "A multi-agent RL algorithm for positioning UAVs that carry onboard Wi-Fi modules, aimed at maximizing network throughput. Presented in person at IEEE ICOIN 2026.",
    coauthors: "with D. Mishra, S. Deb, M. Sarkar, S. V. Nagaraj, S. K. Ghosh"
  },

  skills: {
    Languages: ["TypeScript", "JavaScript", "Python", "C++", "C"],
    "Frontend": ["React", "Angular", "HTML5", "CSS3"],
    "Backend / APIs": ["Node.js", "FastAPI", "Django", "Flask"],
    "Systems / Data": ["OpenMP", "CUDA", "MPI", "SQL"],
    Tooling: ["Git", "GitHub Actions", "Linux"],
  },

  projects: [
    {
      name: "UAV-Repositioning",
      tag: "research",
      lang: "Python",
      desc: "Multi-agent reinforcement learning system for repositioning Wi-Fi-carrying UAVs to maximize network throughput. Published at IEEE ICOIN 2026.",
      url: "https://github.com/Dhruv27Mishra/UAV-Repositioning"
    },
    {
      name: "LLM-Gateway",
      tag: "backend",
      lang: "Python",
      desc: "A gateway/proxy layer for routing and managing requests to LLM providers.",
      url: "https://github.com/ParshCodes/LLM-Gateway"
    },
    {
      name: "AcceleratedComputing",
      tag: "systems",
      lang: "C",
      desc: "Coursework on accelerated computing — OpenMP, CUDA and MPI examples with performance analysis across CPU threads, GPUs and FPGAs.",
      url: "https://github.com/ParshCodes/AcceleratedComputing"
    },
    {
      name: "AcceleratingDB",
      tag: "systems",
      lang: "C++",
      desc: "Experiments in accelerating database operations at a low level.",
      url: "https://github.com/ParshCodes/AcceleratingDB"
    },
    {
      name: "Homeless-Help",
      tag: "web",
      lang: "JavaScript",
      desc: "A web app aimed at connecting people experiencing homelessness with nearby resources and support.",
      url: "https://github.com/ParshCodes/Homeless-Help"
    },
    {
      name: "path-tree",
      tag: "coursework",
      lang: "TypeScript",
      desc: "Data-structures coursework project exploring tree-based pathing, done as part of SDSU CompE 561.",
      url: "https://github.com/ParshCodes/path-tree"
    },
  ]
};

const BANNER_ASCII = String.raw`
██████╗  █████╗ ██████╗ ███████╗██╗  ██╗ █████╗ ██╗   ██╗
██╔══██╗██╔══██╗██╔══██╗██╔════╝██║  ██║██╔══██╗██║   ██║
██████╔╝███████║██████╔╝███████╗███████║███████║██║   ██║
██╔═══╝ ██╔══██║██╔══██╗╚════██║██╔══██║██╔══██║╚██╗ ██╔╝
██║     ██║  ██║██║  ██║███████║██║  ██║██║  ██║ ╚████╔╝
╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝  ╚═══╝ `;

/* ============================================================
   DOM refs
   ============================================================ */
const $output   = document.getElementById('output');
const $input    = document.getElementById('cmdInput');
const $body     = document.getElementById('termBody');
const $themeBtn = document.getElementById('themeBtn');
const $tapHint  = document.getElementById('tapHint');

const THEMES = ['nebula', 'sunset', 'ocean', 'jungle'];
let themeIdx = 0;
let isLight = false;

/* ============================================================
   Output helpers
   ============================================================ */
function el(html){
  const d = document.createElement('div');
  d.innerHTML = html;
  return d.firstElementChild ? d : d; // wrapper div is fine
}

function print(html){
  const wrap = document.createElement('div');
  wrap.className = 'out-block';
  wrap.innerHTML = html;
  $output.appendChild(wrap);
  scrollToBottom();
}

function printEcho(cmd){
  const line = document.createElement('div');
  line.className = 'echo-line';
  line.innerHTML = `<span class="echo-prompt"><span class="echo-user">parshav</span>@folio:~$</span> <span class="echo-cmd">${escapeHtml(cmd)}</span>`;
  $output.appendChild(line);
  scrollToBottom();
}

function escapeHtml(s){
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function scrollToBottom(){
  requestAnimationFrame(() => { $body.scrollTop = $body.scrollHeight; });
}

/* ============================================================
   Boot sequence (typed line by line)
   ============================================================ */
function typeLine(text, className, speed = 12){
  return new Promise(resolve => {
    const p = document.createElement('div');
    if (className) p.className = className;
    $output.appendChild(p);
    let i = 0;
    (function step(){
      p.textContent = text.slice(0, i);
      scrollToBottom();
      if (i <= text.length){
        i++;
        setTimeout(step, speed);
      } else {
        resolve();
      }
    })();
  });
}

async function boot(){
  await typeLine('booting parshav@folio ...', 'dim', 10);
  await sleep(120);
  await typeLine('loading profile ⋯ done', 'dim', 6);
  await sleep(80);
  await typeLine('mounting projects ⋯ done', 'dim', 6);
  await sleep(150);

  print(`<pre class="banner">${BANNER_ASCII}</pre><div class="banner-compact">PARSHAV.DEV</div>`);
  print(`<div class="dim">${DATA.tagline} · ${DATA.location}</div>`);
  print(`<div style="margin-top:8px">Welcome — this whole site is a terminal. Try <button class="inline-cmd" data-cmd="help">help</button>, <button class="inline-cmd" data-cmd="about">about</button> or <button class="inline-cmd" data-cmd="projects">projects</button>.</div>`);
  $input.focus();
}

function sleep(ms){ return new Promise(r => setTimeout(r, ms)); }

/* ============================================================
   Commands
   ============================================================ */
const HELP_ENTRIES = [
  ['help', 'show this list of commands'],
  ['about', 'who I am, in a few lines'],
  ['whoami', 'quick identity check'],
  ['experience', 'work & research history'],
  ['research', 'the IEEE ICOIN 2026 paper'],
  ['projects', 'things I\'ve built (alias: ls)'],
  ['skills', 'languages & tools'],
  ['contact', 'how to reach me (alias: socials)'],
  ['theme [name]', 'switch color theme: nebula, sunset, ocean, jungle'],
  ['mode', 'toggle light / dark mode'],
  ['open <project>', 'open a project\'s GitHub page'],
  ['banner', 'reprint the logo'],
  ['clear', 'clear the screen'],
  ['history', 'show command history'],
];

function cmdHelp(){
  const rows = HELP_ENTRIES.map(([k,v]) => `<div class="k">${k}</div><div class="v">${v}</div>`).join('');
  print(`<div class="c4 bold" style="margin-bottom:8px">Available commands</div><div class="help-grid">${rows}</div>`);
}

function cmdAbout(){
  print(`<div>${DATA.about.map(l => l === '' ? '&nbsp;' : escapeHtml(l)).join('<br>')}</div>`);
}

function cmdWhoami(){
  print(`<div><span class="c5">${DATA.name}</span> <span class="dim">— ${DATA.tagline}</span></div>`);
}

function cmdExperience(){
  const rows = DATA.experience.map(e => `
    <div class="row">
      <div class="proj-head">
        <span class="proj-name">${escapeHtml(e.role)} <span class="dim">· ${escapeHtml(e.org)}</span></span>
        <span class="tag">${escapeHtml(e.period)}</span>
      </div>
      <span class="proj-desc dim">${escapeHtml(e.blurb)}</span>
    </div>`).join('');
  print(`<div class="c4 bold" style="margin-bottom:8px">Experience</div>${rows}`);
}

function cmdResearch(){
  const r = DATA.research;
  print(`
    <div class="c4 bold" style="margin-bottom:8px">Research</div>
    <div class="row"><div style="width:100%">
      <span class="proj-name">${escapeHtml(r.title)}</span><br>
      <span class="proj-meta">${escapeHtml(r.venue)}</span><br>
      <span class="proj-desc">${escapeHtml(r.blurb)}</span>
      <span class="proj-meta">${escapeHtml(r.coauthors)}</span>
    </div></div>
  `);
}

function cmdSkills(){
  const groups = Object.entries(DATA.skills).map(([group, items], gi) => {
    const cls = `on${(gi % 5) + 1}`;
    const pills = items.map(s => `<span class="pill ${cls}">${escapeHtml(s)}</span>`).join('');
    return `<div style="margin-bottom:10px"><div class="dim" style="margin-bottom:4px">${escapeHtml(group)}</div>${pills}</div>`;
  }).join('');
  print(`<div class="c4 bold" style="margin-bottom:8px">Skills</div>${groups}`);
}

function projectRowHtml(p, idx){
  const cls = `on${(idx % 5) + 1}`;
  return `
    <a class="row row-link" href="${p.url}" target="_blank" rel="noopener">
      <div class="proj-head">
        <span class="proj-name">${escapeHtml(p.name)} ↗</span>
        <span class="proj-tags">
          <span class="pill ${cls}">${escapeHtml(p.lang)}</span>
          <span class="tag">${escapeHtml(p.tag)}</span>
        </span>
      </div>
      <span class="proj-desc dim">${escapeHtml(p.desc)}</span>
    </a>`;
}

function cmdProjects(){
  const rows = DATA.projects.map(projectRowHtml).join('');
  print(`<div class="c4 bold" style="margin-bottom:8px">Projects</div>${rows}<div class="dim" style="margin-top:6px">→ try <span class="c3">open &lt;project&gt;</span>, e.g. <span class="c3">open llm-gateway</span></div>`);
}

function cmdContact(){
  print(`
    <div class="c4 bold" style="margin-bottom:8px">Contact</div>
    <div class="help-grid">
      <div class="k">email</div><div class="v"><a href="mailto:${DATA.email}">${DATA.email}</a></div>
      <div class="k">github</div><div class="v"><a href="${DATA.github}" target="_blank" rel="noopener">${DATA.github.replace('https://','')}</a></div>
      <div class="k">linkedin</div><div class="v"><a href="${DATA.linkedin}" target="_blank" rel="noopener">linkedin.com/in/parshav-pagaria</a></div>
      <div class="k">location</div><div class="v">${DATA.location}</div>
    </div>
  `);
}

function cmdOpen(arg){
  if (!arg){
    print(`<div class="err">usage: open &lt;project-name&gt;</div>`);
    return;
  }
  const needle = arg.toLowerCase().trim();
  const match = DATA.projects.find(p => p.name.toLowerCase() === needle || p.name.toLowerCase().includes(needle));
  if (!match){
    print(`<div class="err">no project matching "${escapeHtml(arg)}". try 'projects' to see the list.</div>`);
    return;
  }
  window.open(match.url, '_blank', 'noopener');
  print(`<div class="ok">↗ opening ${escapeHtml(match.name)}…</div>`);
}

function cmdTheme(arg){
  const name = (arg || '').toLowerCase().trim();
  if (!name){
    print(`<div>current theme: <span class="c3">${THEMES[themeIdx]}</span> · available: ${THEMES.map(t=>`<span class="c2">${t}</span>`).join(', ')}</div>`);
    return;
  }
  const idx = THEMES.indexOf(name);
  if (idx === -1){
    print(`<div class="err">unknown theme "${escapeHtml(name)}". try: ${THEMES.join(', ')}</div>`);
    return;
  }
  setTheme(idx);
  print(`<div class="ok">theme set to ${name}</div>`);
}

function setTheme(idx){
  themeIdx = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
  applyBodyClass();
}

function applyBodyClass(){
  document.body.className = `theme-${THEMES[themeIdx]}${isLight ? ' light' : ''}`;
}

function cmdBanner(){
  print(`<pre class="banner">${BANNER_ASCII}</pre><div class="banner-compact">PARSHAV.DEV</div>`);
}

function cmdClear(){
  $output.innerHTML = '';
}

let cmdHistory = [];
let historyPos = -1;

function cmdHistoryList(){
  if (!cmdHistory.length){
    print(`<div class="dim">no history yet</div>`);
    return;
  }
  print(`<div>${cmdHistory.map((c,i)=>`<span class="dim">${i+1}</span>  ${escapeHtml(c)}`).join('<br>')}</div>`);
}

function cmdSudo(){
  print(`<div class="err">Permission denied: nice try. This terminal runs as user <span class="c3">parshav</span>, not root.</div>`);
}

function cmdEcho(arg){
  print(`<div>${escapeHtml(arg || '')}</div>`);
}

function cmdDate(){
  print(`<div>${new Date().toString()}</div>`);
}

function cmdResume(){
  print(`<div>No hosted resume link yet — email <a href="mailto:${DATA.email}">${DATA.email}</a> and I'll send one over.</div>`);
}

function cmdNeofetch(){
  const info = [
    [DATA.name, ''],
    ['-----------------', ''],
    ['OS', 'ParshOS (Terminal Portfolio)'],
    ['Role', DATA.tagline],
    ['Location', DATA.location],
    ['Languages', DATA.skills.Languages.join(', ')],
    ['Theme', THEMES[themeIdx]],
  ];
  const rows = info.map(([k,v]) => v ? `<div class="k">${escapeHtml(k)}</div><div class="v">${escapeHtml(v)}</div>` : `<div class="c3 bold" style="grid-column:1/3">${escapeHtml(k)}</div>`).join('');
  print(`<div class="help-grid">${rows}</div>`);
}

function cmdMode(){
  toggleMode();
  print(`<div class="ok">switched to ${isLight ? 'light' : 'dark'} mode</div>`);
}

function cmdExit(){
  print(`<div>There is no escape — but you can close the tab. 👋</div>`);
}

/* ============================================================
   Command dispatch
   ============================================================ */
const COMMANDS = {
  help: cmdHelp,
  about: cmdAbout,
  whoami: cmdWhoami,
  experience: cmdExperience,
  research: cmdResearch,
  skills: cmdSkills,
  projects: cmdProjects,
  ls: cmdProjects,
  contact: cmdContact,
  socials: cmdContact,
  open: cmdOpen,
  theme: cmdTheme,
  mode: cmdMode,
  banner: cmdBanner,
  clear: cmdClear,
  cls: cmdClear,
  history: cmdHistoryList,
  sudo: cmdSudo,
  echo: cmdEcho,
  date: cmdDate,
  resume: cmdResume,
  neofetch: cmdNeofetch,
  exit: cmdExit,
  quit: cmdExit,
};

function runCommand(raw){
  const trimmed = raw.trim();
  if (!trimmed) return;

  printEcho(trimmed);
  cmdHistory.push(trimmed);
  historyPos = cmdHistory.length;

  const [name, ...rest] = trimmed.split(/\s+/);
  const arg = rest.join(' ');
  const fn = COMMANDS[name.toLowerCase()];

  if (fn){
    fn(arg);
  } else {
    print(`<div class="err">command not found: ${escapeHtml(name)}</div><div class="dim">type 'help' for a list of commands</div>`);
  }
}

/* ============================================================
   Input handling
   ============================================================ */
$input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter'){
    const val = $input.value;
    $input.value = '';
    runCommand(val);
  } else if (e.key === 'ArrowUp'){
    e.preventDefault();
    if (cmdHistory.length){
      historyPos = Math.max(0, historyPos - 1);
      $input.value = cmdHistory[historyPos] || '';
      moveCaretToEnd();
    }
  } else if (e.key === 'ArrowDown'){
    e.preventDefault();
    if (cmdHistory.length){
      historyPos = Math.min(cmdHistory.length, historyPos + 1);
      $input.value = cmdHistory[historyPos] || '';
      moveCaretToEnd();
    }
  } else if (e.key === 'Tab'){
    e.preventDefault();
    const val = $input.value.trim().toLowerCase();
    if (!val) return;
    const match = Object.keys(COMMANDS).find(c => c.startsWith(val));
    if (match) $input.value = match;
  }
});

function moveCaretToEnd(){
  requestAnimationFrame(() => {
    $input.selectionStart = $input.selectionEnd = $input.value.length;
  });
}

/* click anywhere in the terminal body to focus input */
$body.addEventListener('click', () => $input.focus());
document.getElementById('term').addEventListener('click', (e) => {
  if (!e.target.closest('a') && !e.target.closest('button')) $input.focus();
});

/* inline-cmd buttons (help / about / projects shortcuts printed in output) */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.inline-cmd');
  if (btn){
    const c = btn.dataset.cmd;
    $input.value = '';
    runCommand(c);
    $input.focus();
  }
});

/* theme cycle button */
$themeBtn.addEventListener('click', () => {
  setTheme(themeIdx + 1);
  print(`<div class="ok">theme set to ${THEMES[themeIdx]}</div>`);
  $input.focus();
});

/* mobile: show a "tap to type" hint if input isn't focused */
let hintTimer = setTimeout(() => $tapHint.classList.add('show'), 1500);
$input.addEventListener('focus', () => { clearTimeout(hintTimer); $tapHint.classList.remove('show'); });

/* ============================================================
   GitHub-style view
   ============================================================ */
const LANG_COLORS = {
  JavaScript: 'var(--a3)',
  TypeScript: 'var(--a2)',
  Python: 'var(--a5)',
  'C++': 'var(--a1)',
  C: 'var(--a4)',
};

const GH_STATS = { repos: 19, followers: 2, following: 3 };

function renderGithubView(){
  document.getElementById('ghAvatar').textContent = DATA.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase();
  document.getElementById('ghName').textContent = DATA.name;
  document.getElementById('ghHandle').textContent = `@${DATA.handle}`;
  document.getElementById('ghBio').textContent = `${DATA.tagline} — Love Coding.`;

  document.getElementById('ghMeta').innerHTML = `
    <span>📍 ${escapeHtml(DATA.location)}</span>
    <span>✉️ <a href="mailto:${DATA.email}">${DATA.email}</a></span>
  `;

  document.getElementById('ghLinks').innerHTML = `
    <a href="${DATA.github}" target="_blank" rel="noopener">GitHub</a>
    <a href="${DATA.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
    <a href="mailto:${DATA.email}">Email</a>
    <a href="#" id="ghToTerminal">Open terminal view</a>
  `;

  document.getElementById('ghStats').innerHTML = `
    <div class="gh-stat"><span class="num">${GH_STATS.repos}</span><span class="lbl">repositories</span></div>
    <div class="gh-stat"><span class="num">${GH_STATS.followers}</span><span class="lbl">followers</span></div>
    <div class="gh-stat"><span class="num">${GH_STATS.following}</span><span class="lbl">following</span></div>
  `;

  document.getElementById('ghRepoGrid').innerHTML = DATA.projects.map(p => `
    <a class="gh-repo-card" href="${p.url}" target="_blank" rel="noopener">
      <div class="gh-repo-name">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 1 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.98 1.2.75.75 0 1 1-1.47.3A2.5 2.5 0 0 1 2 11.5v-9Z"/></svg>
        ${escapeHtml(p.name)}
      </div>
      <div class="gh-repo-desc">${escapeHtml(p.desc)}</div>
      <div class="gh-repo-foot">
        <span><span class="gh-lang-dot" style="background:${LANG_COLORS[p.lang] || 'var(--dim)'}"></span>${escapeHtml(p.lang)}</span>
        <span>${escapeHtml(p.tag)}</span>
      </div>
    </a>
  `).join('');

  document.getElementById('ghExperience').innerHTML =
    DATA.experience.map(e => `
      <div class="item">
        <div class="item-title">${escapeHtml(e.role)} · ${escapeHtml(e.org)}</div>
        <div class="item-sub">${escapeHtml(e.period)}</div>
        <div>${escapeHtml(e.blurb)}</div>
      </div>
    `).join('') +
    `<div class="item">
       <div class="item-title">${escapeHtml(DATA.research.title)}</div>
       <div class="item-sub">${escapeHtml(DATA.research.venue)}</div>
       <div>${escapeHtml(DATA.research.blurb)}</div>
       <div class="item-sub">${escapeHtml(DATA.research.coauthors)}</div>
     </div>`;

  document.getElementById('ghSkills').innerHTML = Object.entries(DATA.skills).map(([group, items], gi) => {
    const cls = `on${(gi % 5) + 1}`;
    return `<div class="item">
      <div class="item-title" style="font-size:12px;text-transform:uppercase;letter-spacing:.05em">${escapeHtml(group)}</div>
      <div class="pill-row">${items.map(s => `<span class="pill ${cls}">${escapeHtml(s)}</span>`).join('')}</div>
    </div>`;
  }).join('');
}

/* ============================================================
   View gating: chooser + lightning transition + switching
   ============================================================ */
const $chooser        = document.getElementById('chooser');
const $lightning       = document.getElementById('lightning');
const $terminalView    = document.getElementById('terminalView');
const $githubView      = document.getElementById('githubView');

let terminalBooted = false;
const VIEW_KEY = 'parshfolio-view';
const MODE_KEY = 'parshfolio-mode';

function safeGet(key){ try{ return localStorage.getItem(key); } catch(e){ return null; } }
function safeSet(key, val){ try{ localStorage.setItem(key, val); } catch(e){ /* ignore */ } }

function showView(name){
  $terminalView.classList.toggle('hidden', name !== 'terminal');
  $githubView.classList.toggle('hidden', name !== 'github');
  if (name === 'terminal'){
    if (!terminalBooted){ terminalBooted = true; boot(); }
    setTimeout(() => $input.focus(), 50);
  } else {
    renderGithubView();
  }
}

function playLightning(onMid){
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced){
    onMid();
    return;
  }
  $lightning.classList.add('active');
  setTimeout(onMid, 380);
  setTimeout(() => $lightning.classList.remove('active'), 780);
}

function chooseView(name){
  $chooser.classList.add('hidden');
  playLightning(() => {
    showView(name);
    safeSet(VIEW_KEY, name);
  });
}

document.getElementById('choiceGithub').addEventListener('click', () => chooseView('github'));
document.getElementById('choiceTerminal').addEventListener('click', () => chooseView('terminal'));
document.getElementById('chooserSkip').addEventListener('click', () => {
  chooseView(Math.random() < 0.5 ? 'github' : 'terminal');
});

function switchView(){
  const current = !$terminalView.classList.contains('hidden') ? 'terminal' : 'github';
  const next = current === 'terminal' ? 'github' : 'terminal';
  playLightning(() => {
    showView(next);
    safeSet(VIEW_KEY, next);
  });
}

['switchToGithub', 'switchToGithub2', 'switchToTerminal', 'switchToTerminal2'].forEach(id => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', switchView);
});

function toggleMode(){
  isLight = !isLight;
  applyBodyClass();
  safeSet(MODE_KEY, isLight ? 'light' : 'dark');
  document.querySelectorAll('#modeBtn, #modeBtn2').forEach(b => b.textContent = isLight ? '☀' : '☾');
}

['modeBtn', 'modeBtn2'].forEach(id => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', toggleMode);
});

document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'ghToTerminal'){
    e.preventDefault();
    switchView();
  }
});

/* ============================================================
   Init
   ============================================================ */
isLight = safeGet(MODE_KEY) === 'light';
document.querySelectorAll('#modeBtn, #modeBtn2').forEach(b => b.textContent = isLight ? '☀' : '☾');
setTheme(0);

const savedView = safeGet(VIEW_KEY);
if (savedView === 'terminal' || savedView === 'github'){
  $chooser.classList.add('hidden');
  showView(savedView);
}
/* else: chooser stays visible; views remain hidden until a choice is made */