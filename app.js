// AUD言語化ドリル アプリロジック
// (仕訳反射ドリルと同じ設計・同じFSRSエンジンを、判断根拠の言語化用に組み替えたもの)
(function(){
  "use strict";

  const STORAGE_KEY = "audVerbalDrillProgressV1";
  const CATFILTER_KEY = "audVerbalDrillCatFilterV1";
  const RATING_TO_GRADE = { bad: 1, mid: 2, good: 3 }; // FSRS: 1=Again 2=Hard 3=Good
  const MASTERED_STABILITY_DAYS = 21; // 安定度21日以上(3週間放置しても9割思い出せる)を「定着」とみなす

  // ローカル日付基準(toISOStringはUTCになりJSTでは日付がずれるため使わない)
  const localDateStr = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth()+1).padStart(2,"0");
    const day = String(d.getDate()).padStart(2,"0");
    return `${y}-${m}-${day}`;
  };
  const todayStr = () => localDateStr(new Date());
  const addDays = (dateStr, n) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + n);
    return localDateStr(dt);
  };
  const daysBetween = (fromStr, toStr) => {
    const [fy, fm, fd] = fromStr.split("-").map(Number);
    const [ty, tm, td] = toStr.split("-").map(Number);
    const a = new Date(fy, fm - 1, fd);
    const b = new Date(ty, tm - 1, td);
    return Math.round((b - a) / 86400000);
  };

  function loadProgress(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    }catch(e){ return {}; }
  }
  function saveProgress(p){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  }
  function loadCatFilter(){
    try{
      const raw = localStorage.getItem(CATFILTER_KEY);
      return raw ? JSON.parse(raw) : CATEGORIES.map(c=>c.id);
    }catch(e){ return CATEGORIES.map(c=>c.id); }
  }
  function saveCatFilter(arr){
    localStorage.setItem(CATFILTER_KEY, JSON.stringify(arr));
  }

  let progress = loadProgress();
  let activeCats = new Set(loadCatFilter());

  function recordFor(id){
    return progress[id] || null;
  }

  function isDue(id){
    const r = recordFor(id);
    return !r || r.due <= todayStr();
  }

  function applyRating(id, rating){
    // rating: 'bad' | 'mid' | 'good'
    const g = RATING_TO_GRADE[rating];
    const r = recordFor(id);
    const memory = r ? { difficulty: r.difficulty, stability: r.stability } : null;
    const elapsedDays = r ? Math.max(0, daysBetween(r.lastReview || r.due, todayStr())) : 0;
    const { difficulty, stability } = window.FSRS.nextState(memory, elapsedDays, g);
    const interval = window.FSRS.nextIntervalDays(stability);
    progress[id] = {
      difficulty, stability,
      due: addDays(todayStr(), interval),
      lastReview: todayStr(),
      reps: (r ? r.reps : 0) + 1,
      lastGrade: g,
    };
    saveProgress(progress);
    syncReview(id, g, interval);
  }

  function currentSnapshot(){
    const all = QUESTIONS;
    return {
      total: all.length,
      started: all.filter(q => progress[q.id]).length,
      mastered: all.filter(q => progress[q.id] && progress[q.id].stability >= MASTERED_STABILITY_DAYS).length,
      due: all.filter(q => progress[q.id] && isDue(q.id)).length,
      weak: all.filter(q => progress[q.id] && (progress[q.id].lastGrade === 1 || progress[q.id].lastGrade === 2)).length,
    };
  }

  function syncReview(id, grade, intervalDays){
    if(!window.DrillSync) return;
    const q = QUESTIONS.find(item => item.id === id);
    window.DrillSync.enqueue({
      action: "review",
      tool: "aud-verbal",
      questionId: id,
      theme: q ? q.theme : "",
      grade,
      intervalDays,
      snapshot: currentSnapshot(),
    });
  }

  function syncSession(kind, extra){
    if(!window.DrillSync) return;
    window.DrillSync.enqueue({
      action: "session",
      tool: "aud-verbal",
      kind,
      snapshot: currentSnapshot(),
      ...(extra || {}),
    });
  }

  function currentName(){
    const ident = window.DrillSync && window.DrillSync.identity();
    if(!ident || !ident.name || ident.name === "未設定") return "";
    return ident.name;
  }

  function requireLogin(next){
    if(currentName()){ next(); return; }
    renderLogin();
  }

  async function signIn(name){
    const uname = String(name || "").trim();
    if(!uname) return { ok: false, error: "empty" };
    if(!window.DrillSync){
      return { ok: false, error: "missing" };
    }
    try{
      const data = await window.DrillSync.hello(uname);
      if(data && data.ok) return data;
    }catch(e){}
    window.DrillSync.setIdentity({ name: uname, deviceId: window.DrillSync.deviceId() });
    return { ok: true, name: uname, offline: true };
  }

  function renderLogin(msg){
    $app.innerHTML = `
      <main class="login-page">
        <img class="mascot-hero" src="mascot-welcome.png" alt="" width="140" height="140">
        <div class="eyebrow">USCPA · AUD</div>
        <h1>言語化ドリル</h1>
        <p class="login-lead">名前を入れて始めてください。パスワードは不要です。</p>
        <label class="ident-label" for="loginName">名前</label>
        <input class="ident-input name" id="loginName" maxlength="20" autocomplete="name" placeholder="例: たいし">
        <p class="ident-msg" id="loginMsg">${msg || ""}</p>
        <button class="btn" id="loginBtn">この名前ではじめる</button>
      </main>
    `;
    const input = document.getElementById("loginName");
    input.focus();
    const submit = async ()=>{
      const name = input.value;
      const box = document.getElementById("loginMsg");
      if(!String(name || "").trim()){
        box.textContent = "名前を入力してください";
        return;
      }
      box.textContent = "入っています...";
      document.getElementById("loginBtn").disabled = true;
      const data = await signIn(name);
      if(!data.ok){
        box.textContent = "入れませんでした。もう一度試してください。";
        document.getElementById("loginBtn").disabled = false;
        return;
      }
      if(window.DrillSync) window.DrillSync.flush();
      renderHome();
    };
    document.getElementById("loginBtn").addEventListener("click", submit);
    input.addEventListener("keydown", (e)=>{
      if(e.key === "Enter") submit();
    });
  }

  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function filteredQuestions(){
    return QUESTIONS.filter(q => activeCats.has(q.category));
  }

  function dueQuestions(){
    return filteredQuestions().filter(q => isDue(q.id));
  }

  function masteredCount(){
    return filteredQuestions().filter(q => {
      const r = recordFor(q.id);
      return r && r.stability >= MASTERED_STABILITY_DAYS;
    }).length;
  }

  function newCount(){
    return filteredQuestions().filter(q => !progress[q.id]).length;
  }

  // 直近の評価が「わからなかった」(Again)または「あやふや」(Hard)だった問題を「苦手」として抽出する
  function weakQuestions(){
    return filteredQuestions().filter(q => {
      const r = recordFor(q.id);
      return r && (r.lastGrade === 1 || r.lastGrade === 2);
    });
  }

  // ---------------- render: home ----------------
  const $app = document.getElementById("app");

  function catLabel(id){
    const c = CATEGORIES.find(c=>c.id===id);
    return c ? c.label : id;
  }

  function kindLabel(kind){
    if(kind === "definition") return "定義";
    if(kind === "why") return "背景";
    return "意味";
  }

  // -------- ラインアイコン(絵文字は使わない) --------
  const ICONS = {
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h11M8 12h11M8 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg>`,
    empty: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h5"/></svg>`,
  };

  function renderHome(){
    const due = dueQuestions();
    const weak = weakQuestions();
    const total = filteredQuestions().length;
    const mastered = masteredCount();
    const pct = total ? Math.round((mastered/total)*100) : 0;

    const chips = CATEGORIES.map(c => {
      const cnt = QUESTIONS.filter(q=>q.category===c.id).length;
      const on = activeCats.has(c.id);
      return `<div class="chip ${on?'active':''}" data-cat="${c.id}">${c.label} <span style="opacity:.7">${cnt}</span></div>`;
    }).join("");

    $app.innerHTML = `
      <header class="topbar">
        <div class="topbar-row">
          <div>
            <div class="eyebrow">USCPA · AUD</div>
            <h1>言語化ドリル</h1>
            <div class="sub">${currentName()}さん</div>
          </div>
          <img class="mascot-avatar" src="mascot-welcome.png" alt="" width="56" height="56">
        </div>
      </header>
      <main>
        <div class="stat-row">
          <div class="stat-box"><div class="num mono">${due.length}</div><div class="lbl">今日の復習</div></div>
          <div class="stat-box"><div class="num mono">${mastered}</div><div class="lbl">定着済み</div></div>
          <div class="stat-box"><div class="num mono">${pct}%</div><div class="lbl">習得率</div></div>
        </div>
        <div class="progress-bar"><div style="width:${pct}%"></div></div>

        <button class="btn" id="startDue" ${due.length===0 ? "disabled":""}>
          復習を始める(${due.length}問)
        </button>
        <div style="height:10px"></div>
        <button class="btn weak" id="startWeak" ${weak.length===0 ? "disabled":""}>
          苦手な問題だけ復習(${weak.length}問)
        </button>
        <div style="height:10px"></div>
        <button class="btn secondary" id="startAll">出題範囲を全部さらう</button>
        <p class="fsrs-note">復習間隔は「どれだけスムーズに言えたか」で伸び縮みします。できた問題は間隔が開き、あやふや・わからなかった問題は早めに戻ってきます。</p>
        <button class="btn ghost" id="logoutBtn" style="margin-top:14px">別の名前で入り直す</button>

        <div class="section-title">出題テーマ</div>
        <div class="chips">${chips}</div>
        <div style="font-size:12px; color:var(--ink-soft); margin-top:-4px;">
          対象問題数: ${total}問 / 新規未着手: ${newCount()}問
        </div>
      </main>
      ${renderTabbar("home")}
    `;

    $app.querySelectorAll(".chip").forEach(el=>{
      el.addEventListener("click", ()=>{
        const cat = el.dataset.cat;
        if(activeCats.has(cat)){
          if(activeCats.size>1) activeCats.delete(cat);
        } else {
          activeCats.add(cat);
        }
        saveCatFilter(Array.from(activeCats));
        renderHome();
      });
    });
    document.getElementById("startDue").addEventListener("click", ()=> startSession(dueQuestions()));
    document.getElementById("startWeak").addEventListener("click", ()=> startSession(weakQuestions()));
    document.getElementById("startAll").addEventListener("click", ()=> startSession(filteredQuestions()));
    document.getElementById("logoutBtn").addEventListener("click", ()=>{
      if(window.DrillSync) window.DrillSync.clearIdentity();
      renderLogin();
    });

    const t = document.getElementById("tabThemes");
    if(t) t.addEventListener("click", ()=> requireLogin(renderThemes));
    const h = document.getElementById("tabHome");
    if(h) h.addEventListener("click", ()=> requireLogin(renderHome));
  }

  // ---------------- render: session ----------------
  let sessionQueue = [];
  let sessionIdx = 0;
  let sessionResults = {bad:0, mid:0, good:0};
  let revealed = false;

  function startSession(list){
    if(list.length === 0) return;
    sessionQueue = shuffle(list);
    sessionIdx = 0;
    sessionResults = {bad:0, mid:0, good:0};
    syncSession("start", { planned: list.length });
    renderCard();
  }

  function renderCard(){
    revealed = false;
    if(sessionIdx >= sessionQueue.length){
      renderSummary();
      return;
    }
    const q = sessionQueue[sessionIdx];
    const pct = Math.round((sessionIdx/sessionQueue.length)*100);
    const next = previewIntervals(q.id);

    $app.innerHTML = `
      <header class="topbar">
        <h1>いまの一問</h1>
        <div class="sub">${catLabel(q.category)}</div>
      </header>
      <main>
        <div class="progress-line">
          <div class="count">${sessionIdx+1} / ${sessionQueue.length}</div>
          <div class="bar"><div style="width:${pct}%"></div></div>
        </div>
        <div class="card speech-card" id="cardBox">
          <div class="card-head">
            <div>
              <span class="theme-tag">${q.theme}</span>
              <span class="kind-tag ${q.kind || "meaning"}">${kindLabel(q.kind)}</span>
            </div>
            <img class="mascot-session" src="mascot-thinking.png" alt="" width="64" height="64">
          </div>
          <div class="qtext">${q.q}</div>
          <div class="hint">自分の言葉で声に出してよい。チェックの必須2つが言えれば「できた」。英語の固有名詞は後からでよい。このカードだけで完結します。</div>
          <div id="answerArea"></div>
          <button class="btn reveal-btn" id="revealBtn">模範解答を確認する</button>
        </div>
        <div class="rate-row hidden" id="rateRow">
          <button class="rate-btn bad" data-r="bad"><span class="mark">✕</span><small>わからなかった</small><span class="interval">${next.bad}</span></button>
          <button class="rate-btn mid" data-r="mid"><span class="mark">△</span><small>あやふや</small><span class="interval">${next.mid}</span></button>
          <button class="rate-btn good" data-r="good"><span class="mark">○</span><small>できた</small><span class="interval">${next.good}</span></button>
        </div>
      </main>
      <footer class="tabbar">
        <button id="quitBtn">${ICONS.back}終了して戻る</button>
      </footer>
    `;

    document.getElementById("revealBtn").addEventListener("click", ()=>{
      revealed = true;
      document.getElementById("answerArea").innerHTML = renderAnswer(q);
      document.getElementById("revealBtn").classList.add("hidden");
      document.getElementById("rateRow").classList.remove("hidden");
    });
    document.getElementById("quitBtn").addEventListener("click", ()=>{
      // 通勤中の学習は最後まで解き切らず途中で切り上げることが多いため、
      // 1問でも回答済みならその場でセッション終了扱いにしてフィードバック導線を出す。
      const answered = sessionResults.bad + sessionResults.mid + sessionResults.good;
      if(answered > 0) renderSummary();
      else renderHome();
    });

    $app.querySelectorAll(".rate-btn").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        if(!revealed) return;
        const r = btn.dataset.r;
        sessionResults[r]++;
        applyRating(q.id, r);
        sessionIdx++;
        renderCard();
      });
    });
  }

  function renderAnswer(q){
    const cps = (q.checkpoints || []).map(c => `
      <div class="cp-item"><span class="cp-box"></span><span class="cp-text">${c}</span></div>
    `).join("");
    return `
      <div class="answer">
        <div class="model-answer"><b>模範解答：</b>${q.answer}</div>
        ${cps ? `<div class="cp-box-wrap"><div class="cp-title">チェックポイント</div>${cps}</div>` : ""}
      </div>
    `;
  }

  function renderSummary(){
    const total = sessionResults.bad + sessionResults.mid + sessionResults.good;
    $app.innerHTML = `
      <header class="topbar">
        <h1>お疲れさまでした</h1>
      </header>
      <main>
        <div class="session-summary">
          <img class="mascot-hero" src="mascot-celebrate.png" alt="" width="140" height="140">
          <h2>${total}問クリア</h2>
          <p>言えた問題は間隔が開き、あやふやだった問題は早めに戻ってきます</p>
          <div class="summary-stats">
            <div><div class="n" style="color:var(--good)">${sessionResults.good}</div><div class="l">できた</div></div>
            <div><div class="n" style="color:var(--mid)">${sessionResults.mid}</div><div class="l">あやふや</div></div>
            <div><div class="n" style="color:var(--bad)">${sessionResults.bad}</div><div class="l">わからなかった</div></div>
          </div>
          <button class="btn" id="backHome">ホームに戻る</button>
        </div>
      </main>
    `;
    document.getElementById("backHome").addEventListener("click", renderHome);
    syncSession("end", {
      answered: total,
      good: sessionResults.good,
      mid: sessionResults.mid,
      bad: sessionResults.bad,
    });
  }

  function renderTabbar(active){
    return `
      <footer class="tabbar">
        <button class="${active==='home'?'active':''}" id="tabHome">${ICONS.home}ホーム</button>
        <button class="${active==='themes'?'active':''}" id="tabThemes">${ICONS.list}テーマ別</button>
      </footer>
    `;
  }

  function intervalLabel(n){
    if(n <= 0) return "今日";
    if(n === 1) return "明日";
    return `${n}日後`;
  }

  function dueLabel(dueStr){
    return intervalLabel(daysBetween(todayStr(), dueStr));
  }

  function previewIntervals(id){
    const r = recordFor(id);
    const memory = r ? { difficulty: r.difficulty, stability: r.stability } : null;
    const elapsedDays = r ? Math.max(0, daysBetween(r.lastReview || r.due, todayStr())) : 0;
    const out = {};
    Object.keys(RATING_TO_GRADE).forEach((key)=>{
      const { stability } = window.FSRS.nextState(memory, elapsedDays, RATING_TO_GRADE[key]);
      out[key] = intervalLabel(window.FSRS.nextIntervalDays(stability));
    });
    return out;
  }

  function renderThemes(){
    const rows = filteredQuestions().map(q=>{
      const r = recordFor(q.id);
      let label, stampClass, mark;
      if(!r){
        label = "未着手"; stampClass = "stamp-new"; mark = "・";
      } else if(r.lastGrade === 1){
        label = "苦手"; stampClass = "stamp-bad"; mark = "✕";
      } else if(r.stability >= MASTERED_STABILITY_DAYS){
        label = "定着"; stampClass = "stamp-good"; mark = "○";
      } else {
        label = "学習中"; stampClass = "stamp-mid"; mark = "△";
      }
      const dueInfo = r ? ` ・ 次回復習: ${dueLabel(r.due)}` : "";
      return `
        <div class="list-item">
          <div>
            <div class="l-main">No.${q.id} ${q.theme}</div>
            <div class="l-sub">${catLabel(q.category)} ・ ${label}${dueInfo}</div>
          </div>
          <div class="stamp ${stampClass}" aria-label="${label}">${mark}</div>
        </div>
      `;
    }).join("");

    $app.innerHTML = `
      <header class="topbar">
        <div class="eyebrow">USCPA · AUD</div>
        <h1>テーマ別 進捗一覧</h1>
        <div class="sub">全${filteredQuestions().length}問</div>
      </header>
      <main>
        ${rows || `<div class="empty-state"><img class="mascot-small" src="mascot-thinking.png" alt="" width="88" height="88"><p>テーマを選択してください</p></div>`}
      </main>
      ${renderTabbar("themes")}
    `;
    document.getElementById("tabHome").addEventListener("click", ()=> requireLogin(renderHome));
    document.getElementById("tabThemes").addEventListener("click", ()=> requireLogin(renderThemes));
  }

  // init
  requireLogin(renderHome);

  // register service worker for offline use
  if("serviceWorker" in navigator){
    window.addEventListener("load", ()=>{
      navigator.serviceWorker.register("sw.js").catch(()=>{});
    });
  }
})();
