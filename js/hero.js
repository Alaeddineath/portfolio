// Hero panel: cycles through a few things I've built (AI, web, mobile).
// For each one, the description is typed, the stack shows up, then a short
// sample of code is written. The code is a simplified sketch, not the repo.
{
const C = { AI: '#00d27a', Web: '#5ab0ff', Mobile: '#ffb547' };

const samples = [
  {
    kind: 'AI', name: 'Dzeloq',
    line: 'Translate Algerian Darija into Modern Standard Arabic',
    tags: ['PyTorch', 'NLLB-200', 'M2M100'],
    code: 'model = AutoModelForSeq2SeqLM.from_pretrained(checkpoint)\nbatch = tokenizer(darija, return_tensors="pt", padding=True)\nmsa = model.generate(**batch, max_new_tokens=128)'
  },
  {
    kind: 'Web', name: 'DevKnife',
    line: 'Twelve developer tools in one browser tab that works offline',
    tags: ['JavaScript', 'HTML', 'CSS'],
    code: 'const tools = { json, diff, jwt, regex, cron, hash };\npalette.on("pick", id => open(tools[id]));\npaste.on("text", text => open(guessTool(text)));'
  },
  {
    kind: 'Mobile', name: 'Dawini',
    line: 'Medicine reminders for older patients, even offline',
    tags: ['Flutter', 'Dart'],
    code: 'await reminders.schedule(\n  medicine: dose.name,\n  at: dose.time,\n  repeat: RepeatInterval.daily,\n);'
  }
];

const q = document.querySelector('.ner-query');
const ents = document.querySelector('.ner-ents');
const code = document.querySelector('.ner-mdx code');
const kind = document.querySelector('.ner-bar b');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const chip = (s, t) => `<i></i>${esc(t)}`;

function head(s) {
  if (!kind) return;
  kind.innerHTML = `<span class="kind" style="--c:${C[s.kind]}">${s.kind}</span> ${esc(s.name)}`;
}

function showStatic(s) {
  head(s);
  q.textContent = s.line;
  ents.innerHTML = s.tags.map(t => `<li style="--c:${C[s.kind]}">${chip(s, t)}</li>`).join('');
  code.textContent = s.code;
}

async function play(s) {
  head(s);
  ents.innerHTML = '';
  code.textContent = '';
  for (let i = 0; i <= s.line.length; i++) {
    q.innerHTML = esc(s.line.slice(0, i)) + '<span class="caret"></span>';
    await sleep(34);
  }
  await sleep(300);
  q.textContent = s.line;
  for (const t of s.tags) {
    const li = document.createElement('li');
    li.style.setProperty('--c', C[s.kind]);
    li.innerHTML = chip(s, t);
    li.className = 'pop';
    ents.appendChild(li);
    await sleep(240);
  }
  await sleep(250);
  for (let i = 0; i <= s.code.length; i += 3) { code.textContent = s.code.slice(0, i); await sleep(16); }
  code.textContent = s.code;
  await sleep(3200);
}

if (q && ents && code) {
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
