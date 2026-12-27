(()=>{
const byId=id=>document.getElementById(id)
const root=document.documentElement
const theme=byId('theme')
function applyTheme(){
 const dark=localStorage.getItem('daybook-theme')==='dark'
 root.dataset.theme=dark?'dark':'light'
 theme.textContent=dark?'Light mode':'Dark mode'
 theme.setAttribute('aria-pressed',String(dark))
}
applyTheme()
theme.onclick=()=>{localStorage.setItem('daybook-theme',root.dataset.theme==='dark'?'light':'dark');applyTheme();translate()}
document.querySelectorAll('input[type=password]').forEach(input=>{
 const button=document.createElement('button')
 button.type='button'
 button.className='utility reveal'
 button.textContent='Show password'
 button.setAttribute('aria-controls',input.id)
 button.onclick=()=>{
  const show=input.type==='password'
  input.type=show?'text':'password'
  button.textContent=show?'Hide password':'Show password'
  button.setAttribute('aria-pressed',String(show))
  translate()
 }
 input.after(button)
})
const bell=byId('bell')
async function poll(){
 if(document.hidden)return
 try{
 const response=await fetch('/alerts/?count=1',{cache:'no-store'})
 if(response.ok && !response.redirected){const {count}=await response.json();bell.textContent=count||''}
 }catch{}
}
if(bell){poll();setInterval(poll,30000)}
const save=byId('save-present')
if(save)save.onclick=()=>{
 const fields=[...document.querySelectorAll('#register [data-status]')]
 if(fields.some(x=>x.value && x.value!=='Present' && !x.hasAttribute('data-leave')) && !confirm('Replace recorded absences and other attendance changes with Present?'))return
 byId('all-present').click()
 byId('register').requestSubmit()
}
const ta={'My day':'இன்றைய பணிகள்','School menu':'பள்ளி பட்டியல்','Sign in':'உள்நுழைக','Sign out':'வெளியேறு','Search':'தேடல்','My account':'எனது கணக்கு','Recovery email':'மீட்பு மின்னஞ்சல்','Change password':'கடவுச்சொல் மாற்றம்','Timetable':'கால அட்டவணை','Quizzes':'வினாடி வினா','Student support':'மாணவர் உதவி','Generate':'உருவாக்கு','Students':'மாணவர்கள்','Substitutions':'மாற்று ஆசிரியர்கள்','Workload':'பணிச்சுமை','Staff':'ஆசிரியர்கள்','Staff attendance':'ஆசிரியர் வருகை','Setup':'அமைப்புகள்','Student attendance':'மாணவர் வருகை','My attendance':'எனது வருகை','Leave':'விடுப்பு','Homework':'வீட்டுப்பாடம்','Marks':'மதிப்பெண்கள்','Exams':'தேர்வுகள்','Calendar':'நாள்காட்டி','Notices':'அறிவிப்புகள்','Fees':'கட்டணம்','Feedback':'கருத்துகள்','Assistant':'உதவியாளர்','Notifications':'அறிவிப்புகள்','Homework files':'வீட்டுப்பாடக் கோப்புகள்','Progress':'முன்னேற்றம்','ID cards':'அடையாள அட்டைகள்','School overview':'பள்ளி நிலவரம்','Messages':'செய்திகள்','Teaching calendar':'கற்பித்தல் அட்டவணை','Lesson plans':'பாடத் திட்டங்கள்','Question papers':'வினாத்தாள்கள்','Dark mode':'இருண்ட திரை','Light mode':'வெளிச்சத் திரை','Welcome back':'மீண்டும் வரவேற்கிறோம்','Username:':'பயனர் பெயர்:','Password:':'கடவுச்சொல்:','Forgot password?':'கடவுச்சொல்லை மறந்துவிட்டீர்களா?','Sign in →':'உள்நுழைக →','Show password':'கடவுச்சொல்லைக் காட்டு','Hide password':'கடவுச்சொல்லை மறை','Save profile':'சேமிக்கவும்','Edit email with OTP':'OTP மூலம் மின்னஞ்சலை மாற்று','Save new password':'புதிய கடவுச்சொல்லைச் சேமி','Verify email':'மின்னஞ்சலைச் சரிபார்','Send code':'குறியீட்டை அனுப்பு','Attendance':'வருகை','Daily tools':'தினசரி பணிகள்','School news':'பள்ளிச் செய்திகள்','Coming up':'வரவிருப்பவை','Save attendance':'வருகையைச் சேமி','Mark all present':'அனைவரும் வருகை','Save all present':'அனைவரும் வந்ததாகச் சேமி','Class':'வகுப்பு','Student progress':'மாணவர் முன்னேற்றம்','School fees':'பள்ளிக் கட்டணம்','Send message':'செய்தி அனுப்பு','Submit request':'கோரிக்கையை அனுப்பு','Teacher workload':'ஆசிரியர் பணிச்சுமை','Student':'மாணவர்','Principal':'தலைமை ஆசிரியர்','Profile':'சுயவிவரம்','Attendance reports':'வருகை அறிக்கைகள்','Analytics':'பகுப்பாய்வு','Morning brief':'காலை அறிக்கை','Cover requests':'மாற்றுக் கோரிக்கைகள்','Teacher logins':'ஆசிரியர் உள்நுழைவுகள்','Login activity':'உள்நுழைவுப் பதிவு','SQLite backups':'SQLite காப்புப் பிரதி','File uploads':'கோப்புப் பதிவேற்றம்','Supabase / DB':'தரவுத்தளம்','Campus analytics':'பள்ளிப் பகுப்பாய்வு','Leave requests':'விடுப்புக் கோரிக்கைகள்','Weekly timetable':'வார கால அட்டவணை','Generate timetable':'கால அட்டவணை உருவாக்கு'}
const originals=new Map()
function translate(){
 const tamil=localStorage.getItem('daybook-lang')==='ta'
 byId('language').textContent=tamil?'English':'தமிழ்'
 for(const [node,val] of originals)if(node.isConnected && node.nodeValue.trim()===ta[val])node.nodeValue=val
 originals.clear()
 if(!tamil)return
 document.querySelectorAll('a,summary,h1,h2,button,th,label').forEach(el=>{
  for(const node of el.childNodes){
   if(node.nodeType!==3)continue
   const value=node.nodeValue.trim()
   if(Object.hasOwn(ta,value)){originals.set(node,value);node.nodeValue=ta[value]}
  }
 })
}
byId('language').onclick=()=>{localStorage.setItem('daybook-lang',localStorage.getItem('daybook-lang')==='ta'?'en':'ta');translate()}
translate()
})()
