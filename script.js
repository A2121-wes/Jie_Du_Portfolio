/* ============================================================
   jie_du.js — snap timeline, neon spine, drifting symbols
   ============================================================ */

const TIMELINE = [
  {
    theme: "blueprint", file: "purdue.edu", lang: "education",
    when: "Apr 2026 – May 2029 (expected)",
    title: "B.S. Electrical Engineering",
    org: "Purdue University — West Lafayette, IN",
    tags: ["Purdue ECE", "Electrical Engineering", "Transfer", "Class of '29"],
    peek: "Purdue ECE — one of the top-ranked electrical & computer engineering programs in the U.S.",
    bullets: [
      "Bachelor of Science in Electrical Engineering, April 2026 – May 2029 (expected).",
      "Coursework focused on circuits, digital systems, signals, and embedded computing.",
      "Continuing hands-on research in embedded firmware and reconfigurable hardware alongside the degree."
    ],
    footer: "education.push({ school: \"Purdue\", major: \"EE\" });"
  },
  {
    theme: "blueprint", file: "hccs.edu", lang: "education",
    when: "Aug 2024 – May 2026",
    title: "A.S. Electrical Engineering — GPA 4.0",
    org: "Houston Community College",
    tags: ["GPA 4.0", "Associate of Science", "Houston, TX"],
    peek: "Associate of Science in Electrical Engineering completed with a perfect 4.0 GPA.",
    bullets: [
      "A.S. in Electrical Engineering with a 4.0 cumulative GPA.",
      "Completed the full lower-division engineering math and physics sequence while serving in the Army Reserve.",
      "Built the foundation that led directly into FPGA and embedded systems research roles."
    ],
    footer: "assert(gpa === 4.0);"
  },
  {
    theme: "lidar", file: "ncalm_firmware.cpp", lang: "c++",
    when: "May 2026 – Aug 2026 · Houston, TX",
    title: "Undergraduate Student Researcher (REU)",
    org: "National Center for Airborne Laser Mapping (NCALM), University of Houston",
    tags: ["ATmega328P", "GNSS/INS", "1 PPS", "OpenCV", "Raspberry Pi", "RS-232"],
    peek: "Bare-metal C++ firmware syncing two separate platforms to microseconds off a GPS 1 PPS reference — no wired clock between them.",
    bullets: [
      "Developed bare-metal C++ firmware on an ATmega328P integrating UART GNSS, I²C IMU, SPI storage, and GPIO laser control, with microsecond-accurate triggering from a GPS 1 PPS reference enabling two separate platforms to synchronize without a wired clock.",
      "Diagnosed a non-functional GNSS interface by writing a diagnostic utility that swept baud rates against serial polarities and dumped raw UART bytes, identifying undocumented inverted RS-232 signaling and a non-default baud rate.",
      "Built embedded Linux acquisition in Python on Raspberry Pi parsing NovAtel SPAN-IGM GNSS/INS messages for real-time position and attitude logging, and post-processing in OpenCV for spot localization and least-squares coordinate recovery."
    ],
    footer: "ISR(TIMER1_CAPT_vect) { /* 1 PPS edge → fire laser */ }"
  },
  {
    theme: "fpga", file: "cnn_accel.v", lang: "verilog",
    when: "Aug 2025 – Nov 2025 · Los Angeles, CA",
    title: "Undergraduate Student Researcher — FPGA Deep Learning Accelerators",
    org: "University of California, Los Angeles (UCLA), Marković Lab",
    tags: ["Verilog", "Vivado", "Xilinx FPGA", "PyTorch", "Quantization", "Pruning"],
    peek: "Custom RTL datapaths for CNN inference on Xilinx FPGAs — plus the model-side quantization and pruning to fit them.",
    bullets: [
      "Designed and implemented custom hardware accelerators for convolutional neural network (CNN) inference on Xilinx FPGAs using Verilog and Vivado, engineering parallel datapath architectures to address computational bottlenecks.",
      "Optimized neural network models for hardware deployment via quantization and pruning using PyTorch and C/C++, accelerating inference on custom FPGA hardware."
    ],
    footer: "always @(posedge clk) acc <= acc + w * x;"
  },
  {
    theme: "military", file: "comms_25U.sh", lang: "operations",
    when: "Jun 2023 – Present · 3+ yrs",
    title: "Signal Support Systems Specialist (25U)",
    org: "United States Army Reserve — Houston, TX",
    tags: ["SATCOM", "Tactical Radio", "COMSEC", "Network Defense", "Honor Graduate"],
    peek: "Tactical comms across desert, rainforest, and mountain environments at 100% system readiness. Distinguished Honor Graduate (AIT).",
    bullets: [
      "Engineer and administer tactical communication networks: configure satellite communication systems, tactical radios, and network devices, implementing encryption protocols (COMSEC) to secure mission-critical data transmissions.",
      "Troubleshoot complex hardware/software faults across desert, rainforest, and mountainous environments, maintaining 100% system readiness — including diagnosing signal loss and restoring satellite communications under pressure.",
      "Apply cybersecurity and network defense principles to protect Army networks, configuring system environments and frequencies to harden communications against interception and interference.",
      "Distinguished Honor Graduate (AIT); selected for curriculum development, team management, and mentorship responsibilities."
    ],
    footer: "$ link status: UP — readiness 100%"
  },
  {
    theme: "service", file: "volunteering.md", lang: "service",
    when: "Jun 2024 – Present · 3 ongoing roles",
    title: "Veteran Support & Youth Mentorship",
    org: "Service to School · Baby Youth Children Empowerment · The American Legion",
    tags: ["Veteran Support", "Mentorship", "Community", "Ongoing"],
    peek: "Three ongoing volunteer roles — mentoring a middle schooler in math, helping veterans get into school, and keeping the local Legion post running.",
    bullets: [
      "Ambassador, Service to School (Apr 2026 – Present) — veteran support, helping service members and veterans navigate the path into higher education.",
      "Student Mentor, Baby Youth Children Empowerment (Jun 2024 – Present) — serve as a one-on-one mentor for a middle school student, providing personalized math instruction.",
      "Volunteer, The American Legion (Sep 2025 – Present) — veteran support; maintenance and upkeep of the local post facility, including cleaning, organizing event spaces, and assisting with setup for community meetings to keep it welcoming."
    ],
    footer: "$ give --back --always"
  },
  {
    theme: "app", file: "CongressionalApp.swift", lang: "swift",
    when: "Congressional App Challenge — Saipan, CNMI",
    title: "Full-Stack iOS Application",
    org: "Swift · SwiftUI · Firebase",
    tags: ["Swift", "SwiftUI", "Firebase", "Auth", "Full lifecycle"],
    peek: "A shipped iOS app with a real backend — designed, built, documented, and submitted end to end.",
    bullets: [
      "Architected and shipped a full-stack iOS app in Swift/SwiftUI with a scalable Firebase backend providing real-time data storage and user authentication.",
      "Owned the complete project lifecycle including technical documentation.",
      "Submitted to the Congressional App Challenge representing Saipan, CNMI."
    ],
    footer: "struct ContentView: View { var body: some View { ... } }"
  },
  {
    theme: "ml", file: "certifications.json", lang: "coursera",
    when: "Certifications",
    title: "Machine Learning Specialization coursework",
    org: "Coursera — DeepLearning.AI / Stanford Online",
    tags: ["Regression", "Classification", "Neural Networks"],
    peek: "The ML fundamentals behind the FPGA accelerator work — supervised learning end to end.",
    bullets: [
      "Supervised Machine Learning: Regression and Classification (Coursera).",
      "Advanced Learning Algorithms (Coursera).",
      "Applied directly to model quantization and pruning for FPGA inference."
    ],
    footer: "{ \"certs\": 2, \"applied\": true }"
  }
];

const SKILLS = [
  ["top_skills", ["C (Programming Language)", "C++", "Active DoD Secret Clearance"]],
  ["languages", ["C", "C++", "Python", "Verilog", "Swift", "SwiftUI", "JavaScript", "HTML"]],
  ["embedded_firmware", ["bare-metal firmware", "ATmega328P", "Raspberry Pi", "embedded Linux", "UART", "I²C", "SPI", "GPIO", "RS-232", "IMU", "interrupt handling", "real-time systems", "sensor fusion", "GNSS/INS", "NMEA"]],
  ["hardware", ["FPGA design", "RTL design", "Xilinx Vivado", "digital logic", "hardware acceleration", "MOSFET switching", "embedded systems"]],
  ["ml_vision", ["PyTorch", "OpenCV", "CNN inference", "model quantization", "model pruning", "computer vision", "LiDAR point cloud processing", "geospatial data analysis"]],
  ["networking_security", ["satellite communications", "RF/tactical radio systems", "network configuration", "encryption/COMSEC", "network defense", "cybersecurity"]]
];

/* Projects page content. Groups render in array order; cards render in group
   order. `status` drives the card's whole visual treatment:
     complete → plain chrome        active → lit accent border + pulsing dot
     planned  → dashed border, ghosted back
   `kind: "current"` puts the live blinking dot on the group header;
   `kind: "planned"` dashes the group rule.

   `links` is [{ label, href }] and renders only when non-empty — every card
   below ships with none, because no public repo/demo URLs were supplied. Add
   them here and they appear in the card footer; nothing else needs touching. */
/* The one standout project, rendered above the groups by its own template.
   It spans FPGA/Hardware *and* Programming, so it belongs to neither group. */
const FEATURED = {
  file: "async_lidar.v", lang: "verilog · python", status: "active",
  spans: ["FPGA / Hardware", "Programming"],
  title: "Asynchronous LiDAR — Drone Implementation",
  desc: "Hardware + software system extending a 2025 research paper toward a drone-mounted realization. The laser transmitter and the camera receiver are separated onto two independent drones with no wired or radio link between them — synchronized purely by GPS time. Ground coordinates are recovered via non-linear least squares from the intersecting transmit and receive vectors.",
  stats: ["1.2mm accuracy", "GPS-synced", "no timing link"],
  hardware: ["ATmega328P", "Garmin GNSS", "MPU6050 IMU", "520nm laser", "Raspberry Pi 3B", "NovAtel SPAN-IGM", "PPS sync"],
  software: ["Python", "OpenCV", "NumPy", "ROS2", "Non-linear Least Squares", "Monte Carlo"],
  links: [{ label: "GitHub", href: "https://github.com/A2121-wes/Asynchronous_Lidar" }]
};

const PROJECTS = [
  {
    id: "fpga", label: "FPGA", theme: "fpga", note: "// hardware",
    items: [
      {
        file: "cnn_accelerator.v", lang: "verilog", status: "complete",
        desc: "Top-level RTL for CNN inference on a Xilinx FPGA — a parallel datapath architected around the convolution bottleneck.",
        tags: ["Verilog", "Vivado", "Xilinx FPGA", "RTL"],
        links: []
      },
      {
        file: "conv_layer.v", lang: "verilog", status: "complete",
        desc: "The convolution layer itself: MAC array, weight and activation buffering, and the pipelining that keeps the array fed every cycle.",
        tags: ["Verilog", "MAC array", "Pipelining"],
        links: []
      },
      {
        file: "quantize_prune.py", lang: "python", status: "complete",
        desc: "Model-side half of the accelerator — quantization and pruning in PyTorch to shrink networks until they fit the fabric.",
        tags: ["PyTorch", "Quantization", "Pruning", "C/C++"],
        links: []
      }
    ]
  },
  {
    id: "programming", label: "Programming", theme: "app", note: "// software",
    items: [
      {
        file: "congressional_app.swift", lang: "swift", status: "complete",
        desc: "Full-stack iOS app — SwiftUI front end on a Firebase backend with real-time storage and user auth. Submitted to the Congressional App Challenge for Saipan, CNMI.",
        tags: ["Swift", "SwiftUI", "Firebase", "Auth"],
        links: []
      },
      {
        file: "ncalm_firmware.cpp", lang: "c++", status: "complete",
        desc: "Bare-metal ATmega328P firmware tying together UART GNSS, I²C IMU, SPI storage and GPIO laser control, triggering to microseconds off a GPS 1 PPS edge.",
        tags: ["C++", "ATmega328P", "1 PPS", "UART", "I²C", "SPI"],
        links: []
      },
      {
        file: "gnss_baud_sweep.c", lang: "c", status: "complete",
        desc: "The diagnostic that cracked a dead GNSS interface — swept baud rates against serial polarities and dumped raw UART bytes until undocumented inverted RS-232 fell out.",
        tags: ["C", "RS-232", "UART", "Debugging"],
        links: []
      }
    ]
  },
  {
    id: "current", label: "Current Work", theme: "term", kind: "current",
    note: "// status: active",
    blurb: "async_lidar.v above is active work too — it grows directly out of the NCALM airborne LiDAR research.",
    items: [
      {
        file: "comms_25U.sh", lang: "operations", status: "active",
        desc: "Ongoing Signal Support Systems Specialist role in the U.S. Army Reserve: SATCOM, tactical radio and COMSEC, held at 100% system readiness.",
        tags: ["SATCOM", "Tactical Radio", "COMSEC", "Network Defense"],
        links: []
      }
    ]
  },
  {
    id: "future", label: "Future Work", theme: "lidar", kind: "planned",
    note: "// planned",
    blurb: "The NCALM winter term is where the async_lidar.v drone implementation continues.",
    items: [
      {
        file: "ncalm_winter.md", lang: "research", status: "planned",
        desc: "Returning to the National Center for Airborne Laser Mapping for a winter research term — continuing the airborne LiDAR and GNSS/INS work started during the summer REU, and carrying the asynchronous LiDAR drone implementation forward with it.",
        tags: ["NCALM", "LiDAR", "GNSS/INS", "Scheduled"],
        links: []
      }
    ]
  }
];

/* Per-entry themes. `color` must stay in sync with the matching
   `.snap[data-theme="…"] { --accent }` rule in styles.css — the CSS value
   paints the card chrome and background layers, this one paints the SVG
   (spine glow, node, connector) and the JS-built hover/modal chrome.
   `hud` is the little pulsing status chip in each pane's top-right. */
const THEME = {
  blueprint: { color: "#4d9fff", hud: "◉ sheet 1 : 1" },
  lidar:     { color: "#22d3ee", hud: "◉ scan active · 1 pps lock" },
  fpga:      { color: "#c084fc", hud: "◉ clk 100 mhz · synth ok" },
  military:  { color: "#8fbf3f", hud: "◉ signal acquired" },
  service:   { color: "#5ec98a", hud: "◉ community link up" },
  app:       { color: "#ff8f6b", hud: "◉ build succeeded" },
  ml:        { color: "#fbbf24", hud: "◉ epoch 40 / 40" },
  data:      { color: "#00e5ff", hud: "◉ index complete" },
  term:      { color: "#00ff9f", hud: "◉ session open" },
  projects:  { color: "#f472b6", hud: "◉ index ready" }
};

const DEFAULT_ACCENT = "#00e5ff";
const accentOf = (theme) => (THEME[theme] || {}).color || DEFAULT_ACCENT;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const scroller = document.getElementById("scroller");
const track = document.getElementById("track");

// the boot screen owns the viewport until you scroll off it
document.body.classList.add("at-intro");

/* ── Build entry panes ─────────────────────────────────────── */
document.getElementById("entries").innerHTML = TIMELINE.map((item, i) => `
  <section class="snap entry ${i % 2 ? "right" : "left"}" data-index="${i}"
           data-theme="${esc(item.theme)}" data-label="${esc(item.file)}">
    <div class="pane-bg" aria-hidden="true">
      <div class="hud">${esc((THEME[item.theme] || {}).hud || "")}</div>
    </div>
    <article class="card" tabindex="0" role="button"
             aria-label="Open details for ${esc(item.title)}">
      <div class="card-bar">
        <span class="dot dot-red"></span><span class="dot dot-yellow"></span><span class="dot dot-green"></span>
        <span class="card-file">${esc(item.file)}</span>
        <span class="card-lang">${esc(item.lang)}</span>
      </div>
      <div class="card-body">
        <div class="card-when">// ${esc(item.when)}</div>
        <h2 class="card-title">${esc(item.title)}</h2>
        <p class="card-org">${esc(item.org)}</p>
        <p class="card-peek">${esc(item.peek)}</p>
        <div class="card-tags">${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="card-hint">▶ click to expand</div>
      </div>
      <div class="card-fx" aria-hidden="true"></div>
    </article>
  </section>
`).join("");

/* ── Skills ────────────────────────────────────────────────── */
document.getElementById("skillsBody").innerHTML = `
  <div class="skill-row"><span class="op">{</span></div>
  ${SKILLS.map(([key, vals]) => `
    <div class="skill-row">&nbsp;&nbsp;<span class="skill-key">"${esc(key)}"</span><span class="op">:</span> <span class="op">[</span></div>
    <div class="skill-vals">${vals.map((v) => `<span class="tag">${esc(v)}</span>`).join("")}</div>
    <div class="skill-row">&nbsp;&nbsp;<span class="op">],</span></div>
  `).join("")}
  <div class="skill-row"><span class="op">}</span></div>
`;

/* ── Projects page ─────────────────────────────────────────── */
const statusLabel = { complete: "complete", active: "active", planned: "planned" };

const projLinks = (links) => (links || []).length
  ? `<span class="plinks">${links.map((l) =>
      `<a class="plink" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`
    ).join("")}</span>`
  : "";

const tagRow = (label, tags) => `
  <div class="ftags">
    <span class="ftags-label">${esc(label)}</span>
    <div class="card-tags">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
  </div>`;

/* The featured card sits above the groups and belongs to none of them, so it
   gets its own template rather than a flag on the group renderer. */
document.getElementById("featuredMount").innerHTML = `
  <article class="fcard" data-theme="lidar" data-status="${esc(FEATURED.status)}">
    <div class="pcard-bar">
      <span class="dot dot-red"></span><span class="dot dot-yellow"></span><span class="dot dot-green"></span>
      <span class="pcard-file">${esc(FEATURED.file)}</span>
      <span class="card-lang">${esc(FEATURED.lang)}</span>
      <span class="fbadge">★ featured</span>
    </div>
    <div class="fcard-body">
      <div class="fcard-spans">${FEATURED.spans.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
      <h3 class="fcard-title">${esc(FEATURED.title)}</h3>
      <p class="fcard-desc">${esc(FEATURED.desc)}</p>
      <div class="fstats">${FEATURED.stats.map((s) => `<span class="fstat">${esc(s)}</span>`).join("")}</div>
      ${tagRow("hardware", FEATURED.hardware)}
      ${tagRow("software", FEATURED.software)}
      <div class="pcard-foot">
        <span class="pstatus pstatus-${esc(FEATURED.status)}">
          <span class="live-dot"></span>${esc(statusLabel[FEATURED.status] || FEATURED.status)} · current work
        </span>
        ${projLinks(FEATURED.links)}
      </div>
    </div>
  </article>`;

document.getElementById("projectGroups").innerHTML = PROJECTS.map((g) => {
  // Current Work gets the live blinking dot; everything else gets its comment
  const head = g.kind === "current"
    ? `<span class="pg-live"><span class="live-dot"></span>${esc(g.note || "// status: active")}</span>`
    : `<span class="pg-note">${esc(g.note || "")}</span>`;

  const cards = g.items.map((p) => {
    const links = projLinks(p.links);
    return `
      <article class="pcard" data-status="${esc(p.status)}">
        <div class="pcard-bar">
          <span class="dot dot-red"></span><span class="dot dot-yellow"></span><span class="dot dot-green"></span>
          <span class="pcard-file">${esc(p.file)}</span>
          <span class="card-lang">${esc(p.lang)}</span>
        </div>
        <div class="pcard-body">
          <p class="pcard-desc">${esc(p.desc)}</p>
          <div class="card-tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <div class="pcard-foot">
            <span class="pstatus pstatus-${esc(p.status)}">
              ${p.status === "active" ? '<span class="live-dot"></span>' : ""}${esc(statusLabel[p.status] || p.status)}
            </span>
            ${links}
          </div>
        </div>
      </article>`;
  }).join("");

  return `
    <section class="pgroup" data-theme="${esc(g.theme)}"${g.kind ? ` data-kind="${esc(g.kind)}"` : ""}>
      <div class="pgroup-bar">
        <span class="pg-chev">▾</span>
        <span class="pg-name">${esc(g.label)}</span>
        <span class="pg-count">${g.items.length}</span>
        ${head}
      </div>
      ${g.blurb ? `<p class="pg-blurb">${esc(g.blurb)}</p>` : ""}
      <div class="pgrid">${cards}</div>
    </section>`;
}).join("");

document.getElementById("projLegend").innerHTML = [
  ["complete", "finished"], ["active", "in progress"], ["planned", "scheduled"]
].map(([s, t]) => `<span><span class="pstatus pstatus-${s}">${s}</span> ${esc(t)}</span>`).join("");

// the `ls -la` line on the timeline's call-to-action, counted from the data —
// the groups plus the one featured project, which lives in none of them
const projectCount = PROJECTS.reduce((n, g) => n + g.items.length, 0) + 1;
document.getElementById("ctaListing").textContent =
  `1 featured/   ` + PROJECTS.map((g) => `${g.items.length} ${g.id}/`).join("   ") +
  `   — ${projectCount} total`;

/* ── View router ───────────────────────────────────────────────
   Timeline and projects are two .view siblings crossfaded by body[data-view];
   the hash is the source of truth, so the browser Back button leaves the
   projects page and the URL is shareable. The timeline is never unmounted, so
   its scrollTop is preserved for free — no save/restore bookkeeping. */
const viewProjects = document.getElementById("viewProjects");
const projectsScroll = document.getElementById("projectsScroll");
const tabProjects = document.getElementById("tabProjects");
const tabTimeline = document.getElementById("tabTimeline");
let currentView = null;

function applyView(view) {
  if (view === currentView) return;
  currentView = view;
  const onProjects = view === "projects";

  document.body.dataset.view = view;
  tabProjects.classList.toggle("is-active", onProjects);
  tabTimeline.classList.toggle("is-active", !onProjects);
  viewProjects.setAttribute("aria-hidden", String(!onProjects));
  scroller.setAttribute("aria-hidden", String(onProjects));

  if (onProjects) {
    projectsScroll.scrollTop = 0;
    sbSection.textContent = "projects/";
    sbProgress.textContent = projectCount + " items";
    // the page keeps a background: reuse the timeline's scene engine
    setScene("projects", 0.76);
    tabTimeline.focus({ preventScroll: true });
  } else {
    // re-derive the label, lit node and scene from wherever the timeline is
    currentSection = null;
    updateActive();
    updateProgress();
    tabProjects.focus({ preventScroll: true });
  }
}

// On "auto" the browser restores a scroll offset *after* applyView() runs,
// which drops you halfway down whichever view you reloaded into.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const viewFromHash = () => (location.hash === "#projects" ? "projects" : "timeline");
const goProjects = () => { location.hash = "projects"; };
const goTimeline = () => { location.hash = "timeline"; };

window.addEventListener("hashchange", () => applyView(viewFromHash()));
tabProjects.addEventListener("click", goProjects);
tabTimeline.addEventListener("click", goTimeline);
document.querySelectorAll("[data-open-projects]").forEach((el) => el.addEventListener("click", goProjects));
document.querySelectorAll("[data-close-projects]").forEach((el) => el.addEventListener("click", goTimeline));

// Escape backs out of the projects page — but never while the modal owns it
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && currentView === "projects" && backdrop.hidden) goTimeline();
});

/* ── Drifting code symbols ─────────────────────────────────── */
(function particles() {
  const host = document.getElementById("particles");
  const glyphs = ["{}", "//", "=>", "</>", "()", "[]", ";", "&&", "0x1F", "!=", "::", "#include", "1 PPS", "<=", "0b1010"];
  const count = window.innerWidth < 700 ? 14 : 26;
  let html = "";
  for (let i = 0; i < count; i++) {
    const g = glyphs[Math.floor(Math.random() * glyphs.length)];
    const size = 11 + Math.random() * 18;
    const dur = 26 + Math.random() * 34;
    html += `<span class="particle" style="
      left:${(Math.random() * 100).toFixed(2)}%;
      top:${(80 + Math.random() * 40).toFixed(2)}%;
      font-size:${size.toFixed(1)}px;
      opacity:${(0.35 + Math.random() * 0.5).toFixed(2)};
      --dx:${(Math.random() * 160 - 80).toFixed(0)}px;
      --rot:${(Math.random() * 60 - 30).toFixed(0)}deg;
      animation-duration:${dur.toFixed(1)}s;
      animation-delay:-${(Math.random() * dur).toFixed(1)}s;">${g}</span>`;
  }
  host.innerHTML = html;
})();

/* ── Neon spine ────────────────────────────────────────────── */
const spine = document.getElementById("spine");
const spineNodes = document.getElementById("spineNodes");
const spineConnectors = document.getElementById("spineConnectors");
const spinePulse = document.getElementById("spinePulse");
const spineRevealRect = document.getElementById("spineRevealRect");
// the four stacked strokes that reveal together, dimmest to hottest
const litPaths = ["spineGlow", "spineLit", "spineCore"].map((id) => document.getElementById(id));
const spineBase = document.getElementById("spineBase");

const PULSE_SPEED = 300;      // px of path travelled per second by a light packet

let litLength = 0;
let waveFn = null;
let spineStart = 0;
let nodeYs = [];              // one card-center y per entry, in track coords

function buildSpine() {
  const h = track.scrollHeight;
  const w = track.clientWidth;
  const firstEntry = document.querySelector(".entry");
  if (!h || !w || !firstEntry) return;

  spine.setAttribute("viewBox", `0 0 ${w} ${h}`);
  spine.setAttribute("width", w);
  spine.setAttribute("height", h);
  spine.style.height = h + "px";

  const entries = [...document.querySelectorAll(".entry")];
  const paneH = firstEntry.offsetHeight;

  // Cards are vertically centered with identical padding, so every card center
  // sits at the same offset inside its pane — consecutive centers are exactly
  // paneH apart, which is what lets the wave hit an extreme at every node.
  nodeYs = entries.map((el) => {
    const card = el.querySelector(".card");
    return el.offsetTop + card.offsetTop + card.offsetHeight / 2;
  });

  const narrow = w < 900;
  // true centre on desktop; hugs the left gutter once the cards go full width
  const cx = narrow ? 30 : w / 2;
  const amp = narrow ? 16 : Math.max(60, Math.min(210, cx - 60));

  // One full S every two panes, phased so entry 0's node sits at the right
  // extreme. Entry 0's card is on the left, entry 1's on the right, and the
  // sign flips with each pane — so the spine always bulges away from the card
  // it is serving, and the connector reaches across the middle to meet it.
  const anchor = nodeYs[0] ?? 0;
  waveFn = (y) => cx + amp * Math.cos(((y - anchor) * Math.PI) / paneH);

  // the spine only exists from the first timeline entry downward —
  // the intro is a bare boot screen with no line through it.
  spineStart = firstEntry.offsetTop + 40;

  let d = "";
  for (let y = spineStart; y <= h; y += 5) {
    d += (y === spineStart ? "M" : "L") + waveFn(y).toFixed(2) + " " + y + " ";
  }
  d = d.trim();
  spineBase.setAttribute("d", d);
  litPaths.forEach((p) => p.setAttribute("d", d));
  spinePulse.setAttribute("d", d);

  litLength = litPaths[1].getTotalLength();
  litPaths.forEach((p) => { p.style.strokeDasharray = litLength; });

  // Dash period ≈ one pane, so a train of packets flows down about one dot per
  // section; animating exactly one period keeps the loop seamless.
  const period = Math.round(paneH * 1.15);
  spinePulse.style.strokeDasharray = `84 ${period - 84}`;
  spine.style.setProperty("--flow", period);
  spine.style.setProperty("--flow-dur", (period / PULSE_SPEED).toFixed(2) + "s");
  spineRevealRect.setAttribute("width", w);

  placeNodes();
  drawSpine();
  updateActive();
}

// placeNodes() throws the <g> elements away and rebuilds them, so the .active
// class has to be re-applied from this afterwards — otherwise a resize (or the
// buildSpine() on `load`) silently leaves every node unlit until you scroll to
// a different section.
let activeIndex = null;

function lightNode(idx) {
  activeIndex = idx ?? null;
  spine.querySelectorAll(".node, .conn").forEach((n) => {
    n.classList.toggle("active", activeIndex !== null && n.dataset.index === activeIndex);
  });
}

function placeNodes() {
  const entries = [...document.querySelectorAll(".entry")];

  spineNodes.innerHTML = entries.map((_, i) => {
    const y = nodeYs[i];
    const x = waveFn(y).toFixed(2);
    const color = accentOf(TIMELINE[i].theme);
    return `<g class="node" data-index="${i}" style="--nc:${color}">
      <circle class="node-wave" cx="${x}" cy="${y}" r="13" />
      <circle class="node-ring" cx="${x}" cy="${y}" r="13" />
      <circle class="node-dot"  cx="${x}" cy="${y}" r="4.5" />
    </g>`;
  }).join("");

  // a hairline from the card's inner edge across to its node on the spine
  spineConnectors.innerHTML = entries.map((el, i) => {
    const card = el.querySelector(".card");
    const y = nodeYs[i];
    const onRight = el.classList.contains("right");
    const x1 = onRight ? card.offsetLeft : card.offsetLeft + card.offsetWidth;
    // stop at the node ring, not its centre
    const x2 = waveFn(y) + (onRight ? 13 : -13);
    if (Math.abs(x2 - x1) < 12) return "";
    const color = accentOf(TIMELINE[i].theme);
    return `<g class="conn" data-index="${i}" style="--nc:${color}">
      <line class="conn-line" x1="${x1}" y1="${y}" x2="${x2.toFixed(2)}" y2="${y}" />
      <circle class="conn-cap" cx="${x1}" cy="${y}" r="3.5" />
    </g>`;
  }).join("");

  lightNode(activeIndex);
}

function drawSpine() {
  if (!litLength) return;
  // progress measured from where the spine starts, not from the top of the page
  const span = track.scrollHeight - spineStart - scroller.clientHeight;
  const p = span > 0 ? (scroller.scrollTop - spineStart + scroller.clientHeight * 0.55) / span : 1;
  const eased = Math.min(1, Math.max(0, p));
  litPaths.forEach((el) => { el.style.strokeDashoffset = litLength * (1 - eased); });
  // clip the travelling packets to the drawn-in stretch so none appear ahead
  // of the line (the strokes reveal by arc length, this by y — close enough
  // on a wave this shallow).
  spineRevealRect.setAttribute("height", spineStart + eased * (track.scrollHeight - spineStart));
}

/* ── Scroll-in + active section ────────────────────────────── */
const sections = () => [...document.querySelectorAll(".snap")];
const sbSection = document.getElementById("sbSection");
const sbProgress = document.getElementById("sbProgress");

const revealIO = new IntersectionObserver((records) => {
  records.forEach((r) => {
    if (r.isIntersecting) r.target.classList.add("visible");
  });
}, { root: scroller, threshold: 0.35 });

document.querySelectorAll(".entry").forEach((el) => revealIO.observe(el));

// The active pane is derived straight from scroll position rather than from an
// IntersectionObserver. A long jump (scrollTo, "run timeline", PageUp/Down)
// makes several panes cross the threshold in one batch, and the observer does
// not hand those records back in scroll order — taking the last intersecting
// one left the status bar and the lit node pointing at unrelated sections.
// Panes are exactly 100vh, so nearest-centre-to-viewport-centre is exact.
let currentSection = null;

function updateActive() {
  // the status bar and the scene canvas are shared with the projects view —
  // never let a timeline scroll stamp its state over the projects page
  if (currentView === "projects") return;
  const mid = scroller.scrollTop + scroller.clientHeight / 2;
  let best = null;
  let bestDist = Infinity;
  for (const s of sections()) {
    const d = Math.abs(s.offsetTop + s.offsetHeight / 2 - mid);
    if (d < bestDist) { bestDist = d; best = s; }
  }
  if (!best || best === currentSection) return;
  if (currentSection) currentSection.classList.remove("is-active");
  currentSection = best;
  best.classList.add("is-active");   // gates that pane's background world

  sbSection.textContent = best.dataset.label || "";
  document.body.classList.toggle("at-intro", best.id === "sec-intro");
  lightNode(best.dataset.index);

  // --spine-accent is registered as <color> in styles.css, so assigning it
  // here crossfades the whole spine — stroke, bloom and pulse glow — into the
  // new section's accent rather than snapping.
  spine.style.setProperty("--spine-accent", accentOf(best.dataset.theme));

  // …and the full-viewport background scene crossfades with it. `side` is the
  // half the card does not occupy, mirroring --fx-x in the stylesheet.
  setScene(best.dataset.theme, best.classList.contains("right") ? 0.24 : 0.76);
}

/* ── Hover preview ─────────────────────────────────────────── */
const hoverCard = document.getElementById("hoverCard");
let hoverTimer = null;

function showHover(item, x, y) {
  hoverCard.style.setProperty("--hc", accentOf(item.theme));
  hoverCard.innerHTML = `
    <div class="hc-sig"><span class="kw">const</span> ${esc(item.file.replace(/\W/g, "_"))} <span class="op">→</span> ${esc(item.when)}</div>
    <div class="hc-rule"></div>
    <div>${esc(item.peek)}</div>
    <ul>${item.tags.slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  `;
  hoverCard.classList.add("show");
  hoverCard.setAttribute("aria-hidden", "false");
  positionHover(x, y);
}

function positionHover(x, y) {
  const pad = 14;
  const r = hoverCard.getBoundingClientRect();
  let left = x + 20;
  let top = y + 20;
  if (left + r.width > window.innerWidth - pad) left = x - r.width - 20;
  if (top + r.height > window.innerHeight - pad) top = window.innerHeight - r.height - pad;
  hoverCard.style.left = Math.max(pad, left) + "px";
  hoverCard.style.top = Math.max(pad, top) + "px";
}

function hideHover() {
  hoverCard.classList.remove("show");
  hoverCard.setAttribute("aria-hidden", "true");
}

/* ── Detail modal ──────────────────────────────────────────── */
const backdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
let lastFocused = null;

function openDetail(item, sourceEl) {
  lastFocused = sourceEl || document.activeElement;
  modalTitle.textContent = item.file;
  document.querySelector(".modal").style.borderColor = accentOf(item.theme);
  modalBody.innerHTML = `
    <div class="detail-when">// ${esc(item.when)}</div>
    <h3 class="detail-title">${esc(item.title)}</h3>
    <div class="detail-org">${esc(item.org)}</div>
    <div class="detail-label"><span class="kw">function</span> <span class="fn">whatIDid</span>() {</div>
    <ol class="detail-list">${item.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ol>
    <div class="detail-label">}</div>
    <div class="card-tags">${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    <pre class="detail-code"><span class="c">${esc(item.footer)}</span> <span class="cursor"></span></pre>
  `;
  backdrop.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("show"));
  document.getElementById("modalX").focus();
}

function closeDetail() {
  backdrop.classList.remove("show");
  setTimeout(() => { backdrop.hidden = true; }, 200);
  if (lastFocused) lastFocused.focus();
}

/* ── Card wiring ───────────────────────────────────────────── */
document.querySelectorAll(".entry").forEach((entry) => {
  const item = TIMELINE[Number(entry.dataset.index)];
  const card = entry.querySelector(".card");

  card.addEventListener("mouseenter", (e) => {
    clearTimeout(hoverTimer);
    const { clientX, clientY } = e;
    hoverTimer = setTimeout(() => showHover(item, clientX, clientY), 150);
  });
  card.addEventListener("mousemove", (e) => {
    if (hoverCard.classList.contains("show")) positionHover(e.clientX, e.clientY);
  });
  card.addEventListener("mouseleave", () => { clearTimeout(hoverTimer); hideHover(); });

  card.addEventListener("click", () => { hideHover(); openDetail(item, card); });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDetail(item, card); }
  });
});

document.getElementById("modalX").addEventListener("click", closeDetail);
document.getElementById("modalClose").addEventListener("click", closeDetail);
backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeDetail(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !backdrop.hidden) closeDetail(); });

/* ── Cold boot sequence ────────────────────────────────────── */
const BOOT = [
  "> initializing portfolio...",
  "> loading subject: Jie Du",
  "> clearance: SECRET",
  "> status: ACTIVE",
  "> modules: FPGA · LiDAR · Signals · ML",
  "> boot complete.",
  " ",                        // blank spacer line (nbsp — an empty div collapses to 0px)
  "> Welcome Fab 2 hiring team"
];

const bootLog = document.getElementById("bootLog");
const bootCard = document.getElementById("bootCard");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let bootDone = false;

function finishBoot() {
  if (bootDone) return;
  bootDone = true;
  bootLog.innerHTML = BOOT.map((line, i) =>
    `<div class="boot-line ${i === BOOT.length - 1 ? "final" : "done"}">${esc(line)}</div>`
  ).join("");
  bootLog.lastElementChild.insertAdjacentHTML("beforeend", ' <span class="tcursor">_</span>');
  bootCard.classList.add("show");
}

function runBoot() {
  if (reduceMotion) { finishBoot(); return; }

  let li = 0;
  const typeLine = () => {
    if (bootDone) return;
    if (li >= BOOT.length) {
      bootDone = true;
      bootLog.lastElementChild.classList.remove("typing");
      bootLog.lastElementChild.classList.add("final");
      setTimeout(() => bootCard.classList.add("show"), 320);
      return;
    }

    const text = BOOT[li];
    const el = document.createElement("div");
    el.className = "boot-line typing";
    bootLog.appendChild(el);

    let ci = 0;
    const tick = () => {
      if (bootDone) return;
      ci++;
      el.innerHTML = esc(text.slice(0, ci)) + '<span class="tcursor">_</span>';
      if (ci < text.length) {
        setTimeout(tick, 16 + Math.random() * 34);
      } else {
        el.classList.remove("typing");
        el.classList.add("done");
        el.innerHTML = esc(text);            // cursor moves to the next line
        li++;
        setTimeout(typeLine, 260);
      }
    };
    tick();
  };

  setTimeout(typeLine, 420);
}

// clicking / keying during the sequence skips straight to the end
document.getElementById("sec-intro").addEventListener("click", (e) => {
  if (!bootDone && !e.target.closest("a")) finishBoot();
});
document.addEventListener("keydown", (e) => {
  if (!bootDone && (e.key === "Enter" || e.key === " " || e.key === "Escape")) finishBoot();
}, { capture: true });

runBoot();

/* ── "run timeline" jumps to the first entry ───────────────── */
document.querySelector("[data-scroll-next]").addEventListener("click", (e) => {
  e.preventDefault();
  jumpTo(document.querySelector(".entry"));
});

/* ── One gesture = one pane ────────────────────────────────────
   CSS snapping alone is not enough. The browser only chooses a snap target
   once a scroll gesture's momentum has died, so a trackpad fling or a phone
   swipe coasts through three or four panes before settling — the "flies past
   everything" feel. `scroll-snap-stop: always` closes that for discrete wheel
   notches but not for continuous inertia.

   So wheel and touch are taken over here: one gesture is turned into exactly
   one smooth jump to the neighbouring section, and everything that arrives
   while that jump is in flight (the whole inertia tail) is swallowed. Nothing
   else changes — the spine, the reveal observer, updateActive() and the scene
   canvas all still run off the resulting scroll events exactly as before.

   This is the reason .scroller must not carry `scroll-behavior: smooth`:
   smoothness is scrollTo()'s job, and the CSS version breaks snapping. */
const SNAP_MS     = 520;  // ms the jump itself takes
const SNAP_SETTLE = 110;  // ms of gesture silence required after it, to eat inertia
const SNAP_MAX    = 1600; // ms hard ceiling, in case a jump never lands

let snapLock = false;
let snapSettleTimer = null;
let snapReleaseTimer = null;
let snapRAF = null;

// paging is off wherever it would fight something else for the gesture
const pagerOff = () => currentView === "projects" || !backdrop.hidden;

function currentPane() {
  const all = sections();
  let best = 0;
  let bestDist = Infinity;
  all.forEach((s, i) => {
    const d = Math.abs(s.offsetTop - scroller.scrollTop);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  return { all, index: best };
}

function releaseSnap() {
  snapLock = false;
  cancelAnimationFrame(snapRAF);
  snapRAF = null;
  // never leave the scroller un-snapped, even if the ceiling fired mid-jump
  scroller.style.scrollSnapType = "";
  clearTimeout(snapSettleTimer);
  clearTimeout(snapReleaseTimer);
  snapSettleTimer = snapReleaseTimer = null;
}

// the jump is over once the scroller has been quiet for SNAP_SETTLE ms; the
// inertia tail keeps re-arming this, which is exactly what we want — the lock
// outlives the gesture rather than the animation
function armSnapRelease() {
  clearTimeout(snapSettleTimer);
  snapSettleTimer = setTimeout(releaseSnap, SNAP_SETTLE);
}

/* The one way the timeline is scrolled programmatically.

   ⚠️ This does NOT use scrollTo({ behavior: "smooth" }). On a container with
   `scroll-snap-type: y mandatory` the browser re-snaps to the nearest snap
   point while the smooth animation is still running, so the scroller is
   dragged straight back to where it started and the jump silently never
   happens — the same trap the CSS `scroll-behavior: smooth` warning describes.
   Instead snapping is switched off for the duration, the offset is eased by
   hand, and snapping is restored on the exact pane boundary we land on. */
function jumpTo(pane) {
  if (!pane) return false;
  const from = scroller.scrollTop;
  const to = pane.offsetTop;
  if (Math.abs(to - from) < 1) return false;

  snapLock = true;
  cancelAnimationFrame(snapRAF);
  clearTimeout(snapReleaseTimer);
  snapReleaseTimer = setTimeout(releaseSnap, SNAP_MAX);

  const land = () => {
    scroller.scrollTop = to;
    scroller.style.scrollSnapType = "";   // back to the stylesheet's mandatory
    armSnapRelease();                     // hold the lock through the inertia tail
  };

  // rAF is frozen in a background tab, which would strand the jump half-done
  // with snapping switched off, so those land immediately
  if (reduceMotion || document.hidden) { land(); return true; }

  scroller.style.scrollSnapType = "none";
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / SNAP_MS);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;  // easeInOutCubic
    scroller.scrollTop = from + (to - from) * e;
    if (p < 1) snapRAF = requestAnimationFrame(step);
    else land();
  };
  snapRAF = requestAnimationFrame(step);
  return true;
}

function pageBy(dir) {
  if (snapLock) return false;
  const { all, index } = currentPane();
  return jumpTo(all[index + dir]);
}

// every scroll event during a jump pushes the settle timer out, so the lock
// only lifts once the page has actually come to rest on the new pane
scroller.addEventListener("scroll", () => { if (snapLock) armSnapRelease(); }, { passive: true });

scroller.addEventListener("wheel", (e) => {
  if (pagerOff()) return;
  if (e.ctrlKey) return;                     // pinch-zoom belongs to the browser
  e.preventDefault();                        // JS owns vertical motion here
  if (Math.abs(e.deltaY) < 4) return;        // trackpad jitter
  if (snapLock) { armSnapRelease(); return; }// swallow the inertia tail
  pageBy(e.deltaY > 0 ? 1 : -1);
}, { passive: false });

// Touch is deliberately left to the browser: `scroll-snap-stop: always` already
// forces a swipe to stop on the next pane, and swallowing touchmove here would
// trap any card that overflows its pane on a small screen.

/* keyboard paging — same one-pane-per-press rule */
document.addEventListener("keydown", (e) => {
  // the boot skip handler and the cards' own Enter/Space both run first and
  // preventDefault; never page on the same press that they consumed
  if (pagerOff() || !bootDone || e.defaultPrevented) return;
  const dir = { PageDown: 1, ArrowDown: 1, " ": 1, PageUp: -1, ArrowUp: -1 }[e.key];
  if (!dir) return;
  // Space belongs to whatever is focused if that thing is activatable
  if (e.key === " " && e.target.closest("a, button, [role='button'], input, textarea")) return;
  e.preventDefault();
  pageBy(dir);
});

/* ══════════════════════════════════════════════════════════════
   Per-section background scenes

   One fixed, full-viewport canvas (z-index 0, behind the glyph layer and the
   scroller) paints whichever scene the active section names. Everything about
   the page's colour past the boot screen comes from here.

   Contract every scene keeps:
     init(w, h)                  — (re)build state; called on first paint and
                                   on every resize, never per frame.
     draw(ctx, w, h, t, side)    — one frame. `t` is seconds (monotonic, not
                                   reset between scenes, so nothing jumps when
                                   you scroll back), `side` is the x fraction of
                                   the half the card does NOT occupy — the same
                                   idea --fx-x encodes in CSS.

   Scenes must NEVER touch ctx.globalAlpha: paint() sets it to the scene's
   crossfade weight and every colour inside a scene is an rgba() whose own
   alpha multiplies into it. That is what lets two scenes render over each
   other mid-transition without either one blowing out.

   Only the active scene is drawn — nothing off-screen animates — and the rAF
   loop stops entirely once a transition settles on "no scene" (the intro).
   ══════════════════════════════════════════════════════════════ */

const sceneCanvas = document.getElementById("scene");
const sctx = sceneCanvas.getContext("2d");
const MONO = '"JetBrains Mono", ui-monospace, monospace';

const TAU = Math.PI * 2;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const rnd = (a, b) => a + Math.random() * (b - a);

// rounded rect that does not depend on ctx.roundRect
function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function scanlines(ctx, w, h, alpha, shift, gap) {
  ctx.fillStyle = `rgba(0,0,0,${alpha})`;
  for (let y = shift % gap; y < h; y += gap) ctx.fillRect(0, y, w, 1);
}

function wash(ctx, w, h, cx, cy, inner, outer) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.95);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

const SCENES = {

  /* ── military — tactical ops screen ───────────────────────────
     radar sweep + drifting topographic contours + SIGNAL LOCK blips */
  military: {
    init(w, h) {
      this.contours = [];
      for (let c = 0; c < 2; c++) {
        const cx = (c ? 0.26 : 0.74) * w;
        const cy = (c ? 0.72 : 0.3) * h;
        for (let k = 1; k <= 9; k++) {
          this.contours.push({ cx, cy, r: k * Math.max(w, h) * 0.036, k, seed: c * 3.1 + k * 0.7 });
        }
      }
      this.blips = [];
    },
    draw(ctx, w, h, t, side) {
      const cx = side * w;
      const cy = h * 0.5;

      wash(ctx, w, h, cx, cy, "rgba(48,60,24,.5)", "rgba(7,9,6,.94)");

      // topographic contours, slowly kneading
      ctx.lineWidth = 1;
      for (const c of this.contours) {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const a = (i / 60) * TAU;
          const r = c.r * (1 + 0.17 * Math.sin(3 * a + c.seed + t * 0.11) + 0.09 * Math.sin(5 * a - c.seed * 1.4 - t * 0.08));
          const x = c.cx + Math.cos(a) * r * 1.4;
          const y = c.cy + Math.sin(a) * r * 0.82;
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(143,191,63,${(0.055 + 0.028 * Math.sin(t * 0.5 + c.k)).toFixed(3)})`;
        ctx.stroke();
      }

      // radar: rings, crosshair, wedge sweep
      const R = Math.min(w, h) * 0.42;
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(143,191,63,.09)";
      for (let k = 1; k <= 4; k++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (R * k) / 4, 0, TAU);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
      ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
      ctx.stroke();

      // the trailing sweep, built from thin wedges so it works everywhere
      const a0 = (t * 0.5) % TAU;
      for (let k = 0; k < 30; k++) {
        const a1 = a0 - k * 0.042;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, a1 - 0.046, a1);
        ctx.closePath();
        ctx.fillStyle = `rgba(143,191,63,${(0.085 * Math.pow(1 - k / 30, 1.7)).toFixed(4)})`;
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(196,228,128,.3)";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
      ctx.stroke();

      // SIGNAL LOCK reticles — at most three alive, ~2.6s each
      if (this.blips.length < 3 && Math.random() < 0.008) {
        this.blips.push({ x: rnd(0.08, 0.92) * w, y: rnd(0.14, 0.86) * h, born: t });
      }
      ctx.font = `9px ${MONO}`;
      for (let i = this.blips.length - 1; i >= 0; i--) {
        const b = this.blips[i];
        const age = (t - b.born) / 2.6;
        if (age >= 1) { this.blips.splice(i, 1); continue; }
        const a = Math.sin(clamp01(age) * Math.PI) * 0.5;
        const s = 15 - 4 * Math.min(1, age * 4);
        ctx.strokeStyle = `rgba(176,214,96,${a.toFixed(3)})`;
        ctx.lineWidth = 1;
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          ctx.beginPath();
          ctx.moveTo(b.x + sx * s, b.y + sy * s - sy * 6);
          ctx.lineTo(b.x + sx * s, b.y + sy * s);
          ctx.lineTo(b.x + sx * s - sx * 6, b.y + sy * s);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(176,214,96,${(a * 0.9).toFixed(3)})`;
        ctx.fillRect(b.x - 1.5, b.y - 1.5, 3, 3);
        ctx.fillText("SIGNAL LOCK", b.x + s + 7, b.y + 3);
      }

      // CRT tint + scanlines over the whole thing
      ctx.fillStyle = "rgba(120,150,50,.035)";
      ctx.fillRect(0, 0, w, h);
      scanlines(ctx, w, h, 0.24, t * 14, 4);
    }
  },

  /* ── lidar — you are inside the scan ──────────────────────────
     rotating projected point cloud + a laser plane sweeping top to bottom
     that reveals the points it passes */
  lidar: {
    init(w, h) {
      this.pts = [];
      const NX = 54, NZ = 34;
      for (let ix = 0; ix <= NX; ix++) {
        for (let iz = 0; iz <= NZ; iz++) {
          const x = (ix / NX - 0.5) * 3400;
          const z = (iz / NZ - 0.5) * 3000;
          const y = 115 * Math.sin(x / 430) * Math.cos(z / 510) +
                    55 * Math.sin((x + z) / 300) +
                    28 * Math.sin(x / 150 + z / 210);
          this.pts.push({ x, y, z });
        }
      }
    },
    draw(ctx, w, h, t, side) {
      wash(ctx, w, h, w * 0.5, h * 0.55, "rgba(6,38,48,.62)", "rgba(4,8,11,.95)");

      const a = t * 0.11;
      const ca = Math.cos(a), sa = Math.sin(a);
      const f = Math.min(w, h) * 1.15;
      // Camera sits CAM_H above the terrain looking out at it, so the ground
      // plane runs from a horizon near the top of the frame down past the
      // bottom edge — you are standing inside the scan, not looking at a slab.
      const camZ = 1850, CAM_H = 300;
      const ox = w * 0.5, horizon = h * 0.18;

      // the laser plane, in screen space, sweeping past the bottom and back
      const scanY = ((t * 0.155) % 1) * (h * 1.3) - h * 0.15;

      // horizon haze
      const hz = ctx.createLinearGradient(0, horizon - 60, 0, horizon + 90);
      hz.addColorStop(0, "rgba(34,211,238,0)");
      hz.addColorStop(0.45, "rgba(34,211,238,.07)");
      hz.addColorStop(1, "rgba(34,211,238,0)");
      ctx.fillStyle = hz;
      ctx.fillRect(0, horizon - 60, w, 150);

      for (const p of this.pts) {
        const zr = p.x * sa + p.z * ca + camZ;
        if (zr < 300) continue;
        const s = f / zr;
        const sx = ox + (p.x * ca - p.z * sa) * s;
        if (sx < -20 || sx > w + 20) continue;
        const sy = horizon + (CAM_H - p.y) * s;
        if (sy < -20 || sy > h + 20) continue;

        // Points the plane has already passed stay revealed and glow hottest
        // right at the wavefront; points ahead of it are only a ghost.
        const d = scanY - sy;
        const seen = d >= 0;
        const depth = clamp01((3400 - zr) / 2900);
        const alpha = ((seen ? 0.3 : 0.14) + (seen ? 0.6 * Math.exp(-d / 130) : 0)) * (0.35 + depth * 0.65);
        if (alpha < 0.02) continue;

        const size = 1 + depth * 2.2;
        ctx.fillStyle = `rgba(${seen && d < 55 ? "200,255,255" : "34,211,238"},${alpha.toFixed(3)})`;
        ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
      }

      // the plane itself: a soft band with a hot line through it
      const band = ctx.createLinearGradient(0, scanY - 46, 0, scanY + 46);
      band.addColorStop(0, "rgba(34,211,238,0)");
      band.addColorStop(0.5, "rgba(34,211,238,.13)");
      band.addColorStop(1, "rgba(34,211,238,0)");
      ctx.fillStyle = band;
      ctx.fillRect(0, scanY - 46, w, 92);
      ctx.fillStyle = "rgba(186,252,255,.5)";
      ctx.fillRect(0, scanY - 0.5, w, 1.4);

      // scan readout riding the plane, on the free half
      ctx.font = `9px ${MONO}`;
      ctx.fillStyle = "rgba(34,211,238,.45)";
      ctx.fillText(`z = ${(1 - clamp01(scanY / h)).toFixed(3)}  ·  1 PPS LOCK`, side * w - 60, scanY - 10);
    }
  },

  /* ── fpga — signals moving through silicon ────────────────────
     routed PCB traces with current running along them, logic gates, fine grid */
  fpga: {
    init(w, h) {
      const G = 40;
      this.grid = G;
      this.traces = [];

      for (let i = 0; i < 24; i++) {
        let x = Math.round(rnd(0, w) / G) * G;
        let y = Math.round(rnd(0, h) / G) * G;
        let horiz = Math.random() < 0.5;
        const pts = [{ x, y }];
        const segs = 3 + Math.floor(Math.random() * 4);
        for (let s = 0; s < segs; s++) {
          const len = Math.round(rnd(2, 7)) * G * (Math.random() < 0.5 ? -1 : 1);
          if (horiz) x += len; else y += len;
          pts.push({ x, y });
          horiz = !horiz;
        }
        this.traces.push(this.finish(this.chamfer(pts, 13)));
      }

      this.gates = [];
      for (let i = 0; i < 7; i++) {
        this.gates.push({
          x: rnd(0.06, 0.94) * w, y: rnd(0.1, 0.9) * h,
          s: rnd(16, 26), kind: i % 3, ph: rnd(0, TAU)
        });
      }
    },
    // square corners → 45° elbows, the thing that makes it read as a PCB
    chamfer(pts, r) {
      const out = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) {
        const p = pts[i], a = pts[i - 1], b = pts[i + 1];
        const ra = Math.min(r, Math.hypot(p.x - a.x, p.y - a.y) / 2);
        const rb = Math.min(r, Math.hypot(b.x - p.x, b.y - p.y) / 2);
        const da = Math.hypot(p.x - a.x, p.y - a.y) || 1;
        const db = Math.hypot(b.x - p.x, b.y - p.y) || 1;
        out.push({ x: p.x - ((p.x - a.x) / da) * ra, y: p.y - ((p.y - a.y) / da) * ra });
        out.push({ x: p.x + ((b.x - p.x) / db) * rb, y: p.y + ((b.y - p.y) / db) * rb });
      }
      out.push(pts[pts.length - 1]);
      return out;
    },
    finish(pts) {
      const cum = [0];
      for (let i = 1; i < pts.length; i++) {
        cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      }
      const len = cum[cum.length - 1] || 1;
      const packets = [];
      const n = 1 + (Math.random() < 0.5 ? 1 : 0);
      for (let i = 0; i < n; i++) packets.push({ off: rnd(0, len), spd: rnd(70, 160) });
      return { pts, cum, len, packets };
    },
    at(tr, d) {
      const L = tr.len;
      d = ((d % L) + L) % L;
      let i = 1;
      while (i < tr.cum.length - 1 && tr.cum[i] < d) i++;
      const p0 = tr.pts[i - 1], p1 = tr.pts[i];
      const seg = tr.cum[i] - tr.cum[i - 1] || 1;
      const k = (d - tr.cum[i - 1]) / seg;
      return { x: p0.x + (p1.x - p0.x) * k, y: p0.y + (p1.y - p0.y) * k };
    },
    gate(ctx, g, alpha) {
      const s = g.s;
      ctx.strokeStyle = `rgba(192,132,252,${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (g.kind === 0) {                      // AND
        ctx.moveTo(g.x, g.y - s / 2);
        ctx.lineTo(g.x + s * 0.4, g.y - s / 2);
        ctx.arc(g.x + s * 0.4, g.y, s / 2, -Math.PI / 2, Math.PI / 2);
        ctx.lineTo(g.x, g.y + s / 2);
        ctx.closePath();
      } else if (g.kind === 1) {                // OR
        ctx.moveTo(g.x, g.y - s / 2);
        ctx.quadraticCurveTo(g.x + s * 0.55, g.y - s * 0.45, g.x + s, g.y);
        ctx.quadraticCurveTo(g.x + s * 0.55, g.y + s * 0.45, g.x, g.y + s / 2);
        ctx.quadraticCurveTo(g.x + s * 0.3, g.y, g.x, g.y - s / 2);
      } else {                                  // NOT
        ctx.moveTo(g.x, g.y - s / 2);
        ctx.lineTo(g.x + s * 0.8, g.y);
        ctx.lineTo(g.x, g.y + s / 2);
        ctx.closePath();
      }
      ctx.stroke();
      // pins
      ctx.beginPath();
      ctx.moveTo(g.x - s * 0.45, g.y - s * 0.22); ctx.lineTo(g.x, g.y - s * 0.22);
      ctx.moveTo(g.x - s * 0.45, g.y + s * 0.22); ctx.lineTo(g.x, g.y + s * 0.22);
      ctx.moveTo(g.x + s * (g.kind === 2 ? 0.8 : 0.9), g.y); ctx.lineTo(g.x + s * 1.35, g.y);
      ctx.stroke();
      if (g.kind === 2) {
        ctx.beginPath();
        ctx.arc(g.x + s * 0.88, g.y, s * 0.09, 0, TAU);
        ctx.stroke();
      }
    },
    draw(ctx, w, h, t, side) {
      wash(ctx, w, h, side * w, h * 0.5, "rgba(38,18,62,.6)", "rgba(8,6,14,.95)");

      // substrate grid
      ctx.strokeStyle = "rgba(192,132,252,.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += this.grid) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0; y <= h; y += this.grid) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();

      for (const g of this.gates) this.gate(ctx, g, 0.07 + 0.05 * Math.sin(t * 0.8 + g.ph));

      // traces, then the current running along them
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const tr of this.traces) {
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
        for (let i = 1; i < tr.pts.length; i++) ctx.lineTo(tr.pts[i].x, tr.pts[i].y);
        ctx.strokeStyle = "rgba(192,132,252,.13)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // pads at both ends
        for (const p of [tr.pts[0], tr.pts[tr.pts.length - 1]]) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, TAU);
          ctx.fillStyle = "rgba(192,132,252,.2)";
          ctx.fill();
        }

        for (const pk of tr.packets) {
          const d = t * pk.spd + pk.off;
          // a short bright tail sampled back along the path
          ctx.beginPath();
          for (let i = 0; i <= 6; i++) {
            const p = this.at(tr, d - (i / 6) * 46);
            i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
          }
          ctx.strokeStyle = "rgba(216,180,254,.34)";
          ctx.lineWidth = 2;
          ctx.stroke();

          const head = this.at(tr, d);
          const glow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 13);
          glow.addColorStop(0, "rgba(240,225,255,.75)");
          glow.addColorStop(1, "rgba(192,132,252,0)");
          ctx.fillStyle = glow;
          ctx.fillRect(head.x - 13, head.y - 13, 26, 26);
        }
      }
      ctx.lineCap = "butt";
      ctx.lineJoin = "miter";
    }
  },

  /* ── blueprint — drafting sheet ───────────────────────────────
     pale drafting grid; dimension lines and annotations draw themselves,
     hold, then fade and start over */
  blueprint: {
    init(w, h) {
      this.notes = [];
      const kinds = ["dim", "vdim", "circle", "leader"];
      const labels = ["24.00", "R 12.5", "ø 8.00", "TOL ±0.05", "1 : 1", "48.25", "SECT A–A", "90°"];
      for (let i = 0; i < 9; i++) {
        const kind = kinds[i % kinds.length];
        this.notes.push({
          kind,
          x: rnd(0.06, 0.78) * w,
          y: rnd(0.12, 0.88) * h,
          len: rnd(0.1, 0.26) * w,
          r: rnd(28, 74),
          label: labels[Math.floor(rnd(0, labels.length))],
          dur: rnd(7, 12),
          ph: rnd(0, 1)
        });
      }
    },
    arrow(ctx, x, y, dir) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dir * 7, y - 3);
      ctx.lineTo(x + dir * 7, y + 3);
      ctx.closePath();
      ctx.fill();
    },
    draw(ctx, w, h, t) {
      wash(ctx, w, h, w * 0.5, h * 0.42, "rgba(14,32,58,.72)", "rgba(6,11,20,.95)");

      // minor then major drafting rules
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(77,159,255,.05)";
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0; y <= h; y += 24) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();
      ctx.strokeStyle = "rgba(77,159,255,.1)";
      ctx.beginPath();
      for (let x = 0; x <= w; x += 120) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0; y <= h; y += 120) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();

      // sheet border
      ctx.strokeStyle = "rgba(77,159,255,.16)";
      ctx.strokeRect(26.5, 26.5, w - 53, h - 53);

      ctx.font = `10px ${MONO}`;
      for (const n of this.notes) {
        const p = ((t / n.dur) + n.ph) % 1;
        // 0–.34 draw in · .34–.8 hold · .8–1 fade out
        const grow = clamp01(p / 0.34);
        const fade = p > 0.8 ? 1 - (p - 0.8) / 0.2 : 1;
        const a = 0.42 * fade;
        if (a < 0.01) continue;
        const col = `rgba(120,186,255,${a.toFixed(3)})`;
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1;

        if (n.kind === "dim" || n.kind === "vdim") {
          const vert = n.kind === "vdim";
          const L = n.len * grow;
          ctx.beginPath();
          if (vert) {
            ctx.moveTo(n.x, n.y); ctx.lineTo(n.x, n.y + L);
            ctx.moveTo(n.x - 6, n.y); ctx.lineTo(n.x + 6, n.y);
            ctx.moveTo(n.x - 6, n.y + L); ctx.lineTo(n.x + 6, n.y + L);
          } else {
            ctx.moveTo(n.x, n.y); ctx.lineTo(n.x + L, n.y);
            ctx.moveTo(n.x, n.y - 6); ctx.lineTo(n.x, n.y + 6);
            ctx.moveTo(n.x + L, n.y - 6); ctx.lineTo(n.x + L, n.y + 6);
          }
          ctx.stroke();
          if (!vert && grow > 0.98) {
            this.arrow(ctx, n.x, n.y, 1);
            this.arrow(ctx, n.x + L, n.y, -1);
          }
          if (grow > 0.9) ctx.fillText(n.label, vert ? n.x + 10 : n.x + L / 2 - 14, vert ? n.y + L / 2 : n.y - 10);
        } else if (n.kind === "circle") {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, -Math.PI / 2, -Math.PI / 2 + TAU * grow);
          ctx.stroke();
          ctx.beginPath();                       // centre mark
          ctx.moveTo(n.x - 9, n.y); ctx.lineTo(n.x + 9, n.y);
          ctx.moveTo(n.x, n.y - 9); ctx.lineTo(n.x, n.y + 9);
          ctx.stroke();
          if (grow > 0.96) {
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n.x + n.r * 0.71, n.y - n.r * 0.71);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillText(n.label, n.x + n.r * 0.71 + 5, n.y - n.r * 0.71 - 4);
          }
        } else {
          const ex = n.x + 46 * grow, ey = n.y - 34 * grow;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(ex, ey);
          if (grow > 0.99) ctx.lineTo(ex + 54, ey);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2, 0, TAU);
          ctx.fill();
          if (grow > 0.99) ctx.fillText(n.label, ex + 4, ey - 5);
        }
      }
    }
  },

  /* ── app — warm UI space ──────────────────────────────────────
     parallax app cards drifting past a phone silhouette */
  app: {
    init(w, h) {
      this.cards = [];
      for (let i = 0; i < 13; i++) {
        const depth = rnd(0.35, 1);
        this.cards.push({
          x: rnd(-0.05, 1.05) * w,
          y: rnd(0, 1) * h,
          w: (70 + depth * 130),
          h: (52 + depth * 84),
          depth,
          spd: 9 + depth * 20,
          ph: rnd(0, TAU),
          rows: 2 + Math.floor(Math.random() * 2)
        });
      }
    },
    draw(ctx, w, h, t, side) {
      wash(ctx, w, h, side * w, h * 0.45, "rgba(74,26,34,.62)", "rgba(13,8,10,.95)");
      // two slow warm blooms
      for (let i = 0; i < 2; i++) {
        const gx = w * (i ? 0.2 : 0.8) + Math.sin(t * 0.12 + i * 2) * w * 0.08;
        const gy = h * (i ? 0.72 : 0.26) + Math.cos(t * 0.1 + i) * h * 0.07;
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(w, h) * 0.6);
        g.addColorStop(0, i ? "rgba(255,110,160,.16)" : "rgba(255,143,107,.18)");
        g.addColorStop(1, "rgba(255,143,107,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // phone silhouette on the free half
      const pw = Math.min(w, h) * 0.3;
      const ph = pw * 2.02;
      const px = side * w - pw / 2;
      const py = h * 0.5 - ph / 2 + Math.sin(t * 0.4) * 8;
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,171,140,.16)";
      rrect(ctx, px, py, pw, ph, pw * 0.14);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,143,107,.03)";
      ctx.fill();
      rrect(ctx, px + pw * 0.34, py + 9, pw * 0.32, 9, 4.5);   // notch
      ctx.fillStyle = "rgba(255,171,140,.13)";
      ctx.fill();
      rrect(ctx, px + pw * 0.3, py + ph - 17, pw * 0.4, 4, 2);  // home indicator
      ctx.fill();

      // drifting cards, far ones slower and dimmer
      for (const c of this.cards) {
        const y = ((c.y - t * c.spd) % (h + 260) + (h + 260)) % (h + 260) - 130;
        const x = c.x + Math.sin(t * 0.22 + c.ph) * 26 * c.depth;
        const a = 0.05 + c.depth * 0.09;
        rrect(ctx, x, y, c.w, c.h, 12);
        ctx.fillStyle = `rgba(255,175,145,${a.toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255,200,175,${(a * 1.5).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        // skeleton rows inside
        ctx.fillStyle = `rgba(255,225,210,${(a * 1.1).toFixed(3)})`;
        ctx.fillRect(x + 11, y + 12, c.w * 0.46, 5);
        for (let r = 0; r < c.rows; r++) {
          ctx.fillRect(x + 11, y + 28 + r * 11, c.w * (0.72 - r * 0.16), 3.5);
        }
      }
    }
  },

  /* ── service — outreach ripples over a small network ───────── */
  service: {
    init(w, h) {
      this.centers = [
        { x: 0.24 * w, y: 0.3 * h, ph: 0 },
        { x: 0.72 * w, y: 0.66 * h, ph: 0.9 },
        { x: 0.5 * w, y: 0.18 * h, ph: 1.8 }
      ];
      this.nodes = [];
      for (let i = 0; i < 16; i++) this.nodes.push({ x: rnd(0.06, 0.94) * w, y: rnd(0.1, 0.92) * h, ph: rnd(0, TAU) });
      this.links = [];
      for (let i = 0; i < this.nodes.length; i++) {
        for (let j = i + 1; j < this.nodes.length; j++) {
          const d = Math.hypot(this.nodes[i].x - this.nodes[j].x, this.nodes[i].y - this.nodes[j].y);
          if (d < Math.min(w, h) * 0.3) this.links.push({ a: i, b: j, ph: rnd(0, TAU) });
        }
      }
    },
    draw(ctx, w, h, t, side) {
      wash(ctx, w, h, side * w, h * 0.5, "rgba(18,54,36,.58)", "rgba(6,11,9,.95)");

      // expanding rings, one every 2.2s per centre
      const R = Math.max(w, h) * 0.55;
      ctx.lineWidth = 1.2;
      for (const c of this.centers) {
        for (let k = 0; k < 4; k++) {
          const p = ((t / 2.2 + c.ph + k * 0.25) % 1);
          const a = 0.3 * (1 - p) * (1 - p);
          if (a < 0.01) continue;
          ctx.beginPath();
          ctx.arc(c.x, c.y, p * R, 0, TAU);
          ctx.strokeStyle = `rgba(94,201,138,${a.toFixed(3)})`;
          ctx.stroke();
        }
      }

      // the network the ripples travel through
      for (const l of this.links) {
        const a = this.nodes[l.a], b = this.nodes[l.b];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = "rgba(94,201,138,.08)";
        ctx.lineWidth = 1;
        ctx.stroke();
        // a hand-off sliding along the link
        const p = (t * 0.16 + l.ph / TAU) % 1;
        const px = a.x + (b.x - a.x) * p, py = a.y + (b.y - a.y) * p;
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, TAU);
        ctx.fillStyle = `rgba(150,232,184,${(0.4 * Math.sin(p * Math.PI)).toFixed(3)})`;
        ctx.fill();
      }
      for (const n of this.nodes) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.1 + n.ph);
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 16);
        g.addColorStop(0, `rgba(94,201,138,${(0.3 * pulse).toFixed(3)})`);
        g.addColorStop(1, "rgba(94,201,138,0)");
        ctx.fillStyle = g;
        ctx.fillRect(n.x - 16, n.y - 16, 32, 32);
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.4, 0, TAU);
        ctx.fillStyle = `rgba(160,238,192,${(0.35 + 0.3 * pulse).toFixed(3)})`;
        ctx.fill();
      }
    }
  },

  /* ── ml — activation sweeping a layered net ────────────────── */
  ml: {
    init(w, h) {
      const counts = [4, 7, 8, 6, 3];
      this.layers = counts.map((n, li) => {
        const x = w * (0.1 + li * 0.2);
        const out = [];
        for (let i = 0; i < n; i++) out.push({ x, y: h * (0.5 + ((i - (n - 1) / 2) / n) * 0.72), ph: rnd(0, TAU) });
        return out;
      });
    },
    draw(ctx, w, h, t) {
      wash(ctx, w, h, w * 0.5, h * 0.5, "rgba(62,44,10,.58)", "rgba(12,9,5,.95)");

      const wave = ((t * 0.22) % 1.25) * w * 1.1 - w * 0.06;
      const near = (x) => Math.exp(-Math.pow((x - wave) / 120, 2));

      for (let li = 0; li < this.layers.length - 1; li++) {
        for (const a of this.layers[li]) {
          for (const b of this.layers[li + 1]) {
            const mid = (a.x + b.x) / 2;
            const hot = near(mid);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(251,191,36,${(0.035 + hot * 0.2).toFixed(3)})`;
            ctx.lineWidth = 0.8 + hot * 0.9;
            ctx.stroke();
          }
        }
      }

      for (const layer of this.layers) {
        for (const n of layer) {
          const hot = near(n.x) * (0.6 + 0.4 * Math.sin(t * 2 + n.ph));
          const r = 20 + hot * 16;
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r);
          g.addColorStop(0, `rgba(251,191,36,${(0.1 + hot * 0.45).toFixed(3)})`);
          g.addColorStop(1, "rgba(251,191,36,0)");
          ctx.fillStyle = g;
          ctx.fillRect(n.x - r, n.y - r, r * 2, r * 2);
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4, 0, TAU);
          ctx.fillStyle = `rgba(255,225,150,${(0.28 + hot * 0.6).toFixed(3)})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(n.x, n.y, 8.5, 0, TAU);
          ctx.strokeStyle = `rgba(251,191,36,${(0.15 + hot * 0.4).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  },

  /* ── data — index cascade behind skills.json ───────────────── */
  data: {
    init(w, h) {
      this.cols = [];
      const step = 26;
      for (let x = step / 2; x < w; x += step) {
        this.cols.push({ x, y: rnd(-h, h), spd: rnd(24, 78), n: 6 + Math.floor(Math.random() * 10) });
      }
    },
    draw(ctx, w, h, t) {
      wash(ctx, w, h, w * 0.5, h * 0.5, "rgba(6,42,50,.55)", "rgba(5,9,11,.95)");

      ctx.strokeStyle = "rgba(0,229,255,.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 26) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0; y <= h; y += 26) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();

      ctx.font = `12px ${MONO}`;
      for (const c of this.cols) {
        const head = ((c.y + t * c.spd) % (h + 400)) - 200;
        for (let i = 0; i < c.n; i++) {
          const y = head - i * 16;
          if (y < -16 || y > h + 16) continue;
          const a = (1 - i / c.n) * 0.3;
          ctx.fillStyle = i === 0 ? `rgba(190,250,255,${(a + 0.25).toFixed(3)})` : `rgba(0,229,255,${a.toFixed(3)})`;
          ctx.fillText(((c.x + y + i) | 0) % 2 ? "1" : "0", c.x, y);
        }
      }
      scanlines(ctx, w, h, 0.16, 0, 3);
    }
  },

  /* ── projects — an index being built ──────────────────────────
     a lattice of file glyphs hanging off a directory tree, lit in turn by a
     sweep crossing the screen, as though the folder were being read */
  projects: {
    init(w, h) {
      this.files = [];
      const colW = 132, rowH = 104;
      for (let x = colW * 0.55; x < w + colW; x += colW) {
        for (let y = rowH * 0.6; y < h + rowH; y += rowH) {
          this.files.push({
            x: x + rnd(-16, 16),
            y: y + rnd(-14, 14),
            w: 30, h: 38,
            rows: 2 + Math.floor(Math.random() * 2),
            ph: rnd(0, TAU)
          });
        }
      }
      this.trunk = w * 0.5;
    },
    draw(ctx, w, h, t, side) {
      wash(ctx, w, h, side * w, h * 0.5, "rgba(62,20,44,.55)", "rgba(11,7,10,.95)");

      // the sweep that "reads" the directory, left to right
      const sweep = ((t * 0.13) % 1.2) * w * 1.1 - w * 0.05;
      const band = ctx.createLinearGradient(sweep - 130, 0, sweep + 130, 0);
      band.addColorStop(0, "rgba(244,114,182,0)");
      band.addColorStop(0.5, "rgba(244,114,182,.07)");
      band.addColorStop(1, "rgba(244,114,182,0)");
      ctx.fillStyle = band;
      ctx.fillRect(sweep - 130, 0, 260, h);

      const trunk = this.trunk;
      ctx.lineWidth = 1;

      for (const f of this.files) {
        const hot = Math.exp(-Math.pow((f.x - sweep) / 150, 2));
        const a = 0.07 + hot * 0.34 + 0.02 * Math.sin(t * 0.9 + f.ph);
        const drift = Math.sin(t * 0.32 + f.ph) * 4;
        const y = f.y + drift;

        // tree elbow back to the trunk
        ctx.strokeStyle = `rgba(244,114,182,${(a * 0.4).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(trunk, y + f.h / 2);
        ctx.lineTo(f.x - 14, y + f.h / 2);
        ctx.stroke();

        // file glyph with a folded corner
        const fold = 8;
        ctx.beginPath();
        ctx.moveTo(f.x, y);
        ctx.lineTo(f.x + f.w - fold, y);
        ctx.lineTo(f.x + f.w, y + fold);
        ctx.lineTo(f.x + f.w, y + f.h);
        ctx.lineTo(f.x, y + f.h);
        ctx.closePath();
        ctx.strokeStyle = `rgba(244,114,182,${a.toFixed(3)})`;
        ctx.stroke();
        ctx.fillStyle = `rgba(244,114,182,${(a * 0.16).toFixed(3)})`;
        ctx.fill();

        // skeleton content lines
        ctx.fillStyle = `rgba(255,190,220,${(a * 0.55).toFixed(3)})`;
        for (let r = 0; r < f.rows; r++) {
          ctx.fillRect(f.x + 6, y + 16 + r * 7, f.w - 12 - r * 5, 2);
        }
      }

      // the trunk itself
      const tg = ctx.createLinearGradient(0, 0, 0, h);
      tg.addColorStop(0, "rgba(244,114,182,0)");
      tg.addColorStop(0.5, "rgba(244,114,182,.16)");
      tg.addColorStop(1, "rgba(244,114,182,0)");
      ctx.fillStyle = tg;
      ctx.fillRect(trunk - 0.5, 0, 1.4, h);
    }
  },

  /* ── term — CRT session behind contact.sh ──────────────────── */
  term: {
    init(w, h) {
      this.lines = [];
      const src = ["$ ssh jie@katy", "connection established", "$ tail -f /var/log/signal", "0x1F 0xA4 0x00 0xFF", "link status: UP", "$ whoami", "jie_du", "$ uptime — 3y 2m", "readiness 100%"];
      for (let i = 0; i < 12; i++) {
        this.lines.push({ x: rnd(0.04, 0.6) * w, y: rnd(0, 1) * h, txt: src[i % src.length], spd: rnd(8, 20), ph: rnd(0, 6) });
      }
    },
    draw(ctx, w, h, t) {
      wash(ctx, w, h, w * 0.5, h * 0.62, "rgba(6,44,28,.55)", "rgba(4,9,7,.96)");

      ctx.font = `12px ${MONO}`;
      for (const l of this.lines) {
        const y = ((l.y - t * l.spd) % (h + 60) + (h + 60)) % (h + 60) - 30;
        // each line types itself out on a loop
        const k = clamp01(((t * 0.5 + l.ph) % 5) / 1.6);
        const txt = l.txt.slice(0, Math.ceil(k * l.txt.length));
        ctx.fillStyle = "rgba(0,255,159,.11)";
        ctx.fillText(txt, l.x, y);
        if (k < 1) {
          ctx.fillStyle = "rgba(0,255,159,.2)";
          ctx.fillRect(l.x + ctx.measureText(txt).width + 1, y - 9, 6, 11);
        }
      }

      // phosphor bloom + a slow roll band, then scanlines
      const roll = ((t * 0.09) % 1) * (h + 200) - 100;
      const g = ctx.createLinearGradient(0, roll - 90, 0, roll + 90);
      g.addColorStop(0, "rgba(0,255,159,0)");
      g.addColorStop(0.5, "rgba(0,255,159,.05)");
      g.addColorStop(1, "rgba(0,255,159,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, roll - 90, w, 180);
      scanlines(ctx, w, h, 0.3, 0, 3);
    }
  }
};

/* ── Scene engine ──────────────────────────────────────────────
   Crossfades between two scenes over CROSSFADE seconds by rendering the
   outgoing one at (1 - mix) and the incoming one at mix. `null` is a valid
   key — that is the intro, where the canvas fades to nothing and the CSS
   ambient wash takes back over. */
const CROSSFADE = 0.75;

let SW = 0, SH = 0;
let sceneKey = null, sceneSide = 0.76;
let prevKey = null, prevSide = 0.76;
let mix = 1;
let sceneRAF = 0;
let lastFrame = 0;

function sizeScene() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  SW = window.innerWidth;
  SH = window.innerHeight;
  sceneCanvas.width = Math.round(SW * dpr);
  sceneCanvas.height = Math.round(SH * dpr);
  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // force every scene to rebuild against the new size on its next paint
  for (const k in SCENES) SCENES[k]._w = 0;
  if (reduceMotion) renderScenes(0);
}

function paintScene(key, t, a, side) {
  const s = SCENES[key];
  if (s._w !== SW || s._h !== SH) { s._w = SW; s._h = SH; s.init(SW, SH); }
  sctx.save();
  sctx.globalAlpha = a;
  s.draw(sctx, SW, SH, t, side);
  sctx.restore();
}

function renderScenes(t) {
  sctx.clearRect(0, 0, SW, SH);
  // one shared near-black base under both scenes, so a crossfade never
  // brightens the page halfway through
  const base = Math.min(1, (sceneKey ? mix : 0) + (prevKey ? 1 - mix : 0));
  if (base > 0.003) {
    sctx.globalAlpha = base;
    sctx.fillStyle = "#0a0b0d";
    sctx.fillRect(0, 0, SW, SH);
    sctx.globalAlpha = 1;
  }
  if (prevKey && mix < 1) paintScene(prevKey, t, 1 - mix, prevSide);
  if (sceneKey) paintScene(sceneKey, t, mix, sceneSide);
}

function sceneFrame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (mix < 1) mix = Math.min(1, mix + dt / CROSSFADE);

  renderScenes(now / 1000);

  // nothing left to animate once the intro's fade-out has finished
  if (!sceneKey && mix >= 1) { sceneRAF = 0; return; }
  sceneRAF = requestAnimationFrame(sceneFrame);
}

function startScenes() {
  if (sceneRAF || reduceMotion) return;
  lastFrame = performance.now();
  sceneRAF = requestAnimationFrame(sceneFrame);
}

function setScene(theme, side) {
  const key = SCENES[theme] ? theme : null;
  if (key === sceneKey) { sceneSide = side; return; }
  prevKey = sceneKey;
  prevSide = sceneSide;
  sceneKey = key;
  sceneSide = side;
  mix = 0;
  if (reduceMotion) { mix = 1; renderScenes(0); return; }
  startScenes();
}

// a hidden tab should not burn a frame budget
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (sceneRAF) { cancelAnimationFrame(sceneRAF); sceneRAF = 0; }
  } else {
    startScenes();
  }
});

sizeScene();

/* ── Scroll loop ───────────────────────────────────────────── */
// shared by the scroll handler and by applyView() on the way back from the
// projects page, which has to re-derive the reading it overwrote
function updateProgress() {
  const total = track.scrollHeight - scroller.clientHeight;
  sbProgress.textContent = Math.round((total > 0 ? scroller.scrollTop / total : 1) * 100) + "%";
}

let ticking = false;
scroller.addEventListener("scroll", () => {
  // same reason as updateActive(): the status bar belongs to the projects
  // page while it is up, and a stray timeline scroll must not touch it
  if (currentView === "projects" || ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    drawSpine();
    updateActive();
    updateProgress();
    ticking = false;
  });
}, { passive: true });

let resizeTimer;
window.addEventListener("resize", () => {
  sizeScene();                       // canvas backing store must track the
  clearTimeout(resizeTimer);         // viewport immediately or the scene skews
  resizeTimer = setTimeout(buildSpine, 120);
});
window.addEventListener("load", buildSpine);
buildSpine();

/* Honour the hash on first load, not just on hashchange — otherwise
   /#projects deep-links (and a reload while on the projects page) land on the
   timeline. Deliberately last in the file: applyView("timeline") runs
   updateActive(), which needs the spine and scene state built above. */
applyView(viewFromHash());
