// Animated market backdrop for the dark screens, and a gentle tilt on the unit cards.
(()=>{
 const canvas=document.getElementById("backdrop"),ctx=canvas.getContext("2d");
 const still=matchMedia("(prefers-reduced-motion:reduce)");
 const glyphs=["KSh","$","€","£","¥","%","∑","β","σ","NPV"];
 let w=0,h=0,bits=[],t=0,frame=0;
 function size(){
  const r=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;
  canvas.width=w*r;canvas.height=h*r;ctx.setTransform(r,0,0,r,0,0);
  bits=Array.from({length:Math.min(34,Math.round(w/36))},(_,i)=>({x:Math.random()*w,y:Math.random()*h,v:.12+Math.random()*.35,s:11+Math.random()*16,g:glyphs[i%glyphs.length]}));
  draw();
 }
 function wave(base,amp,speed,color){
  ctx.beginPath();
  for(let x=0;x<=w+12;x+=12){
   const y=h*base+Math.sin(x*.006+t*speed)*amp+Math.sin(x*.021-t*speed*1.7)*amp*.35;
   x?ctx.lineTo(x,y):ctx.moveTo(x,y);
  }
  ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.stroke();
 }
 function draw(){
  ctx.clearRect(0,0,w,h);
  const step=28,drift=(t*14)%step;
  for(let x=-drift,i=Math.floor(t*14/step);x<w;x+=step,i++){
   const mid=h*.86+Math.sin(i*.37)*38+Math.sin(i*.11)*30,len=14+Math.abs(Math.sin(i*1.9))*34;
   ctx.fillStyle=Math.sin(i*1.9)>0?"rgba(94,234,180,.16)":"rgba(240,189,92,.15)";
   ctx.fillRect(x+9,mid-len/2,8,len);ctx.fillRect(x+12.5,mid-len/2-9,1,len+18);
  }
  wave(.72,34,.55,"rgba(94,234,180,.28)");wave(.78,48,.35,"rgba(80,190,235,.20)");wave(.2,26,.3,"rgba(240,189,92,.12)");
  bits.forEach(b=>{ctx.font=`700 ${b.s}px Manrope,sans-serif`;ctx.fillStyle="rgba(200,240,230,.13)";ctx.fillText(b.g,b.x,b.y);});
 }
 function loop(){
  frame=0;
  if(still.matches||document.hidden||!document.body.matches(".on-dark"))return;
  t+=.016;bits.forEach(b=>{b.y-=b.v;if(b.y<-20){b.y=h+20;b.x=Math.random()*w;}});draw();
  frame=requestAnimationFrame(loop);
 }
 function sync(){
  const dark=!document.getElementById("app").classList.contains("hidden");
  document.body.classList.toggle("on-dark",!dark);
  if(!frame)loop();
 }
 new MutationObserver(sync).observe(document.getElementById("app"),{attributes:true,attributeFilter:["class"]});
 addEventListener("resize",size);document.addEventListener("visibilitychange",sync);
 size();sync();
 document.querySelectorAll(".subject-card").forEach(c=>{
  c.addEventListener("pointermove",e=>{
   if(still.matches||e.pointerType!=="mouse")return;
   const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.style.transform=`perspective(700px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-5px)`;
  });
  c.addEventListener("pointerleave",()=>c.style.transform="");
 });
})();
