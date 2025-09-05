import { useState } from 'react'
const initial={hanoi:{city:'Hà Nội',temp:28,weather:'Nắng',humidity:65},hcm:{city:'TP.HCM',temp:32,weather:'Có mây',humidity:78},danang:{city:'Đà Nẵng',temp:30,weather:'Mưa nhẹ',humidity:82}}
const icon=w=>({'Nắng':'☀️','Có mây':'⛅️','Mưa nhẹ':'🌦️','Mưa':'🌧️','Âm u':'☁️'}[w]||'🌤️')
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n)); const d5=()=>Math.floor(Math.random()*11)-5
export default function Weather(){
  const [k,setK]=useState('hanoi'),[data,setData]=useState(initial); const cur=data[k]
  const refresh=()=>setData(p=>{const n={...p},it={...n[k]}; it.temp=clamp(it.temp+d5(),5,45); it.humidity=clamp(it.humidity+d5(),0,100); n[k]=it; return n})
  return (
    <>
      <h2>Weather App</h2>
      <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:12}}>
        <label>Chọn thành phố:&nbsp;
          <select value={k} onChange={e=>setK(e.target.value)}>
            <option value="hanoi">Hà Nội</option><option value="hcm">TP.HCM</option><option value="danang">Đà Nẵng</option>
          </select>
        </label>
        <button onClick={refresh}>Làm mới</button>
      </div>
      <div style={{display:'flex',gap:16,alignItems:'center',border:'1px solid #eee',borderRadius:12,padding:16,background:'#fff'}}>
        <div style={{fontSize:64}} aria-hidden>{icon(cur.weather)}</div>
        <div>
          <div><b>Thành phố:</b> {cur.city}</div>
          <div><b>Nhiệt độ:</b> {cur.temp}°C</div>
          <div><b>Thời tiết:</b> {cur.weather}</div>
          <div><b>Độ ẩm:</b> {cur.humidity}%</div>
        </div>
      </div>
    </>
  )
}
