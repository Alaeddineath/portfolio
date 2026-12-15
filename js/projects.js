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
  translate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h8M8 3v2M6 5c0 4 2.5 7 5 8M10 5c-.5 3-2.5 6-6 8"/><path d="m13 21 4-10 4 10M14.5 17.5h5"/></svg>',
  game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M17 5h4v4h-4zM19 13v2M19 18v.01"/></svg>',
  tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8-1.3-1.3a4 4 0 0 1-5-5L13 2z"/><path d="m3 21 6-6"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/><path d="M7 13h6M7 16h4"/></svg>',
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
    repo: 'Dzeloq', name: 'Dzeloq', cat: 'ai', icon: 'translate',
    meta: 'PyTorch · 2024',
    text: 'Translates Algerian Darija into Modern Standard Arabic. NLLB-200 and M2M100 fine-tuned on 149k+ sentence pairs I gathered and cleaned, ahead of GPT-3.5 and Gemma 2 on dialect-specific tests.',
    tags: ['NLLB-200', 'M2M100', 'Hugging Face']
  },
  {
    repo: 'ReInforcement_Learning_Project', name: 'Social Deduction Game AI', cat: 'ai', icon: 'game',
    meta: 'Python · 2025',
    text: 'DQN agents that play a social-deduction game, helped by a local LLM that reads clues in natural language. 100% clue accuracy and 86% voting accuracy in simulated rounds.',
    tags: ['DQN', 'Local LLM', 'Multi-agent']
  },
  {
    repo: 'Power-Plant-Energy-Output-Prediction', name: 'Energy Output Prediction', cat: 'ai', icon: 'bolt',
    meta: 'Jupyter',
    text: 'Several machine learning models compared to predict the energy output of a combined-cycle power plant from real environmental and operating data.',
    tags: ['Machine learning', 'Regression', 'Jupyter']
  },
  {
    repo: 'devknife', name: 'DevKnife', cat: 'apps', icon: 'tool',
    meta: 'JavaScript · 2026',
    text: 'Twelve everyday developer tools in one fast, private, offline tab: JSON, diff, JWT, regex, encoders, timestamps, cron, hashes, UUIDs and colours, with a command palette and smart paste.',
    tags: ['Vanilla JS', 'Offline', 'EN · FR · AR']
  },
  {
    repo: 'memora', name: 'Memora', cat: 'apps', icon: 'cards',
    meta: 'JavaScript · 2026',
    text: 'Spaced-repetition flashcards that live in your browser, scheduled with SM-2, with study stats and import and export. No account needed.',
    tags: ['SM-2', 'Offline', 'EN · FR · AR']
  },
  {
    repo: 'streakly', name: 'Streakly', cat: 'apps', icon: 'flame',
    meta: 'JavaScript · 2026',
    text: 'An offline habit tracker with streaks and a calendar heatmap. Your data stays in your browser.',
    tags: ['Vanilla JS', 'Offline', 'EN · FR · AR']
  },
  {
    repo: 'evensplit', name: 'EvenSplit', cat: 'apps', icon: 'split',
    meta: 'JavaScript · 2026',
    text: 'Split trip or flat costs fairly and settle up in the fewest transfers, exact to the cent. Works offline.',
    tags: ['Vanilla JS', 'Algorithms', 'EN · FR · AR']
  },
  {
    repo: 'Dawini_Mobile_App', name: 'Dawini', cat: 'apps', icon: 'pill',
    meta: 'Flutter · 2023',
    text: 'A medication-adherence app for older patients and their caregivers, with reminder scheduling, secure local storage and offline support.',
    tags: ['Flutter', 'Kotlin', 'Offline']
  },
  {
    repo: 'khademni', name: 'Khademni', cat: 'apps', icon: 'briefcase',
    meta: 'PHP · team',
    text: 'A job platform for the Algerian market. Employers post offers, workers show their skills, and anyone can hire help for a task.',
    tags: ['PHP', 'Bootstrap', 'JavaScript']
  },
  {
    repo: 'ai-search-algorithms-toolbox', name: 'AI Search Toolbox', cat: 'cs', icon: 'graph',
    meta: 'Python · 2023',
    text: 'BFS, DFS, UCS, A*, depth-limited and bidirectional search, plus a genetic algorithm with its own GUI. Built by a team of five as a teaching reference.',
    tags: ['Python', 'Tkinter', 'Search']
  },
  {
    repo: 'Intensive_Care_Unit_Management_System', name: 'ICU Management System', cat: 'cs', icon: 'pulse',
    meta: 'C++ · team lead',
    text: 'An intensive care unit simulator that handles patient records with AVL and binary search trees, with a benchmark comparing the two.',
    tags: ['C++', 'AVL tree', 'BST']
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
