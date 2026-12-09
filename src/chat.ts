import {rankIntents} from './faq-model'
import {faqModel} from './faq-weights'
import faqMarkdown from './Jeevan-Jyot-Kaur-Chatbot-FAQ.md?raw'
import {history,society,projects,sources,ui} from './content'
import type {Copy} from './content'
import {activityEntries,profileEntries,societyProgrammes,societyWebsite} from './reports'
import {reportSections} from './report-card-data'
import {communityTopics} from './CommunityPriorities'

type Answer = {title:Copy;body:Copy;links:{label:string;url:string;external?:boolean}[]}
type Topic = Answer & {id:string;terms:string}
const historyIds=['early-life','ecoshe','election','legislative-service']
const indexed:Topic[] = [...history,society,...projects].map((record,i)=>{
 const id=historyIds[i]??(record===society?'she-society':record.source)
 return {id,title:record.title,body:record.body,terms:record.terms+(i===0?" jeevan jyot kaur जीवन ज्योत कौर ਜੀਵਨ ਜੋਤ ਕੌਰ profile परिचय ਪ੍ਰੋਫ਼ਾਈਲ":""),links:[{label:sources[record.source][1],url:sources[record.source][3],external:true},{label:record.title[0],url:'/records/'+id}]}
})
indexed.push(...[...profileEntries,...activityEntries].map<Topic>(record=>{
 const profile=profileEntries.includes(record)
 const url=(profile?'/profile-document/':'/activity-report/')+record.id
 const copy=(i:0|1|2)=>[record.body[i],...(record.details??[]).map(detail=>detail.body[i]),...(societyProgrammes[record.id]?.details??[]).map(detail=>detail.body[i])].join(' ')
 return {id:url,title:record.title,body:[copy(0),copy(1),copy(2)],terms:record.id.replaceAll('-',' '),links:[{label:(profile?'Jeevan’s Profile':'Activity Report')+' · '+record.pages,url},...(societyProgrammes[record.id]?[{label:'S.H.E. Society',url:societyWebsite+societyProgrammes[record.id]!.page,external:true}]:[])]}
}))
const grievance:Topic={id:'grievance',title:ui.services,body:ui.official,terms:'grievance grievances complaint complaints complain shikayat शिकायत ਸ਼ਿਕਾਇਤ ਸ਼ਿਕਾਇਤ 1100 connect punjab',links:[{label:'Connect Punjab',url:'https://connect.punjab.gov.in/',external:true},{label:sources.govt[1],url:sources.govt[3],external:true}]}
const stop=new Set('who what when where how why many much is was were has have can i you her she me tell about the of a in and for to it its did does please sari aur ka ki ke hai kya kaise kab kahan kitne अमृतसर अमृतसरपूर्व क्या में है के की और कौन ਕੌਣ ਦੀ ਅਤੇ ਹੈ ਵਿੱਚ'.split(' '))
const words=(value:string)=>[...new Set(value.normalize('NFKC').toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(word=>word.length>1&&!stop.has(word)))]
const normalize=(text:string)=>text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim()
const entries=faqMarkdown.split(/^## /m).slice(1).flatMap(section=>{
 const lines=section.split('\n')
 const field=(key:string)=>lines.find(line=>line.startsWith('- '+key+': '))?.slice(key.length+4)
 const title:Copy=[lines[0].replace(/^\d+\. /,''),field('Hindi question')??'',field('Punjabi question')??'']
 const body:Copy=[field('English answer')??'',field('Hindi answer')??'',field('Punjabi answer')??'']
 const source=field('Source')?.match(/^\[(.+)\]\((.+)\)$/)
 if(!source||body.some(value=>!value))return []
 const topic:Topic={id:'faq-'+lines[0].split('.')[0],title,body,terms:'',links:[{label:source[1],url:source[2],external:source[2].startsWith('https://')}]}
 return [{topic,variants:[...title,field('Roman-script question')??''].map(normalize)}]
})
export const questionLanguage=(question:string,fallback:'en'|'hi'|'pa')=>{
 if(/\b(in punjabi|punjabi me|punjabi vich)\b|ਪੰਜਾਬੀ ਵਿੱਚ|पंजाबी में/iu.test(question))return 'pa'
 if(/\b(in hindi|hindi me(?:in)?)\b|हिंदी में|हिन्दी में|ਹਿੰਦੀ ਵਿੱਚ/iu.test(question))return 'hi'
 if(/\b(in english|english me(?:in)?)\b|अंग्रेज़ी में|ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ/iu.test(question))return 'en'
 if(/\b(namaste|namaskar)\b/iu.test(question))return 'hi'
 if(/\bsat (sri|shri) akal\b/iu.test(question))return 'pa'
 if(/[\u0A00-\u0A7F]/u.test(question))return 'pa'
 if(/[\u0900-\u097F]/u.test(question))return 'hi'
 if(/\b(kiwen|kiven|kive|tusi|ki haal|kinniyan|kinne|kithe|kehri|kadon|dasso|da|diyan|changa|theek ho tusi)\b/i.test(question))return 'pa'
 if(/\b(kya|kaise|kaun|kitne|kitna|kab|kahan|unka|unki|batao|hai|kaise ho)\b/i.test(question))return 'hi'
 if(/\b(who|what|when|where|how|does|is|why|can|which|english)\b/i.test(question))return 'en'
 return fallback
}
const follow=/^(when|where|how many|source|sources|more|tell me more|and when|and where|details|what about that|kab|kahan|कब|कहाँ|कितने|ਸਰੋਤ|ਕਦੋਂ|ਕਿੱਥੇ|ਕਿੰਨੇ)(?=$|[\s?।])/iu
const intro=/^(hi+|hello+|helo+|hlw|hlo|hey+|namaste|namaskar|sat sri akal|sat shri akal|नमस्ते|नमस्कार|हेलो|हाय|ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ(?: ਜੀ)?)[\s!?.]*$/iu
export const greeting:Copy=['Hi! How can I help? Ask about Jeevan Jyot Kaur, constituency projects, S.H.E. Society, or citizen services.','नमस्ते! जीवन ज्योत कौर, विकास परियोजनाओं, S.H.E. सोसाइटी या नागरिक सेवाओं के बारे में पूछें।','ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਜੀਵਨ ਜੋਤ ਕੌਰ, ਹਲਕੇ ਦੇ ਪ੍ਰਾਜੈਕਟਾਂ, S.H.E. ਸੋਸਾਇਟੀ ਜਾਂ ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ ਬਾਰੇ ਪੁੱਛੋ।']

const sports:Topic={
 id:'sports-park',title:['New Amritsar Sports Park','न्यू अमृतसर स्पोर्ट्स पार्क','ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ ਸਪੋਰਟਸ ਪਾਰਕ'],
 body:['5 Dariya News reported that Jeevan Jyot Kaur launched sports infrastructure work at the seven-acre park in Ward 35. The supplied brief lists a synthetic jogging track, acrylic badminton court, basketball and volleyball courts, a skating track and cricket pitches. The site records the launch and leaves completion and public access unconfirmed.','5 दरिया न्यूज़ के अनुसार जीवन ज्योत कौर ने वार्ड 35 में सात एकड़ के पार्क में खेल सुविधाओं का निर्माण शुरू करवाया। दिए गए विवरण में सिंथेटिक जॉगिंग ट्रैक, ऐक्रिलिक बैडमिंटन कोर्ट, बास्केटबॉल और वॉलीबॉल कोर्ट, स्केटिंग ट्रैक और क्रिकेट पिचें हैं। निर्माण पूरा होने और सार्वजनिक प्रवेश की पुष्टि उपलब्ध नहीं है।','5 ਦਰਿਆ ਨਿਊਜ਼ ਮੁਤਾਬਕ ਜੀਵਨ ਜੋਤ ਕੌਰ ਨੇ ਵਾਰਡ 35 ਦੇ ਸੱਤ ਏਕੜ ਪਾਰਕ ਵਿੱਚ ਖੇਡ ਸਹੂਲਤਾਂ ਦਾ ਕੰਮ ਸ਼ੁਰੂ ਕਰਵਾਇਆ। ਦਿੱਤੇ ਵੇਰਵੇ ਵਿੱਚ ਸਿੰਥੈਟਿਕ ਜੌਗਿੰਗ ਟਰੈਕ, ਐਕ੍ਰਿਲਿਕ ਬੈਡਮਿੰਟਨ ਕੋਰਟ, ਬਾਸਕਟਬਾਲ ਤੇ ਵਾਲੀਬਾਲ ਕੋਰਟ, ਸਕੇਟਿੰਗ ਟਰੈਕ ਅਤੇ ਕ੍ਰਿਕਟ ਪਿੱਚਾਂ ਹਨ। ਕੰਮ ਮੁਕੰਮਲ ਹੋਣ ਅਤੇ ਜਨਤਕ ਪਹੁੰਚ ਦੀ ਪੁਸ਼ਟੀ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।'],
 terms:'sports park 7 acre seven 35 jogging badminton skating basketball volleyball pitches खेल पार्क ਖੇਡ ਪਾਰਕ',
 links:[{label:'New Amritsar Sports Park',url:'/report-card?section=sports-park'}],
}
const directoryRows=[
 ...reportSections.flatMap(section=>section.groups.flatMap(group=>group.rows.map((line,i)=>({line,context:section.title+' '+group.title,url:'/report-card?section='+section.id,id:section.id+'-'+(group.start+i)})))),
 ...communityTopics.flatMap(([title,,items],i)=>items.split('|').map((line,j)=>({line,context:title,url:'/work?section=community-priorities',id:'community-'+i+'-'+j}))),
]
const aliases=[
 ['ward','वार्ड','ਵਾਰਡ'],['school','schools','classroom','classrooms','स्कूल','विद्यालय','ਸਕੂਲ','sarkari'],['road','roads','sadak','sadkan','सड़क','सड़कें','ਸੜਕ','ਸੜਕਾਂ'],['water','paani','पानी','ਪਾਣੀ'],['power','electricity','bijli','बिजली','ਬਿਜਲੀ'],['wiring','wires','tar','तार','ਤਾਰ'],['pension','पेंशन','ਪੈਨਸ਼ਨ'],['camp','कैंप','शिविर','ਕੈਂਪ'],['health','sehat','स्वास्थ्य','सेहत','ਸਿਹਤ'],['verka','वेरका','ਵੇਰਕਾ'],['mudhal','मुधल','ਮੁੱਧਲ'],['park','पार्क','ਪਾਰਕ'],['sports','khel','खेल','ਖੇਡ'],['education','shiksha','siksha','शिक्षा','ਸਿੱਖਿਆ'],['cleaning','cleanup','cleanliness','safai','सफाई','सफ़ाई','ਸਫਾਈ','ਸਫ਼ਾਈ'],['jobs','employment','rozgar','रोजगार','रोज़गार','ਰੁਜ਼ਗਾਰ'],['women','mahila','महिला','ਔਰਤਾਂ'],['aabaad','abad','aabad','आबाद','ਆਬਾਦ'],['badlaav','badlav','बदलाव','ਬਦਲਾਅ'],['milni','मिलनी','ਮਿਲਣੀ'],['sansad','संसद','ਸੰਸਦ'],['amritsar','अमृतसर','ਅੰਮ੍ਰਿਤਸਰ'],['solar','सोलर','ਸੋਲਰ'],['track','ट्रैक','ਟਰੈਕ'],
]
const synonym=new Map(aliases.flatMap(group=>group.map(word=>[word,group[0]] as const)))
const comparable=(text:string)=>words(text).map(word=>synonym.get(word)??word)
function findDirectory(question:string,minimum=4):Topic[]{
 const query=[...new Set(comparable(question))]
 const relevant=query.filter(word=>!['amritsar','east','ward','work','project','info','detail','tell','happened','kaur','jeevan','jyot'].includes(word))
 const ranked=directoryRows.map(row=>{
  const line=comparable(row.line)
  const context=comparable(row.context)
  const matches=relevant.filter(word=>line.includes(word))
  const score=matches.reduce((sum,word)=>sum+(/^\d+$/.test(word)?6:4),0)+relevant.filter(word=>context.includes(word)).length
  return {row,score,matches}
 }).filter(item=>item.matches.some(word=>!/^\d+$/.test(word))||item.matches.length&&query.includes('ward')).sort((a,b)=>b.score-a.score)
 const best=ranked[0]?.score??0
 if(best<minimum)return []
 const seen=new Set<string>()
 return ranked.filter(item=>{
  const key=normalize(item.row.line)
  if(item.score!==best||seen.has(key))return false
  seen.add(key)
  return true
 }).slice(0,3).map(({row})=>({
  id:row.id,title:[row.context,row.context,row.context],terms:'',
  body:['The supplied website entry says: '+row.line+'. Item-by-item verification may still be pending.','वेबसाइट में दी गई अंग्रेज़ी प्रविष्टि: '+row.line+'। इस दावे की स्वतंत्र पुष्टि लंबित हो सकती है।','ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਦਿੱਤਾ ਅੰਗਰੇਜ਼ੀ ਇੰਦਰਾਜ਼: '+row.line+'। ਇਸ ਦਾਅਵੇ ਦੀ ਸੁਤੰਤਰ ਪੁਸ਼ਟੀ ਹਾਲੇ ਬਾਕੀ ਹੋ ਸਕਦੀ ਹੈ।'],
  links:[{label:row.context,url:row.url}],
 }))
}
const social: {pattern:RegExp;body:Copy}[]=[
 {pattern:/^(?:(?:hi|hey|hello) )?(how are you|how are u|how r u|kya haal hai|kaise ho|aap kaise hain|कैसे हो|क्या हाल है|आप कैसे हैं|ki haal|ki haal aa|tusi kiven ho|ਕੀ ਹਾਲ(?: ਹੈ)?|ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ)$/iu,body:['I’m doing well, thanks for asking! What would you like to explore?','मैं ठीक हूँ, पूछने के लिए धन्यवाद! आप किस बारे में जानना चाहते हैं?','ਮੈਂ ਠੀਕ ਹਾਂ, ਪੁੱਛਣ ਲਈ ਧੰਨਵਾਦ! ਤੁਸੀਂ ਕਿਸ ਬਾਰੇ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋ?']},
 {pattern:/^(thank you(?: so much)?|thanks|shukriya|dhanyavaad|शुक्रिया|धन्यवाद|ਸ਼ੁਕਰੀਆ|ਸ਼ੁਕਰੀਆ|ਧੰਨਵਾਦ)$/iu,body:['You’re welcome! Ask me another question anytime.','आपका स्वागत है! कोई और सवाल हो तो पूछिए।','ਜੀ ਆਇਆਂ ਨੂੰ! ਹੋਰ ਕੋਈ ਸਵਾਲ ਹੈ ਤਾਂ ਪੁੱਛੋ।']},
 {pattern:/^(who are you|what can you do|tum kaun ho|आप कौन हैं|ਤੁਸੀਂ ਕੌਣ ਹੋ)$/iu,body:greeting},
]

export function answerQuestion(question:string,previous:Topic[]=[]):Topic[]{
 const query=words(question)
 const normalized=normalize(question)
 if(intro.test(question.trim()))return [{id:'greeting',title:ui.assistant,body:greeting,links:[],terms:''}]
 const conversational=social.find(item=>item.pattern.test(normalized))
 if(conversational)return [{id:'conversation',title:ui.assistant,body:conversational.body,links:[],terms:''}]
 if(/^(?:reply |answer )?(?:in |speak )?(?:english|hindi|punjabi)(?: me(?:in)?| vich)?$|^(?:हिंदी|हिन्दी|पंजाबी|अंग्रेज़ी) में(?: जवाब दो)?$|^(?:ਪੰਜਾਬੀ|ਹਿੰਦੀ|ਅੰਗਰੇਜ਼ੀ) ਵਿੱਚ$/iu.test(normalized))return previous.length?previous:[{id:'language',title:ui.assistant,body:greeting,links:[],terms:''}]
 if(/sports park|7 acre park|seven acre park|जॉगिंग ट्रैक|स्पोर्ट्स पार्क|ਸਪੋਰਟਸ ਪਾਰਕ|ਖੇਡ ਪਾਰਕ|skating track|badminton court/iu.test(normalized))return [sports]
 const exact=entries.find(entry=>entry.variants.includes(normalized))
 if(exact)return [exact.topic]
 if(/completed|finished|still ongoing|पूरा हुआ|पूरा हो गया|ਪੂਰਾ ਹੋਇਆ|complete hua|kam ho gaya/iu.test(question)){
  const project=indexed.find(topic=>(topic.id==='power'&&/\b33\b|wiring|वायरिंग|ਵਾਇਰਿੰਗ/i.test(question))||(topic.id==='roads'&&/new amritsar|न्यू अमृतसर|ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ/i.test(question)))
  if(project)return [{...project,body:['The linked report describes the launch. I don’t have a verified completion update.','दिए गए स्रोत में काम की शुरुआत दर्ज है। पूरा होने की पुष्टि मेरे पास नहीं है।','ਦਿੱਤੇ ਸਰੋਤ ਵਿੱਚ ਕੰਮ ਦੀ ਸ਼ੁਰੂਆਤ ਦਰਜ ਹੈ। ਪੂਰਾ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਮੇਰੇ ਕੋਲ ਨਹੀਂ ਹੈ।']}]
 }
 if(!/ecoshe|aabaad|aabad|abad|badlaav|badlav|आबाद|ਬਦਲਾਅ|ਆਬਾਦ/iu.test(normalized)){
  const specific=findDirectory(question,8)
  if(specific.length)return specific
 }
 if(query.length>=2){
  const [first,second]=rankIntents(question,faqModel)
  if(first&&first.score>=.38&&first.score-(second?.score??0)>=.045){
   const match=entries.find(entry=>entry.topic.id===first.id)
   if(match)return [match.topic]
  }
 }

 if(query.some(word=>words(grievance.terms).includes(word)&&word!=='punjab'&&word!=='connect'))return [grievance]
 if(follow.test(question)&&previous.length&&query.length<=1){
  return /source|स्रोत|ਸਰੋਤ/i.test(question)?previous.map(topic=>({...topic,body:['Here are the references for that answer.','उस जवाब के स्रोत यहाँ हैं।','ਉਸ ਜਵਾਬ ਦੇ ਸਰੋਤ ਇੱਥੇ ਹਨ।']})):previous
 }
 const directory=findDirectory(question)
 const ranked=indexed.map(topic=>{
  const keywords=words(topic.terms)
  const titleWords=words(topic.title.join(' '))
  const score=query.reduce((total,word)=>total+(titleWords.includes(word)?8:keywords.includes(word)?4:0),0)
  return {topic,score}
 }).sort((a,b)=>b.score-a.score)
 const best=ranked[0]?.score??0
 if(best>=8){return ranked.filter(entry=>entry.score===best).slice(0,2).map(entry=>entry.topic)}
 if(directory.length)return directory
 if(best)return ranked.filter(entry=>entry.score===best).slice(0,2).map(entry=>entry.topic)
 if(follow.test(question)&&previous.length){
  const requestSource=/source|स्रोत|ਸਰੋਤ/i.test(question)
  return requestSource?previous.map(topic=>({...topic,body:['Here are the references for that answer.','उस जवाब के स्रोत यहाँ हैं।','ਉਸ ਜਵਾਬ ਦੇ ਸਰੋਤ ਇੱਥੇ ਹਨ।']})):previous
 }
 return []
}
