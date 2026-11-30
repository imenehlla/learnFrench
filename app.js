const ICON_PLAY='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ICON_STOP='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
const ICON_SEARCH='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

let data={lessons:[]};
const teach=false;
let query='';
const app=document.getElementById('app');

function el(tag,attrs={},...kids){
  const n=document.createElement(tag);
  for(const[k,v]of Object.entries(attrs)){
    if(v==null||v===false)continue;
    if(k==='class')n.className=v;
    else if(k==='html')n.innerHTML=v; // only for our own static icons
    else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);
    else n.setAttribute(k,v===true?'':v);
  }
  for(const c of kids.flat()){if(c==null||c===false)continue;n.append(c.nodeType?c:document.createTextNode(String(c)))}
  return n;
}
function uid(){return Math.random().toString(36).slice(2,9)}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3200)}

/* per-viewer progress (stars) */
function getStars(){try{return JSON.parse(localStorage.getItem('stars')||'{}')}catch{return{}}}
function setStar(id,v){const s=getStars();if(v)s[id]=1;else delete s[id];try{localStorage.setItem('stars',JSON.stringify(s))}catch{}}

/* ---------- audio ---------- */
let current=null; // {btn, audio}
let frVoice=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices();frVoice=vs.find(v=>/^fr(-|_)FR/i.test(v.lang))||vs.find(v=>/^fr/i.test(v.lang))||null}catch{}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch{}
const hasTTS=()=>'speechSynthesis' in window;
const offlineAudio={}; // path -> blob: URL, downloaded once so recordings play without a connection
async function preloadAudio(){
  const paths=[...new Set(data.lessons.flatMap(l=>l.items.map(it=>it.audio)).filter(Boolean))];
  for(const p of paths){
    if(offlineAudio[p])continue;
    try{const r=await fetch(p);if(r.ok)offlineAudio[p]=URL.createObjectURL(await r.blob())}catch{}
  }
}
function audioSrc(item){
  if(!item.audio)return null;
  return offlineAudio[item.audio]||item.audio;
}
function stopAll(){
  if(current){current.audio?.pause();current.btn.classList.remove('on');current.btn.innerHTML=ICON_PLAY;current=null}
  try{speechSynthesis.cancel()}catch{}
}
function play(item,btn,slow){
  const same=current&&current.btn===btn;
  stopAll(); if(same)return;
  btn.classList.add('on');btn.innerHTML=ICON_STOP;
  const done=()=>{if(current&&current.btn===btn){btn.classList.remove('on');btn.innerHTML=ICON_PLAY;current=null}};
  const src=audioSrc(item);
  if(src){
    const a=new Audio(src);a.playbackRate=slow?0.45:1;a.preservesPitch=true;current={btn,audio:a};
    a.onended=done;a.onerror=()=>{done();toast('Cet audio ne se lit pas sur cet appareil.')};
    a.play().catch(done);
  }else if(hasTTS()){
    const u=new SpeechSynthesisUtterance(item.fr.replace(/\s*\/\s*/g,', '));
    u.lang='fr-FR';if(frVoice)u.voice=frVoice;u.rate=slow?0.3:0.85;
    u.onend=done;u.onerror=done;current={btn,audio:null};
    speechSynthesis.speak(u);
  }else done();
}
function playBtn(item,big){
  const b=el('button',{class:'play'+(item.audio?'':' robot'),'aria-label':'Listen: '+item.fr,title:item.audio?"Teacher's voice":'Computer voice',html:ICON_PLAY});
  b.addEventListener('click',()=>play(item,b,slowMode));
  return b;
}
let slowMode=false;

/* ---------- routing ---------- */
function route(){
  stopAll();
  const h=location.hash.slice(1);
  window.scrollTo(0,0);
  if(h.startsWith('quiz-'))return renderQuiz(h.slice(5));
  if(h.startsWith('l-'))return renderLesson(h.slice(2));
  renderHome();
}
window.addEventListener('hashchange',route);

/* ---------- home ---------- */
function renderHome(){
  const stars=getStars();
  const total=data.lessons.reduce((n,l)=>n+l.items.length,0);
  const inp=el('input',{id:'q',type:'search',placeholder:'Search a word… (e.g. thank you, merci)',value:query,'aria-label':'Search'});
  const results=el('div');
  inp.addEventListener('input',()=>{query=inp.value;drawResults()});
  function drawResults(){
    results.replaceChildren();
    const q=norm(query);
    if(!q){results.append(lessonList());return}
    const hits=[];
    data.lessons.forEach(l=>l.items.forEach(it=>{if(norm(it.fr+' '+it.en).includes(q))hits.push([l,it])}));
    if(!hits.length){results.append(el('p',{class:'empty'},'Nothing found for “'+query+'”.'));return}
    const ul=el('ul',{class:'items'});
    hits.forEach(([l,it])=>ul.append(itemRow(it,l)));
    results.append(ul);
  }
  function lessonList(){
    const box=el('div',{class:'lessons'});
    data.lessons.forEach((l,i)=>{
      const done=l.items.filter(it=>stars[it.id]).length;
      const pct=l.items.length?Math.round(done/l.items.length*100):0;
      box.append(el('a',{class:'lcard',href:'#l-'+l.id},
        el('span',{class:'lnum'},String(i+1)),
        el('div',{},el('h2',{},l.title),el('small',{},l.en+' · '+l.items.length+' phrases'),
          el('div',{class:'meter',title:done+' learned'},Object.assign(document.createElement('i'),{style:'width:'+pct+'%'}))),
        el('span',{class:'arrow','aria-hidden':'true'},'›')));
    });
    if(!data.lessons.length)box.append(el('p',{class:'empty'},'No lessons yet.'));
    return box;
  }
  const s=el('div',{class:'search',html:ICON_SEARCH});s.append(inp);
  app.replaceChildren(
    el('section',{class:'hero'},
      el('h1',{},'Bonjour !'),
      el('p',{},'This little notebook was made just for you, with love, by your favourite French teacher: everything we learn together, in one place.'),
      el('p',{class:'howto'},'Pick a lesson, press play, repeat out loud, then take the quiz. '+total+' phrases so far.')),
    s, results
  );
  drawResults();
}
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’']/g,"'").trim()}


/* ---------- lesson ---------- */
function findLesson(id){return data.lessons.find(l=>l.id===id)}
function renderLesson(id){
  const l=findLesson(id);if(!l)return renderHome();
  const idx=data.lessons.indexOf(l);
  const slow=el('button',{class:'chip','aria-pressed':String(slowMode),onclick:()=>{slowMode=!slowMode;slow.setAttribute('aria-pressed',String(slowMode))}},'Slow speed');
  const head=el('section',{class:'lhead'},
    el('div',{class:'eyebrow'},'Leçon '+(idx+1)),
    el('h1',{},l.title),el('div',{class:'en'},l.en),
    l.intro?el('p',{class:'intro'},l.intro):null,
    el('div',{class:'tools'},
      l.items.length>=2?el('a',{class:'btn',href:'#quiz-'+l.id},'Take the quiz'):null,
      slow));
  let list;
    list=el('ul',{class:'items'});
  l.items.forEach(it=>list.append(itemRow(it)));
  if(!l.items.length)list.append(el('li',{class:'empty'},'No phrases yet.'));
  app.replaceChildren(el('a',{class:'back',href:'#'},'‹ All lessons'),head,list);
}
function itemRow(it,lesson){
  const stars=getStars();
  const star=el('button',{class:'star','aria-pressed':String(!!stars[it.id]),'aria-label':'I know this phrase',title:'I know it'},'♥');
  star.addEventListener('click',()=>{const v=star.getAttribute('aria-pressed')!=='true';star.setAttribute('aria-pressed',String(v));setStar(it.id,v)});
  return el('li',{class:'item'},playBtn(it),
    el('div',{class:'txt'},
      el('div',{class:'fr'},it.fr),
      it.say?el('div',{class:'say'},it.say):null,
      el('div',{class:'enl'},it.en),
      it.note?el('div',{class:'note'},it.note):null,
      lesson?el('a',{class:'src',href:'#l-'+lesson.id},'From: '+lesson.title):null),
    star);
}

/* ---------- quiz ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function renderQuiz(id){
  const l=findLesson(id);if(!l||l.items.length<2)return renderLesson(id);
  const qs=shuffle(l.items);let n=0,score=0;
  const box=el('div',{class:'quiz'});
  app.replaceChildren(el('a',{class:'back',href:'#l-'+l.id},'‹ Back to '+l.title),
    el('section',{class:'lhead'},el('div',{class:'eyebrow'},'Quiz'),el('h1',{},l.title)),box);
  function step(){
    if(n>=qs.length){
      const pct=Math.round(score/qs.length*100);
      box.replaceChildren(el('div',{class:'score'},el('b',{},score+' / '+qs.length),
        el('p',{},pct===100?'Parfait ! Perfect!':pct>=70?'Très bien ! Very good!':'Bon début ! Listen again and retry.'),
        el('div',{class:'tools',style:'justify-content:center'},
          el('button',{class:'btn',onclick:()=>renderQuiz(id)},'Try again'),
          el('a',{class:'btn ghost',href:'#l-'+l.id},'Back to the lesson'))));
      return;
    }
    const it=qs[n];
    const others=shuffle(l.items.filter(x=>x!==it)).slice(0,3);
    const opts=shuffle([it,...others]);
    const next=el('div',{class:'qnext'});
    const bar=el('div',{class:'qbar'});const fill=document.createElement('i');fill.style.width=(n/qs.length*100)+'%';bar.append(fill);
    const pb=playBtn(it);
    const optBox=el('div',{class:'opts'});
    opts.forEach(o=>{
      const b=el('button',{class:'opt'},o.en);
      b.addEventListener('click',()=>{
        optBox.querySelectorAll('button').forEach(x=>x.disabled=true);
        if(o===it){b.classList.add('good');score++}
        else{b.classList.add('bad');[...optBox.children][opts.indexOf(it)].classList.add('good')}
        next.append(el('button',{class:'btn',onclick:()=>{n++;stopAll();step()}},n+1<qs.length?'Next':'See my score'));
      });
      optBox.append(b);
    });
    box.replaceChildren(
      el('div',{class:'qtop'},el('span',{},'Question '+(n+1)+' / '+qs.length),el('span',{},score+' correct')),bar,
      el('p',{style:'margin:0 0 10px;color:var(--muted)'},'What does this mean?'),
      el('div',{class:'qprompt'},pb,el('div',{class:'fr'},it.fr)),optBox,next);
  }
  step();
}

/* ---------- démarrage ---------- */
data = window.LESSONS || {lessons: []};
route();
preloadAudio();

/* Appli installable : garde le site et les vocaux sur le téléphone pour l'utiliser sans connexion */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
