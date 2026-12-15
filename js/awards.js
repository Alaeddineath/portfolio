// Awards and talks. To add a photo, drop it in assets/awards/ and set `photo`.
{
const podium = [
  { rank: '1st', event: 'DataHack 3.0', by: 'Club Scientifique de l\'ESI', when: 'Feb 2026',
    text: 'Solved seven data science challenges in a national datathon.', photo: 'assets/awards/datahack-3.jpg' },
  { rank: '2nd', event: 'HAICK25 AI Datathon', by: 'ESI Algiers', when: 'Jun 2025',
    text: 'A three-day applied machine learning challenge.', photo: 'assets/awards/haick-2025.jpg' },
  { rank: '3rd', event: 'National AI Hackathon', by: 'El Bayadh University', when: 'Nov 2025',
    text: 'A national hackathon on applied artificial intelligence.', photo: ['assets/awards/el-bayadh-team.jpg', 'assets/awards/el-bayadh-ceremony.jpg'] }
];
const more = [
  ['5th place', 'Forsatic AI Competition', '2025'],
  ['Top 5 finalist', 'Mathurance Hackathon: interpretable ML and DL for technical-reserve prediction', 'Feb 2025'],
  ['Finalist', 'Mathix Applied Math and AI Challenge', 'Apr 2025']
];
const talks = [
  { when: '2026', title: 'Mentor at HAICK 2026', where: 'HAICK AI hackathon',
    text: 'Back at HAICK a year after placing 2nd, this time on the other side of the table, mentoring the teams competing.', photo: 'assets/awards/haick-2026-mentor.jpg' },
  { when: 'Dec 2025', title: 'The end-to-end deep learning workflow', where: 'AI DataCamp, School of AI, ESI Algiers',
    text: 'Lecture and hands-on workshop: data preparation, choosing an architecture, training fundamentals, spotting overfitting and picking the right metrics.', photo: null },
  { when: 'Apr 2023', title: 'C++ fundamentals, live', where: 'Bits and Bytes, SCN Ngaous, Batna',
    text: 'Live coding and Q&A for a university audience.', photo: null }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// `photo` can be one path or a list; two photos crossfade.
const pic = (p, alt, label) => {
  if (!p) return `<div class="pic pic-empty" aria-hidden="true"><span>${esc(label)}</span></div>`;
  const list = [].concat(p);
  return `<div class="pic${list.length > 1 ? ' pic-duo' : ''}">${list.map((src, i) =>
    `<img src="${esc(src)}" alt="${i ? '' : esc(alt)}" loading="lazy">`).join('')}</div>`;
};

const pod = document.querySelector('.podium');
if (pod) pod.innerHTML = podium.map(a => `
  <article class="award reveal">
    ${pic(a.photo, `${a.event}, ${a.when}`, a.rank)}
    <div class="award-body">
      <p class="rank">${esc(a.rank)} place</p>
      <h3>${esc(a.event)}</h3>
      <p class="where">${esc(a.by)} · ${esc(a.when)}</p>
      <p>${esc(a.text)}</p>
    </div>
  </article>`).join('');

const list = document.querySelector('.award-list');
if (list) list.innerHTML = more.map(([r, e, w]) => `<li class="reveal"><b>${esc(r)}</b><span>${esc(e)}</span><em>${esc(w)}</em></li>`).join('');

const tk = document.querySelector('.talk-list');
if (tk) tk.innerHTML = talks.map(t => `
  <article class="talk reveal${t.photo ? ' has-pic' : ''}">
    ${t.photo ? pic(t.photo, t.title, '') : ''}
    <p class="when">${esc(t.when)}</p>
    <div><h3>${esc(t.title)}</h3><p class="where">${esc(t.where)}</p><p>${esc(t.text)}</p></div>
  </article>`).join('');
}
