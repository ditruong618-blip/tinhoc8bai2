/* =========================================================
   CUSTOM SVG SIMULATIONS & VECTOR ILLUSTRATIONS
   ========================================================= */
window.SIMULATIONS = (function () {
  function getBentoIcon(type) {
    const icons = {
      server: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="28" height="10" rx="3" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
        <rect x="4" y="21" width="28" height="10" rx="3" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
        <circle cx="10" cy="10" r="2" fill="#2563EB"/><circle cx="10" cy="26" r="2" fill="#2563EB"/>
        <line x1="16" y1="10" x2="27" y2="10" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
        <line x1="16" y1="26" x2="27" y2="26" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
      tools: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="15" cy="15" r="8" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
        <line x1="21" y1="21" x2="30" y2="30" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
        <path d="M12 15h6M15 12v6" stroke="#7C3AED" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
      shield: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 4L6 9v9c0 7.5 5.1 12.6 12 14 6.9-1.4 12-6.5 12-14V9L18 4z" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
        <path d="M13 18l3.5 3.5L23.5 14" stroke="#16A34A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      copyright: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="13" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
        <path d="M22.5 14.2a5.8 5.8 0 1 0 0 7.6" stroke="#B45309" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`,
      scale: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <line x1="18" y1="6" x2="18" y2="30" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="7" y1="11" x2="29" y2="11" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M7 11l-4 9h8l-4-9zM29 11l-4 9h8l-4-9z" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
        <line x1="12" y1="30" x2="24" y2="30" stroke="#2563EB" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`
    };
    return icons[type] || "";
  }

  /* 0. Hero Digital Globe SVG */
  function renderHeroGlobe(mount) {
    if (!mount) return;
    mount.innerHTML = `
      <svg viewBox="0 0 420 300" width="100%" role="img" aria-label="Quả cầu mạng lưới số hoá dữ liệu thành chuỗi 0 và 1">
        <defs>
          <linearGradient id="heroBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.18"/>
            <stop offset="50%" stop-color="#7C3AED" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#22C55E" stop-opacity="0.18"/>
          </linearGradient>
        </defs>
        <!-- Rotating Network Sphere -->
        <g transform="translate(105,130)">
          <circle cx="0" cy="0" r="68" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.2"/>
          <g style="transform-origin:0 0; animation: spinSlow 24s linear infinite;">
            <ellipse cx="0" cy="0" rx="68" ry="26" fill="none" stroke="#93C5FD" stroke-width="1.6" stroke-dasharray="5 4"/>
            <ellipse cx="0" cy="0" rx="28" ry="68" fill="none" stroke="#93C5FD" stroke-width="1.6" stroke-dasharray="5 4"/>
            <circle cx="-46" cy="-16" r="5" fill="#2563EB"/>
            <circle cx="48" cy="14" r="5" fill="#7C3AED"/>
            <circle cx="6" cy="-54" r="5" fill="#F59E0B"/>
          </g>
          <!-- Floating icons entering beam -->
          <rect x="-42" y="-34" width="24" height="18" rx="3" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.6"/>
          <path d="M-38 -20l5-5 4 4 4-3 5 4" fill="none" stroke="#16A34A" stroke-width="1.5"/>
          <rect x="-12" y="14" width="22" height="26" rx="3" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.6"/>
          <line x1="-7" y1="22" x2="5" y2="22" stroke="#7C3AED" stroke-width="1.6"/>
          <line x1="-7" y1="28" x2="5" y2="28" stroke="#7C3AED" stroke-width="1.6"/>
          <circle cx="34" cy="-22" r="11" fill="#FFFFFF" stroke="#F59E0B" stroke-width="1.6"/>
          <rect x="29" y="-22" width="10" height="7" rx="1.5" fill="#F59E0B"/>
        </g>

        <!-- Conversion Light Beam -> 0101 -->
        <path d="M168 100 L275 82 L275 182 L168 160 Z" fill="url(#heroBeam)"/>
        <path d="M174 115 H270 M174 132 H270 M174 148 H270" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="10 6" style="animation: bitFlow 1.8s linear infinite;"/>
        <text x="192" y="110" fill="#1E3A8A" font-family="monospace" font-size="13" font-weight="700">01011001</text>
        <text x="184" y="128" fill="#6D28D9" font-family="monospace" font-size="13" font-weight="700">10100110</text>
        <text x="195" y="145" fill="#15803D" font-family="monospace" font-size="13" font-weight="700">00111011</text>

        <!-- Laptop + Smartphone -->
        <g transform="translate(278,68)">
          <rect x="0" y="0" width="112" height="74" rx="8" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
          <rect x="7" y="7" width="98" height="58" rx="4" fill="#EFF6FF"/>
          <path d="M18 52 L40 32 L58 46 L76 26 L96 52 Z" fill="#22C55E" opacity="0.8"/>
          <circle cx="84" cy="20" r="6" fill="#F59E0B"/>
          <path d="M-10 74 H122 L114 86 H-2 Z" fill="#94A3B8"/>
        </g>
        <g transform="translate(328,170)">
          <rect x="0" y="0" width="54" height="92" rx="9" fill="#0F172A"/>
          <rect x="5" y="9" width="44" height="72" rx="4" fill="#DBEAFE"/>
          <rect x="11" y="18" width="32" height="22" rx="3" fill="#3B82F6" opacity="0.35"/>
          <text x="11" y="54" fill="#1E3A8A" font-family="monospace" font-size="10" font-weight="700">01101</text>
          <text x="11" y="66" fill="#1E3A8A" font-family="monospace" font-size="10" font-weight="700">10010</text>
        </g>
        <text x="210" y="286" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">Số hoá thông tin thành dãy bit để truyền và lưu trữ</text>
      </svg>`;
  }

  /* 1A. Hình 2.1 Photo Capture & Email Transfer */
  function initH21Sim() {
    const mount = document.getElementById("sim-h21-mount");
    const status = document.getElementById("h21-status");
    const btnSend = document.getElementById("btn-h21-send");
    const btnReset = document.getElementById("btn-h21-reset");
    if (!mount || !btnSend || !btnReset) return;

    function render(step) {
      // step: 0 idle, 1 sent
      const sent = step === 1;
      mount.innerHTML = `
        <svg viewBox="0 0 540 215" width="100%" role="img" aria-label="Mô phỏng Khoa chụp ảnh ruộng bậc thang và gửi cho An qua thư điện tử">
          <!-- Khoa's Desk & Paper Photo -->
          <rect x="12" y="18" width="150" height="178" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.8"/>
          <text x="87" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="800">BÀN CỦA KHOA</text>
          <!-- Paper Terraced Field Photo -->
          <g transform="translate(30,48)">
            <rect x="0" y="0" width="76" height="62" rx="4" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
            <rect x="6" y="6" width="64" height="44" fill="#BAE6FD"/>
            <path d="M6 34 Q24 24 38 32 T70 30 V50 H6 Z" fill="#84CC16"/>
            <path d="M6 40 Q28 32 46 39 T70 38 V50 H6 Z" fill="#65A30D"/>
            <path d="M6 46 Q30 40 50 45 T70 44 V50 H6 Z" fill="#4D7C0F"/>
            <circle cx="54" cy="16" r="5" fill="#FBBF24"/>
            <text x="38" y="59" text-anchor="middle" fill="#78350F" font-size="9" font-weight="700">Ảnh giấy gốc</text>
          </g>
          <!-- Khoa's Smartphone -->
          <g transform="translate(106,96)">
            <rect x="0" y="0" width="44" height="78" rx="7" fill="#0F172A"/>
            <rect x="4" y="8" width="36" height="60" rx="3" fill="${sent ? "#DBEAFE" : "#334155"}"/>
            ${sent ? `
              <path d="M6 45 Q18 37 26 43 T40 41 V66 H6 Z" fill="#65A30D"/>
              <text x="22" y="22" text-anchor="middle" fill="#1D4ED8" font-size="8" font-weight="800">BẢN SỐ</text>
            ` : `<text x="22" y="42" text-anchor="middle" fill="#CBD5E1" font-size="8">Sẵn sàng</text>`}
          </g>
          ${sent ? `<circle cx="128" cy="100" r="14" fill="#FDE047" opacity="0.6"/>` : ""}

          <!-- Encoder Tube + Internet Cloud -->
          <g transform="translate(174,56)">
            <rect x="0" y="34" width="96" height="32" rx="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
            <text x="48" y="54" text-anchor="middle" fill="#1D4ED8" font-family="monospace" font-size="11" font-weight="800">${sent ? "01011001..." : "Mã hoá bit"}</text>
            <!-- Cloud -->
            <path d="M126 62 H186 a16 16 0 0 0 2-32 a22 22 0 0 0-42-6 a18 18 0 0 0-20 38z" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>
            <text x="156" y="50" text-anchor="middle" fill="#0369A1" font-size="10" font-weight="800">Internet</text>
            ${sent ? `
              <path d="M98 50 H126" stroke="#2563EB" stroke-width="2.4" stroke-dasharray="5 3"/>
              <path d="M188 50 H212" stroke="#16A34A" stroke-width="2.4" stroke-dasharray="5 3"/>
              <rect x="142" y="14" width="28" height="18" rx="3" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.8"/>
              <path d="M142 15 L156 24 L170 15" fill="none" stroke="#2563EB" stroke-width="1.6"/>
            ` : ""}
          </g>

          <!-- An's Computer -->
          <rect x="392" y="18" width="136" height="178" rx="12" fill="${sent ? "#ECFDF5" : "#F8FAFC"}" stroke="${sent ? "#16A34A" : "#CBD5E1"}" stroke-width="1.8"/>
          <text x="460" y="38" text-anchor="middle" fill="${sent ? "#15803D" : "#475569"}" font-size="12" font-weight="800">MÁY TÍNH CỦA AN</text>
          <rect x="408" y="54" width="104" height="74" rx="6" fill="#0F172A"/>
          <rect x="414" y="60" width="92" height="60" rx="3" fill="${sent ? "#BAE6FD" : "#1E293B"}"/>
          ${sent ? `
            <path d="M414 96 Q442 84 466 93 T506 90 V120 H414 Z" fill="#84CC16"/>
            <path d="M414 106 Q446 98 472 105 T506 103 V120 H414 Z" fill="#4D7C0F"/>
            <circle cx="486" cy="72" r="6" fill="#FBBF24"/>
            <text x="460" y="154" text-anchor="middle" fill="#15803D" font-size="11" font-weight="800">Đã nhận qua Email!</text>
          ` : `<text x="460" y="94" text-anchor="middle" fill="#94A3B8" font-size="10">Chờ thư điện tử...</text>`}
          <rect x="444" y="128" width="32" height="10" fill="#64748B"/>
          <rect x="428" y="138" width="64" height="6" rx="3" fill="#475569"/>
        </svg>`;
    }

    render(0);
    btnSend.addEventListener("click", () => {
      render(1);
      status.className = "sim-status-banner is-ok";
      status.textContent = "Kết quả: Ảnh giấy vẫn trên bàn Khoa, bản số vẫn trên điện thoại Khoa, và một bản giống hệt đã hiện trên máy tính của An!";
      window.LESSON_APP && window.LESSON_APP.markSimUsed("h21");
    });
    btnReset.addEventListener("click", () => {
      render(0);
      status.className = "sim-status-banner";
      status.textContent = "Trạng thái: Ảnh giấy đang nằm trên bàn Khoa. Nhấn \"Chụp & Gửi\" để quan sát.";
    });
  }

  /* 1B. Mini Bit Encoder Lab */
  function initBitLab() {
    const mount = document.getElementById("sim-bit-lab-mount");
    if (!mount) return;
    const pixels = Array(16).fill(0);
    pixels[5] = 1; pixels[6] = 1; pixels[9] = 1; pixels[10] = 1;

    mount.innerHTML = `
      <div class="lab-tabs">
        <button type="button" class="lab-tab-btn is-active" data-mode="pixel">Ảnh điểm màu (4×4)</button>
        <button type="button" class="lab-tab-btn" data-mode="text">Chữ cái</button>
        <button type="button" class="lab-tab-btn" data-mode="note">Âm thanh</button>
      </div>
      <div id="bit-mode-pixel">
        <p style="font-size:var(--text-xs); color:var(--ink-600); margin-bottom:8px;">Bấm vào các ô để bật/tắt điểm ảnh (1 = tô xanh, 0 = trắng):</p>
        <div class="pixel-grid" id="pixel-grid"></div>
      </div>
      <div id="bit-mode-text" style="display:none; margin-bottom:10px;">
        <label style="font-size:var(--text-xs); font-weight:700; display:block; margin-bottom:6px;" for="bit-text-input">Nhập từ ngắn (tối đa 6 kí tự):</label>
        <input type="text" id="bit-text-input" class="field-input" maxlength="6" value="TIN 8" />
      </div>
      <div id="bit-mode-note" style="display:none; margin-bottom:10px;">
        <div class="sim-controls">
          <button type="button" class="btn btn-outline btn-sm bit-note-btn" data-bits="01000100 01001111">Nốt Đồ (C4)</button>
          <button type="button" class="btn btn-outline btn-sm bit-note-btn" data-bits="01010010 01000101">Nốt Rê (D4)</button>
          <button type="button" class="btn btn-outline btn-sm bit-note-btn" data-bits="01001101 01001001">Nốt Mi (E4)</button>
        </div>
      </div>
      <div style="font-size:var(--text-xs); font-weight:700; margin-bottom:4px;">Dãy bit tương ứng:</div>
      <div class="bit-output" id="bit-output"></div>
    `;

    const grid = mount.querySelector("#pixel-grid");
    const output = mount.querySelector("#bit-output");
    const textInput = mount.querySelector("#bit-text-input");
    let currentNoteBits = "01000100 01001111";

    function updatePixelOutput() {
      output.textContent = pixels.join("").replace(/(.{4})/g, "$1 ").trim();
    }

    pixels.forEach((val, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pixel-cell" + (val ? " is-on" : "");
      btn.setAttribute("aria-label", "Ô điểm ảnh " + (idx + 1));
      btn.addEventListener("click", () => {
        pixels[idx] = pixels[idx] ? 0 : 1;
        btn.classList.toggle("is-on", pixels[idx] === 1);
        updatePixelOutput();
      });
      grid.appendChild(btn);
    });
    updatePixelOutput();

    function updateTextOutput() {
      const str = textInput.value || "A";
      output.textContent = Array.from(str)
        .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0"))
        .join(" ");
    }
    textInput.addEventListener("input", updateTextOutput);

    mount.querySelectorAll(".bit-note-btn").forEach((b) => {
      b.addEventListener("click", () => {
        currentNoteBits = b.dataset.bits;
        output.textContent = currentNoteBits;
      });
    });

    mount.querySelectorAll(".lab-tab-btn").forEach((tab) => {
      tab.addEventListener("click", () => {
        mount.querySelectorAll(".lab-tab-btn").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        const mode = tab.dataset.mode;
        mount.querySelector("#bit-mode-pixel").style.display = mode === "pixel" ? "block" : "none";
        mount.querySelector("#bit-mode-text").style.display = mode === "text" ? "block" : "none";
        mount.querySelector("#bit-mode-note").style.display = mode === "note" ? "block" : "none";
        if (mode === "pixel") updatePixelOutput();
        if (mode === "text") updateTextOutput();
        if (mode === "note") output.textContent = currentNoteBits;
      });
    });
  }

  /* 1C. Viral Sync & Delete Network Sandbox */
  function initViralSim() {
    const mount = document.getElementById("sim-viral-mount");
    const status = document.getElementById("viral-status");
    const btnSync = document.getElementById("btn-viral-sync");
    const btnDel = document.getElementById("btn-viral-delete");
    const btnReset = document.getElementById("btn-viral-reset");
    if (!mount || !btnSync || !btnDel || !btnReset) return;

    // state: 0 initial (1 phone), 1 synced (1 center + 3 tier1 + 6 tier2 = 9 copies), 2 center deleted (center gray, 9 alive)
    let state = 0;

    const tier1 = [
      { x: 110, y: 55, label: "Laptop" },
      { x: 110, y: 125, label: "Máy tính bảng" },
      { x: 110, y: 195, label: "Đám mây" }
    ];
    const tier2 = [
      { x: 430, y: 34, label: "Bạn A", from: 0 },
      { x: 430, y: 74, label: "Bạn B", from: 0 },
      { x: 430, y: 114, label: "Bạn C", from: 1 },
      { x: 430, y: 150, label: "Bạn D", from: 1 },
      { x: 430, y: 186, label: "Bạn E", from: 2 },
      { x: 430, y: 222, label: "Bạn F", from: 2 }
    ];

    function render() {
      const synced = state >= 1;
      const centerDeleted = state === 2;
      const cx = 265, cy = 125;

      let lines = "";
      let nodes = "";
      if (synced) {
        tier1.forEach((n) => {
          lines += `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="${centerDeleted ? "#94A3B8" : "#3B82F6"}" stroke-width="2" stroke-dasharray="5 3"/>`;
          nodes += `
            <g transform="translate(${n.x - 42}, ${n.y - 18})">
              <rect width="84" height="36" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
              <text x="42" y="22" text-anchor="middle" fill="#15803D" font-size="11" font-weight="800">${n.label} ✓</text>
            </g>`;
        });
        tier2.forEach((n) => {
          const src = tier1[n.from];
          lines += `<line x1="${src.x + 42}" y1="${src.y}" x2="${n.x - 40}" y2="${n.y}" stroke="#22C55E" stroke-width="1.8"/>`;
          nodes += `
            <g transform="translate(${n.x - 40}, ${n.y - 14})">
              <rect width="80" height="28" rx="7" fill="#ECFDF5" stroke="#22C55E" stroke-width="1.8"/>
              <text x="40" y="18" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">${n.label} ✓</text>
            </g>`;
        });
      }

      mount.innerHTML = `
        <svg viewBox="0 0 540 250" width="100%" role="img" aria-label="Sơ đồ mạng lưới đồng bộ và thử nghiệm xoá tệp ảnh">
          ${lines}
          ${nodes}
          <!-- Center Phone -->
          <g transform="translate(${cx - 42}, ${cy - 44})">
            <rect width="84" height="88" rx="12" fill="${centerDeleted ? "#E2E8F0" : "#1E293B"}" stroke="${centerDeleted ? "#94A3B8" : "#2563EB"}" stroke-width="2.5"/>
            <rect x="8" y="10" width="68" height="54" rx="5" fill="${centerDeleted ? "#F1F5F9" : "#DBEAFE"}"/>
            <text x="42" y="40" text-anchor="middle" fill="${centerDeleted ? "#64748B" : "#1D4ED8"}" font-size="11" font-weight="800">${centerDeleted ? "Đã xoá!" : "Ảnh gốc"}</text>
            <text x="42" y="78" text-anchor="middle" fill="${centerDeleted ? "#475569" : "#FFFFFF"}" font-size="9.5" font-weight="700">Điện thoại tôi</text>
          </g>
        </svg>`;
    }

    render();
    btnSync.addEventListener("click", () => {
      state = 1;
      render();
      btnDel.disabled = false;
      status.className = "sim-status-banner is-ok";
      status.textContent = "Tệp ảnh đã đồng bộ sang 3 thiết bị và lan truyền tới 6 thiết bị bạn bè (tổng 9 bản sao đang hoạt động)!";
    });
    btnDel.addEventListener("click", () => {
      state = 2;
      render();
      status.className = "sim-status-banner is-warn";
      status.textContent = "Các bản sao đã lan truyền vẫn tồn tại! Ảnh trên điện thoại của bạn đã chuyển xám, nhưng 9 bản sao ở thiết bị khác vẫn sáng nguyên.";
      window.LESSON_APP && window.LESSON_APP.markSimUsed("viral");
    });
    btnReset.addEventListener("click", () => {
      state = 0;
      render();
      btnDel.disabled = true;
      status.className = "sim-status-banner";
      status.textContent = "Bấm \"Chia sẻ & Đồng bộ\" để quan sát tốc độ nhân bản trên các thiết bị.";
    });
  }

  /* 2. Hình 2.2 Social Post Composite & Privacy Simulator */
  function initSocialSim() {
    const mount = document.getElementById("sim-social-mount");
    const badge = document.getElementById("social-privacy-badge");
    if (!mount) return;

    let blend = 0;
    let posted = false;
    let privacy = "public"; // public | friends | onlyme

    mount.innerHTML = `
      <div style="margin-bottom:12px;">
        <svg viewBox="0 0 380 205" width="100%" style="border-radius:12px; border:1.5px solid #E2E8F0;">
          <!-- Room Background -->
          <rect width="380" height="205" fill="#F1F5F9"/>
          <rect x="28" y="24" width="84" height="58" rx="4" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="278" y="42" width="76" height="110" rx="4" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="2"/>
          <text x="190" y="28" text-anchor="middle" fill="#64748B" font-size="11" font-weight="700">Trong phòng của An</text>
          <!-- Lào Cai Terraced Field Overlay (fades in with slider) -->
          <g id="social-bg-laocai" opacity="0">
            <rect width="380" height="205" fill="#7DD3FC"/>
            <circle cx="320" cy="40" r="18" fill="#FDE047"/>
            <path d="M0 118 Q95 85 190 112 T380 105 V205 H0 Z" fill="#84CC16"/>
            <path d="M0 140 Q105 112 205 136 T380 128 V205 H0 Z" fill="#65A30D"/>
            <path d="M0 165 Q115 142 225 162 T380 156 V205 H0 Z" fill="#4D7C0F"/>
            <rect x="12" y="12" width="175" height="24" rx="12" fill="rgba(15,23,42,0.72)"/>
            <text x="100" y="28" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">Nền ruộng bậc thang Lào Cai</text>
          </g>
          <!-- Student An Foreground -->
          <g transform="translate(152,68)">
            <path d="M12 137 C14 96, 62 96, 64 137 Z" fill="#2563EB"/>
            <path d="M27 98 L38 112 L49 98 Z" fill="#FFFFFF"/>
            <circle cx="38" cy="64" r="24" fill="#FDE68A"/>
            <path d="M15 58 C15 36, 61 36, 61 58 C53 48, 23 48, 15 58 Z" fill="#1E293B"/>
            <circle cx="30" cy="64" r="2.5" fill="#0F172A"/>
            <circle cx="46" cy="64" r="2.5" fill="#0F172A"/>
            <path d="M31 73 Q38 79 45 73" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round"/>
          </g>
        </svg>
      </div>
      <div style="margin-bottom:12px;">
        <label for="social-blend-slider" style="display:flex; justify-content:space-between; font-size:var(--text-xs); font-weight:700; margin-bottom:4px;">
          <span>Thanh trượt "Chỉnh sửa &amp; ghép nền ảnh":</span>
          <span id="social-blend-val">0%</span>
        </label>
        <input type="range" id="social-blend-slider" min="0" max="100" value="0" style="width:100%; accent-color:#7C3AED;" />
        <div id="social-warning-chip" class="sim-status-banner is-warn" style="display:none; margin-top:8px;">
          Ảnh ghép nền Lào Cai ≠ An đã tới Lào Cai
        </div>
      </div>
      <div style="border-top:1px solid #E2E8F0; padding-top:12px;">
        <div class="sim-controls">
          <button type="button" class="btn btn-purple btn-sm" id="btn-social-post">Đăng lên mạng xã hội</button>
        </div>
        <div class="privacy-pills" id="privacy-pills" style="display:none;">
          <button type="button" class="privacy-pill is-active" data-priv="public">Công khai</button>
          <button type="button" class="privacy-pill" data-priv="friends">Bạn bè</button>
          <button type="button" class="privacy-pill" data-priv="onlyme">Chỉ mình tôi</button>
        </div>
        <div class="audience-grid" id="audience-grid" style="display:none;">
          <span class="audience-chip" data-role="an">An (chủ tài khoản)</span>
          <span class="audience-chip" data-role="khoa">Khoa &amp; Bạn bè lớp 8</span>
          <span class="audience-chip" data-role="stranger">Người lạ trên Internet</span>
        </div>
      </div>
    `;

    const bgLaocai = mount.querySelector("#social-bg-laocai");
    const slider = mount.querySelector("#social-blend-slider");
    const blendVal = mount.querySelector("#social-blend-val");
    const warnChip = mount.querySelector("#social-warning-chip");
    const btnPost = mount.querySelector("#btn-social-post");
    const pills = mount.querySelector("#privacy-pills");
    const audience = mount.querySelector("#audience-grid");

    function updateAudience() {
      const chips = audience.querySelectorAll(".audience-chip");
      chips.forEach((c) => {
        const role = c.dataset.role;
        const ok =
          role === "an" ||
          (privacy === "friends" && role === "khoa") ||
          privacy === "public";
        c.classList.toggle("can-see", ok);
      });
      if (badge) {
        badge.textContent =
          privacy === "public"
            ? "Chế độ: Công khai"
            : privacy === "friends"
            ? "Chế độ: Bạn bè"
            : "Chế độ: Chỉ mình tôi";
      }
    }

    slider.addEventListener("input", () => {
      blend = Number(slider.value);
      blendVal.textContent = blend + "%";
      bgLaocai.setAttribute("opacity", (blend / 100).toFixed(2));
      warnChip.style.display = blend >= 50 ? "block" : "none";
    });

    btnPost.addEventListener("click", () => {
      posted = true;
      pills.style.display = "flex";
      audience.style.display = "flex";
      btnPost.textContent = "Đã đăng lên trang cá nhân ✓";
      updateAudience();
      window.LESSON_APP && window.LESSON_APP.markSimUsed("social");
    });

    pills.querySelectorAll(".privacy-pill").forEach((p) => {
      p.addEventListener("click", () => {
        pills.querySelectorAll(".privacy-pill").forEach((x) => x.classList.remove("is-active"));
        p.classList.add("is-active");
        privacy = p.dataset.priv;
        updateAudience();
      });
    });
  }

  /* 3A. Hình 2.3 Electronic Newspaper Banner */
  function renderH23Visual() {
    const mount = document.getElementById("sim-h23-mount");
    if (!mount) return;
    mount.innerHTML = `
      <svg viewBox="0 0 460 120" width="100%" role="img" aria-label="Minh hoạ Hình 2.3 Tin giả trên báo điện tử">
        <rect x="4" y="6" width="452" height="108" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.8"/>
        <rect x="18" y="18" width="110" height="84" rx="8" fill="#1E293B"/>
        <rect x="24" y="24" width="98" height="22" rx="4" fill="#DC2626"/>
        <text x="73" y="39" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">NEWS</text>
        <rect x="24" y="52" width="98" height="42" rx="4" fill="#F1F5F9"/>
        <line x1="30" y1="62" x2="114" y2="62" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="74" x2="98" y2="74" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="86" x2="84" y2="86" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
        <!-- FAKE Stamp + Magnifier -->
        <g transform="translate(82,62) rotate(-14)">
          <rect x="-26" y="-12" width="52" height="24" rx="4" fill="rgba(255,255,255,0.9)" stroke="#DC2626" stroke-width="2.5"/>
          <text x="0" y="5" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="800">FAKE</text>
        </g>
        <text x="148" y="46" fill="#0F172A" font-size="15" font-weight="800">Hình 2.3: Tin giả trên mạng Internet</text>
        <text x="148" y="70" fill="#475569" font-size="12.5">Hãy bấm "Soi tin &amp; Đóng dấu FAKE" trên từng bản tin bên dưới</text>
        <text x="148" y="90" fill="#475569" font-size="12.5">và ghép đúng tác hại thực tế của chúng!</text>
      </svg>`;
  }

  /* 3B. Branching Decision Tree SVG */
  function initDecisionTree() {
    const mount = document.getElementById("sim-decision-mount");
    if (!mount) return;
    const explored = { left: false, right: false };

    function render(active) {
      const leftLit = active === "left";
      const rightLit = active === "right";
      mount.innerHTML = `
        <div class="sim-stage">
          <svg viewBox="0 0 640 250" width="100%" role="img" aria-label="Sơ đồ phân nhánh Ngã rẽ quyết định">
            <!-- Root Situation Node -->
            <rect x="155" y="10" width="330" height="58" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.2"/>
            <text x="320" y="34" text-anchor="middle" fill="#92400E" font-size="12.5" font-weight="800">TÌNH HUỐNG QUẢNG CÁO QUÁ MỨC</text>
            <text x="320" y="54" text-anchor="middle" fill="#78350F" font-size="12">"Giày thể thao chính hãng giảm 99%, chỉ 50.000đ!"</text>

            <!-- Paths -->
            <path d="M245 68 C245 108, 155 98, 155 138" fill="none" stroke="${leftLit ? "#DC2626" : "#CBD5E1"}" stroke-width="${leftLit ? 4 : 2.5}"/>
            <path d="M395 68 C395 108, 485 98, 485 138" fill="none" stroke="${rightLit ? "#16A34A" : "#CBD5E1"}" stroke-width="${rightLit ? 4 : 2.5}"/>

            <!-- Left Outcome -->
            <rect x="24" y="140" width="262" height="92" rx="12" fill="${leftLit ? "#FEF2F2" : "#FFFFFF"}" stroke="${leftLit ? "#DC2626" : "#CBD5E1"}" stroke-width="2.2"/>
            <text x="155" y="164" text-anchor="middle" fill="#B91C1C" font-size="12.5" font-weight="800">Nhánh trái: Tin ngay quảng cáo</text>
            <text x="155" y="186" text-anchor="middle" fill="#334155" font-size="11.5">${leftLit ? "✕ Ví tiền rỗng, nhận hàng kém chất lượng" : "Bấm nút bên dưới để xem hậu quả"}</text>
            <text x="155" y="210" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="800">${leftLit ? "Kết quả: Tiêu tiền một cách lãng phí!" : ""}</text>

            <!-- Right Outcome -->
            <rect x="354" y="140" width="262" height="92" rx="12" fill="${rightLit ? "#ECFDF5" : "#FFFFFF"}" stroke="${rightLit ? "#16A34A" : "#CBD5E1"}" stroke-width="2.2"/>
            <text x="485" y="164" text-anchor="middle" fill="#15803D" font-size="12.5" font-weight="800">Nhánh phải: Kiểm tra nguồn uy tín</text>
            <text x="485" y="186" text-anchor="middle" fill="#334155" font-size="11.5">${rightLit ? "✓ Phát hiện trang bán hàng giả mạo" : "Bấm nút bên dưới để xem kết quả"}</text>
            <text x="485" y="210" text-anchor="middle" fill="#16A34A" font-size="12" font-weight="800">${rightLit ? "Kết quả: Tránh bị lừa – Quyết định đúng!" : ""}</text>
          </svg>
        </div>
        <div class="sim-controls" style="justify-content:space-between;">
          <div class="sim-controls">
            <button type="button" class="btn btn-danger btn-sm" id="btn-branch-left">Thử nhánh trái: Tin ngay quảng cáo</button>
            <button type="button" class="btn btn-success btn-sm" id="btn-branch-right">Thử nhánh phải: Kiểm tra nguồn tin</button>
          </div>
          <span class="zone-pill pill-blue" style="margin:0;">Đã khám phá: ${(explored.left ? 1 : 0) + (explored.right ? 1 : 0)} / 2 nhánh</span>
        </div>
      `;
      mount.querySelector("#btn-branch-left").addEventListener("click", () => {
        explored.left = true;
        render("left");
        if (explored.left && explored.right) window.LESSON_APP && window.LESSON_APP.markSimUsed("decision");
      });
      mount.querySelector("#btn-branch-right").addEventListener("click", () => {
        explored.right = true;
        render("right");
        if (explored.left && explored.right) window.LESSON_APP && window.LESSON_APP.markSimUsed("decision");
      });
    }
    render(null);
  }

  /* 4. Station Micro-Illustrations */
  function getStationVisual(num) {
    if (num === 1) {
      return `<svg viewBox="0 0 420 96" width="100%" role="img" aria-label="Cán cân so sánh nguồn chính thống và blog">
        <rect x="4" y="4" width="412" height="88" rx="10" fill="#F0FDFA" stroke="#99F6E4"/>
        <line x1="210" y1="16" x2="210" y2="80" stroke="#0F766E" stroke-width="2.5"/>
        <line x1="100" y1="34" x2="320" y2="22" stroke="#0F766E" stroke-width="2.5"/>
        <rect x="46" y="40" width="110" height="34" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
        <text x="101" y="61" text-anchor="middle" fill="#15803D" font-size="11.5" font-weight="800">.gov.vn / .edu.vn ✓</text>
        <rect x="266" y="28" width="110" height="30" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
        <text x="321" y="47" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">Blog ẩn danh ?</text>
      </svg>`;
    }
    if (num === 2) {
      return `<svg viewBox="0 0 420 96" width="100%" role="img" aria-label="So sánh Ý kiến và Sự kiện">
        <rect x="4" y="4" width="412" height="88" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <rect x="16" y="16" width="184" height="64" rx="8" fill="#FFF7ED" stroke="#F97316" stroke-width="1.8"/>
        <text x="108" y="38" text-anchor="middle" fill="#C2410C" font-size="12" font-weight="800">Ý KIẾN (Cảm xúc, định kiến)</text>
        <text x="108" y="58" text-anchor="middle" fill="#7C2D12" font-size="11">"Tôi tin rằng..." → Tin cậy thấp</text>
        <rect x="220" y="16" width="184" height="64" rx="8" fill="#ECFDF5" stroke="#16A34A" stroke-width="1.8"/>
        <text x="312" y="38" text-anchor="middle" fill="#15803D" font-size="12" font-weight="800">SỰ KIỆN (Thực tế, số liệu)</text>
        <text x="312" y="58" text-anchor="middle" fill="#14532D" font-size="11">Kiểm chứng được → Tin cậy cao</text>
      </svg>`;
    }
    if (num === 3) {
      return `<svg viewBox="0 0 420 96" width="100%" role="img" aria-label="Thanh đo độ tin cậy khi thiếu chứng cứ">
        <rect x="4" y="4" width="412" height="88" rx="10" fill="#FFFBEB" stroke="#FDE68A"/>
        <text x="20" y="32" fill="#92400E" font-size="12" font-weight="800">Thanh đo độ tin cậy (Trust Meter): Không tìm thấy chứng cứ!</text>
        <rect x="20" y="44" width="380" height="18" rx="9" fill="#E2E8F0"/>
        <rect x="20" y="44" width="95" height="18" rx="9" fill="#F97316"/>
        <text x="20" y="80" fill="#B45309" font-size="11.5" font-weight="700">Mức độ: Rất thấp (Kết luận chỉ mang tính chủ quan cá nhân)</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 420 96" width="100%" role="img" aria-label="So sánh ngày đăng cũ và mới cập nhật">
      <rect x="4" y="4" width="412" height="88" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
      <rect x="18" y="16" width="176" height="64" rx="8" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.5"/>
      <text x="106" y="38" text-anchor="middle" fill="#64748B" font-size="12" font-weight="800">Bài đăng năm 2015</text>
      <text x="106" y="58" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="800">[ ĐÃ CŨ / LỖI THỜI ]</text>
      <rect x="226" y="16" width="176" height="64" rx="8" fill="#ECFDF5" stroke="#16A34A" stroke-width="2"/>
      <text x="314" y="38" text-anchor="middle" fill="#15803D" font-size="12" font-weight="800">Cập nhật Hôm nay</text>
      <text x="314" y="58" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">✓ Còn tính thời sự</text>
    </svg>`;
  }

  /* 5. App Data Cloud Flow */
  function renderAppCloud(appName) {
    const mount = document.getElementById("sim-app-cloud-mount");
    if (!mount) return;
    const label = appName || "Ứng dụng số";
    mount.innerHTML = `
      <svg viewBox="0 0 640 100" width="100%" role="img" aria-label="Minh hoạ các dạng dữ liệu truyền vào đám mây lưu trữ">
        <rect x="2" y="4" width="636" height="92" rx="12" fill="#F8FAFC" stroke="#DBEAFE" stroke-width="1.6"/>
        <rect x="16" y="24" width="130" height="52" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
        <text x="81" y="54" text-anchor="middle" fill="#1D4ED8" font-size="13" font-weight="800">${label}</text>
        <path d="M152 50 H456" stroke="#3B82F6" stroke-width="2.5" stroke-dasharray="8 6" style="animation: bitFlow 1.6s linear infinite;"/>
        <rect x="176" y="16" width="66" height="24" rx="12" fill="#FFFFFF" stroke="#93C5FD"/><text x="209" y="32" text-anchor="middle" fill="#1E40AF" font-size="10.5" font-weight="700">Văn bản</text>
        <rect x="252" y="60" width="66" height="24" rx="12" fill="#FFFFFF" stroke="#93C5FD"/><text x="285" y="76" text-anchor="middle" fill="#1E40AF" font-size="10.5" font-weight="700">Hình ảnh</text>
        <rect x="316" y="16" width="58" height="24" rx="12" fill="#FFFFFF" stroke="#93C5FD"/><text x="345" y="32" text-anchor="middle" fill="#1E40AF" font-size="10.5" font-weight="700">Video</text>
        <rect x="380" y="60" width="68" height="24" rx="12" fill="#FFFFFF" stroke="#93C5FD"/><text x="414" y="76" text-anchor="middle" fill="#1E40AF" font-size="10.5" font-weight="700">Vị trí GPS</text>
        <path d="M472 72 H590 a18 18 0 0 0 2-36 a24 24 0 0 0-46-6 a20 20 0 0 0-22 42z" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
        <text x="532" y="54" text-anchor="middle" fill="#1E3A8A" font-size="11.5" font-weight="800">Máy chủ lưu trữ</text>
      </svg>`;
  }

  function initAll() {
    renderHeroGlobe(document.getElementById("sim-hero-globe"));
    initH21Sim();
    initBitLab();
    initViralSim();
    initSocialSim();
    renderH23Visual();
    initDecisionTree();
    renderAppCloud("Ứng dụng của em");
  }

  return {
    initAll,
    getBentoIcon,
    getStationVisual,
    renderAppCloud
  };
})();
