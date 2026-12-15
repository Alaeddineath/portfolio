// Hero illustration: a French question is typed, its entities light up,
// and a cube query is written from them. Sample questions only.
{
const C = { measure: '#00d27a', origin: '#5ab0ff', dest: '#ffb547', time: '#ff7ac6', agg: '#b79bff' };
const label = { measure: 'Measure', origin: 'Origin city', dest: 'Destination city', time: 'Period', agg: 'Breakdown' };

const samples = [
  {
    parts: [['Chiffre d\'affaires', 'measure'], [' des vols '], ['Alger', 'origin'], [' vers '], ['Paris', 'dest'], [' en '], ['mars 2025', 'time']],
    mdx: 'SELECT [Measures].[Revenue] ON 0\nFROM [Flights]\nWHERE ( [Origin].[City].[Alger],\n        [Destination].[City].[Paris],\n        [Time].[Month].[2025-03] )'
  },
  {
    parts: [['Nombre de passagers', 'measure'], [' '], ['par mois', 'agg'], [' depuis '], ['Oran', 'origin'], [' en '], ['2024', 'time']],
    mdx: 'SELECT [Measures].[Passengers] ON 0,\n       [Time].[Month].Members ON 1\nFROM [Flights]\nWHERE ( [Origin].[City].[Oran],\n        [Time].[Year].[2024] )'
  },
  {
    parts: [['Taux de remplissage', 'measure'], [' des vols vers '], ['Istanbul', 'dest'], [' '], ['par trimestre', 'agg']],
    mdx: 'SELECT [Measures].[Load Factor] ON 0,\n       [Time].[Quarter].Members ON 1\nFROM [Flights]\nWHERE ( [Destination].[City].[Istanbul] )'
  }
];

const q = document.querySelector('.ner-query');
const ents = document.querySelector('.ner-ents');
const mdx = document.querySelector('.ner-mdx code');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));

function paint(s, typed, lit) {
  // typed: number of characters shown; lit: whether entities are highlighted
  let left = typed, html = '';
  for (const [text, type] of s.parts) {
    if (left <= 0) break;
    const shown = esc(text.slice(0, left));
    left -= text.length;
    html += type ? `<span class="tok${lit ? ' on' : ''}" style="--c:${C[type]}">${shown}</span>` : shown;
  }
  q.innerHTML = html + (lit ? '' : '<span class="caret"></span>');
}

function showStatic(s) {
  paint(s, 1e9, true);
  ents.innerHTML = s.parts.filter(p => p[1]).map(([t, k]) => `<li style="--c:${C[k]}"><i></i>${esc(t)}<em>${label[k]}</em></li>`).join('');
  mdx.textContent = s.mdx;
}

async function play(s) {
  const total = s.parts.reduce((n, p) => n + p[0].length, 0);
  ents.innerHTML = '';
  mdx.textContent = '';
  for (let i = 0; i <= total; i++) { paint(s, i, false); await sleep(38); }
  await sleep(350);
  paint(s, total, true);
  for (const [t, k] of s.parts.filter(p => p[1])) {
    const li = document.createElement('li');
    li.style.setProperty('--c', C[k]);
    li.innerHTML = `<i></i>${esc(t)}<em>${label[k]}</em>`;
    li.className = 'pop';
    ents.appendChild(li);
    await sleep(260);
  }
  await sleep(250);
  for (let i = 0; i <= s.mdx.length; i += 3) { mdx.textContent = s.mdx.slice(0, i); await sleep(16); }
  mdx.textContent = s.mdx;
  await sleep(3200);
}

if (q && ents && mdx) {
  showStatic(samples[0]);
  if (!reduce) {
    let i = 1, visible = true;
    new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(q);
    (async () => {
      await sleep(4200);
      while (true) {
        if (visible && !document.hidden) { await play(samples[i % samples.length]); i++; }
        else await sleep(500);
      }
    })();
  }
}
}
