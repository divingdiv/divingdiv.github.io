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
const notes = readdirSync('notes').filter(n=>n.endsWith('.md')).sort().reverse()
  .map(n=>'<article>'+render(read('notes/'+n))+'</article>').join('');
const data = {...layout(profile, notes, render), experience: timeline(), notes: encodeURIComponent(notes)};
const html = read('template.html').replace(/{{(nav|bio|experience|work|notes)}}/g, (_,key) => data[key]);
writeFileSync('docs/index.html', html);
