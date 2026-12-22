import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {gsap} from 'gsap'

const guides = {
  Staff: 'Take attendance, check cover duties and review your teaching day.',
  Principal: 'Track unfinished registers, pending leave and timetable gaps.',
  Parent: 'Follow attendance, review homework and download fee receipts.',
  Student: 'Check homework, view attendance and open your report card.'
}
function Guide(){
  const [role,setRole] = useState('Staff')
  return <section className="panel guide">
    <div className="role-options" role="group" aria-label="Explore the portal">
      {Object.keys(guides).map(name=><button type="button" aria-pressed={role===name} key={name} onClick={()=>setRole(name)}>{name}</button>)}
    </div>
    <span aria-live="polite">{guides[role]}</span>
    <a href={document.querySelector('.hero a').href}>Open portal →</a>
  </section>
}
createRoot(document.getElementById('home-guide')).render(<Guide/>)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  gsap.from('.hero > div',{y:12,opacity:0,duration:.45,clearProps:'all'})
}
