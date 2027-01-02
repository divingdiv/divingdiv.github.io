// Render the overview and archive from the same set of dated records.
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const byDate = (a, b) => b.date.localeCompare(a.date);
const stamp = (item, length=7) => `<time datetime="${item.date}">${item.date.slice(0,length).replaceAll('-', '.')}</time>`;
const link = (url, label) => {
  if (!/^(https:\/\/|#)/.test(url)) throw Error('Expected an https URL or a section link: ' + url);
  return `<a href="${escape(url)}">${escape(label)}</a>`;
};

function validate(entries) {
  const ids = new Set();
  for (const entry of entries) {
    const {id, date, title, type, authors} = entry;
    if (!id || !/^[a-z][a-z0-9-]*$/.test(id) || ids.has(id)) throw Error('Invalid or repeated research id: ' + id);
    ids.add(id);
    if (!title || !['update','paper','writing','talk','poster'].includes(type)) throw Error('Check the title and type of ' + id);
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(date) || !Number.isFinite(Date.parse(date)) ||
        !new Date(date).toISOString().startsWith(date)) throw Error('Check the date of ' + id);
    if (type==='paper' && (!Array.isArray(authors) || !authors.length)) throw Error('Missing authors for ' + id);
    link(entry.url, title);
  }
}

const list = (heading, rows) => rows.length ? `<div><h2>${heading}</h2><ul>${rows.map(r=>`<li>${r}</li>`).join('')}</ul></div>` : '';
const short = item => item.short || item.title;
const deepLink = item => item.type === 'update' ? item.url : '#entry-' + item.id;
const recent = item => `${stamp(item)} ${link(deepLink(item),short(item))}`;
const compact = item => `${stamp(item,4)} ${link(deepLink(item),short(item))} <span>${escape(item.venue || '')}</span>`;

function citation(paper) {
  const year = paper.date.slice(0,4);
  const fields = {
    title: paper.title, author: paper.authors.join(' and '),
    journal: paper.venue, year, publisher:paper.publisher, volume:paper.volume, number:paper.number,
    pages:paper.pages, doi:paper.doi, url:paper.doi ? 'https://doi.org/'+paper.doi : paper.url
  };
  const bib = Object.entries(fields).filter(([,value])=>value)
    .map(([key,value])=>`  ${key} = {${value}}`).join(',\n');
  return `@${paper.bibType || 'article'}{${paper.bibKey || paper.id + year},\n${bib}\n}`;
}

function article(item) {
  const {title, url, type, venue, summary, authors} = item;
  const paper = type==='paper';
  const tag = type==='poster' ? 'Poster' : type==='talk' ? 'Talk' : '';
  const resources = {report:'Report PDF', pdf:'PDF', slides:'Slides', code:'Code', source:'Source', video:'Video', project:'Project'};
  const links = Object.entries(resources).filter(([key])=>item[key]).map(([key,label])=>link(item[key],label));
  if (paper && item.doi) links.push(link('https://doi.org/'+item.doi,'DOI'));
  if (item.poster) {
    if (!/^[a-z0-9-]+$/.test(item.poster)) throw Error('Invalid local poster name');
    links.unshift(`<a href="posters/${item.poster}.pdf">Poster PDF</a>`);
  }
  if (tag) links.unshift(link(url, item.listing || (type==='poster' ? 'Abstract' : 'Event')));
  return `<article class="record" id="entry-${item.id}">
    <div class="record-meta">${stamp(item,10)}${tag ? ' · '+tag : ''}${venue ? ' · '+escape(venue) : ''}</div>
    <h3>${link(url,title)}</h3>
    ${authors ? `<p class="authors">${authors.map(author => author==='Divyansh Goyal' ? '<strong>Divyansh Goyal</strong>' : escape(author)).join(', ')}</p>` : ''}
    ${type==='writing' && summary ? `<p>${escape(summary)}</p>` : ''}
    ${links.length || paper || (summary && type!=='writing') ? `<div class="record-links">
      ${links.join(' ')}
      ${summary && type!=='writing' ? `<details><summary>Summary</summary><p>${escape(summary)}</p></details>` : ''}
      ${paper ? `<details><summary>BibTeX</summary><pre tabindex="0"><code>${escape(citation(item))}</code></pre></details>` : ''}
    </div>` : ''}
  </article>`;
}

export function research({policy, entries}, notes) {
  validate(entries);
  const sorted = [...entries].sort(byDate);
  const papers = sorted.filter(x=>x.type==='paper');
  const talks = sorted.filter(x=>x.type==='talk' || x.type==='poster');
  const writing = sorted.filter(x=>x.type==='writing');
  const updates = [...sorted, ...notes].sort(byDate);
  const older = updates.slice(5).map(item=>`<li>${recent(item)}</li>`).join('');
  const history = older ? `<details class="earlier"><summary>Earlier checkpoints</summary><ul>${older}</ul></details>` : '';
  const groups = [
    ['publications','Publications',papers],
    ['talks','Talks & posters',talks],
    ['writing','Writing',[...writing, ...notes].sort(byDate)]
  ].filter(([, , rows])=>rows.length);
  const policyRows = policy.map(item=>`${link(item.url,item.title)} <span>${escape(item.description)}</span>`);
  const overview = `<div class="overview">
    ${list('Current policy',policyRows)}
    <div>${list('Recent checkpoints', updates.slice(0,5).map(recent))}${history}</div>
    <div>${list('Talks &amp; posters',talks.slice(0,2).map(compact))}${list('Papers',papers.slice(0,2).map(compact))}</div>
  </div>`;
  const archive = groups.map(([id,heading,rows])=>`<section id="${id}">
    <h2>${escape(heading)}</h2>
    ${rows.map(item=>item.type==='note' ? `<article class="record note" id="entry-${item.id}">${stamp(item,10)}${item.html}</article>` : article(item)).join('\n')}
  </section>`).join('\n');
  const index = groups.map(([id,heading])=>link('#'+id,heading)).join('');
  return {overview, archive:archive.replace(/^[ \t]+\n/gm,''), index};
}
