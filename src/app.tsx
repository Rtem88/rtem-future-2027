import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import catalog from './catalog.json'
import {directions,notes} from './copy'
import './style.css'
gsap.registerPlugin(ScrollTrigger)
const base=import.meta.env.BASE_URL+'media/'
const pad=(n:number)=>String(n).padStart(2,'0')
const read=(k:string)=>{try{return localStorage.getItem(k)}catch{return null}}
const save=(k:string,v:string)=>{try{localStorage.setItem(k,v)}catch{}}
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const rd=[['023','HyperDrive'],['011','Maison'],['044','Grand Hotel'],['001','Neural AI']]
const tech=new Set(['WebGL','GSAP','HTML5','Canvas API','Next.js','next.js','Web Fonts','Blender','GSAP','Sanity','Shopify','Three.js','Webflow','Storesynk','GLSL','BARBA.js','Figma','Astro','React','Wordpress','After Effects','Nuxt.js','Matter.js'])
type Win=Window & {dataLayer?:unknown[];gtag?:(...p:unknown[])=>void;'ga-disable-G-DF001ZJEVC'?:boolean}
function analytics(enabled:boolean){
 const win=window as Win
 win['ga-disable-G-DF001ZJEVC']=!enabled
 if(!enabled||win.gtag)return
 win.dataLayer=win.dataLayer||[];win.gtag=function(){win.dataLayer!.push(arguments)}
 win.gtag('js',new Date());win.gtag('config','G-DF001ZJEVC',{page_title:'RTEM Future 2027',allow_google_signals:false})
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id=G-DF001ZJEVC';document.head.append(script)
}
function track(type:string,name:string,url:string){if(read('future.analytics')==='yes')(window as Win).gtag?.('event','future_outbound',{destination_type:type,project_name:name,link_url:url})}
function Media({i,active=false}:{i:number;active?:boolean}){
 const ref=useRef<HTMLVideoElement>(null)
 useEffect(()=>{const v=ref.current;if(!v)return
  const sync=()=>{if(active&&!reduce()&&document.visibilityState==='visible')v.play().catch(()=>{});else v.pause()}
  sync();document.addEventListener('visibilitychange',sync);return()=>document.removeEventListener('visibilitychange',sync)
 },[active,i])
 return <><img src={base+i+'.webp'} alt="" loading="lazy"/>{active&&<video key={i} ref={ref} src={base+i+'.mp4'} poster={base+i+'.webp'} muted loop playsInline preload="none" aria-hidden="true"/>}</>
}
function Project({i,open,en}:{i:number;open:(i:number)=>void;en:boolean}){
 const [hover,set]=useState(false)
 return <button className="project" onClick={()=>open(i)} onMouseEnter={()=>set(true)} onMouseLeave={()=>set(false)} onFocus={()=>set(true)} onBlur={()=>set(false)}>
 <span className="screen"><Media i={i} active={hover}/><span className="open" aria-hidden="true">↗</span></span>
 <span className="projectline"><small>{pad(i+1)}</small><strong>{catalog[i].name}</strong><span aria-hidden="true">↗</span></span>
 <span className="credit">{catalog[i].credit}</span><span className="sr">{en?'Open project notes':'Відкрити нотатки про проєкт'}</span></button>
}
function App(){
 const [en,setEn]=useState(read('future.lang')==='en'),[selected,select]=useState<number|null>(null),[featured,feature]=useState(0),[opt,optIn]=useState(read('future.analytics')==='yes')
 const [intro,setIntro]=useState(()=>{try{return !sessionStorage.getItem('future.intro')&&!reduce()}catch{return false}})
 const dialog=useRef<HTMLDialogElement>(null), gallery=useRef<HTMLDivElement>(null),lenis=useRef<Lenis|null>(null)
 const tr=(ua:string,eng:string)=>en?eng:ua
 const changeLang=(v:boolean)=>{setEn(v);save('future.lang',v?'en':'uk')}
 useEffect(()=>{document.documentElement.lang=en?'en':'uk'},[en])
 useEffect(()=>{analytics(opt)},[opt])
 useEffect(()=>{if(!intro)return;const t=setTimeout(()=>{setIntro(false);try{sessionStorage.setItem('future.intro','1')}catch{}},1150);return()=>clearTimeout(t)},[intro])
 useLayoutEffect(()=>{if(reduce())return
 const smooth=new Lenis({anchors:true,autoRaf:true,duration:.85});lenis.current=smooth;smooth.on('scroll',ScrollTrigger.update)
 const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>('.chapter').forEach(section=>{
 gsap.from(section.querySelector('.num'),{yPercent:22,opacity:.32,duration:.75,scrollTrigger:{trigger:section,start:'top 85%',once:true}})
 gsap.from(section.querySelector('h2'),{y:26,duration:.65,scrollTrigger:{trigger:section,start:'top 85%',once:true}})
 })});return()=>{ctx.revert();smooth.destroy()}
 },[])
 useEffect(()=>{const d=dialog.current;if(!d)return;if(selected!==null){if(!d.open)d.showModal();d.scrollTop=0;lenis.current?.stop()}else{if(d.open)d.close();lenis.current?.start()}},[selected])
 const project=selected===null?null:catalog[selected],hero=[19,1,6,12,16][featured]
 return <>
 {intro&&<div className="intro" aria-hidden="true"><b>RTEM DESIGN</b><b>FUTURE / 2027</b></div>}
 <a className="skip" href="#collection">{tr('До добірки','Skip to collection')}</a>
 <header id="top"><a className="brand" href="#top">RTEM<span>®</span> DESIGN</a><nav><a href="#collection">{tr('Добірка','Collection')}</a><a href="#rd">RD.ONE ↗</a></nav><div className="langs"><button aria-pressed={!en} onClick={()=>changeLang(false)}>UA</button><i>/</i><button aria-pressed={en} onClick={()=>changeLang(true)}>EN</button></div></header>
 <main><section className="hero"><div className="eyebrow"><span><i className="dot"/> RTEM DESIGN RESEARCH</span><span>EDITION 2027</span></div>
 <div className="heroGrid"><div className="heroType"><h1>WEB<br/>DESIGN<br/><em>2027.</em></h1><p>{tr('Погляд у майбутнє цифрового дизайну.','A glimpse into the future of digital experiences.')}</p><a className="pill" href="#collection">{tr('Відкрити добірку','Explore the collection')} <span>↓</span></a></div>
 <figure className="feature"><button className="featureImage" onClick={()=>select(hero)} aria-label={catalog[hero].name}><Media i={hero} active/><span className="corn">↗</span></button><figcaption><div><small>{tr('У фокусі','In focus')} / {pad(hero+1)}</small><b>{catalog[hero].name}</b></div><div className="arrows"><button aria-label={tr('Попередній приклад','Previous example')} onClick={()=>feature((featured+4)%5)}>←</button><button aria-label={tr('Наступний приклад','Next example')} onClick={()=>feature((featured+1)%5)}>→</button></div></figcaption></figure></div>
 <div className="heroFoot"><b>20 <small>{tr('відзначених сайтів','award-winning websites')}</small></b><b>05 <small>{tr('напрямів дизайну','design directions')}</small></b><span>Curated by RTEM Design</span></div></section>
 <div className="paper"><section className="index" id="collection"><div><small className="kicker">{tr('ПОКАЖЧИК','INDEX')} / 01—20</small><h2>{tr('П’ять напрямів','Five directions')}<em>.</em></h2><p>{tr('Авторський прогноз RTEM Design. Обери напрям або гортай усі двадцять проєктів.','An independent forecast by RTEM Design. Pick a direction or browse all twenty projects.')}</p></div><div className="indexLinks">{directions.map((v,k)=><a href={'#direction-'+(5-k)} key={v[0]}><small>{pad(5-k)}</small>{v[0]}<span>↓</span></a>)}</div></section>
 {directions.map((v,k)=><section className="chapter" key={v[0]} id={'direction-'+(5-k)}><div className="chHead"><span className="num">{pad(5-k)}</span><div><small className="kicker">{tr('НАПРЯМ','DIRECTION')} / {pad(k*4+1)}—{pad(k*4+4)}</small><h2>{v[0]}</h2><p>{v[en?3:2]}</p></div></div><div className="projects">{[0,1,2,3].map(j=><Project key={j} i={k*4+j} open={select} en={en}/>)}</div></section>)}</div>
 <section id="rd" className="rd"><div className="eyebrow"><span><i className="dot"/> RD.ONE</span><span>RTEM DESIGN</span></div><h2>DON’T JUST<br/>FOLLOW TRENDS.<br/><em>CREATE THEM.</em></h2><div className="rdbar"><p>{tr('Анімовані hero-секції для твоїх проєктів. Переглянь живе демо, відкрий макет у Figma й адаптуй готовий React-код.','Animated hero sections for your next project. Explore a live preview, edit the Figma file and adapt the React code.')}</p><a className="pill" href="https://one.rtemdesign.com/" target="_blank" rel="noopener" onClick={()=>track('rd.one','Catalogue','https://one.rtemdesign.com/')}>Explore RD.ONE ↗</a></div>
 <div className="rail" ref={gallery}>{rd.map(([id,name])=><a key={id} href={'https://one.rtemdesign.com/t/'+id} target="_blank" rel="noopener" onClick={()=>track('rd.one',name,'https://one.rtemdesign.com/t/'+id)}><img loading="lazy" src={base+'rd-'+id+'.webp'} alt={name}/><b>{name}<span>↗</span></b></a>)}</div><div className="arrows"><button aria-label={tr('Попередні шаблони','Previous templates')} onClick={()=>gallery.current?.scrollBy({left:-gallery.current.clientWidth*.8,behavior:reduce()?'instant':'smooth'})}>←</button><button aria-label={tr('Наступні шаблони','Next templates')} onClick={()=>gallery.current?.scrollBy({left:gallery.current.clientWidth*.8,behavior:reduce()?'instant':'smooth'})}>→</button></div></section></main>
 <footer><a className="wordmark" href="#top">RTEM DESIGN<span>↑</span></a><div className="footLinks"><a href="https://www.rtemdesign.com">Studio ↗</a><a href="https://one.rtemdesign.com" onClick={()=>track('rd.one','Footer','https://one.rtemdesign.com')}>RD.ONE ↗</a><a href="https://www.instagram.com/rtem_design/">Instagram ↗</a></div><p>{tr('Добірка й коментарі — RTEM Design. Представлені сайти належать їхнім авторам. Нагороди наведено за картками Awwwards.','Selection and commentary by RTEM Design. Featured work belongs to its creators. Award credits are sourced from Awwwards.')}</p><label className="consent"><input type="checkbox" checked={opt} onChange={e=>{save('future.analytics',e.target.checked?'yes':'no');optIn(e.target.checked)}}/>{tr('Дозволити статистику переходів (Google Analytics)','Allow outbound click statistics (Google Analytics)')}</label></footer>
 <dialog ref={dialog} data-lenis-prevent aria-labelledby="detail-title" onCancel={()=>select(null)} onClose={()=>select(null)} onClick={e=>{if(e.target===dialog.current){const r=dialog.current!.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)select(null)}}}>
 {project&&selected!==null&&<><div className="dlgHead"><small>FUTURE / {pad(selected+1)}</small><button autoFocus aria-label={tr('Закрити','Close')} onClick={()=>select(null)}>×</button></div><video key={selected} className="dlgVideo" src={base+selected+'.mp4'} poster={base+selected+'.webp'} autoPlay={!reduce()} muted playsInline loop controls preload="metadata"/><div className="dlgBody"><small className="kicker">{directions[Math.floor(selected/4)][0]}</small><h2 id="detail-title">{project.name}</h2><p>{notes[selected][en?1:0]}</p><dl><dt>{tr('Авторство','Credits')}</dt><dd>{project.credit}</dd><dt>Awwwards</dt><dd>{project.award}</dd><dt>{tr('Інструменти','Tools')}</dt><dd>{project.tags.filter(v=>tech.has(v)).join(' · ')}</dd></dl><div className="actions"><a href={project.url} target="_blank" rel="noopener" onClick={()=>track('website',project.name,project.url)}>{tr('Відвідати сайт','Visit website')} ↗</a><a href={project.awardUrl} target="_blank" rel="noopener" onClick={()=>track('awwwards',project.name,project.awardUrl)}>Awwwards ↗</a></div></div></>}</dialog>
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
