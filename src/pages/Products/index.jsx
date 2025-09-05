import { useEffect, useState } from 'react'
const cap1=s=>s? s[0].toUpperCase()+s.slice(1):s
const cut=(s,n=100)=>s.length>n? s.slice(0,n).trimEnd()+'…':s
export default function Products(){
  const [list,setList]=useState([]),[load,setLoad]=useState(true),[err,setErr]=useState(''),[open,setOpen]=useState(null)
  useEffect(()=>{ (async()=>{ try{ setLoad(true); const r=await fetch('https://jsonplaceholder.typicode.com/posts?_limit=12'); if(!r.ok) throw new Error('HTTP '+r.status); setList(await r.json()) }catch(e){ setErr(e.message) }finally{ setLoad(false) } })() },[])
  if(load) return <p>Đang tải…</p>
  if(err) return <p style={{color:'#dc2626'}}>Lỗi: {err}</p>
  return (
    <>
      <h2>Product List</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:16}}>
        {list.map(p=>(
          <article key={p.id} style={{border:'1px solid #eee',borderRadius:12,padding:12,background:'#fff'}}>
            <div style={{fontSize:12,color:'#6b7280',fontWeight:700}}>#{p.id}</div>
            <h3 style={{margin:'6px 0'}}>{cap1(p.title)}</h3>
            <p>{cut(p.body)}</p>
            <button onClick={()=>setOpen(p)} style={{marginTop:8}}>Xem chi tiết</button>
          </article>
        ))}
      </div>
      {open && (
        <div onClick={()=>setOpen(null)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',display:'grid',placeItems:'center'}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:12,padding:16,width:'min(720px,92%)'}}>
            <h3>#{open.id} · {cap1(open.title)}</h3>
            <p style={{marginTop:8}}>{cap1(open.body)}</p>
            <div style={{textAlign:'right',marginTop:10}}><button onClick={()=>setOpen(null)}>Đóng</button></div>
          </div>
        </div>
      )}
    </>
  )
}
