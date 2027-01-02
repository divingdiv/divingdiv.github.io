import {research} from './research.mjs';
import {timeline} from './timeline.mjs';
import {layout} from './docs/layout.mjs';
import {copyFileSync} from 'node:fs';
copyFileSync('node_modules/marked/lib/marked.esm.js','docs/marked.mjs');
copyFileSync('node_modules/dompurify/dist/purify.es.mjs','docs/purify.mjs');
copyFileSync('node_modules/marked/LICENSE','docs/marked.txt');
copyFileSync('node_modules/dompurify/LICENSE','docs/dompurify.txt');
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { marked } from 'marked';
import clean from 'sanitize-html';
const read = p => readFileSync(p, 'utf8').trim();
const render = md => clean(marked.parse(md), {
  allowedTags: [...clean.defaults.allowedTags,'img'],
  allowedSchemes:['https','http','mailto'],
  allowedAttributes:{a:['href','title'], img:['src','alt','title']},
  transformTags: Object.fromEntries(['a','img'].map(tag=>[tag,(tagName,attribs)=>{
    const key=tag==='img'?'src':'href', path=attribs[key];
    if(path && !path.startsWith('#')) {
      const root=tag==='img'?'https://raw.githubusercontent.com/divingdiv/divingdiv/main/':'https://github.com/divingdiv/divingdiv/blob/main/';
      try { attribs[key]=new URL(path,root).href; } catch {delete attribs[key]}
    }
    return {tagName,attribs};
  }]))
});
const profile = read('profile.md');
if (!profile) throw Error('Empty profile');
const notes = readdirSync('notes').filter(n=>n.endsWith('.md')).map(file=>{
  const date = file.slice(0,10);
  if (!/^\d{4}-\d{2}-\d{2}/.test(date) || !Number.isFinite(Date.parse(date)) ||
      !new Date(date).toISOString().startsWith(date)) throw Error('Expected a dated note: '+file);
  const md = read('notes/'+file);
  const title = md.split('\n')[0].replace(/^#+\s*/,'').trim();
  const id = 'note-'+file.slice(0,-3).replace(/[^a-z0-9-]/gi,'-');
  const html = render(md.replace(/^#+\s+/,'### '));
  return {type:'note',id,date,title,html};
});
const data = {
  ...layout(profile,render),
  ...research(JSON.parse(read('research.json')),notes),
  experience: timeline()
};
const html = read('template.html').replace(/{{(\w+)}}/g, (_,key) => {
  if (!Object.hasOwn(data,key)) throw Error('Unknown template field: '+key);
  return data[key];
});
writeFileSync('docs/index.html', html);
