import { useState } from 'react'
export default function Counter(){
  const [n,setN]=useState(0)
  const color = n>0?'#16a34a': n<0?'#dc2626':'#6b7280'
  return (
    <>
      <h2>Counter</h2>
      <div style={{fontSize:56,fontWeight:800,color,margin:'12px 0'}}>{n}</div>
      <button onClick={()=>setN(n+1)}>+1</button>{' '}
      <button onClick={()=>setN(n-1)}>-1</button>{' '}
      <button onClick={()=>setN(0)} disabled={n===0}>Reset</button>
    </>
  )
}
