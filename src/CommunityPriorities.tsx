import {localLabel} from './locale'
import type {Lang} from './content'
import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {BookOpen, Briefcase, Droplet, Heart, Leaf, Scale, Users, Utensils, Zap} from 'lucide-react'
import './community-priorities.css'

export const communityTopics=[
 ['Livelihoods and income support',Briefcase,'Meri Dukan Mere Naam: shop ownership rights and poverty reduction|Verka Milk: 100 booths and employment for young people from low-income households|S.H.E. self-help groups: monthly income for women|Mission Aabaad: food rations, clothing and medicines for families in the settlement|Labour Card camp for daily-wage workers in Amritsar East|Old-age and widow pension registration camp'],
 ['Food and nutrition',Utensils,'Support for langar at gurdwaras and temples|Mid-day meal inspections at government schools|Nutrition distribution at Anganwadi centres|Community kitchens during floods and emergencies|Kitchen garden training for women to grow vegetables at home|Ration card camp for new registrations'],
 ['Health',Heart,'Blood donation camp with the Youth Club in Amritsar East|Eye check-up camp and referrals for free cataract surgery|Dental camp for schoolchildren|Women’s cancer awareness camp with GMC|Tuberculosis and anaemia screening in the settlement|Yoga for older residents at the seven-acre park|Mental health counselling for families affected by substance use|First-aid training for Sakhiyan and Youth Club members|Vaccination drives for children and older residents, including polio and flu|EcoShe sanitation kits with pads, soap and sanitiser'],
 ['Quality Education',BookOpen,'Free tuition at S.H.E. School for children from low-income families|Book bank to collect and distribute used books|Scholarship application camp for SC and BC students|Computer training through LEAP LAB|Spoken English classes for girls at the S.H.E. centre|Career counselling for students in classes 10 and 12|Reading corner at the Ward 35 park|Teacher training support through a Shiksha Kranti workshop|School re-enrolment for children who had dropped out|Literacy classes for women'],
 ['Gender Equality',Users,'SHE SHAKTI Fund: loan support for women entrepreneurs|Self-defence training for schoolgirls|Mahila Chaupal to hear women’s concerns|Equal-pay awareness for women artisans|Promotion of women’s helplines 112 and 181|Beti Bachao rally in Amritsar East|Bicycle distribution to help girls get to school|Request to AIT for a working women’s hostel|Support for a women’s police desk in Verka|Leadership training for women in panchayats and municipal government'],
 ['Clean Water & Sanitation',Droplet,'RO water plant in Ward 20, Focal Point|Hand pump repairs in settlement and village areas|Community toilets at Hussainpura and near the bus stand|Toilet repairs at Mahan Singh Gate Girls School|Pre-monsoon drain desilting in Daburji|Water quality testing at Ganpati Estate|Rainwater harvesting at the seven-acre park|Awareness on ending open defecation with Sakhiyan'],
 ['Affordable Energy',Zap,'Household rooftop solar awareness|Solar lights in parks and lanes, 29 September 2026|LED bulb distribution for low-income families|Door-to-door information about the 300-unit electricity scheme|Solar panel at the S.H.E. centre|Energy-saving camp for schoolchildren'],
 ['Skills and employment',Briefcase,'Tailoring, beauty and computer training for women|Plumbing and electrical training for boys|Job fair with Focal Point employers|Apprenticeships at Verka Milk Plant|Street vendor cards and licensing|E-rickshaw driver licensing and loan support|Hands of Heritage artisan market|MSME application assistance for young entrepreneurs'],
 ['Industry and innovation',Briefcase,'Road and lighting improvements in the Focal Point industrial area|MSME camp for GST and loan support|UPI training for shopkeepers|Innovation lab with GNDU students|Agri-tech expo showcasing new machinery for farmers|ITI links to skills training and factory jobs'],
 ['Social welfare',Users,'Disability camp for certificates, pensions and tricycles|Chaupal to hear concerns from SC and BC communities|Rations and health support for migrant workers from Bihar and Uttar Pradesh|Inclusion of transgender residents in a health camp|Home visits to help residents aged 80 and over with pension forms|Mission Aabaad follow-up on permanent housing'],
 ['Public spaces and local services',Leaf,'Heritage walk and request for a Chali Khoo Park underpass|Planting along the GT Road green belt|Improvements to the seven-acre park and Ward 27 parks|Door-to-door waste segregation awareness|Plastic-free drive at the bus stand and market|E-rickshaw stand to ease traffic congestion|Footpath repairs from Hall Gate to the bus stand|Smart City discussions with the Municipal Corporation on Amritsar East'],
 ['Responsible consumption',Leaf,'Cloth bag drive as an alternative to plastic bags|EcoShe reusable pads to reduce disposable pad waste|Awareness about reducing food waste at langar|Collection camp for old phones and batteries'],
 ['Climate preparedness',Leaf,'Annual tree planting at the seven-acre park and schools|Pre-monsoon drain cleaning for flood preparedness|Heatwave awareness on water and shade|Appeal to reduce air pollution from burning crop residue and waste'],
 ['Waterways',Droplet,'Canal and drain cleaning to keep wastewater out of rivers|Pond and water body cleaning in the Verka area'],
 ['Animal welfare and biodiversity',Leaf,'Support for gaushalas and vaccinations for dogs|Tree planting and habitat for birds in parks'],
 ['Legal aid and public safety',Scale,'Free legal aid camp for women and low-income residents|Police–public meetings at Verka and Cantonment stations to hear complaints'],
] as const

const visuals=[
 {title:'Community outreach',image:'/report/society/g2.jpg.webp',path:'/activity-report/mission-aabaad',credit:'S.H.E. Society · Mission Aabaad'},
 {title:'Skills training',image:'/report/society/badlaav4.JPG.webp',path:'/activity-report/badlaav',credit:'S.H.E. Society · Badlaav'},
 {title:'Menstrual health',image:'/records/ecoshe-workshop.webp',path:'/activity-report/ecoshe',credit:'Illustrative image · EcoShe programme'},
]
const priorityImages=[
 {src:'/community-priorities/photo-01.png',alt:'Community outreach visit with Jeevan Jyot Kaur'},
 {src:'/community-priorities/photo-02.png',alt:'Community meeting with local women and residents'},
 {src:'/community-priorities/photo-03.png',alt:'Community development meeting with local representatives'},
 {src:'/community-priorities/photo-04.png',alt:'Public meeting with residents and community representatives'},
]

export default function CommunityPriorities({lang}:{lang:Lang}){
 const t=(label:string)=>localLabel(lang,label)
 const [query,setQuery]=useState('')
 const [priorityImage,setPriorityImage]=useState(0)
 useEffect(()=>{
  const timer=window.setInterval(()=>setPriorityImage(current=>(current+1)%priorityImages.length),5000)
  return ()=>window.clearInterval(timer)
 },[])
 const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean)
 const groups=communityTopics.map(([title,Icon,items])=>({title,Icon,items:items.split('|').filter(item=>words.every(word=>(title+' '+t(title)+' '+item).toLowerCase().includes(word)))})).filter(group=>group.items.length)
 const count=groups.reduce((sum,group)=>sum+group.items.length,0)
 return <section className="wrap rc-section priorities" id="community-priorities" aria-labelledby="priorities-title">
  <header className="priorities-header">
   <div>
    <p className="kicker">{t('Amritsar East')}</p>
    <h2 id="priorities-title">{t('Community Development Priorities')}</h2>
    <p className="rc-intro">{t('Browse the supplied entries by topic. Individual claims and figures have not all been independently verified.')}</p>
   </div>
   <figure>
    <img className="priorityHeroImage" src={priorityImages[priorityImage].src} alt={priorityImages[priorityImage].alt} width="1200" height="800" loading={priorityImage===0?'eager':'lazy'}/>
    <figcaption>{t('Community development photography')}</figcaption>
   </figure>
  </header>
  <div className="priorities-visuals">{visuals.map(visual=><Link to={visual.path} key={visual.title}>
   <img src={visual.image} alt="" loading="lazy"/>
   <strong>{t(visual.title)}</strong><span>{visual.credit}</span>
  </Link>)}</div>
  <h3>{t('Browse by topic')}</h3>
  <label className="priorities-search">{t('Search this section')}<input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder={t('Try Verka, solar or education')}/></label>
  <p className="meta" role="status">{count} {t(count===1?'entry':'entries')}</p>
  {!count&&<p>{t('No matching entries.')}</p>}
  <div className="priorities-grid">{groups.map(({title,Icon,items})=><details className="rc-citizen-group" key={title} open={words.length?true:undefined}>
   <summary><span className="priorities-topic"><Icon aria-hidden="true" size={21}/>{t(title)}</span><span className="meta">{items.length}</span></summary>
   <ul>{items.map(item=><li key={item}>{item}</li>)}</ul>
  </details>)}</div>
  <figure className="priorities-landscape">
   <img src="/community/green-spaces.webp" alt="Illustrated neighbourhood park with a walking path and rain garden" width="1200" height="800" loading="lazy"/>
   <figcaption>Public spaces and the environment · AI-generated illustration</figcaption>
  </figure>
 </section>
}
