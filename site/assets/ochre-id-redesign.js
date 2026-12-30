(() => {
"use strict";
const passport=document.querySelector("#passport-panel");
if(!passport||document.documentElement.dataset.ochreIdRedesign)return;
document.documentElement.dataset.ochreIdRedesign="ready";
const $=(s,r=document)=>r.querySelector(s);
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const safeGet=(k,d="")=>{try{return localStorage.getItem(k)||d;}catch{return d;}};
const safeSet=(k,v)=>{try{localStorage.setItem(k,v);return true;}catch{return false;}};
const motionOK=!matchMedia("(prefers-reduced-motion: reduce)").matches;
const icons={
fox:"M4 8 3 3l5 3h8l5-3-1 5 1 7-5 5H8l-5-5 1-7Zm4 3h.01M16 11h.01M9 16q3 2 6 0",
owl:"M3 7 5 3l5 3h4l5-3 2 4v9l-4 5H7l-4-5V7Zm5 4a2 2 0 1 0 0 .01M16 11a2 2 0 1 0 0 .01M10 16l2 2 2-2",
cat:"M4 9 3 3l6 4h6l6-4-1 6v7l-8 5-8-5V9Zm4 3h.01M16 12h.01M9 16q3 2 6 0",
bear:"M5 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm14 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM4 10q0-4 8-4t8 4v7q-3 5-8 5t-8-5v-7Zm5 3h.01M15 13h.01M10 17q2 2 4 0",
mountain:"m2 20 7-12 4 6 3-5 6 11H2Zm7-12 2-4 3 5",
wave:"M2 9q3-5 6 0t6 0 6 0 2 0M2 15q3-5 6 0t6 0 6 0 2 0",
flame:"M12 22q-8 0-8-8 0-5 5-10 0 5 3 6 1-5 4-8 0 7 4 12 0 8-8 8Zm0-3q3 0 3-3 0-2-2-4-1 3-3 4 0 3 2 3Z",
leaf:"M20 4Q7 3 4 10q-2 6 4 7 7 2 12-13ZM4 21q4-9 12-13",
star:"m12 2 2.8 6.1 6.7.8-4.9 4.6 1.3 6.6L12 16.7l-5.9 3.4 1.3-6.6-4.9-4.6 6.7-.8L12 2Z",
moon:"M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z",
diamond:"m12 2 9 10-9 10L3 12 12 2Zm-9 10h18M12 2l-3 10 3 10 3-10-3-10Z",
compass:"M12 2v3m0 14v3M2 12h3m14 0h3M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4 6-2 6-6 2 2-6 6-2Z"};
const avatars=[["fox","Tilki"],["owl","Baykuş"],["cat","Kedi"],["bear","Ayı"],["mountain","Dağ"],["wave","Dalga"],["flame","Alev"],["leaf","Yaprak"],["star","Yıldız"],["moon","Ay"],["diamond","Elmas"],["compass","Pusula"]];
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+(icons[k]||icons.star)+'" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const top=$(".passport-top",passport),oldNav=$(".passport-nav",passport),oldSteps=$("#passport-auth-steps",passport);
oldNav?.remove();if(oldSteps)oldSteps.hidden=true;
const title=$("#passport-title",passport);if(title)title.textContent="";
const intro=$(".account-intro"),footnote=$(".account-footnote");if(intro)intro.hidden=true;if(footnote)footnote.hidden=true;
passport.classList.add("id-workspace");
const shell=make("div","id-workspace-shell"),nav=make("nav","id-tab-nav"),content=make("div","id-tab-content");
nav.setAttribute("aria-label","Ochre ID bölümleri");nav.setAttribute("role","tablist");nav.setAttribute("aria-orientation","horizontal");
const defs=[
["profile","Profil","profile-panel","M4 4h16v16H4z M8 9h8M8 13h5"],
["security","Güvenlik","security-panel","M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z"],
["games","Oyunlar","games-panel","M5 7h14a3 3 0 0 1 3 3v7a2 2 0 0 1-3 2l-3-3H8l-3 3a2 2 0 0 1-3-2v-7a3 3 0 0 1 3-3Zm3 3v5m-2.5-2.5h5"],
["friends","Arkadaşlar","friends-panel","M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m5-9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-7a4 4 0 0 1 0 8m2 3a4 4 0 0 1 3 4v1"],
["cloud","Bulut","cloud-panel","M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9Zm5-7v8m-3-3 3 3 3-3"]];
const panels=new Map(),buttons=new Map();
defs.forEach(([key,label,id,path],i)=>{
const b=make("button","id-tab-button");b.type="button";b.dataset.tab=key;b.setAttribute("role","tab");b.setAttribute("aria-label",label);b.setAttribute("aria-controls",id);b.setAttribute("aria-selected",String(i===0));b.tabIndex=i===0?0:-1;
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>'+label+'</span>';nav.append(b);buttons.set(key,b);
const p=make("section","id-tab-panel");p.id=id;p.dataset.panel=key;p.hidden=i!==0;p.setAttribute("role","tabpanel");p.tabIndex=0;p.setAttribute("aria-labelledby",id+"-heading");
const hd=make("div","id-panel-heading"),h=make("h2","",label);h.id=id+"-heading";hd.append(h);p.append(hd);content.append(p);panels.set(key,p);
});
shell.append(nav,content);if(top)passport.insertBefore(shell,top.nextSibling);else passport.append(shell);
const profile=panels.get("profile"),security=panels.get("security"),games=panels.get("games"),friends=panels.get("friends"),cloud=panels.get("cloud");
const identity=$("#identity-section"),stats=$(".player-stats",passport),profileForm=$("#profile-form"),sec=$("#security-section"),gameSec=$("#games-section"),friendSec=$("#friends-section"),cloudSec=$("#cloud-section"),connections=$("#connections-section"),purchases=$("#purchases-section"),achievements=$("#achievements-section"),history=$("#history-section"),exportTools=$(".account-data-tools",passport),dash=$("#dashboard-status",passport),signOut=$("#sign-out",passport);
if(identity)profile.append(identity);if(stats)profile.append(stats);if(profileForm)profile.append(profileForm);
if(sec)security.append(sec);if(exportTools)security.append(exportTools);
if(gameSec)games.append(gameSec);if(purchases)games.append(purchases);if(achievements)games.append(achievements);if(history)games.append(history);
if(friendSec)friends.append(friendSec);if(cloudSec)cloud.append(cloudSec);if(connections)cloud.append(connections);
if(dash)passport.append(dash);if(signOut&&top)top.append(signOut);
const avatarNode=$("#passport-player-avatar"),playerName=$("#passport-player-name"),playerId=$("#player-id"),copyId=$("#copy-player-id");
const identityCopy=$(".identity-copy",identity);
if(avatarNode){
 const button=make("button","id-avatar-button");button.id=avatarNode.id;button.type="button";button.setAttribute("aria-label","Avatarı değiştir");avatarNode.replaceWith(button);
}
const avatarButton=$("#passport-player-avatar");
let profileUser=document.documentElement.dataset.ochreUsername||"";
let profileUserId=document.documentElement.dataset.ochreUserId||"guest";
let bioKey="ochre-id-bio:"+profileUserId;
let profileBio=safeGet(bioKey,"");
let currentCountry=safeGet("ochre-id-country",""),selectedCountry=currentCountry;
let savedName=$("#display-name")?.value?.trim()||"";
if(identity){
 identity.classList.add("id-profile-hero");
 const usernameNode=make("small","id-profile-username",profileUser?"@"+profileUser:"");
 usernameNode.hidden=!profileUser;
 usernameNode.setAttribute("aria-label","Ochre kullanıcı adı");
 if(identityCopy){identityCopy.replaceChildren(playerName,usernameNode);}
 const statusDot=make("span","id-profile-status-dot");
 statusDot.setAttribute("role","img");statusDot.setAttribute("aria-label","Oturum açık");
 identity.replaceChildren(avatarButton,identityCopy,statusDot);
}
if(avatarButton)avatarButton.addEventListener("click",openAvatar);
if(identity&&playerId&&copyId){
 const idRow=make("div","id-player-id-row");
 playerId.parentNode?.insertBefore(idRow,playerId);
 idRow.append(playerId,copyId);
 copyId.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><span class="sr-only">Kopyala</span>';
 copyId.setAttribute("aria-label","Ochre ID kimliğini kopyala");copyId.title="Ochre ID kimliğini kopyala";
 profile.append(idRow);
}
const warningRow=make("div","id-username-warning");
const warningText=make("span","","Kullanıcı adı doğrulanamadı");
const verifyButton=make("button","id-username-verify","Doğrula");verifyButton.type="button";
verifyButton.addEventListener("click",()=>{
 const claim=$("#claim-account-form");
 if(claim&&!claim.hidden){activate("security");window.setTimeout(()=>$("#claim-username")?.focus(),80);}
 else{const status=$("#profile-status");if(status)status.textContent="Bu hesap için kullanıcı adı doğrulama işlemi kullanılamıyor.";}
});
warningRow.append(warningText,verifyButton);warningRow.hidden=Boolean(profileUser);profile.append(warningRow);
const statsShell=make("section","id-stat-capsule");statsShell.setAttribute("aria-label","Oyuncu istatistikleri");
const statGrid=make("div","id-stat-grid");
const statValueNodes=[];
[
 ["#stat-games","Oyun"],
 ["#stat-playtime","Oynama süresi"],
 ["#stat-achievements","Başarım"]
].forEach(([selector,label])=>{
 const source=$(selector),item=make("div","id-stat-item"),value=make("strong","id-stat-value","0");
 value.textContent=source?.textContent?.trim()||"0";
 item.append(value,make("span","id-stat-label",label));statGrid.append(item);statValueNodes.push({source,value,selector});
});
const levelRow=make("div","id-level-row");
const levelValue=make("strong","id-level-value","Seviye 1");
const xpValue=make("span","id-xp-value","0 XP");
levelRow.append(levelValue,xpValue);
const xpTrack=make("div","id-xp-track"),xpFill=make("span","");xpTrack.append(xpFill);
statsShell.append(statGrid,levelRow,xpTrack);profile.append(statsShell);
if(stats)stats.hidden=true;
const syncProfileStats=()=>{
 statValueNodes.forEach(({source,value,selector})=>{
  const raw=source?.textContent?.trim()||"0";
  value.textContent=raw&&raw!=="—"&&raw!=="-"?raw:(selector==="#stat-playtime"?"0 dk":"0");
 });
 const rawLevel=$("#stat-level")?.textContent?.trim()||"Lv. 1";
 levelValue.textContent="Seviye "+rawLevel.replace(/^Lv\.?\s*/i,"").replace(/^Seviye\s*/i,"");
 xpValue.textContent=$("#stat-xp")?.textContent?.trim()||"0 XP";
 xpFill.style.width="0%";
};
const statObserver=new MutationObserver(syncProfileStats);
["#stat-games","#stat-playtime","#stat-achievements","#stat-level","#stat-xp"].map(selector=>$(selector)).filter(Boolean).forEach(node=>statObserver.observe(node,{childList:true,characterData:true,subtree:true}));
syncProfileStats();
const profileForm=$("#profile-form");
const displayInput=$("#display-name");
const profileStatus=$("#profile-status");
const saveButton=$('button[type="submit"]',profileForm);
const formHint=make("small","id-profile-save-hint","Kaydedilecek değişiklik yok.");
const countryCodes="AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" "),countryLocale=document.documentElement.lang==="en"?"en":"tr",regionNames=new Intl.DisplayNames([countryLocale],{type:"region"}),flagFor=code=>code.toUpperCase().split("").map(char=>String.fromCodePoint(127397+char.charCodeAt(0))).join(""),countryNames=Object.fromEntries(countryCodes.map(code=>{let name=code;try{name=regionNames.of(code)||code;}catch{}return [code,flagFor(code)+" "+name];}));
const countrySelect=make("select","id-country-select");countrySelect.id="id-country-select";countrySelect.setAttribute("aria-label","Ülke");
countrySelect.innerHTML='<option value="">Ülke seçilmedi</option>'+Object.entries(countryNames).sort((a,b)=>a[1].localeCompare(b[1],countryLocale)).map(([code,label])=>'<option value="'+code+'">'+label+'</option>').join("");
const bioInput=make("textarea","id-profile-bio-input");bioInput.id="id-profile-bio-input";bioInput.maxLength=160;bioInput.rows=2;bioInput.placeholder="Kendini kısaca tanıt…";bioInput.value=profileBio;
const bioCount=make("span","id-profile-bio-count",profileBio.length+"/160");
const resizeBio=()=>{bioInput.style.height="auto";bioInput.style.height=Math.min(240,Math.max(96,bioInput.scrollHeight))+"px";};
const field=(labelText,control,helperText,count)=>{
 const wrap=make("div","id-profile-field"),head=make("div","id-profile-field-head"),label=make("label","",labelText);
 label.htmlFor=control.id;head.append(label);
 if(helperText||count){const meta=make("div","id-profile-field-meta");if(helperText)meta.append(make("small","",helperText));if(count)meta.append(count);wrap.append(head,control,meta);}
 else wrap.append(head,control);
 return wrap;
};
displayInput.placeholder="Oyuncu adı";
const nameCount=make("span","id-profile-field-count",displayInput.value.length+"/24");
const nameField=field("Görünen ad",displayInput,"2–24 karakter",nameCount);
const countryField=field("Ülke",countrySelect);
const bioHint=make("small","","Biyografi yalnızca bu cihazda saklanır.");
const bioField=field("Hakkımda",bioInput,bioHint.textContent,bioCount);
const bioMeta=bioField.querySelector(".id-profile-field-meta");bioMeta?.replaceChildren(bioHint,bioCount);
if(profileForm){
 profileForm.classList.add("id-profile-edit-form");
 profileForm.replaceChildren(nameField,countryField,bioField,saveButton,formHint,profileStatus);
 saveButton.classList.add("id-profile-save");saveButton.textContent="Kaydet";
 countrySelect.value=currentCountry;
 const updateSaveState=()=>{
  nameCount.textContent=displayInput.value.length+"/24";
  bioCount.textContent=bioInput.value.length+"/160";
  const dirty=displayInput.value.trim()!==savedName||countrySelect.value!==currentCountry||bioInput.value.trim()!==profileBio;
  saveButton.disabled=!dirty;
  formHint.textContent=dirty?"Değişikliklerin kaydedilmeye hazır.":"Kaydedilecek değişiklik yok.";
 };
 displayInput.addEventListener("input",updateSaveState);
 countrySelect.addEventListener("change",()=>{selectedCountry=countrySelect.value;updateSaveState();});
 bioInput.addEventListener("input",()=>{resizeBio();updateSaveState();});
 resizeBio();updateSaveState();
 document.addEventListener("ochre-profile-saved",()=>{
  savedName=displayInput.value.trim();
  const nextBio=bioInput.value.trim(),nextCountry=countrySelect.value;
  const bioStored=safeSet(bioKey,nextBio),countryStored=safeSet("ochre-id-country",nextCountry);
  if(!bioStored||!countryStored){profileStatus.textContent="Bazı profil tercihleri bu cihazda saklanamadı.";return;}
  profileBio=nextBio;currentCountry=nextCountry;selectedCountry=nextCountry;updateSaveState();
 });
}
if(sec){
const score=make("div","id-security-overview");score.innerHTML='<div class="id-security-ring"><span>—</span><small>PUAN</small></div><div><strong>Güvenlik durumu</strong><p>Sayısal güvenlik puanı servisi bağlı değil.</p><div class="id-security-tip" id="id-security-tip">İki adımlı doğrulama durumu kontrol ediliyor.</div></div>';
const secHeading=$(".section-heading",sec);if(secHeading)secHeading.after(score);
const devices=make("div","id-security-group");devices.innerHTML='<h4>Oturum açmış cihazlar</h4><div class="id-device-row"><span class="id-device-icon">▣</span><div><strong>Bu cihaz</strong><small>Mevcut oturum</small></div><span class="id-device-current">BU CİHAZ</span></div><p class="id-data-note">Diğer cihazların ayrıntılı listesi mevcut hesap API’sinde bulunmuyor. Diğer cihazlardan çıkış yapma işlemi kullanılabilir.</p>';sec.append(devices);
const timeline=make("div","id-security-group");timeline.innerHTML='<h4>Son güvenlik etkinliği</h4><p class="id-data-note">Güvenlik etkinliği zaman çizelgesi için ayrı bir olay kaydı servisi bağlı değil.</p>';sec.append(timeline);
const tipSync=()=>{const state=$("#mfa-state")?.textContent?.trim().toLocaleUpperCase("tr-TR")||"",tip=$("#id-security-tip");if(tip)tip.textContent=state.includes("ETKİN")||state.includes("ENABLED")?"İki adımlı doğrulama etkin. Kurtarma kodlarını güvenli yerde sakla.":"İki adımlı doğrulamayı etkinleştirerek hesabına ek koruma ekleyebilirsin.";};
if($("#mfa-state"))new MutationObserver(tipSync).observe($("#mfa-state"),{childList:true,characterData:true,subtree:true});tipSync();
}
const search=make("label","id-search-wrap");search.innerHTML='<span class="id-search-icon" aria-hidden="true">⌕</span><input id="id-game-search" type="search" placeholder="Kütüphanende ara…" aria-label="Oyun ara">';
if(gameSec){const list=$(".game-list",gameSec);if(list){gameSec.insertBefore(search,list);const recent=make("div","id-recent-shelf");recent.innerHTML="<div><strong>Son Oynanan</strong><span>Oyun verisi bağlanınca dolacak.</span></div>";gameSec.insertBefore(recent,list);}}
const gameModal=make("div","id-game-detail");gameModal.hidden=true;gameModal.setAttribute("role","dialog");gameModal.setAttribute("aria-modal","true");gameModal.setAttribute("aria-label","Oyun ayrıntıları");gameModal.innerHTML='<div class="id-sheet-backdrop" data-close-game></div><div class="id-game-sheet"><button type="button" class="id-sheet-close" data-close-game aria-label="Kapat">×</button><span class="id-sheet-kicker">OYUN KÜTÜPHANESİ</span><h3 id="id-game-title"></h3><p id="id-game-meta"></p><div class="id-game-session-meta"><p id="id-game-playtime">Son oturum süresi: -</p><p id="id-game-last-played">Son oynama: -</p></div><a id="id-game-action" class="id-game-action" hidden>Oyun sayfasını görüntüle</a><button type="button" class="id-game-return" data-close-game>Kütüphaneye dön</button></div>';document.body.append(gameModal);
if(gameSec)gameSec.addEventListener("click",e=>{const card=e.target.closest(".game-card");if(!card)return;$("#id-game-title",gameModal).textContent=$("h4",card)?.textContent||"Oyun";const title=$("#id-game-title",gameModal).textContent;$("#id-game-meta",gameModal).textContent=[...card.querySelectorAll("p,.game-state")].map(n=>n.textContent.trim()).filter(Boolean).join(" · ")||"Oyun verisi bağlanınca dolacak.";const session=[...document.querySelectorAll("#activity-list .activity-row")].find(row=>(row.querySelector("strong")?.textContent||"").trim()===title);$("#id-game-playtime",gameModal).textContent="Son oturum süresi: "+(session?.querySelector("small")?.textContent?.trim()||"-");$("#id-game-last-played",gameModal).textContent="Son oynama: "+(session?.querySelector("span")?.textContent?.trim()||"-");const action=$("#id-game-action",gameModal),isKokvara=title.toLocaleLowerCase("tr-TR").includes("kokvara oath");action.hidden=false;if(isKokvara){action.href="/games/kokvara-oath/";action.textContent="Oyun sayfasını görüntüle";action.removeAttribute("aria-disabled");}else{action.removeAttribute("href");action.setAttribute("aria-disabled","true");action.textContent="Oyun sayfası henüz yok";}gameModal.hidden=false;});
gameModal.addEventListener("click",e=>{if(e.target.closest("[data-close-game]"))gameModal.hidden=true;});
$("#id-game-search").addEventListener("input",e=>{const q=e.target.value.trim().toLocaleLowerCase("tr-TR");document.querySelectorAll("#games-list .game-card").forEach(card=>card.hidden=!card.textContent.toLocaleLowerCase("tr-TR").includes(q));});
if($("#friend-search-form")){const active=make("div","id-active-friends");active.innerHTML="<strong>Aktif Şimdi</strong><p>Çevrimiçi durum bilgisi bağlı değil.</p>";$("#friend-search-form").after(active);active.after(make("p","id-data-note","Arkadaş listesi gerçek hesap verisinden yüklenir. Çevrimiçi durumları için presence servisi bağlı değil."));}
const friendList=$("#friends-list");
if(friendList)new MutationObserver(()=>{
 if(friendList.querySelector(".id-friend-group"))return;
 const rows=[...friendList.querySelectorAll(".friend-row")];if(!rows.length)return;
 rows.forEach(row=>{if(!row.querySelector(".id-presence-dot")){const dot=make("span","id-presence-dot");dot.setAttribute("role","img");dot.setAttribute("aria-label",document.documentElement.lang==="en"?"Presence unavailable":"Çevrimiçi durumu bağlı değil");row.querySelector(".friend-identity")?.append(dot);}});
 const incoming=rows.filter(row=>/INCOMING REQUEST|GELEN İSTEK/i.test(row.querySelector(".friend-state")?.textContent||""));
 const accepted=rows.filter(row=>/FRIEND|ARKADAŞ/i.test(row.querySelector(".friend-state")?.textContent||""));
 const other=rows.filter(row=>!incoming.includes(row)&&!accepted.includes(row));
 const groups=[["Gelen İstekler",incoming],["Arkadaşların",accepted],["Diğer",other]].filter(([,items])=>items.length);
 friendList.replaceChildren();
 groups.forEach(([label,items])=>{const group=make("section","id-friend-group"),heading=make("h4","id-friend-group-title",label);group.append(heading,...items);friendList.append(group);});
}).observe(friendList,{childList:true});
const activityRows=$("#activity-list"),libraryList=$("#games-list"),recentShelf=$("#games-section .id-recent-shelf");
function renderRecentShelf(){if(!activityRows||!recentShelf)return;const rows=[...activityRows.querySelectorAll(".activity-row")].slice(0,6);const heading=make("div","id-recent-heading","Son Oynanan"),track=make("div","id-recent-track");if(!rows.length)track.append(make("p","id-data-note","Oyun verisi bağlanınca dolacak."));rows.forEach(row=>{const title=row.querySelector("strong")?.textContent?.trim()||"Oyun",card=make("button","id-recent-card");card.type="button";card.append(make("strong","",title),make("span","",row.querySelector("span")?.textContent?.trim()||"-"),make("small","",row.querySelector("small")?.textContent?.trim()||"-"));card.addEventListener("click",()=>{const target=[...(libraryList?.querySelectorAll(".game-card")||[])].find(item=>(item.querySelector("h4")?.textContent||"").trim()===title);target?.click();});track.append(card);});recentShelf.replaceChildren(heading,track);}
if(activityRows){new MutationObserver(renderRecentShelf).observe(activityRows,{childList:true,subtree:true});renderRecentShelf();}
function decorateGameCards(){if(!libraryList)return;const cards=[...libraryList.querySelectorAll(".game-card")];cards.forEach(card=>{if(card.querySelector(".id-game-cover"))return;const title=card.querySelector("h4")?.textContent?.trim()||"Oyun",cover=make("div","id-game-cover");if(title.toLocaleLowerCase("tr-TR").includes("kokvara oath")){const image=make("img","id-game-cover-image");image.src="/assets/kokvara-hero-background.png";image.alt="Kokvara Oath kapak görseli";cover.append(image);}else{cover.append(make("strong","id-game-cover-title",title),make("small","id-game-cover-note","Kapak görseli hazırlanıyor"));}card.prepend(cover);});const first=cards.find(card=>(card.querySelector("h4")?.textContent||"").toLocaleLowerCase("tr-TR").includes("kokvara oath"));if(first&&libraryList.firstElementChild!==first)libraryList.insertBefore(first,libraryList.firstElementChild);}
if(libraryList){new MutationObserver(decorateGameCards).observe(libraryList,{childList:true,subtree:true});decorateGameCards();}
if(cloudSec){const storage=make("div","id-storage-overview");storage.innerHTML='<div class="id-storage-ring">—</div><div><strong>Depolama kullanımı</strong><p>Kota ve dosya boyutu ölçümü mevcut kayıt API’sinde bulunmuyor.</p></div>';const list=$(".save-list",cloudSec);if(list)cloudSec.insertBefore(storage,list);cloudSec.append(make("p","id-data-note","Kayıt revizyonları ve güncelleme zamanları gösterilir. Boyut ve senkron çakışması bilgisi mevcut veri modelinde bulunmuyor."));}const platformPlan=make("div","id-platform-plan");platformPlan.innerHTML='<div><span>Steam</span><strong>Planlanan</strong></div><div><span>Google Play</span><strong>Planlanan</strong></div>';if(connections)connections.append(platformPlan);
const confirm=make("div","id-confirm-bar");confirm.hidden=true;confirm.setAttribute("role","group");confirm.setAttribute("aria-label","Değişiklik onayı");confirm.innerHTML='<span id="id-confirm-label">Değişiklik kaydedilsin mi?</span><div><button type="button" class="id-confirm-yes">Evet</button><button type="button" class="id-confirm-no">Hayır</button></div>';document.body.append(confirm);
const modal=make("div","id-avatar-modal");modal.hidden=true;modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-labelledby","id-avatar-modal-title");
modal.innerHTML='<div class="id-modal-backdrop" data-avatar-close></div><div class="id-avatar-sheet"><div class="id-modal-top"><div><span>OCHRE ID / PROFİL</span><h2 id="id-avatar-modal-title">Avatar seç</h2></div><button type="button" class="id-modal-close" data-avatar-close aria-label="Kapat">×</button></div><div class="id-avatar-preview"><div id="id-avatar-preview-icon"></div><strong id="id-avatar-preview-name">Oyuncu</strong><small id="id-avatar-preview-handle">Ochre ID</small></div><div class="id-avatar-grid" id="id-avatar-grid"></div><p class="id-local-note">Avatar tercihi bu cihazda saklanır; hesaplar arasında eşitlenmez.</p></div>';document.body.append(modal);
let currentAvatar=safeGet("ochre-id-avatar","star"),selectedAvatar=currentAvatar,currentCountry=safeGet("ochre-id-country",""),selectedCountry=currentCountry,savedName=$("#display-name")?.value||"",pending=null;
function renderAvatar(key){if(!avatarButton)return;avatarButton.dataset.avatarKey=key;avatarButton.innerHTML=icon(key)+'<span class="id-avatar-pencil" aria-hidden="true">✎</span>';avatarButton.setAttribute("aria-label","Avatarı değiştir: "+(avatars.find(x=>x[0]===key)?.[1]||"Avatar"));}
function showConfirm(label,yes,no){pending={yes,no};$("#id-confirm-label",confirm).textContent=label;confirm.hidden=false;confirm.classList.add("is-visible");}
function hideConfirm(){confirm.hidden=true;confirm.classList.remove("is-visible");pending=null;}
function closeAvatar(){selectedAvatar=currentAvatar;renderAvatar(currentAvatar);modal.classList.remove("is-open");modal.hidden=true;hideConfirm();}
function saveAvatar(){currentAvatar=selectedAvatar;safeSet("ochre-id-avatar",currentAvatar);renderAvatar(currentAvatar);syncProfileCompletion();closeAvatar();hideConfirm();}
function cancelAvatar(){closeAvatar();hideConfirm();}
function openAvatar(){selectedAvatar=currentAvatar;renderAvatar(currentAvatar);$("#id-avatar-preview-icon",modal).innerHTML=icon(currentAvatar);$("#id-avatar-preview-name",modal).textContent=playerName?.textContent||"Oyuncu";$("#id-avatar-preview-handle",modal).textContent=playerId?.textContent||"Ochre ID";$("#id-avatar-grid",modal).querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.avatar===currentAvatar)));modal.hidden=false;if(motionOK)modal.classList.add("is-open");$(".id-modal-close",modal)?.focus();}
const grid=$("#id-avatar-grid",modal);
avatars.forEach(([key,label])=>{const b=make("button","id-avatar-option");b.type="button";b.dataset.avatar=key;b.setAttribute("aria-label",label);b.innerHTML=icon(key)+"<span>"+label+"</span>";b.addEventListener("click",()=>{selectedAvatar=key;renderAvatar(key);$("#id-avatar-preview-icon",modal).innerHTML=icon(key);grid.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));showConfirm("Avatar değişikliği kaydedilsin?",saveAvatar,cancelAvatar);});grid.append(b);});
countrySelect.value=currentCountry;
function setCountry(code){currentCountry=code;safeSet("ochre-id-country",code);$("#id-country-value").textContent=countryNames[code]||"Ülke seçilmedi";countrySelect.value=code;syncProfileCompletion();}
if(currentCountry)setCountry(currentCountry);
countrySelect.addEventListener("change",()=>{selectedCountry=countrySelect.value;showConfirm("Ülke değişikliği kaydedilsin?",()=>{setCountry(selectedCountry);hideConfirm();},()=>{countrySelect.value=currentCountry;hideConfirm();});});
modal.addEventListener("click",e=>{if(e.target.closest("[data-avatar-close]"))closeAvatar();});
confirm.querySelector(".id-confirm-yes").addEventListener("click",()=>pending?.yes?.());
confirm.querySelector(".id-confirm-no").addEventListener("click",()=>pending?.no?.());
if(profileForm){
const input=$("#display-name"),status=$("#profile-status");
input?.addEventListener("input",()=>{if(input.value.trim()===savedName){hideConfirm();return;}showConfirm("Görünen ad değişikliği kaydedilsin?",()=>profileForm.requestSubmit(),()=>{input.value=savedName;hideConfirm();});});
if(status)new MutationObserver(()=>{const s=status.textContent||"";if(s.includes("güncellendi")||s.includes("updated")){savedName=input.value;if(playerName)playerName.textContent=savedName||"Oyuncu";hideConfirm();}}).observe(status,{childList:true,characterData:true,subtree:true});
if(playerName)new MutationObserver(()=>{savedName=input?.value||savedName;}).observe(playerName,{childList:true,characterData:true,subtree:true});
}
function activate(key){panels.forEach((p,k)=>{const active=k===key;p.hidden=!active;p.classList.toggle("is-active",active);const button=buttons.get(k);button?.setAttribute("aria-selected",String(active));if(button)button.tabIndex=active?0:-1;button?.classList.toggle("is-active",active);});passport.dataset.activeTab=key;syncMobile();}
function moveTab(event,container){const current=event.target.closest("[data-tab]");if(!current)return;const keys=defs.map(item=>item[0]);let index=keys.indexOf(current.dataset.tab);if(event.key==="ArrowRight"||event.key==="ArrowDown")index=(index+1)%keys.length;else if(event.key==="ArrowLeft"||event.key==="ArrowUp")index=(index-1+keys.length)%keys.length;else if(event.key==="Home")index=0;else if(event.key==="End")index=keys.length-1;else return;event.preventDefault();const key=keys[index];activate(key);const target=container.querySelector('[data-tab="'+key+'"]');target?.focus();}
nav.addEventListener("keydown",event=>moveTab(event,nav));
nav.addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)activate(b.dataset.tab);});
const mobile=make("nav","id-mobile-nav");mobile.id="id-mobile-nav";mobile.setAttribute("aria-label","Ochre ID alt gezinme");mobile.setAttribute("role","tablist");mobile.setAttribute("aria-orientation","horizontal");
defs.forEach(([key])=>{const b=make("button","id-mobile-tab");b.type="button";b.dataset.tab=key;b.setAttribute("role","tab");b.setAttribute("aria-label",defs.find(item=>item[0]===key)?.[1]||key);b.setAttribute("aria-controls",defs.find(item=>item[0]===key)?.[2]||"");b.innerHTML=buttons.get(key).innerHTML;b.addEventListener("click",()=>activate(key));mobile.append(b);});document.body.append(mobile);mobile.hidden=passport.hidden;
function syncMobile(){mobile.querySelectorAll("[data-tab]").forEach(b=>{const active=b.dataset.tab===passport.dataset.activeTab;b.classList.toggle("is-active",active);b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;});}
mobile.addEventListener("keydown",event=>moveTab(event,mobile));
activate("profile");
function onPassport(){mobile.hidden=passport.hidden;if(passport.hidden)return;profileUser=document.documentElement.dataset.ochreUsername||"";profileUserId=document.documentElement.dataset.ochreUserId||"guest";bioKey="ochre-id-bio:"+profileUserId;const username=$("#id-profile-username");if(username)username.textContent=profileUser?"@"+profileUser:"Kullanıcı adı doğrulanamadı";profileBio=safeGet(bioKey,"");if(bioInput){bioInput.value=profileBio;bioCount.textContent=profileBio.length+" / 160";bioSave.disabled=true;}if(bioPreviewNode){bioPreviewNode.textContent=profileBio;bioPreviewNode.hidden=!profileBio;}const input=$("#display-name");if(input?.value)savedName=input.value;renderAvatar(currentAvatar);if(currentCountry)setCountry(currentCountry);syncProfileCompletion();}
new MutationObserver(onPassport).observe(passport,{attributes:true,attributeFilter:["hidden"]});if(!passport.hidden)onPassport();
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!modal.hidden)closeAvatar();if(!gameModal.hidden)gameModal.hidden=true;}});
if(copyId)copyId.addEventListener("click",()=>{copyId.textContent="✓";window.setTimeout(()=>copyId.textContent="Kopyala",1100);});
})();