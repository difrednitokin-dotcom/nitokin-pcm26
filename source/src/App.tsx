import React from 'react';
import {Showcase} from './components/Showcase';
import {Upcoming} from './components/Upcoming';
import {readCache,refreshReleases,type ReleaseMap} from './utils/releases';
import { BackgroundBackdrop } from './components/BackgroundBackdrop';
import { CommunitySection } from './components/CommunitySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import type { Language, Theme } from './data/projects';
import {getNextLanguage,getNextTheme,getProjectById,parseStoredLanguage,parseStoredTheme} from './utils/hubLogic';
const LANG_STORAGE_KEY='sst-nitokin-lang',THEME_STORAGE_KEY='sst-nitokin-theme';
function stored(key:string){try{return localStorage.getItem(key)}catch{return null}}
interface State {lang:Language;theme:Theme;selectedProjectId:string|null;releases:ReleaseMap;now:number}
export default class App extends React.Component<Record<string,never>,State>{
 state:State={lang:parseStoredLanguage(stored(LANG_STORAGE_KEY)),theme:parseStoredTheme(stored(THEME_STORAGE_KEY)),selectedProjectId:null,releases:readCache(),now:Date.now()};
 private alive=false;private timer=0;private clock=0;
 private refresh=()=>refreshReleases().then(data=>{if(this.alive)this.setState({releases:data})});
 private applyTheme=()=>{const {lang,theme}=this.state;document.documentElement.classList.toggle('dark',theme==='dark');document.documentElement.lang=lang;try{localStorage.setItem(LANG_STORAGE_KEY,lang);localStorage.setItem(THEME_STORAGE_KEY,theme)}catch{}};
 componentDidMount(){this.alive=true;this.applyTheme();this.refresh();this.timer=window.setInterval(this.refresh,300000);this.clock=window.setInterval(()=>this.setState({now:Date.now()}),30000)}
 componentDidUpdate(_p:Record<string,never>,prev:State){if(prev.theme!==this.state.theme||prev.lang!==this.state.lang)this.applyTheme()}
 componentWillUnmount(){this.alive=false;window.clearInterval(this.timer);window.clearInterval(this.clock)}
 private select=(selectedProjectId:string|null)=>this.setState({selectedProjectId});
 private close=()=>this.select(null);
 render(){const{lang,theme,selectedProjectId,releases,now}=this.state;const activeProject=getProjectById(selectedProjectId);return (
 <div className="relative flex min-h-screen flex-col text-slate-900 dark:text-slate-100">
 <BackgroundBackdrop/><Header lang={lang} theme={theme} onToggleLang={()=>this.setState(s=>({lang:getNextLanguage(s.lang)}))} onToggleTheme={()=>this.setState(s=>({theme:getNextTheme(s.theme)}))}/>
 <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 pb-8 sm:px-6 lg:px-8">
 <Hero lang={lang}/><Showcase lang={lang} onSelect={this.select}/><ProjectsSection lang={lang} onSelectProject={this.select} releases={releases} now={now}/><Upcoming lang={lang}/><CommunitySection lang={lang}/>
 </main><Footer lang={lang}/><ProjectModal project={activeProject} info={activeProject?releases[activeProject.id]:undefined} now={now} lang={lang} onClose={this.close}/></div>)}
}
