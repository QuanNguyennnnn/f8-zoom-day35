import { useEffect, useState } from 'react'
let uid = 0
export default function Todo(){
  const [text,setText]=useState('')
  const [todos,setTodos]=useState([])
  useEffect(()=>{ const s=JSON.parse(localStorage.getItem('todos'))||[]; setTodos(s); if(s.length) uid=s.at(-1).id },[])
  useEffect(()=>{ localStorage.setItem('todos',JSON.stringify(todos)) },[todos])
  const add=e=>{ e.preventDefault(); const t=text.trim(); if(!t) return; setTodos(p=>[...p,{id:++uid,text:t,completed:false}]); setText('') }
  const toggle=id=>setTodos(p=>p.map(x=>x.id===id?{...x,completed:!x.completed}:x))
  const del=id=>setTodos(p=>p.filter(x=>x.id!==id))
  const done=todos.filter(t=>t.completed).length
  return (
    <>
      <h2>Todo List</h2>
      <form onSubmit={add}>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Nhập task..." />
        <button type="submit" disabled={!text.trim()}>Thêm</button>
      </form>
      {todos.length===0 ? <p><i>Chưa có task nào. Hãy thêm task đầu tiên!</i></p> :
      <>
        <ul style={{paddingLeft:18}}>
          {todos.map(t=>(
            <li key={t.id} style={{margin:'8px 0',display:'flex',alignItems:'center',gap:8}}>
              <input type="checkbox" checked={t.completed} onChange={()=>toggle(t.id)} />
              <span style={{textDecoration:t.completed?'line-through':'none',color:t.completed?'#6b7280':'inherit'}}>{t.text}</span>
              <button onClick={()=>del(t.id)} style={{marginLeft:'auto'}}>Xóa</button>
            </li>
          ))}
        </ul>
        <div>Tổng: <b>{todos.length}</b> · Hoàn thành: <b>{done}</b> · Còn lại: <b>{todos.length-done}</b></div>
      </>}
    </>
  )
}
