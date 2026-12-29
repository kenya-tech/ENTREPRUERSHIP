// Student counter and 4.2 Public Chat. The study notes work even if this file cannot reach Firebase.
// The config below is meant to be public; access is controlled by firestore.rules.
const CONFIG={apiKey:"AIzaSyBK-wq0HJQwTiMDpLB8dhAj4EN-GJiVC8c",authDomain:"finance-161b9.firebaseapp.com",projectId:"finance-161b9",storageBucket:"finance-161b9.firebasestorage.app",messagingSenderId:"856435905370",appId:"1:856435905370:web:103adb0bef4489ac6b5963",measurementId:"G-RJH7FGQHBL"};
const SDK="https://www.gstatic.com/firebasejs/13.5.1/";
const ROOMS={general:"Lounge",dbs:"Entrepreneurship",dff:"Real Estate",intl:"International"};
const REACTIONS=["👍","❤️","😂","🔥","🎓"];
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const storedName=()=>{try{return localStorage.getItem("dbs3403_username")||"";}catch{return "";}};

let F,A,db,auth,wallet=null,walletReady=null,shareUsed=0,uid="",myName="",admin=false,room="general",stop=null,size=60,replyTo="",messages=[],joining=null,sending=false;

const ready=(async()=>{
 const [app,fs,au]=await Promise.all([import(SDK+"firebase-app.js"),import(SDK+"firebase-firestore.js"),import(SDK+"firebase-auth.js")]);
 F=fs;A=au;
 const fb=app.initializeApp(CONFIG);
 db=F.getFirestore(fb);auth=A.getAuth(fb);
 import(SDK+"firebase-analytics.js").then(a=>a.getAnalytics(fb)).catch(()=>{});
})();

function countUp(n){
 document.querySelectorAll("[data-students]").forEach(box=>{
  box.hidden=false;const num=box.querySelector("b"),word=box.querySelector("span");
  word.textContent=n===1?"student has joined":"students have joined";
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){num.textContent=n;return;}
  const t0=performance.now();
  const tick=t=>{const p=Math.min(1,(t-t0)/900);num.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);};
  requestAnimationFrame(tick);
 });
}
ready.then(()=>F.onSnapshot(F.doc(db,"stats","students"),s=>{if(s.exists())countUp(s.data().count);},()=>{})).catch(()=>{});

// Signs in anonymously and records the student once per browser.
function join(){
 const name=storedName();
 if(!name)return Promise.reject(Error("no-name"));
 if(joining&&name===myName)return joining;
 myName=name;
 joining=(async()=>{
  await ready;
  await auth.authStateReady();
  if(!auth.currentUser)await A.signInAnonymously(auth);
  uid=auth.currentUser.uid;
  const me=F.doc(db,"students",uid),total=F.doc(db,"stats","students");
  for(let attempt=1;;attempt++){
   try{
    await F.runTransaction(db,async t=>{
     const mine=await t.get(me);
     if(mine.exists()){if(mine.data().name!==name)t.update(me,{name});return;}
     const sum=await t.get(total);
     t.set(me,{name,joinedAt:F.serverTimestamp()});
     t.set(total,{count:sum.exists()?sum.data().count+1:1});
    });
    break;
   }catch(e){if(attempt>=3)throw e;await new Promise(r=>setTimeout(r,600*attempt));}
  }
  openWallet().catch(()=>{});
  admin=(await F.getDoc(F.doc(db,"admins",uid)).catch(()=>null))?.exists()||false;
 })().catch(e=>{joining=null;throw e;});
 return joining;
}
/* ---------- points ---------- */
const COST=5;
function toast(text){const t=el("div","toast",text);document.body.append(t);setTimeout(()=>t.remove(),3500);}
function showPoints(){
 document.querySelectorAll("[data-points]").forEach(n=>n.textContent=wallet?wallet.balance:"–");
}
// Creates the student's points record and keeps the balance on screen.
function openWallet(){
 return walletReady||=(async()=>{
  const ref=F.doc(db,"points",uid);
  if(!(await F.getDoc(ref)).exists())await F.setDoc(ref,{balance:0,topics:[],shareAt:F.Timestamp.fromMillis(0),lastMsg:"",lastRoom:""});
  await new Promise((ok,fail)=>F.onSnapshot(ref,s=>{if(s.exists()){wallet=s.data({serverTimestamps:"estimate"});showPoints();ok();}},fail));
  claimTopics();
 })().catch(e=>{walletReady=null;throw e;});
}
// 2 points for each topic ticked complete, once per topic.
const UNITS={dbs:["dbs3403_completed",8],dff:["dff3441_completed",13],intl:["dff3451_completed",12]};
let claiming=Promise.resolve();
function claimTopics(){
 claiming=claiming.then(async()=>{
  if(!wallet)return;
  let earned=0;
  for(const [unit,[store,total]] of Object.entries(UNITS)){
   let done=[];try{done=JSON.parse(localStorage.getItem(store))||[];}catch{}
   for(const i of done){
    const key=`${unit}-${i}`;
    if(i<0||i>=total||wallet.topics.includes(key))continue;
    await F.updateDoc(F.doc(db,"points",uid),{balance:F.increment(2),topics:F.arrayUnion(key)});earned+=2;
   }
  }
  if(earned)toast(`+${earned} points for completed topics`);
 }).catch(()=>{});
}
window.addEventListener("finsphere:completed",()=>join().then(openWallet).then(claimTopics).catch(()=>{}));
// 3 points for sharing the site, once in 24 hours.
async function share(){
 const url=location.origin+location.pathname;
 try{
  if(navigator.share)await navigator.share({title:"FinSphere",text:"Study with me on FinSphere",url});
  else{await navigator.clipboard.writeText(url);toast("Link copied. Paste it to a friend.");}
 }catch{return;}
 try{
  await join();await openWallet();
  if(Date.now()-(wallet.shareAt?.toMillis?.()||0)<864e5)return toast("Thanks for sharing. Share points are given once every 24 hours.");
  await F.updateDoc(F.doc(db,"points",uid),{balance:F.increment(3),shareAt:F.serverTimestamp()});
  toast("+3 points for sharing");
 }catch{toast("Shared, but the points could not be saved just now.");}
}
window.FinSphere={toast,points:{
 ready:()=>join().then(openWallet),
 balance:()=>wallet?.balance||0,
 spend:()=>F.runTransaction(db,async t=>{
  const ref=F.doc(db,"points",uid),have=(await t.get(ref)).data().balance;
  if(have<COST)throw Error("not-enough");
  t.update(ref,{balance:have-COST});
 })
}};
document.querySelectorAll("[data-share]").forEach(b=>b.addEventListener("click",share));

window.addEventListener("finsphere:user",()=>join().catch(()=>{}));
if(storedName())join().catch(()=>{});

/* ---------- chat ---------- */
const status=text=>{$("chatStatus").textContent=text||"";};
function explain(e){
 const c=String(e?.code||e?.message||"");
 if(c.includes("operation-not-allowed")||c.includes("configuration-not-found")||c.includes("admin-restricted"))return "Chat is not switched on yet: Anonymous sign-in needs to be enabled in Firebase.";
 if(c.includes("permission-denied"))return "Blocked by the chat rules. Wait a few seconds and try again. If it keeps happening, the rules may not be published or your access was removed.";
 if(c.includes("no-name"))return "Choose a username first.";
 return "Chat cannot connect. Check your internet and open it again.";
}
const hue=id=>[...id].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);

function linkify(node,text){
 text.split(/(https?:\/\/[^\s<>"']+)/g).forEach((part,i)=>{
  if(!(i%2)){node.append(part);return;}
  const a=el("a","",part);a.href=part;a.target="_blank";a.rel="noopener noreferrer nofollow";node.append(a);
 });
}
function action(label,title,fn){const b=el("button","msg-act",label);b.type="button";b.title=title;b.setAttribute("aria-label",title);b.onclick=fn;return b;}

function render(){
 const list=$("chatList"),atEnd=list.scrollHeight-list.scrollTop-list.clientHeight<90;
 list.replaceChildren();
 if(messages.length>=size){const more=el("button","more-btn","Show earlier messages");more.onclick=()=>{size+=60;listen();};list.append(more);}
 if(!messages.length)list.append(el("p","chat-empty","No messages here yet. Say hello or ask a question."));
 let day="";
 messages.forEach(m=>{
  const when=m.createdAt?.toDate?m.createdAt.toDate():new Date();
  if(when.toDateString()!==day){day=when.toDateString();list.append(el("div","day",when.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})));}
  const mine=m.uid===uid,row=el("div","msg"+(mine?" mine":""));
  const face=el("span","face",String(m.name||"?").charAt(0).toUpperCase());face.style.background=`hsl(${hue(m.uid)} 55% 42%)`;
  const bubble=el("div","bubble");
  const who=el("div","who");who.append(el("b","",m.name),el("small","",` #${m.uid.slice(-4)} · ${when.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`));
  bubble.append(who);
  if(m.replyTo){const q=messages.find(x=>x.id===m.replyTo);bubble.append(el("div","quote",q?`${q.name}: ${q.text.slice(0,90)}`:"Reply to an earlier or deleted message"));}
  const body=el("div","text");linkify(body,m.text);bubble.append(body);
  const counts={};Object.values(m.reactions||{}).forEach(r=>{if(REACTIONS.includes(r))counts[r]=(counts[r]||0)+1;});
  if(Object.keys(counts).length){
   const chips=el("div","chips");
   Object.entries(counts).forEach(([r,n])=>{const b=el("button","chip"+(m.reactions[uid]===r?" on":""),`${r} ${n}`);b.onclick=()=>react(m,r);chips.append(b);});
   bubble.append(chips);
  }
  const tools=el("div","tools");
  REACTIONS.forEach(r=>tools.append(action(r,"React "+r,()=>react(m,r))));
  tools.append(action("↩","Reply",()=>setReply(m)),action("⧉","Copy text",()=>navigator.clipboard?.writeText(m.text).then(()=>status("Copied.")).catch(()=>status("Could not copy."))));
  if(mine||admin)tools.append(action("🗑","Delete",()=>{if(confirm("Delete this message?"))F.deleteDoc(F.doc(db,"rooms",room,"messages",m.id)).catch(e=>status(explain(e)));}));
  if(!mine)tools.append(action("⚑","Report",()=>report(m)));
  bubble.append(tools);
  bubble.onclick=e=>{if(!e.target.closest("a,button"))row.classList.toggle("open");};
  row.append(face,bubble);list.append(row);
 });
 if(atEnd)list.scrollTop=list.scrollHeight;
}
function react(m,r){
 const value=m.reactions?.[uid]===r?F.deleteField():r;
 F.updateDoc(F.doc(db,"rooms",room,"messages",m.id),new F.FieldPath("reactions",uid),value).catch(e=>status(explain(e)));
}
function report(m){
 if(!confirm("Report this message to the site owner?"))return;
 F.setDoc(F.doc(db,"reports",m.id+"_"+uid),{messageId:m.id,room,uid,at:F.serverTimestamp()})
  .then(()=>status("Reported. Thank you.")).catch(()=>status("You have already reported this message."));
}
function setReply(m){
 replyTo=m?m.id:"";
 $("replyBar").hidden=!m;
 if(m){$("replyText").textContent=`Replying to ${m.name}: ${m.text.slice(0,60)}`;$("chatInput").focus();}
}
function listen(){
 stop?.();messages=[];
 const q=F.query(F.collection(db,"rooms",room,"messages"),F.orderBy("createdAt","desc"),F.limit(size));
 stop=F.onSnapshot(q,s=>{messages=s.docs.map(d=>({id:d.id,...d.data({serverTimestamps:"estimate"})})).reverse();status("");render();},e=>status(explain(e)));
}
function pickRoom(key){
 room=key;size=60;setReply(null);
 document.querySelectorAll("[data-room]").forEach(b=>b.setAttribute("aria-selected",b.dataset.room===key));
 $("chatList").replaceChildren();
 if(uid)listen();
}
async function openChat(key,draft){
 $("chat").classList.remove("hidden");document.body.classList.add("chat-open");
 if(draft)$("chatInput").value=draft;
 status("Connecting…");
 try{await join();$("myId").textContent=uid;pickRoom(key||room);$("chatInput").focus();}
 catch(e){status(explain(e));}
}
function closeChat(){$("chat").classList.add("hidden");document.body.classList.remove("chat-open");stop?.();stop=null;}

async function send(e){
 e.preventDefault();
 const input=$("chatInput"),text=input.value.trim();
 if(!text||sending)return;
 sending=true;$("chatSend").disabled=true;
 try{
  await join();
  const msg=F.doc(F.collection(db,"rooms",room,"messages"));
  const data={uid,name:myName,text:text.slice(0,500),createdAt:F.serverTimestamp()};
  if(replyTo)data.replyTo=replyTo;
  const batch=F.writeBatch(db);
  batch.set(F.doc(db,"limits",uid),{last:F.serverTimestamp(),lastId:msg.id});
  batch.set(msg,data);
  // 1 point per message, written together with the message so it cannot be faked.
  if(wallet)batch.update(F.doc(db,"points",uid),{balance:F.increment(1),lastMsg:msg.id,lastRoom:room});
  input.value="";count();setReply(null);
  await batch.commit();
  status("");
  setTimeout(()=>{sending=false;$("chatSend").disabled=false;},3200);
 }catch(err){input.value=text;count();sending=false;$("chatSend").disabled=false;status(explain(err));}
}
const count=()=>{$("chatCount").textContent=$("chatInput").value.length+"/500";};

Object.entries(ROOMS).forEach(([key,label])=>{
 const b=el("button","",label);b.type="button";b.dataset.room=key;b.setAttribute("role","tab");b.onclick=()=>pickRoom(key);$("roomTabs").append(b);
});
["😀","👏","🙏","💡","📚","✅","❓"].forEach(x=>{
 const b=el("button","",x);b.type="button";b.onclick=()=>{const i=$("chatInput");i.setRangeText(x,i.selectionStart,i.selectionEnd,"end");i.focus();count();};$("emojiRow").append(b);
});
document.querySelectorAll("[data-open-chat]").forEach(b=>b.addEventListener("click",()=>{$("sidebar").classList.remove("open");openChat();}));
$("askTopic").addEventListener("click",()=>openChat(document.body.dataset.subject,`Question on "${$("lessonTitle").textContent}": `));
$("chatClose").onclick=closeChat;
$("replyCancel").onclick=()=>setReply(null);
$("chatForm").addEventListener("submit",send);
$("chatInput").addEventListener("input",count);
$("chatInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();$("chatForm").requestSubmit();}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("chat").classList.contains("hidden"))closeChat();});
$("inviteBtn").onclick=share;
