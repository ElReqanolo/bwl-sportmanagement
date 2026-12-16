// Erzeugt die Quellen für Gemini Notebook / NotebookLM aus den Inhalten der Seite:
//   node notebooklm/export.js   → notebooklm/quellen/<themen-id>.md und <fach>_gesamt.md
// Nach jeder inhaltlichen Änderung an bwl.js oder marketing.js neu ausführen.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const root=path.join(__dirname,'..'),out=path.join(__dirname,'quellen');fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+root+'/index.html');
  const data=await p.evaluate(()=>{const d=document.createElement('div');document.body.appendChild(d);
    const txt=h=>{d.innerHTML=h;d.querySelectorAll('details').forEach(x=>x.open=true);d.querySelectorAll('summary').forEach(x=>x.replaceWith('\nMusterlösung: '));d.querySelectorAll('h3').forEach(x=>x.prepend('\n### '));d.querySelectorAll('li').forEach(x=>x.prepend('- '));d.querySelectorAll('tr').forEach(x=>{[...x.cells].forEach((c,i)=>{if(i)c.prepend(' | ')});x.append('\n')});d.querySelectorAll('br').forEach(x=>x.replaceWith('\n'));
      d.querySelectorAll('svg').forEach(x=>x.replaceWith('[Grafik: '+(x.getAttribute('aria-label')||'')+']'));return d.innerText.replace(/\n{3,}/g,'\n\n').trim()};
    return Object.entries(SUBJ).map(([k,f])=>({k,name:f.name,topics:f.topics().map(t=>({id:t.id,name:t.name,
      theory:txt(t.theory),lern:txt(t.lern),karten:kkCards(t).map(c=>[txt(c.f),txt(c.b.replace(/<br>/g,' – '))])}))}))});
  for(const f of data){let all=`# ${f.name} – alle Themen (Sportmanagement, Klausurvorbereitung)\n\n`;
    f.topics.forEach((t,i)=>{const md=`# ${f.name} · Thema ${i+1}: ${t.name}\n\nQuelle: Zusammenfassung und Klausurhinweise aus dem Studiengang Sportmanagement. ❗ = laut Unterlagen klausurrelevant.\n\n## Erklärung\n\n${t.lern}\n\n## Spickzettel\n\n${t.theory}\n\n## Fragen und Antworten zum Üben\n\n${t.karten.map(([q,a])=>`**F:** ${q}\n**A:** ${a}`).join('\n\n')}\n`;
      fs.writeFileSync(path.join(out,t.id+'.md'),md);all+=md.replace(/^# /,'## ').replace(/\n## /g,'\n### ')+'\n\n---\n\n'});
    fs.writeFileSync(path.join(out,f.k+'_gesamt.md'),all)}
  console.log(data.map(f=>f.name+': '+f.topics.length+' Themen').join(', '));await b.close()})();
