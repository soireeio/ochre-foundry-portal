(()=>{"use strict";
const mount=document.getElementById("of-site-header");if(!mount)return;
const path=window.location.pathname.replace(/index\.html$/,"");
const isGame=path.startsWith("/games/kokvara-oath/");
const globalNavId=isGame?"of-global-nav":"primary-nav";
const globalLinks=[["/studio/","Stüdyo","Studio"],["/games/","Dünyalar","Worlds"],["/devlog/","Geliştirme Günlüğü","Development Journal"],["/founder/","Kurucu","Founder"],["/contact/","İletişim","Contact"]];
const activePath=path==="/"&&location.hash==="#contact"?"/#contact":path;
const nav=globalLinks.map(([href,tr,en])=>'<a href="'+href+'" data-tr="'+tr+'" data-en="'+en+'" '+(activePath===href||((href==="/games/"&&isGame))?'aria-current="page"':'')+'>'+tr+'</a>').join("");
mount.innerHTML='<header class="of-global-header"><div class="of-global-head"><a class="of-brand" href="/" aria-label="Ochre Foundry ana sayfa"><img src="/assets/ochre-mark.svg" alt="" aria-hidden="true"><span class="of-brand-copy"><span class="of-brand-name">OCHRE FOUNDRY</span><span class="of-brand-sub" data-tr="BAĞIMSIZ OYUN STÜDYOSU" data-en="INDEPENDENT GAME STUDIO">BAĞIMSIZ OYUN STÜDYOSU</span></span></a><nav class="of-global-nav primary-nav" id="'+globalNavId+'" aria-label="Ana menü">'+nav+'</nav><div class="of-global-actions"><a class="of-account-link" href="/account/" data-tr="Oyuncu Hesabı" data-en="Player Account">Oyuncu Hesabı</a><button class="lang language-toggle" id="language-toggle" type="button" aria-label="Switch language">EN</button><button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="'+globalNavId+'"><span class="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span></button></div></div></header>';
if(isGame){
 const links=[["/games/kokvara-oath/world/","Dünya","World","world"],["/games/kokvara-oath/characters/","Karakterler","Characters","characters"],["/games/kokvara-oath/mythology/","Mitoloji","Mythology","mythology"],["/games/kokvara-oath/download/","İndir","Download","download"]];
 const active=path.includes("/world/")?"world":path.includes("/characters/")?"characters":path.includes("/mythology/")?"mythology":path.includes("/download/")?"download":"home";
 const sub=document.createElement("div");sub.className="of-game-subheader";
 sub.innerHTML='<div class="of-game-subhead"><a class="brand of-game-brand" href="/games/kokvara-oath/" aria-label="KOKVARA OATH ana sayfa"><span class="of-game-mark" aria-hidden="true"></span><span class="of-game-brand-copy"><span class="of-game-brand-name">KOKVARA OATH</span><span class="of-game-brand-caption">BOZKIRIN YEMİNLERİ</span></span></a><nav class="of-game-nav" id="primary-nav" aria-label="Oyun gezinme">'+links.map(([href,tr,en,key])=>'<a href="'+href+'" data-tr="'+tr+'" data-en="'+en+'" '+(active===key?'aria-current="page"':'')+'>'+tr+'</a>').join("")+'</nav><a class="of-all-games" href="/games/" data-tr="Tüm Oyunlar" data-en="All Games">Tüm Oyunlar</a></div>';
 mount.append(sub);
}
const menu=mount.querySelector(".menu-toggle"),navNode=mount.querySelector("#"+globalNavId);
const close=()=>{menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",document.documentElement.lang==="en"?"Close menu":"Menüyü aç");navNode.classList.remove("is-open");document.body.style.overflow=""};
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?(document.documentElement.lang==="en"?"Close menu":"Menüyü kapat"):(document.documentElement.lang==="en"?"Open menu":"Menüyü aç"));navNode.classList.toggle("is-open",open);document.body.style.overflow=open?"hidden":""});
navNode.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
window.addEventListener("resize",()=>{if(window.innerWidth>767)close()});
document.querySelectorAll("#year,#catalog-year").forEach(el=>el.textContent=String(new Date().getFullYear()));
if(path==="/studio/"||path==="/devlog/"||path==="/404.html"){
 const lang=mount.querySelector("#language-toggle");
 lang.addEventListener("click",()=>{const next=document.documentElement.lang==="tr"?"en":"tr";document.documentElement.lang=next;document.querySelectorAll("[data-tr][data-en]").forEach(el=>{if(el.dataset[next]!==undefined)el.innerHTML=el.dataset[next]});lang.textContent=next==="tr"?"EN":"TR";lang.setAttribute("aria-label",next==="tr"?"Switch language":"Türkçe'ye geç")});
}
const legacy={"#studio":"/studio/","#journal":"/devlog/","#founder":"/founder/","#contact":"/contact/","#world-atlas":"/games/kokvara-oath/world/","#mythic-world":"/games/kokvara-oath/mythology/","#bestiary":"/games/kokvara-oath/mythology/","#downloads":"/games/kokvara-oath/download/","#updates":"/games/kokvara-oath/download/#updates"};
if(location.hash&&legacy[location.hash]&&((path==="/"&&["#studio","#journal","#founder","#contact"].includes(location.hash))||(path==="/games/kokvara-oath/"&&location.hash!=="#studio"&&location.hash!=="#journal"&&location.hash!=="#founder"&&location.hash!=="#contact"))){location.replace(legacy[location.hash])}
})();