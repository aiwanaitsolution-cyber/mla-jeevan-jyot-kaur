import {useEffect,useRef,useState} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
import {ChevronLeft,ChevronRight,Expand,X} from 'lucide-react'
import {Link} from 'react-router-dom'
import {history,society,sources} from './content'
import type {Copy,Lang} from './content'
import {activityEntries,profileEntries,societyProgrammes,societyWebsite,societyGallery} from './reports'
import './impact.css'

const filters={
 all:['All Activities','सभी गतिविधियाँ','ਸਾਰੀਆਂ ਸਰਗਰਮੀਆਂ'],
 ecoshe:['EcoShe','EcoShe','EcoShe'],
 'mission-aabaad':['Mission Aabaad','मिशन आबाद','ਮਿਸ਼ਨ ਆਬਾਦ'],
 badlaav:['Badlaav','बदलाव','ਬਦਲਾਅ'],
 community:['Community Outreach','सामुदायिक संपर्क','ਭਾਈਚਾਰਕ ਪਹੁੰਚ'],
 health:['Health Camps','स्वास्थ्य शिविर','ਸਿਹਤ ਕੈਂਪ'],
} satisfies Record<string,Copy>
type Category=Exclude<keyof typeof filters,'all'>
type Photo={src:string;href:string;category:Category;caption:Copy;credit:string}
const societyCredit='S.H.E. Society'
const reportCredit='S.H.E. Society Activity Report'
const programmeIds=['ecoshe','mission-aabaad','badlaav'] as const
const originalPhotos:Photo[]=programmeIds.flatMap(category=>{
 const programme=societyProgrammes[category]!
 return programme.photos.map(photo=>({src:'/report/society/'+photo+'.webp',href:societyWebsite+programme.page,category,caption:filters[category],credit:societyCredit}))
})
const photos:Photo[]=[
 ...originalPhotos,
 {src:'/report/mission-aabaad.jpg',href:societyWebsite+'missionaabaad',category:'mission-aabaad',caption:filters['mission-aabaad'],credit:societyCredit},
 ...[1,3,4,5,7].map(n=>({src:'/report/society/c'+n+'.jpg.webp',href:societyWebsite+'societycamps',category:'community' as const,caption:filters.community,credit:societyCredit})),
 ...[{page:'07',category:'community',section:'school'},{page:'22',category:'community',section:'youth-women'},{page:'14',category:'health',section:'health'}].map(({page,category,section})=>({src:'/report/photo-'+page+'.webp',href:'/activity-report/'+section,category:category as Category,caption:filters[category as Category],credit:reportCredit+' · '+Number(page)})),
]
const concepts=['ecoshe-concept','aabaad-concept','badlaav-concept']
const coverNames=['jail1.jpg','g2.jpg','badlaav4.JPG']
const stats=[
 {value:'≈1,500',label:['Reusable pad kits distributed','पुनः उपयोग योग्य पैड किट बाँटी गईं','ਮੁੜ ਵਰਤੋਂ ਯੋਗ ਪੈਡ ਕਿੱਟਾਂ ਵੰਡੀਆਂ ਗਈਆਂ'],period:['EcoShe prison outreach, undated programme account','EcoShe जेल अभियान, अदिनांकित विवरण','EcoShe ਜੇਲ੍ਹ ਮੁਹਿੰਮ, ਬਿਨਾਂ ਮਿਤੀ ਦਾ ਵੇਰਵਾ'],url:'ecoshe'},
 {value:'13',label:['Punjab prisons reached','पंजाब की जेलों में सत्र','ਪੰਜਾਬ ਦੀਆਂ ਜੇਲ੍ਹਾਂ ਵਿੱਚ ਸੈਸ਼ਨ'],period:['EcoShe prison outreach, undated programme account','EcoShe जेल अभियान, अदिनांकित विवरण','EcoShe ਜੇਲ੍ਹ ਮੁਹਿੰਮ, ਬਿਨਾਂ ਮਿਤੀ ਦਾ ਵੇਰਵਾ'],url:'ecoshe'},
 {value:'96',label:['Girls completed beautician training','लड़कियों ने ब्यूटीशियन प्रशिक्षण पूरा किया','ਕੁੜੀਆਂ ਨੇ ਬਿਊਟੀਸ਼ੀਅਨ ਸਿਖਲਾਈ ਪੂਰੀ ਕੀਤੀ'],period:['Badlaav, historical course results, reporting date unspecified','बदलाव, पाठ्यक्रम के ऐतिहासिक परिणाम, रिपोर्टिंग तिथि उपलब्ध नहीं','ਬਦਲਾਅ, ਕੋਰਸ ਦੇ ਇਤਿਹਾਸਕ ਨਤੀਜੇ, ਰਿਪੋਰਟ ਦੀ ਮਿਤੀ ਉਪਲਬਧ ਨਹੀਂ'],url:'badlaav'},
] satisfies {value:string;label:Copy;period:Copy;url:string}[]
const documents=[
 {title:'S.H.E. Society Activity Report',credit:'Sri Hemkunt Education Society',src:'/report/page-01.webp',href:'/activity-report'},
 {title:'Meet Jeevan Jyot, city’s Padwoman',credit:'The Tribune · 30 January 2018',src:'/records/ecoshe-workshop.webp',href:sources.eco[3]},
 {title:'Mission AABAAD',credit:'S.H.E. Society · Programme record',src:'/report/mission-aabaad.jpg',href:societyWebsite+'missionaabaad'},
 {title:'Badlaav',credit:'S.H.E. Society · Programme record',src:'/report/society/badlaav4.JPG.webp',href:societyWebsite+'badlaav'},
 {title:'Who’s Who · 16th Punjab Vidhan Sabha',credit:'Punjab Vidhan Sabha · 2025–26',src:'/records/vidhan-sabha.webp',href:sources.assembly[3]},
]
function Reference({href,children,className='source'}:{href:string;children:React.ReactNode;className?:string}){
 return href.startsWith('/')?<Link className={className} to={href}>{children}</Link>:<a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
}

export default function Impact({lang}:{lang:Lang}){
 const tr=(copy:Copy)=>copy[lang==='en'?0:lang==='hi'?1:2]
 const reduced=useReducedMotion()
 const [filter,setFilter]=useState<keyof typeof filters>('all')
 const [viewer,setViewer]=useState<{items:Photo[];index:number}|null>(null)
 const dialog=useRef<HTMLDialogElement>(null)
 const visible=filter==='all'?photos:photos.filter(photo=>photo.category===filter)
 const current=viewer?.items[viewer.index]
 const label=tr(['Activity gallery','गतिविधि गैलरी','ਸਰਗਰਮੀ ਗੈਲਰੀ'])
 const read=tr(['Read more','और पढ़ें','ਹੋਰ ਪੜ੍ਹੋ'])
 const concept=tr(['AI-generated illustration','AI से बना सांकेतिक चित्र','AI ਨਾਲ ਬਣਾਈ ਸੰਕੇਤਕ ਤਸਵੀਰ'])
 function jump(id:string){
  const section=document.getElementById(id)
  section?.focus({preventScroll:true})
  section?.scrollIntoView({behavior:reduced?'instant':'smooth'})
 }
 function move(step:number){
  setViewer(value=>value&&({...value,index:(value.index+step+value.items.length)%value.items.length}))
 }
 useEffect(()=>{
  if(viewer&&!dialog.current?.open)dialog.current?.showModal()
 },[viewer])
 function gallery(items:Photo[],className:string){
  return <div className={className}>{items.map((photo,index)=><figure key={photo.src}>
   <button type="button" onClick={()=>setViewer({items,index})} aria-label={tr(['Enlarge','बड़ा करें','ਵੱਡਾ ਕਰੋ'])+' · '+tr(photo.caption)+' '+(index+1)}><img src={photo.src} alt={tr(photo.caption)} loading="lazy"/><Expand aria-hidden size={17}/></button>
   <figcaption><span>{tr(photo.caption)}</span><Reference href={photo.href}>{photo.credit}</Reference></figcaption>
  </figure>)}</div>
 }
 return <main className="soc-impact" id="impact">
  <header className="soc-hero soc-hero-full">
   <img className="soc-hero-background" src="/impact/she-society-hero.png" alt="Jeevan Jyot Kaur speaking during a S.H.E. Society meeting" fetchPriority="high"/>
   <span className="soc-hero-credit">S.H.E. Society · {concept}</span>
   <div className="wrap soc-hero-inner">
    <div>
     <h1>{tr(['S.H.E. Society — Social Impact & Community Initiatives','S.H.E. सोसाइटी — सामाजिक प्रभाव और सामुदायिक पहलें','S.H.E. ਸੋਸਾਇਟੀ — ਸਮਾਜਿਕ ਪ੍ਰਭਾਵ ਅਤੇ ਭਾਈਚਾਰਕ ਪਹਿਲਾਂ'])}</h1>
     <p>{tr(["Exploring initiatives in women's health, skill development, education and community welfare.",'महिला स्वास्थ्य, कौशल विकास, शिक्षा और सामुदायिक कल्याण की पहलों पर एक नज़र।','ਔਰਤਾਂ ਦੀ ਸਿਹਤ, ਹੁਨਰ ਵਿਕਾਸ, ਸਿੱਖਿਆ ਅਤੇ ਭਾਈਚਾਰਕ ਭਲਾਈ ਦੀਆਂ ਪਹਿਲਾਂ ਉੱਤੇ ਇੱਕ ਝਾਤ।'])}</p>
     <div className="actions"><button className="button primary" onClick={()=>jump('impact-initiatives')}>{tr(['Explore Initiatives','पहलें देखें','ਪਹਿਲਾਂ ਵੇਖੋ'])}</button><button className="button light" onClick={()=>jump('impact-gallery')}>{tr(['View Activity Gallery','गतिविधि गैलरी देखें','ਸਰਗਰਮੀ ਗੈਲਰੀ ਵੇਖੋ'])}</button></div>
    </div>

   </div>
  </header>
  <section className="wrap soc-section soc-overview">
   <div className="soc-hero-photos">
    <figure><img src="/report/society/g2.jpg.webp" alt={tr(filters['mission-aabaad'])} loading="lazy"/><figcaption><Reference href={societyWebsite+'missionaabaad'}>Mission AABAAD · S.H.E. Society</Reference></figcaption></figure>
    <figure><img src="/jeevan-jyot.webp" alt="Jeevan Jyot Kaur" loading="lazy"/><figcaption><Reference href={sources.prs[3]}>Jeevan Jyot Kaur · PRS</Reference></figcaption></figure>
   </div>
   <div><h2>{tr(['Social impact overview','सामाजिक प्रभाव','ਸਮਾਜਿਕ ਪ੍ਰਭਾਵ'])}</h2>
   <p className="soc-lead">{tr(society.body)}</p>
   <div className="soc-stats">{stats.map(stat=><article key={stat.value}><strong>{stat.value}</strong><h3>{tr(stat.label)}</h3><p>{tr(stat.period)}</p><Reference href={societyWebsite+stat.url}>S.H.E. Society</Reference></article>)}</div>
   <div className="actions"><Reference href="/profile-document/society-leadership">{tr(['S.H.E. Society leadership','सोसाइटी का नेतृत्व','ਸੋਸਾਇਟੀ ਦੀ ਅਗਵਾਈ'])}</Reference><Reference href={sources.assembly[3]}>Punjab Vidhan Sabha</Reference></div>
   </div>
  </section>
  <section className="soc-initiatives" id="impact-initiatives" tabIndex={-1} aria-label={tr(['Initiatives','पहलें','ਪਹਿਲਾਂ'])}>
   {programmeIds.map((id,index)=>{
    const entry=activityEntries.find(item=>item.id===id)!
    const programme=societyProgrammes[id]!
    const related=photos.filter(photo=>photo.category===id)
    const cover=related.find(photo=>photo.src.endsWith('/'+coverNames[index]+'.webp'))!
    const supporting=related.filter(photo=>photo!==cover).slice(0,3)
    return <article key={id} className="wrap soc-section soc-programme">
     <motion.div className="soc-split" initial={reduced?false:{opacity:.65,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}}>
      {gallery([cover],'soc-feature')}
      <div className="soc-programme-copy"><h2>{tr(entry.title)}</h2><p>{tr(entry.body)}</p>
       {id==='ecoshe'&&<p>{tr(history[1].body)}</p>}
       {id==='mission-aabaad'&&<p>{tr(entry.details![2].body)}</p>}
       {id==='badlaav'&&<p>{tr(entry.details![0].body)}</p>}
       {programme.details?.map(detail=><p key={detail.title[0]}>{tr(detail.body)}</p>)}
       <div className="actions"><Reference className="button primary" href={'/activity-report/'+id}>{read}</Reference><Reference href={societyWebsite+programme.page}>S.H.E. Society</Reference>{id==='ecoshe'&&<Reference href="/records/ecoshe">The Tribune</Reference>}</div>
      </div>
     </motion.div>
     <div className="soc-support">
      {gallery(supporting,'soc-thumbs')}
      <figure className="soc-concept"><img src={'/impact/'+concepts[index]+'.webp'} alt={tr(entry.title)+' · '+concept} loading="lazy"/><figcaption>{concept}</figcaption></figure>
     </div>
    </article>
   })}
  </section>
  <section className="wrap soc-section" id="impact-gallery" tabIndex={-1}>
   <h2>{label}</h2>
   <div className="soc-filters" role="group" aria-label={label}>
    {(Object.keys(filters) as (keyof typeof filters)[]).map(key=><button key={key} type="button" aria-pressed={filter===key} onClick={()=>setFilter(key)}>{tr(filters[key])}</button>)}
   </div>
   <p className="soc-count" aria-live="polite">{visible.length} {tr(['images','तस्वीरें','ਤਸਵੀਰਾਂ'])}</p>
   {gallery(visible,'soc-masonry')}
   <Reference href={societyGallery}>{tr(['S.H.E. Society photo archive','सोसाइटी का फ़ोटो संग्रह','ਸੋਸਾਇਟੀ ਦਾ ਤਸਵੀਰ ਸੰਗ੍ਰਹਿ'])}</Reference>
  </section>
  <section className="soc-timeline-band">
   <div className="wrap soc-section"><h2>{tr(['Impact timeline','प्रभाव की समयरेखा','ਪ੍ਰਭਾਵ ਦੀ ਸਮਾਂਰੇਖਾ'])}</h2>
    <ol className="soc-timeline">{[
     {date:'1995–96',entry:profileEntries[0],src:'/jeevan-jyot.webp',credit:'PRS · Profile portrait',creditUrl:sources.prs[3],url:'/profile-document/society-leadership'},
     {date:'2015',entry:activityEntries[3],src:'/report/society/badlaav4.JPG.webp',credit:societyCredit,creditUrl:societyWebsite+'badlaav',url:'/activity-report/badlaav'},
     {date:tr(['January 2017','जनवरी 2017','ਜਨਵਰੀ 2017']),entry:profileEntries[4],src:'/report/society/jail2.jpg.webp',credit:societyCredit,creditUrl:societyWebsite+'ecoshe',url:'/profile-document/ecoshe-outreach'},
     {date:tr(['30 January 2018','30 जनवरी 2018','30 ਜਨਵਰੀ 2018']),entry:history[1],src:'/report/society/jail3.jpg.webp',credit:societyCredit,creditUrl:societyWebsite+'ecoshe',url:sources.eco[3]},
    ].map(item=><motion.li key={item.date} initial={reduced?false:{opacity:.65,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
      <figure><img src={item.src} alt={tr(item.entry.title)} loading="lazy"/><figcaption><Reference href={item.creditUrl}>{item.credit}</Reference></figcaption></figure>
      <div><span>{item.date}</span><h3>{tr(item.entry.title)}</h3><p>{tr(item.entry.body)}</p><Reference href={item.url}>{read}</Reference></div>
    </motion.li>)}</ol>
   </div>
  </section>
  <section className="wrap soc-section"><h2>{tr(['Reports and source documents','रिपोर्ट और स्रोत दस्तावेज़','ਰਿਪੋਰਟਾਂ ਅਤੇ ਸਰੋਤ ਦਸਤਾਵੇਜ਼'])}</h2>
   <div className="soc-docs">{documents.map(doc=><article key={doc.href}><img src={doc.src} alt="" loading="lazy"/><div><h3>{doc.title}</h3><p>{doc.credit}</p><Reference className="button light" href={doc.href}>{tr(['View Report','रिपोर्ट देखें','ਰਿਪੋਰਟ ਵੇਖੋ'])}</Reference></div></article>)}</div>
  </section>
  <dialog ref={dialog} className="soc-dialog" aria-label={label} onClose={()=>setViewer(null)} onKeyDown={event=>{
   if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1)}
  }}>
   {current&&viewer&&<>
    <div className="soc-dialog-top"><span aria-live="polite">{viewer.index+1} / {viewer.items.length}</span><button type="button" autoFocus onClick={()=>dialog.current?.close()} aria-label={tr(['Close','बंद करें','ਬੰਦ ਕਰੋ'])}><X/></button></div>
    <div className="soc-dialog-stage">
     <button type="button" onClick={()=>move(-1)} disabled={viewer.items.length<2} aria-label={tr(['Previous image','पिछली तस्वीर','ਪਿਛਲੀ ਤਸਵੀਰ'])}><ChevronLeft/></button>
     <figure><img src={current.src} alt={tr(current.caption)}/><figcaption><span>{tr(current.caption)}</span><Reference href={current.href}>{current.credit}</Reference></figcaption></figure>
     <button type="button" onClick={()=>move(1)} disabled={viewer.items.length<2} aria-label={tr(['Next image','अगली तस्वीर','ਅਗਲੀ ਤਸਵੀਰ'])}><ChevronRight/></button>
    </div>
   </>}
  </dialog>
 </main>
}
