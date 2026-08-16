(function(){
  "use strict";

  const PIN_KEY = "audVerbalDrillInstructorPinV1";
  const ALIAS_KEY = "audVerbalDrillAliasesV1";
  const $app = document.getElementById("app");
  const GRADE = { 1: "わからなかった", 2: "あやふや", 3: "できた" };

  function aliases(){
    try { return JSON.parse(localStorage.getItem(ALIAS_KEY) || "{}"); }
    catch(e){ return {}; }
  }
  function setAlias(id, name){
    const next = aliases();
    next[id] = name;
    localStorage.setItem(ALIAS_KEY, JSON.stringify(next));
  }
  function shortId(id){
    return String(id || "").replace(/-/g, "").slice(-4);
  }
  function displayName(l){
    const alias = aliases()[l.id];
    if(alias) return alias;
    if(l.display_name && l.display_name !== "未設定") return l.display_name;
    return "未設定 " + shortId(l.id);
  }

  function pin(){ return sessionStorage.getItem(PIN_KEY) || ""; }
  function setPin(v){ sessionStorage.setItem(PIN_KEY, v); }

  function formatWhen(iso){
    if(!iso) return "未使用";
    const d = new Date(iso);
    const diff = Math.round((Date.now() - d.getTime()) / 60000);
    if(diff < 1) return "たった今";
    if(diff < 60) return diff + "分前";
    if(diff < 1440) return Math.round(diff / 60) + "時間前";
    return d.toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  function renderLogin(msg){
    $app.innerHTML = `
      <header class="topbar">
        <div class="eyebrow">USCPA · AUD</div>
        <h1>講師用</h1>
        <div class="sub">言語化ドリルを使っている受講生の様子</div>
      </header>
      <main>
        <div class="card speech-card">
          <label class="ident-label" for="pin">講師PIN</label>
          <input class="ident-input" id="pin" type="password" maxlength="20" placeholder="PIN">
          <p class="ident-msg" id="msg">${msg || ""}</p>
          <button class="btn" id="enter">入る</button>
          <div style="height:10px"></div>
          <a class="btn secondary" href="./" style="text-decoration:none">受講生画面へ戻る</a>
        </div>
      </main>
    `;
    const input = document.getElementById("pin");
    input.focus();
    document.getElementById("enter").addEventListener("click", async ()=>{
      const value = input.value.trim();
      document.getElementById("msg").textContent = "確認しています...";
      try{
        const data = await window.DrillSync.overview(value);
        if(!data || !data.ok){
          document.getElementById("msg").textContent = "PINが違います";
          return;
        }
        setPin(value);
        loadBoard();
      }catch(e){
        document.getElementById("msg").textContent = "読み込めませんでした。instructor.sql を実行したか確認してください。";
      }
    });
    input.addEventListener("keydown", (e)=>{
      if(e.key === "Enter") document.getElementById("enter").click();
    });
  }

  async function loadBoard(){
    const [ov, roster] = await Promise.all([
      window.DrillSync.overview(pin()),
      window.DrillSync.rosterPublic(),
    ]);
    if(!ov || !ov.ok){
      renderLogin("再度PINを入力してください");
      return;
    }
    renderList(ov.learners || [], (roster && roster.students) || []);
  }

  function renderList(learners, students){
    const byName = {};
    (learners || []).forEach(l => {
      const key = l.display_name || "未設定";
      if(!byName[key]) byName[key] = [];
      byName[key].push(l);
    });

    const named = (students || []).map(s => {
      const matches = byName[s.name] || [];
      const best = matches.sort((a, b) => new Date(b.last_seen_at) - new Date(a.last_seen_at))[0] || null;
      return { name: s.name, token: s.token, learner: best };
    });
    const leftovers = (learners || []).filter(l => l.display_name === "未設定");

    const rowHtml = (name, learner, token) => {
      const pct = learner && learner.total ? Math.round((learner.mastered / learner.total) * 100) : 0;
      const meta = learner
        ? `最終 ${formatWhen(learner.last_seen_at)} · 今日 ${learner.today_count}問 · 着手 ${learner.started}/${learner.total} · 定着 ${learner.mastered}`
        : "まだ未使用";
      return `
        <button class="admin-row" data-id="${learner ? learner.id : ""}" data-name="${name}">
          <div class="who">${name}</div>
          <div class="meta">${meta}</div>
          <div class="bar"><div style="width:${pct}%"></div></div>
        </button>`;
    };

    const rows = named.map(s => rowHtml(s.name, s.learner, s.token)).join("");
    const extra = leftovers.map(l => rowHtml(displayName(l), l, "")).join("");

    $app.innerHTML = `
      <header class="topbar">
        <div class="eyebrow">USCPA · AUD</div>
        <h1>講師用</h1>
        <div class="sub">名簿 ${(students || []).length}人 · 今日動かした人 ${(learners || []).filter(l => l.today_count > 0).length}人</div>
      </header>
      <main>
        <label class="ident-label" for="newName">受講生を名簿に追加</label>
        <input class="ident-input name" id="newName" maxlength="20" placeholder="例: たいし">
        <p class="ident-msg" id="addMsg"></p>
        <button class="btn" id="addStudent">追加する</button>
        <div style="height:16px"></div>
        <div class="admin-list">
          ${rows || extra || `<div class="empty-state"><p>上で名前を追加すると、受講生はタップするだけで自分を選べます。</p></div>`}
          ${extra}
        </div>
        <p class="fsrs-note"><a href="./">受講生画面へ戻る</a></p>
      </main>
    `;
    document.getElementById("addStudent").addEventListener("click", async ()=>{
      const name = document.getElementById("newName").value.trim();
      const msg = document.getElementById("addMsg");
      if(!name){ msg.textContent = "名前を入力してください"; return; }
      const data = await window.DrillSync.addStudent(pin(), name);
      if(!data || !data.ok){
        msg.textContent = data && data.error === "invalid_pin" ? "PINが違います" : "追加できませんでした。instructor-names.sql を実行したか確認してください。";
        return;
      }
      loadBoard();
    });
    $app.querySelectorAll(".admin-row").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        if(!btn.dataset.id) return;
        openDetail(btn.dataset.id, learners);
      });
    });
  }

  async function openDetail(id, learners){
    const person = (learners || []).find(l => l.id === id);
    $app.innerHTML = `
      <header class="topbar">
        <h1>${person ? displayName(person) : "詳細"}</h1>
        <div class="sub">読み込み中...</div>
      </header>
      <main><p class="fsrs-note">読み込み中...</p></main>
    `;
    const data = await window.DrillSync.detail(pin(), id);
    if(!data || !data.ok){
      renderLogin("再度PINを入力してください");
      return;
    }
    const sessions = (data.sessions || []).filter(s => s.kind === "end");
    const reviews = data.reviews || [];
    $app.innerHTML = `
      <header class="topbar">
        <h1>${person ? displayName(person) : "詳細"}</h1>
        <div class="sub">最終 ${person ? formatWhen(person.last_seen_at) : ""}</div>
      </header>
      <main>
        <button class="admin-back" id="back">一覧へ戻る</button>
        <label class="ident-label" for="alias">この人の名前</label>
        <input class="ident-input name" id="alias" maxlength="20" value="${person ? (aliases()[person.id] || "") : ""}" placeholder="例: たいし">
        <button class="btn" id="saveAlias" style="margin:10px 0 16px">名前を保存</button>
        <div class="kv">
          <div><div class="n">${person ? person.started : 0}</div><div class="l">着手</div></div>
          <div><div class="n">${person ? person.mastered : 0}</div><div class="l">定着</div></div>
          <div><div class="n">${person ? person.weak : 0}</div><div class="l">苦手</div></div>
        </div>
        <div class="section-title">最近のセッション</div>
        ${sessions.length ? sessions.slice(0, 8).map(s => `
          <div class="log">
            <span class="when">${formatWhen(s.created_at)}</span>
            ${s.answered || 0}問
            <span class="g3">○${s.good || 0}</span>
            <span class="g2">△${s.mid || 0}</span>
            <span class="g1">✕${s.bad || 0}</span>
          </div>`).join("") : `<p class="fsrs-note">まだセッション終了の記録がありません</p>`}
        <div class="section-title">直近の解答</div>
        ${reviews.length ? reviews.map(r => `
          <div class="log">
            <span class="when">${formatWhen(r.reviewed_at)}</span>
            <span class="g${r.grade}">${GRADE[r.grade] || ""}</span>
            No.${r.question_id} ${r.theme || ""}
          </div>`).join("") : `<p class="fsrs-note">まだ解答がありません</p>`}
      </main>
    `;
    document.getElementById("back").addEventListener("click", async ()=>{
      loadBoard();
    });
    document.getElementById("saveAlias").addEventListener("click", async ()=>{
      const name = document.getElementById("alias").value.trim();
      if(!name) return;
      setAlias(id, name);
      const list = await window.DrillSync.overview(pin());
      openDetail(id, (list && list.learners) || []);
    });
  }

  if(pin()){
    loadBoard().catch(()=> renderLogin());
  } else {
    renderLogin();
  }
})();
