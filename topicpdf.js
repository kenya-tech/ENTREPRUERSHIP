// Turns the open topic into a PDF, keeping headings, tables and the student's highlights. Costs points.
(()=>{
 const COST=5,$=id=>document.getElementById(id);
 const BLOCK=/^(H2|H3|H4|P|LI|DT|DD|DIV|SECTION|ARTICLE|UL|OL|DL)$/;
 let library=null;
 const loadLibrary=()=>library||=window.PDFLib?Promise.resolve(window.PDFLib):new Promise((ok,fail)=>{const s=document.createElement("script");s.src="lib/pdf-lib.min.js";s.onload=()=>ok(window.PDFLib);s.onerror=()=>{library=null;fail(Error("library"));};document.head.append(s);});
 // The built-in PDF fonts cover Latin text only, so spell out the finance symbols.
 const SPELL={"→":"->","←":"<-","⇄":"<->","≈":"~","≤":"<=","≥":">=","≠":"!=","−":"-","σ":"sigma","β":"beta","ρ":"rho","Δ":"delta","Σ":"sum","∑":"sum","√":"sqrt","✓":"yes","⁴":"^4","ᵗ":"^t","ₜ":"_t","ⱼ":"_j","\t":" "};

 // Read the page into blocks of text runs, noting bold and highlight colour.
 function collect(root){
  const blocks=[];let runs=[],style={size:11,indent:0};
  const flush=()=>{if(runs.some(r=>r.text.trim()))blocks.push({runs,...style});runs=[];};
  function runsOf(node,bold,colour,out){
   if(node.nodeType===3){out.push({text:node.data,bold,colour});return;}
   if(node.nodeName==="BUTTON")return;
   if(node.matches("mark.hl"))colour=node.style.backgroundColor;
   const strong=bold||/^(STRONG|B|TH|H4)$/.test(node.nodeName);
   node.childNodes.forEach(c=>runsOf(c,strong,colour,out));
  }
  function walk(node,bold,colour){
   if(node.nodeType===3){runs.push({text:node.data,bold,colour});return;}
   if(node.nodeType!==1||node.nodeName==="BUTTON"||node.id==="quizMount"||node.id==="sec-quiz")return;
   if(node.nodeName==="TABLE"){
    flush();
    blocks.push({table:[...node.rows].map(row=>[...row.cells].map(cell=>{const out=[];runsOf(cell,cell.nodeName==="TH",colour,out);return out;}))});
    return;
   }
   if(node.matches("mark.hl"))colour=node.style.backgroundColor;
   const tag=node.nodeName,block=BLOCK.test(tag)||node.classList.contains("tag")||(tag==="STRONG"&&node.parentElement.classList.contains("definition"));
   const before=style;
   if(block){
    flush();
    if(tag==="H2")style={size:16,indent:0,gap:12,heading:true};
    else if(tag==="H3")style={size:13,indent:0,gap:8,heading:true};
    else if(tag==="H4")style={size:11.5,indent:before.indent,heading:true};
    else if(tag==="LI"){style={size:11,indent:before.indent+14};runs.push({text:node.parentElement.nodeName==="OL"?[...node.parentElement.children].indexOf(node)+1+". ":"• ",bold:false});}
   }
   const strong=bold||/^(STRONG|B|H2|H3|H4|DT)$/.test(tag)||node.classList.contains("formula");
   node.childNodes.forEach(c=>walk(c,strong,colour));
   if(block){flush();style=before;}
  }
  walk(root,false,undefined);flush();
  return blocks;
 }

 async function build(title,subtitle){
  const {PDFDocument,StandardFonts,rgb}=await loadLibrary();
  const pdf=await PDFDocument.create();
  const regular=await pdf.embedFont(StandardFonts.Helvetica),bold=await pdf.embedFont(StandardFonts.HelveticaBold);
  const clean=text=>[...text.replace(/\s+/g," ")].map(c=>{c=SPELL[c]??c;try{regular.encodeText(c);return c;}catch{return "?";}}).join("");
  const W=595,H=842,M=50,ink=rgb(.1,.12,.12),head=rgb(.03,.3,.26);
  let page,y;const newPage=()=>{page=pdf.addPage([W,H]);y=H-M;};newPage();
  // Wrap runs into lines no wider than the given width.
  function wrap(runs,size,width,allBold){
   const lines=[];let line=[],used=0;
   const push=()=>{while(line.length&&!line[line.length-1].text.trim())used-=line.pop().w;lines.push(line);line=[];used=0;};
   runs.forEach(run=>{
    const font=run.bold||allBold?bold:regular;
    clean(run.text).split(/( )/).forEach(word=>{
     while(word){
      if(!line.length&&!word.trim())return;
      const w=font.widthOfTextAtSize(word,size);
      if(used+w<=width){line.push({text:word,font,w,colour:run.colour});used+=w;return;}
      if(line.length){push();continue;}
      let n=word.length;while(n>1&&font.widthOfTextAtSize(word.slice(0,n),size)>width)n--;
      line.push({text:word.slice(0,n),font,w:font.widthOfTextAtSize(word.slice(0,n),size),colour:run.colour});push();word=word.slice(n);
     }
    });
   });
   if(line.length)push();
   return lines;
  }
  function draw(line,x,baseline,size,colour){
   line.forEach(part=>{
    const m=part.colour&&part.colour.match(/[\d.]+/g);
    if(m)page.drawRectangle({x,y:baseline-size*.25,width:part.w,height:size*1.2,color:rgb(m[0]/255,m[1]/255,m[2]/255),opacity:m[3]===undefined?1:+m[3]});
    page.drawText(part.text,{x,y:baseline,size,font:part.font,color:colour});x+=part.w;
   });
  }
  function paragraph(runs,size,indent,colour,allBold){
   wrap(runs,size,W-2*M-indent,allBold).forEach(line=>{
    if(y-size*1.45<M)newPage();
    y-=size*1.45;draw(line,M+indent,y,size,colour);
   });
  }
  paragraph([{text:title}],19,0,head,true);paragraph([{text:subtitle}],10,0,rgb(.4,.45,.45));y-=8;
  collect($("lessonContent")).forEach(b=>{
   if(b.table){
    const cols=Math.max(...b.table.map(r=>r.length)),width=(W-2*M)/cols,size=cols>6?7:8.5;
    y-=5;
    b.table.forEach(row=>{
     const cells=row.map(runs=>wrap(runs,size,width-6,false));
     const height=Math.max(1,...cells.map(c=>c.length))*size*1.35+5;
     if(y-height<M)newPage();
     cells.forEach((lines,i)=>{
      page.drawRectangle({x:M+i*width,y:y-height,width,height,borderColor:rgb(.78,.83,.82),borderWidth:.6});
      lines.forEach((line,n)=>draw(line,M+i*width+3,y-(n+1)*size*1.35,size,ink));
     });
     y-=height;
    });
    y-=6;return;
   }
   y-=b.gap||4;
   if(b.heading&&y<M+60)newPage();
   paragraph(b.runs,b.size,b.indent,b.heading?head:ink,b.heading);
  });
  const pages=pdf.getPages();
  pages.forEach((p,i)=>p.drawText(`FinSphere · ${i+1} of ${pages.length}`,{x:M,y:26,size:8,font:regular,color:rgb(.45,.5,.5)}));
  return pdf.save();
 }

 const button=$("topicPdf");
 button.addEventListener("click",async()=>{
  const points=window.FinSphere?.points,toast=text=>window.FinSphere?.toast?window.FinSphere.toast(text):alert(text);
  if(!points)return toast("Points need an internet connection. Reconnect and try again.");
  button.disabled=true;
  try{
   await points.ready();
   const have=points.balance();
   if(have<COST)return toast(`You need ${COST} points and have ${have}. Chat, share the site or complete topics to earn more.`);
   if(!confirm(`Download this topic as a PDF for ${COST} points? You have ${have}.`))return;
   const title=$("lessonTitle").textContent,unit=$("sideCode").textContent.split(" · ")[0];
   const bytes=await build(title,`${unit} · ${$("sideName").textContent}`);
   await points.spend();   // only charged once the PDF has been made
   const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"})),a=document.createElement("a");
   a.href=url;a.download=`${unit} ${title}`.replace(/[^\p{L}\p{N} _-]/gu,"").slice(0,80)+".pdf";
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
   toast(`PDF downloaded. ${COST} points used.`);
  }catch(e){toast("The PDF was not made and no points were taken. Check your connection and try again.");}
  finally{button.disabled=false;}
 });
})();
