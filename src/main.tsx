import {localLabel} from './locale'
import {createRoot} from 'react-dom/client'
import {useEffect,useRef,useState,lazy,Suspense} from 'react'
import ChatPanel from './ChatPanel'
import Journey from './Journey'
import CommunityPriorities from './CommunityPriorities'
import ReportCard, {CitizenConnect,SportsPark} from './ReportCard'
import {HashRouter, Routes, Route, Link, Navigate, useLocation, useParams} from 'react-router-dom'
import {AnimatePresence,motion,MotionConfig,useReducedMotion} from 'framer-motion'
import {Landmark, MapPin, Flower2, Globe2, MessageSquareText, BookOpen, Menu, X, PanelsTopLeft, Zap, GraduationCap, Construction, ExternalLink, ArrowUpRight} from 'lucide-react'
import {ui,history,society,projects,categories,statuses,sources} from './content'
import type {Source,Lang,Copy} from './content'
import {activityEntries,profileEntries,societyWebsite,societyGallery,societyMedia,societyProgrammes} from './reports'
import type {ReportEntry} from './reports'
import './style.css'

const recordsTitle:Copy=['Sources & Records','स्रोत और रिकॉर्ड','ਸਰੋਤ ਤੇ ਰਿਕਾਰਡ']
const sourceKinds={official:['Official record','आधिकारिक रिकॉर्ड','ਅਧਿਕਾਰਤ ਰਿਕਾਰਡ'],press:['Independent reporting','स्वतंत्र रिपोर्टिंग','ਸੁਤੰਤਰ ਰਿਪੋਰਟਿੰਗ'],reference:['Reference data','संदर्भ डेटा','ਹਵਾਲਾ ਡਾਟਾ']} satisfies Record<string,Copy>
const Impact = lazy(() => import('./Impact'))
const Demo = lazy(() => import('./demo'))
export const translations = (lang:Lang) => (copy:Copy) => copy[lang==='en'?0:lang==='hi'?1:2]
const connect='https://connect.punjab.gov.in/'
const sectionLinks = [['journey','journey'],['impact','impact'],['work','work'],['media','media'],['services','services']] as const
type Page = typeof sectionLinks[number][0]
const pageReference: Record<Page,string> = {
 journey:'life-and-journey',impact:'she-society',work:'constituency-work',media:'media-and-gallery',services:'citizen-services',
}
const heroImages = {
 home:['/portraits/podium.webp','/portraits/desk.webp','/portraits/cream.webp','/portraits/namaste.webp','/portraits/speaking.webp','/portraits/trophies.webp'], journey:['arch','assembly','archive'], impact:['textile','street','archive'],
 work:['street','arch','assembly'], media:['gallery','archive','arch'], services:['archive','assembly','street'],
 sources:['archive','gallery','assembly'], demo:['archive','street','assembly'],
} as const
const recordTopics = {
 'early-life': history[0], ecoshe: history[1], election: history[2], 'legislative-service': history[3],
 'she-society': society, ...Object.fromEntries(projects.map(project=>[project.source,project])),
} as Record<string, typeof history[number]>
const sourceArtwork:Partial<Record<Source,string>>={assembly:'vidhan-sabha',eco:'ecoshe-workshop',campaign:'first-campaign',election:'amritsar-east-2022',prs:'mla-track',drain:'damdama-sahib-road',power:'ward-33-wiring',committee:'assembly-committee-review',schools:'school-works-review',govt:'public-grievance-registration'}
const imagery:Record<Source,string>={assembly:'assembly',eco:'textile',campaign:'ballot',election:'ballot',prs:'assembly',drain:'street',roads:'street',power:'wiring',committee:'assembly',schools:'archive',govt:'archive'}
const topicLink = (item: typeof history[number]) => '/records/'+Object.keys(recordTopics).find(key=>recordTopics[key]===item)
const detailsLabel:Copy=['Read record','रिकॉर्ड पढ़ें','ਰਿਕਾਰਡ ਪੜ੍ਹੋ']
const photo='/jeevan-jyot.webp'
const records=[...history,society,...projects]
function SourceLink({id,label}:{id:Source;label:string}) {
 return <a className="source" href={sources[id][3]} target="_blank" rel="noreferrer">{label} <ExternalLink size={14}/></a>
}
function Carousel({images,lang,children,portraits=false}: {images:readonly string[];lang:Lang;children?:React.ReactNode;portraits?:boolean}){
 const tr=translations(lang)
 const reduced=useReducedMotion()
 const [slide,setSlide]=useState(0)
 const [paused,setPaused]=useState(false)
 const [hover,setHover]=useState(false)
 useEffect(()=>{
  if(paused||hover||reduced)return
  const timer=window.setInterval(()=>setSlide(current=>(current+1)%images.length),5500)
  return ()=>window.clearInterval(timer)
 },[paused,hover,reduced,images.length])
 return <div className="heroCarousel" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
  {images.map((image,i)=><img className={(portraits?'profilePortrait ':'')+(i===slide?'visible':'')} key={image} src={image} alt={portraits&&i===slide?tr(ui.name):''} loading={i===0?'eager':'lazy'} fetchPriority={i===0?'high':'auto'}/>)}
  {children}
  <div className="carouselControls" role="group" aria-label={tr(['Hero images','मुख्य चित्र','ਮੁੱਖ ਤਸਵੀਰਾਂ'])}>
   {images.map((image,i)=><button key={image} className="carouselDot" type="button" aria-pressed={slide===i} aria-label={tr(['Image','चित्र','ਤਸਵੀਰ'])+' '+(i+1)} onClick={()=>setSlide(i)}/>)}
   {!reduced&&<button className="carouselPause" type="button" onClick={()=>setPaused(value=>!value)}>{tr(paused?['Play','चलाएँ','ਚਲਾਓ']:['Pause','रोकें','ਰੋਕੋ'])}</button>}
  </div>
 </div>
}
function PageHero({title,images,lang,reference,photos}: {title:string;images:readonly string[];lang:Lang;reference?:string;photos?:readonly string[]}){
 const tr=translations(lang)
 return <section className="archiveHero multipageHero overlayPageHero"><div className="wrap archiveHeroGrid">
  <div className="archiveIntro"><Link to="/" className="source archiveBack">{tr(['Home','मुखपृष्ठ','ਮੁੱਖ ਪੰਨਾ'])}</Link><p className="kicker">{tr(ui.detail)}</p><h1>{title}</h1></div>
  <figure className="archiveCover"><Carousel images={photos??[...(reference?[reference]:[]),...images.map(image=>'/heroes/'+image+'.webp')]} lang={lang}/><figcaption>{tr(photos?['Supplied photos','दी गई तस्वीरें','ਦਿੱਤੀਆਂ ਤਸਵੀਰਾਂ']:reference?['Supplied photo and illustrations','दी गई तस्वीर और सांकेतिक चित्र','ਦਿੱਤੀ ਤਸਵੀਰ ਅਤੇ ਸੰਕੇਤਕ ਚਿੱਤਰ']:['Illustrative imagery','सांकेतिक चित्र','ਸੰਕੇਤਕ ਤਸਵੀਰਾਂ'])}</figcaption></figure>
 </div></section>
}
const sourceNotes:Partial<Record<Source,Copy>>={
 assembly:['Page 156 of the 16th Punjab Vidhan Sabha’s Who’s Who lists Jeevan Jyot Kaur as the member for Amritsar East. Her entry records her educational background, work with S.H.E. Society, and service on the Privileges, Local Bodies, and Questions and References committees for 2025–26.','16वीं पंजाब विधानसभा की परिचय पुस्तिका के पृष्ठ 156 पर जीवन ज्योत कौर अमृतसर पूर्व की सदस्य के रूप में दर्ज हैं। इसमें उनकी शिक्षा, S.H.E. सोसाइटी के साथ काम और 2025–26 की विशेषाधिकार, स्थानीय निकाय तथा प्रश्न एवं संदर्भ समितियों की सदस्यता दर्ज है।','16ਵੀਂ ਪੰਜਾਬ ਵਿਧਾਨ ਸਭਾ ਦੀ ਜਾਣ-ਪਛਾਣ ਪੁਸਤਕ ਦੇ ਸਫ਼ਾ 156 ਉੱਤੇ ਜੀਵਨ ਜੋਤ ਕੌਰ ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ ਦੇ ਮੈਂਬਰ ਵਜੋਂ ਦਰਜ ਹਨ। ਇਸ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੀ ਸਿੱਖਿਆ, S.H.E. ਸੋਸਾਇਟੀ ਨਾਲ ਕੰਮ ਅਤੇ 2025–26 ਦੀਆਂ ਵਿਸ਼ੇਸ਼ ਅਧਿਕਾਰ, ਸਥਾਨਕ ਸੰਸਥਾਵਾਂ ਤੇ ਸਵਾਲ ਅਤੇ ਹਵਾਲੇ ਕਮੇਟੀਆਂ ਦੀ ਮੈਂਬਰਸ਼ਿਪ ਦਰਜ ਹੈ।'],
 eco:['In January 2018, The Tribune reported on how Jeevan Jyot Kaur and S.H.E. Society used EcoShe to teach menstrual hygiene and distribute reusable sanitary pads. The article describes outreach in schools, underserved neighbourhoods and rural communities.','जनवरी 2018 में द ट्रिब्यून ने बताया कि जीवन ज्योत कौर और S.H.E. सोसाइटी ने EcoShe के ज़रिए मासिक धर्म स्वच्छता पर जागरूकता बढ़ाई और दोबारा इस्तेमाल किए जा सकने वाले पैड बाँटे। लेख में स्कूलों, कम सुविधाओं वाले इलाकों और ग्रामीण समुदायों तक पहुँच का ज़िक्र है।','ਜਨਵਰੀ 2018 ਵਿੱਚ ਦ ਟ੍ਰਿਬਿਊਨ ਨੇ ਦੱਸਿਆ ਕਿ ਜੀਵਨ ਜੋਤ ਕੌਰ ਅਤੇ S.H.E. ਸੋਸਾਇਟੀ ਨੇ EcoShe ਰਾਹੀਂ ਮਾਹਵਾਰੀ ਸਫ਼ਾਈ ਬਾਰੇ ਜਾਗਰੂਕ ਕੀਤਾ ਅਤੇ ਮੁੜ ਵਰਤਣਯੋਗ ਪੈਡ ਵੰਡੇ। ਲੇਖ ਵਿੱਚ ਸਕੂਲਾਂ, ਘੱਟ ਸਹੂਲਤਾਂ ਵਾਲੇ ਇਲਾਕਿਆਂ ਅਤੇ ਪੇਂਡੂ ਭਾਈਚਾਰਿਆਂ ਦਾ ਜ਼ਿਕਰ ਹੈ।'],
 campaign:['The Indian Express covered Jeevan Jyot Kaur’s first Assembly campaign, including her door-to-door outreach and her 2022 Amritsar East win ahead of Navjot Singh Sidhu and Bikram Singh Majithia. The separate election result record includes the final vote totals.','द इंडियन एक्सप्रेस ने जीवन ज्योत कौर के पहले विधानसभा अभियान, घर-घर संपर्क और 2022 में नवजोत सिंह सिद्धू व बिक्रम सिंह मजीठिया से आगे रहकर अमृतसर पूर्व की जीत को कवर किया। अंतिम मतगणना अलग चुनाव परिणाम रिकॉर्ड में है।','ਦ ਇੰਡੀਅਨ ਐਕਸਪ੍ਰੈੱਸ ਨੇ ਜੀਵਨ ਜੋਤ ਕੌਰ ਦੀ ਪਹਿਲੀ ਵਿਧਾਨ ਸਭਾ ਮੁਹਿੰਮ, ਘਰ-ਘਰ ਸੰਪਰਕ ਅਤੇ 2022 ਵਿੱਚ ਨਵਜੋਤ ਸਿੰਘ ਸਿੱਧੂ ਤੇ ਬਿਕਰਮ ਸਿੰਘ ਮਜੀਠੀਆ ਤੋਂ ਅੱਗੇ ਰਹਿ ਕੇ ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ ਦੀ ਜਿੱਤ ਨੂੰ ਕਵਰ ਕੀਤਾ। ਅੰਤਿਮ ਵੋਟਾਂ ਦੀ ਗਿਣਤੀ ਵੱਖਰੇ ਚੋਣ ਨਤੀਜੇ ਦੇ ਰਿਕਾਰਡ ਵਿੱਚ ਹੈ।'],
 prs:['The PRS MLA Track profile records legislative activity through 28 March 2025. It is also the credited source for the photograph on this site.','पीआरएस विधायक प्रोफ़ाइल में 28 मार्च 2025 तक की विधायी गतिविधि दर्ज है। इस साइट की तस्वीर का स्रोत भी यही है।','ਪੀਆਰਐੱਸ ਵਿਧਾਇਕ ਪ੍ਰੋਫ਼ਾਈਲ ਵਿੱਚ 28 ਮਾਰਚ 2025 ਤੱਕ ਦੀ ਵਿਧਾਨ ਸਭਾ ਦੀ ਸਰਗਰਮੀ ਦਰਜ ਹੈ। ਇਹ ਸਾਈਟ ਉੱਤੇ ਲੱਗੀ ਤਸਵੀਰ ਦਾ ਸਰੋਤ ਵੀ ਹੈ।'],
 committee:['The Tribune reported on an Assembly committee review in Amritsar on 4 March 2025. The legislative service page links to the Assembly record and PRS profile.','द ट्रिब्यून ने 4 मार्च 2025 को अमृतसर में विधानसभा समिति की समीक्षा पर रिपोर्ट दी। विधायी सेवा पेज पर विधानसभा रिकॉर्ड और पीआरएस प्रोफ़ाइल के लिंक हैं।','ਦ ਟ੍ਰਿਬਿਊਨ ਨੇ 4 ਮਾਰਚ 2025 ਨੂੰ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਵਿਧਾਨ ਸਭਾ ਕਮੇਟੀ ਦੀ ਸਮੀਖਿਆ ਬਾਰੇ ਰਿਪੋਰਟ ਕੀਤੀ। ਵਿਧਾਨ ਸਭਾ ਸੇਵਾ ਪੰਨੇ ਉੱਤੇ ਵਿਧਾਨ ਸਭਾ ਰਿਕਾਰਡ ਅਤੇ ਪੀਆਰਐੱਸ ਪ੍ਰੋਫ਼ਾਈਲ ਦੇ ਲਿੰਕ ਹਨ।'],
 govt:ui.official,
}
function RecordPage({lang}:{lang:Lang}){
 const {id=''}=useParams()
 const tr=translations(lang)
 const topic=Object.hasOwn(recordTopics,id)?recordTopics[id]:undefined
 const source=topic?.source??(Object.hasOwn(sources,id)?id as Source:undefined)
 if(!source)return <Navigate to="/sources" replace/>
 const [title,publisher,date,,kind]=sources[source]
 const story=featured.find(item=>item.id===id)?.body??topic?.body??sourceNotes[source]??records.find(item=>item.source===source)?.body
 const pages:Record<Source,Page>={assembly:'journey',eco:'impact',campaign:'media',election:'journey',prs:'journey',drain:'work',roads:'work',power:'work',committee:'journey',schools:'work',govt:'services'}
 const page=id==='she-society'?'impact':pages[source]
 const artwork=id===source?sourceArtwork[source]:undefined
 return <main><PageHero title={topic?tr(topic.title):title} images={heroImages[page]} lang={lang}/>
  <article className="wrap section recordDetail">
   <Link className="source" to="/sources">{tr(recordsTitle)}</Link>
   <p className="meta">{publisher} · {date} · {tr(sourceKinds[kind])}</p>
   {topic?.place&&<p className="meta">{tr(topic.place)} · {topic.date}{topic.status!==undefined?' · '+tr(statuses[topic.status]):''}</p>}
   {story&&<p className="detailStory">{tr(story)}</p>}
   {artwork&&<figure className="recordPhoto"><img src={'/records/'+artwork+'.webp'} alt="" loading="lazy"/><figcaption>{tr(['Editorial illustration','संपादकीय चित्रण','ਸੰਪਾਦਕੀ ਚਿੱਤਰ'])}</figcaption></figure>}
   {!artwork&&featured.filter(item=>item.id===id).map(item=><figure key={item.id} className="recordPhoto"><img src={item.image} alt={tr(item.title)} loading="lazy"/><figcaption><SourceLink id={item.photoSource} label={(item.id==='election'||item.id==='ecoshe'?'Edited image · Original reporting: ':'')+item.credit}/></figcaption></figure>)}
   <div className="actions"><SourceLink id={source} label={tr(ui.read)}/>{id==='legislative-service'&&<SourceLink id="prs" label="PRS Legislative Research"/>}<Link className="button light" to={'/'+page}>{tr(ui[page])}</Link></div>
  </article>
 </main>
}
function App(){
 const [lang,setLang]=useState<Lang>(()=>{const stored=localStorage.getItem('j-language');return stored==='hi'||stored==='pa'?stored:'en'})
 const [menu,setMenu]=useState(false)
 const [raised,setRaised]=useState(false)
 const [chatOpen,setChatOpen]=useState(false)
 const chatLauncher=useRef<HTMLButtonElement>(null)
 function closeChat(){setChatOpen(false);chatLauncher.current?.focus({preventScroll:true})}
 useEffect(()=>{const update=()=>setRaised(window.scrollY>24);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[])
 useEffect(()=>{const close=(event:KeyboardEvent)=>{if(event.key==='Escape'){setMenu(false);if(!chatLauncher.current)return;if(chatLauncher.current.getAttribute('aria-expanded')==='true')closeChat()}};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 const location=useLocation()
 const tr=translations(lang)
 useEffect(()=>{document.documentElement.lang=lang;localStorage.setItem('j-language',lang)},[lang])
 useEffect(()=>{const section=new URLSearchParams(location.search).get('section');if(section){requestAnimationFrame(()=>document.getElementById(section)?.scrollIntoView())}else{window.scrollTo(0,0)}},[location.pathname,location.search])
 return <MotionConfig reducedMotion="user">
  <header className={raised||location.pathname!=='/' ? 'site-header raised' : 'site-header'}><div className="nav wrap">
   <Link className="brand" to="/" onClick={()=>setMenu(false)}><span className="seal"><span>JJ</span></span><span><b>{tr(ui.name)}</b><small>{tr(['AMRITSAR EAST','अमृतसर पूर्व','ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ'])}</small></span></Link>
   <button className="menu iconButton" aria-controls="site-navigation" aria-expanded={menu} aria-label={tr(['Menu','मेनू','ਮੀਨੂ'])} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
   <nav id="site-navigation" aria-label={tr(['Main navigation','मुख्य नेविगेशन','ਮੁੱਖ ਨੈਵੀਗੇਸ਼ਨ'])} className={menu?'navlinks open':'navlinks'}>{sectionLinks.map(([id,label])=><Link key={id} to={'/'+id} aria-current={location.pathname==='/'+id?'page':undefined} onClick={()=>setMenu(false)}>{tr(ui[label])}</Link>)}<Link to="/activity-report" aria-current={location.pathname==='/activity-report'?'page':undefined} onClick={()=>setMenu(false)}>{tr(reportTitle)}</Link><Link to="/sources" aria-current={location.pathname==='/sources'?'page':undefined} onClick={()=>setMenu(false)}>{tr(ui.sources)}</Link></nav>
   <label className="language"><Globe2 size={16}/><select aria-label="Language / भाषा / ਭਾਸ਼ਾ" value={lang} onChange={e=>setLang(e.target.value as Lang)}><option value="en">English</option><option value="hi">हिंदी</option><option value="pa">ਪੰਜਾਬੀ</option></select></label>
  </div></header>
  <Routes><Route path="/" element={<Home lang={lang} openChat={()=>setChatOpen(true)}/>}/>{sectionLinks.map(([id])=><Route key={id} path={id} element={id==='impact'?<Suspense fallback={<p role="status">{tr(['Loading…','लोड हो रहा है…','ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…'])}</p>}><Impact lang={lang}/></Suspense>:<Home key={id} page={id} lang={lang} openChat={()=>setChatOpen(true)}/>}/>)}<Route path="/records/:id" element={<RecordPage key={location.pathname} lang={lang}/>}/><Route path="/activity-report" element={<ReportPage lang={lang} kind="activity"/>}/><Route path="/profile-document" element={<ReportPage lang={lang} kind="profile"/>}/><Route path="/activity-report/:id" element={<ReportPage lang={lang} kind="activity"/>}/><Route path="/profile-document/:id" element={<ReportPage lang={lang} kind="profile"/>}/><Route path="/report-card" element={<ReportCard lang={lang}/>}/><Route path="/sources" element={<SourcesPage lang={lang}/>}/><Route path="/demo" element={<Suspense fallback={<p role="status">{tr(['Loading…','लोड हो रहा है…','ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…'])}</p>}><><PageHero title={tr(ui.demo)} images={heroImages.demo} lang={lang}/><Demo lang={lang}/></></Suspense>}/><Route path="*" element={<Home lang={lang} openChat={()=>setChatOpen(true)}/>}/></Routes>
  <footer className="site-footer"><div className="wrap foot"><div><b>{tr(ui.name)}</b><p>{tr(ui.privacy)}</p></div><nav className="footerlinks" aria-label={tr(['Footer navigation','फ़ुटर नेविगेशन','ਫੁੱਟਰ ਨੈਵੀਗੇਸ਼ਨ'])}>{sectionLinks.map(([id,label])=><Link key={id} to={'/'+id}>{tr(ui[label])}</Link>)}<Link to="/sources">{tr(recordsTitle)}</Link><a href="/Jeevan-Jyot-Kaur-Chatbot-FAQ.md" download>Chatbot FAQ (Markdown)</a><a href="https://x.com/jeevanjyot20">X</a><a href="https://www.facebook.com/mlajeevanjyotkaur/">Facebook</a><a href="https://www.instagram.com/jeevan.jyot.kaur/">Instagram</a></nav></div></footer>
  <button ref={chatLauncher} className="chatLauncher" aria-expanded={chatOpen} aria-controls="public-chat" aria-label={tr(chatOpen?ui.close:ui.ask)} onClick={()=>setChatOpen(open=>!open)}>{chatOpen?<X size={23}/>:<MessageSquareText size={23}/>}<span>{tr(['Ask a question','सवाल पूछें','ਸਵਾਲ ਪੁੱਛੋ'])}</span></button>
  <ChatPanel lang={lang} open={chatOpen} onClose={closeChat}/>
 </MotionConfig>
}
const featured = [
 {id:'election',source:'election',photoSource:'campaign',credit:'Rana Simranjeet Singh · The Indian Express',image:'/portraits/victory.webp',title:['Who won Amritsar East in 2022?','2022 में अमृतसर पूर्व किसने जीता?','2022 ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ ਕੌਣ ਜਿੱਤਿਆ?'],body:['Jeevan Jyot Kaur won with 39,679 votes, finishing ahead of Navjot Singh Sidhu (32,929) and Bikram Singh Majithia (25,188). Her margin over Sidhu was 6,750 votes.','जीवन ज्योत कौर ने 39,679 वोटों से जीत दर्ज की। नवजोत सिंह सिद्धू को 32,929 और बिक्रम सिंह मजीठिया को 25,188 वोट मिले। सिद्धू पर जीत का अंतर 6,750 वोट था।','ਜੀਵਨ ਜੋਤ ਕੌਰ 39,679 ਵੋਟਾਂ ਨਾਲ ਜਿੱਤੇ। ਨਵਜੋਤ ਸਿੰਘ ਸਿੱਧੂ ਨੂੰ 32,929 ਅਤੇ ਬਿਕਰਮ ਸਿੰਘ ਮਜੀਠੀਆ ਨੂੰ 25,188 ਵੋਟਾਂ ਮਿਲੀਆਂ। ਸਿੱਧੂ ਉੱਤੇ ਜਿੱਤ ਦਾ ਫ਼ਰਕ 6,750 ਵੋਟਾਂ ਸੀ।']},
 {id:'ecoshe',source:'eco',photoSource:'eco',credit:'Vishal Kumar · The Tribune',image:'/portraits/classroom.webp',title:['Why is she called Punjab’s Padwoman?','उन्हें पंजाब की पैडवुमन क्यों कहा जाता है?','ਉਨ੍ਹਾਂ ਨੂੰ ਪੰਜਾਬ ਦੀ ਪੈਡਵੁਮਨ ਕਿਉਂ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?'],body:history[1].body},
 {id:'roads',source:'roads',photoSource:'roads',credit:'The Tribune',image:'/journey/roads.webp',title:['What road work began in New Amritsar?','न्यू अमृतसर में कौन-सा सड़क कार्य शुरू हुआ?','ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਕਿਹੜਾ ਸੜਕ ਕੰਮ ਸ਼ੁਰੂ ਹੋਇਆ?'],body:['In June 2025, Kaur and the Amritsar Improvement Trust chair launched premix road construction in New Amritsar. The project was intended to serve Bhai Gurdas Ji Nagar and nearby localities.','जून 2025 में कौर और अमृतसर इम्प्रूवमेंट ट्रस्ट के अध्यक्ष ने न्यू अमृतसर में प्रीमिक्स सड़क निर्माण शुरू किया। इस काम का उद्देश्य भाई गुरदास जी नगर और आसपास के इलाकों को लाभ देना था।','ਜੂਨ 2025 ਵਿੱਚ ਕੌਰ ਅਤੇ ਅੰਮ੍ਰਿਤਸਰ ਇੰਪਰੂਵਮੈਂਟ ਟਰੱਸਟ ਦੇ ਚੇਅਰਮੈਨ ਨੇ ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਪ੍ਰੀਮਿਕਸ ਸੜਕ ਨਿਰਮਾਣ ਸ਼ੁਰੂ ਕੀਤਾ। ਇਹ ਕੰਮ ਭਾਈ ਗੁਰਦਾਸ ਜੀ ਨਗਰ ਅਤੇ ਨੇੜਲੇ ਇਲਾਕਿਆਂ ਲਈ ਸੀ।']},
] satisfies {id:string;source:Source;photoSource:Source;credit:string;image:string;title:Copy;body:Copy}[]
const initiativeArtwork:Partial<Record<string,Copy>>={
 ecoshe:['Reusable sanitary pads','दोबारा इस्तेमाल किए जा सकने वाले सैनिटरी पैड','ਮੁੜ ਵਰਤੋਂ ਯੋਗ ਸੈਨੇਟਰੀ ਪੈਡ'],
 'mission-aabaad':['Community outreach','सामुदायिक संपर्क','ਭਾਈਚਾਰਕ ਪਹੁੰਚ'],
 badlaav:['Beautician training','ब्यूटीशियन प्रशिक्षण','ਬਿਊਟੀਸ਼ੀਅਨ ਸਿਖਲਾਈ'],
}

function InitiativeImage({id,lang}:{id:string;lang:Lang}){
 const caption=initiativeArtwork[id]
 if(!caption)return null
 const tr=translations(lang)
 return <figure className="initiativeArtwork" data-initiative={id}>
  <img src={'/initiatives/'+id+'.webp'} alt={tr(caption)} width="1774" height="887" loading="lazy"/>
  <figcaption>{tr(caption)} · {tr(['Illustrative image','सांकेतिक चित्र','ਸੰਕੇਤਕ ਤਸਵੀਰ'])}</figcaption>
 </figure>
}

function FeaturedStories({lang}:{lang:Lang}){
 const tr=translations(lang)
 return <section className="wrap section featuredStories">
  <h2>{tr(['Election, EcoShe & constituency work','चुनाव, EcoShe और क्षेत्र में काम','ਚੋਣ, EcoShe ਤੇ ਹਲਕੇ ਵਿੱਚ ਕੰਮ'])}</h2>
  <div className="featuredGrid">{featured.map(item=><article key={item.id}>
   <figure><img src={item.image} alt={tr(item.title)} loading="lazy"/><figcaption><SourceLink id={item.photoSource} label={(item.id==='election'||item.id==='ecoshe'?'Edited image · Original reporting: ':'')+item.credit}/></figcaption></figure>
   <div className="featuredCopy"><h3>{tr(item.title)}</h3><p>{tr(item.body)}</p><div className="actions"><Link className="button light" to={'/records/'+item.id}>{tr(detailsLabel)}</Link><SourceLink id={item.source} label={tr(ui.read)}/>{item.id==='ecoshe'&&<a className="source" href="https://www.instagram.com/p/Ca17LsMpQv2/" target="_blank" rel="noreferrer">Punjab Kings · Instagram <ExternalLink size={14}/></a>}</div></div>
  </article>)}</div>
  <div className="featuredSocial"><a className="source" href="https://www.facebook.com/mlajeevanjyotkaur/" target="_blank" rel="noreferrer">{tr(['Jeevan Jyot Kaur on Facebook','फ़ेसबुक पर जीवन ज्योत कौर','ਫੇਸਬੁੱਕ ਉੱਤੇ ਜੀਵਨ ਜੋਤ ਕੌਰ'])}</a><a className="source" href="https://www.instagram.com/jeevan.jyot.kaur/" target="_blank" rel="noreferrer">{tr(['Jeevan Jyot Kaur on Instagram','इंस्टाग्राम पर जीवन ज्योत कौर','ਇੰਸਟਾਗ੍ਰਾਮ ਉੱਤੇ ਜੀਵਨ ਜੋਤ ਕੌਰ'])}</a></div>
 </section>
}
const galleryAssets=[
 '/arch.webp',
 '/city.webp',
 '/jeevan-jyot.webp',
 '/textile.webp',
 '/community/green-spaces.webp',
 '/community/neighbourhood.webp',
 '/community-photos/activity-banner.webp',
 '/community-photos/activity-cleanup.webp',
 '/community-photos/activity-street.webp',
 '/community-photos/assembly-address.webp',
 '/community-photos/citizen-services.webp',
 '/community-photos/cleanup-campaign-group.webp',
 '/community-photos/cleanup-collection.webp',
 '/community-photos/cleanup-drive-wide.webp',
 '/community-photos/cleanup-sweeping.webp',
 '/community-photos/committee-meeting.webp',
 '/community-photos/community-bus-outreach.webp',
 '/community-photos/community-cleanup-group.webp',
 '/community-photos/constituency-work.webp',
 '/community-photos/independence-day-event.webp',
 '/community-photos/life-and-journey.webp',
 '/community-photos/media-and-gallery.webp',
 '/community-photos/press-interaction.webp',
 '/community-photos/she-society.webp',
 '/heroes/arch.webp',
 '/heroes/archive.webp',
 '/heroes/assembly.webp',
 '/heroes/gallery.webp',
 '/heroes/street.webp',
 '/heroes/textile.webp',
 '/impact/aabaad-concept.webp',
 '/impact/badlaav-concept.webp',
 '/impact/courtyard.webp',
 '/impact/ecoshe-concept.webp',
 '/impact/she-society-hero.png',
 '/initiatives/badlaav.webp',
 '/initiatives/ecoshe.webp',
 '/initiatives/mission-aabaad.webp',
 '/journey/badlaav-training.webp',
 '/journey/early-life-portrait.webp',
 '/journey/eco.webp',
 '/journey/election.webp',
 '/journey/legislative-committee.webp',
 '/journey/portrait-2022.webp',
 '/journey/power.webp',
 '/journey/roads.webp',
 '/media-gallery/photo-01.png',
 '/media-gallery/photo-02.png',
 '/media-gallery/photo-03.png',
 '/media-gallery/photo-04.png',
 '/media-gallery/photo-05.png',
 '/media-gallery/photo-06.png',
 '/portraits/classroom.webp',
 '/portraits/cream.webp',
 '/portraits/desk.webp',
 '/portraits/namaste.webp',
 '/portraits/podium.webp',
 '/portraits/speaking.webp',
 '/portraits/trophies.webp',
 '/portraits/victory.webp',
 '/profile/jeevan.webp',
 '/profile-cards/impact.webp',
 '/profile-cards/journey.webp',
 '/profile-cards/media.webp',
 '/profile-cards/services.webp',
 '/profile-cards/work.webp',
 '/records/amritsar-east-2022.webp',
 '/records/archive.webp',
 '/records/assembly-committee-review.webp',
 '/records/assembly.webp',
 '/records/ballot.webp',
 '/records/damdama-sahib-road.webp',
 '/records/ecoshe-workshop.webp',
 '/records/first-campaign.webp',
 '/records/home-archive-banner.webp',
 '/records/mla-track.webp',
 '/records/public-grievance-registration.webp',
 '/records/school-works-review.webp',
 '/records/street.webp',
 '/records/textile.webp',
 '/records/vidhan-sabha.webp',
 '/records/ward-33-wiring.webp',
 '/records/wiring.webp',
 '/report/mission-aabaad.jpg',
 '/report/page-01.webp',
 '/report/page-02.webp',
 '/report/page-03.webp',
 '/report/page-04.webp',
 '/report/page-05.webp',
 '/report/page-06.webp',
 '/report/page-07.webp',
 '/report/page-08.webp',
 '/report/page-09.webp',
 '/report/page-10.webp',
 '/report/page-11.webp',
 '/report/page-12.webp',
 '/report/page-13.webp',
 '/report/page-14.webp',
 '/report/page-15.webp',
 '/report/page-16.webp',
 '/report/page-17.webp',
 '/report/page-18.webp',
 '/report/page-19.webp',
 '/report/page-20.webp',
 '/report/page-21.webp',
 '/report/page-22.webp',
 '/report/page-23.webp',
 '/report/page-24.webp',
 '/report/page-25.webp',
 '/report/photo-07.webp',
 '/report/photo-09.webp',
 '/report/photo-13.webp',
 '/report/photo-14.webp',
 '/report/photo-16.webp',
 '/report/photo-19.webp',
 '/report/photo-22.webp',
 '/report/photo-25.webp',
 '/report/society/badlaav2.JPG.webp',
 '/report/society/badlaav4.JPG.webp',
 '/report/society/c1.jpg.webp',
 '/report/society/c2.jpg.webp',
 '/report/society/c3.jpg.webp',
 '/report/society/c4.jpg.webp',
 '/report/society/c5.jpg.webp',
 '/report/society/c6.jpg.webp',
 '/report/society/c7.jpg.webp',
 '/report/society/g1.jpg.webp',
 '/report/society/g10.jpg.webp',
 '/report/society/g11.jpg.webp',
 '/report/society/g12.jpg.webp',
 '/report/society/g13.jpg.webp',
 '/report/society/g14.jpg.webp',
 '/report/society/g15.jpg.webp',
 '/report/society/g2.jpg.webp',
 '/report/society/g3.jpg.webp',
 '/report/society/g4.jpg.webp',
 '/report/society/g5.jpg.webp',
 '/report/society/g6.jpg.webp',
 '/report/society/g7.jpg.webp',
 '/report/society/g8.jpg.webp',
 '/report/society/g9.jpg.webp',
 '/report/society/jail1.jpg.webp',
 '/report/society/jail10.jpg.webp',
 '/report/society/jail11.jpg.webp',
 '/report/society/jail2.jpg.webp',
 '/report/society/jail3.jpg.webp',
 '/report/society/jail4.jpg.webp',
 '/report/society/jail5.jpg.webp',
 '/report/society/jail6.jpg.webp',
 '/report/society/jail7.jpg.webp',
 '/report/society/jail8.jpg.webp',
 '/report/society/jail9.jpg.webp',
]
function Home({lang,openChat,page}:{lang:Lang;openChat:()=>void;page?:Page}){
 const reduced=useReducedMotion()
 const tr=translations(lang)
 const [category,setCategory]=useState(-1)
 const [media,setMedia]=useState('all')
 const dialog=useRef<HTMLDialogElement>(null)
 const [galleryImage,setGalleryImage]=useState(0)
 const location=useLocation()
 const legacySection=new URLSearchParams(location.search).get('section')
 if(!page&&legacySection&&([...sectionLinks.map(([id])=>id),'sources'] as string[]).includes(legacySection))return <Navigate replace to={'/'+legacySection}/>
 const track=[['2022',ui.elected,Landmark],['18',ui.constituency,MapPin],['16th',ui.chamber,BookOpen]] as const
 return <main className={page==='work'?'constituency-work':undefined}>
  {page&&<PageHero title={tr(ui[page])} images={heroImages[page]} lang={lang} reference={'/community-photos/'+pageReference[page]+'.webp'}/>}
  {!page&&<>
  <section className="hero fullHero">
    <figure className="heroPhoto"><Carousel images={heroImages.home} lang={lang} portraits/></figure>
    <div className="wrap heroOverlay">
     <motion.div className="heroCopy" initial={reduced?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
      <span className="eyebrow"><span/>{tr(['AMRITSAR EAST · MAJHA, PUNJAB','अमृतसर पूर्व · माझा, पंजाब','ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ · ਮਾਝਾ, ਪੰਜਾਬ'])}</span>
      <h1>{lang==='en'?<>Jeevan Jyot<br/><em>Kaur</em></>:tr(ui.name)}</h1>
      <p className="role">{tr(['Punjab’s Padwoman. The 2022 Amritsar East winner.','पंजाब की पैडवुमन। अमृतसर पूर्व की 2022 की विजेता।','ਪੰਜਾਬ ਦੀ ਪੈਡਵੁਮਨ। ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ ਦੀ 2022 ਦੀ ਜੇਤੂ।'])}</p>
      <p className="intro">{tr(['The Majha leader who defeated Navjot Singh Sidhu and Bikram Singh Majithia in her first Assembly election.','माझा की नेता जिन्होंने अपने पहले विधानसभा चुनाव में नवजोत सिंह सिद्धू और बिक्रम सिंह मजीठिया को हराया।','ਮਾਝੇ ਦੀ ਆਗੂ ਜਿਸ ਨੇ ਆਪਣੀ ਪਹਿਲੀ ਵਿਧਾਨ ਸਭਾ ਚੋਣ ਵਿੱਚ ਨਵਜੋਤ ਸਿੰਘ ਸਿੱਧੂ ਅਤੇ ਬਿਕਰਮ ਸਿੰਘ ਮਜੀਠੀਆ ਨੂੰ ਹਰਾਇਆ।'])}</p>
      <div className="actions"><Link className="button primary" to="/journey">{tr(ui.journey)}</Link><Link className="button outline" to="/records/election">{tr(['2022 election result','2022 का चुनाव परिणाम','2022 ਦਾ ਚੋਣ ਨਤੀਜਾ'])}</Link></div>
     </motion.div>
    </div>
  </section>
  <div className="wrap heroCreditBar">{tr(['Supplied edited portraits','दी गई संपादित तस्वीरें','ਦਿੱਤੀਆਂ ਸੰਪਾਦਿਤ ਤਸਵੀਰਾਂ'])}</div>
  <aside className="facts"><div className="wrap factsGrid">{track.map(([value,label,Icon])=><div key={value}><Icon size={23}/><span><strong>{value==='16th'?tr(['16th','16वीं','16ਵੀਂ']):value}</strong><small>{tr(label)}</small></span></div>)}</div></aside>
  <FeaturedStories lang={lang}/>
  <section className="wrap section"><h2>{tr(['Explore the profile','परिचय देखें','ਪ੍ਰੋਫ਼ਾਈਲ ਵੇਖੋ'])}</h2><div className="profilePages">{sectionLinks.map(([id,label])=><Link key={id} to={'/'+id}><img src={'/profile-cards/'+id+'.webp'} alt="" loading="lazy" width="1000" height="1000"/><span>{tr(ui[label])} <ArrowUpRight size={18}/></span></Link>)}</div></section>
  </>}
  {page==='journey'&&<Journey lang={lang}/>}
  {page==='work'&&<section id="work" className="wrap section workOverview">
   <p className="kicker">{tr(ui.work)}</p><h2>{tr(ui.local)}</h2><p>{tr(ui.records)}</p>
   <nav className="workTiles" aria-label="Constituency work sections">
    {[
     ['Citizen Connect Programme','/work?section=citizen-connect','/community/neighbourhood.webp','Illustration'],
     ['New Amritsar Sports Park','/work?section=sports-park','/community/green-spaces.webp','Concept illustration'],
     ['Community Development Priorities','/work?section=community-priorities','/report/society/g2.jpg.webp','S.H.E. Society · Mission Aabaad'],
     ['5-Year Report Card','/report-card','/records/vidhan-sabha.webp','Illustration'],
    ].map(([label,path,image,credit])=><Link to={path} key={path}>
     <img src={image} alt="" width="640" height="400" loading="lazy"/>
     <span><strong>{localLabel(lang,label)}</strong><small>{localLabel(lang,credit)}</small></span>
     <ArrowUpRight aria-hidden size={18}/>
    </Link>)}
   </nav>
   <div className="actions"><Link className="source" to="/work?section=more-programmes">{localLabel(lang,'More programmes')}</Link></div>
   <div className="filters" role="group" aria-label={tr(ui.cat)}>{[-1,0,1,2].map(i=><button key={i} aria-pressed={category===i} onClick={()=>setCategory(i)}>{tr(i===-1?ui.all:categories[i])}</button>)}</div>
   <motion.div layout className="projectGrid"><AnimatePresence mode="popLayout">{projects.filter(item=>category===-1||item.category===category).map(item=>{const Icon=item.category===1?Zap:item.category===2?GraduationCap:Construction;return <motion.article layout key={item.source} className="project" initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.2}}>{(item.source==='roads'||sourceArtwork[item.source])&&<img className="workProjectPhoto" src={item.source==='roads'?'/journey/roads.webp':'/records/'+sourceArtwork[item.source]+'.webp'} alt="" loading="lazy" width="1600" height="800"/>}<div className="projectTop" data-status={item.status}><Icon size={27}/><span>{tr(statuses[item.status!])}</span></div><p className="meta">{tr(item.place!)} · {item.date}</p><h3><Link to={topicLink(item)}>{tr(item.title)}</Link></h3><details className="workProjectDetails"><summary>{tr(['Project details','परियोजना विवरण','ਪ੍ਰੋਜੈਕਟ ਦਾ ਵੇਰਵਾ'])}</summary><p>{tr(item.body)}</p></details><SourceLink id={item.source} label={tr(ui.read)}/></motion.article>})}</AnimatePresence></motion.div>
  </section>}
  {page==='work'&&<><SportsPark lang={lang}/><CitizenConnect lang={lang}/><CommunityPriorities lang={lang}/></>}
  {page==='media'&&<section id="media" className="media"><div className="wrap section">
   <p className="kicker">{tr(ui.latest)}</p><h2>{tr(ui.media)}</h2>
   <div className="filters" role="group" aria-label={tr(ui.media)}>{([['all',['All','सभी','ਸਾਰੇ']],['press',ui.latest],['photos',['Portrait','चित्र','ਤਸਵੀਰ']]] as [string,Copy][]).map(([key,label])=><button key={key} aria-pressed={media===key} onClick={()=>setMedia(key)}>{tr(label)}</button>)}</div>
   <div className="mediaGrid">{media!=='press'&&<div className="updatedGallery">{galleryAssets.map((src,i)=><button className="photoTile" key={src} onClick={()=>{setGalleryImage(i);dialog.current?.showModal()}}><img src={src} alt={tr(ui.name)+' · '+(i+1)} loading="lazy"/></button>)}</div>}
    {media!=='photos'&&<div className="pressList">{(['campaign','committee','eco','roads'] as const).map(id=><article key={id}><p className="meta">{sources[id][1]} · {sources[id][2]}</p><h3><Link to={'/records/'+id}>{sources[id][0]}</Link></h3><SourceLink id={id} label={tr(ui.read)}/></article>)}</div>}
   </div>
   <dialog ref={dialog} className="lightbox" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><button className="iconButton" aria-label={tr(ui.close)} onClick={()=>dialog.current?.close()}><X/></button><img src={galleryAssets[galleryImage]} alt={tr(ui.name)} loading="lazy"/><p>{tr(['Supplied edited image','दी गई संपादित तस्वीर','ਦਿੱਤੀ ਸੰਪਾਦਿਤ ਤਸਵੀਰ'])}</p></dialog>
  </div></section>}
  {page==='services'&&<section id="services" className="wrap section grid2 serviceGrid"><div><p className="kicker">{tr(ui.services)}</p><h2>{tr(ui.grievance)}</h2><p>{tr(ui.official)}</p><div className="actions"><a className="button primary" href={connect}>{tr(ui.portal)}</a><a className="button light" href="tel:1100">1100</a></div><p><Link className="source" to="/demo">{tr(ui.demo)} <PanelsTopLeft size={15}/></Link></p><Link className="source" to="/records/govt">{tr(detailsLabel)}</Link> <SourceLink id="govt" label={tr(ui.read)}/></div><div className="assistantFeature"><MessageSquareText size={34}/><h3>{tr(ui.assistant)}</h3><p>{tr(ui.askDesc)}</p><button className="button primary" onClick={openChat}>{tr(ui.ask)}</button></div></section>}
  {!page&&<section id="sources" className="wrap homeArchive"><div><p className="kicker">{tr(ui.detail)}</p><h2>{tr(recordsTitle)}</h2><div className="actions"><Link className="button light" to="/activity-report">{tr(reportTitle)}</Link><Link className="button primary" to="/sources">{tr(['Browse all records','सभी रिकॉर्ड देखें','ਸਾਰੇ ਰਿਕਾਰਡ ਵੇਖੋ'])}</Link></div></div><figure className="homeArchiveArt" aria-hidden="true"><img src="/records/home-archive-banner.webp" width="2048" height="682" loading="lazy" alt=""/></figure></section>}
 </main>
}
const reportTitle:Copy=['Activity report','गतिविधि रिपोर्ट','ਸਰਗਰਮੀ ਰਿਪੋਰਟ']
const profileTitle:Copy=['Profile document','प्रोफ़ाइल दस्तावेज़','ਪ੍ਰੋਫ਼ਾਈਲ ਦਸਤਾਵੇਜ਼']
const formatPage=(number:number)=>String(number).padStart(2,'0')
const reportImage=(number:number)=>'/report/page-'+formatPage(number)+'.webp'

function ReportPage({lang,kind}:{lang:Lang;kind:'activity'|'profile'}){
 const tr=translations(lang)
 const {id}=useParams()
 const [query,setQuery]=useState('')
 const [viewerPage,setViewerPage]=useState(1)
 const activity=kind==='activity'
 const base=activity?'/activity-report':'/profile-document'
 const title=activity?reportTitle:profileTitle
 const items=activity?activityEntries:profileEntries
 const selected=items.find(entry=>entry.id===id)
 const society=selected&&societyProgrammes[selected.id]
 const filtered=items.filter(entry=>[tr(entry.title),entry.title[0],tr(entry.body)].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 const sourceName=activity?'S.H.E. Society Activity Report':'Jeevan’s Profile'
 const sourceLabel=(entry:ReportEntry)=>sourceName+' · '+entry.pages
 const citation=(entry:ReportEntry)=>activity?base+'?page='+parseInt(entry.pages,10)+'&section=report-reader':base
 const pageSearch=new URLSearchParams(useLocation().search)
 const requestedPage=Number(pageSearch.get('page'))
 const locationSearch=pageSearch.toString()
 useEffect(()=>{if(requestedPage>=1&&requestedPage<=25&&Number.isInteger(requestedPage))setViewerPage(requestedPage)},[requestedPage,locationSearch])
 if(id&&!selected)return <Navigate replace to={base}/>
 return <main>
  <PageHero title={tr(selected?.title??title)} images={activity?heroImages.impact:heroImages.journey} lang={lang} reference={activity?'/community-photos/she-society.webp':'/community-photos/life-and-journey.webp'} photos={activity&&!selected?['/community-photos/activity-cleanup.webp','/community-photos/activity-street.webp','/community-photos/activity-banner.webp']:undefined}/>
  <section className="wrap section">
  {selected?<article className="reportFeature">
    <Link className="source" to={base}>{tr(title)}</Link>
    <p className="detailStory">{tr(selected.body)}</p>
    <InitiativeImage id={selected.id} lang={lang}/>
    {[...(selected.details??[]),...(society?.details??[])].map(detail=><section key={detail.title[0]}><h2>{tr(detail.title)}</h2><p>{tr(detail.body)}</p></section>)}
    {selected.id==='aabaad-badlaav'&&activityEntries.filter(entry=>entry.id==='mission-aabaad'||entry.id==='badlaav').map(entry=>{
     const programme=societyProgrammes[entry.id]!
     const photos=entry.id==='mission-aabaad'
      ?[{image:'/report/mission-aabaad.jpg',original:'aabaad.jpg'}, ...programme.photos.slice(0,2).map(photo=>({image:'/report/society/'+photo+'.webp',original:photo}))]
      :programme.photos.map(photo=>({image:'/report/society/'+photo+'.webp',original:photo}))
     return <section className="reportReader" key={entry.id}>
      <h2>{tr(entry.title)}</h2>
      <InitiativeImage id={entry.id} lang={lang}/>
      <p>{tr(entry.body)}</p>
      {[...(entry.details??[]),...(programme.details??[])].map(detail=><section key={detail.title[0]}><h3>{tr(detail.title)}</h3><p>{tr(detail.body)}</p></section>)}
      <div className="reportGrid societyPhotoGrid">{photos.map((photo,index)=><a key={photo.original} href={societyWebsite+'sheimage/'+photo.original} target="_blank" rel="noreferrer"><img src={photo.image} alt={tr(entry.title)+' · '+tr(['S.H.E. Society photo','S.H.E. सोसाइटी की तस्वीर','S.H.E. ਸੋਸਾਇਟੀ ਦੀ ਤਸਵੀਰ'])+' '+(index+1)} loading="lazy"/></a>)}</div>
      <p className="meta">S.H.E. Society</p>
      <div className="actions">
       <Link className="button light" to={'/activity-report/'+entry.id}>{tr(['View programme and gallery','कार्यक्रम और गैलरी देखें','ਪ੍ਰੋਗਰਾਮ ਤੇ ਗੈਲਰੀ ਵੇਖੋ'])}</Link>
       <a className="source" href={societyWebsite+programme.page} target="_blank" rel="noreferrer">{tr(['Read the S.H.E. Society source','S.H.E. सोसाइटी का स्रोत पढ़ें','S.H.E. ਸੋਸਾਇਟੀ ਦਾ ਸਰੋਤ ਪੜ੍ਹੋ'])}</a>
      </div>
     </section>
    })}
    {selected.id==='mission-aabaad'&&<img className="reportDetailPhoto" src="/report/mission-aabaad.jpg" alt={tr(selected.title)} loading="lazy"/>}
    {selected.id==='mission-aabaad'&&<div className="actions"><a className="source" href="https://www.shesociety.in/sheimage/aabaad.jpg" target="_blank" rel="noreferrer">{tr(['S.H.E. Society project photo','S.H.E. सोसाइटी की परियोजना की तस्वीर','S.H.E. ਸੋਸਾਇਟੀ ਦੀ ਪ੍ਰੋਜੈਕਟ ਤਸਵੀਰ'])}</a></div>}
    {selected.id==='badlaav'&&<Link className="source" to="/profile-document/aabaad-badlaav">{tr(profileTitle)}</Link>}
    {society&&<div className="actions"><a className="button light" href={societyWebsite+society.page} target="_blank" rel="noreferrer">{tr(['Read the S.H.E. Society source','S.H.E. सोसाइटी का स्रोत पढ़ें','S.H.E. ਸੋਸਾਇਟੀ ਦਾ ਸਰੋਤ ਪੜ੍ਹੋ'])}</a></div>}
    {!!society?.photos.length&&<section aria-label={tr(['Programme photos','कार्यक्रम की तस्वीरें','ਪ੍ਰੋਗਰਾਮ ਦੀਆਂ ਤਸਵੀਰਾਂ'])}>
     <h2>{tr(['Programme photos','कार्यक्रम की तस्वीरें','ਪ੍ਰੋਗਰਾਮ ਦੀਆਂ ਤਸਵੀਰਾਂ'])}</h2>
     <p className="meta">S.H.E. Society</p>
     <div className="reportGrid societyPhotoGrid">{society.photos.map(photo=><a key={photo} href={societyWebsite+'sheimage/'+photo} target="_blank" rel="noreferrer"><img src={'/report/society/'+photo+'.webp'} alt={tr(selected.title)+' · '+tr(['Open original photo','मूल तस्वीर खोलें','ਅਸਲੀ ਤਸਵੀਰ ਖੋਲ੍ਹੋ'])} loading="lazy"/></a>)}</div>
    </section>}
    <p className="meta">{sourceLabel(selected)}</p>
    {activity&&<div className="actions"><Link className="button primary" to={citation(selected)}>{tr(['View report page','रिपोर्ट का पृष्ठ देखें','ਰਿਪੋਰਟ ਦਾ ਪੰਨਾ ਵੇਖੋ'])}</Link></div>}
    {selected.photo&&<img className="reportDetailPhoto" src={reportImage(selected.photo)} alt={sourceLabel(selected)} loading="lazy"/>}
  </article>:<>
   <p className="reportLead">{tr(activity?['Programmes documented by Sri Hemkunt Education Society in its supplied activity report.','श्री हेमकुंट एजुकेशन सोसाइटी की गतिविधि रिपोर्ट में दर्ज कार्यक्रम।','ਸ੍ਰੀ ਹੇਮਕੁੰਟ ਐਜੂਕੇਸ਼ਨ ਸੋਸਾਇਟੀ ਦੀ ਰਿਪੋਰਟ ਵਿੱਚ ਦਰਜ ਪ੍ਰੋਗਰਾਮ।']:['Roles and initiatives described in the supplied biographical profile.','दी गई जीवनी में दर्ज भूमिकाएँ और पहल।','ਦਿੱਤੀ ਗਈ ਜੀਵਨੀ ਵਿੱਚ ਦਰਜ ਭੂਮਿਕਾਵਾਂ ਤੇ ਪਹਿਲਕਦਮੀਆਂ।'])}</p>
   {!activity&&<img className="reportDetailPhoto" src="/portraits/trophies.webp" alt={tr(ui.name)} loading="lazy"/>}
   {activity&&<div className="actions">
    <Link className="button light" to="/profile-document/society-leadership">{tr(['About S.H.E. Society','S.H.E. सोसाइटी के बारे में','S.H.E. ਸੋਸਾਇਟੀ ਬਾਰੇ'])}</Link>
    <a className="button light" href={societyGallery} target="_blank" rel="noreferrer">{tr(['Society photo archive','सोसाइटी का फ़ोटो संग्रह','ਸੋਸਾਇਟੀ ਦਾ ਤਸਵੀਰ ਸੰਗ੍ਰਹਿ'])}</a>
    <a className="button light" href={societyMedia} target="_blank" rel="noreferrer">{tr(['Society media archive','सोसाइटी का मीडिया संग्रह','ਸੋਸਾਇਟੀ ਦਾ ਮੀਡੀਆ ਸੰਗ੍ਰਹਿ'])}</a>
   </div>}
   <label className="recordSearch"><span>{tr(['Search topics','विषय खोजें','ਵਿਸ਼ੇ ਲੱਭੋ'])}</span><input type="search" value={query} onChange={event=>setQuery(event.target.value)}/></label>
   <div className="reportGrid">{filtered.map(entry=><article className="reportCard" key={entry.id}><div>
    {initiativeArtwork[entry.id]?<InitiativeImage id={entry.id} lang={lang}/>:entry.photo&&<figure><img src={'/report/photo-'+formatPage(entry.photo)+'.webp'} alt="" loading="lazy"/></figure>}
    <h3><Link to={base+'/'+entry.id}>{tr(entry.title)}</Link></h3><p className="meta">{sourceLabel(entry)}</p></div><Link className="source" to={base+'/'+entry.id}>{tr(detailsLabel)}</Link>
   </article>)}</div>
   {!filtered.length&&<p>{tr(['No topics match this search.','इस खोज से कोई विषय नहीं मिला।','ਇਸ ਖੋਜ ਨਾਲ ਕੋਈ ਵਿਸ਼ਾ ਨਹੀਂ ਮਿਲਿਆ।'])}</p>}
   {activity&&<section id="report-reader" className="reportReader">
    <h2>{tr(['Browse report pages','रिपोर्ट के पृष्ठ देखें','ਰਿਪੋਰਟ ਦੇ ਪੰਨੇ ਵੇਖੋ'])}</h2>
    <label className="recordSearch"><span>{tr(['Report page','रिपोर्ट का पृष्ठ','ਰਿਪੋਰਟ ਦਾ ਪੰਨਾ'])}</span>
    <select value={viewerPage} onChange={e=>setViewerPage(Number(e.target.value))}>{Array.from({length:25},(_,i)=><option key={i} value={i+1}>{i+1} / 25</option>)}</select></label>
    <figure><img src={reportImage(viewerPage)} alt={sourceName+' · '+viewerPage} loading="lazy"/></figure>
   </section>}
  </>}
  </section>
 </main>
}
function SourcesPage({lang}:{lang:Lang}){
 const tr=translations(lang)
 const [query,setQuery]=useState('')
 const [kind,setKind]=useState<keyof typeof sourceKinds|'all'>('all')
 const entries=(Object.keys(sources) as Source[]).filter(id=>{
  const [title,publisher,date,,type]=sources[id]
  const summary=sourceNotes[id]??records.find(record=>record.source===id)?.body
  const searchable=[title,publisher,date,tr(sourceKinds[type]),summary?tr(summary):''].join(' ').toLocaleLowerCase()
  return (kind==='all'||kind===type)&&query.trim().toLocaleLowerCase().split(/\s+/).every(word=>searchable.includes(word))
 })
 const types=['official','press','reference'] as const
 const icons={official:Landmark,press:BookOpen,reference:PanelsTopLeft}
 const pictureLabel=tr(['Supplied photos and archive illustration','दी गई तस्वीरें और सांकेतिक चित्र','ਦਿੱਤੀਆਂ ਤਸਵੀਰਾਂ ਅਤੇ ਸੰਕੇਤਕ ਚਿੱਤਰ'])
 return <main className="recordsPage">
  <section className="archiveHero overlayPageHero">
   <div className="wrap archiveHeroGrid">
    <div className="archiveIntro">
     <Link className="source archiveBack" to="/">{tr(['Back to profile','परिचय पर वापस जाएँ','ਪ੍ਰੋਫ਼ਾਈਲ ਉੱਤੇ ਵਾਪਸ ਜਾਓ'])}</Link>
     <p className="kicker">{tr(ui.detail)}</p>
     <h1>{tr(recordsTitle)}</h1>
     <p>{tr(['Explore the public documents, reporting and data behind the Amritsar East profile.','अमृतसर पूर्व के परिचय से जुड़े सार्वजनिक दस्तावेज़, रिपोर्ट और डेटा देखें।','ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ ਦੇ ਪ੍ਰੋਫ਼ਾਈਲ ਨਾਲ ਜੁੜੇ ਜਨਤਕ ਦਸਤਾਵੇਜ਼, ਰਿਪੋਰਟਾਂ ਤੇ ਡਾਟਾ ਵੇਖੋ।'])}</p>
    </div>
    <figure className="archiveCover">
     <Carousel images={['/community-photos/committee-meeting.webp','/community-photos/assembly-address.webp','/heroes/archive.webp']} lang={lang}/>
     <figcaption>{pictureLabel}</figcaption>
    </figure>
   </div>
  </section>
  <section className="wrap archiveLibrary" aria-label={tr(recordsTitle)}>
   <div className="actions"><Link className="button light" to="/profile-document">{tr(profileTitle)}</Link><Link className="button light" to="/activity-report">{tr(reportTitle)}</Link></div>
   <div className="archiveTypes" role="group" aria-label={tr(['Source type','स्रोत का प्रकार','ਸਰੋਤ ਦੀ ਕਿਸਮ'])}>
    {types.map(type=>{const Icon=icons[type];return <button key={type} aria-pressed={kind===type} onClick={()=>setKind(kind===type?'all':type)}><Icon size={23} aria-hidden="true"/><span>{tr(sourceKinds[type])}</span><strong>{Object.values(sources).filter(row=>row[4]===type).length}</strong></button>})}
   </div>
   <div className="archiveTools">
    <label className="recordSearch"><span>{tr(['Search records','रिकॉर्ड खोजें','ਰਿਕਾਰਡ ਖੋਜੋ'])}</span><input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder={tr(['Title, publisher or topic','शीर्षक, प्रकाशक या विषय','ਸਿਰਲੇਖ, ਪ੍ਰਕਾਸ਼ਕ ਜਾਂ ਵਿਸ਼ਾ'])}/></label>
    <button className="button light" aria-pressed={kind==='all'} onClick={()=>{setKind('all');setQuery('')}}>{tr(['All records','सभी रिकॉर्ड','ਸਾਰੇ ਰਿਕਾਰਡ'])}</button>
    <p className="meta" role="status">{entries.length} {tr(['records','रिकॉर्ड','ਰਿਕਾਰਡ'])}</p>
   </div>
   {entries.length===0&&<p className="archiveEmpty">{tr(['No records match this search.','इस खोज से कोई रिकॉर्ड नहीं मिला।','ਇਸ ਖੋਜ ਨਾਲ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ।'])}</p>}
   <ul className="recordGrid">{entries.map(id=>{
     const [title,publisher,date,,type]=sources[id]
     const summary=sourceNotes[id]??records.find(record=>record.source===id)?.body
     return <li key={id}><article className="archiveCard">
      <div className="archiveThumb"><img src={id==='roads'?'/journey/roads.webp':'/records/'+(sourceArtwork[id]??imagery[id])+'.webp'} alt="" loading="lazy" width="512" height="512"/></div>
      <div className="archiveCardBody">
       <span className="recordType">{tr(sourceKinds[type])}</span>
       <h2><Link to={'/records/'+id}>{title}</Link></h2><p className="meta">{publisher} · {date}</p>
       {summary&&<details className="archiveDetails"><summary>{tr(['About this record','इस रिकॉर्ड के बारे में','ਇਸ ਰਿਕਾਰਡ ਬਾਰੇ'])}</summary><p className="recordSummary">{tr(summary)}</p></details>}
       <SourceLink id={id} label={tr(ui.read)}/>
      </div>
     </article></li>
   })}</ul>
  </section>
 </main>
}
createRoot(document.getElementById('root')!).render(<HashRouter><App/></HashRouter>)
