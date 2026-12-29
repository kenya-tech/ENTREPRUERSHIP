// Makes the site installable and keeps the study pages available offline.
(()=>{
 if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
 const buttons=document.querySelectorAll("[data-install]");
 const standalone=matchMedia("(display-mode:standalone)").matches||navigator.standalone;
 let prompt=null;
 const visible=on=>buttons.forEach(b=>b.classList.toggle("hidden",!on));
 visible(!standalone);
 addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt=e;visible(true);});
 addEventListener("appinstalled",()=>visible(false));
 buttons.forEach(b=>b.addEventListener("click",async()=>{
  if(prompt){prompt.prompt();await prompt.userChoice;prompt=null;return;}
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  alert(ios?"To install on iPhone or iPad: open this site in Safari, tap the Share button, then “Add to Home Screen”.":"To install: open your browser menu (⋮) and choose “Install app” or “Add to Home screen”.");
 }));
})();
