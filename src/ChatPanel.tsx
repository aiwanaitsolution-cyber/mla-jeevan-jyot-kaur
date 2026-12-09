import {useEffect,useRef,useState} from 'react'
import type {FormEvent} from 'react'
import {BookOpen, ChevronUp, MessageSquareText, RotateCcw, Send, X} from 'lucide-react'
import {Link} from 'react-router-dom'
import {answerQuestion,greeting,questionLanguage} from './chat'
import {ui} from './content'
import type {Copy,Lang} from './content'

const prompts:Copy[]=[
 ['Tell me about the 2022 election','2022 के चुनाव के बारे में बताएँ','2022 ਦੀ ਚੋਣ ਬਾਰੇ ਦੱਸੋ'],
 ['What is EcoShe?','EcoShe क्या है?','EcoShe ਕੀ ਹੈ?'],
 ['What is Mission Aabaad?','मिशन आबाद क्या है?','ਮਿਸ਼ਨ ਆਬਾਦ ਕੀ ਹੈ?'],
 ['What facilities are listed for New Amritsar Sports Park?','न्यू अमृतसर स्पोर्ट्स पार्क में कौन-सी सुविधाएँ हैं?','ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ ਸਪੋਰਟਸ ਪਾਰਕ ਵਿੱਚ ਕਿਹੜੀਆਂ ਸਹੂਲਤਾਂ ਹਨ?'],
 ['How can I file a grievance?','शिकायत कैसे दर्ज करूँ?','ਸ਼ਿਕਾਇਤ ਕਿਵੇਂ ਦਰਜ ਕਰਾਂ?'],
]
type Turn={question:string;lang:Lang;answers:ReturnType<typeof answerQuestion>}
export default function ChatPanel({lang,open,onClose}:{lang:Lang;open:boolean;onClose:()=>void}){
 const tr=(copy:Copy)=>copy[lang==='en'?0:lang==='hi'?1:2]
 const [question,setQuestion]=useState('')
 const [turns,setTurns]=useState<Turn[]>([])
 const [showPrompts,setShowPrompts]=useState(false)
 const log=useRef<HTMLDivElement>(null)
 const input=useRef<HTMLTextAreaElement>(null)
 useEffect(()=>{if(open)input.current?.focus({preventScroll:true})},[open])
 useEffect(()=>{if(open&&log.current)log.current.scrollTop=log.current.scrollHeight},[open,turns])
 function send(value:string){
  const clean=value.trim()
  if(!clean)return
  setTurns(current=>[...current,{question:clean,lang:questionLanguage(clean,current.at(-1)?.lang??lang),answers:answerQuestion(clean,[...current].reverse().find(turn=>turn.answers.some(answer=>answer.links.length))?.answers)}])
  setQuestion('')
  setShowPrompts(false)
  input.current?.focus({preventScroll:true})
 }
 function submit(event:FormEvent){event.preventDefault();send(question)}
 const newChat=tr(['New conversation','नई बातचीत','ਨਵੀਂ ਗੱਲਬਾਤ'])
 const title=tr(['Public records assistant','सार्वजनिक रिकॉर्ड सहायक','ਜਨਤਕ ਰਿਕਾਰਡ ਸਹਾਇਕ'])
 return <section id="public-chat" className="chatDock" hidden={!open} aria-labelledby="chat-title">
  <header className="chatHeader">
   <span className="chatAvatar"><MessageSquareText size={20} aria-hidden="true"/></span>
   <div><h2 id="chat-title">{title}</h2><p>{tr(['Jeevan Jyot Kaur · Amritsar East','जीवन ज्योत कौर · अमृतसर पूर्व','ਜੀਵਨ ਜੋਤ ਕੌਰ · ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ'])}</p></div>
   <button type="button" title={newChat} aria-label={newChat} onClick={()=>{setTurns([]);setQuestion('');setShowPrompts(false);input.current?.focus()}}><RotateCcw size={17}/></button>
   <button type="button" aria-label={tr(ui.close)} onClick={onClose}><X size={21}/></button>
  </header>
  <div ref={log} className="chatThread" role="log" aria-live="polite" aria-relevant="additions">
   <div className="chatReply"><span className="chatAvatar"><MessageSquareText size={16} aria-hidden="true"/></span><div className="chatBubble">{tr(greeting)}</div></div>
   {turns.map((turn,index)=><div className="chatTurn" key={index}>
    <p className="chatOwn" dir="auto">{turn.question}</p>
    <div className="chatReply"><span className="chatAvatar"><MessageSquareText size={16} aria-hidden="true"/></span><div className="chatBubble">
     {turn.answers.length?turn.answers.map(answer=><div className="chatResult" key={answer.id}><p>{answer.body[turn.lang==='en'?0:turn.lang==='hi'?1:2]}</p>
      {!!answer.links.length&&<div className="chatReferences" aria-label={tr(ui.sources)}>{answer.links.map(link=>link.external?<a key={link.url} href={link.url} target="_blank" rel="noreferrer"><BookOpen size={13} aria-hidden="true"/>{link.label}</a>:<Link key={link.url} to={link.url} onClick={onClose}><BookOpen size={13} aria-hidden="true"/>{link.label}</Link>)}</div>}
     </div>):<p>{ui.unknown[turn.lang==='en'?0:turn.lang==='hi'?1:2]}</p>}
    </div></div>
   </div>)}
   {!turns.length&&<div className="chatSuggestions">{prompts.map(prompt=><button type="button" key={prompt[0]} onClick={()=>send(tr(prompt))}>{tr(prompt)}</button>)}</div>}
  </div>
  <div className="chatBottom">
   {!!turns.length&&<button className="chatPromptToggle" type="button" aria-expanded={showPrompts} onClick={()=>setShowPrompts(value=>!value)}>{tr(['Suggested questions','सुझाए गए सवाल','ਸੁਝਾਏ ਸਵਾਲ'])}<ChevronUp size={15} aria-hidden="true"/></button>}
   {!!turns.length&&showPrompts&&<div className="chatSuggestions">{prompts.map(prompt=><button type="button" key={prompt[0]} onClick={()=>send(tr(prompt))}>{tr(prompt)}</button>)}</div>}
   <form className="chatComposer" onSubmit={submit}>
    <textarea ref={input} aria-label={tr(ui.ask)} placeholder={tr(['Type a message…','संदेश लिखें…','ਸੁਨੇਹਾ ਲਿਖੋ…'])} rows={1} maxLength={350} value={question} onChange={event=>setQuestion(event.target.value)} onKeyDown={event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.nativeEvent.isComposing){event.preventDefault();send(question)}}}/>
    <button type="submit" aria-label={tr(ui.send)} disabled={!question.trim()}><Send size={19} aria-hidden="true"/></button>
   </form>
   <p className="chatNote">{tr(['Answers use the records on this site.','जवाब इस साइट के रिकॉर्ड पर आधारित हैं।','ਜਵਾਬ ਇਸ ਸਾਈਟ ਦੇ ਰਿਕਾਰਡਾਂ ਤੋਂ ਹਨ।'])}</p>
  </div>
 </section>
}
