import {route, number} from './logic.mjs';

const questions = await fetch('./questions.json').then(r => r.json());
import {endpoint} from './config.js';
const viewport = document.querySelector('#screen');
const key = 'maria-vi-beauty-research-free-v1';
const esc = value => String(value ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const query = new URLSearchParams(location.search);
const fresh = () => ({id:crypto.randomUUID(), screen:'intro', answers:{}, other:{}});
let state;
try {state = JSON.parse(localStorage.getItem(key)) || fresh()} catch {state=fresh()}
const save = () => {try {localStorage.setItem(key,JSON.stringify(state))} catch {}};
const caption = 'Не указывай личные контактные данные';
const button = (text,cls='') => `<button class="${cls}">${text}</button>`;
const dot = id => `<span class="dot">${number(id)}</span>`;
const intro = `<div class="hero"><p class="kicker">BEAUTY RESEARCH</p><h1>Давай познакомимся поближе ♥️</h1><div class="intro">
<p>Привет! Это анкетирование для бьюти-мастеров</p>
<p>Мне хочется узнать, какие вопросы для тебя сейчас актуальны, над чем ты хочешь поработать и что тебе интересно видеть в моём блоге</p>
<p>Постарайся отвечать искренне и откровенно, чтобы это анкетирование было полезно нам обеим</p>
<p>Чтобы ты получала от меня именно те знания, которые тебе необходимы, а я могла создавать контент и образовательные продукты, ориентируясь на реальные потребности бьюти-мастеров</p><p>Анкетирование можно пройти анонимно</p></div>
<div class="gift"><p class="kicker">А в конце тебя ждёт подарок от меня 💸</p><h2>3 шага, чтобы заполнить декабрь</h2><p>Мои личные рекомендации и два готовых текста рассылок, которые ты можешь внедрить в работу уже сегодня</p></div>
<p>Буду благодарна за твои искренние ответы ♥️</p><div class="stack"><button id="start">Начать анкетирование →</button><small>36 вопросов · Ориентировочно 12–18 минут · Без регистрации</small></div></div>`;
const offer = `<h1>Анкета заполнена</h1><p>В таблицу сохранятся выбранные варианты и числовые ответы. Развёрнутые ответы отправь Марии в WhatsApp, а затем переходи за подарком.</p><form id="offer"><p class="error" role="alert"></p><div class="actions"><button type="button" class="secondary" id="back">← Назад</button>${button('Получить подарок →')}</div></form>`;
const gift = `<h1>Благодарю за твою искренность ♥️</h1>
<p>Мне важно создавать контент и образовательные продукты, которые действительно помогают бьюти-мастерам развиваться, влиять на свой доход и повышать качество своей жизни</p><p>Подарок ждёт тебя в моём Telegram-канале.</p>
<div class="gift"><p class="kicker">DECEMBER PLAN</p><h2>3 шага, чтобы заполнить декабрь</h2><p>Мои личные рекомендации и два готовых текста рассылок, которые ты можешь внедрить в работу уже сегодня</p>
<div class="timeline">${['Постоянные клиенты','Новые клиенты','Контент и охваты'].map((x,i)=>`<div>${dot(i+1)}<span>${x}</span></div>`).join('')}</div></div>
<div class="stack"><a class="button" id="telegram" href="https://t.me/+QAZjvHyOL3RkYTcy" target="_blank" rel="noopener noreferrer">Перейти в Telegram за подарком →</a></div><p style="margin-top:28px">С заботой о твоём развитии, Мария Ви ♥️</p>`;
function go(screen,id) {
  state.screen=screen;state.question=id;save();render(true);
}
function options(q,a) {
  const multi=q.type==='multi';
  return q.options.map((x,i)=>{
    const pct=q.type==='percent' && x.match(/^(\d+)%\s*(?:—\s*)?(.*)$/);
    const label=pct?`<span class="percent"><b>${pct[1]}%</b><span>${esc(pct[2])}<span class="scale"><i style="width:${pct[1]}%"></i></span></span></span>`:esc(x);
    return `<label class="option"><input type="${multi?'checkbox':'radio'}" name="answer" value="${i}" ${(multi?a?.includes(i):a===i)?'checked':''}>${label}</label>`;
  }).join('');
}
function renderQuestion() {
  const path=route(questions,state.answers);
  const position=path.findIndex(q=>q.id===state.question);
  if(position<0) return go('question',path[0].id);
  const q=path[position], a=state.answers[q.id];
  const other=q.options.findIndex(x=>x==='Другое');
  const percent=Number.isInteger(a)?a:null;
  const control = q.type==='text'? `<label class="field"><small>Можно пропустить. Свободный текст останется в браузере. ${caption}</small><textarea name="free" aria-label="Твой ответ" maxlength="2000">${esc(a)}</textarea></label>`
    : q.type==='money'? `<label class="field">Сумма в рублях<input type="number" inputmode="numeric" name="amount" min="1" max="1000000000" step="1" value="${typeof a==='number'?a:''}"></label><label class="option"><input type="checkbox" name="noGoal" ${a==='none'?'checked':''}>Не ставила финансовую цель</label>`
    : q.type==='scale'? `<div class="big" id="scale-value">${percent===null?'Выбери процент':percent+'%'}</div><input name="scale" type="range" min="0" max="100" step="10" value="${percent??50}" aria-label="Уверенность в процентах"><div class="meta small"><span>0% — совсем не уверена</span><span>100% — полностью уверена</span></div><button type="button" class="secondary" id="confirm-scale">Выбрать показанное значение</button>`
    : `<fieldset class="options" aria-labelledby="question-title">${options(q,a)}</fieldset>`;
  viewport.innerHTML=`<div class="meta"><span class="kicker" style="margin:0">${esc(q.block)}</span><span class="small">${position+1} / ${path.length}</span></div><div class="line" role="progressbar" aria-label="Прогресс" aria-valuenow="${position+1}" aria-valuemin="0" aria-valuemax="${path.length}"><span style="width:${100*(position+1)/path.length}%"></span></div>
  <div class="meta">${dot(q.id)}</div><h1 id="question-title" style="font-size:clamp(22px,4vw,27px)">${esc(q.title)}</h1>${q.type==='multi'?'<p class="small">Можно выбрать несколько вариантов</p>':''}
  <form>${control}${other>=0?`<label class="field" id="other-row">Уточни свой ответ <small>${caption}</small><input type="text" name="other" maxlength="300" value="${esc(state.other[q.id])}"></label>`:''}<p class="error" role="alert"></p><div class="actions"><button type="button" class="secondary" id="back">← Назад</button>${button('Далее →')}</div></form>`;
  const form=viewport.querySelector('form');
  const updateOther=()=>{if(other>=0)form.querySelector('#other-row').style.display=form.querySelector(`input[name=answer][value="${other}"]:checked`)?'grid':'none'};
  function pickScale() {state.answers[q.id]=Number(form.scale.value);form.querySelector('#scale-value').textContent=state.answers[q.id]+'%';save()}
  form.addEventListener('input',e=>{
    if(q.type==='money') {
      if(e.target.name==='amount') form.noGoal.checked=false;
      form.amount.disabled=form.noGoal.checked;
      state.answers[q.id]=form.noGoal.checked?'none':form.amount.valueAsNumber || null;
    } else if(q.type==='scale') pickScale();
    else if(q.type==='text') state.answers[q.id]=form.free.value;
    else if(q.type==='multi') state.answers[q.id]=[...form.querySelectorAll('input[name=answer]:checked')].map(e=>Number(e.value));
    else state.answers[q.id]=Number(form.querySelector('input[name=answer]:checked')?.value ?? -1);
    if(form.other)state.other[q.id]=form.other.value;
    updateOther();save();
  });
  form.querySelector('#confirm-scale')?.addEventListener('click',pickScale);
  if(q.type==='money')form.amount.disabled=form.noGoal.checked;
  updateOther();
  form.onsubmit=e=>{
    e.preventDefault();
    const answer=state.answers[q.id];
    const valid=q.type==='text'||(q.type==='multi'?answer?.length:q.type==='money'?answer==='none'||Number.isInteger(answer)&&answer>0:Number.isInteger(answer)&&answer>=0);
    if(!valid){form.querySelector('.error').textContent='Выбери ответ, чтобы продолжить.';return}
    const actual=route(questions,state.answers);
    const next=actual[actual.findIndex(t=>t.id===q.id)+1];
    if(next)go('question',next.id);else go('offer');
  };
  form.querySelector('#back').onclick=()=>position?go('question',path[position-1].id):go('intro');
}

function showWrittenAnswers() {
  const lines=questions.flatMap(q=>{
    const value=q.type==='text'?state.answers?.[q.id]:state.other?.[q.id];
    return typeof value==='string' && value.trim() ? [q.title+'\n'+value.trim()] : [];
  });
  const box=document.createElement('section');
  box.className='gift';
  box.innerHTML='<h2>Развёрнутые ответы</h2><p>Скопируй ответы, открой WhatsApp Марии и вставь текст в чат. После отправки вернись в эту вкладку.</p>';
  if(lines.length){
    const details=document.createElement('details');
    details.innerHTML='<summary>Показать мои ответы</summary><label class="field">Мои ответы<textarea readonly></textarea></label><div class="actions"><button type="button" class="secondary">Скопировать мои ответы</button><a class="button secondary" href="https://wa.me/79241770390" target="_blank" rel="noopener noreferrer">Открыть WhatsApp Марии →</a></div><p class="small" role="status"></p>';
    details.open=true;
    const field=details.querySelector('textarea');
    field.value=lines.join('\n\n');
    details.querySelector('button').onclick=async()=>{
      try{await navigator.clipboard.writeText(field.value);details.querySelector('[role=status]').textContent='Ответы скопированы.';}
      catch{field.focus();field.select();details.querySelector('[role=status]').textContent='Скопируй выделенный текст через меню телефона.';}
    };
    box.append(details);
  } else {
    const p=document.createElement('p');
    p.className='small';
    p.textContent='В этом браузере нет сохранённого развёрнутого текста. Если ты заполняла анкету в другом браузере, открой ссылку там.';
    box.append(p);
  }
  viewport.append(box);
  return lines.length>0;
}

function render(track=false) {
  if(state.screen==='intro'){
    viewport.innerHTML=intro;
    viewport.querySelector('#start').onclick=()=>{go('question',1)};
  } else if(state.screen==='question'){
    renderQuestion();
  } else if(state.screen==='offer'){
    viewport.innerHTML=offer;
    const hasWrittenAnswers=showWrittenAnswers();
    const form=viewport.querySelector('form');
    form.before(viewport.lastElementChild);
    if(hasWrittenAnswers){
      form.querySelector('.actions').insertAdjacentHTML('beforebegin','<label class="option"><input type="checkbox" required>Я отправила развёрнутые ответы Марии в WhatsApp</label>');
    }
    form.querySelector('#back').onclick=()=>go('question',route(questions,state.answers).at(-1).id);
    form.onsubmit=e=>{
      e.preventDefault();
      if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)){
        form.querySelector('.error').textContent='Отправка пока не подключена. Черновик сохранён.';
        return;
      }
      const answers=Object.fromEntries(route(questions,state.answers)
        .filter(q=>q.type!=='text')
        .map(q=>[q.id,state.answers[q.id]]));
      const input=document.createElement('input');
      input.type='hidden';input.name='payload';
      input.value=JSON.stringify({id:state.id,answers});
      form.append(input);form.method='post';form.action=endpoint;form.submit();
    };
  } else {
    viewport.innerHTML=gift;
    showWrittenAnswers();
  }
  if(track){window.scrollTo(0,0);const h=viewport.querySelector('h1');h?.setAttribute('tabindex','-1');h?.focus({preventScroll:true})}
}
if(query.get('saved')===state.id && state.screen==='offer'){
  state.screen='gift';save();
  history.replaceState(null,'',location.pathname);
}
render();
