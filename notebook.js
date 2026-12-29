// The student's own notes: titles, subtitles and text, saved in this browser, with PDF download.
(()=>{
 const $=id=>document.getElementById(id),STORE="fs_notes";
 let notes=[],open="";
 try{notes=JSON.parse(localStorage.getItem(STORE))||[];}catch{}
 const say=text=>{$("noteStatus").textContent=text;};
 function save(){try{localStorage.setItem(STORE,JSON.stringify(notes));say("Saved on this device.");}catch{say("Not saved: browser storage is full or blocked. Download a PDF now.");}}
 const current=()=>notes.find(n=>n.id===open);
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 function create(title=""){const note={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title,sections:[{sub:"",body:""}]};notes.unshift(note);open=note.id;return note;}

 function field(tag,value,placeholder,onInput,cls){
  const f=el(tag,cls);f.value=value;f.placeholder=placeholder;f.setAttribute("aria-label",placeholder);
  f.addEventListener("input",()=>{onInput(f.value);save();});return f;
 }
 function renderList(){
  $("noteList").replaceChildren(...notes.map(n=>{const b=el("button",n.id===open?"on":"",n.title.trim()||"Untitled note");b.type="button";b.onclick=()=>{open=n.id;render();};return b;}));
 }
 function render(){
  if(!current())open=notes[0]?.id||"";
  renderList();
  const note=current(),editor=$("noteEditor");editor.replaceChildren();
  $("notePdf").disabled=!note;$("noteDelete").disabled=!note;$("noteAll").disabled=!notes.length;
  if(!note){editor.append(el("p","chat-empty","No notes yet. Tap “New note” to start."));return;}
  editor.append(field("input",note.title,"Title",v=>{note.title=v;renderList();},"note-title"));
  note.sections.forEach((s,i)=>{
   const block=el("div","note-block");
   block.append(field("input",s.sub,"Subtitle (optional)",v=>s.sub=v,"note-sub"),field("textarea",s.body,"Write your notes",v=>s.body=v));
   if(note.sections.length>1){const x=el("button","note-remove","Remove this part");x.type="button";x.onclick=()=>{if((s.sub+s.body).trim()&&!confirm("Remove this part?"))return;note.sections.splice(i,1);save();render();};block.append(x);}
   editor.append(block);
  });
  const more=el("button","note-add","+ Add subtitle");more.type="button";
  more.onclick=()=>{note.sections.push({sub:"",body:""});save();render();editor.querySelectorAll(".note-sub")[note.sections.length-1].focus();};
  editor.append(more);
 }

 /* ---------- PDF ---------- */
 let library=null;
 const loadLibrary=()=>library||=new Promise((ok,fail)=>{const s=document.createElement("script");s.src="lib/pdf-lib.min.js";s.onload=()=>ok(window.PDFLib);s.onerror=()=>{library=null;fail(Error("library"));};document.head.append(s);});
 // The built-in PDF fonts cover Latin text only, so spell out the finance symbols.
 const SPELL={"→":"->","←":"<-","⇄":"<->","≈":"~","≤":"<=","≥":">=","−":"-","σ":"sigma","β":"beta","∑":"sum","√":"sqrt","✓":"*","\t":"    "};
 async function download(list,filename){
  say("Making your PDF…");
  try{
   const {PDFDocument,StandardFonts,rgb}=await loadLibrary();
   const pdf=await PDFDocument.create();
   const regular=await pdf.embedFont(StandardFonts.Helvetica),bold=await pdf.embedFont(StandardFonts.HelveticaBold);
   const clean=text=>[...String(text).replace(/\r/g,"")].map(c=>{c=SPELL[c]??c;if(c==="\n")return c;try{regular.encodeText(c);return c;}catch{return "?";}}).join("");
   const W=595,H=842,M=56;let page,y;
   const newPage=()=>{page=pdf.addPage([W,H]);y=H-M;};
   function line(text,font,size,colour){
    if(y-size<M)newPage();
    y-=size;page.drawText(text,{x:M,y,size,font,color:colour});y-=size*.45;
   }
   function paragraph(text,font,size,colour){
    clean(text).split("\n").forEach(raw=>{
     let out="";
     raw.split(" ").forEach(word=>{
      const next=out?out+" "+word:word;
      if(font.widthOfTextAtSize(next,size)<=W-2*M){out=next;return;}
      if(out)line(out,font,size,colour);
      out=word;
      while(font.widthOfTextAtSize(out,size)>W-2*M){
       let n=out.length;while(n>1&&font.widthOfTextAtSize(out.slice(0,n),size)>W-2*M)n--;
       line(out.slice(0,n),font,size,colour);out=out.slice(n);
      }
     });
     line(out,font,size,colour);
    });
   }
   list.forEach(note=>{
    newPage();paragraph(note.title.trim()||"Untitled note",bold,20,rgb(.03,.32,.24));y-=10;
    note.sections.forEach(s=>{
     if(s.sub.trim()){y-=6;paragraph(s.sub,bold,13.5,rgb(.05,.16,.3));y-=2;}
     if(s.body.trim()){paragraph(s.body,regular,11.5,rgb(.12,.12,.12));y-=6;}
    });
   });
   const pages=pdf.getPages();
   pages.forEach((p,i)=>p.drawText(`FinSphere notes · ${i+1} of ${pages.length}`,{x:M,y:30,size:9,font:regular,color:rgb(.45,.5,.48)}));
   const url=URL.createObjectURL(new Blob([await pdf.save()],{type:"application/pdf"}));
   const a=el("a");a.href=url;a.download=(filename.replace(/[^\p{L}\p{N} _-]/gu,"").trim().slice(0,60)||"FinSphere notes")+".pdf";
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
   say("PDF downloaded.");
  }catch{say("The PDF could not be made. Check your connection the first time, then try again.");}
 }

 const show=()=>{$("notebook").classList.remove("hidden");document.body.classList.add("chat-open");$("sidebar").classList.remove("open");say("");render();};
 const close=()=>{$("notebook").classList.add("hidden");document.body.classList.remove("chat-open");};
 document.querySelectorAll("[data-open-notes]").forEach(b=>b.addEventListener("click",show));
 $("noteClose").onclick=close;
 $("noteNew").onclick=()=>{create();save();render();$("noteEditor").querySelector("input").focus();};
 $("noteDelete").onclick=()=>{if(confirm("Delete this note for good?")){notes=notes.filter(n=>n.id!==open);save();render();}};
 $("notePdf").onclick=()=>download([current()],current().title);
 $("noteAll").onclick=()=>download(notes,"FinSphere notes");
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("notebook").classList.contains("hidden"))close();});

 // Text sent from a highlight goes into a note named after the topic.
 window.addEventListener("finsphere:clip",e=>{
  const {title,text}=e.detail,previous=open;
  const note=notes.find(n=>n.title===title)||create(title);
  const last=note.sections[note.sections.length-1];
  last.body+=(last.body?"\n\n":"")+text;
  open=previous||note.id;save();
  const toast=el("div","toast","Added to your notebook");document.body.append(toast);setTimeout(()=>toast.remove(),2200);
 });
})();
