import React from 'react';
import {ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
import {PROJECTS,SCREENSHOTS,type Language} from '../data/projects';
import {BrandMark} from './BrandMark';
interface ShowcaseProps{lang:Language;onSelect:(id:string)=>void}
interface ShowcaseState{index:number;paused:boolean;hover:boolean;focused:boolean}
export class Showcase extends React.Component<ShowcaseProps,ShowcaseState>{
 state:ShowcaseState={index:1,paused:false,hover:false,focused:false};
 private timer=0;private start:number|null=null;
 private move=(d:number)=>this.setState(s=>({index:(s.index+d+PROJECTS.length)%PROJECTS.length}));
 componentDidMount(){this.timer=window.setInterval(()=>{const{paused,hover,focused}=this.state;if(!paused&&!hover&&!focused&&!document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)this.move(1)},6500)}
 componentWillUnmount(){window.clearInterval(this.timer)}
 render(){const{lang,onSelect}=this.props,{index,paused}=this.state,p=PROJECTS[index],move=this.move;
 return <section className="showcase liquid-glass" aria-label={lang==='ru'?'Скриншоты проектов':'Project screenshots'} onMouseEnter={()=>this.setState({hover:true})} onMouseLeave={()=>this.setState({hover:false})} onFocus={()=>this.setState({focused:true})} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))this.setState({focused:false})}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}}}>
  <div className="showcase-head"><span>{lang==='ru'?'Наши разработки':'Our projects'}</span><div className="showcase-nav"><span className="font-mono-tabular">{String(index+1).padStart(2,'0')} / 04</span><button className="liquid-glass-control carousel-control" aria-label={lang==='ru'?'Предыдущий слайд':'Previous slide'} onClick={()=>move(-1)}><ChevronLeft size={17}/></button><button className="liquid-glass-control carousel-control" aria-label={lang==='ru'?'Следующий слайд':'Next slide'} onClick={()=>move(1)}><ChevronRight size={17}/></button><button className="liquid-glass-control carousel-control" aria-label={paused?(lang==='ru'?'Включить автопрокрутку':'Play carousel'):(lang==='ru'?'Пауза':'Pause carousel')} onClick={()=>this.setState(s=>({paused:!s.paused}))}>{paused?<Play size={14}/>:<Pause size={14}/>}</button></div></div>
  <div className="showcase-main" onTouchStart={e=>{this.start=e.touches[0].clientX}} onTouchEnd={e=>{if(this.start!==null){const dx=e.changedTouches[0].clientX-this.start;if(Math.abs(dx)>45)move(dx>0?-1:1);this.start=null}}}>
   <div className="showcase-copy"><div className="showcase-kicker"><BrandMark size="sm"/><span>{p.category[lang]}</span></div><h2>{p.title}</h2><p>{p.summary[lang]}</p><span className="showcase-version font-mono-tabular">{p.version}</span><button className="showcase-details" onClick={()=>onSelect(p.id)}>{lang==='ru'?'Подробнее':'Details'} <ChevronRight size={16}/></button></div>
   <button className="showcase-picture" aria-label={`${lang==='ru'?'Открыть проект':'Open project'} ${p.title}`} onClick={()=>onSelect(p.id)}><img key={p.id} src={SCREENSHOTS[p.id]} alt={p.title} draggable={false}/></button>
  </div>
  <div className="showcase-dots">{PROJECTS.map((item,i)=><button key={item.id} className={index===i?'active':''} aria-label={item.title} aria-current={index===i?'true':undefined} onClick={()=>this.setState({index:i})}/>)}</div>
 </section>
}
}
