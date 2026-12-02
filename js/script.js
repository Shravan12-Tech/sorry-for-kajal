/* ===== Dear Kajal – script.js ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=(a,b)=>Math.random()*(b-a)+a;
const fx=$('#fx');

/* ---- EDIT ME: photos live in assets/images; change captions here ---- */
const MEMORIES=[
 {img:'assets/images/memory1.jpeg',cap:'Our silly selfie day 😄'},
 {img:'assets/images/memory2.jpeg',cap:'That trip we never forget ✈️'},
 {img:'assets/images/memory3.jpeg',cap:'Festival vibes together 🪔'},
 {img:'assets/images/memory4.png',cap:'Laughing till we cried 😂'},
 {img:'assets/images/memory5.jpeg',cap:'You, being the best 💗'},
 {img:'assets/images/memory6.jpeg',cap:'Many more to come 🌸'}];
const CARDS=[
 ['Your Beautiful Smile 🌸','Your smile can fix my worst day. I never want to be the reason it goes away.'],
 ['Your Kind Heart 💗','You care about everyone so deeply. I\'m proud to have a sister like you.'],
 ['Your Endless Love 🧸','Even when I mess up, your love is the thing I can always count on.'],
 ['Our Crazy Moments 😂','Nobody makes me laugh like you do. I treasure every silly moment.'],
 ['Our Special Bond 🫶','Fights come and go. What we have is stronger than any of them.'],
 ['My Favourite Sister 👑','Not just my favourite sister. My favourite person to call family.']];
// c = index of the "best" answer (counts for score)
const QUIZ=[
 {q:'What is my most annoying habit?',c:3,o:['Talking too much 🗣️','Forgetting things 🤦','Eating your snacks 🍫','All of the above 😂'],r:['Guilty! 😅','Oops, true 🙈','Sorry about the snacks 🍫','Correct! You know me too well 🏆']},
 {q:'Who will always protect you?',c:0,o:['Your brother 🦸','A random stranger','Nobody','The WiFi router'],r:['Always and forever! 🦸‍♂️','Hmm, no 😅','Never true 🥺','Lol, only if it works 📶']},
 {q:'What do I want most right now?',c:1,o:['Pizza 🍕','A big hug from you 🫂','A holiday 🏖️','Silence 🤫'],r:['Pizza is great, but not #1 🍕','YES. That\'s the one. 🥹','Later maybe! 🏖️','Never, I miss your noise 😂']}];
const LETTER="Dear Kajal,\n\nI'm so sorry. I made a mistake, and I know it hurt you. That was never what I wanted.\n\nYou're my sister, and you mean the world to me. I don't want one mistake to come between us.\n\nI'll do better. I promise.\n\nYour brother ❤️";

/* ---- Effects ---- */
function burst(emojis,n=25,ox=innerWidth/2,oy=innerHeight/2,spread=1){
  n=Math.min(n,innerWidth<600?18:n);
  for(let i=0;i<n;i++){
    const e=document.createElement('span');e.className='fl';e.textContent=emojis[i%emojis.length];
    e.style.cssText=`left:${ox}px;top:${oy}px;font-size:${rnd(18,36)}px;--x:${rnd(-220,220)*spread}px;--y:${rnd(-420,-80)}px;--rot:${rnd(-90,90)}deg;--d:${rnd(2,3.6)}s`;
    fx.appendChild(e);setTimeout(()=>e.remove(),3700);}
}
const HEARTS=['💗','💖','🌸','✨','🦋','🌷'];
function confetti(){
  const c=['🎉','💗','✨','🌸','💖','🎊'];
  for(let i=0;i<(innerWidth<600?24:40);i++){const e=document.createElement('span');e.className='fl';e.textContent=c[i%c.length];
    e.style.cssText=`left:${rnd(0,100)}vw;top:-30px;font-size:${rnd(18,32)}px;--x:${rnd(-60,60)}px;--y:${innerHeight+80}px;--rot:${rnd(0,720)}deg;--d:${rnd(2.5,4.5)}s`;
    fx.appendChild(e);setTimeout(()=>e.remove(),4600);}
}
let tt;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600);}
function typeText(el,text,speed=45){el.textContent='';el.classList.add('typing');let i=0;
  const id=setInterval(()=>{el.textContent+=text[i++];if(i>=text.length){clearInterval(id);el.classList.remove('typing');}},speed);}
const placeholder=()=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient id="g"><stop offset="0" stop-color="#ffc2d9"/><stop offset="1" stop-color="#d9c8ff"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><text x="200" y="210" font-size="90" text-anchor="middle">📷</text><text x="200" y="290" font-size="24" text-anchor="middle" fill="#5a3a55">Your photo here</text></svg>`);

/* ---- Loader ---- */
addEventListener('load',()=>setTimeout(()=>{const l=$('#loader');l.style.opacity=0;setTimeout(()=>l.remove(),600);},900));

/* ---- 1. Welcome ---- */
$('#gift').addEventListener('click',e=>{
  const g=e.currentTarget;g.classList.add('open');$('#giftHint').classList.add('hidden');
  const r=g.getBoundingClientRect();burst(HEARTS,30,r.left+r.width/2,r.top);
  $('#openSurprise').classList.remove('hidden');toast('Surprise! 🎁');},{once:true});
$('#openSurprise').addEventListener('click',()=>{
  startMusic();
  const w=$('#welcome');w.style.transition='opacity .7s';w.style.opacity=0;
  setTimeout(()=>{w.remove();$('#site').classList.remove('hidden');document.body.classList.remove('locked');scrollTo(0,0);initReveal();},700);});

/* ---- 2. Letter ---- */
let letterDone=false;
$('#readHeart').addEventListener('click',()=>{
  const env=$('#envelope');env.classList.remove('hidden');
  if(!letterDone){letterDone=true;typeText($('#letterText'),LETTER);burst(['💌','💗'],12);}
  env.scrollIntoView({behavior:'smooth',block:'center'});});

/* ---- 3. Memories ---- */
$('#polaroids').innerHTML=MEMORIES.map((m,i)=>`<button class="pol reveal" style="--r:${(i%2?2:-2)-i%3}deg" data-i="${i}"><img src="${m.img}" alt="${m.cap}" loading="lazy"><span>${m.cap}</span></button>`).join('');
$$('.pol img').forEach(im=>im.addEventListener('error',()=>{im.src=placeholder();},{once:true}));
const lb=$('#lightbox');
$('#polaroids').addEventListener('click',e=>{const b=e.target.closest('.pol');if(!b)return;
  $('#lbImg').src=$('img',b).src;$('#lbCap').textContent=MEMORIES[b.dataset.i].cap;lb.classList.remove('hidden');});
lb.addEventListener('click',()=>lb.classList.add('hidden'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.add('hidden');});

/* ---- 4. Flip cards ---- */
$('#cards').innerHTML=CARDS.map(c=>`<button class="card reveal" aria-label="${c[0]}"><div class="in"><div class="face">${c[0]}</div><div class="face back">${c[1]}</div></div></button>`).join('');
$('#cards').addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;c.classList.toggle('flip');
  if(c.classList.contains('flip')){const r=c.getBoundingClientRect();burst(['💗'],5,r.left+r.width/2,r.top+r.height/2,.4);}});

/* ---- 5. Quiz ---- */
let qi=0,score=0;
function showQ(){
  const box=$('#quiz');
  if(qi>=QUIZ.length){box.innerHTML=`<h3>You got ${score}/${QUIZ.length}! 🎉</h3><p class="hand big2">Whatever the score, you're still my favourite sister.</p><button class="btn" id="again">Play again</button>`;
    confetti();$('#again').onclick=()=>{qi=score=0;showQ();};return;}
  const q=QUIZ[qi];
  box.innerHTML=`<h3>Q${qi+1}. ${q.q}</h3><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><div class="react" id="react"></div>`;
  $$('.opt',box).forEach(b=>b.onclick=()=>{
    $$('.opt',box).forEach(x=>x.disabled=true);
    const i=+b.dataset.i;if(i===q.c)score++;
    $('#react').textContent=q.r[i];
    const r=b.getBoundingClientRect();burst(['😂','💗','✨'],10,r.left+r.width/2,r.top);
    const n=document.createElement('button');n.className='btn';n.textContent=qi===QUIZ.length-1?'See result':'Next';
    n.onclick=()=>{qi++;showQ();};box.appendChild(n);});
}
showQ();

/* ---- 6. Hug ---- */
$('#hugBtn').addEventListener('click',()=>{
  const s=$('#stage');s.classList.remove('go');void s.offsetWidth;s.classList.add('go');
  setTimeout(()=>{const r=s.getBoundingClientRect();burst(['💗','💖','🤗'],26,r.left+r.width/2,r.top+40);
    $('#hugMsg').textContent='Sending you the biggest virtual hug, Kajal! 🫂';toast('Hug delivered 🤗');},1300);});

/* ---- 7. Forgiveness ---- */
function show(t){const a=$('#answer');a.textContent=t;a.classList.remove('hidden');a.style.animation='none';void a.offsetWidth;a.style.animation='pop .6s both';}
const ANS={
 yes:()=>{$('#celebrate').classList.remove('hidden');confetti();burst(HEARTS,30);setTimeout(confetti,1200);},
 time:()=>show("That's completely okay. Take your time. Your feelings matter, and I'll always respect them. 🤍"),
 hug:()=>{show('Okay okay! Sending you the biggest hug! 😂❤️');burst(['🤗','💗','😂'],24);}};
$$('#forgive [data-a]').forEach(b=>b.addEventListener('click',()=>ANS[b.dataset.a]()));
$('#closeCel').addEventListener('click',()=>{$('#celebrate').classList.add('hidden');toast('Thank you, Kajal 💗');});

/* ---- 8. Final gift ---- */
$('#heartGift').addEventListener('click',e=>{
  const g=e.currentTarget,r=g.getBoundingClientRect();g.style.animation='none';g.textContent='💖';
  burst(['🦋','🌸','💗','🌷','🦋'],36,r.left+r.width/2,r.top+r.height/2);
  $('#finalNote').classList.remove('hidden');$('#finalNote').scrollIntoView({behavior:'smooth',block:'center'});},{once:true});

/* ---- 9. Music ---- */
const bgm=$('#bgm'),music=$('#music');
function startMusic(){
  bgm.play().then(()=>music.classList.add('playing')).catch(()=>toast('Tap the music button to start playback 🎵'));
}
$('#playBtn').addEventListener('click',()=>{
  if(bgm.paused){startMusic();}
  else{bgm.pause();music.classList.remove('playing');}});
$('#muteBtn').addEventListener('click',e=>{bgm.muted=!bgm.muted;e.currentTarget.textContent=bgm.muted?'🔇':'🔊';});

/* ---- 10. Extras ---- */
function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.15});
  $$('.reveal').forEach(el=>io.observe(el));}
addEventListener('scroll',()=>{
  const h=document.documentElement;
  $('#progress').style.width=scrollY/(h.scrollHeight-innerHeight)*100+'%';
  $('#toTop').classList.toggle('show',scrollY>600);},{passive:true});
$('#toTop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
$('#menuBtn').addEventListener('click',e=>{const m=$('#menu').classList.toggle('show');e.currentTarget.setAttribute('aria-expanded',m);});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>$('#menu').classList.remove('show')));
let last=0;
addEventListener('pointermove',e=>{ // floating heart cursor (mouse only)
  if(e.pointerType!=='mouse'||Date.now()-last<90)return;last=Date.now();
  const h=document.createElement('span');h.className='fl';h.textContent='💗';
  h.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;font-size:14px;--x:${rnd(-20,20)}px;--y:-50px;--d:1.1s`;
  fx.appendChild(h);setTimeout(()=>h.remove(),1200);});
