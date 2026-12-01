import React from 'react';
import { createPortal } from 'react-dom';
const h=React.createElement;
const magicImage=`${import.meta.env.BASE_URL}art/magic.webp`;
const chimeSource=`${import.meta.env.BASE_URL}magic-chime.mp3`;
const ENTER_MS=1200, HOLD_MS=10000, RETURN_MS=850;

// Only the final invitation scene can trigger this effect.
export default class MagicEnding extends React.Component {
 constructor(props){
  super(props);
  this.state={phase:'idle',hint:''};
  this.phase='idle'; this.lastPeak=0; this.previousGravity=null; this.peaks=0;
  this.trigger=React.createRef(); this.overlay=React.createRef();
  this.onMotion=this.onMotion.bind(this); this.onTap=this.onTap.bind(this);
  this.onKey=this.onKey.bind(this); this.checkVisible=this.checkVisible.bind(this);
  this.finish=this.finish.bind(this); this.onVisibility=this.onVisibility.bind(this);
 }
 componentDidMount(){
  this.alive=true;
  this.preloaded=new Image(); this.preloaded.src=magicImage;
  this.chime=new Audio(chimeSource); this.chime.preload='auto'; this.chime.volume=.24;
  this.section=this.trigger.current.closest('.ending-scene');
  this.permissionNeeded=typeof window.DeviceMotionEvent?.requestPermission==='function';
  this.permissionGranted=!this.permissionNeeded;
  this.checkVisible();
  window.addEventListener('scroll',this.checkVisible,{passive:true});
  window.addEventListener('resize',this.checkVisible,{passive:true});
  document.addEventListener('visibilitychange',this.onVisibility);
  window.addEventListener('keydown',this.onKey);
 }
 componentWillUnmount(){
  this.alive=false; this.clearTimers(); this.detachMotion(); this.unlockPage(false);
  window.removeEventListener('scroll',this.checkVisible); window.removeEventListener('resize',this.checkVisible);
  window.removeEventListener('keydown',this.onKey); document.removeEventListener('visibilitychange',this.onVisibility);
  this.chime?.pause();
 }
 clearTimers(){clearTimeout(this.enterTimer);clearTimeout(this.holdTimer);clearTimeout(this.returnTimer);}
 resetMotion(){this.previousGravity=null;this.lastPeak=0;this.peaks=0;}
 detachMotion(){if(this.listening){window.removeEventListener('devicemotion',this.onMotion);this.listening=false;}this.resetMotion();}
 checkVisible(){
  if(!this.section)return;
  const r=this.section.getBoundingClientRect(), vh=window.innerHeight;
  this.inView=Math.min(r.bottom,vh)-Math.max(r.top,0)>Math.min(200,vh*.35);
  const shouldListen=this.inView&&!document.hidden&&this.permissionGranted&&this.phase==='idle';
  if(shouldListen&&!this.listening){window.addEventListener('devicemotion',this.onMotion,{passive:true});this.listening=true;this.resetMotion();}
  else if(!shouldListen&&this.listening)this.detachMotion();
 }
 onVisibility(){this.checkVisible();}
 onMotion(event){
  if(this.phase!=='idle'||!this.inView||document.hidden)return;
  const valid=a=>a&&[a.x,a.y,a.z].every(Number.isFinite);
  const a=event.acceleration, g=event.accelerationIncludingGravity;
  let strength=valid(a)?Math.hypot(a.x,a.y,a.z):0;
  if(valid(g)){
   if(this.previousGravity)strength=Math.max(strength,Math.hypot(g.x-this.previousGravity.x,g.y-this.previousGravity.y,g.z-this.previousGravity.z));
   this.previousGravity={x:g.x,y:g.y,z:g.z};
  }
  // Require two strong, separated motion peaks. Ignore ordinary scrolling and tilts.
  const now=performance.now();
  if(strength<12)return;
  if(this.peaks&&now-this.lastPeak<170)return;
  this.peaks=this.peaks&&now-this.lastPeak<1100?this.peaks+1:1;
  this.lastPeak=now;
  if(this.peaks>=2)this.reveal();
 }
 async onTap(){
  if(this.phase!=='idle'||this.permissionPending)return;
  if(this.permissionNeeded&&!this.permissionGranted&&!this.permissionAttempted){
   this.permissionPending=true; this.permissionAttempted=true;
   try{
    const result=await window.DeviceMotionEvent.requestPermission();
    if(!this.alive)return;
    this.permissionGranted=result==='granted';
    if(this.permissionGranted){this.setState({hint:'Shake your phone now, or tap again.'});this.checkVisible();return;}
   }catch(error){/* Permission denied or unavailable: reveal by tap instead. */}
   finally{this.permissionPending=false;}
  }
  if(this.alive)this.reveal();
 }
 lockPage(){
  this.scrollPosition=window.scrollY;
  this.savedOverflow=document.documentElement.style.overflow;
  this.savedBodyOverflow=document.body.style.overflow;
  document.documentElement.style.overflow='hidden';document.body.style.overflow='hidden';
  document.documentElement.classList.add('wedding-magic-active');
  this.main=document.querySelector('main');if(this.main){this.savedInert=this.main.inert;this.main.inert=true;}
  this.locked=true;
 }
 unlockPage(restoreFocus=true){
  if(!this.locked)return;
  document.documentElement.classList.remove('wedding-magic-active');
  document.documentElement.style.overflow=this.savedOverflow;document.body.style.overflow=this.savedBodyOverflow;
  if(this.main)this.main.inert=this.savedInert;
  if(Math.abs(window.scrollY-this.scrollPosition)>2){const old=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,this.scrollPosition);document.documentElement.style.scrollBehavior=old;}
  this.locked=false;
  if(restoreFocus)this.trigger.current?.focus({preventScroll:true});
 }
 reveal(){
  if(this.phase!=='idle'||!this.alive)return;
  this.phase='entering';this.detachMotion();this.lockPage();
  this.setState({phase:'entering',hint:''},()=>this.overlay.current?.focus({preventScroll:true}));
  if(!this.props.muted&&this.props.playing){try{this.chime.currentTime=0;this.chime.play()?.catch(()=>{});}catch(error){/* Audio policy may block the optional chime. */}}
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.enterTimer=setTimeout(()=>{
   if(!this.alive)return;
   this.phase='showing';this.setState({phase:'showing'});
   this.holdTimer=setTimeout(this.finish,HOLD_MS);
  },reduced?0:ENTER_MS);
 }
 finish(){
  if(this.phase==='idle'||this.phase==='leaving')return;
  this.clearTimers();this.phase='leaving';this.setState({phase:'leaving'});
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.returnTimer=setTimeout(()=>{
   if(!this.alive)return;
   this.phase='idle';this.setState({phase:'idle'},()=>{this.unlockPage();this.resetMotion();this.checkVisible();});
  },reduced?0:RETURN_MS);
 }
 onKey(event){if(event.key==='Escape'&&this.phase!=='idle')this.finish();}
 render(){
  const {phase,hint}=this.state;
  return h(React.Fragment,null,
   h('div',{className:'magic-prompt'},
    h('button',{ref:this.trigger,type:'button',className:'magic-trigger',onClick:this.onTap,'aria-label':'Shake to see the magic, or tap to reveal'},
     h('span',{className:'magic-phone','aria-hidden':true},h('svg',{viewBox:'0 0 38 38',width:34,height:34,fill:'none',stroke:'currentColor',strokeWidth:1.5,strokeLinecap:'round'},h('rect',{x:12,y:5,width:14,height:28,rx:3}),h('path',{d:'M17 9h4m-3 20h2M7 12q-4 7 0 14M31 12q4 7 0 14M3 9q-5 10 0 20M35 9q5 10 0 20'}))),
     h('span',{className:'magic-instruction'},'Shake to see a magic'),h('span',{className:'magic-spark','aria-hidden':true},'✧')),
    h('span',{className:'magic-hint','aria-live':'polite'},hint||'or tap here')),
   phase!=='idle'&&createPortal(h('div',{className:`magic-overlay magic-${phase}`,ref:this.overlay,tabIndex:-1,role:'dialog','aria-modal':true,'aria-label':'Rajdeep and Jaya, magical wedding portrait. Returns automatically after ten seconds.'},
    h('div',{className:'magic-frame'},
     h('img',{className:'magic-art',src:magicImage,alt:'A hand-painted anime-style Indian wedding couple beneath a flowering arch',width:928,height:1648,draggable:false}),
     h('span',{className:'magic-name magic-groom'},this.props.groom),
     h('span',{className:'magic-name magic-bride'},this.props.bride)),
    phase==='entering'&&h('div',{className:'magic-particles','aria-hidden':true},Array.from({length:18},(_,i)=>h('i',{key:i,style:{'--x':`${(i*43+11)%100}%`,'--y':`${(i*29+13)%100}%`,'--delay':`${i%6*65}ms`}},'✧')))),document.body));
 }
}
