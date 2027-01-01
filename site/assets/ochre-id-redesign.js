(() => {
"use strict";
const passport=document.querySelector("#passport-panel");
if(!passport||document.documentElement.dataset.ochreIdRedesign)return;
document.documentElement.dataset.ochreIdRedesign="ready";
const $=(s,r=document)=>r.querySelector(s);
const sizeInlineIcons=root=>{if(!root)return;root.querySelectorAll("svg").forEach(svg=>{if(!svg.hasAttribute("width"))svg.setAttribute("width","24");if(!svg.hasAttribute("height"))svg.setAttribute("height","24");});};
sizeInlineIcons(document);
new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1){if(node.matches?.("svg")){if(!node.hasAttribute("width"))node.setAttribute("width","24");if(!node.hasAttribute("height"))node.setAttribute("height","24");}sizeInlineIcons(node);}}))).observe(document.documentElement,{childList:true,subtree:true});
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
const icon=k=>'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+(icons[k]||icons.star)+'" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const top=$(".passport-top",passport),oldNav=$(".passport-nav",passport),oldSteps=$("#passport-auth-steps",passport);
oldNav?.remove();oldSteps?.remove();
const title=$("#passport-title",passport);if(title)title.textContent="";
const intro=$(".account-intro"),footnote=$(".account-footnote");if(intro)intro.hidden=true;if(footnote)footnote.hidden=true;
passport.classList.add("id-workspace");
const shell=make("div","id-workspace-shell"),nav=make("nav","id-tab-nav"),content=make("div","id-tab-content");
nav.setAttribute("aria-label","Ochre ID bölümleri");nav.setAttribute("role","tablist");nav.setAttribute("aria-orientation","horizontal");
const defs=[
["profile","Profil","profile-panel","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0"],
["security","Güvenlik","security-panel","M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z"],
["games","Oyunlar","games-panel","M5 7h14a3 3 0 0 1 3 3v7a2 2 0 0 1-3 2l-3-3H8l-3 3a2 2 0 0 1-3-2v-7a3 3 0 0 1 3-3Zm3 3v5m-2.5-2.5h5"],
["friends","Arkadaşlar","friends-panel","M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m5-9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-7a4 4 0 0 1 0 8m2 3a4 4 0 0 1 3 4v1"],
["cloud","Bulut","cloud-panel","M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9Zm5-7v8m-3-3 3 3 3-3"]];
const panels=new Map(),buttons=new Map();
defs.forEach(([key,label,id,path],i)=>{
const b=make("button","id-tab-button");b.type="button";b.dataset.tab=key;b.setAttribute("role","tab");b.setAttribute("aria-label",label);b.setAttribute("aria-controls",id);b.setAttribute("aria-selected",String(i===0));b.tabIndex=i===0?0:-1;
b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>'+label+'</span>';nav.append(b);buttons.set(key,b);
const p=make("section","id-tab-panel");p.id=id;p.dataset.panel=key;p.hidden=i!==0;p.setAttribute("role","tabpanel");p.tabIndex=0;p.setAttribute("aria-labelledby",id+"-heading");
const hd=make("div","id-panel-heading"),h=make("h2","",label);h.id=id+"-heading";hd.append(h);p.append(hd);content.append(p);panels.set(key,p);
});
shell.append(nav,content);if(top)passport.insertBefore(shell,top.nextSibling);else passport.append(shell);
const profile=panels.get("profile"),security=panels.get("security"),games=panels.get("games"),friends=panels.get("friends"),cloud=panels.get("cloud");
games.querySelector(".id-panel-heading")?.remove();games.setAttribute("aria-labelledby","id-games-heading-title");
const identity=$("#identity-section"),stats=$(".player-stats",passport),profileForm=$("#profile-form"),sec=$("#security-section"),gameSec=$("#games-section"),friendSec=$("#friends-section"),cloudSec=$("#cloud-section"),connections=$("#connections-section"),exportTools=$(".account-data-tools",passport),dash=$("#dashboard-status",passport),signOut=$("#sign-out",passport),passportTitle=$("#passport-title",passport),realLevelSource=$("#stat-level",stats||passport);
if(identity)profile.append(identity);if(stats){stats.hidden=true;stats.classList.add("id-profile-data-source");}if(profileForm)profile.append(profileForm);
if(sec){
 security.append(sec);
 const mfaPanel=$(".mfa-security-panel",sec);
 if(mfaPanel)mfaPanel.id="mfa-security-panel",mfaPanel.tabIndex=-1;
 const recoveryPanel=$("#recovery-code-panel",sec);
 const passwordForm=$("#game-password-form",sec);
 const emailForm=$("#email-change-form",sec);
 const claimForm=$("#claim-account-form",sec);
 const sessionAction=$("#sign-out-others",sec)?.closest(".security-actions");
 const place=(node,id)=>{const target=$("#"+id,sec);if(node&&target)target.append(node);};
 place(mfaPanel,"security-mfa-details");
 place(recoveryPanel,"security-recovery-details");
 place(passwordForm,"security-password-details");
 place(emailForm,"security-email-details");
 place(claimForm,"security-password-details");
 place(sessionAction,"security-sessions-actions");
 [mfaPanel,recoveryPanel,passwordForm,emailForm].forEach(node=>{if(node)node.hidden=true;});
 const reveal=(node,target)=>{
  if(!node)return;
  node.hidden=false;
  node.scrollIntoView({behavior:motionOK?"smooth":"auto",block:"center"});
  target?.focus({preventScroll:true});
 };
 const focusMfa=()=>{
  reveal(mfaPanel,$("#mfa-enroll",sec)?.hidden?$("#mfa-remove",sec):$("#mfa-enroll",sec));
 };
 const nextStepAction=$("#security-next-step-action",sec);
 let nextStepHandler=null;
 nextStepAction?.addEventListener("click",()=>nextStepHandler?.());
 $("#security-manage-mfa",sec)?.addEventListener("click",focusMfa);
 $("#id-security-focus-mfa",sec)?.addEventListener("click",focusMfa);
 $("#security-manage-recovery",sec)?.addEventListener("click",()=>{
  reveal(recoveryPanel,$("#recovery-codes-generate",sec));
 });
 $("#security-manage-password",sec)?.addEventListener("click",()=>{
  reveal(passwordForm,$("#game-password",sec));
 });
 let securityTelemetry=null;
 const dateText=value=>{
  if(!value)return "—";
  const date=new Date(value);
  if(Number.isNaN(date.getTime()))return "—";
  return new Intl.DateTimeFormat(document.documentElement.lang==="en"?"en-US":"tr-TR",{dateStyle:"medium",timeStyle:"short"}).format(date);
 };
 const setStatus=(id,status,tr,en)=>{
  const node=$("#"+id,sec);
  if(!node)return;
  node.dataset.status=status;
  node.textContent=document.documentElement.lang==="en"?en:tr;
 };
 const renderSecurityDashboard=()=>{
  const data=securityTelemetry;
  if(!data)return;
  const locale=document.documentElement.lang==="en"?"en":"tr";
  const level=String(data.assuranceLevel||"").toLowerCase();
  const measurable=[];
  const failed=[];
  const updateMetric=(key,value)=>{
   const row=sec.querySelector('[data-security-metric="'+key+'"]');
   if(!row)return;
   const label=row.querySelector("strong"),fill=row.querySelector(".security-meter i");
   if(value===null||value===undefined){
    row.dataset.available="false";
    if(label)label.textContent="—";
    if(fill)fill.style.width="0%";
    return;
   }
   row.dataset.available="true";
   if(label)label.textContent=value+"%";
   if(fill)fill.style.width=value+"%";
   measurable.push(value);
   if(value<100)failed.push(key);
  };
  updateMetric("password",null);
  updateMetric("mfa",data.mfaAvailable?(data.mfaEnabled?100:0):null);
  updateMetric("recovery",null);
  updateMetric("session",level==="aal2"?100:level==="aal1"?0:null);
  const score=measurable.length===4?Math.round(measurable.reduce((sum,value)=>sum+value,0)/measurable.length):null;
  const scoreValue=$("#security-score-value",sec),ring=$("#security-score-ring",sec);
  if(scoreValue)scoreValue.textContent=score===null?"—":String(score);
  if(ring){
   ring.style.setProperty("--security-score",score===null?"0":String(score));
   ring.setAttribute("aria-label",score===null?"Güvenlik puanı için yeterli veri yok":("Ölçülebilen kontrollerin güvenlik puanı: "+score+" / 100"));
  }
  const coverage=$("#security-score-coverage",sec);
  if(coverage)coverage.textContent=locale==="en"?measurable.length+" of 4 controls measured":measurable.length+" / 4 kontrol ölçüldü";
  const recommendation=$("#security-recommendations",sec);
  if(recommendation)recommendation.textContent=measurable.length?(locale==="en"?failed.length+" verifiable recommendation(s) remaining":failed.length+" doğrulanabilir öneri kaldı"):(locale==="en"?"Recommendation count unavailable":"Öneri sayısı hesaplanamıyor");
  const coverageLabel=$("#security-breakdown-coverage",sec);
  if(coverageLabel)coverageLabel.textContent=measurable.length+" / 4 ölçüldü";
  const active=$("#security-active-sessions",sec);
  if(active)active.textContent="1";
  const last=$("#security-last-login",sec);
  if(last)last.textContent=dateText(data.lastSignInAt);
  const alerts=$("#security-alert-count",sec);
  if(alerts)alerts.textContent="—";
  const mfaActive=Boolean(data.mfaAvailable&&data.mfaEnabled);
  setStatus("security-mfa-status",mfaActive?"active":data.mfaAvailable?"ready":"unknown",mfaActive?"Aktif":data.mfaAvailable?"Altyapı hazır":"Bilinmiyor",mfaActive?"Active":data.mfaAvailable?"Ready":"Unknown");
  setStatus("security-recovery-status","ready","Altyapı hazır","Ready");
  setStatus("security-password-status","active","Aktif","Active");
  const emailState=!data.emailApplicable?"na":data.emailVerified?"active":"ready";
  setStatus("security-email-status",emailState,!data.emailApplicable?"Kullanılmıyor":data.emailVerified?"Aktif":"Altyapı hazır",!data.emailApplicable?"Not used":data.emailVerified?"Active":"Ready");
  const emailDetail=$("#security-email-detail",sec);
  if(emailDetail)emailDetail.textContent=!data.emailApplicable?(locale==="en"?"This account does not use email":"Bu hesap e-posta kullanmıyor"):data.emailVerified?(locale==="en"?"Registered email verified":"Kayıtlı e-posta doğrulandı"):(locale==="en"?"Registered email is not verified":"Kayıtlı e-posta doğrulanmadı");
  const posture=$("#security-posture-status",sec);
  const nextStep=$("#security-next-step",sec);
  const nextTitle=$("#security-next-step-title",sec);
  const nextDescription=$("#security-next-step-description",sec);
  nextStepHandler=null;
  let postureState="unknown",postureText=locale==="en"?"Partially verified":"Kısmen doğrulandı";
  let actionTitle="",actionDescription="",actionLabel="";
  if(mfaActive&&(!data.emailApplicable||data.emailVerified)&&level==="aal2"){
   postureState="active";postureText=locale==="en"?"Protected":"Korunuyor";
   actionTitle=locale==="en"?"Your key protections are active":"Temel korumaların etkin";
   actionDescription=locale==="en"?"Review your recovery options periodically and keep this device secure.":"Kurtarma seçeneklerini düzenli aralıklarla gözden geçir ve bu cihazı güvende tut.";
   actionLabel=locale==="en"?"Review recovery options":"Kurtarma seçeneklerini incele";
   nextStepHandler=()=>reveal(recoveryPanel,$("#recovery-codes-generate",sec));
  }else if(data.mfaAvailable&&!mfaActive){
   postureState="attention";postureText=locale==="en"?"Protection incomplete":"Koruma eksik";
   actionTitle=locale==="en"?"Turn on two-step verification":"İki adımlı doğrulamayı etkinleştir";
   actionDescription=locale==="en"?"An authenticator app adds a second check when someone signs in.":"Kimlik doğrulama uygulaması, giriş sırasında ikinci bir doğrulama katmanı ekler.";
   actionLabel=locale==="en"?"Set up now":"Şimdi etkinleştir";
   nextStepHandler=focusMfa;
  }else if(data.emailApplicable&&!data.emailVerified){
   postureState="attention";postureText=locale==="en"?"Action recommended":"İşlem öneriliyor";
   actionTitle=locale==="en"?"Verify your account email":"Hesap e-postanı doğrula";
   actionDescription=locale==="en"?"A verified email helps with account notices and recovery.":"Doğrulanmış e-posta, hesap bildirimleri ve kurtarma işlemlerinde yardımcı olur.";
   actionLabel=locale==="en"?"Review email":"E-postayı incele";
   nextStepHandler=()=>reveal(emailForm,emailForm?.querySelector("input"));
  }else if(level==="aal1"){
   postureState="attention";postureText=locale==="en"?"Session assurance is basic":"Oturum güvencesi temel seviyede";
   actionTitle=locale==="en"?"Review your recovery options":"Kurtarma seçeneklerini gözden geçir";
   actionDescription=locale==="en"?"MFA is enabled, but this session reports the basic assurance level.":"MFA etkin; ancak bu oturum temel güvence seviyesini bildiriyor.";
   actionLabel=locale==="en"?"Review recovery options":"Kurtarma seçeneklerini incele";
   nextStepHandler=()=>reveal(recoveryPanel,$("#recovery-codes-generate",sec));
  }else{
   actionTitle=locale==="en"?"Some protection details are unavailable":"Bazı koruma bilgileri doğrulanamıyor";
   actionDescription=locale==="en"?"We only show account signals that the current service can verify.":"Yalnızca mevcut hizmetin doğrulayabildiği hesap sinyallerini gösteriyoruz.";
   actionLabel="";
  }
  if(posture){posture.dataset.status=postureState;const label=posture.querySelector("span");if(label)label.textContent=postureText;posture.setAttribute("aria-label",postureText);}
  if(nextTitle)nextTitle.textContent=actionTitle;
  if(nextDescription)nextDescription.textContent=actionDescription;
  if(nextStepAction){nextStepAction.hidden=!nextStepHandler;nextStepAction.innerHTML=(actionLabel?actionLabel:"")+ ' <span aria-hidden="true">↗</span>';}
  if(nextStep)nextStep.dataset.state=postureState;
  setStatus("security-breach-status","active","Aktif","Active");
  const activeCount=2+(mfaActive?1:0)+(data.emailApplicable&&data.emailVerified?1:0);
  const count=$("#security-protection-count",sec);
  if(count)count.textContent=activeCount+"/5";
  const protectionList=$("#security-protection-list",sec);
  if(protectionList){
   const controls=[
    {label:"İki Adımlı Doğrulama",active:mfaActive,known:Boolean(data.mfaAvailable)},
    {label:"Kurtarma Kodları",active:false,known:false},
    {label:"Parola Politikası",active:true,known:true},
    {label:"E-posta Doğrulama",active:Boolean(data.emailApplicable&&data.emailVerified),known:Boolean(data.emailApplicable)},
    {label:"İhlal Taraması",active:true,known:true}
   ];
   protectionList.replaceChildren();
   controls.forEach(control=>{
    const row=document.createElement("div");row.className="security-protection-item";
    row.dataset.state=control.active?"active":control.known?"missing":"unknown";
    const mark=document.createElement("span");mark.className="security-protection-mark";mark.setAttribute("aria-hidden","true");
    mark.textContent=control.active?"✓":"—";
    const label=document.createElement("span");label.textContent=control.label;
    row.append(mark,label);protectionList.append(row);
   });
  }
  const current=$("#security-current-device-detail",sec);
  if(current){
   const ua=navigator.userAgent||"";
   const device=/iPhone|Android|Mobile/i.test(ua)?"Telefon":/iPad|Tablet/i.test(ua)?"Tablet":"Bilgisayar";
   current.textContent=device+" · Etkin oturum";
  }
  const recent=$("#security-recent-list",sec);
  if(recent){
   recent.replaceChildren();
   if(data.lastSignInAt){
    const row=document.createElement("div");row.className="security-recent-row";
    const mark=document.createElement("span");mark.className="security-recent-mark";mark.setAttribute("aria-hidden","true");mark.textContent="↗";
    const copy=document.createElement("div"),title=document.createElement("strong"),detail=document.createElement("small");
    title.textContent="Başarılı giriş";detail.textContent=dateText(data.lastSignInAt);
    copy.append(title,detail);row.append(mark,copy);recent.append(row);
   }else{
    const empty=document.createElement("p");empty.className="security-empty-data";empty.textContent="Giriş geçmişi verisi bulunmuyor.";recent.append(empty);
   }
  }
 };
 document.addEventListener("ochre-security-telemetry",event=>{securityTelemetry=event.detail||null;renderSecurityDashboard();});
 document.addEventListener("ochre-language-change",renderSecurityDashboard);
 renderSecurityDashboard();
}

if(exportTools)security.append(exportTools);
if(gameSec)games.append(gameSec);
if(friendSec)friends.append(friendSec);if(cloudSec)cloud.append(cloudSec);if(connections)cloud.append(connections);

const gameList=$("#games-list",games),activityList=$("#activity-list",games);
const savesList=$("#saves-list",cloud),friendList=$("#friends-list",friends);
let gameSearchInput=null;
const gameModal=make("div","id-game-modal");
gameModal.hidden=true;gameModal.setAttribute("role","dialog");gameModal.setAttribute("aria-modal","true");
gameModal.setAttribute("aria-labelledby","id-game-modal-title");
gameModal.innerHTML='<div class="id-game-backdrop" data-game-close></div><section class="id-game-sheet"><header><span>OCHRE PLAY / GAME</span><button type="button" data-game-close aria-label="Kapat">×</button></header><h2 id="id-game-modal-title"></h2><p id="id-game-modal-platform"></p><div class="id-game-detail-grid"><div><small>OYUN DURUMU</small><strong id="id-game-modal-status">—</strong></div><div><small>SON OTURUM</small><strong id="id-game-modal-playtime">—</strong></div><div><small>SON OYNAMA</small><strong id="id-game-modal-last">—</strong></div></div><button class="id-game-modal-action" id="id-game-modal-action" type="button">Kütüphanede göster</button></section>';
document.body.append(gameModal);
function openGameModal(card){
 const title=card.querySelector("h4")?.textContent?.trim()||"Oyun";
 const platform=card.querySelector("p")?.textContent?.trim()||"—";
 const state=card.querySelector(".game-state")?.textContent?.trim()||"—";
 const activity=Array.from(activityList?.querySelectorAll(".activity-row")||[]).find(row=>row.querySelector("strong")?.textContent?.trim()===title);
 $("#id-game-modal-title",gameModal).textContent=title;
 $("#id-game-modal-platform",gameModal).textContent=platform;
 $("#id-game-modal-status",gameModal).textContent=state;
 $("#id-game-modal-playtime",gameModal).textContent=activity?.querySelector("small")?.textContent||"—";
 $("#id-game-modal-last",gameModal).textContent=activity?.querySelector("span")?.textContent||"Henüz oturum kaydı yok";
 gameModal.dataset.targetTitle=title;
 gameModal.hidden=false;
 requestAnimationFrame(()=>gameModal.classList.add("is-open"));
}
function closeGameModal(){gameModal.classList.remove("is-open");gameModal.hidden=true;}
gameModal.addEventListener("click",event=>{if(event.target.closest("[data-game-close]"))closeGameModal();});
$("#id-game-modal-action",gameModal).addEventListener("click",()=>{
 const title=gameModal.dataset.targetTitle;
 const target=Array.from(gameList?.querySelectorAll(".game-card")||[]).find(card=>card.querySelector("h4")?.textContent?.trim()===title);
 closeGameModal();
 target?.scrollIntoView({behavior:motionOK?"smooth":"auto",block:"center"});
 target?.classList.add("is-highlighted");
 window.setTimeout(()=>target?.classList.remove("is-highlighted"),1400);
});
if(gameSec&&gameList){
 const search=$("#id-game-search-input",gameSec),track=$("#id-recent-track",gameSec);
 const count=$("#id-games-count",gameSec),statCount=$("#id-games-stat-count",gameSec),statTime=$("#id-games-stat-time",gameSec),statAchievements=$("#id-games-stat-achievements",gameSec),statLast=$("#id-games-stat-last",gameSec);
 const achievementList=$("#achievements-list",games);
 const rows=()=>Array.from(activityList?.querySelectorAll(".activity-row")||[]);
 function createDefaultAchievementRows(){
  if(!achievementList)return;
  const existing=achievementList.querySelectorAll(".achievement-row").length;
  if(existing>=4)return;
  if(existing===0)achievementList.replaceChildren();
  for(let index=existing+1;index<=4;index++){
   const row=make("article","achievement-row locked");
   const badge=make("span","achievement-symbol");badge.setAttribute("aria-hidden","true");
   const copy=make("div","achievement-copy"),title=make("strong","","Gizli Başarım"),description=make("p","","Kokvara Oath ile açılacak.");
   copy.append(title,description);
   const status=make("span","achievement-status","Kilitli");row.append(badge,copy,status);achievementList.append(row);
  }
 }
 function syncGamesView(){
  createDefaultAchievementRows();
  const cards=Array.from(gameList.querySelectorAll(".game-card"));
  count.textContent=cards.length+" oyun";statCount.textContent=String(cards.length);
  const totalTime=$("#stat-playtime",document),achievementValue=$("#stat-achievements",document);
  const reportedTime=totalTime?.textContent?.trim()||"";
  statTime.textContent=totalTime?.dataset.available==="true"&&!/^(0(?:\s*(?:dk|min|minutes?))?)$/i.test(reportedTime)?reportedTime:"0 sa";
  const earned=achievementValue?.dataset.available==="true"?Number(achievementValue.textContent):0;
  const total=4;
  statAchievements.textContent=String(earned)+"/"+total;
  const sessionRows=rows();statLast.textContent=sessionRows[0]?.querySelector("span")?.textContent?.split(" · ").pop()||"—";
  cards.forEach(card=>{
   const title=card.querySelector("h4")?.textContent?.trim()||"Oyun",platform=card.querySelector("p")?.textContent?.trim()||"—";
   const activity=sessionRows.find(row=>row.querySelector("strong")?.textContent?.trim()===title);
   const duration=activity?.querySelector("small")?.textContent?.trim()||"—";
   let cover=card.querySelector(".id-game-cover");if(!cover){cover=make("div","id-game-cover");card.prepend(cover);}
   cover.removeAttribute("aria-hidden");
   if(!cover.querySelector(".id-gamepad-icon"))cover.innerHTML='<svg class="id-gamepad-icon" width="36" height="36" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8h11a3.5 3.5 0 0 1 3.35 4.5l-1.1 3.8a2 2 0 0 1-3.35.85L14.5 13h-5l-1.9 4.15a2 2 0 0 1-3.35-.85l-1.1-3.8A3.5 3.5 0 0 1 6.5 8Z" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M7.5 10.5v4m-2-2h4m7.5-1h.01m2 2h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
   let badge=card.querySelector(".game-state");if(!badge){badge=make("span","game-state id-game-status","Geliştirme Aşamasında");}
   badge.textContent="Geliştirme Aşamasında";badge.classList.add("id-game-status");cover.append(badge);
   let meta=card.querySelector(".id-game-meta");if(!meta){meta=make("span","id-game-meta");card.append(meta);}if(meta.textContent!==platform)meta.textContent=platform;
   Array.from(card.querySelectorAll("p")).forEach(p=>p.hidden=true);
   const titleNode=card.querySelector("h4");if(titleNode){titleNode.title=title;titleNode.textContent=title;}
   if(!card.querySelector(".id-game-open")){const open=make("button","id-game-open","Detaylar");open.type="button";open.addEventListener("click",()=>openGameModal(card));card.append(open);}
  });
  const query=search.value.trim().toLocaleLowerCase();let visible=0;
  const selected=gameSec.querySelector("[data-game-filter].is-active")?.dataset.gameFilter||"all";
  cards.forEach(card=>{
   const platform=card.querySelector("p")?.textContent?.toLocaleLowerCase()||card.querySelector(".id-game-meta")?.textContent?.toLocaleLowerCase()||"";
   const platformMatch=selected==="all"||(selected==="pc"&&platform.includes("pc"))||(selected==="android"&&platform.includes("android"))||(selected==="soon"&&card.querySelector(".game-state")?.textContent.includes("Geliştirme"));
   const show=platformMatch&&(!query||card.textContent.toLocaleLowerCase().includes(query));card.hidden=!show;if(show)visible++;
  });
  let noResults=$("#id-game-no-results",gameSec);if(!noResults){noResults=make("p","id-game-no-results","Aramana uygun oyun bulunamadı.");gameList.after(noResults);}noResults.hidden=!query||visible>0;
  const progress=$(".id-achievements-progress",gameSec),fill=$("#id-achievements-progress-fill",gameSec),achCount=$("#id-achievements-count",gameSec);
  if(achCount){const value=earned===null?0:Math.min(4,earned),maximum=total;achCount.textContent=String(value)+"/"+maximum;if(progress){progress.setAttribute("aria-valuemax",String(maximum));progress.setAttribute("aria-valuenow",String(value));}if(fill)fill.style.width=(maximum?Math.min(100,value/maximum*100):0)+"%";}
 }
 function syncRecentShelf(){
  const recent=rows();track.replaceChildren();
  const row=recent[0]||null;
  const title=row?.querySelector("strong")?.textContent?.trim()||"Kokvara Oath";
  const game=Array.from(gameList.querySelectorAll(".game-card")).find(card=>card.querySelector("h4")?.textContent?.trim()===title);
  const cover=make("div","id-recent-cover");
  cover.innerHTML='<svg class="id-recent-gamepad" width="38" height="38" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8h11a3.5 3.5 0 0 1 3.35 4.5l-1.1 3.8a2 2 0 0 1-3.35.85L14.5 13h-5l-1.9 4.15a2 2 0 0 1-3.35-.85l-1.1-3.8A3.5 3.5 0 0 1 6.5 8Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><path d="M7.5 10.5v4m-2-2h4m7.5-1h.01m2 2h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  const overlay=make("div","id-recent-overlay");
  const name=make("strong","id-recent-name",title);
  const status=make("span","id-recent-status",row?(game?.querySelector(".game-state")?.textContent?.trim()||"Son Oynanan"):"Yakında");
  overlay.append(name,status);cover.append(overlay);
  const feature=make("article","id-recent-feature");feature.append(cover);track.append(feature);
 }
 search.addEventListener("input",syncGamesView);
 gameSec.querySelectorAll("[data-game-filter]").forEach(button=>button.addEventListener("click",()=>{
  gameSec.querySelectorAll("[data-game-filter]").forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
  syncGamesView();
 }));
 new MutationObserver(()=>{syncGamesView();syncRecentShelf();}).observe(gameList,{childList:true});
 if(activityList)new MutationObserver(()=>{syncGamesView();syncRecentShelf();}).observe(activityList,{childList:true,subtree:true});
 if(achievementList)new MutationObserver(syncGamesView).observe(achievementList,{childList:true,subtree:true});
 ["stat-playtime","stat-achievements"].forEach(id=>{const node=$("#"+id,document);if(node)new MutationObserver(syncGamesView).observe(node,{childList:true,subtree:true,characterData:true,attributes:true});});
 syncGamesView();syncRecentShelf();
}
if(savesList&&cloudSec){
 const overview=make("section","id-storage-overview");
 const ring=make("div","id-storage-ring"),count=make("strong","","0");
 ring.append(count);
 const copy=make("div","id-storage-copy"),heading=make("strong","","KAYIT ALANLARI");
 heading.dataset.tr="KAYIT ALANLARI";heading.dataset.en="SAVE SLOTS";
 const detail=make("p","","Henüz bulut kaydı yok.");
 detail.dataset.tr="Henüz bulut kaydı yok.";detail.dataset.en="No cloud saves yet.";
 const latest=make("small","","");
 copy.append(heading,detail,latest);overview.append(ring,copy);
 cloudSec.insertBefore(overview,savesList);
 function syncStorageOverview(){
  const rows=Array.from(savesList.querySelectorAll(".save-card"));
  count.textContent=String(rows.length);
  detail.textContent=rows.length
   ? (document.documentElement.lang==="en"?rows.length+" cloud save slot(s) are stored in this account.":rows.length+" bulut kayıt alanı bu hesapta kayıtlı.")
   : (document.documentElement.lang==="en"?"No cloud saves yet.":"Henüz bulut kaydı yok.");
  latest.textContent=rows[0]?.querySelector("p:last-of-type")?.textContent||"";
 }
 new MutationObserver(syncStorageOverview).observe(savesList,{childList:true,subtree:true});
 syncStorageOverview();
}
if(friendList&&friendSec){
 const active=make("section","id-friends-active");
 const activeHeading=make("h3","","AKTİF ŞİMDİ");
 activeHeading.dataset.tr="AKTİF ŞİMDİ";activeHeading.dataset.en="ACTIVE NOW";
 const activeNote=make("p","","Çevrimiçi durumu henüz paylaşılmıyor.");
 activeNote.dataset.tr="Çevrimiçi durumu henüz paylaşılmıyor.";
 activeNote.dataset.en="Online presence is not available yet.";
 active.append(activeHeading,activeNote);friendSec.insertBefore(active,friendList);
 let grouping=false;
 function groupFriends(){
  if(grouping)return;
  const rows=Array.from(friendList.children).filter(node=>node.classList.contains("friend-row"));
  if(!rows.length)return;
  grouping=true;
  const buckets=[
   {key:"incoming",title:document.documentElement.lang==="en"?"INCOMING REQUESTS":"GELEN İSTEKLER",match:s=>s.includes("GELEN İSTEK")||s.includes("INCOMING REQUEST")},
   {key:"accepted",title:document.documentElement.lang==="en"?"FRIENDS":"ARKADAŞLAR",match:s=>s==="ARKADAŞ"||s==="FRIEND"},
   {key:"outgoing",title:document.documentElement.lang==="en"?"SENT REQUESTS":"GİDEN İSTEKLER",match:s=>s.includes("İSTEK GÖNDERİLDİ")||s.includes("REQUEST SENT")},
   {key:"other",title:document.documentElement.lang==="en"?"OTHER":"DİĞER",match:s=>true}
  ];
  const assigned=new Set();
  const groups=buckets.slice(0,3).map(bucket=>{
   const matches=rows.filter(row=>bucket.match(row.querySelector(".friend-state")?.textContent?.trim()||""));
   matches.forEach(row=>assigned.add(row));
   return {bucket,rows:matches};
  }).filter(group=>group.rows.length);
  const otherRows=rows.filter(row=>!assigned.has(row));
  if(otherRows.length)groups.push({bucket:buckets[3],rows:otherRows});
  friendList.replaceChildren();
  groups.forEach(({bucket,rows:items})=>{
   const section=make("section","id-friend-group id-friend-group-"+bucket.key);
   const title=make("h4","id-friend-group-title",bucket.title);
   const list=make("div","id-friend-group-rows");
   items.forEach(row=>list.append(row));section.append(title,list);friendList.append(section);
  });
  grouping=false;
 }
 new MutationObserver(groupFriends).observe(friendList,{childList:true});
 groupFriends();
}
if(dash){dash.classList.add("id-status-toast");document.body.append(dash);let toastTimer;const toastObserver=new MutationObserver(()=>{dash.classList.toggle("is-visible",Boolean(dash.textContent.trim()));window.clearTimeout(toastTimer);if(dash.textContent.trim())toastTimer=window.setTimeout(()=>dash.classList.remove("is-visible"),3200);});toastObserver.observe(dash,{childList:true,characterData:true,subtree:true});if(dash.textContent.trim()){dash.classList.add("is-visible");toastTimer=window.setTimeout(()=>dash.classList.remove("is-visible"),3200);}}if(signOut&&top)top.append(signOut);
const avatarNode=$("#passport-player-avatar"),playerName=$("#passport-player-name"),playerId=$("#player-id"),copyId=$("#copy-player-id");
const identityCopy=$(".identity-copy",identity);
const displayInput=$("#display-name");
const profileStatus=$("#profile-status");
const saveButton=$('button[type="submit"]',profileForm);
let profileUser=document.documentElement.dataset.ochreUsername||"";
let currentCountry=safeGet("ochre-id-country","");
let savedName=displayInput?.value?.trim()||"";
if(avatarNode){
 const button=make("button","id-avatar-button");
 button.id=avatarNode.id;button.type="button";button.setAttribute("aria-label","Avatarı değiştir");
 avatarNode.replaceWith(button);
}
const avatarButton=$("#passport-player-avatar");
const headerAvatarLink=$(".of-account-page #of-site-header .of-account-link");
const headerAvatarSymbol=headerAvatarLink?.querySelector(".of-account-symbol");
const banner=make("div","id-profile-banner");
banner.setAttribute("aria-hidden","true");
const usernameNode=make("small","id-profile-username");
const countryNode=make("small","id-profile-country");
if(identity&&identityCopy){
 identity.classList.add("id-profile-hero");
 identityCopy.replaceChildren(playerName,usernameNode,countryNode);
 identity.replaceChildren(banner,avatarButton,identityCopy);
}
const idRow=make("div","id-player-id-row");
const idStatus=make("span","id-player-status","AKTİF");
idStatus.insertAdjacentHTML("afterbegin",'<i aria-hidden="true"></i>');
if(playerId&&copyId){
 idRow.append(playerId,copyId,idStatus);
 copyId.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><span class="sr-only">Kopyala</span>';
 copyId.setAttribute("aria-label","Ochre ID kimliğini kopyala");copyId.title="Ochre ID kimliğini kopyala";
 identityCopy?.append(idRow);
}
const profileFormEditor=profileForm;
const countryCodes="AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EH ER ES ET FI FJ FK FM FO FR GA GD GE GF GG GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TJ TK TL TM TN TO TP TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" ");
const countryLocale=document.documentElement.lang==="en"?"en":"tr";
const regionNames=new Intl.DisplayNames([countryLocale],{type:"region"});
const flagFor=code=>code.toUpperCase().split("").map(char=>String.fromCodePoint(127397+char.charCodeAt(0))).join("");
const countryNames=Object.fromEntries(countryCodes.map(code=>{let name=code;try{name=regionNames.of(code)||code;}catch{}return [code,flagFor(code)+" "+name];}));
const countrySelect=make("select","id-country-select");countrySelect.id="id-country-select";countrySelect.setAttribute("aria-label","Ülke");
countrySelect.innerHTML='<option value="">Ülke seçilmedi</option>'+Object.entries(countryNames).sort((a,b)=>a[1].localeCompare(b[1],countryLocale)).map(([code,label])=>'<option value="'+code+'">'+label+"</option>").join("");
const countryEditor=make("div","id-profile-inline-editor id-country-editor");countryEditor.hidden=false;const countryLabel=make("label","","Ülke");countryLabel.htmlFor="id-country-select";countryEditor.append(countryLabel,countrySelect);
const profileView=make("div","id-profile-showcase");
const levelBlock=make("section","id-profile-level");
const levelHead=make("div","id-profile-level-head");
const levelLabel=make("strong","","SEVİYE");
const levelValue=make("span","id-profile-level-value","—");
const xpValue=make("span","id-profile-xp-value","—");
levelHead.append(levelLabel,levelValue,xpValue);
const xpTrack=make("div","id-profile-xp-track");
const xpFill=make("span","id-profile-xp-fill");
xpTrack.append(xpFill);levelBlock.append(levelHead,xpTrack);
const statsBar=make("div","id-profile-stats");
const statSources=[["games","Oyun","#stat-games"],["achievements","Başarım","#stat-achievements"],["playtime","Oyun Süresi","#stat-playtime"]];
const statNodes=statSources.map(([key,label,selector])=>{const cell=make("div","id-profile-stat");const value=make("strong","id-profile-stat-value","—");value.id="id-profile-stat-"+key;const caption=make("span","id-profile-stat-label",label);cell.append(value,caption);statsBar.append(cell);return {key,selector,value};});
const showcase=make("div","id-profile-showcase");
const makeShowcase=(key,title,icon)=>{const section=make("section","id-showcase-section id-showcase-"+key),heading=make("div","id-showcase-heading"),glyph=make("span","id-showcase-glyph",icon),body=make("div","id-showcase-content");glyph.setAttribute("aria-hidden","true");heading.append(glyph,make("h3","",title));section.append(heading,body);showcase.append(section);return body;};
const achievementShow=makeShowcase("achievements","Başarımlar","✧");
const gamesShow=makeShowcase("games","Öne Çıkan Oyun","◈");
const activityShow=makeShowcase("activity","Son Aktivite","◷");
const achievementSource=gameSec?.querySelector("#achievements-list");
const activitySource=activityList;
const gameSource=games?.querySelector("#games-list");
const updateProfileShowcase=()=>{
 const levelAvailable=realLevelSource?.dataset.available==="true";
 levelValue.textContent=levelAvailable?(realLevelSource.textContent.trim().replace(/^Lv\\.?\\s*/i,"")||"—"):"—";
 const xpText=$("#stat-xp",stats||passport)?.textContent?.trim()||"";
 xpValue.textContent=xpText||"—";
 xpFill.style.width="0%";
 statNodes.forEach(item=>{const source=$(item.selector,stats||passport),available=source?.dataset.available==="true";item.value.textContent=available?(source.textContent.trim()||"—"):"—";});

 const achievementsRows=achievementSource?Array.from(achievementSource.children).filter(row=>row.matches(".achievement-row,.achievement-item,[data-achievement]")):[];
 achievementShow.replaceChildren();
 if(achievementsRows.length){
  const verified=Number.parseInt($("#stat-achievements",stats||passport)?.textContent||"0",10)||0;
  const summary=make("div","id-profile-achievement-summary");
  summary.append(make("strong","",String(verified)+" / "+String(achievementsRows.length)),make("span","","doğrulanmış başarım"));
  const progress=make("div","id-profile-achievement-progress");
  const progressFill=make("span");
  progressFill.style.width=Math.min(100,verified/achievementsRows.length*100)+"%";
  progress.append(progressFill);
  achievementShow.append(summary,progress);
  achievementsRows.slice(0,3).forEach(row=>{
   const earned=row.classList.contains("unlocked")||row.dataset.unlocked==="true";
   const item=make("article","id-profile-achievement-row"+(earned?" earned":" locked"));
   const sourceSymbol=row.querySelector(".achievement-symbol");
   const symbol=make("span","id-profile-achievement-symbol",sourceSymbol?.textContent?.trim()||(earned?"✦":"·"));
   const copy=make("div","id-profile-achievement-copy");
   const title=row.querySelector(".achievement-copy strong,strong,h4")?.textContent?.trim()||"Başarım";
   const description=row.querySelector(".achievement-copy p,p")?.textContent?.trim()||"";
   const gameName=row.querySelector(".achievement-copy small,small")?.textContent?.trim()||"";
   copy.append(make("strong","",title));
   if(description)copy.append(make("span","",description));
   if(gameName)copy.append(make("small","",gameName));
   const status=row.querySelector(".achievement-status");
   const statusNode=make("small","id-profile-achievement-status",status?.textContent?.trim()||(earned?"KAZANILDI":"KİLİTLİ"));
   item.append(symbol,copy,statusNode);
   achievementShow.append(item);
  });
 }else{
  const empty=make("div","id-profile-achievement-empty");
  const copy=make("div","id-profile-empty-copy");
  copy.append(make("strong","","Henüz yayımlanmış başarım kataloğu yok"),make("span","","Oyunların resmî başarımları yayımlandığında kazanımların burada listelenecek."));
  empty.append(make("span","id-profile-empty-glyph","✧"),copy);
  achievementShow.append(empty);
 }

 const gameCards=Array.from(gameSource?.querySelectorAll(".game-card")||[]);
 const game=gameCards.find(card=>card.dataset.featured==="true")||gameCards[0];
 gamesShow.replaceChildren();
 if(game){
  const title=game.querySelector("h4,h3,strong")?.textContent?.trim()||"Oyun";
  const card=make("article","id-profile-game-feature");
  const art=make("div","id-profile-game-art",title.split(/\\s+/).slice(0,2).map(part=>part.charAt(0)).join("").toUpperCase());
  const copy=make("div","id-profile-game-copy");
  const platform=game.querySelector("p")?.textContent?.trim()||"Platform bilgisi yok";
  const state=game.querySelector(".game-state")?.textContent?.trim()||"Durum bilgisi yok";
  const cloud=Array.from(game.querySelectorAll("p")).slice(1).map(node=>node.textContent.trim()).filter(Boolean).join(" · ");
  copy.append(make("span","id-profile-game-eyebrow","ÖNE ÇIKAN / OYUN KÜTÜPHANESİ"),make("strong","",title),make("span","",platform),make("small","id-profile-game-state",state));
  if(cloud)copy.append(make("small","id-profile-game-cloud",cloud));
  card.append(art,copy);
  gamesShow.append(card);
  const footer=make("div","id-profile-game-footer");
  footer.append(make("span","",String(gameCards.length)+" oyun kütüphanede"));
  const openGames=make("button","id-profile-open-games","Oyunları görüntüle");
  openGames.type="button";
  openGames.addEventListener("click",()=>document.querySelector('.id-tab-button[data-tab="games"]')?.click());
  footer.append(openGames);
  gamesShow.append(footer);
 }else{
  const empty=make("div","id-profile-game-empty");
  const copy=make("div","id-profile-empty-copy");
  copy.append(make("strong","","Henüz vitrine eklenmiş oyun yok"),make("span","","Kütüphanene eklenen oyunlar burada kapak, platform ve oyun durumlarıyla gösterilecek."));
  const openGames=make("button","id-profile-open-games","Oyun kütüphanesine git");
  openGames.type="button";
  openGames.addEventListener("click",()=>document.querySelector('.id-tab-button[data-tab="games"]')?.click());
  empty.append(make("span","id-profile-empty-glyph","◈"),copy,openGames);
  gamesShow.append(empty);
 }

 const activityRows=activitySource?Array.from(activitySource.querySelectorAll(".activity-row,[data-activity]")).slice(0,3):[];
 activityShow.replaceChildren();
 activityRows.forEach(row=>{
  const title=row.querySelector("strong")?.textContent?.trim()||"Oyun";
  const detail=row.querySelector("span")?.textContent?.trim()||"";
  const duration=row.querySelector("small")?.textContent?.trim()||"";
  const item=make("article","id-profile-activity-item");
  const copy=make("div","id-profile-activity-copy");
  copy.append(make("strong","",title));
  if(detail)copy.append(make("span","",detail));
  item.append(make("span","id-profile-activity-mark","◷"),copy);
  if(duration)item.append(make("small","",duration));
  activityShow.append(item);
 });
 if(!activityRows.length){
  const empty=make("div","id-profile-activity-empty");
  const copy=make("div","id-profile-empty-copy");
  copy.append(make("strong","","Henüz oyun oturumu yok"),make("span","","Oyun oturumların burada platform ve süre bilgileriyle görünür."));
  empty.append(make("span","id-profile-empty-glyph","◷"),copy);
  activityShow.append(empty);
 }
};
const refreshShowcase=updateProfileShowcase;
const nameRow=make("div","id-profile-name-row");
if(playerName)nameRow.append(playerName);
const idPill=make("div","id-player-id-pill");
if(playerId&&copyId){idPill.append(playerId,copyId);copyId.setAttribute("aria-label","Ochre ID kopyala");}
nameRow.append(idPill);
if(identityCopy){usernameNode.textContent=profileUser?"@"+profileUser:"@—";countryNode.textContent="";identityCopy.replaceChildren(nameRow,usernameNode,countryNode);}
const profileEditButton=make("button","id-profile-edit-button");
profileEditButton.type="button";
profileEditButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l4.2-.8L19 8.4a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-tr="Profili Düzenle" data-en="Edit Profile">Profili Düzenle</span>';
const profileSettingsButton=make("button","id-profile-settings-button");
profileSettingsButton.type="button";
profileSettingsButton.dataset.openSettings="";
profileSettingsButton.setAttribute("aria-label","Ayarları aç");
profileSettingsButton.setAttribute("aria-expanded","false");
profileSettingsButton.title="Ayarlar";
profileSettingsButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.96 10.02 21.85 10.26v3.48l-1.89.24-.93 2.24 1.16 1.52-2.45 2.45-1.52-1.16-2.24.93-.24 1.89h-3.48l-.24-1.89-2.24-.93-1.52 1.16-2.45-2.45 1.16-1.52-.93-2.24-1.89-.24v-3.48l1.89-.24.93-2.24L3.81 6.26l2.45-2.45 1.52 1.16 2.24-.93.24-1.89h3.48l.24 1.89 2.24.93 1.52-1.16 2.45 2.45-1.16 1.52.93 2.24Z" transform="translate(0 1)" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
if(top){top.hidden=false;top.replaceChildren(profileEditButton,profileSettingsButton);}
const profileSheet=make("div","id-profile-edit-modal");profileSheet.hidden=true;profileSheet.setAttribute("role","dialog");profileSheet.setAttribute("aria-modal","true");profileSheet.setAttribute("aria-labelledby","id-profile-edit-title");
profileSheet.innerHTML='<button class="id-profile-edit-backdrop" type="button" data-profile-edit-close aria-label="Kapat"></button><section class="id-profile-edit-sheet"><header class="id-profile-edit-head"><div><span>OCHRE ID / PROFİL</span><h2 id="id-profile-edit-title">Profili Düzenle</h2></div><button type="button" class="id-profile-edit-close" data-profile-edit-close aria-label="Kapat">×</button></header><div class="id-profile-edit-content"><div class="id-profile-edit-preview"><div id="id-profile-edit-preview-avatar"></div><div><strong id="id-profile-edit-preview-name">Oyuncu</strong><small id="id-profile-edit-preview-username">@—</small></div></div><div class="id-profile-edit-avatar"><span>Profil fotoğrafı</span><button type="button" id="id-sheet-avatar">Avatarı Değiştir <span aria-hidden="true">›</span></button></div><div class="id-profile-edit-name"><span>Görünen ad</span></div><div class="id-profile-edit-username"><span>Kullanıcı adı</span><strong id="id-profile-edit-username">@—</strong><small>Ochre ID kullanıcı adı</small></div><div class="id-profile-edit-country"><span>Ülke</span></div><div class="id-profile-edit-logout"></div></div></section>';
document.body.append(profileSheet);
if(profileFormEditor){profileFormEditor.hidden=false;profileFormEditor.classList.add("id-profile-sheet-form");$(".id-profile-edit-name",profileSheet).append(profileFormEditor);}
if(countryEditor){countryEditor.hidden=false;countryEditor.classList.add("id-profile-sheet-country");$(".id-profile-edit-country",profileSheet).append(countryEditor);}
if(signOut){signOut.classList.add("id-profile-sheet-signout");$(".id-profile-edit-logout",profileSheet).append(signOut);}
const openProfileSheet=()=>{syncProfileEditorPreview();profileSheet.hidden=false;document.body.classList.add("id-profile-sheet-open");$(".id-profile-edit-close",profileSheet)?.focus();};
profileEditButton.addEventListener("click",openProfileSheet);
const closeProfileSheet=()=>{profileSheet.hidden=true;document.body.classList.remove("id-profile-sheet-open");avatarButton?.focus();};
avatarButton?.addEventListener("click",openProfileSheet);
$("#id-sheet-avatar",profileSheet).addEventListener("click",()=>{returnToProfileSheet=true;closeProfileSheet();openAvatar();});
profileSheet.querySelectorAll("[data-profile-edit-close]").forEach(button=>button.addEventListener("click",closeProfileSheet));
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!profileSheet.hidden)closeProfileSheet();});
const profileHeader=make("div","id-profile-header");profileHeader.append(identity,levelBlock,statsBar);
if(profile){profile.append(profileHeader,showcase);}
updateProfileShowcase();
[achievementSource,activitySource,gameSource].filter(Boolean).forEach(source=>new MutationObserver(updateProfileShowcase).observe(source,{childList:true,subtree:true,characterData:true,attributes:true}));
if(realLevelSource)new MutationObserver(updateProfileShowcase).observe(realLevelSource,{characterData:true,attributes:true,childList:true});
const updateCountryFlag=()=>{countryNode.textContent=countrySelect.value?flagFor(countrySelect.value):"";};
const updateCountrySummary=updateCountryFlag;
const updateNameSummary=()=>{if(playerName&&displayInput?.value?.trim())playerName.textContent=displayInput.value.trim();syncProfileEditorPreview();};
countrySelect.addEventListener("change",updateCountryFlag);updateCountryFlag();
const confirm=make("div","id-confirm-bar");confirm.hidden=true;confirm.setAttribute("role","group");confirm.setAttribute("aria-label","Avatar değişikliği onayı");confirm.innerHTML='<span id="id-confirm-label">Avatar değişikliği kaydedilsin mi?</span><div><button type="button" class="id-confirm-yes">Evet</button><button type="button" class="id-confirm-no">Hayır</button></div>';document.body.append(confirm);
const modal=make("div","id-avatar-modal");modal.hidden=true;modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-labelledby","id-avatar-modal-title");
modal.innerHTML='<div class="id-modal-backdrop" data-avatar-close></div><div class="id-avatar-sheet"><div class="id-modal-top"><div><span>OCHRE ID / PROFİL</span><h2 id="id-avatar-modal-title">Avatar seç</h2></div><button type="button" class="id-modal-close" data-avatar-close aria-label="Kapat">×</button></div><div class="id-avatar-preview"><div id="id-avatar-preview-icon"></div><strong id="id-avatar-preview-name">Oyuncu</strong><small id="id-avatar-preview-handle">Ochre ID</small></div><div class="id-avatar-grid" id="id-avatar-grid"></div><p class="id-local-note">Avatar tercihi bu cihazda saklanır; hesaplar arasında eşitlenmez.</p></div>';document.body.append(modal);
let currentAvatar=safeGet("ochre-id-avatar","fox"),selectedAvatar=currentAvatar,pending=null,returnToProfileSheet=false;
if(currentAvatar==="star"){currentAvatar="fox";selectedAvatar="fox";safeSet("ochre-id-avatar",currentAvatar);}
const syncProfileEditorPreview=()=>{
 const previewAvatar=$("#id-profile-edit-preview-avatar",profileSheet);
 const previewName=$("#id-profile-edit-preview-name",profileSheet);
 const previewHandle=$("#id-profile-edit-preview-username",profileSheet);
 const handle=profileUser?"@"+profileUser:"@—";
 if(previewAvatar)previewAvatar.innerHTML=icon(currentAvatar);
 if(previewName)previewName.textContent=playerName?.textContent?.trim()||"Oyuncu";
 if(previewHandle)previewHandle.textContent=handle;
 const readOnlyHandle=$("#id-profile-edit-username",profileSheet);
 if(readOnlyHandle)readOnlyHandle.textContent=handle;
};
function renderAvatar(key){
 if(avatarButton){avatarButton.dataset.avatarKey=key;avatarButton.innerHTML=icon(key);avatarButton.setAttribute("aria-label","Profili düzenle. Mevcut avatar: "+(avatars.find(x=>x[0]===key)?.[1]||"Avatar"));}
 if(headerAvatarSymbol)headerAvatarSymbol.innerHTML=icon(key);
 if(headerAvatarLink)headerAvatarLink.setAttribute("aria-label","Profil: "+(avatars.find(x=>x[0]===key)?.[1]||"Avatar"));
}
function showConfirm(label,yes,no){pending={yes,no};$("#id-confirm-label",confirm).textContent=label;confirm.hidden=false;confirm.classList.add("is-visible");}
function hideConfirm(){confirm.hidden=true;confirm.classList.remove("is-visible");pending=null;}
function closeAvatar(){selectedAvatar=currentAvatar;renderAvatar(currentAvatar);modal.classList.remove("is-open");modal.hidden=true;hideConfirm();if(returnToProfileSheet){returnToProfileSheet=false;openProfileSheet();}}
function saveAvatar(){currentAvatar=selectedAvatar;safeSet("ochre-id-avatar",currentAvatar);renderAvatar(currentAvatar);closeAvatar();}
function cancelAvatar(){closeAvatar();}
function openAvatar(){selectedAvatar=currentAvatar;renderAvatar(currentAvatar);$("#id-avatar-preview-icon",modal).innerHTML=icon(currentAvatar);$("#id-avatar-preview-name",modal).textContent=playerName?.textContent||"Oyuncu";$("#id-avatar-preview-handle",modal).textContent=profileUser?"@"+profileUser:"Ochre ID";$("#id-avatar-grid",modal).querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.avatar===currentAvatar)));modal.hidden=false;if(motionOK)modal.classList.add("is-open");$(".id-modal-close",modal)?.focus();}
renderAvatar(currentAvatar);
const grid=$("#id-avatar-grid",modal);
avatars.forEach(([key,label])=>{const b=make("button","id-avatar-option");b.type="button";b.dataset.avatar=key;b.setAttribute("aria-label",label);b.innerHTML=icon(key)+"<span>"+label+"</span>";b.addEventListener("click",()=>{selectedAvatar=key;renderAvatar(key);$("#id-avatar-preview-icon",modal).innerHTML=icon(key);grid.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));showConfirm("Avatar değişikliği kaydedilsin?",saveAvatar,cancelAvatar);});grid.append(b);});
modal.addEventListener("click",e=>{if(e.target.closest("[data-avatar-close]"))closeAvatar();});
confirm.querySelector(".id-confirm-yes").addEventListener("click",()=>pending?.yes?.());
confirm.querySelector(".id-confirm-no").addEventListener("click",()=>pending?.no?.());
countrySelect.addEventListener("change",()=>{
 const next=countrySelect.value;
 if(next===currentCountry)return;
 showConfirm("Ülke değişikliği kaydedilsin?",()=>{
  if(!safeSet("ochre-id-country",next)){if(dash)dash.textContent="Ülke tercihi bu cihazda saklanamadı.";countrySelect.value=currentCountry;hideConfirm();return;}
  currentCountry=next;updateCountrySummary();hideConfirm();
 },()=>{countrySelect.value=currentCountry;updateCountrySummary();hideConfirm();});
});
document.addEventListener("ochre-profile-saved",()=>{
 savedName=displayInput?.value?.trim()||"";updateNameSummary();
 profileFormEditor.hidden=false;saveButton.disabled=true;
});
document.addEventListener("ochre-profile-loaded",()=>{savedName=displayInput?.value?.trim()||"";updateNameSummary();if(saveButton)saveButton.disabled=true;});

function activate(key){panels.forEach((p,k)=>{const active=k===key;p.hidden=!active;p.classList.toggle("is-active",active);const button=buttons.get(k);button?.setAttribute("aria-selected",String(active));if(button)button.tabIndex=active?0:-1;button?.classList.toggle("is-active",active);});passport.dataset.activeTab=key;if(passportTitle){passportTitle.textContent=document.documentElement.lang==="en"?"Profile":"Profil";passportTitle.hidden=key!=="profile";}if(top)top.hidden=key!=="profile";syncMobile();}
headerAvatarLink?.addEventListener("click",event=>{
 if(passport.hidden)return;
 event.preventDefault();
 activate("profile");
 window.scrollTo({top:0,behavior:motionOK?"smooth":"auto"});
});
function moveTab(event,container){const current=event.target.closest("[data-tab]");if(!current)return;const keys=defs.map(item=>item[0]);let index=keys.indexOf(current.dataset.tab);if(event.key==="ArrowRight"||event.key==="ArrowDown")index=(index+1)%keys.length;else if(event.key==="ArrowLeft"||event.key==="ArrowUp")index=(index-1+keys.length)%keys.length;else if(event.key==="Home")index=0;else if(event.key==="End")index=keys.length-1;else return;event.preventDefault();const key=keys[index];activate(key);const target=container.querySelector('[data-tab="'+key+'"]');target?.focus();}
nav.addEventListener("keydown",event=>moveTab(event,nav));
nav.addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)activate(b.dataset.tab);});
const mobile=make("nav","id-mobile-nav");mobile.id="id-mobile-nav";mobile.setAttribute("aria-label","Ochre ID alt gezinme");mobile.setAttribute("role","tablist");mobile.setAttribute("aria-orientation","horizontal");
defs.forEach(([key])=>{const b=make("button","id-mobile-tab");b.type="button";b.dataset.tab=key;b.setAttribute("role","tab");b.setAttribute("aria-label",defs.find(item=>item[0]===key)?.[1]||key);b.setAttribute("aria-controls",defs.find(item=>item[0]===key)?.[2]||"");b.innerHTML=buttons.get(key).innerHTML;b.addEventListener("click",()=>activate(key));mobile.append(b);});document.body.append(mobile);mobile.hidden=passport.hidden;
function syncMobile(){mobile.querySelectorAll("[data-tab]").forEach(b=>{const active=b.dataset.tab===passport.dataset.activeTab;b.classList.toggle("is-active",active);b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;});}
mobile.addEventListener("keydown",event=>moveTab(event,mobile));
activate("profile");
function onPassport(){mobile.hidden=passport.hidden;if(passport.hidden)return;profileUser=document.documentElement.dataset.ochreUsername||"";usernameNode.textContent=profileUser?"@"+profileUser:"@—";usernameNode.hidden=false;syncProfileEditorPreview();currentCountry=safeGet("ochre-id-country","");countrySelect.value=currentCountry;const input=$("#display-name");if(input?.value)savedName=input.value.trim();updateNameSummary();updateCountrySummary();if(saveButton)saveButton.disabled=true;profileFormEditor.hidden=false;countryEditor.hidden=false;renderAvatar(currentAvatar);refreshShowcase();}
new MutationObserver(onPassport).observe(passport,{attributes:true,attributeFilter:["hidden"]});if(!passport.hidden)onPassport();
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!modal.hidden)closeAvatar();if(!gameModal.hidden)closeGameModal();}});

})();