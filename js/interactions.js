/* =========================================================
   INTERACTIVE ACTIVITIES, EXPORTS & MINDMAP
   ========================================================= */
window.INTERACTIONS = (function () {
  const D = window.LESSON_DATA;

  function renderDidYouKnowBoxes() {
    Object.keys(D.didYouKnow).forEach((zKey) => {
      const idx = zKey.replace("zone", "");
      const el = document.getElementById("dyk-zone-" + idx);
      if (!el) return;
      const item = D.didYouKnow[zKey];
      el.innerHTML = `
        <div class="dyk-head">
          <span class="dyk-title">Có thể em chưa biết?</span>
          <span class="dyk-badge">Mở rộng ngoài SGK</span>
        </div>
        <p style="margin-bottom:0;">${item.text}</p>
        <p class="dyk-source">${item.source}</p>
      `;
    });
  }

  /* 0. Cô Trợ Lý Tin Học – Lời dẫn văn bản */
  function initAssistantText() {
    const quoteEl = document.getElementById("assistant-quote");
    if (!quoteEl) return;
    quoteEl.textContent = '"' + D.assistantSpeech + '"';
  }

  /* 1A. 3 Questions of Hoạt động 1 */
  function initActivity1A() {
    const mount = document.getElementById("act-1a-mount");
    if (!mount) return;
    const data = D.activity1A;
    const done = { q1: false, q2: false, q3: false };

    function checkMission1() {
      if (done.q1 && done.q2 && done.q3) {
        window.LESSON_APP.markCheckpoint("act1a", 25, "Hoàn thành 3 câu hỏi Hoạt động 1");
      }
    }

    mount.innerHTML = `
      <h3 class="panel-title">Giải mã 3 câu hỏi khám phá</h3>
      <div class="question-block" id="q1a-1">
        <p class="question-prompt">${data.q1.prompt}</p>
        <div class="option-list">
          ${data.q1.options.map((o) => `<button type="button" class="option-btn" data-id="${o.id}" data-ok="${o.correct}">${o.text}</button>`).join("")}
        </div>
        <div class="feedback-msg" id="fb-1a-1"></div>
      </div>

      <div class="question-block" id="q1a-2">
        <p class="question-prompt">${data.q2.prompt}</p>
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
          <span style="font-size:var(--text-sm);">Nhận định: <em>"Khoa bị mất ảnh gốc sau khi gửi."</em></span>
          <div class="tf-switch">
            <button type="button" class="tf-btn" data-val="true">Đúng</button>
            <button type="button" class="tf-btn" data-val="false">Sai</button>
          </div>
        </div>
        <div class="feedback-msg" id="fb-1a-2"></div>
      </div>

      <div class="question-block" id="q1a-3">
        <p class="question-prompt">${data.q3.prompt}</p>
        <div class="multi-grid">
          ${data.q3.options.map((o) => `
            <label class="check-chip">
              <input type="checkbox" value="${o.id}" data-ok="${o.correct}" />
              <span>${o.text}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-check-1a-3">Kiểm tra đáp án</button>
        <div class="feedback-msg" id="fb-1a-3"></div>
      </div>
    `;

    // Q1
    const fb1 = mount.querySelector("#fb-1a-1");
    mount.querySelectorAll("#q1a-1 .option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        mount.querySelectorAll("#q1a-1 .option-btn").forEach((b) => b.classList.remove("is-correct", "is-wrong"));
        const isOk = btn.dataset.ok === "true";
        btn.classList.add(isOk ? "is-correct" : "is-wrong");
        if (!isOk) btn.classList.add("is-shaking");
        fb1.className = "feedback-msg is-show " + (isOk ? "is-ok" : "is-err");
        fb1.textContent = isOk ? data.q1.okFeedback : data.q1.errFeedback;
        if (isOk) { done.q1 = true; checkMission1(); }
      });
    });

    // Q2
    const fb2 = mount.querySelector("#fb-1a-2");
    mount.querySelectorAll("#q1a-2 .tf-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        mount.querySelectorAll("#q1a-2 .tf-btn").forEach((b) => b.classList.remove("is-correct", "is-wrong"));
        const val = btn.dataset.val === "true";
        const isOk = val === data.q2.answer;
        btn.classList.add(isOk ? "is-correct" : "is-wrong");
        fb2.className = "feedback-msg is-show " + (isOk ? "is-ok" : "is-err");
        fb2.textContent = isOk ? data.q2.okFeedback : data.q2.errFeedback;
        if (isOk) { done.q2 = true; checkMission1(); }
      });
    });

    // Q3
    const fb3 = mount.querySelector("#fb-1a-3");
    mount.querySelector("#btn-check-1a-3").addEventListener("click", () => {
      const checks = Array.from(mount.querySelectorAll("#q1a-3 input[type=checkbox]"));
      const allCorrect = checks.every((c) => (c.dataset.ok === "true") === c.checked);
      fb3.className = "feedback-msg is-show " + (allCorrect ? "is-ok" : "is-err");
      fb3.textContent = allCorrect ? data.q3.okFeedback : data.q3.errFeedback;
      if (allCorrect) { done.q3 = true; checkMission1(); }
    });
  }

  /* 1B. Definition Fill-in-the-blanks (Drag & Tap) */
  function initActivity1B() {
    const mount = document.getElementById("act-1b-mount");
    if (!mount) return;
    const data = D.activity1B;
    let selectedChip = null;
    const filled = { b1: null, b2: null, b3: null };

    mount.innerHTML = `
      <h3 class="panel-title">Hoạt động 1B: Hoàn thiện định nghĩa Thông tin số</h3>
      <p style="font-size:var(--text-sm);">Kéo từ khoá hoặc <strong>chạm vào từ khoá rồi chạm vào ô trống</strong>:</p>
      <div class="chip-bank" id="chip-bank-1b">
        ${data.chips.map((c) => `<button type="button" class="word-chip" draggable="true" data-label="${c.label}" data-valid="${c.valid}">${c.label}</button>`).join("")}
      </div>
      <div style="background:#FFFFFF; padding:16px; border-radius:12px; border:1.5px solid #BFDBFE; line-height:2.1; font-weight:600;">
        Thông tin được mã hoá thành
        <button type="button" class="drop-blank" data-slot="b1" data-expected="dãy bit">[ ô trống 1 ]</button>,
        được chuyển vào máy tính, điện thoại thông minh, máy tính bảng,... để có thể
        <button type="button" class="drop-blank" data-slot="b2" data-expected="lan truyền">[ ô trống 2 ]</button>,
        trao đổi trong
        <button type="button" class="drop-blank" data-slot="b3" data-expected="môi trường kĩ thuật số">[ ô trống 3 ]</button>
        còn được gọi ngắn gọn là <span class="kw">thông tin số</span>.
      </div>
      <div class="sim-controls" style="margin-top:12px;">
        <button type="button" class="btn btn-outline btn-sm" id="btn-reset-1b">Làm lại</button>
      </div>
      <div class="feedback-msg" id="fb-1b"></div>
    `;

    const fb = mount.querySelector("#fb-1b");
    const chips = mount.querySelectorAll(".word-chip");
    const blanks = mount.querySelectorAll(".drop-blank");

    function placeWord(blank, label) {
      if (label === "vật liệu giấy") {
        blank.classList.add("is-shaking");
        setTimeout(() => blank.classList.remove("is-shaking"), 450);
        fb.className = "feedback-msg is-show is-err";
        fb.textContent = data.paperBounceMsg;
        return;
      }
      if (blank.dataset.expected === label) {
        filled[blank.dataset.slot] = label;
        blank.textContent = label;
        blank.classList.add("is-filled");
        chips.forEach((c) => {
          if (c.dataset.label === label) {
            c.classList.add("is-used");
            c.classList.remove("is-selected");
          }
        });
        selectedChip = null;

        if (filled.b1 && filled.b2 && filled.b3) {
          fb.className = "feedback-msg is-show is-ok";
          fb.textContent = data.okFeedback;
          window.LESSON_APP.markCheckpoint("act1b", 25, "Hoàn thành định nghĩa Thông tin số");
        } else {
          fb.className = "feedback-msg is-show is-ok";
          fb.textContent = "Đúng rồi! Hãy hoàn thành các ô trống còn lại.";
        }
      } else {
        blank.classList.add("is-shaking");
        setTimeout(() => blank.classList.remove("is-shaking"), 450);
        fb.className = "feedback-msg is-show is-err";
        fb.textContent = "Từ này chưa khớp với vị trí ô trống đó, thử lại nhé!";
      }
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("is-selected"));
        selectedChip = chip.dataset.label;
        chip.classList.add("is-selected");
      });
      chip.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", chip.dataset.label);
        selectedChip = chip.dataset.label;
      });
    });

    blanks.forEach((blank) => {
      blank.addEventListener("click", () => {
        if (selectedChip) placeWord(blank, selectedChip);
        else {
          fb.className = "feedback-msg is-show is-err";
          fb.textContent = "Hãy bấm chọn một từ khoá phía trên trước, hoặc kéo thả từ khoá vào ô này!";
        }
      });
      blank.addEventListener("dragover", (e) => {
        e.preventDefault();
        blank.classList.add("is-over");
      });
      blank.addEventListener("dragleave", () => blank.classList.remove("is-over"));
      blank.addEventListener("drop", (e) => {
        e.preventDefault();
        blank.classList.remove("is-over");
        const label = e.dataTransfer.getData("text/plain") || selectedChip;
        if (label) placeWord(blank, label);
      });
    });

    mount.querySelector("#btn-reset-1b").addEventListener("click", () => {
      selectedChip = null;
      filled.b1 = filled.b2 = filled.b3 = null;
      blanks.forEach((b, i) => {
        b.textContent = "[ ô trống " + (i + 1) + " ]";
        b.classList.remove("is-filled");
      });
      chips.forEach((c) => c.classList.remove("is-used", "is-selected"));
      fb.className = "feedback-msg";
    });
  }

  /* 2A, Bento Grid & Checkpoint 2B */
  function initZone2() {
    const mount2A = document.getElementById("act-2a-mount");
    const bentoMount = document.getElementById("bento-features-mount");
    const cpMount = document.getElementById("checkpoint-2b-mount");

    if (mount2A) {
      const done = {};
      mount2A.innerHTML = `<h3 class="panel-title">Trả lời nhanh Hoạt động 2</h3>` +
        D.activity2A.questions.map((q) => `
          <div class="question-block" id="blk-${q.id}">
            <p class="question-prompt">${q.prompt}</p>
            <div class="option-list">
              ${q.options.map((o) => `<button type="button" class="option-btn" data-ok="${o.correct}">${o.text}</button>`).join("")}
            </div>
            <div class="feedback-msg"></div>
          </div>
        `).join("");

      D.activity2A.questions.forEach((q) => {
        const blk = mount2A.querySelector("#blk-" + q.id);
        const fb = blk.querySelector(".feedback-msg");
        blk.querySelectorAll(".option-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            blk.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("is-correct", "is-wrong"));
            const ok = btn.dataset.ok === "true";
            btn.classList.add(ok ? "is-correct" : "is-wrong");
            fb.className = "feedback-msg is-show " + (ok ? "is-ok" : "is-err");
            fb.textContent = ok ? q.ok : q.err;
            if (ok) {
              done[q.id] = true;
              if (Object.keys(done).length === 3) {
                window.LESSON_APP.markCheckpoint("act2a", 25, "Hoàn thành 3 câu hỏi Hoạt động 2");
              }
            }
          });
        });
      });
    }

    if (bentoMount) {
      bentoMount.innerHTML = D.bentoFeatures.map((f) => `
        <article class="bento-tile ${f.span}">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
            <span class="zone-pill pill-purple" style="margin:0;">${f.badge}</span>
            ${window.SIMULATIONS.getBentoIcon(f.icon)}
          </div>
          <h4 style="font-size:var(--text-lg); margin:0; color:var(--ink-900);">${f.title}</h4>
          <p style="margin:0; font-size:var(--text-sm); color:var(--ink-700);">${f.text}</p>
        </article>
      `).join("");
    }

    if (cpMount) {
      const cp = D.checkpoint2B;
      cpMount.innerHTML = `
        <span class="zone-pill pill-gold">TRẠM KIỂM TRA NHANH (CHECKPOINT 1 • SGK TRANG 12)</span>
        <h3>${cp.stem}</h3>
        <div class="question-block" style="margin-top:14px;">
          <div class="option-list">
            ${cp.options.map((o) => `
              <button type="button" class="option-btn" data-id="${o.id}">
                <strong>${o.label}</strong><span>${o.html}</span>
              </button>
            `).join("")}
          </div>
          <div class="feedback-msg" id="fb-cp-2b"></div>
        </div>
      `;
      const fb = cpMount.querySelector("#fb-cp-2b");
      cpMount.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const opt = cp.options.find((x) => x.id === btn.dataset.id);
          cpMount.querySelectorAll(".option-btn").forEach((b) => {
            b.classList.remove("is-correct", "is-wrong");
            b.querySelectorAll(".err-target").forEach((t) => t.classList.remove("err-underline"));
          });
          if (opt.correct) {
            btn.classList.add("is-correct");
            fb.className = "feedback-msg is-show is-ok";
            fb.textContent = opt.okMsg;
            window.LESSON_APP.markCheckpoint("cp2b", 35, "Vượt qua Checkpoint 1 (SGK tr. 12)");
          } else {
            btn.classList.add("is-wrong", "is-shaking");
            setTimeout(() => btn.classList.remove("is-shaking"), 420);
            btn.querySelectorAll(".err-target").forEach((t) => t.classList.add("err-underline"));
            fb.className = "feedback-msg is-show is-err";
            fb.textContent = opt.errMsg;
          }
        });
      });
    }
  }

  /* 3A & 3B: Newsfeed, Pinboard & 3-Bucket Triage */
  function initZone3() {
    const cardsMount = document.getElementById("act-3a-cards-mount");
    const pinMount = document.getElementById("pinboard-form-wrap");
    const triageMount = document.getElementById("act-3b-mount");

    if (cardsMount) {
      const matched = {};
      cardsMount.innerHTML = D.activity3A.cards.map((c) => `
        <article class="news-card" id="nc-${c.id}">
          <span class="fake-stamp-badge">FAKE • TIN GIẢ</span>
          <span class="zone-pill pill-orange" style="margin-bottom:6px;">${c.tag}</span>
          <h4 style="margin-bottom:4px; font-size:var(--text-base);">${c.headline}</h4>
          <p style="margin-bottom:10px; font-size:var(--text-xs); color:var(--ink-500);">Nguồn: ${c.source}</p>
          <div class="sim-controls">
            <button type="button" class="btn btn-outline btn-sm btn-soi-fake">Soi tin &amp; Đóng dấu FAKE</button>
            <select class="field-input harm-select" style="width:auto; min-width:200px;" aria-label="Chọn tác hại tương ứng">
              <option value="">-- Ghép tác hại thực tế --</option>
              ${D.activity3A.harms.map((h) => `<option value="${h.id}">${h.label}</option>`).join("")}
            </select>
          </div>
          <div class="feedback-msg"></div>
        </article>
      `).join("");

      D.activity3A.cards.forEach((c) => {
        const card = cardsMount.querySelector("#nc-" + c.id);
        const btnSoi = card.querySelector(".btn-soi-fake");
        const sel = card.querySelector(".harm-select");
        const fb = card.querySelector(".feedback-msg");

        btnSoi.addEventListener("click", () => {
          card.classList.add("is-inspected");
          btnSoi.textContent = "Đã soi dấu hiệu tin giả ✓";
        });
        sel.addEventListener("change", () => {
          if (!sel.value) return;
          card.classList.add("is-inspected");
          if (sel.value === c.expectedHarm) {
            fb.className = "feedback-msg is-show is-ok";
            fb.textContent = "Chính xác! " + c.explain;
            matched[c.id] = true;
            if (Object.keys(matched).length === 3) {
              window.LESSON_APP.markCheckpoint("act3a", 25, "Hoàn thành soi 3 tin giả Hoạt động 3");
            }
          } else {
            fb.className = "feedback-msg is-show is-err";
            fb.textContent = "Tác hại này chưa khớp lắm với nội dung bản tin, em chọn lại nhé!";
          }
        });
      });
    }

    if (pinMount) {
      const savedPins = window.LESSON_APP.getSaved("pins", []);
      pinMount.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:12px;">
          <input type="text" id="pin-title" class="field-input" placeholder="1. Kể tên 1 tin giả em từng thấy trên mạng..." />
          <input type="text" id="pin-harm" class="field-input" placeholder="2. Tác hại nếu người đọc tin vào điều đó..." />
          <input type="text" id="pin-sign" class="field-input" placeholder="3. Làm thế nào em biết đó là tin giả?" />
          <button type="button" class="btn btn-primary btn-sm" id="btn-add-pin">Ghim lên bảng lớp học</button>
        </div>
        <div id="pin-list" style="display:flex; flex-direction:column; gap:8px;"></div>
      `;
      const list = pinMount.querySelector("#pin-list");
      function renderPins() {
        list.innerHTML = savedPins.length === 0
          ? `<p style="font-size:var(--text-xs); color:var(--ink-500); margin:0;">Chưa có ghi chú nào được ghim.</p>`
          : savedPins.map((p) => `
            <div style="background:#FFFFFF; border:1px solid #BFDBFE; border-radius:10px; padding:10px 12px; font-size:var(--text-xs);">
              <strong>Tin giả:</strong> ${escapeHtml(p.t)}<br/>
              <strong>Tác hại:</strong> ${escapeHtml(p.h)} • <strong>Nhận biết:</strong> ${escapeHtml(p.s)}
            </div>
          `).join("");
      }
      renderPins();
      pinMount.querySelector("#btn-add-pin").addEventListener("click", () => {
        const t = pinMount.querySelector("#pin-title").value.trim();
        const h = pinMount.querySelector("#pin-harm").value.trim();
        const s = pinMount.querySelector("#pin-sign").value.trim();
        if (!t || !h || !s) {
          window.LESSON_APP.toast("Em hãy điền đủ cả 3 ý trước khi ghim nhé!", "warn");
          return;
        }
        savedPins.unshift({ t, h, s });
        window.LESSON_APP.setSaved("pins", savedPins.slice(0, 6));
        pinMount.querySelector("#pin-title").value = "";
        pinMount.querySelector("#pin-harm").value = "";
        pinMount.querySelector("#pin-sign").value = "";
        renderPins();
        window.LESSON_APP.toast("Đã ghim ví dụ tin giả thành công!", "success");
      });
    }

    if (triageMount) {
      const data = D.activity3B;
      let selectedSnippet = null;
      const placed = {};

      triageMount.innerHTML = `
        <h3 class="panel-title">Thử thách phân loại: Đưa 3 mẩu tin vào đúng giỏ</h3>
        <p style="font-size:var(--text-sm);">Kéo thả hoặc <strong>bấm chọn 1 mẩu tin rồi bấm vào giỏ tương ứng</strong>:</p>
        <div class="chip-bank" id="triage-bank">
          ${data.snippets.map((s) => `<button type="button" class="word-chip" style="border-radius:12px; text-align:left;" draggable="true" data-id="${s.id}" data-bucket="${s.bucket}">${s.text}</button>`).join("")}
        </div>
        <div class="bucket-grid">
          ${data.buckets.map((b) => `
            <div class="triage-bucket" data-bucket="${b.id}">
              <strong style="display:block; color:var(--ink-900); margin-bottom:4px;">${b.title}</strong>
              <span style="font-size:var(--text-xs); color:var(--ink-500);">${b.hint}</span>
              <div class="bucket-items" style="margin-top:8px; font-size:var(--text-xs); font-weight:700;"></div>
            </div>
          `).join("")}
        </div>
        <div class="feedback-msg" id="fb-3b"></div>
      `;

      const fb = triageMount.querySelector("#fb-3b");
      const chips = triageMount.querySelectorAll("#triage-bank .word-chip");
      const buckets = triageMount.querySelectorAll(".triage-bucket");

      function tryDrop(bucketEl, snipId) {
        const snip = data.snippets.find((x) => x.id === snipId);
        if (!snip || placed[snip.id]) return;
        if (snip.bucket === bucketEl.dataset.bucket) {
          placed[snip.id] = true;
          bucketEl.classList.add("is-filled");
          bucketEl.querySelector(".bucket-items").textContent = "✓ " + snip.text;
          chips.forEach((c) => {
            if (c.dataset.id === snip.id) { c.classList.add("is-used"); c.classList.remove("is-selected"); }
          });
          selectedSnippet = null;
          fb.className = "feedback-msg is-show is-ok";
          fb.textContent = snip.explain;
          if (Object.keys(placed).length === 3) {
            window.LESSON_APP.markCheckpoint("act3b", 30, "Phân loại chuẩn 3 dạng thông tin không đáng tin cậy");
          }
        } else {
          bucketEl.classList.add("is-shaking");
          setTimeout(() => bucketEl.classList.remove("is-shaking"), 420);
          fb.className = "feedback-msg is-show is-err";
          fb.textContent = "Gợi ý: Hãy phân biệt giữa cố ý lừa tiền (Lừa dối), truyền miệng không thông báo (Đồn thổi) và bài khuyên chưa rõ căn cứ (Thiếu kiểm chứng).";
        }
      }

      chips.forEach((c) => {
        c.addEventListener("click", () => {
          chips.forEach((x) => x.classList.remove("is-selected"));
          selectedSnippet = c.dataset.id;
          c.classList.add("is-selected");
        });
        c.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("text/plain", c.dataset.id);
          selectedSnippet = c.dataset.id;
        });
      });

      buckets.forEach((b) => {
        b.addEventListener("click", () => { if (selectedSnippet) tryDrop(b, selectedSnippet); });
        b.addEventListener("dragover", (e) => { e.preventDefault(); b.classList.add("is-over"); });
        b.addEventListener("dragleave", () => b.classList.remove("is-over"));
        b.addEventListener("drop", (e) => {
          e.preventDefault();
          b.classList.remove("is-over");
          const id = e.dataTransfer.getData("text/plain") || selectedSnippet;
          if (id) tryDrop(b, id);
        });
      });
    }
  }

  /* 4. Vertical Stepper Lab */
  function initZone4() {
    const rail = document.getElementById("stepper-rail-mount");
    const work = document.getElementById("stepper-workspace-mount");
    const badge = document.getElementById("stepper-progress-badge");
    if (!rail || !work) return;

    let activeStation = 1;
    const completed = { 1: false, 2: false, 3: false, 4: false };
    const st2State = { "st2-1": false, "st2-2": false };

    function updateBadge() {
      const cnt = Object.values(completed).filter(Boolean).length;
      if (badge) badge.textContent = `Hoàn thành: ${cnt} / 4 trạm`;
      if (cnt === 4) {
        window.LESSON_APP.markCheckpoint("mission4", 40, "Vượt qua toàn bộ Bộ lọc 4 bước");
      }
    }

    function renderRail() {
      rail.innerHTML = D.stations4.map((s) => `
        <button type="button" class="stepper-node ${activeStation === s.num ? "is-active" : ""} ${completed[s.num] ? "is-done" : ""}" data-num="${s.num}">
          <span class="stepper-num">${completed[s.num] ? "✓" : s.num}</span>
          <span>Trạm ${s.num}: ${s.title}</span>
        </button>
      `).join("");

      rail.querySelectorAll(".stepper-node").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStation = Number(btn.dataset.num);
          renderRail();
          renderWorkspace();
        });
      });
    }

    function renderWorkspace() {
      const s = D.stations4.find((x) => x.num === activeStation);
      let challengeHtml = "";

      if (s.challengeType === "choice") {
        challengeHtml = `
          <div class="question-block">
            <p class="question-prompt">${s.prompt}</p>
            <div class="option-list">
              ${s.options.map((o) => `<button type="button" class="option-btn" data-ok="${o.correct}">${o.text}</button>`).join("")}
            </div>
            <div class="feedback-msg" id="fb-st"></div>
          </div>`;
      } else if (s.challengeType === "dual-toggle") {
        challengeHtml = s.items.map((it) => `
          <div class="question-block" data-item="${it.id}">
            <p class="question-prompt">${it.statement}</p>
            <div class="tf-switch">
              <button type="button" class="tf-btn" data-kind="fact">Sự kiện</button>
              <button type="button" class="tf-btn" data-kind="opinion">Ý kiến</button>
            </div>
            <div class="feedback-msg"></div>
          </div>
        `).join("");
      } else if (s.challengeType === "webpage-click") {
        challengeHtml = `
          <div class="question-block">
            <p class="question-prompt">${s.prompt}</p>
            <div class="mock-webpage">
              <div class="mock-browser-bar">http://huongdan-luatgiaothong-cu.blogspot.com</div>
              <div class="mock-page-body">
                <div class="mock-clickable" data-target="title"><strong>Bài viết: Quy định mới về đội mũ bảo hiểm &amp; mức xử phạt</strong></div>
                <div class="mock-clickable" data-target="date" id="mock-date-el" style="color:var(--ink-600); font-size:var(--text-sm);">Ngày đăng: <strong>12/03/2011</strong> (Chưa cập nhật)</div>
                <div class="mock-clickable" data-target="body" style="font-size:var(--text-sm);">Nội dung hướng dẫn mức phạt hành chính áp dụng theo văn bản năm 2010...</div>
              </div>
            </div>
            <div class="feedback-msg" id="fb-st4"></div>
          </div>`;
      }

      work.innerHTML = `
        <span class="zone-pill pill-teal">TRẠM LỌC ${s.num} / 4</span>
        <h3 style="margin-bottom:8px;">${s.title}</h3>
        <p style="margin-bottom:8px;">${s.theory}</p>
        <p style="font-size:var(--text-sm); color:var(--ink-600); background:var(--surface-slate); padding:10px 14px; border-radius:10px;">${s.example}</p>
        <div style="margin:12px 0;">${window.SIMULATIONS.getStationVisual(s.num)}</div>
        ${challengeHtml}
      `;

      if (s.challengeType === "choice") {
        const fb = work.querySelector("#fb-st");
        work.querySelectorAll(".option-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            work.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("is-correct", "is-wrong"));
            const ok = btn.dataset.ok === "true";
            btn.classList.add(ok ? "is-correct" : "is-wrong");
            fb.className = "feedback-msg is-show " + (ok ? "is-ok" : "is-err");
            fb.textContent = ok ? s.ok : s.err;
            if (ok) { completed[s.num] = true; renderRail(); updateBadge(); }
          });
        });
      } else if (s.challengeType === "dual-toggle") {
        s.items.forEach((it) => {
          const blk = work.querySelector(`[data-item="${it.id}"]`);
          const fb = blk.querySelector(".feedback-msg");
          blk.querySelectorAll(".tf-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              blk.querySelectorAll(".tf-btn").forEach((b) => b.classList.remove("is-correct", "is-wrong"));
              const ok = btn.dataset.kind === it.answer;
              btn.classList.add(ok ? "is-correct" : "is-wrong");
              fb.className = "feedback-msg is-show " + (ok ? "is-ok" : "is-err");
              fb.textContent = ok ? it.ok : it.err;
              if (ok) {
                st2State[it.id] = true;
                if (st2State["st2-1"] && st2State["st2-2"]) {
                  completed[2] = true;
                  renderRail();
                  updateBadge();
                }
              }
            });
          });
        });
      } else if (s.challengeType === "webpage-click") {
        const fb = work.querySelector("#fb-st4");
        work.querySelectorAll(".mock-clickable").forEach((el) => {
          el.addEventListener("click", () => {
            if (el.dataset.target === "date") {
              el.style.background = "#DCFCE7";
              el.style.border = "2px solid #16A34A";
              fb.className = "feedback-msg is-show is-ok";
              fb.textContent = s.ok;
              completed[4] = true;
              renderRail();
              updateBadge();
            } else {
              fb.className = "feedback-msg is-show is-err";
              fb.textContent = s.err;
            }
          });
        });
      }
    }

    renderRail();
    renderWorkspace();
  }

  /* 5. Tabbed Detective Workspace (LocalStorage) */
  function initZone5() {
    const tabBtns = document.querySelectorAll("#zone-5 .tab-btn");
    const panes = document.querySelectorAll("#zone-5 .tab-pane");
    tabBtns.forEach((b) => {
      b.addEventListener("click", () => {
        tabBtns.forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
        panes.forEach((p) => p.classList.remove("is-active"));
        b.classList.add("is-active");
        b.setAttribute("aria-selected", "true");
        document.getElementById(b.dataset.tab).classList.add("is-active");
      });
    });

    // Tab 1: Practice 4-column table
    const tableMount = document.getElementById("practice-table-mount");
    const savedRows = window.LESSON_APP.getSaved("tab1Rows", [
      { app: "", owner: "", data: "", trust: "" },
      { app: "", owner: "", data: "", trust: "" },
      { app: "", owner: "", data: "", trust: "" }
    ]);

    if (tableMount) {
      tableMount.innerHTML = `
        <div style="margin-bottom:12px; display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
          <span style="font-size:var(--text-sm); font-weight:700;">Gợi ý chọn nhanh ứng dụng:</span>
          ${D.practice5.quickChips.map((c, idx) => `<button type="button" class="btn btn-outline btn-sm quick-app-chip" data-idx="${idx}">+ Điền mẫu ${c.app}</button>`).join("")}
        </div>
        <div class="data-table-wrap">
          <table class="detective-table">
            <thead>
              <tr>
                <th>Ứng dụng (STT)</th>
                <th>a) Tổ chức / cá nhân sở hữu</th>
                <th>b) Dạng thông tin thu thập</th>
                <th>Câu 2: Đánh giá độ tin cậy</th>
              </tr>
            </thead>
            <tbody>
              ${savedRows.map((r, i) => `
                <tr data-row="${i}">
                  <td><input type="text" class="field-input tbl-inp" data-col="app" value="${escapeAttr(r.app)}" placeholder="VD: Facebook..." /></td>
                  <td><input type="text" class="field-input tbl-inp" data-col="owner" value="${escapeAttr(r.owner)}" placeholder="Chủ sở hữu..." /></td>
                  <td><input type="text" class="field-input tbl-inp" data-col="data" value="${escapeAttr(r.data)}" placeholder="Văn bản, ảnh, video..." /></td>
                  <td><input type="text" class="field-input tbl-inp" data-col="trust" value="${escapeAttr(r.trust)}" placeholder="Đánh giá độ tin cậy..." /></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div class="sim-controls" style="margin-top:14px;">
          <button type="button" class="btn btn-purple btn-sm" id="btn-show-ref-5">Xem đáp án tham khảo</button>
          <span style="font-size:var(--text-xs); color:var(--ink-500);" id="ref-lock-note">(Hãy điền ít nhất 1 dòng để mở)</span>
        </div>
        <div id="ref-answers-5" style="display:none; margin-top:14px; background:var(--purple-50); border:1.5px solid var(--purple-200); border-radius:14px; padding:16px;">
          <strong style="display:block; margin-bottom:8px; color:var(--purple-700);">Gợi ý đáp án tham khảo (SGK Luyện tập tr. 13):</strong>
          <ul style="margin:0; padding-left:20px; font-size:var(--text-sm);">
            ${D.practice5.quickChips.map((c) => `<li><strong>${c.app}</strong> (${c.owner}) – Thu thập: ${c.data} → Độ tin cậy: ${c.trust}</li>`).join("")}
          </ul>
        </div>
      `;

      function hasAnyFilled() {
        return savedRows.some((r) => r.app.trim().length > 0 && (r.owner.trim().length > 0 || r.data.trim().length > 0));
      }

      function updateRefAccess() {
        const unlocked = hasAnyFilled();
        const btn = tableMount.querySelector("#btn-show-ref-5");
        const note = tableMount.querySelector("#ref-lock-note");
        btn.disabled = !unlocked;
        note.textContent = unlocked
          ? "Đã mở khoá đáp án tham khảo!"
          : "(Hãy điền ít nhất 1 dòng để mở)";
        if (hasAnyFilled()) window.LESSON_APP.markCheckpoint("tab1", 25, "Hoàn thành bảng phân tích Luyện tập");
      }

      tableMount.querySelectorAll(".tbl-inp").forEach((inp) => {
        inp.addEventListener("input", () => {
          const rowIdx = Number(inp.closest("tr").dataset.row);
          savedRows[rowIdx][inp.dataset.col] = inp.value;
          window.LESSON_APP.setSaved("tab1Rows", savedRows);
          if (inp.dataset.col === "app" && inp.value.trim()) {
            window.SIMULATIONS.renderAppCloud(inp.value.trim());
          }
          updateRefAccess();
        });
      });

      tableMount.querySelectorAll(".quick-app-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const sample = D.practice5.quickChips[Number(chip.dataset.idx)];
          let targetIdx = savedRows.findIndex((r) => !r.app.trim());
          if (targetIdx === -1) targetIdx = Number(chip.dataset.idx);
          savedRows[targetIdx] = { ...sample };
          window.LESSON_APP.setSaved("tab1Rows", savedRows);
          const tr = tableMount.querySelector(`tr[data-row="${targetIdx}"]`);
          tr.querySelector('[data-col="app"]').value = sample.app;
          tr.querySelector('[data-col="owner"]').value = sample.owner;
          tr.querySelector('[data-col="data"]').value = sample.data;
          tr.querySelector('[data-col="trust"]').value = sample.trust;
          window.SIMULATIONS.renderAppCloud(sample.app);
          updateRefAccess();
        });
      });

      tableMount.querySelector("#btn-show-ref-5").addEventListener("click", () => {
        const box = tableMount.querySelector("#ref-answers-5");
        box.style.display = box.style.display === "none" ? "block" : "none";
      });

      updateRefAccess();
    }

    // Tab 2: Vận dụng Dossier
    const dossierMount = document.getElementById("apply-dossier-mount");
    const savedDossier = window.LESSON_APP.getSaved("dossier", {
      heroName: "",
      sourceUrl: "",
      introText: "",
      checks: [false, false, false, false],
      rumorEvent: "",
      rumorSpread: "",
      rumorHarm: ""
    });

    if (dossierMount) {
      dossierMount.innerHTML = `
        <div class="dossier-card" style="margin-bottom:20px;">
          <span class="verified-seal" id="dossier-seal">NGUỒN TIN ĐÃ KIỂM CHỨNG ✓</span>
          <h3 class="panel-title">Khung A (Vận dụng Câu 1 &amp; 2): Hồ sơ nhân vật yêu thích</h3>
          <p style="font-size:var(--text-sm);">Tìm kiếm trên Internet thông tin về một đội bóng, một cầu thủ hoặc một nhân vật mà em yêu thích → Phân tích mức độ tin cậy của nguồn tin tìm được và viết bài giới thiệu ngắn.</p>
          <div class="dossier-2col">
            <div style="display:flex; flex-direction:column; gap:10px;">
              <input type="text" id="dos-hero" class="field-input" value="${escapeAttr(savedDossier.heroName)}" placeholder="Tên đội bóng / cầu thủ / nhân vật yêu thích..." />
              <input type="text" id="dos-url" class="field-input" value="${escapeAttr(savedDossier.sourceUrl)}" placeholder="Dán tên hoặc đường dẫn nguồn tin tìm được..." />
              <textarea id="dos-intro" class="field-textarea" rows="4" placeholder="Bài giới thiệu ngắn và nhận xét về độ tin cậy của nguồn tin...">${escapeHtml(savedDossier.introText)}</textarea>
            </div>
            <div style="background:#FFFFFF; border:1.5px solid var(--border-200); border-radius:14px; padding:16px;">
              <strong style="display:block; margin-bottom:10px;">Checklist kiểm chứng 4 bước (Tích đủ để đóng dấu):</strong>
              <div style="display:flex; flex-direction:column; gap:8px;">
                ${[
                  "1. Nguồn thông tin có thẩm quyền, uy tín",
                  "2. Phân biệt rõ sự kiện với ý kiến cá nhân",
                  "3. Kết luận có số liệu / chứng cứ rõ ràng",
                  "4. Thông tin mới cập nhật, còn tính thời sự"
                ].map((lbl, i) => `
                  <label class="check-chip">
                    <input type="checkbox" class="dos-chk" data-idx="${i}" ${savedDossier.checks[i] ? "checked" : ""} />
                    <span>${lbl}</span>
                  </label>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="dossier-card">
          <h3 class="panel-title">Khung B (Vận dụng Câu 3): Giải mã một tin đồn</h3>
          <p style="font-size:var(--text-sm);">Kể một ví dụ về tin đồn (trong cuộc sống hoặc trên mạng) và trả lời: a) Tin đồn đó xuất hiện từ sự việc nào? b) Tác hại của tin đồn đó là gì?</p>
          <div class="rumor-flow-3col">
            <div style="background:#FFFFFF; padding:14px; border-radius:12px; border:1.5px solid #BFDBFE;">
              <strong style="display:block; margin-bottom:6px; color:var(--blue-700);">1. Sự việc gốc (Câu 3a)</strong>
              <textarea id="rumor-event" class="field-textarea" rows="3" placeholder="Tin đồn xuất hiện từ sự việc nào?">${escapeHtml(savedDossier.rumorEvent)}</textarea>
            </div>
            <div style="background:#FFFFFF; padding:14px; border-radius:12px; border:1.5px solid #FDE68A;">
              <strong style="display:block; margin-bottom:6px; color:var(--amber-700);">2. Tin đồn lan truyền</strong>
              <textarea id="rumor-spread" class="field-textarea" rows="3" placeholder="Nội dung tin đồn đã bị thổi phồng thế nào?">${escapeHtml(savedDossier.rumorSpread)}</textarea>
            </div>
            <div style="background:#FFFFFF; padding:14px; border-radius:12px; border:1.5px solid #FECACA;">
              <strong style="display:block; margin-bottom:6px; color:var(--red-700);">3. Tác hại thực tế (Câu 3b)</strong>
              <textarea id="rumor-harm" class="field-textarea" rows="3" placeholder="Tác hại của tin đồn đó là gì?">${escapeHtml(savedDossier.rumorHarm)}</textarea>
            </div>
          </div>
        </div>
      `;

      const seal = dossierMount.querySelector("#dossier-seal");
      function syncDossier() {
        window.LESSON_APP.setSaved("dossier", savedDossier);
        const allChecked = savedDossier.checks.every(Boolean);
        seal.classList.toggle("is-stamped", allChecked);
        if (savedDossier.heroName.trim() && allChecked) {
          window.LESSON_APP.markCheckpoint("tab2", 30, "Hoàn thành Hồ sơ Thám tử Vận dụng");
        }
      }
      syncDossier();

      dossierMount.querySelector("#dos-hero").addEventListener("input", (e) => { savedDossier.heroName = e.target.value; syncDossier(); });
      dossierMount.querySelector("#dos-url").addEventListener("input", (e) => { savedDossier.sourceUrl = e.target.value; syncDossier(); });
      dossierMount.querySelector("#dos-intro").addEventListener("input", (e) => { savedDossier.introText = e.target.value; syncDossier(); });
      dossierMount.querySelector("#rumor-event").addEventListener("input", (e) => { savedDossier.rumorEvent = e.target.value; syncDossier(); });
      dossierMount.querySelector("#rumor-spread").addEventListener("input", (e) => { savedDossier.rumorSpread = e.target.value; syncDossier(); });
      dossierMount.querySelector("#rumor-harm").addEventListener("input", (e) => { savedDossier.rumorHarm = e.target.value; syncDossier(); });
      dossierMount.querySelectorAll(".dos-chk").forEach((chk) => {
        chk.addEventListener("change", () => {
          savedDossier.checks[Number(chk.dataset.idx)] = chk.checked;
          syncDossier();
        });
      });
    }
  }

  /* 6. Mindmap + Shield Assembly Game */
  function initZone6() {
    const mmMount = document.getElementById("mindmap-mount");
    const shieldMount = document.getElementById("shield-game-mount");

    if (mmMount) {
      const expanded = { m1: true, m2: false, m3: false };
      function renderMindmap() {
        mmMount.innerHTML = `
          <div style="text-align:center; margin-bottom:16px;">
            <span style="display:inline-block; background:linear-gradient(135deg,#2563EB,#7C3AED); color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:999px; font-size:var(--text-base);">
              ${D.mindmap6.center}
            </span>
          </div>
          <div class="warning-3col" style="margin-bottom:0;">
            ${D.mindmap6.branches.map((b) => `
              <div style="border:2px solid ${b.color}; background:${b.bg}; border-radius:16px; padding:14px;">
                <button type="button" class="btn btn-sm mm-toggle-btn" data-id="${b.id}" style="width:100%; justify-content:space-between; background:${b.color}; color:#FFFFFF; margin-bottom:${expanded[b.id] ? "10px" : "0"};">
                  <span>${b.title}</span>
                  <span>${expanded[b.id] ? "▾" : "▸"}</span>
                </button>
                ${expanded[b.id] ? `
                  <ul style="margin:0; padding-left:18px; font-size:var(--text-sm); color:var(--ink-800); display:flex; flex-direction:column; gap:6px;">
                    ${b.items.map((it) => `<li>${it}</li>`).join("")}
                  </ul>
                ` : `<p style="margin:6px 0 0; font-size:var(--text-xs); color:var(--ink-500);">Bấm để mở nhánh kiến thức</p>`}
              </div>
            `).join("")}
          </div>
        `;
        mmMount.querySelectorAll(".mm-toggle-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            expanded[btn.dataset.id] = !expanded[btn.dataset.id];
            renderMindmap();
          });
        });
      }
      renderMindmap();

      document.getElementById("btn-mindmap-expand").addEventListener("click", () => {
        expanded.m1 = expanded.m2 = expanded.m3 = true;
        renderMindmap();
      });
      document.getElementById("btn-mindmap-collapse").addEventListener("click", () => {
        expanded.m1 = expanded.m2 = expanded.m3 = false;
        renderMindmap();
      });
    }

    if (shieldMount) {
      const fitted = [null, null, null, null];
      function renderShieldGame() {
        const count = fitted.filter(Boolean).length;
        const done = count === 4;
        shieldMount.innerHTML = `
          <div style="text-align:center;">
            <svg viewBox="0 0 260 270" width="240" style="margin:0 auto;" role="img" aria-label="Chiếc khiên 4 bước kiểm chứng thông tin">
              <path d="M130 14 L230 50 V135 C230 198 186 240 130 258 C74 240 30 198 30 135 V50 Z" fill="${done ? "#16A34A" : "rgba(255,255,255,0.08)"}" stroke="${done ? "#86EFAC" : "#93C5FD"}" stroke-width="4"/>
              <line x1="130" y1="22" x2="130" y2="250" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
              <line x1="36" y1="126" x2="224" y2="126" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
              <text x="82" y="92" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">${fitted[0] ? "✓ Nguồn tin" : "Bước 1 ?"}</text>
              <text x="178" y="92" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">${fitted[1] ? "✓ Ý kiến/SK" : "Bước 2 ?"}</text>
              <text x="82" y="166" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">${fitted[2] ? "✓ Chứng cứ" : "Bước 3 ?"}</text>
              <text x="178" y="166" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">${fitted[3] ? "✓ Thời sự" : "Bước 4 ?"}</text>
            </svg>
            <div style="font-weight:800; color:${done ? "#86EFAC" : "#E2E8F0"}; margin-top:8px;">
              ${done ? "Chiếc khiên 4 bước đã phát sáng!" : `Đã lắp: ${count} / 4 mảnh ghép chuẩn`}
            </div>
          </div>

          <div>
            <h3 style="color:#FFFFFF; margin-bottom:6px;">Thử thách kết bài: Ghép Chiếc khiên 4 bước</h3>
            <p style="color:#CBD5E1; font-size:var(--text-sm); margin-bottom:12px;">Từ 6 mảnh ghép bên dưới, hãy chọn đúng 4 tiêu chí chuẩn SGK để lắp vào chiếc khiên bảo vệ trước tin giả:</p>
            <div class="piece-grid">
              ${D.shieldGame.pieces.map((p) => {
                const isFit = p.valid && fitted[p.slot];
                return `<button type="button" class="shield-piece-btn ${isFit ? "is-fitted" : ""}" data-id="${p.id}">${isFit ? "✓ " : ""}${p.label}</button>`;
              }).join("")}
            </div>
            <div class="feedback-msg" id="fb-shield"></div>
          </div>
        `;

        const fb = shieldMount.querySelector("#fb-shield");
        shieldMount.querySelectorAll(".shield-piece-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const p = D.shieldGame.pieces.find((x) => x.id === btn.dataset.id);
            if (p.valid) {
              fitted[p.slot] = p.label;
              renderShieldGame();
              const allDone = fitted.every(Boolean);
              if (allDone) {
                window.LESSON_APP.markCheckpoint("shield", 40, "Hoàn thành Chiếc khiên 4 bước kiểm chứng");
                const banner = document.getElementById("completion-banner");
                const sumText = document.getElementById("completion-summary-text");
                if (banner && sumText) {
                  banner.classList.add("is-show");
                  sumText.textContent = `Tổng điểm kinh nghiệm đạt được: ${window.LESSON_APP.getXP()} XP. Em đã nắm vững đặc điểm thông tin số và 4 bước kiểm chứng độ tin cậy của thông tin!`;
                }
              }
            } else {
              btn.classList.add("is-invalid", "is-shaking");
              setTimeout(() => btn.classList.remove("is-shaking"), 420);
              fb.className = "feedback-msg is-show is-err";
              fb.textContent = p.reason;
            }
          });
        });
      }
      renderShieldGame();
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function initAll() {
    renderDidYouKnowBoxes();
    initAssistantText();
    initActivity1A();
    initActivity1B();
    initZone2();
    initZone3();
    initZone4();
    initZone5();
    initZone6();
  }

  return { initAll };
})();
