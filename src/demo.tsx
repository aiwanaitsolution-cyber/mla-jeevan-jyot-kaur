import {useMemo,useState} from 'react'
import {Link} from 'react-router-dom'
import {Construction,Zap,GraduationCap,HeartPulse,Droplet,Trash2,Shield,Landmark,HandHeart,MessageSquare} from 'lucide-react'
import {ui,categories} from './content'
import type {Copy,Lang} from './content'
const steps:Copy[]=[['Submitted','जमा की गई','ਜਮ੍ਹਾਂ ਕੀਤੀ'],['Under review','समीक्षा में','ਸਮੀਖਿਆ ਹੇਠ'],['Forwarded to department','विभाग को भेजी गई','ਵਿਭਾਗ ਨੂੰ ਭੇਜੀ'],['In progress','कार्य जारी','ਕੰਮ ਜਾਰੀ'],['Resolved','समाधान हुआ','ਹੱਲ ਹੋਇਆ'],['Closed','बंद','ਬੰਦ']]
const icons=[Construction,Zap,GraduationCap,HeartPulse,Droplet,Trash2,Shield,Landmark,HandHeart,MessageSquare]
const localities:Copy[]=[['Ward 33','वार्ड 33','ਵਾਰਡ 33'],['New Amritsar','न्यू अमृतसर','ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ']]
const details:Copy[]=[['Please inspect the issue near the main road.','कृपया मुख्य सड़क के पास की समस्या की जाँच करें।','ਕਿਰਪਾ ਕਰਕੇ ਮੁੱਖ ਸੜਕ ਨੇੜੇ ਸਮੱਸਿਆ ਦੀ ਜਾਂਚ ਕਰੋ।'],['Please review the issue near the community facility.','कृपया सामुदायिक केंद्र के पास की समस्या देखें।','ਕਿਰਪਾ ਕਰਕੇ ਭਾਈਚਾਰਕ ਕੇਂਦਰ ਨੇੜੇ ਸਮੱਸਿਆ ਵੇਖੋ।']]
type Sample={id:string;category:number;step:number;locality?:number;detail?:number}
const key='amritsar-east-samples'
function read():Sample[]{try{return JSON.parse(localStorage.getItem(key)??'[]')}catch{return []}}
export default function Demo({lang}:{lang:Lang}){
 const t=(value:Copy)=>value[lang==='en'?0:lang==='hi'?1:2]
 const [samples,update]=useState(read)
 const [category,setCategory]=useState(0)
 const [stage,setStage]=useState(0)
 const [locality,setLocality]=useState(0)
 const [detail,setDetail]=useState(0)
 const [filter,setFilter]=useState(-1)
 const [reference,setReference]=useState('')
 const [lookup,setLookup]=useState('')
 const matched=useMemo(()=>samples.find(item=>item.id===lookup),[samples,lookup])
 function save(items:Sample[]){localStorage.setItem(key,JSON.stringify(items));update(items)}
 function sample(){
  const entry={id:'DEMO-'+crypto.randomUUID().slice(0,8).toUpperCase(),category,step:0,locality,detail}
  save([entry,...samples].slice(0,50));setReference(entry.id);setLookup(entry.id);setStage(2)
 }
 function exportRecords(){
  const url=URL.createObjectURL(new Blob([JSON.stringify(samples,null,2)],{type:'application/json'}))
  const link=document.createElement('a');link.href=url;link.download='sample-grievances.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
 return <main className="wrap section demoPage">
  <Link className="source" to="/services">{t(ui.services)}</Link><p>{t(ui.demoDesc)}</p><a className="source" href="https://connect.punjab.gov.in/">{t(ui.portal)}</a>
  <div className="grid2 serviceGrid">
   <section className="project">
    <ol className="steps">{([ui.cat,['Details','विवरण','ਵੇਰਵੇ'],['Confirmation','पुष्टि','ਪੁਸ਼ਟੀ']] satisfies Copy[]).map((label,i)=><li key={i} aria-current={stage===i?'step':undefined}>{i+1}. {t(label)}</li>)}</ol>
    {stage===0&&<><div className="sampleChoices" role="group" aria-label={t(ui.cat)}>{categories.map((label,i)=>{const Icon=icons[i];return <button key={i} aria-pressed={category===i} onClick={()=>setCategory(i)}><Icon size={17}/>{t(label)}</button>})}</div><button className="button primary" onClick={()=>setStage(1)}>{t(['Continue','आगे बढ़ें','ਅੱਗੇ ਵਧੋ'])}</button></>}
    {stage===1&&<><div className="sampleDetails">
     <label>{t(['Sample locality','नमूना इलाका','ਨਮੂਨਾ ਇਲਾਕਾ'])}<select value={locality} onChange={e=>setLocality(Number(e.target.value))}>{localities.map((address,i)=><option key={i} value={i}>{t(address)}</option>)}</select></label>
     <label>{t(['Sample description','नमूना विवरण','ਨਮੂਨਾ ਵੇਰਵਾ'])}<select value={detail} onChange={e=>setDetail(Number(e.target.value))}>{details.map((body,i)=><option key={i} value={i}>{t(body)}</option>)}</select></label>
    </div><div className="actions"><button className="button light" onClick={()=>setStage(0)}>{t(['Back','वापस','ਵਾਪਸ'])}</button><button className="button primary" onClick={sample}>{t(ui.sample)}</button></div></>}
    {stage===2&&<><p>{t(['Sample created. Use the reference to track it in this browser.','नमूना बना दिया गया। इसी ब्राउज़र में स्थिति देखने के लिए संदर्भ इस्तेमाल करें।','ਨਮੂਨਾ ਬਣ ਗਿਆ ਹੈ। ਇਸੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਥਿਤੀ ਵੇਖਣ ਲਈ ਹਵਾਲਾ ਵਰਤੋ।'])}</p><button className="button primary" onClick={()=>setStage(0)}>{t(['Create another sample','एक और नमूना बनाएँ','ਇੱਕ ਹੋਰ ਨਮੂਨਾ ਬਣਾਓ'])}</button></>}
   </section>
   <form className="project" onSubmit={e=>{e.preventDefault();setLookup(reference.trim().toUpperCase())}}><label>{t(ui.ref)}<input required maxLength={24} value={reference} onChange={e=>setReference(e.target.value)}/></label><button className="button primary">{t(ui.track)}</button><p role="status">{lookup&&(matched?matched.id+' · '+t(steps[matched.step]):t(ui.missing))}</p></form>
  </div>
  <section className="references"><h2>{t(ui.review)}</h2><div className="actions"><label>{t(ui.cat)}<select value={filter} onChange={e=>setFilter(Number(e.target.value))}><option value={-1}>{t(['All categories','सभी श्रेणियाँ','ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ'])}</option>{categories.map((label,i)=><option key={i} value={i}>{t(label)}</option>)}</select></label><button className="button light" disabled={!samples.length} onClick={exportRecords}>{t(ui.export)}</button><button className="button light" disabled={!samples.length} onClick={()=>{if(window.confirm(t(ui.clear)+'?')){save([]);setLookup('');setReference('')}}}>{t(ui.clear)}</button></div>
   <ul>{samples.filter(item=>filter===-1||item.category===filter).map(item=><li key={item.id}><span>{item.id} · {t(categories[item.category])}{item.locality!==undefined&&' · '+t(localities[item.locality])}</span><select aria-label={item.id} value={item.step} onChange={e=>save(samples.map(existing=>existing.id===item.id?{...existing,step:Number(e.target.value)}:existing))}>{steps.map((step,i)=><option key={i} value={i}>{t(step)}</option>)}</select></li>)}</ul>
  </section>
 </main>
}
