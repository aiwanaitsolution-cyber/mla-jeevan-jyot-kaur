import {localLabel} from './locale'
import type {Lang} from './content'
import {useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {reportSections} from './report-card-data'
import {sources} from './content'
import {SportsParkPhoto} from './SportsParkPhoto'
import './report-card.css'

const parkSource='https://www.5dariyanews.com/hindi/news/336876-Jeevanjot-Kaur-inaugurates-construction-work-for-modern-sports-infrastructure-at-the-7-acre-park-in'
const facilities=['Synthetic jogging track','Acrylic-surface badminton court','Basketball court','Volleyball court','Skating track','Cricket pitches']
const references=['roads','power','schools','committee','eco'] as const
const total=reportSections.flatMap(section=>section.groups.flatMap(group=>group.rows)).length

export function SportsPark({lang,onReport=false}:{lang:Lang;onReport?:boolean}){
 const t=(label:string)=>localLabel(lang,label)
 return <section className="wrap rc-section rc-park" id="sports-park" aria-labelledby="sports-title">
   <div className="rc-park-inner">
   {!onReport&&<figure className="workParkVisual"><SportsParkPhoto/><figcaption>{t('Community development photography')}</figcaption></figure>}
   <p className="kicker">{t('Ward 35 · New Amritsar')}</p>
   <h2 id="sports-title">{t('New Amritsar Sports Park')}</h2>
   <p className="rc-intro">Amritsar East MLA Jeevan Jyot Kaur launched construction of sports infrastructure at the seven-acre park in Ward 35, according to 5 Dariya News.</p>
   <h3>{t('Facilities listed in the supplied project brief')}</h3>
   <ul className="rc-facilities">{facilities.map(facility=><li key={facility}>{t(facility)}</li>)}</ul>
   <p className="meta">The coverage documents the construction launch. Current completion and public access are unconfirmed.</p>
   <div className="actions rc-park-actions">
    <a className="button primary" href={parkSource} target="_blank" rel="noreferrer">{t('Read 5 Dariya News coverage')}</a>
    <Link className="button light" to={onReport?'/report-card?section=report-entries':'/work?section=citizen-connect'}>{onReport?t('Browse report entries'):t('Citizen Connect Programme')}</Link>
   </div>
   </div>
  </section>
}

export function CitizenConnect({lang}:{lang:Lang}){
 const t=(label:string)=>localLabel(lang,label)
 const programme=reportSections.find(section=>section.id==='citizen-connect')!
 return <section className="wrap rc-section rc-citizen" id="citizen-connect" aria-labelledby="citizen-connect-title">
  <p className="kicker">{t('Amritsar East')}</p>
  <h2 id="citizen-connect-title">{t(programme.title)}</h2>
  <p className="rc-intro">{t('Browse the supplied constituency entries by topic. Individual claims and figures may require independent verification.')}</p>
  <section aria-labelledby="citizen-photos-title">
   <h3 id="citizen-photos-title">{t('Community and citizen outreach in photos')}</h3>
   <div className="citizenPhotoGrid">{[
    ['community-cleanup-group','Volunteers and municipal workers with a Safai Apnao banner'],
    ['cleanup-campaign-group','Participants with the cleanliness campaign banner'],
    ['cleanup-drive-wide','Participants sweeping along a roadside'],
    ['cleanup-sweeping','Roadside sweeping during a cleanup drive'],
    ['cleanup-collection','Participants collecting sweepings'],
    ['community-bus-outreach','Jeevan Jyot Kaur speaking with passengers on a bus'],
    ['independence-day-event-replacement.png','Attendees at an Independence Day event'],
   ].map(([name,caption])=><figure key={name}>
    <a href={'/community-photos/'+(name.endsWith('.png')?name:name+'.webp')} target="_blank" rel="noreferrer"><img src={'/community-photos/'+(name.endsWith('.png')?name:name+'.webp')} alt={caption} loading="lazy"/></a>
    <figcaption>{caption}</figcaption>
   </figure>)}</div>
  </section>
  <div className="rc-citizen-groups">
   {programme.groups.map(group=><details className="rc-citizen-group" key={group.title}>
    <summary><span>{t(group.title)}</span><span className="meta">{group.rows.length} {t('entries')}</span></summary>
    <ol className="rc-entries">{group.rows.map((text,i)=><li key={group.start+i} value={group.start+i}>{text}</li>)}</ol>
   </details>)}
  </div>
  <section id="more-programmes" aria-labelledby="more-programmes-title">
   <h3 id="more-programmes-title">{t('More constituency programmes')}</h3>
   <div className="rc-citizen-groups">
    {reportSections.filter(section=>section.id!==programme.id).map(section=><details className="rc-citizen-group" key={section.id}>
     <summary><span>{t(section.title)}</span><span className="meta">{section.groups.reduce((count,group)=>count+group.rows.length,0)} {t('entries')}</span></summary>
     {section.groups.map(group=><div className="rc-subgroup" key={group.title}>
      <h4>{t(group.title)}</h4>
      <ol className="rc-entries">{group.rows.map((text,index)=><li key={group.start+index} value={group.start+index}>{text}</li>)}</ol>
     </div>)}
    </details>)}
   </div>
  </section>
  <div className="actions"><Link className="button light" to="/report-card?section=citizen-connect">{t('Search the full report card')}</Link></div>
 </section>
}

export default function ReportCard({lang}:{lang:Lang}){
 const t=(label:string)=>localLabel(lang,label)
 const location=useLocation()
 const section=new URLSearchParams(location.search).get('section')
 const parkFirst=section==='sports-park'
 const [query,setQuery]=useState('')
 const [selected,setSelected]=useState('')
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean)
 const sections=reportSections.filter(section=>!selected||section.id===selected).map(section=>({
  ...section,
  groups:section.groups.map(group=>({
   title:group.title,
   entries:group.rows.map((text,index)=>({text,number:group.start+index})).filter(entry=>{
    const searchable=[entry.number,entry.text,group.title,section.title,t(group.title),t(section.title)].join(' ').toLowerCase()
    return words.every(word=>searchable.includes(word))
   }),
  })).filter(group=>group.entries.length),
 })).filter(section=>section.groups.length)
 const count=sections.flatMap(section=>section.groups.flatMap(group=>group.entries)).length
 return <main className="report-card-page">
  {parkFirst&&<SportsPark lang={lang} onReport/>}
  <header className="rc-hero"><div className="wrap rc-hero-grid"><div>
   <Link className="source" to="/work">{t('Constituency work')}</Link>
   <h1>{t('5-Year Report Card')}</h1>
   <p>{t('Browse constituency work, community programmes and citizen outreach in Amritsar East.')}</p>
   <nav className="actions" aria-label="Report card sections">
    <Link className="button primary" to="/report-card?section=report-entries">{t('Browse entries')}</Link>
    <Link className="button light" to="/report-card?section=sports-park">{t('New Amritsar Sports Park')}</Link>
    <Link className="button light" to="/report-card?section=report-references">{t('Read the sources')}</Link>
   </nav>
  </div><figure className="rc-hero-reference"><img src="/profile-cards/work.webp" alt="" width="1254" height="1254"/><figcaption>{t('Supplied illustration')}</figcaption></figure></div></header>
  {!parkFirst&&<SportsPark lang={lang} onReport/>}
  <section className="wrap rc-section" id="report-entries">
   <h2>{t('Programme and ward records')}</h2>
   <p className="rc-intro">These entries come from the supplied report card and have not been independently verified item by item. Entry numbers follow the supplied lists, including gaps and numbering that restarts across programmes.</p>
   <div className="rc-controls">
    <label>{t('Search entries')}<input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder={t('Try Ward 35 or Mudhal')}/></label>
    <label>{t('Programme')}<select value={selected} onChange={event=>setSelected(event.target.value)}><option value="">{t('All programmes')}</option>{reportSections.map(section=><option key={section.id} value={section.id}>{t(section.title)}</option>)}</select></label>
   </div>
   <p className="meta" role="status">{count} of {total} supplied entries</p>
   {!count&&<p>{t('No entries match your search.')}</p>}
   {sections.map(section=><section key={section.id} className="rc-programme" id={section.id}>
    <h3>{t(section.title)}</h3>
    {section.groups.map(group=><details key={group.title} open={words.length?true:undefined}>
     <summary>{t(group.title)}<span>{group.entries.length}</span></summary>
     <ol className="rc-entries">{group.entries.map(entry=><li key={entry.number} value={entry.number}>{entry.text}</li>)}</ol>
    </details>)}
   </section>)}
  </section>
  <section className="wrap rc-section" id="report-references">
   <h2>{t('Sources and related records')}</h2>
   <ul className="rc-references">{references.map(id=>{const [title,publisher,,url]=sources[id];return <li key={id}><a className="source" href={url} target="_blank" rel="noreferrer">{t(title)}</a><span>{publisher}</span></li>})}</ul>
   <div className="actions"><Link className="button light" to="/sources">{t('Sources & Records')}</Link><Link className="button light" to="/activity-report">{t('S.H.E. Society Activity Report')}</Link></div>
  </section>
 </main>
}
