(()=>{"use strict";
const mount=document.getElementById("of-site-header");if(!mount)return;
const path=window.location.pathname.replace(/index\.html$/,"");
const globalNavId="primary-nav";
const globalLinks=[["/#ana-sayfa?anchor=home-title","Stüdyo","Studio"],["/#on-izlemeler?anchor=previews-title","Dünyalar","Worlds"],["/#duyurular?anchor=announcements-title","Geliştirme Günlüğü","Development Log"],["/#profil?anchor=founder","Kurucu","Founder"],["/#profil?anchor=contact","İletişim","Contact"]];
const nav=globalLinks.map(([href,tr,en])=>'<a href="'+href+'" data-tr="'+tr+'" data-en="'+en+'">'+tr+'</a>').join("");
mount.innerHTML='<header class="of-global-header"><div class="of-global-head"><a class="of-brand" href="/#ana-sayfa" aria-label="Ochre Foundry ana sayfa"><img src="/assets/ochre-mark.svg" alt="" aria-hidden="true"><span class="of-brand-copy"><span class="of-brand-name">OCHRE FOUNDRY</span><span class="of-brand-sub" data-tr="BAĞIMSIZ OYUN STÜDYOSU" data-en="INDEPENDENT GAME STUDIO">BAĞIMSIZ OYUN STÜDYOSU</span></span></a><nav class="of-global-nav primary-nav" id="'+globalNavId+'" aria-label="Ana menü">'+nav+'<div class="of-nav-mobile-footer"><button class="of-mobile-language" id="mobile-language-toggle" type="button" aria-label="Switch language">EN</button></div></nav><div class="of-global-actions"><a class="of-account-link" href="/account/" data-tr="Oyuncu Hesabı" data-en="Player Account">Oyuncu Hesabı</a><button class="lang language-toggle" id="language-toggle" type="button" aria-label="Switch language">EN</button><button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="'+globalNavId+'"><span class="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span></button></div></div></header>';
const menu=mount.querySelector(".menu-toggle"),navNode=mount.querySelector("#"+globalNavId),mobileLang=mount.querySelector("#mobile-language-toggle");
const close=()=>{menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",document.documentElement.lang==="en"?"Open menu":"Menüyü aç");navNode.classList.remove("is-open");document.body.style.overflow=""};
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?(document.documentElement.lang==="en"?"Close menu":"Menüyü kapat"):(document.documentElement.lang==="en"?"Open menu":"Menüyü aç"));navNode.classList.toggle("is-open",open);document.body.style.overflow=open?"hidden":""});
navNode.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
const updateActive=()=>{const current=location.hash.replace(/^#/,""),[currentPath,currentQuery=""]=current.split("?"),currentAnchor=new URLSearchParams(currentQuery).get("anchor");navNode.querySelectorAll("a").forEach(a=>{const target=(a.getAttribute("href").split("#")[1]||""),[targetPath,targetQuery=""]=target.split("?"),targetAnchor=new URLSearchParams(targetQuery).get("anchor"),active=targetPath===currentPath&&(targetAnchor?targetAnchor===currentAnchor:!currentAnchor);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})};
window.addEventListener("hashchange",updateActive);window.addEventListener("load",updateActive);updateActive();
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
window.addEventListener("resize",()=>{if(window.innerWidth>767)close()});
document.querySelectorAll("#year,#catalog-year").forEach(el=>el.textContent=String(new Date().getFullYear()));
if(mobileLang)mobileLang.addEventListener("click",()=>mount.querySelector("#language-toggle").click());
if(!document.getElementById("app-content")){
 const lang=mount.querySelector("#language-toggle");
 lang.addEventListener("click",()=>{const next=document.documentElement.lang==="tr"?"en":"tr";document.documentElement.lang=next;document.querySelectorAll("[data-tr][data-en]").forEach(el=>{if(el.dataset[next]!==undefined)el.innerHTML=el.dataset[next]});lang.textContent=next==="tr"?"EN":"TR";lang.setAttribute("aria-label",next==="tr"?"Switch language":"Türkçe'ye geç")});
}
})();