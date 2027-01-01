export function layout(profile,notes,render){
const [intro,...sections]=profile.split(/^## /m);
const nav=[], body=[];
const add=(id,name,html)=>{
  nav.push('<a href="#'+id+'">'+name+'</a>');
  body.push('<section id="'+id+'">'+html+'</section>');
};
if(notes) add('notes','Notes','<h2>Notes</h2>'+notes);
for (const section of sections) {
  const [title,...lines]=section.split('\n');
  if(title.trim()==='Research questions'){
    add('questions','Research','<h2>Research questions</h2>'+render(lines.join('\n')));
  } else if(title.trim()==='Previously:' && lines[0]?.trim()==='Scientific computing in Julia.'){
    const projects=lines.slice(1).join('\n').split(/\n\s*\n/).map(part=>{
      const art = [['Medical imaging','voxels'],['Machine learning','network'],['Particle physics','tracks']].find(([key])=>part.startsWith('**'+key));
      if(!art) return render(part);
      return '<article class="project"><img width="220" height="140" loading="lazy" alt="" src="art/'+art[1]+'.svg"><div>'+render(part)+'</div></article>';
    }).join('');
    add('software','Software','<h2>Scientific computing in Julia</h2>'+projects);
  } else body.push('<section>'+render('## '+section)+'</section>');
}
const bio=intro.replace(/^I currently work at Symbolic Mind\.\s*\n(?=I’m building .*Symbolic Mind)/,'').replace(/ +\n/g,' ').replace(' My current focus','\n\nMy current focus');
return {nav:nav.join(''),bio:render(bio),work:body.join('\n')};
}
