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
  // Deck positions changed in v4. Leave previous sessions under their original key.
  const storageKey = 'amaibear.you-and-me.v4';
  const today = () => new Date().toLocaleDateString('sv-SE');
  const deckOf = level => decks.find(d=>d.level===level);
  let cards, deck, state, opener, retryAction, busy = false, current = null;
  let request, turn=0;
  const words = Intl.Segmenter && new Intl.Segmenter('zh-TW', {granularity:'word'});
  // Keep short phrases together when the browser splits them into individual characters.
  const phrases = /(「[^」]+」|一不留神|下課那十分鐘|哪一小段|哪張貼圖|哪句話|第一個念頭|拿起手機|熟悉的聲音|你最愛|哪部卡通|各忙各的|什麼事|很愛做的事|剛認識你的人|學來了|什麼樣的[人店]|捨不得丟|再上一堂課|回學校|哪位老師|哪段故事|什麼話|打從心底|讓你|你願意|當時的自己|重新開始|繼續走下去|讓自己|對自己|小習慣|自己的哪個|重要的人|今天的自己|你平常|表達愛)/u;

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
    request ??= fetch('cards.json?v=4').then(r=>{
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
  // Reuse the gallery labels everywhere, keeping the saved deck IDs unchanged.
  decks.forEach((d,i)=>{
    const button = $(`.collection [data-play="${d.level}"]`);
    const label = button.querySelector('.deck-label');
    d.title = label.textContent;
    d.label = ()=>label.cloneNode(true);
    button.setAttribute('aria-label',d.title);
    $('#nav .deck-list').append(i?' / ':'',d.label());
    $('#how .deck-list').append(i?'、':'',d.label());
    const choice = document.createElement('button');
    choice.className = 'deck-choice '+d.art;
    choice.dataset.level = d.level;
    choice.setAttribute('aria-label',d.title);
    choice.append(d.label());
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
    if (left) status.replaceChildren(deck.label(),`　·　剩 ${left} 張，共 ${deck.ids.length} 張`);
    else if (next) status.replaceChildren(deck.label(),' 聊完了，換一疊或重新洗牌');
    else status.textContent = '四疊都聊完了，謝謝你聽我說。';
    const action = left ? (current===null?'抽一張':'下一張') : (next?'換一疊':'回首頁');
    $('#draw span').textContent = action;
    const target = left ? deck : next;
    draw.setAttribute('aria-label',target ? `${action}，${target.title}` : action);
  }
  function renderQuestion(question, q) {
    question.replaceChildren();
    // Wrap at a pause first, then balance longer clauses without changing the source text.
    for (const clause of q.match(/[^，]+，?/gu) || []) {
      const line = document.createElement('span');
      line.className = 'clause';
      question.append(line);
      if (!words) {
        line.textContent = clause;
        continue;
      }
      const addWord = text => {
        const span = document.createElement('span');
        span.textContent = text;
        line.append(span);
      };
      clause.split(phrases).forEach((part,i)=>{
        if (i%2) addWord(part);
        else for (const {segment} of words.segment(part)) addWord(segment);
      });
    }
  }
  function face(id) {
    current = id;
    const q = cards[id]?.q || '';
    const question = $('#question');
    renderQuestion(question,q);
    question.className = q.length>24 ? 'long' : q.length<=14 ? 'short' : '';
    $('#level').replaceChildren(deck.label());
    pack.classList.toggle('shown',!!q);
    paper.setAttribute('aria-hidden',String(!q));
    cover.setAttribute('aria-hidden',String(!!q));
  }
  function select(selected, id = null) {
    deck = selected;
    state.level = deck.level;
    cover.setAttribute('aria-label',`抽一張，${deck.title}`);
    $('#shuffle').setAttribute('aria-label',`重新洗牌，${deck.title}`);
    save();
    pack.className = 'pack '+deck.art;
    if (id===null && !remaining().length) id = [...state.used].reverse().find(i=>cards[i].level===deck.level);
    face(id);
    update();
    if (!reduced.matches) {
      pack.animate([
        {transform:'translate3d(0,3%,-50px) rotateY(-14deg) rotateZ(-4deg)',opacity:.3},
        {transform:'none'}
      ],{duration:520,easing:'cubic-bezier(.24,.62,.28,1)'});
    }
  }

  // Keep the type as real text on the reverse face, even while rotating the solid.
  async function move(element,frames,ms,easing='cubic-bezier(.33,0,.22,1)',delay=0) {
    if (reduced.matches) return;
    const animation = element.animate(frames,{duration:ms,easing,delay,fill:'backwards'});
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
        {transform:'translate3d(-12%,-2%,18px) rotateZ(-4deg) rotateY(208deg)',opacity:0}
      ],340,'ease-in-out');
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
    // Let the question appear as the paper settles, on every draw.
    await Promise.all([
      move(card,[
        {transform:'translate3d(0,0,1px) rotateY(0) rotateZ(-3deg)'},
        {transform:'translate3d(2%,-3%,56px) rotateY(90deg) rotateZ(-1deg)',offset:.5},
        {transform:'translate3d(0,0,0) rotateY(180deg) rotateZ(0)'}
      ],860,'ease-in-out'),
      move($('#question'),[
        {opacity:0,transform:'translateY(.22em)'},
        {opacity:1,transform:'none'}
      ],560,'ease-out',490)
    ]);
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
    $('#reset-text').replaceChildren('「',deck.label(),'」會從頭開始抽。其他牌疊的進度和今天聊過的紀錄都會保留。');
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
      const prompt = document.createElement('span');
      renderQuestion(prompt,cards[id].q);
      btn.append(info.label(),prompt);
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
