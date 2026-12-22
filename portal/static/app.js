const swap = document.querySelector('#swap');
let revision = 0;
swap?.addEventListener('change', async () => {
  const id = ++revision, data = new FormData(swap), out = document.querySelector('#result');
  swap.querySelector('button').disabled = true;
  out.textContent = '';
  if (!data.get('a') || !data.get('b')) return;
  data.set('op', 'check');
  out.textContent = 'Checking…';
  try {
    const res = await fetch(swap.action, {method:'POST',body:data});
    const msg = await res.json();
    if(id !== revision) return;
    out.textContent = msg.message;
    out.className = msg.ok ? 'good' : 'text-danger';
    swap.querySelector('button').disabled = !msg.ok;
  } catch {out.textContent = 'Check failed. Reload the page.';}
});
document.querySelector('[data-solve]')?.addEventListener('submit', e => {
 if (!e.submitter.name) {e.submitter.disabled=true;e.submitter.textContent='Building timetable…';}
});
const mode = document.querySelector('[name=mode]');
function updateFilters(){
 document.querySelectorAll('[data-mode]').forEach(input => input.hidden = input.dataset.mode !== mode.value);
}
if (mode) {mode.addEventListener('change',updateFilters); updateFilters();}
const toggle = document.querySelector('.menu-toggle');
toggle?.addEventListener('click',()=> {
 const expanded = document.getElementById('menu').classList.toggle('open');
 toggle.setAttribute('aria-expanded', String(expanded));
});
const registers = document.querySelectorAll('#register [data-status]');
function updateSession(status) {
 const half=status.closest('.pair').querySelector('.half');
 if(half) half.hidden = status.value !== 'Half-day';
}
registers.forEach(field=>{ updateSession(field); field.addEventListener('change',()=>updateSession(field)); });
document.querySelector('#all-present')?.addEventListener('click',()=>{
 registers.forEach(field=>{ if(!field.hasAttribute('data-leave')) field.value='Present'; updateSession(field); });
});
document.querySelectorAll('.menu a').forEach(link=>{
 if(location.pathname.startsWith(link.pathname))link.setAttribute('aria-current','page');
});

const board = document.querySelector('.roll-board');
if (board) {
  const search = board.querySelector('input'), statusFilter = board.querySelector('select');
  function filterRegisters() {
    const query = search.value.toLowerCase().replace(/\s/g,'');
    let count = 0;
    for (const row of board.querySelectorAll('.roll-line')) {
      row.hidden = !row.dataset.status.includes(statusFilter.value) ||
        !row.firstElementChild.textContent.toLowerCase().replace(/\s/g,'').includes(query);
      if (!row.hidden) count++;
    }
    board.querySelector('.roll-count').textContent = count ? count + (count===1?' class':' classes') : 'No matching classes';
    board.querySelector('.roll-list').scrollTop = 0;
  }
  search.addEventListener('input', filterRegisters);
  statusFilter.addEventListener('change', filterRegisters);
}

const filterBox=document.querySelector('[data-search]');
if(filterBox){
 const status=document.querySelector('[data-filter]');
 function applySearch(){
   for(const row of document.querySelectorAll('[data-row]')){
     row.hidden=!!((status.value && row.dataset.row!==status.value) || !row.textContent.toLowerCase().includes(filterBox.value.trim().toLowerCase()));
   }
 }
 filterBox.addEventListener('input', applySearch);
 status.addEventListener('change', applySearch);
}
const questions=document.querySelector('#questions');
if(questions){
 const count=document.querySelector('#id_form-TOTAL_FORMS');
 document.querySelector('#add-question').onclick=()=>{
   const i=Number(count.value);
   if(i>=30)return;
   questions.insertAdjacentHTML('beforeend',document.querySelector('#new-question').innerHTML.replaceAll('__prefix__',String(i)).replace('__number__',String(i+1)));
   count.value=i+1;
   questions.lastElementChild.querySelector('input').focus();
 };
 document.querySelector('#remove-question').onclick=()=>{
   if(Number(count.value)>1){questions.lastElementChild.remove(); count.value=questions.children.length;}
 };
}
