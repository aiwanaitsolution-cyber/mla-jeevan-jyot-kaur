import {useEffect,useState} from 'react'

const photos=[
 {src:'/sports-park-real-01.png',alt:'Tree-lined red walking track at New Amritsar Sports Park'},
 {src:'/sports-park-real-02.png',alt:'Blue basketball court at New Amritsar Sports Park'},
]

export function SportsParkPhoto({className='',width=1200,height=800,loading='lazy'}:{className?:string;width?:number;height?:number;loading?:'eager'|'lazy'}){
 const [photo,setPhoto]=useState(0)
 useEffect(()=>{
  const timer=window.setInterval(()=>setPhoto(current=>(current+1)%photos.length),4500)
  return ()=>window.clearInterval(timer)
 },[])
 const current=photos[photo]
 return <img className={className} src={current.src} alt={current.alt} width={width} height={height} loading={loading}/>
}
