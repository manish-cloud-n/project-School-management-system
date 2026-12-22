import React, {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
function Steps(){
  const field=document.querySelector('input[name=code]')
  const [digits,setDigits]=useState(field?.value.length || 0)
  useEffect(()=>{
    const update=()=>setDigits(field.value.length)
    field?.addEventListener('input',update)
    return ()=>field?.removeEventListener('input',update)
  },[field])
  return <div className="steps">
    <strong>Step {field?2:1} of 2</strong>
    <span>{field?'Enter your one-time code':'Confirm your email address'}</span>
    {field && <progress aria-label="Code digits entered" value={digits} max="6"/>}
  </div>
}
createRoot(document.getElementById('recovery-guide')).render(<Steps/>)
