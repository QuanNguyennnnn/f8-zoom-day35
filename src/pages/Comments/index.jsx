import { useEffect, useState } from 'react'
const avatar = n => `https://ui-avatars.com/api/?name=${encodeURIComponent(n||'U')}&background=random&color=fff`
const time = ()=>{ const r=Math.random(); if(r<.33) return `${Math.floor(Math.random()*50)+1} phút trước`; if(r<.66) return `${Math.floor(Math.random()*23)+1} giờ trước`; return `${Math.floor(Math.random()*6)+1} ngày trước` }
export default function Comments(){
  const [items,setItems]=useState([]),[load,setLoad]=useState(true),[err,setErr]=useState(''),[name,setName]=useState(''),[email,setEmail]=useState(''),[body,setBody]=useState('')
  useEffect(()=>{ (async()=>{ try{ setLoad(true); const r=await fetch('https://jsonplaceholder.typicode.com/comments?postId=1'); if(!r.ok) throw new Error('HTTP '+r.status); setItems((await r.json()).map(c=>({...c,time:time()}))) }catch(e){ setErr(e.message) }finally{ setLoad(false) } })() },[])
  const add=e=>{ e.preventDefault(); if(!name.trim()||!email.trim()||!body.trim()) return; setItems(p=>[{id:'local-'+Date.now(),name:name.trim(),email:email.trim(),body:body.trim(),time:'Vừa xong'},...p]); setName(''); setEmail(''); setBody('') }
  if(load) return <p>Đang tải…</p>
  if(err) return <p style={{color:'#dc2626'}}>Lỗi: {err}</p>
  return (
    <>
      <h2>Comment System</h2>
      <form onSubmit={add} style={{display:'grid',gap:8,maxWidth:520,marginBottom:12}}>
        <input placeholder="Tên" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <textarea rows={3} placeholder="Nội dung…" value={body} onChange={e=>setBody(e.target.value)} />
        <button type="submit" disabled={!name.trim()||!email.trim()||!body.trim()}>Gửi bình luận</button>
      </form>
      <ul style={{display:'grid',gap:12,paddingLeft:0,listStyle:'none',maxWidth:720}}>
        {items.map(c=>(
          <li key={c.id} style={{display:'grid',gridTemplateColumns:'48px 1fr',gap:12,border:'1px solid #eee',borderRadius:12,padding:12,background:'#fff'}}>
            <img src={avatar(c.name)} alt={c.name} width="48" height="48" style={{borderRadius:999}} />
            <div>
              <div style={{display:'flex',gap:8,alignItems:'baseline',flexWrap:'wrap'}}>
                <b>{c.name}</b><span>•</span><span style={{color:'#6b7280'}}>{c.email}</span>
                <span style={{marginLeft:'auto',color:'#6b7280',fontSize:12}}>{c.time}</span>
              </div>
              <p style={{margin:'4px 0'}}>{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
