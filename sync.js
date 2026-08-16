// 言語化ドリルの進捗を、ツール用テーブルへ送る
window.DrillSync = (function(){
  "use strict";

  const IDENTITY_KEY = "audVerbalDrillIdentityV2";
  const DEVICE_KEY = "audVerbalDrillDeviceV1";
  const QUEUE_KEY = "audVerbalDrillSyncQueueV2";

  function deviceId(){
    let id = localStorage.getItem(DEVICE_KEY);
    if(!id){
      id = (crypto.randomUUID && crypto.randomUUID()) || ("dev-" + Date.now() + "-" + Math.random().toString(16).slice(2));
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  }

  function identity(){
    try { return JSON.parse(localStorage.getItem(IDENTITY_KEY) || "null"); }
    catch(e){ return null; }
  }

  function setIdentity(obj){
    localStorage.setItem(IDENTITY_KEY, JSON.stringify(obj));
  }

  function clearIdentity(){
    localStorage.removeItem(IDENTITY_KEY);
  }

  function loadQueue(){
    try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]"); }
    catch(e){ return []; }
  }

  async function rpc(fn, args){
    const url = window.DRILL_SUPABASE_URL;
    const key = window.DRILL_SUPABASE_ANON;
    if(!url || !key) throw new Error("missing_config");
    const res = await fetch(url + "/rest/v1/rpc/" + fn, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(args),
    });
    return res.json();
  }

  function toArgs(payload, ident){
    const snap = payload.snapshot || {};
    return {
      p_name: ident.name,
      p_device_id: ident.deviceId || deviceId(),
      p_action: payload.action || "hello",
      p_question_id: payload.questionId ?? null,
      p_theme: payload.theme || "",
      p_grade: payload.grade ?? null,
      p_interval_days: payload.intervalDays ?? null,
      p_kind: payload.kind ?? null,
      p_planned: payload.planned ?? null,
      p_answered: payload.answered ?? null,
      p_good: payload.good ?? null,
      p_mid: payload.mid ?? null,
      p_bad: payload.bad ?? null,
      p_total: snap.total ?? null,
      p_started: snap.started ?? null,
      p_mastered: snap.mastered ?? null,
      p_due: snap.due ?? null,
      p_weak: snap.weak ?? null,
    };
  }

  async function hello(name){
    const uname = String(name || "").trim();
    if(!uname) return { ok: false, error: "empty_name" };
    const ident = { name: uname, deviceId: deviceId() };
    const data = await rpc("tool_drill_ingest", toArgs({ action: "hello" }, ident));
    if(data && data.ok){
      setIdentity(ident);
    }
    return data;
  }

  function enqueue(payload){
    const q = loadQueue();
    q.push(payload);
    localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-80)));
    flush();
  }

  let flushing = false;
  async function flush(){
    if(flushing) return;
    const ident = identity();
    if(!ident) return;
    const q = loadQueue();
    if(!q.length) return;
    flushing = true;
    try{
      while(q.length){
        const data = await rpc("tool_drill_ingest", toArgs(q[0], ident));
        if(!data || !data.ok) break;
        q.shift();
        localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
      }
    }catch(e){
      // オフライン時はキューに残す
    }finally{
      flushing = false;
    }
  }

  async function overview(pin){
    return rpc("tool_drill_overview", { p_pin: pin });
  }

  async function detail(pin, learnerId){
    return rpc("tool_drill_detail", { p_pin: pin, p_learner_id: learnerId });
  }

  async function rosterPublic(){
    return rpc("tool_drill_roster_public", {});
  }

  async function addStudent(pin, name){
    return rpc("tool_drill_add_student", { p_pin: pin, p_name: name });
  }

  async function helloToken(token){
    const roster = await rosterPublic();
    const hit = ((roster && roster.students) || []).find(s => s.token === token);
    if(!hit) return { ok: false, error: "invalid_token" };
    return hello(hit.name);
  }

  window.addEventListener("online", flush);
  return {
    identity, setIdentity, clearIdentity, hello, helloToken,
    enqueue, flush, overview, detail, rosterPublic, addStudent, deviceId
  };
})();
