"use strict";
const owner="difrednitokin-dotcom", github="https://github.com/"+owner, reddit="https://www.reddit.com/r/procyclingmanager/comments/1y7rxix/i_created_a_free_pcm_26_trainer_career_editor/", zog="https://forum.zoneofgames.ru/topic/84726-pro-cycling-manager-26/";
const $=id=>document.getElementById(id);
const modal=$("modal"),viewer=$("viewer");
const t=(ru,en)=>language==="ru"?ru:en;
let language="ru",active="",shots=[],shotIndex=0;
try{if(localStorage.getItem("pcm-language")==="en")language="en"}catch{}
const pic=id=>"https://github.com/user-attachments/assets/"+id;
const data={
 russian:{repo:"sst-nitokin-pcm26-russian",tag:"v1.7",publishedAt:"2026-12-05T08:09:15Z",file:"PCM26_NITOKIN_RU_Setup_v1.7.exe",size:35455111,hash:"14cf57c1fea7f04e3c0d553cb00c1ee09fce67a752ccb2c0af9d316bf9ae6b9b",source:"https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/download/v1.7/PCM26_RU_v1.7_Build.zip",beta:false,images:["95f37211-a73a-46da-a0a8-b3d5c96c5e2f","c06440ce-9b3d-4354-b7d0-3bb7df1ee7b0","84fc0465-c6c8-4d97-bac3-7188ffcf763e"].map(pic)},
 trainer:{repo:"sst-nitokin-pcm26-trainer",tag:"v0.9.5",publishedAt:"2026-11-29T20:13:14Z",file:"SST_NITOKIN_PCM26_Trainer.exe",size:19991107,hash:"da488fb0cda29193c88b70d6d71b109ee4ef00ad6b3204f95902034f6e29bea6",beta:true,images:["80a1511d-af25-439f-905c-4c44ef69d980","67d2f2d1-d499-4862-9f58-ed1e17178afe","1950192f-5d5c-40a4-ae62-6d546f394e85","1a4ea448-cba4-4711-875e-79e8a5460406"].map(pic)}
};
for(const d of Object.values(data)){d.url=github+"/"+d.repo+"/releases/tag/"+d.tag;d.download=github+"/"+d.repo+"/releases/download/"+d.tag+"/"+d.file;d.count=null}
const icons=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link=(url,label,icon="external",primary=false)=>'<a class="action'+(primary?' primary':'')+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+icons(icon)+esc(label)+'</a>';
const list=(arr,ordered=false)=>'<'+(ordered?'ol':'ul')+'>'+arr.map(s=>'<li>'+esc(s)+'</li>').join("")+'</'+(ordered?'ol':'ul')+'>';
const title=s=>'<h3>'+esc(s)+'</h3>';
const para=s=>'<p>'+esc(s)+'</p>';
const choiceUrl=choice=>github+"/nitokin-pcm26/issues/new?title="+encodeURIComponent("Project suggestion: "+choice)+"&body="+encodeURIComponent("Game / Игра: "+choice+"\n\nRequested feature / Что нужно:\n");
function releaseAge(value,lang,now=Date.now()){
 const date=Date.parse(value||"");if(!Number.isFinite(date))return "";
 const minutes=Math.floor(Math.max(0,now-date)/60000);
 if(minutes<1)return lang==="ru"?"Обновлено только что":"Updated just now";
 const n=minutes<60?minutes:minutes<1440?Math.floor(minutes/60):Math.floor(minutes/1440);
 const unit=minutes<60?(lang==="ru"?"мин.":"m"):minutes<1440?(lang==="ru"?"ч.":"h"):(lang==="ru"?"д.":"d");
 return lang==="ru"?"Обновлено "+n+" "+unit+" назад":"Updated "+n+unit+" ago";
}
function renderReleaseAges(){
 for(const key of ["russian","trainer"]){
  const el=$(key+"-updated"),date=data[key].publishedAt;
  if(!el)continue;
  const label=releaseAge(date,language);
  el.hidden=!label;el.textContent=label;
  if(label){
   el.dateTime=date;
   el.title=new Date(date).toLocaleString(language==="ru"?"ru-RU":"en-US",{dateStyle:"medium",timeStyle:"short"});
  }else{el.removeAttribute("datetime");el.removeAttribute("title");}
 }
}
function setLanguage(){
 document.documentElement.lang=language;
 $("locale").textContent=language==="ru"?"EN":"RU";
 document.querySelectorAll("[data-ru][data-en]").forEach(el=>el.textContent=el.dataset[language]);
 renderReleaseAges();
 if(modal.open)render(active);
}
$("locale").addEventListener("click",()=>{language=language==="ru"?"en":"ru";try{localStorage.setItem("pcm-language",language)}catch{}setLanguage()});
function gallery(d){
 if(!d.images.length)return para(t("Скриншоты доступны на странице релиза.","Screenshots are available on the release page."));
 return '<div class="gallery">'+d.images.map((src,i)=>'<button class="shot" data-shot="'+i+'" aria-label="'+t("Открыть скриншот ","Open screenshot ")+(i+1)+'"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+esc(src)+'" alt="'+t("Скриншот проекта ","Project screenshot ")+(i+1)+'"></button>').join("")+'</div>';
}
function render(key){
 let body="",foot="",heading="";
 if(key==="russian"||key==="trainer"){
 const d=data[key],ru=key==="russian";
 const available17=ru&&(/^v?1\.(?:[7-9]|\d{2,})(?:$|[.-])/.test(d.tag)||/^v?[2-9]\d*\./.test(d.tag));
 heading=ru?t("PCM 26 Русификатор","PCM 26 Russian Localization"):"PCM 26 Trainer & Career Editor";
 body='<div class="meta"><span>'+esc(ru?"v1.7":d.tag)+(d.beta?' · Beta':'')+'</span><span>Windows 10 / 11 x64</span><span>'+t("Бесплатно","Free")+'</span>'+(d.count===null?'':'<span>'+d.count+' '+t("скачиваний","downloads")+'</span>')+'</div>';
 if(ru){
 const isV17=/^v?1\.7(?:$|[.-])/.test(d.tag)||/^v?1\.(?:[89]|\d{2,})(?:$|[.-])/.test(d.tag)||/^v?[2-9]\d*\./.test(d.tag);
 body+=para(t("Неофициальная русская локализация Pro Cycling Manager 26 от SST Ξ NITOKIN.","Unofficial Russian localization of Pro Cycling Manager 26 by SST Ξ NITOKIN."));
 body+='<p class="note">'+esc(isV17?t("Доступна обновлённая локализация. Проверяйте совместимость в описании релиза.","Updated localization is available. Check compatibility in the release notes."):t("v1.7 подготовлена к публикации. Пока доступен предыдущий установщик "+d.tag+"; функции ниже относятся к v1.7.","v1.7 is prepared for publication. The previous installer "+d.tag+" is currently available; the features below describe v1.7."))+'</p>';
 body+=title(t("Что нового в v1.7","What's new in v1.7"))+list(t(["5 562 записи в 19 разделах: коллективная ручная редактура с велосипедной терминологией; завершающая редактура с помощью ИИ.","Новый установщик, светлая и тёмная темы, автопоиск нескольких копий и выбор версии игры.","Отдельное окно авторов русификатора с пятью кликабельными ссылками при подтверждённой совместимости ресурсов.","Сохранение оригинальных DLL и OfficialLocal.cdb, проверка SHA-256, откат и восстановление при удалении.","Кнопки запуска игры и открытия папки; исправлены длинные подписи и названия регионов."],["5,562 entries in 19 sections: community manual editing with cycling terminology; final AI-assisted editing.","New installer, light/dark themes, multiple game installations and version selection.","Dedicated localization credits screen with five clickable links when the original resources are verified.","Original DLL and OfficialLocal.cdb backups, SHA-256 checks, rollback and restoration on removal.","Launch game and open folder buttons; shortened labels and regional names."]));
 body+=title(t("Совместимость v1.7","v1.7 compatibility"))+list(["1.10.5.668 — Patch 6","1.11.3.694 — Patch 7 / Build 26323369","1.12.0.706 — Patch 8 / Build 26869579"]);
 body+=para(t("Steam и пиратские версии указанных сборок при совпадении контрольных сумм. Patch 7/8 проверены на предыдущих сборках v1.7; Patch 6 использует общий профиль. При несовпадении исходных ресурсов меню устанавливается только перевод.","Steam and non-Steam copies of the listed builds with matching checksums. Patch 7/8 were tested on earlier v1.7 builds; Patch 6 shares the profile. Unverified menu resources trigger translation-only mode."));
 body+=title(t("Авторы","Credits"))+para(t("Разработчик: Tin Niko. Над переводом работали Tin Niko и русскоязычное велосообщество PCM USSR.","Developer: Tin Niko. Translation: Tin Niko and the Russian-speaking cycling community PCM USSR."));
 body+='<div class="link-list">'+link("https://t.me/Tinnikos","Telegram · Tin Niko")+link("https://pcm-online.net.ru/","PCM USSR")+link("https://www.youtube.com/@pcmussr7123","YouTube · PCM USSR")+link("https://www.youtube.com/@NikiChiki19","YouTube · NikiChiki")+'</div>';
 body+=title(t("Скриншоты","Screenshots"))+(d.updatedGallery?para(t("Скриншоты из тестирования v1.7.","Screenshots from v1.7 testing.")):para(t("Скриншоты предыдущей версии.","Screenshots from the previous version.")))+gallery(d);
 body+=title(t("Установка v1.7","v1.7 installation"))+list(t([isV17?"Скачайте EXE v1.7 и полностью закройте игру.":"Скачайте EXE v1.7 после публикации, полностью закройте игру.","Запустите установщик, выберите копию игры и проверьте совместимость.","Установите перевод, запустите игру и выберите русский язык (датский слот).","Для удаления закройте игру и нажмите «Удалить русификатор». Оригинальные файлы будут восстановлены из проверенных резервных копий."],[isV17?"Download v1.7 EXE and exit the game.":"Download v1.7 EXE when published and exit the game.","Run the installer, select the game installation and check compatibility.","Install the translation, launch the game and select Russian (Danish slot).","To remove it, exit the game and use the uninstall option. Original files are restored from verified backups."]),true);
 body+=para(t("Для v1.7 нужен Microsoft Edge WebView2 Evergreen Runtime; .NET, Node.js и Python для запуска не требуются.","v1.7 requires Microsoft Edge WebView2 Evergreen Runtime; .NET, Node.js and Python are not required at runtime."));
 body+='<p><a href="https://developer.microsoft.com/microsoft-edge/webview2/" target="_blank" rel="noopener">Microsoft Edge WebView2 Runtime</a></p>';
 }else{
 body+=para(t("Бесплатный самостоятельный трейнер и редактор сохранений CDB для одиночной игры. Не требует Cheat Engine, Python или Node.js.","Free standalone trainer and CDB save editor for single-player use. No Cheat Engine, Python or Node.js required."));
 body+=title(t("Возможности","Features"))+list(t(["Управление запасами энергии в шоссейных гонках и ITT; экспериментальная TTT.","Форма, усталость, свежесть; индивидуальный выбор гонщиков.","Редактор CDB: характеристики, опыт, навыки, контракты, персонал и финансы.","Резервные копии, поиск сохранений, 13 языков, светлая и тёмная темы."],["Race energy controls in road races and ITT; experimental TTT.","Fitness, fatigue, freshness and individual rider selection.","CDB editor: attributes, XP, skills, contracts, staff and finances.","Backups, save discovery, 13 languages and light/dark themes."]));
 body+=title(t("Скриншоты","Screenshots"))+gallery(d);
 body+=title(t("Как использовать","How to use"))+list(t(["Запустите EXE и игру. Требуется Microsoft Edge WebView2 Runtime.","Дождитесь подключения, выберите игровой режим и нужные функции.","Для редактирования CDB сохраните карьеру, закройте игру, внесите изменения и сохраните новую копию. Затем загрузите её в игре."],["Launch the EXE and the game. Microsoft Edge WebView2 Runtime is required.","Wait for connection, choose a game mode and enable the desired controls.","For CDB editing, save the career, exit the game, edit and save a new copy, then load it in the game."]),true);
 body+='<p class="note">'+(d.tag==="v0.9.3"||d.tag==="v0.9.4"?t("Текущий релиз рассчитан на 1.11.3.694 (26323369). Patch 8 не поддерживается этим файлом; v0.9.5 Preview ещё не опубликован.", "Current release targets 1.11.3.694 (26323369). This file does not support Patch 8; v0.9.5 Preview is not published yet."):t("Проверьте совместимость по описанию релиза. Для v0.9.5 Preview профиль Patch 8 адаптирован статически; необходимы игровые тесты. Неизвестный код блокируется.","Check the release notes for compatibility. v0.9.5 Preview includes a statically adapted Patch 8 profile; in-game testing is required. Unknown code is blocked."))+' '+t("Только одиночная игра.","Single-player only.")+'</p>';
 body+='<p><a href="https://developer.microsoft.com/microsoft-edge/webview2/" target="_blank" rel="noopener">Microsoft Edge WebView2 Runtime</a></p>';
 }
 body+=title(ru&&!available17?t("Проверка доступного EXE "+d.tag,"Available EXE "+d.tag+" verification"):t("Проверка файла","File verification"))+para(d.file+" · "+(d.size/1048576).toFixed(2)+" MiB")+(d.hash?'<div class="check">SHA-256: '+esc(d.hash)+'</div>':'');
 body+=para(t("Проверяйте происхождение файла и контрольную сумму. Не отключайте защиту Windows.","Verify file origin and checksum. Do not disable Windows protection."));
 foot=(ru&&!available17?link(github+"/"+d.repo+"/releases",t("Все релизы","All releases"),"github",true)+link(d.download,t("Старый EXE "+d.tag,"Previous EXE "+d.tag),"download"):link(d.download,ru?t("Скачать EXE "+d.tag,"Download EXE "+d.tag):t("Скачать EXE","Download EXE"),"download",true)+link(d.url,t("Релиз GitHub","GitHub release"),"github"))+(ru&&d.source?link(d.source,t("Проект для сборки","Build project"),"download"):"")+(ru?link(zog,"Zone of Games"):link(github+"/"+d.repo+"/issues",t("Сообщить об ошибке","Report a bug")));
 }else if(key==="future"||key==="feedback"){
 heading=key==="future"?t("Будущие проекты","Future projects"):t("Ваши предложения","Your feedback");
 body=para(t("Если вам нравится наша работа, поддержите проект звездой на GitHub или оставьте отзыв. Какие версии PCM и какие инструменты вам нужны?","If you enjoy our work, support it with a GitHub star or leave feedback. Which PCM games and tools would you like next?"));
 body+='<div class="field"><label for="game-choice">'+t("Выберите проект","Choose a project")+'</label><select id="game-choice"><option>PCM 25 — Russian Localization</option><option>PCM 24 — Russian Localization</option><option>PCM 25 — Trainer</option><option>PCM 24 — Trainer</option><option>PCM 26 — Update</option><option>'+t("Другой проект","Other project")+'</option></select></div><div class="field"><label for="idea">'+t("Ваше предложение","Your suggestion")+'</label><textarea id="idea" placeholder="'+t("Какие функции или перевод нужны?","Which features or translation do you need?")+'"></textarea></div><p class="muted">'+t("Отзыв отправляется через GitHub Issues. Требуется аккаунт GitHub. Новые проекты пока только рассматриваются.","Feedback is submitted through GitHub Issues. A GitHub account is required. Future projects are only being considered.")+'</p>';
 foot='<button class="action primary" id="send-idea">'+icons("chat")+t("Оставить отзыв","Send feedback")+'</button>'+link(github+"/nitokin-pcm26",t("Поставить звезду на GitHub","Star on GitHub"),"heart")+link(reddit,"Reddit","reddit");
 }else{
 heading="GitHub Releases";
 body=para(t("Все версии, инструкции, файлы и история обновлений находятся в официальных репозиториях SST Ξ NITOKIN.","All versions, instructions, files and update history are available in the official SST Ξ NITOKIN repositories."));
 body+='<div class="link-list">'+link(github+"/"+data.russian.repo+"/releases",t("PCM 26 Русификатор","PCM 26 Russian Localization"),"github")+link(github+"/"+data.trainer.repo+"/releases","PCM 26 Trainer & Career Editor","github")+'</div>';
 foot=link(github+"/nitokin-pcm26","GitHub","github");
 }
 $("modal-title").textContent=heading;$("modal-body").innerHTML=body;$("modal-foot").innerHTML=foot;
 if(data[key]){shots=data[key].images;document.querySelectorAll("[data-shot]").forEach(b=>{b.addEventListener("click",()=>openViewer(Number(b.dataset.shot)));const img=b.querySelector("img");img.addEventListener("error",()=>{b.textContent=t("Открыть на GitHub","Open on GitHub");b.onclick=e=>{e.stopImmediatePropagation();window.open(shots[Number(b.dataset.shot)],"_blank","noopener")};},{once:true});});}
 const send=$("send-idea");if(send)send.addEventListener("click",()=>{const c=$("game-choice").value,idea=$("idea").value.trim();const url=choiceUrl(c)+encodeURIComponent(idea);window.open(url,"_blank","noopener,noreferrer")});
}
function show(key){active=key;render(key);if(!modal.open)modal.showModal();$("modal-body").scrollTop=0}
document.querySelectorAll("[data-open]").forEach(el=>el.addEventListener("click",()=>show(el.dataset.open)));
$("modal-close").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(modal.open)modal.close()});
modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener("close",()=>{active="";if(location.hash)history.replaceState(null,"",location.pathname+location.search)});
function renderShot(){if(!shots.length)return;$("large-image").src=shots[shotIndex];$("viewer-count").textContent=(shotIndex+1)+" / "+shots.length}
function openViewer(i){shotIndex=i;renderShot();if(!viewer.open)viewer.showModal()}
function step(n){if(shots.length){shotIndex=(shotIndex+n+shots.length)%shots.length;renderShot()}}
$("prev").addEventListener("click",()=>step(-1));$("next").addEventListener("click",()=>step(1));$("viewer-close").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(viewer.open)viewer.close()});viewer.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
viewer.addEventListener("click",e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});
function safeGithub(url){try{const u=new URL(url);return u.protocol==="https:"&&u.hostname==="github.com"&&u.pathname.startsWith("/"+owner+"/")}catch{return false}}
async function refresh(key){
 const d=data[key];
 try{
 const res=await fetch("https://api.github.com/repos/"+owner+"/"+d.repo+"/releases?per_page=10",{headers:{Accept:"application/vnd.github+json"}});
 if(!res.ok)return;const releases=await res.json();if(!Array.isArray(releases))return;
 const release=releases.find(r=>!r.draft&&Array.isArray(r.assets)&&r.assets.some(a=>/\.exe$/i.test(a.name)&&safeGithub(a.browser_download_url)));
 if(!release)return;const a=release.assets.find(a=>/\.exe$/i.test(a.name)&&safeGithub(a.browser_download_url));
 if(!safeGithub(release.html_url))return;
 if(d.publishedAt&&release.tag_name!==d.tag&&Date.parse(release.published_at)<Date.parse(d.publishedAt))return;
 d.publishedAt=release.published_at||null;
 d.tag=release.tag_name;d.file=a.name;d.size=a.size;d.hash=(a.digest||"").replace(/^sha256:/,"");d.url=release.html_url;d.download=a.browser_download_url;d.count=Number.isFinite(a.download_count)?a.download_count:null;d.beta=key==="trainer"?Boolean(release.prerelease||/^v?0\./.test(d.tag)):Boolean(release.prerelease);
 if(key==="russian"){const source=release.assets.find(a=>/build.*\.zip$|source.*\.zip$/i.test(a.name)&&safeGithub(a.browser_download_url));d.source=source?source.browser_download_url:(release.tag_name==="v1.7"?d.source:null);}
 const found=[...String(release.body||"").matchAll(/https:\/\/github\.com\/user-attachments\/assets\/[a-f0-9-]+/gi)].map(m=>m[0]);if(found.length&&!d.updatedGallery)d.images=[...new Set(found)];
 if(key==="russian"){$("russian-version").textContent=d.tag;$("russian-version").title="Download: "+d.tag;}else $(key+"-version").textContent=(d.beta?"Beta / ":"")+d.tag;
 renderReleaseAges();
 if(modal.open&&active===key&&!viewer.open)render(key);
 }catch{/* Static release links remain available if API is unavailable. */}
}
setLanguage();if(["russian","trainer","future","feedback","releases"].includes(location.hash.slice(1)))show(location.hash.slice(1));
async function localRelease(){
 const d=data.russian;
 try{
  const res=await fetch("./localization-release.json",{cache:"no-cache"});if(!res.ok)return;
  const m=await res.json();
  if(m.tag!=="v1.7"||!safeGithub(m.download)||!safeGithub(m.url)||!safeGithub(m.source)||!/^PCM26[^/]*\.exe$/i.test(m.file)||!Number.isFinite(m.size)||! /^[a-f0-9]{64}$/i.test(m.hash))return;
  if(m.tag!==d.tag)d.publishedAt=null;
  if(m.publishedAt&&Number.isFinite(Date.parse(m.publishedAt)))d.publishedAt=m.publishedAt;
  Object.assign(d,{tag:m.tag,file:m.file,size:m.size,hash:m.hash,url:m.url,download:m.download,source:m.source,beta:false});
  if(Array.isArray(m.images)&&m.images.length&&m.images.every(x=>/^assets\/localization-v1\.7\/[a-z0-9-]+\.webp$/.test(x))){d.images=m.images;d.updatedGallery=true;}
  $("russian-version").title="Download: "+d.tag;
  renderReleaseAges();
  if(modal.open&&active==="russian"&&!viewer.open)render(active);
 }catch{}
}
localRelease().then(()=>refresh("russian"));refresh("trainer");
setInterval(renderReleaseAges,30000);