// public/app.js - clean, commented client-side logic
const api = (path, data={}) => fetch('../backend/'+path, {method:'POST', body: new URLSearchParams(data)}).then(r=>r.json());

// UI references
const authArea = document.getElementById('auth-area');
const dashboard = document.getElementById('dashboard');
const userArea = document.getElementById('user-area');

// Registration toggle
document.getElementById('showRegister').onclick = ()=>{document.getElementById('registerCard').style.display='block'};
document.getElementById('showLogin').onclick = ()=>{document.getElementById('registerCard').style.display='none'};

// Register
document.getElementById('btnRegister').onclick = async ()=>{
  const name=document.getElementById('regName').value, email=document.getElementById('regEmail').value, pass=document.getElementById('regPass').value;
  const res = await api('auth.php',{action:'register',name,email,password:pass});
  alert(res.ok? 'Registered! Please login':'Failed: '+(res.msg||'error'));
};

// Login
document.getElementById('btnLogin').onclick = async ()=>{
  const email=document.getElementById('loginEmail').value, pass=document.getElementById('loginPass').value;
  const res = await api('auth.php',{action:'login',email,password:pass});
  if (res.ok) { loginSuccess(res.name); } else alert('Login failed');
};

async function loginSuccess(name){
  userArea.innerText='Hi, '+name;
  authArea.style.display='none';
  dashboard.style.display='block';
  showPage('todo');
  await loadTodos();
  await loadNotes();
  await loadQuote();
}

// Logout
document.getElementById('logoutBtn').onclick = async ()=>{ await api('auth.php',{action:'logout'}); location.reload(); }

// Page nav
function showPage(p){ document.querySelectorAll('.page').forEach(el=>el.style.display='none'); document.getElementById('page-'+p).style.display='block'; }
document.querySelectorAll('nav button[data-page]').forEach(b=>b.addEventListener('click',e=>showPage(e.target.dataset.page)));

// Theme handling
const themeSelect = document.getElementById('themeSelect');
themeSelect.onchange = ()=>{ document.body.className = themeSelect.value==='default' ? '' : 'theme-'+themeSelect.value; localStorage.setItem('ssc_theme', themeSelect.value); }
const savedTheme = localStorage.getItem('ssc_theme'); if (savedTheme) { themeSelect.value = savedTheme; themeSelect.onchange(); }

// To-Do functions
const todoList = document.getElementById('todoList');
async function loadTodos(){ const res = await api('todo.php',{action:'list'}); if (!res.ok) return; renderTodos(res.todos); updateStats(res.todos); }
function renderTodos(todos){ todoList.innerHTML=''; todos.forEach(t=>{ const li=document.createElement('li'); li.innerHTML = `<span>${t.title}</span><div><button class="toggle" data-id="${t.id}">${t.done? '✓':'○'}</button><button class="del" data-id="${t.id}">🗑</button></div>`; todoList.appendChild(li); }); 
  todoList.querySelectorAll('.toggle').forEach(b=>b.onclick=async e=>{ await api('todo.php',{action:'toggle',id:e.target.dataset.id}); loadTodos(); maybeCelebrate(); });
  todoList.querySelectorAll('.del').forEach(b=>b.onclick=async e=>{ await api('todo.php',{action:'delete',id:e.target.dataset.id}); loadTodos(); });
}
document.getElementById('addTodo').onclick = async ()=>{ const title = document.getElementById('todoInput').value.trim(); if(!title) return; await api('todo.php',{action:'add',title}); document.getElementById('todoInput').value=''; loadTodos(); }
function updateStats(todos){ const done = todos.filter(t=>t.done==1).length; const total = todos.length; document.getElementById('todo-stats').innerText = `Completed ${done} / ${total}`; }
function maybeCelebrate(){ const prev = JSON.parse(localStorage.getItem('ssc_stats')||'{}'); prev.last = new Date().toISOString().slice(0,10); localStorage.setItem('ssc_stats',JSON.stringify(prev)); showAchievement('Nice! Task updated ✔'); }
function showAchievement(msg){ const t = document.getElementById('achievement'); t.innerText=msg; t.style.display='block'; setTimeout(()=>t.style.display='none',2500); }

// Notes (auto-save)
const notesArea = document.getElementById('notesArea');
let notesTimer = null;
async function loadNotes(){ const res = await api('notes.php',{action:'get'}); if (res.ok) notesArea.value = res.content || ''; }
notesArea.addEventListener('input', ()=>{ document.getElementById('notesSaved').innerText='Saving...'; clearTimeout(notesTimer); notesTimer = setTimeout(saveNotes, 800); });
async function saveNotes(){ await api('notes.php',{action:'save',content:notesArea.value}); document.getElementById('notesSaved').innerText='Auto-saved'; }

// Timer
let timerInterval=null; let remaining=0;
document.getElementById('startTimer').onclick = ()=>{ const mins = Math.max(1, parseInt(document.getElementById('timerMinutes').value)||25); remaining = mins*60; clearInterval(timerInterval); timerInterval = setInterval(()=>{ remaining--; updateTimerDisplay(); if (remaining<=0){ clearInterval(timerInterval); showAchievement('Well done! Focus session complete'); if (Notification.permission==='granted') new Notification('Focus complete'); } },1000); updateTimerDisplay(); }
document.getElementById('stopTimer').onclick = ()=>{ clearInterval(timerInterval); }
function updateTimerDisplay(){ const m = Math.floor(remaining/60).toString().padStart(2,'0'); const s = (remaining%60).toString().padStart(2,'0'); document.getElementById('timerDisplay').innerText = `${m}:${s}`; }

// Quotes (API + offline)
const offlineQuotes = [
  "Push yourself, because no one else is going to do it for you.",
  "Failing to prepare is preparing to fail.",
  "Small progress is still progress."
];
async function loadQuote(){ try{
  const r = await fetch('https://api.quotable.io/random');
  if (!r.ok) throw new Error('no');
  const j = await r.json(); document.getElementById('quoteBox').innerText = `"${j.content}" — ${j.author}`;
} catch(e){ const q = offlineQuotes[Math.floor(Math.random()*offlineQuotes.length)]; document.getElementById('quoteBox').innerText = q; } }

// Idle reminder
let idleTimer; function resetIdle(){ clearTimeout(idleTimer); idleTimer = setTimeout(()=>{ alert('Time to take a 5-minute break or start a study session!'); }, 30*60*1000); }
['click','mousemove','keydown','scroll','touchstart'].forEach(ev=>document.addEventListener(ev, resetIdle)); resetIdle();

// Ask for notification permission
if (Notification && Notification.permission !== 'granted') Notification.requestPermission();
