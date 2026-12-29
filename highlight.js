// Highlight any text in a topic. Highlights are saved in this browser until the student removes them.
(()=>{
 const COLOURS=[["Yellow","#ffe14d"],["Green","#6ee7a0"],["Blue","#7cc8ff"],["Pink","#ff9ccb"],["Orange","#ffb257"]];
 const content=document.getElementById("lessonContent");
 let place=null,pending=null,tapped=null,timer=0;

 const key=()=>`fs_hl_${place.subject}_${place.topic}`;
 const read=()=>{try{return JSON.parse(localStorage.getItem(key()))||{};}catch{return {};}};
 const write=data=>{Object.keys(data).forEach(k=>{if(!data[k].length)delete data[k];});try{Object.keys(data).length?localStorage.setItem(key(),JSON.stringify(data)):localStorage.removeItem(key());}catch{alert("This browser would not save the highlight. Check that storage is allowed and not full.");}};

 // Text that can be highlighted, skipping buttons and the quiz.
 function textNodes(section){
  const walker=document.createTreeWalker(section,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("button,#quizMount")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const out=[];let at=0;
  while(walker.nextNode()){const n=walker.currentNode;out.push({n,start:at,end:at+n.length});at+=n.length;}
  return out;
 }
 const fullText=section=>textNodes(section).map(x=>x.n.data).join("");

 function paint(){
  content.querySelectorAll("mark.hl").forEach(m=>{const p=m.parentNode;m.replaceWith(...m.childNodes);p.normalize();});
  const data=read();let any=false;
  content.querySelectorAll(".content-section").forEach(section=>{
   (data[section.id]||[]).forEach((h,index)=>{
    const text=fullText(section);
    // If the notes were edited since, find the same words again.
    let s=text.slice(h.s,h.e)===h.t?h.s:text.indexOf(h.t);
    if(s<0)return;
    const e=s+h.t.length;any=true;
    textNodes(section).forEach(({n,start,end})=>{
     if(end<=s||start>=e)return;
     if(!n.data.trim()&&/^(TABLE|TBODY|THEAD|TR|UL|OL|DL|DIV|SECTION)$/.test(n.parentElement.tagName))return;
     let part=n;const from=Math.max(0,s-start),to=Math.min(n.length,e-start);
     if(to<part.length)part.splitText(to);
     if(from>0)part=part.splitText(from);
     const mark=document.createElement("mark");mark.className="hl";mark.dataset.i=index;mark.style.backgroundColor=h.c+"99";
     part.replaceWith(mark);mark.append(part);
    });
   });
  });
  const clear=document.getElementById("clearMarks");if(clear)clear.classList.toggle("hidden",!any);
 }

 function selectionInfo(){
  const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed)return null;
  const range=sel.getRangeAt(0);
  const section=content.querySelector(".content-section.active");
  if(!section||section.id==="sec-quiz"||!range.intersectsNode(section))return null;
  let s=null,e=null;
  textNodes(section).forEach(({n,start})=>{
   if(!range.intersectsNode(n))return;
   const from=n===range.startContainer?range.startOffset:0,to=n===range.endContainer?range.endOffset:n.length;
   if(to<=from)return;
   if(s===null)s=start+from;e=start+to;
  });
  if(s===null||!fullText(section).slice(s,e).trim())return null;
  return {section:section.id,s,e};
 }

 function add(colour){
  if(!pending)return;
  const section=document.getElementById(pending.section),text=fullText(section),data=read();
  const {s,e}=pending,kept=[];
  // Newer colour wins where highlights overlap.
  (data[pending.section]||[]).forEach(h=>{
   if(h.e<=s||h.s>=e){kept.push(h);return;}
   if(h.s<s)kept.push({s:h.s,e:s,c:h.c,t:text.slice(h.s,s)});
   if(h.e>e)kept.push({s:e,e:h.e,c:h.c,t:text.slice(e,h.e)});
  });
  kept.push({s,e,c:colour,t:text.slice(s,e)});
  data[pending.section]=kept;write(data);getSelection().removeAllRanges();paint();hide();
 }

 const bar=document.createElement("div");bar.className="hl-bar";bar.hidden=true;bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Highlight");
 const button=(label,title,fn,cls)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.title=title;b.setAttribute("aria-label",title);if(cls)b.className=cls;b.onclick=fn;bar.append(b);return b;};
 COLOURS.forEach(([name,value])=>{button("","Highlight "+name.toLowerCase(),()=>add(value),"swatch").style.background=value;});
 const custom=document.createElement("input");custom.type="color";custom.value="#c4a7ff";custom.title="Any other colour";custom.setAttribute("aria-label","Highlight with any colour");
 custom.onchange=()=>add(custom.value);bar.append(custom);
 const toNote=button("📓 Note","Copy to my notebook",()=>{
  const text=pending?fullText(document.getElementById(pending.section)).slice(pending.s,pending.e):tapped?.textContent;
  if(text)window.dispatchEvent(new CustomEvent("finsphere:clip",{detail:{title:document.getElementById("lessonTitle").textContent,text:text.trim()}}));
  getSelection().removeAllRanges();hide();
 });
 const remove=button("Remove","Remove this highlight",()=>{
  if(!tapped)return;
  const data=read(),id=tapped.closest(".content-section").id;
  data[id].splice(+tapped.dataset.i,1);write(data);paint();hide();
 });
 button("✕","Close",()=>{getSelection().removeAllRanges();hide();});
 bar.addEventListener("pointerdown",e=>{clearTimeout(timer);if(e.target!==custom)e.preventDefault();});
 document.body.append(bar);

 function hide(){bar.hidden=true;pending=null;tapped=null;}
 function show(removing){bar.hidden=false;remove.hidden=!removing;}

 document.addEventListener("selectionchange",()=>{
  if(!place||document.activeElement===custom)return;
  clearTimeout(timer);
  const info=selectionInfo();
  if(info){pending=info;tapped=null;show(false);}
  else if(pending)timer=setTimeout(hide,400);
 });
 content.addEventListener("click",e=>{
  const mark=e.target.closest("mark.hl");
  if(mark&&getSelection().isCollapsed){pending=null;tapped=mark;show(true);}
  else if(tapped)hide();
 });
 window.addEventListener("finsphere:lesson",e=>{place=e.detail;hide();paint();});
 document.getElementById("clearMarks").addEventListener("click",()=>{if(confirm("Remove every highlight in this topic?")){write({});paint();hide();}});
 ["backHome","switchSubject","topicNav"].forEach(id=>document.getElementById(id).addEventListener("click",hide));
})();
