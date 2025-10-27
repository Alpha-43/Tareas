const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const clearAllBtn = document.getElementById('clear-all');

let tasks = JSON.parse(localStorage.getItem('tasks_v1')||'[]');

function save(){ localStorage.setItem('tasks_v1', JSON.stringify(tasks)); }
function render(){
  list.innerHTML = '';
  if(tasks.length===0){
    const li=document.createElement('li'); li.className='empty'; li.textContent='Sin tareas. Agrega una arriba.'; list.appendChild(li); return;
  }
  tasks.forEach((t, idx)=>{
    const li=document.createElement('li');
    if(t.done) li.classList.add('done');
    const cb=document.createElement('input'); cb.type='checkbox'; cb.checked=t.done;
    cb.addEventListener('change',()=>{ t.done=cb.checked; save(); render(); });
    const span=document.createElement('span'); span.className='title'; span.textContent=t.title;
    span.contentEditable=true; span.addEventListener('blur',()=>{ t.title=span.textContent.trim()||t.title; save(); });
    const actions=document.createElement('div'); actions.className='actions';
    const del=document.createElement('button'); del.className='danger'; del.textContent='Eliminar';
    del.addEventListener('click',()=>{ tasks.splice(idx,1); save(); render(); });
    actions.appendChild(del);
    li.append(cb, span, actions); list.appendChild(li);
  });
}
form.addEventListener('submit', e=>{
  e.preventDefault();
  const title=input.value.trim();
  if(!title){ alert('Escribe una tarea'); return; }
  tasks.push({title, done:false});
  input.value=''; save(); render();
});
clearAllBtn.addEventListener('click',()=>{
  if(confirm('¿Eliminar todas las tareas?')){ tasks = []; save(); render(); }
});
render();
