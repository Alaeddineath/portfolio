// Project data is embedded so the site works on GitHub Pages with no API calls.
// To update: edit this list and push.
{
const GH = 'https://github.com/Alaeddineath/';

const icons = {
  brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4a3 3 0 0 0-3 3v.2A3 3 0 0 0 4 10a3 3 0 0 0 1 2.2A3 3 0 0 0 6 17a3 3 0 0 0 3 3V4Z"/><path d="M15 4a3 3 0 0 1 3 3v.2A3 3 0 0 1 20 10a3 3 0 0 1-1 2.2A3 3 0 0 1 18 17a3 3 0 0 1-3 3V4Z"/></svg>',
  pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="m9.5 8.5 5 7"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/></svg>',
  graph: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8.3M18 8l-5 8.3"/></svg>',
  pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6Z"/></svg>',
  split: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 12l6.4 6.4"/></svg>'
};

const projects = [
  {
    repo: 'french-olap-ner-benchmark', name: 'French OLAP NER Benchmark', cat: 'ai', icon: 'brain', wide: true,
    meta: 'Python · 2026',
    text: 'Code for my ENSIA master paper. CRF, BiLSTM-CRF, CamemBERT, XLM-RoBERTa and a few-shot LLM compared on 48,701 French airline cube queries, with leak-free splits and bootstrap confidence intervals.',
    tags: ['Transformers', 'CRF', 'LLMs', 'seqeval']
  },
  {
    repo: 'Dawini_Mobile_App', name: 'Dawini', cat: 'apps', icon: 'pill',
    meta: 'Flutter · team',
    text: 'A medication companion that reminds patients, and older people above all, to take the right dose at the right time, and keeps caregivers in the loop.',
    tags: ['Flutter', 'Dart', 'Offline']
  },
  {
    repo: 'khademni', name: 'Khademni', cat: 'apps', icon: 'briefcase',
    meta: 'PHP · team',
    text: 'A job platform for Algerians. Employers post offers, workers show their skills, and anyone can hire help for a task.',
    tags: ['PHP', 'Bootstrap', 'JavaScript']
  },
  {
    repo: 'Power-Plant-Energy-Output-Prediction', name: 'Power Plant Output', cat: 'ai', icon: 'bolt',
    meta: 'Jupyter',
    text: 'Several machine learning models compared to predict the energy output of a combined-cycle power plant from real environmental and operating data.',
    tags: ['Machine learning', 'Regression', 'Jupyter']
  },
  {
    repo: 'ai-search-algorithms-toolbox', name: 'AI Search Toolbox', cat: 'cs', icon: 'graph',
    meta: 'Python · team',
    text: 'BFS, DFS, UCS, A*, depth-limited and bidirectional search, plus a genetic algorithm with its own GUI. Built for learning and teaching.',
    tags: ['Python', 'Tkinter', 'Search']
  },
  {
    repo: 'Intensive_Care_Unit_Management_System', name: 'ICU Management System', cat: 'cs', icon: 'pulse',
    meta: 'C++',
    text: 'An intensive care unit simulator that handles patient records with AVL and binary search trees, with a report comparing their performance.',
    tags: ['C++', 'AVL tree', 'BST']
  },
  {
    repo: 'streakly', name: 'Streakly', cat: 'apps', icon: 'flame',
    meta: 'JavaScript · 2026',
    text: 'An offline habit tracker with streaks and a calendar heatmap. Your data stays in your browser. English, French and Arabic.',
    tags: ['Vanilla JS', 'Offline', 'i18n']
  },
  {
    repo: 'evensplit', name: 'EvenSplit', cat: 'apps', icon: 'split',
    meta: 'JavaScript · 2026',
    text: 'Split trip or flat costs fairly and settle up in the fewest transfers, exact to the cent. Works offline, in three languages.',
    tags: ['Vanilla JS', 'Algorithms', 'i18n']
  }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const cards = document.getElementById('cards');
if (cards) {
  cards.innerHTML = projects.map(p => `
    <a class="card${p.wide ? ' wide' : ''}" data-cat="${p.cat}" href="${GH + p.repo}" rel="noopener">
      <div class="card-top"><span class="card-ico">${icons[p.icon]}</span><span class="meta">${esc(p.meta)}</span></div>
      <span class="go" aria-hidden="true">↗</span>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.text)}</p>
      <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    </a>`).join('');

  // Filters
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.f;
    chips.forEach(c => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
    cards.querySelectorAll('.card').forEach(card => { card.hidden = f !== 'all' && card.dataset.cat !== f; });
    document.dispatchEvent(new CustomEvent('cards:filtered'));
  }));

  // Spotlight that follows the pointer
  cards.addEventListener('pointermove', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
}

// The 8 stages of the Air Algérie assistant (from my dissertation)
const steps = [
  ['Reformulate and classify', 'Gemma rewrites the question and detects the intent'],
  ['Tag entities', 'Fine-tuned XLM-RoBERTa over 51 domain labels'],
  ['Enhance with the lexicon', 'Domain vocabulary fills what the tagger misses'],
  ['Link measures', 'multilingual-e5 retrieval with a calibrated confidence gate'],
  ['Assign roles', 'Gemma decides measure, group-by or filter'],
  ['Link dimensions', 'Five tiers, with a fuzzy fallback'],
  ['Assemble MDX', 'Templates filled from the catalog\'s unique names'],
  ['Run and reply', 'Executed on premise, answer streamed back in French']
];
const pipe = document.querySelector('.pipe-steps');
if (pipe) pipe.innerHTML = steps.map(([t, d], i) => `<li class="lit"><i>${i + 1}</i><div><b>${t}</b><span>${d}</span></div></li>`).join('');

// F1 chart rows (numbers from the paper's README)
const f1 = [
  ['XLM-RoBERTa-base', 0.969],
  ['CamemBERT-base', 0.966],
  ['BiLSTM + CharCNN + CRF', 0.964],
  ['CRF', 0.922],
  ['Qwen2.5-7B few-shot', 0.204, 'llm']
];
const rows = document.querySelector('.f1-rows');
if (rows) {
  rows.innerHTML = f1.map(([n, v, k]) => `
    <div class="f1-row${k ? ' ' + k : ''}"><span>${n}</span><span class="bar"><i style="--w:${v * 100}%"></i></span><b>${v.toFixed(3)}</b></div>`).join('');
}
}
