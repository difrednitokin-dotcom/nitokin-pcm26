import { PROJECTS, type Language } from '../data/projects';
export type Asset = {name:string; browser_download_url:string; size:number};
export type ReleaseInfo = {exists:boolean; tag:string|null; date:string|null; kind:'published'|'updated'|'repository'|null; assets:Asset[]; releaseUrl:string|null};
export type ReleaseMap = Record<string, ReleaseInfo>;
const OWNER='difrednitokin-dotcom';
export const REPOS:Record<string,string> = {'pcm26-ru-loc':'sst-nitokin-pcm26-russian','pcm26-trainer':'sst-nitokin-pcm26-trainer','pcm26-race-modifier':'sst-nitokin-pcm26-race-modifier','pcm26-ru-flag-fix':'sst-nitokin-pcm26-flag-fix'};
const CACHE='sst-pcm26-releases-v5';
const TTL=5*60_000;
export const emptyRelease:ReleaseInfo={exists:false,tag:null,date:null,kind:null,assets:[],releaseUrl:null};
// Verified against GitHub Releases on 2026-12-07; used only when the API is unavailable.
export const baseline:ReleaseMap={
  "pcm26-ru-loc": {
    "exists": true,
    "tag": "v1.7",
    "date": "2026-12-05T08:09:15Z",
    "kind": "updated",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/tag/v1.7",
    "assets": [
      {
        "name": "PCM26_NITOKIN_RU_Setup_v1.7.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/download/v1.7/PCM26_NITOKIN_RU_Setup_v1.7.exe",
        "size": 35455111
      },
      {
        "name": "PCM26_RU_v1.7_Build.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/download/v1.7/PCM26_RU_v1.7_Build.zip",
        "size": 48720707
      },
      {
        "name": "SHA256SUMS-v1.7.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/download/v1.7/SHA256SUMS-v1.7.txt",
        "size": 188
      }
    ]
  },
  "pcm26-trainer": {
    "exists": true,
    "tag": "v0.9.8",
    "date": "2026-12-07T19:20:09Z",
    "kind": "updated",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/tag/v0.9.8",
    "assets": [
      {
        "name": "SHA256SUMS.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/download/v0.9.8/SHA256SUMS.txt",
        "size": 110
      },
      {
        "name": "sst-nitokin-pcm26-trainer-v0.9.8-SOURCE.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/download/v0.9.8/sst-nitokin-pcm26-trainer-v0.9.8-SOURCE.zip",
        "size": 750924
      },
      {
        "name": "SST_NITOKIN_PCM26_Trainer.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/download/v0.9.8/SST_NITOKIN_PCM26_Trainer.exe",
        "size": 19949295
      }
    ]
  },
  "pcm26-race-modifier": {
    "exists": true,
    "tag": "v0.18",
    "date": "2026-12-07T19:10:53Z",
    "kind": "published",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/tag/v0.18",
    "assets": [
      {
        "name": "PCM26_Race_Modifier.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/download/v0.18/PCM26_Race_Modifier.exe",
        "size": 6267528
      },
      {
        "name": "SHA256SUMS.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/download/v0.18/SHA256SUMS.txt",
        "size": 115
      },
      {
        "name": "sst-nitokin-pcm26-race-modifier-v0.18-SOURCE.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/download/v0.18/sst-nitokin-pcm26-race-modifier-v0.18-SOURCE.zip",
        "size": 3014456
      }
    ]
  },
  "pcm26-ru-flag-fix": {
    "exists": true,
    "tag": "v1.0.4",
    "date": "2026-12-07T19:06:10Z",
    "kind": "published",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/tag/v1.0.4",
    "assets": [
      {
        "name": "PCM26_NITOKIN_Russian_Flag_Fix_v1.0.4.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/download/v1.0.4/PCM26_NITOKIN_Russian_Flag_Fix_v1.0.4.exe",
        "size": 7350272
      },
      {
        "name": "SHA256SUMS.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/download/v1.0.4/SHA256SUMS.txt",
        "size": 219
      },
      {
        "name": "sst-nitokin-pcm26-flag-fix-v1.0.4-SOURCE.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/download/v1.0.4/sst-nitokin-pcm26-flag-fix-v1.0.4-SOURCE.zip",
        "size": 3480992
      }
    ]
  }
};
export function readCache():ReleaseMap {try{return {...baseline,...(JSON.parse(localStorage.getItem(CACHE)||'null')?.data||{})}}catch{return baseline}}
export function formatRelative(date:string,lang:Language,now=Date.now()):string {
 const elapsed=now-Date.parse(date);if(!Number.isFinite(elapsed))return lang==='ru'?'Дата неизвестна':'Date unavailable';
 const m=Math.max(0,Math.floor(elapsed/60000));if(m===0)return lang==='ru'?'только что':'just now';
 const [n,unit]=m<60?[m,'minute']:m<1440?[Math.floor(m/60),'hour']:m<10080?[Math.floor(m/1440),'day']:m<43200?[Math.floor(m/10080),'week']:m<525600?[Math.floor(m/43200),'month']:[Math.floor(m/525600),'year'];
 return new Intl.RelativeTimeFormat(lang,{numeric:'always',style:'short'}).format(-Number(n),unit as Intl.RelativeTimeFormatUnit);
}
export function releaseLabel(info:ReleaseInfo|undefined,lang:Language,now=Date.now()):string {
 if(!info?.date)return info?.exists?(lang==='ru'?'Дата не загружена':'Date unavailable'):(lang==='ru'?'Релиз готовится':'Release pending');
 const prefix=info.kind==='published'?(lang==='ru'?'Опубликовано':'Published'):info.kind==='repository'?(lang==='ru'?'Репозиторий обновлён':'Repository updated'):(lang==='ru'?'Обновлено':'Updated');
 return `${prefix} ${formatRelative(info.date,lang,now)}`;
}
export function releaseMarker(info:ReleaseInfo|undefined,now=Date.now()):'NEW'|'UPD'|null {
 if(!info?.tag||!info.date)return null;
 const age=now-Date.parse(info.date);
 if(!Number.isFinite(age)||age<0||age>=7*86400000)return null;
 return info.kind==='published'?'NEW':info.kind==='updated'?'UPD':null;
}
export function dateFromRelease(r:any,hasOlder=false):Pick<ReleaseInfo,'date'|'kind'> {
 const published=r.published_at; const dates=[r.updated_at,...(r.assets||[]).map((a:any)=>a.updated_at)].filter((d:any)=>typeof d==='string'&&Number.isFinite(Date.parse(d)));
 const latest=dates.sort((a,b)=>Date.parse(b)-Date.parse(a))[0];
 return latest&&published&&Date.parse(latest)>Date.parse(published)+60000?{date:latest,kind:'updated'}:{date:published||null,kind:published?(hasOlder?'updated':'published'):null};
}
async function get(path:string){return fetch(`https://api.github.com/repos/${OWNER}/${path}`,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(9000)})}
export async function refreshReleases():Promise<ReleaseMap> {
 let cached=readCache();try{const entry=JSON.parse(localStorage.getItem(CACHE)||'null');if(entry&&Date.now()-entry.at<TTL)return cached;}catch{}
 const results=await Promise.all(PROJECTS.map(async p=>{
  const slug=REPOS[p.id];try{
   const response=await get(`${slug}/releases?per_page=10`);
   if(response.ok){const list=await response.json();const history=Array.isArray(list)?list.filter(x=>!x.draft&&x.published_at).sort((a,b)=>Date.parse(b.published_at)-Date.parse(a.published_at)):[];const r=history[0];
    if(r){const assets=(r.assets||[]).filter((a:any)=>typeof a.browser_download_url==='string'&&a.browser_download_url.startsWith(`https://github.com/${OWNER}/${slug}/releases/download/`)).map((a:any)=>({name:a.name,browser_download_url:a.browser_download_url,size:a.size}));return [p.id,{exists:true,tag:r.tag_name,releaseUrl:r.html_url,assets,...dateFromRelease(r,history.length>1||baseline[p.id]?.kind==='updated')}] as const;}
   }else if(response.status!==404){return [p.id,cached[p.id]||emptyRelease] as const;}
   const repo=await get(slug);if(repo.ok){const data=await repo.json();return [p.id,{...emptyRelease,exists:true,date:data.pushed_at||null,kind:'repository'}] as const;}
   if(repo.status===404&&!baseline[p.id])return [p.id,emptyRelease] as const;
  }catch{}return [p.id,cached[p.id]||emptyRelease] as const;
 }));
 const data=Object.fromEntries(results) as ReleaseMap;try{localStorage.setItem(CACHE,JSON.stringify({at:Date.now(),data}))}catch{}return data;
}
export function exeAsset(info?:ReleaseInfo){return info?.assets.find(a=>/\.exe$/i.test(a.name));}
export function sourceAsset(info?:ReleaseInfo){return info?.assets.find(a=>/\.zip$/i.test(a.name)&&/source|build|исход/i.test(a.name));}
