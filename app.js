"use strict";
const owner="difrednitokin-dotcom", github="https://github.com/"+owner, reddit="https://www.reddit.com/r/procyclingmanager/comments/1y7rxix/i_created_a_free_pcm_26_trainer_career_editor/", zog="https://forum.zoneofgames.ru/topic/84726-pro-cycling-manager-26/";
const playground="https://www.playground.ru/pro_cycling_manager_26/file/pro_cycling_manager_26_rusifikator_teksta_i_interfejsa-1894706";
const $=id=>document.getElementById(id);
const modal=$("modal"),viewer=$("viewer");
const t=(ru,en)=>language==="ru"?ru:en;
let language="ru",active="",shots=[],shotIndex=0;
try{if(localStorage.getItem("pcm-language")==="en")language="en"}catch{}
const pic=id=>"https://github.com/user-attachments/assets/"+id;
const data={
 russian:{repo:"sst-nitokin-pcm26-russian",tag:"v1.2",file:"PCM26_RU_v1.2.exe",size:13108224,hash:"e6b66faef4fd17c6f95688aa05df21e6be5102b5107c5ebd462e2feeb6dc016f",beta:false,images:["95f37211-a73a-46da-a0a8-b3d5c96c5e2f","c06440ce-9b3d-4354-b7d0-3bb7df1ee7b0","84fc0465-c6c8-4d97-bac3-7188ffcf763e"].map(pic)},
 trainer:{repo:"sst-nitokin-pcm26-trainer",tag:"v0.9.3",file:"PCM26_Trainer.exe",size:19975024,hash:"26e2d59e0f7477681eebe0204654ca88cf74f87e03b3001ee19ba0a53ae60398",beta:true,images:["80a1511d-af25-439f-905c-4c44ef69d980","67d2f2d1-d499-4862-9f58-ed1e17178afe","1950192f-5d5c-40a4-ae62-6d546f394e85","1a4ea448-cba4-4711-875e-79e8a5460406"].map(pic)}
};
for(const d of Object.values(data)){d.url=github+"/"+d.repo+"/releases/tag/"+d.tag;d.download=github+"/"+d.repo+"/releases/download/"+d.tag+"/"+d.file;d.count=null}
const icons=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link=(url,label,icon="external",primary=false)=>'<a class="action'+(primary?' primary':'')+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+icons(icon)+esc(label)+'</a>';
const list=(arr,ordered=false)=>'<'+(ordered?'ol':'ul')+'>'+arr.map(s=>'<li>'+esc(s)+'</li>').join("")+'</'+(ordered?'ol':'ul')+'>';
const title=s=>'<h3>'+esc(s)+'</h3>';
const para=s=>'<p>'+esc(s)+'</p>';
const choiceUrl=choice=>github+"/nitokin-pcm26/issues/new?title="+encodeURIComponent("Project suggestion: "+choice)+"&body="+encodeURIComponent("Game / Игра: "+choice+"\n\nRequested feature / Что нужно:\n");
function setLanguage(){
 document.documentElement.lang=language;
 $("locale").textContent=language==="ru"?"EN":"RU";
 document.querySelectorAll("[data-ru][data-en]").forEach(el=>el.textContent=el.dataset[language]);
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
 heading=ru?t("PCM 26 Русификатор","PCM 26 Russian Localization"):"PCM 26 Trainer & Career Editor";
 body='<div class="meta"><span>'+esc(d.tag)+(d.beta?' · Beta':'')+'</span><span>Windows 10 / 11 x64</span><span>'+t("Бесплатно","Free")+'</span>'+(d.count===null?'':'<span>'+d.count+' '+t("скачиваний","downloads")+'</span>')+'</div>';
 if(ru){
 body+=para(t("Неофициальный перевод текста и интерфейса Pro Cycling Manager 26. 5 562 текстовые записи, кириллица и автономный установщик SST Ξ NITOKIN.","Unofficial Russian translation of the game text and interface. 5,562 text entries, Cyrillic support and standalone SST Ξ NITOKIN installer."));
 body+=title(t("Возможности","Features"))+list(t(["Меню, карьера, интерфейс гонок, характеристики и игровые уведомления.","Светлая и тёмная темы установщика, автоматический поиск игры.","Проверка совместимости, резервное копирование, установка и удаление."],["Menus, career, race UI, rider attributes and notifications.","Light/dark installer, automatic game discovery.","Compatibility checks, backup, installation and removal."]));
 body+=title(t("Скриншоты","Screenshots"))+gallery(d);
 body+=title(t("Установка","Installation"))+list(t(["Скачайте EXE и полностью закройте игру.","Запустите установщик, укажите папку игры и проверьте совместимость.","Нажмите «Установить / обновить». Запустите игру и выберите русский язык (датский слот).","Для удаления закройте игру и выберите «Удалить перевод» в установщике."],["Download the EXE and exit the game.","Run the installer, select the game folder and check compatibility.","Install/update, launch the game and select Russian (Danish slot).","To remove the translation, exit the game and use the uninstall option."]),true);
 body+='<p class="note">'+t("Проверенная сборка: 1.11.3.694 (26323369). Поддержка других версий не подтверждена; установщик проверяет DLL. Возможны неточности перевода.","Tested build: 1.11.3.694 (26323369). Other builds are not confirmed; the installer checks the DLL. Translation may contain inaccuracies.")+'</p>';
 }else{
 body+=para(t("Бесплатный самостоятельный трейнер и редактор сохранений CDB для одиночной игры. Не требует Cheat Engine, Python или Node.js.","Free standalone trainer and CDB save editor for single-player use. No Cheat Engine, Python or Node.js required."));
 body+=title(t("Возможности","Features"))+list(t(["Управление запасами энергии в шоссейных гонках и ITT; экспериментальная TTT.","Форма, усталость, свежесть; индивидуальный выбор гонщиков.","Редактор CDB: характеристики, опыт, навыки, контракты, персонал и финансы.","Резервные копии, поиск сохранений, 13 языков, светлая и тёмная темы."],["Race energy controls in road races and ITT; experimental TTT.","Fitness, fatigue, freshness and individual rider selection.","CDB editor: attributes, XP, skills, contracts, staff and finances.","Backups, save discovery, 13 languages and light/dark themes."]));
 body+=title(t("Скриншоты","Screenshots"))+gallery(d);
 body+=title(t("Как использовать","How to use"))+list(t(["Запустите EXE и игру. Требуется Microsoft Edge WebView2 Runtime.","Дождитесь подключения, выберите игровой режим и нужные функции.","Для редактирования CDB сохраните карьеру, закройте игру, внесите изменения и сохраните новую копию. Затем загрузите её в игре."],["Launch the EXE and the game. Microsoft Edge WebView2 Runtime is required.","Wait for connection, choose a game mode and enable the desired controls.","For CDB editing, save the career, exit the game, edit and save a new copy, then load it in the game."]),true);
 body+='<p class="note">'+t("Проверенная сборка: 1.11.3.694 (26323369). Неизвестные DLL могут блокировать запись. TTT, командные функции и расширенные операции CDB экспериментальны. Только одиночная игра.","Tested build: 1.11.3.694 (26323369). Unknown DLLs may block live writes. TTT, team controls and advanced CDB operations are experimental. Single-player only.")+'</p>';
 body+='<p><a href="https://developer.microsoft.com/microsoft-edge/webview2/" target="_blank" rel="noopener">Microsoft Edge WebView2 Runtime</a></p>';
 }
 if(ru){body+=title(t("Другие источники","Other sources"))+'<div class="link-list">'+link(playground,"PlayGround.ru")+link(zog,"Zone of Games")+'</div>';if(/^[a-f0-9]{64}$/i.test(d.hash)){body+='<div class="verify"><div class="verify-title">'+icons("shield-check")+t("SHA-256 опубликована","SHA-256 published")+'</div><p>'+t("Отчёт антивирусной проверки можно открыть по контрольной сумме файла. Результат VirusTotal не подтверждён независимо.","Open the antivirus report using the file checksum. VirusTotal results have not been independently verified.")+'</p>'+link("https://www.virustotal.com/gui/file/"+d.hash,t("Проверить на VirusTotal","Check on VirusTotal"),"external")+'</div>';}}
 body+=title(t("Проверка файла","File verification"))+para(d.file+" · "+(d.size/1048576).toFixed(2)+" MiB")+(d.hash?'<div class="check">SHA-256: '+esc(d.hash)+'</div>':'');
 body+=para(t("Проверяйте происхождение файла и контрольную сумму. Не отключайте защиту Windows.","Verify file origin and checksum. Do not disable Windows protection."));
 foot=link(d.download,t("Скачать EXE","Download EXE"),"download",true)+link(d.url,t("Релиз GitHub","GitHub release"),"github")+(ru?link(playground,"PlayGround"):link(github+"/"+d.repo+"/issues",t("Сообщить об ошибке","Report a bug")));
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
$("close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener("close",()=>{active="";if(location.hash)history.replaceState(null,"",location.pathname+location.search)});
function renderShot(){if(!shots.length)return;$("large-image").src=shots[shotIndex];$("viewer-count").textContent=(shotIndex+1)+" / "+shots.length}
function openViewer(i){shotIndex=i;renderShot();if(!viewer.open)viewer.showModal()}
function step(n){if(shots.length){shotIndex=(shotIndex+n+shots.length)%shots.length;renderShot()}}
$("prev").addEventListener("click",()=>step(-1));$("next").addEventListener("click",()=>step(1));$("viewer-close").addEventListener("click",()=>viewer.close());viewer.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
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
 d.tag=release.tag_name;d.file=a.name;d.size=a.size;d.hash=(a.digest||"").replace(/^sha256:/,"");d.url=release.html_url;d.download=a.browser_download_url;d.count=Number.isFinite(a.download_count)?a.download_count:null;d.beta=key==="trainer"?Boolean(release.prerelease||/^v?0\./.test(d.tag)):Boolean(release.prerelease);
 const found=[...String(release.body||"").matchAll(/https:\/\/github\.com\/user-attachments\/assets\/[a-f0-9-]+/gi)].map(m=>m[0]);if(found.length)d.images=[...new Set(found)];
 $(key+"-version").textContent=(d.beta?"Beta / ":"")+d.tag;
 if(modal.open&&active===key&&!viewer.open)render(key);
 }catch{/* Static release links remain available if API is unavailable. */}
}
setLanguage();if(["russian","trainer","future","feedback","releases"].includes(location.hash.slice(1)))show(location.hash.slice(1));
refresh("russian");refresh("trainer");