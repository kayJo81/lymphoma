(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app");
  const LV = { 1: "초급", 2: "중급", 3: "중상급" };
  const topicOf = id => TOPICS.find(t => t.id === id);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  let progress = load("tr_progress", {});
  let words = load("tr_words", []);
  let fs = load("tr_fs", 19);
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const minutes = p => Math.max(1, Math.round(p.paras.join(" ").split(/\s+/).length / 110));
  const hasWord = f => words.some(w => w.w.toLowerCase() === f.toLowerCase());

  /* ── 음성 ── */
  const tts = "speechSynthesis" in window ? window.speechSynthesis : null;
  let rate = 0.9;
  function speak(text, onend) {
    if (!tts) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US"; u.rate = rate;
    const v = tts.getVoices().find(v => /^en[-_]US/i.test(v.lang)) || tts.getVoices().find(v => /^en/i.test(v.lang));
    if (v) u.voice = v;
    if (onend) { u.onend = onend; u.onerror = onend; }
    tts.speak(u);
  }
  const stopSpeech = () => tts && tts.cancel();

  /* ── 라우팅 ── */
  function route() {
    stopSpeech(); closePop();
    const [r, a] = (location.hash.slice(1) || "home").split("/");
    document.querySelectorAll(".nav a").forEach(n => n.classList.toggle("on", n.dataset.route === (r === "read" ? "all" : r === "topic" ? "home" : r)));
    ({ home: viewHome, all: () => viewList(), topic: id => viewList(id), read: viewRead, words: viewWords }[r] || viewHome)(a);
    window.scrollTo(0, 0);
    const wc = $("#wc"); wc.hidden = !words.length; wc.textContent = words.length;
  }

  /* ── 홈 ── */
  function viewHome() {
    const done = PASSAGES.filter(p => progress[p.id]).length;
    app.innerHTML = `
      <h1>주제별 영어 독해</h1>
      <p class="lead">관심 분야를 골라 영어 지문을 읽고, 모르는 단어를 단어장에 담고, 문제로 이해도를 확인하세요. (${done}/${PASSAGES.length} 완료)</p>
      <div class="grid">${TOPICS.map(t => {
        const ps = PASSAGES.filter(p => p.topic === t.id), d = ps.filter(p => progress[p.id]).length;
        return `<a class="card tcard" href="#topic/${t.id}" style="--c:${t.color}">
          <span class="ic">${t.icon}</span><b>${t.ko}</b><small>${t.en} · ${ps.length}편</small>
          <div class="bar"><i style="width:${ps.length ? d / ps.length * 100 : 0}%"></i></div></a>`;
      }).join("")}</div>
      <h2>이렇게 사용하세요</h2>
      <ol class="lead"><li>지문을 먼저 한 번 끝까지 읽습니다. 노란 표시 단어를 누르면 뜻이 나옵니다.</li><li>🔊 듣기로 발음과 속도를 확인합니다. (브라우저 음성 기능 사용)</li><li>한국어 요약으로 이해를 점검하고, 문제를 풀어 봅니다.</li></ol>`;
  }

  /* ── 목록 ── */
  let filt = { q: "", lv: 0 };
  function viewList(topic) {
    const t = topic && topicOf(topic);
    const render = () => {
      const q = filt.q.trim().toLowerCase();
      const ps = PASSAGES.filter(p => (!t || p.topic === t.id) && (!filt.lv || p.level === filt.lv) &&
        (!q || (p.title + p.summary + p.paras.join(" ")).toLowerCase().includes(q)));
      $("#list").innerHTML = ps.length ? ps.map(p => {
        const tp = topicOf(p.topic), pr = progress[p.id];
        return `<a class="card item" href="#read/${p.id}"><span class="ic">${tp.icon}</span>
          <div><h3>${esc(p.title)}</h3><p><span class="lv">${LV[p.level]}</span>${tp.ko} · 약 ${minutes(p)}분</p></div>
          ${pr ? `<span class="done">✔ ${pr.best}/${pr.total}</span>` : ""}</a>`;
      }).join("") : `<div class="empty">조건에 맞는 지문이 없습니다.</div>`;
    };
    app.innerHTML = `${t ? `<a class="back" href="#home">← 주제 목록</a>` : ""}
      <h1>${t ? `${t.icon} ${t.ko} <small class="meta">${t.en}</small>` : "전체 지문"}</h1>
      <div class="filters">
        <input type="search" id="q" placeholder="제목·내용 검색" value="${esc(filt.q)}">
        ${[0, 1, 2, 3].map(l => `<button class="chip ${filt.lv === l ? "on" : ""}" data-lv="${l}">${l ? LV[l] : "전체 난이도"}</button>`).join("")}
      </div><div class="list" id="list"></div>`;
    render();
    $("#q").oninput = e => { filt.q = e.target.value; render(); };
    app.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => {
      filt.lv = +b.dataset.lv;
      app.querySelectorAll("[data-lv]").forEach(x => x.classList.toggle("on", x === b)); render();
    });
  }

  /* ── 본문 하이라이트 ── */
  function markup(p) {
    const used = new Set();
    return p.paras.map(par => {
      const low = par.toLowerCase(), ranges = [];
      p.vocab.forEach((v, i) => {
        if (used.has(i)) return;
        const f = v.f.toLowerCase();
        let from = 0, idx;
        while ((idx = low.indexOf(f, from)) >= 0) {
          const b = low[idx - 1], a = low[idx + f.length];
          if (!/[a-z]/.test(b || "") && !/[a-z]/.test(a || "")) { ranges.push([idx, idx + f.length, i]); used.add(i); break; }
          from = idx + 1;
        }
      });
      ranges.sort((x, y) => x[0] - y[0]);
      let out = "", pos = 0;
      for (const [s, e, i] of ranges) {
        if (s < pos) continue;
        out += esc(par.slice(pos, s)) + `<span class="w ${hasWord(p.vocab[i].f) ? "saved" : ""}" data-i="${i}">${esc(par.slice(s, e))}</span>`;
        pos = e;
      }
      return `<p>${out}${esc(par.slice(pos))}</p>`;
    }).join("");
  }

  /* ── 읽기 화면 ── */
  function viewRead(id) {
    const p = PASSAGES.find(x => x.id === id);
    if (!p) return viewHome();
    const t = topicOf(p.topic), idx = PASSAGES.indexOf(p), next = PASSAGES[idx + 1];
    document.documentElement.style.setProperty("--fs", fs + "px");
    app.innerHTML = `<div class="reader">
      <a class="back" href="#topic/${t.id}">← ${t.ko}</a>
      <h1>${esc(p.title)}</h1>
      <div class="meta"><span class="lv">${LV[p.level]}</span>${t.icon} ${t.ko} · 약 ${minutes(p)}분 · ${p.paras.join(" ").split(/\s+/).length} words</div>
      <div class="tools">
        ${tts ? `<button class="btn pri" id="play">🔊 듣기</button><label>속도 <input type="range" id="rate" min="0.6" max="1.2" step="0.1" value="${rate}"></label>` : ""}
        <button class="btn" id="smaller">A−</button><button class="btn" id="bigger">A+</button>
        <button class="btn" id="sum">🇰🇷 요약 보기</button>
      </div>
      <div class="text" id="text">${markup(p)}</div>
      <div class="summary" id="summary" hidden>${esc(p.summary)}</div>
      <h2>핵심 어휘</h2>
      <div class="vlist">${p.vocab.map((v, i) => `<div class="vrow"><b>${esc(v.f)}</b><i>${v.pos}</i><span>${esc(v.ko)}</span>
        <button class="btn" data-add="${i}">${hasWord(v.f) ? "✔ 저장됨" : "+ 단어장"}</button></div>`).join("")}</div>
      <h2>이해도 확인</h2>
      <div id="quiz">${p.quiz.map((q, n) => `<div class="q" data-n="${n}"><p>${n + 1}. ${esc(q.q)}</p>
        ${q.o.map((o, k) => `<label class="opt"><input type="radio" name="q${n}" value="${k}"> ${esc(o)}</label>`).join("")}
        <div class="ex" hidden></div></div>`).join("")}
        <button class="btn pri" id="check">정답 확인</button><div class="score" id="score"></div></div>
      <div id="chunkbox"></div>
      ${next ? `<p><a class="btn" href="#read/${next.id}">다음 지문 →</a></p>` : ""}</div>`;

    const refresh = () => { app.querySelectorAll(".w").forEach(w => w.classList.toggle("saved", hasWord(p.vocab[w.dataset.i].f)));
      app.querySelectorAll("[data-add]").forEach(b => b.textContent = hasWord(p.vocab[b.dataset.add].f) ? "✔ 저장됨" : "+ 단어장"); };
    const toggleWord = v => {
      if (hasWord(v.f)) words = words.filter(w => w.w.toLowerCase() !== v.f.toLowerCase());
      else words.push({ w: v.f, pos: v.pos, ko: v.ko, from: p.title });
      save("tr_words", words); $("#wc").hidden = !words.length; $("#wc").textContent = words.length; refresh();
    };

    $("#text").onclick = e => {
      const el = e.target.closest(".w"); if (!el) return;
      const v = p.vocab[el.dataset.i]; speak(v.f);
      showPop(v);
    };
    function showPop(v) {
      closePop();
      const d = document.createElement("div"); d.className = "pop"; d.id = "pop";
      d.innerHTML = `<b>${esc(v.f)}</b> <i>${v.pos}</i><div>${esc(v.ko)}</div>
        <div class="row"><button class="btn" data-a="say">🔊 발음</button><button class="btn" data-a="save">${hasWord(v.f) ? "✔ 저장됨 (해제)" : "+ 단어장에 저장"}</button><button class="btn" data-a="x">닫기</button></div>`;
      d.onclick = e => { const a = e.target.dataset.a; if (a === "say") speak(v.f); if (a === "save") { toggleWord(v); showPop(v); } if (a === "x") closePop(); };
      document.body.appendChild(d);
    }
    app.querySelectorAll("[data-add]").forEach(b => b.onclick = () => toggleWord(p.vocab[b.dataset.add]));
    $("#sum").onclick = e => { const s = $("#summary"); s.hidden = !s.hidden; e.target.textContent = s.hidden ? "🇰🇷 요약 보기" : "🇰🇷 요약 숨기기"; };
    const setFs = d => { fs = Math.min(28, Math.max(15, fs + d)); save("tr_fs", fs); document.documentElement.style.setProperty("--fs", fs + "px"); };
    $("#smaller").onclick = () => setFs(-2); $("#bigger").onclick = () => setFs(2);

    if (tts) {
      let playing = false;
      const btn = $("#play");
      $("#rate").oninput = e => { rate = +e.target.value; };
      const stop = () => { playing = false; stopSpeech(); btn.textContent = "🔊 듣기"; app.querySelectorAll("#text p").forEach(x => x.classList.remove("sp")); };
      btn.onclick = () => {
        if (playing) return stop();
        playing = true; btn.textContent = "■ 정지";
        const ps = [...app.querySelectorAll("#text p")];
        const go = i => {
          ps.forEach(x => x.classList.remove("sp"));
          if (!playing || i >= ps.length) return stop();
          ps[i].classList.add("sp"); speak(p.paras[i], () => go(i + 1));
        };
        go(0);
      };
    }

    $("#check").onclick = () => {
      let ok = 0;
      p.quiz.forEach((q, n) => {
        const box = app.querySelector(`.q[data-n="${n}"]`), sel = box.querySelector("input:checked");
        box.querySelectorAll(".opt").forEach((o, k) => { o.classList.remove("right", "wrong"); if (k === q.a) o.classList.add("right"); else if (sel && +sel.value === k) o.classList.add("wrong"); });
        if (sel && +sel.value === q.a) ok++;
        const ex = box.querySelector(".ex"); ex.hidden = false; ex.textContent = "해설: " + q.e;
      });
      $("#score").textContent = `${ok} / ${p.quiz.length} 정답` + (ok === p.quiz.length ? " 🎉" : "");
      const prev = progress[p.id];
      progress[p.id] = { best: Math.max(ok, prev ? prev.best : 0), total: p.quiz.length };
      save("tr_progress", progress);
      showChunks(p);
    };
  }

  /* ── 직독직해(끊어 읽기) ── */
  function showChunks(p) {
    const box = $("#chunkbox"), data = typeof CHUNKS !== "undefined" && CHUNKS[p.id];
    if (!data) return;
    const sents = data.map(s => { const [e, k] = s.split(" | "); const ea = e.split(" / "), ka = k.split(" / "); return ea.map((x, i) => [x, ka[i]]); });
    box.innerHTML = `<h2>✂️ 끊어 읽기 (직독직해)</h2>
      <p class="meta">영어 순서 그대로 / 표시마다 끊어 읽고, 아래 한국어 뜻을 이어서 이해하세요.</p>
      <div class="tools"><label><input type="checkbox" id="ck-ko" checked> 한국어 뜻 보기</label>
        <button class="btn" id="ck-play">🔊 끊어서 듣기</button></div>
      <div class="chunks" id="chunks">${sents.map((c, n) => `<div class="sent"><span class="no">${n + 1}</span>${c.map(([e, k], i) =>
        `<span class="ch" data-s="${n}" data-c="${i}"><span class="en">${esc(e)}</span><span class="ko">${esc(k)}</span></span>`).join("")}</div>`).join("")}</div>`;
    $("#ck-ko").onchange = e => $("#chunks").classList.toggle("noko", !e.target.checked);
    $("#chunks").onclick = e => { const c = e.target.closest(".ch"); if (c) speak(c.querySelector(".en").textContent); };
    const pb = $("#ck-play");
    if (!tts) pb.hidden = true;
    else {
      let on = false;
      const stop = () => { on = false; stopSpeech(); pb.textContent = "🔊 끊어서 듣기"; box.querySelectorAll(".ch.sp").forEach(x => x.classList.remove("sp")); };
      pb.onclick = () => {
        if (on) return stop();
        on = true; pb.textContent = "■ 정지";
        const all = [...box.querySelectorAll(".ch")];
        const go = i => { box.querySelectorAll(".ch.sp").forEach(x => x.classList.remove("sp")); if (!on || i >= all.length) return stop();
          all[i].classList.add("sp"); speak(all[i].querySelector(".en").textContent, () => setTimeout(() => go(i + 1), 350)); };
        go(0);
      };
    }
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closePop() { const p = $("#pop"); if (p) p.remove(); }
  document.addEventListener("click", e => { if (!e.target.closest(".pop") && !e.target.closest(".w")) closePop(); });

  /* ── 단어장 ── */
  function viewWords() {
    let hidden = false;
    const render = () => {
      app.innerHTML = `<h1>내 단어장</h1><p class="lead">${words.length}개 저장됨</p>
        ${words.length ? `<div class="tools"><button class="btn" id="hide">${hidden ? "뜻 보이기" : "뜻 가리기 (암기 모드)"}</button><button class="btn" id="clear">모두 삭제</button></div>
        <div class="vlist">${words.map((w, i) => `<div class="vrow"><b>${esc(w.w)}</b><i>${w.pos}</i>
          <span class="${hidden ? "hide" : ""}" ${hidden ? 'onclick="this.classList.remove(\'hide\')"' : ""}>${esc(w.ko)}</span>
          <button class="btn" data-say="${i}">🔊</button><button class="btn" data-del="${i}">삭제</button></div>`).join("")}</div>`
        : `<div class="empty">지문에서 노란 단어를 눌러 저장해 보세요.</div>`}`;
      if (!words.length) return;
      $("#hide").onclick = () => { hidden = !hidden; render(); };
      $("#clear").onclick = () => { if (confirm("단어장을 모두 비울까요?")) { words = []; save("tr_words", words); route(); } };
      app.querySelectorAll("[data-say]").forEach(b => b.onclick = () => speak(words[b.dataset.say].w));
      app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { words.splice(+b.dataset.del, 1); save("tr_words", words); route(); });
    };
    render();
  }

  window.addEventListener("hashchange", route);
  if (tts) tts.getVoices();
  route();
})();
