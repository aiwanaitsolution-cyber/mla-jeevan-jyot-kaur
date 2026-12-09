export type Weights = Record<string, number>
export type FAQModel = {idf: Weights; examples: {id:string; vector:Weights}[]}

const common = new Set('what who when where how why was were does did is are the a an on of to in it she her they can i please tell me about by for and train kya kaun kab kaise kahan hai tha thi ki ka ke unke unka unki kya कौन क्या कैसे कहाँ कब की के का में पर से और है हैं था थी उन्हें ਉਹ ਕੀ ਕੌਣ ਕਦੋਂ ਕਿਵੇਂ ਕਿੱਥੇ ਦੀ ਦਾ ਦੇ ਵਿੱਚ ਤੇ ਨੇ ਹੈ ਹਨ'.split(' '))

export function features(input: string): Weights {
 const result: Weights = Object.create(null)
 const tokens=input.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu)??[]
 for(const word of new Set(tokens)){
  if(word.length<2||common.has(word))continue
  result['w:'+word]=2
  const letters=Array.from('^'+word+'$')
  for(let i=0;i<=letters.length-3;i++)result['c:'+letters.slice(i,i+3).join('')]=.6
 }
 return result
}

export function vectorize(input:string,idf:Weights):Weights{
 const weights=features(input)
 const norm=Math.hypot(...Object.entries(weights).map(([key,value])=>value*(idf[key]??1)))
 if(!norm)return weights
 for(const key of Object.keys(weights))weights[key]*=(idf[key]??1)/norm
 return weights
}

export function rankIntents(input:string,model:FAQModel){
 const vector=vectorize(input,model.idf)
 const scores=new Map<string,number>()
 for(const example of model.examples){
  if(!Object.keys(vector).some(key=>key.startsWith('w:')&&example.vector[key]))continue
  let score=0
  for(const [key,weight] of Object.entries(vector))score+=weight*(example.vector[key]??0)
  scores.set(example.id,Math.max(scores.get(example.id)??0,score))
 }
 return [...scores].map(([id,score])=>({id,score})).sort((a,b)=>b.score-a.score)
}
