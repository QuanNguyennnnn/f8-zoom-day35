import { useEffect, useState } from 'react'
export default function Profile(){
  const [u,setU]=useState(null),[load,setLoad]=useState(true),[err,setErr]=useState('')
  useEffect(()=>{ (async()=>{ try{ setLoad(true); const r=await fetch('https://jsonplaceholder.typicode.com/users/1'); if(!r.ok) throw new Error('HTTP '+r.status); setU(await r.json()) }catch(e){ setErr(e.message) }finally{ setLoad(false) } })() },[])
  if(load) return <p>Đang tải…</p>
  if(err) return <p style={{color:'#dc2626'}}>Lỗi: {err}</p>
  const site = u.website?.startsWith('http')?u.website:`https://${u.website}`
  return (
    <>
      <h2>Profile Card</h2>
      <div style={{display:'grid',gap:8,maxWidth:520}}>
        <div style={{width:80,height:80,borderRadius:999,background:'#111827',color:'#fff',display:'grid',placeItems:'center',fontWeight:800,fontSize:32}}>{u.name?.[0]}</div>
        <div><b>Tên:</b> {u.name}</div>
        <div><b>Username:</b> @{u.username}</div>
        <div><b>Email:</b> {u.email}</div>
        <div><b>Phone:</b> {u.phone}</div>
        <div><b>Website:</b> <a href={site} target="_blank">{u.website}</a></div>
        <div><b>Address:</b> {u.address?.street}, {u.address?.city}</div>
      </div>
    </>
  )
}
