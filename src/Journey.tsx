import {useEffect,useRef,useState} from 'react'
import {ArrowDown,ExternalLink} from 'lucide-react'
import {Link} from 'react-router-dom'
import {history,projects,sources,statuses,ui} from './content'
import {activityEntries,profileEntries} from './reports'
import type {Copy,Lang,Source} from './content'

type Chapter={id:string;date:string;title:Copy;body:Copy;image?:string;credit?:string;href:string;external?:boolean;record?:string;extra?:Copy;status?:Copy;place?:Copy}
function documented(id:string, date:string, item:typeof history[number], image:string, photoSource:Source, credit:string):Chapter{
 return {id,date,title:item.title,body:item.body,image,credit,href:sources[photoSource][3],external:true,record:'/records/'+id}
}
function projectChapter(id:Source,date:string,image?:string,credit?:string):Chapter{
 const project=projects.find(item=>item.source===id)!
 return {id,date,title:project.title,body:project.body,image,credit,href:sources[id][3],external:true,record:'/records/'+id,place:project.place,status:project.status===undefined?undefined:statuses[project.status]}
}
const profileHighlights=profileEntries.filter(entry=>['justice-leadership','education-publishing','ecoshe-outreach'].includes(entry.id))
const chapters:Chapter[]=[
 documented('early-life','1971',history[0],'/journey/early-life-portrait.webp','assembly','Supplied portrait of Jeevan Jyot Kaur'),
 {id:'society-leadership',date:'1995–2005',title:profileEntries[0].title,body:profileEntries[0].body,image:'/portraits/trophies.webp',credit:'Supplied edited portrait',href:'/profile-document/society-leadership'},
 {id:'mission-aabaad',date:'Jalandhar',title:activityEntries[2].title,body:activityEntries[2].body,image:'/report/mission-aabaad.jpg',credit:'S.H.E. Society · Mission Aabaad',href:'/activity-report/mission-aabaad',record:'/profile-document/aabaad-badlaav'},
 {id:'badlaav',date:'2015',title:activityEntries[3].title,body:activityEntries[3].details![0].body,image:'/journey/badlaav-training.webp',credit:'Beautician training · Illustrative image',href:'/activity-report/badlaav',record:'/profile-document/aabaad-badlaav'},
 documented('ecoshe','2017–2018',history[1],'/portraits/classroom.webp','eco','Edited image · Original reporting: The Tribune'),
 {...documented('election','2022',history[2],'/portraits/victory.webp','campaign','Edited image · Original reporting: The Indian Express'),extra:['Bikram Singh Majithia finished third with 25,188 votes.','बिक्रम सिंह मजीठिया 25,188 वोटों के साथ तीसरे स्थान पर रहे।','ਬਿਕਰਮ ਸਿੰਘ ਮਜੀਠੀਆ 25,188 ਵੋਟਾਂ ਨਾਲ ਤੀਜੇ ਸਥਾਨ ਉੱਤੇ ਰਹੇ।']},
 projectChapter('drain','May 2022'),
 {id:'legislative-service',date:'March 2025',title:history[3].title,body:['At an Assembly committee review in Amritsar, Kaur raised the upkeep of the seven-acre park and 40 Khoo Park and asked officials to address issues with work at the Vallah bypass.','अमृतसर में विधानसभा समिति की समीक्षा के दौरान कौर ने सात एकड़ पार्क और 40 खू पार्क के रखरखाव तथा वल्ला बाईपास के काम से जुड़े मुद्दे उठाए।','ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਵਿਧਾਨ ਸਭਾ ਕਮੇਟੀ ਦੀ ਸਮੀਖਿਆ ਦੌਰਾਨ ਕੌਰ ਨੇ ਸੱਤ ਏਕੜ ਪਾਰਕ ਤੇ 40 ਖੂਹ ਪਾਰਕ ਦੀ ਸੰਭਾਲ ਅਤੇ ਵੱਲਾ ਬਾਈਪਾਸ ਦੇ ਕੰਮ ਸਬੰਧੀ ਮੁੱਦੇ ਚੁੱਕੇ।'],image:'/journey/legislative-committee.webp',credit:'Assembly committee review · Illustrative image',href:sources.committee[3],external:true,record:'/records/legislative-service',extra:history[3].body},
 projectChapter('roads','June 2025','/journey/roads.webp','The Tribune · New Amritsar road works'),
 projectChapter('schools','April 2026'),
 {...projectChapter('power','August 2026','/journey/power.webp','Hindusthan Samachar Punjabi · Ward 33 inauguration'),href:'https://punjabi.hindusthansamachar.in/Encyc/2026/8/26/Amritsar-East-MLA-Jeevanjot-Ka.php'},
]

export default function Journey({lang}:{lang:Lang}){
 const tr=(copy:Copy)=>copy[lang==='en'?0:lang==='hi'?1:2]
 const [active,setActive]=useState(0)
 const story=useRef<HTMLDivElement>(null)
 function jump(id:string){
  const target=document.getElementById(id)
  target?.scrollIntoView({block:'start'})
  target?.focus({preventScroll:true})
 }
 useEffect(()=>{
  if(!story.current)return
  const cards=Array.from(story.current.querySelectorAll<HTMLElement>('.journeyChapter'))
  let frame=0
  function update(){
   if(frame)return
   frame=requestAnimationFrame(()=>{
    frame=0
    const threshold=window.innerHeight*.53
    let current=0
    cards.forEach((card,i)=>{if(card.getBoundingClientRect().top<=threshold)current=i})
    setActive(current)
   })
  }
  update()
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',update)
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);cancelAnimationFrame(frame)}
 },[])
 const current=chapters[active]
 return <section className="journeyStory" aria-label={tr(ui.journey)}>
  <div className="wrap journeyLayout">
   <aside className="journeyPin">
    <img src="/community-photos/life-and-journey.webp" alt={tr(ui.name)} fetchPriority="high"/>
    <div className="journeyPinContent"><p>{tr(ui.name)}</p><h2>{tr(ui.journey)}</h2><span>{current.date} · {tr(current.title)}</span>
     <progress value={active+1} max={chapters.length} aria-label={tr(['Story progress','कहानी की प्रगति','ਕਹਾਣੀ ਦੀ ਪ੍ਰਗਤੀ'])}/>
    </div>
   </aside>
   <div className="journeyFlow" ref={story}>
    <div className="journeyIntro">
     <p className="kicker">{tr(ui.detail)}</p><h2>{tr(ui.about)}</h2>
     <p>{tr(['From her early years in Hoshiarpur to community work and a seat in the Punjab Assembly, follow Jeevan Jyot Kaur’s public journey through the records.','होशियारपुर में शुरुआती वर्षों से लेकर सामुदायिक काम और पंजाब विधानसभा तक, रिकॉर्ड के ज़रिए जीवन ज्योत कौर का सार्वजनिक सफ़र देखें।','ਹੁਸ਼ਿਆਰਪੁਰ ਦੇ ਮੁੱਢਲੇ ਸਾਲਾਂ ਤੋਂ ਲੈ ਕੇ ਭਾਈਚਾਰਕ ਕੰਮ ਅਤੇ ਪੰਜਾਬ ਵਿਧਾਨ ਸਭਾ ਤੱਕ, ਰਿਕਾਰਡਾਂ ਰਾਹੀਂ ਜੀਵਨ ਜੋਤ ਕੌਰ ਦਾ ਜਨਤਕ ਸਫ਼ਰ ਵੇਖੋ।'])}</p>
     <button type="button" className="button light" onClick={()=>story.current?.querySelector('.journeyChapter')?.scrollIntoView({block:'start'})}>{tr(['Start the story','कहानी शुरू करें','ਕਹਾਣੀ ਸ਼ੁਰੂ ਕਰੋ'])} <ArrowDown size={16}/></button>
     <nav className="journeyJump" aria-label={tr(['Jump to a milestone','किसी पड़ाव पर जाएँ','ਕਿਸੇ ਪੜਾਅ ਉੱਤੇ ਜਾਓ'])}>
      {chapters.map(chapter=><button key={chapter.id} type="button" onClick={()=>jump('journey-'+chapter.id)}>{tr(chapter.title)}</button>)}
      <button type="button" onClick={()=>jump('journey-programmes')}>{tr(['Community programmes','सामुदायिक कार्यक्रम','ਭਾਈਚਾਰਕ ਪ੍ਰੋਗਰਾਮ'])}</button>
     </nav>
    </div>
    {chapters.map((chapter,i)=><article className="journeyChapter" id={'journey-'+chapter.id} tabIndex={-1} key={chapter.id} data-current={i===active}>
     <p className="journeyDate">{chapter.date}{chapter.place&&' · '+tr(chapter.place)}</p>
     <h2>{tr(chapter.title)}</h2>
     {chapter.status&&<span className="journeyStatus">{tr(chapter.status)}</span>}
     <p>{tr(chapter.body)}</p>
     {chapter.extra&&<p className="journeyExtra">{tr(chapter.extra)}</p>}
     {chapter.image&&<figure><img src={chapter.image} alt={chapter.credit??''} loading="lazy"/><figcaption>{chapter.id==='early-life'?tr(['Supplied portrait of Jeevan Jyot Kaur','जीवन ज्योत कौर की दी गई तस्वीर','ਜੀਵਨ ਜੋਤ ਕੌਰ ਦੀ ਦਿੱਤੀ ਤਸਵੀਰ']):chapter.external?<a href={chapter.image==='/jeevan-jyot.webp'?sources.prs[3]:chapter.href} target="_blank" rel="noreferrer">{chapter.credit}</a>:<Link to={chapter.href}>{chapter.credit}</Link>}</figcaption></figure>}
     <div className="actions">
      {chapter.record&&<Link className="button light" to={chapter.record}>{tr(['Read record','रिकॉर्ड पढ़ें','ਰਿਕਾਰਡ ਪੜ੍ਹੋ'])}</Link>}
      {chapter.external?<a className="source" href={chapter.href} target="_blank" rel="noreferrer">{tr(ui.read)} <ExternalLink size={15}/></a>:<Link className="source" to={chapter.href}>{tr(ui.read)}</Link>}
     </div>
    </article>)}
    <section id="journey-programmes" className="journeyProgrammes" tabIndex={-1}>
     <p className="kicker">S.H.E. Society</p>
     <h2>{tr(['Community programmes and roles','सामुदायिक कार्यक्रम और भूमिकाएँ','ਭਾਈਚਾਰਕ ਪ੍ਰੋਗਰਾਮ ਅਤੇ ਭੂਮਿਕਾਵਾਂ'])}</h2>
     <p>{tr(['Explore initiatives described in the supplied profile and S.H.E. Society’s activity report.','दिए गए प्रोफ़ाइल और S.H.E. सोसाइटी की रिपोर्ट में दर्ज पहलों को देखें।','ਦਿੱਤੀ ਪ੍ਰੋਫ਼ਾਈਲ ਅਤੇ S.H.E. ਸੋਸਾਇਟੀ ਦੀ ਰਿਪੋਰਟ ਵਿੱਚ ਦਰਜ ਪਹਿਲਾਂ ਵੇਖੋ।'])}</p>
     <div className="journeyProgramGrid">
      {[...profileHighlights,...activityEntries].map(entry=>{
       const profile=profileHighlights.includes(entry)
       const url=(profile?'/profile-document/':'/activity-report/')+entry.id
       return <article key={url}>
        {entry.photo&&entry.photo!==2&&<img src={'/report/photo-'+String(entry.photo).padStart(2,'0')+'.webp'} alt="" loading="lazy"/>}
        <p className="journeyDate">{profile?'Jeevan’s Profile':'S.H.E. Society Activity Report'} · {entry.pages}</p>
        <h3>{tr(entry.title)}</h3><p>{tr(entry.body)}</p>
        <Link className="source" to={url}>{tr(ui.read)}</Link>
       </article>
      })}
     </div>
    </section>
    <Link className="button primary" to="/sources">{tr(ui.sources)}</Link>
   </div>
  </div>
 </section>
}
