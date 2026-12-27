(() => {
  const $ = selector => document.querySelector(selector);
  const home = $('#home'), play = $('#play'), pack = $('.pack'), card = $('.card');
  const cover = $('.cover'), paper = $('.paper'), draw = $('#draw'), expand = $('#expand');
  const journal = $('#journal'), reset = $('#reset'), nav = $('#nav');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const decks = [
    {level:'I', art:'sun'},
    {level:'II', art:'crane'},
    {level:'III', art:'whale'},
    {level:'IV', art:'moon'}
  ];
  const storageKey = 'amaibear.you-and-me.v2';
  const today = () => new Date().toLocaleDateString('sv-SE');
  const deckOf = level => decks.find(d=>d.level===level);
  const ruleOf = q => /^(每|大家|請大家|選一位)/u.test(q) ? '全部人一起回答' : '抽卡的人先答';
  let cards, deck, state, opener, retryAction, busy = false, current = null;
  let request, turn=0;
  const words = Intl.Segmenter && new Intl.Segmenter('zh-TW', {granularity:'word'});
  // Keep short phrases together when the browser splits them into individual characters.
  const phrases = /(一響起|一飄過來|一聊起來|貼圖|道別|抽卡人|在場的人|叫你|能舉個|選了哪家店|那次|幫什麼忙|哪件事|哪一點|再聚|說完|「被照亮」)/u;

  function restore() {
    let raw;
    try { raw = JSON.parse(localStorage.getItem(storageKey)) } catch {}
    const clean = ids => Array.isArray(ids) ? ids.filter(i=>Number.isInteger(i) && cards[i]) : [];
    state = {
      day:today(),
      history:raw?.day===today() ? clean(raw.history) : [],
      used:[...new Set(clean(raw?.used))],
      level:deckOf(raw?.level)?.level ?? decks[0].level
    };
  }
  window.addEventListener('storage',e=>{
    if (e.key!==storageKey || !state) return;
    restore();
    if (!play.hidden) update();
  });
  function checkDay() {
    if (state.day !== today()) {
      state.day = today();
      state.history = [];
    }
  }
  function save() {
    checkDay();
    try { localStorage.setItem(storageKey,JSON.stringify(state)) } catch {}
  }
  function load() {
    request ??= fetch('cards.json').then(r=>{
      if (!r.ok) throw new Error();
      return r.json();
    }).then(data=>{
      if (!Array.isArray(data) || !data.length || !data.every(c=>deckOf(c.level) && typeof c.q==='string')) throw new Error();
      cards = data;
      decks.forEach(d=>d.ids=cards.flatMap((c,i)=>c.level===d.level?[i]:[]));
      restore();
    }).catch(()=>{request = null});
    return request;
  }
  async function ready(action) {
    if (!cards) await load();
    if (cards) action();
    else {
      retryAction = action;
      if (!$('#problem').open) showModal($('#problem'));
    }
  }
  $('#retry').onclick = ()=>{ $('#problem').close();ready(retryAction) };
  load();

  function menu(open) {
    nav.classList.toggle('open',open);
    $('#menu').setAttribute('aria-expanded',String(open));
  }
  $('#menu').onclick = ()=>menu(!nav.classList.contains('open'));
  document.addEventListener('click',e=>{if (!e.target.closest('#menu')) menu(false)});
  function lock() {
    document.documentElement.classList.toggle('locked',!play.hidden || !!$('dialog[open]'));
  }
  function openPlay(level, id) {
    if (!play.hidden && busy) return;
    if (play.hidden) {
      opener = document.activeElement;
      home.inert = true;
      play.hidden = false;
      lock();
    }
    select(deckOf(level || state.level),id);
    draw.focus({preventScroll:true});
  }
  function leave() {
    if (isExpanded()) { display(false);return }
    turn++;
    busy = false;
    pack.getAnimations({subtree:true}).forEach(a=>a.cancel());
    play.hidden = true;
    home.inert = false;
    lock();
    opener?.focus({preventScroll:true});
  }
  document.querySelectorAll('[data-play]').forEach(b=>{
    b.addEventListener('click',()=>ready(()=>openPlay(b.dataset.play)));
  });
  $('#leave').onclick = leave;
  decks.forEach(d=>{
    const choice = document.createElement('button');
    choice.className = 'deck-choice '+d.art;
    choice.dataset.level = d.level;
    choice.textContent = d.level;
    choice.onclick = ()=>{if (!busy && deck!==d) select(d)};
    $('.choices').append(choice);
    d.choice = choice;
  });

  function remaining() { return deck.ids.filter(i=>!state.used.includes(i)) }
  function nextDeck() {
    const start = decks.indexOf(deck)+1;
    return decks.slice(start).concat(decks.slice(0,start)).find(d=>d.ids.some(i=>!state.used.includes(i)));
  }
  function update() {
    const left = remaining().length;
    for (const d of decks) {
      d.choice.setAttribute('aria-pressed',d===deck?'true':'false');
      d.choice.disabled = busy;
    }
    pack.classList.toggle('turning',busy);
    draw.disabled = busy;
    cover.disabled = busy || current!==null;
    $('#shuffle').disabled = busy;
    expand.disabled = busy || current===null;
    $('#history').disabled = busy;
    const next = left ? null : nextDeck();
    const status = $('#status');
    if (left) {
      const label = document.createElement('span');
      label.className = 'numerals';
      label.textContent = deck.level;
      status.replaceChildren(label,`　·　剩 ${left} 張，共 ${deck.ids.length} 張`);
    } else status.textContent = next ? '這疊聊完了，換一疊或重新洗牌' : '四疊都聊完了，謝謝你聽我說。';
    $('#draw span').textContent = left ? (current===null?'抽一張':'下一張') : (next?'換一疊':'回首頁');
  }
  function face(id) {
    current = id;
    const q = cards[id]?.q || '';
    const question = $('#question');
    question.replaceChildren();
    // Preserve exact source text, but avoid cutting multi-character words between lines.
    if (words) {
      const addWord = text => {
        const span = document.createElement('span');
        span.textContent = text;
        question.append(span);
      };
      q.split(phrases).forEach((part,i)=>{
        if (i%2) addWord(part);
        else for (const {segment} of words.segment(part)) addWord(segment);
      });
    } else question.textContent = q;
    question.className = q.length>24 ? 'long' : q.length<=14 ? 'short' : '';
    $('#level').textContent = deck.level;
    $('#rule').textContent = q ? ruleOf(q) : '';
    pack.classList.toggle('shown',!!q);
    paper.setAttribute('aria-hidden',String(!q));
    cover.setAttribute('aria-hidden',String(!!q));
  }
  function select(selected, id = null) {
    deck = selected;
    state.level = deck.level;
    save();
    pack.className = 'pack '+deck.art;
    if (id===null && !remaining().length) id = [...state.used].reverse().find(i=>cards[i].level===deck.level);
    face(id);
    update();
    if (!reduced.matches) {
      pack.animate([
        {transform:'translate3d(0,7%,-115px) rotateY(-28deg) rotateZ(-7deg)',opacity:.3},
        {transform:'translate3d(0,-1%,10px) rotateY(3deg) rotateZ(1deg)',offset:.74},
        {transform:'none'}
      ],{duration:520,easing:'cubic-bezier(.24,.62,.28,1)'});
    }
  }

  // Keep the type as real text on the reverse face, even while rotating the solid.
  async function move(element,frames,ms,easing='cubic-bezier(.33,0,.22,1)') {
    if (reduced.matches) return;
    const animation = element.animate(frames,{duration:ms,easing});
    try { await animation.finished } catch {}
  }
  async function drawOne() {
    if (busy) return;
    if (!remaining().length) {
      const next = nextDeck();
      return next ? select(next) : leave();
    }
    const active = ++turn;
    busy = true;
    update();
    if (current!==null) {
      await move(card,[
        {transform:'rotateY(180deg)'},
        {transform:'translate3d(-32%,-6%,76px) rotateZ(-10deg) rotateY(220deg)',offset:.6},
        {transform:'translate3d(-66%,1%,15px) rotateZ(-14deg) rotateY(268deg)',opacity:0}
      ],330);
    }
    if (turn!==active) return;
    const pool = remaining();
    if (!pool.length) {
      busy = false;
      update();
      return;
    }
    const id = pool[Math.floor(Math.random()*pool.length)];
    checkDay();
    state.level = deck.level;
    state.history.push(id);
    state.used.push(id);
    save();
    face(id);
    await move(card,[
      {transform:'translate3d(0,0,1px) rotateY(0) rotateZ(-3deg)'},
      {transform:'translate3d(8%,-7%,105px) rotateX(8deg) rotateY(28deg) rotateZ(6deg)',offset:.29},
      {transform:'translate3d(4%,-5%,128px) rotateX(-6deg) rotateY(114deg) rotateZ(-3deg)',offset:.56},
      {transform:'translate3d(-1%,1%,6px) rotateY(185deg) rotateZ(.8deg)',offset:.86},
      {transform:'rotateY(180deg)'}
    ],780,'cubic-bezier(.3,.08,.2,1)');
    if (turn!==active) return;
    busy = false;
    update();
    if (!play.hidden && document.activeElement===document.body) draw.focus({preventScroll:true});
  }
  draw.onclick = cover.onclick = drawOne;

  function showModal(dialog) {
    dialog.showModal();
    lock();
  }
  function askShuffle() {
    $('#reset-text').textContent = `「${deck.level}」會從頭開始抽。其他牌疊的進度和今天聊過的紀錄都會保留。`;
    showModal(reset);
  }
  $('#shuffle').onclick = askShuffle;
  $('#cancel').onclick = ()=>reset.close();
  $('#confirm-shuffle').onclick = async ()=>{
    reset.close();
    const active = ++turn;
    busy = true;
    state.used = state.used.filter(i=>cards[i].level!==deck.level);
    save();
    face(null);
    update();
    await Promise.all([...document.querySelectorAll('.stock i'),card].map((piece,i)=>{
      const sign = i%2 ? 1 : -1;
      return move(piece,[
        {transform:'none'},
        {transform:`translate3d(${sign*26}%, -4%, ${24*i}px) rotateZ(${sign*14}deg) rotateY(12deg)`,offset:.34},
        {transform:`translate3d(${sign*-12}%, 2%, 8px) rotateZ(${sign*-7}deg)`,offset:.7},
        {transform:getComputedStyle(piece).transform}
      ],540+i*82);
    }));
    if (turn!==active) return;
    busy = false;
    update();
    draw.focus({preventScroll:true});
  };

  function history() {
    checkDay();
    const list = $('#history-list');
    list.replaceChildren();
    if (!state.history.length) {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = '今天還沒抽卡。';
      const start = document.createElement('button');
      start.textContent = '開始抽卡';
      start.onclick = ()=>{journal.close();openPlay()};
      empty.append(start);
      list.append(empty);
    }
    for (const id of [...state.history].reverse()) {
      const item = document.createElement('li'), btn = document.createElement('button');
      const info = deckOf(cards[id].level);
      item.className = 'history-item '+info.art;
      const name = document.createElement('small');
      name.textContent = info.level;
      btn.append(name,cards[id].q);
      btn.onclick = ()=>{journal.close();openPlay(info.level,id)};
      item.append(btn);
      list.append(item);
    }
    showModal(journal);
    list.scrollTop=0;
  }
  document.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>ready(history));
  $('#close-history').onclick = ()=>journal.close();
  document.querySelectorAll('dialog').forEach(d=>{
    d.addEventListener('close',lock);
    d.onclick = e=>{
      if (e.target!==d || e.detail===0) return;
      const r = d.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) d.close();
    };
  });

  const isExpanded = ()=>play.classList.contains('expanded');
  function display(on) {
    play.classList.toggle('expanded',on);
    $('#expand span').textContent = on ? '結束展示' : '全螢幕展示';
    $('#expand use').setAttribute('href',on?'#ico-reduce':'#ico-expand');
    if (on && document.fullscreenEnabled) play.requestFullscreen().catch(()=>{});
    if (!on && document.fullscreenElement===play) document.exitFullscreen().catch(()=>{});
  }
  expand.onclick = ()=>display(!isExpanded());
  document.addEventListener('fullscreenchange',()=>{
    if (!document.fullscreenElement && isExpanded()) display(false);
  });
  document.addEventListener('keydown',e=>{
    if (e.key!=='Escape' || $('dialog[open]')) return;
    if (!play.hidden) leave();
    else menu(false);
  });
  for (let i=0;i<17;i++) {
    const wave = document.createElementNS('http://www.w3.org/2000/svg','path');
    wave.setAttribute('d',`M -8 ${8+i*3} C 75 ${-6+i*5}, 130 ${78-i*1.6}, 220 ${26+i*2.9} S 340 ${35+i*2}, 360 22`);
    $('#waves').append(wave);
  }
})();
