import {marked} from './marked.mjs';
import sanitize from './purify.mjs';
import {layout} from './layout.mjs';
function render(md) {
  const node = sanitize.sanitize(marked.parse(md), {
    RETURN_DOM:true, USE_PROFILES:{html:true}, SANITIZE_NAMED_PROPS:true,
    FORBID_TAGS:['style','form','input','button','video','audio','iframe','template'],
    FORBID_ATTR:['style','srcset','class','id','name']
  });
  for (const el of node.querySelectorAll('img[src],a[href]')) {
    const key = el.tagName==='IMG'?'src':'href';
    const path = el.getAttribute(key);
    if (path.startsWith('#')) continue;
    const root=key==='src'?'https://raw.githubusercontent.com/divingdiv/divingdiv/main/':'https://github.com/divingdiv/divingdiv/blob/main/';
    const url = new URL(path,root);
    if (['https:','http:','mailto:'].includes(url.protocol)) el.setAttribute(key,url.href);
    else el.removeAttribute(key);
  }
  return node.innerHTML;
}
async function update() {
  const result=await fetch('https://raw.githubusercontent.com/divingdiv/divingdiv/main/README.md',{credentials:'omit',signal:AbortSignal.timeout(7000)});
  if (!result.ok) return;
  const md=(await result.text()).trim();
  if (!md) return;
  const work=document.querySelector('#work');
  const data=layout(md,decodeURIComponent(work.dataset.notes),render);
  document.querySelector('#bio').innerHTML=data.bio;
  document.querySelector('#links').innerHTML=data.nav;
  work.innerHTML=data.work;
  document.documentElement.dataset.profile='live';
}
if(location.protocol!=='file:') update().catch(()=>console.info('Using the published profile.'));
