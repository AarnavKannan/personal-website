// ---------- content: edit here ----------
const LINKS = { spotify: "https://open.spotify.com/artist/67NU3fmK0lH8mPThgvisc4", apple: "https://music.apple.com/us/artist/aarnav/6772025715", youtube: "https://www.youtube.com/@baarnie/releases", soundcloud: "https://soundcloud.com/aarnav-958435661", spotifyArtistId: "67NU3fmK0lH8mPThgvisc4", email: "" };

const PROJECTS = [
  { id: "sdm", blurb: "Async Rust firmware and PCBs for ASU's Formula Electric car.", cat: ["hardware", "software"], title: "Formula Electric VCU", tagline: "Sun Devil Motorsports · Vehicle Control Unit",
    media: { img: "assets/sdm-car.jpg", gallery: [["assets/sdm-car.jpg", "Car CAD render"], ["assets/vcu-schematic.png", "VCU schematic (STM32G4)", 1]] },
    steps: [
      ["Problem", "An electric race car needs one brain that reads the pedals, talks to the motor controller and keeps everything safe, in real time."],
      ["What I built", "VCU firmware in async Rust (Embassy) on an STM32G4, CAN 2.0 frame encoding/decoding, PM100dx motor-controller comms, plus indicator PCBs and harness layout as electrical vice lead."],
      ["Result", "CAN stack working on the dev board; a custom STM32G4 PCB is in development and pedal-to-torque testing is underway."]],
    skills: ["Rust", "Embassy", "STM32", "CAN bus", "RTOS", "PCB design", "KiCad", "Wiring harness", "Project management"],
    links: [["Team", "https://sundevilmotorsports.com"]] },
  { id: "frc", blurb: "Turns FRC match video into per-robot stats.", cat: ["ml", "software"], title: "FRC Automatic Scouting", tagline: "Computer vision · Capstone",
    media: { art: "track" },
    steps: [
      ["Problem", "Scouting FRC matches by hand is slow and inconsistent: six robots, two and a half minutes, lots of missed detail."],
      ["What I built", "Upload a match video and get per-robot stats: YOLO detection, DeepSORT tracking per role, then distance, speed, idle time, zone time, contact and game-piece events. Streamlit dashboard with heatmaps, paths and CSV/JSON export."],
      ["Status", "Detection and stats pipeline built on 2024 Crescendo; game configs are set up for the 2026 game."]],
    skills: ["Python", "YOLO", "DeepSORT", "OpenCV", "PyTorch", "Streamlit", "Data analysis"],
    links: [["GitHub", "https://github.com/AarnavKannan/FRCSouting-Capstone-2024"]] },
  { id: "crash", blurb: "Rebuilds traffic crashes in 3D from camera footage.", cat: ["ml", "software"], title: "CRASHVZN", tagline: "SunHacks · incident reconstruction",
    media: { video: "assets/crash-loop.mp4", poster: "assets/crash-poster.jpg" },
    steps: [
      ["Problem", "A traffic camera clip shows one angle of a crash. Investigators need to know what actually happened."],
      ["What I built", "A local workspace that measures every vehicle from video, lifts them onto the road, smooths kinematics (Kalman + RTS) and replays the scene in 3D. Natural-language scene control with on-device speech-to-text."],
      ["Result", "155 vehicles tracked across 5,355 samples in the demo, with impact, brake and lane-change events detected."]],
    skills: ["TypeScript", "React", "Python", "Computer vision", "Kalman filtering", "3D reconstruction", "LLM tools"],
    links: [["GitHub", "https://github.com/AarnavKannan/sunhacks"]] },
  { id: "epics", blurb: "ESP32-controlled LPG crop dryer for a greenhouse in Indonesia.", cat: ["hardware", "software"], title: "Indonesia Crop Dryer", tagline: "EPICS @ ASU · humanitarian engineering",
    media: { img: "assets/epics-system.png", fit: 1, gallery: [["assets/epics-system.png", "System layout", 1], ["assets/epics-wiring.png", "Controller wiring", 1]] },
    steps: [
      ["Problem", "Farmers need to dry crops reliably inside an existing greenhouse without babysitting the weather or the burner."],
      ["What I built", "An ESP32 control box reading SHT31 temperature/humidity sensors and a load cell, switching the exhaust fans, a normally-closed gas solenoid and an igniter through MOSFETs, and turning the LPG valve with a stepper. Data feeds a live web dashboard."],
      ["Result", "Closed-loop heat and humidity control with an emergency stop and logging, designed around the as-built wiring."]],
    skills: ["C++", "ESP32", "KiCad", "PCB design", "Sensors", "Flask", "Python"],
    links: [] },
  { id: "orbit", cat: ["software"], title: "Orbitscape", tagline: "The Luminosity Lab · research",
    blurb: "Web-based visualization of orbits and mission planning in cislunar space.",
    media: { art: "orbit" },
    steps: [
      ["What it is", "A web platform for exploring orbital trajectories and orbital families between Earth and the Moon, built for mission planning, collision avoidance and space traffic management."],
      ["My part", "Designing and building orbital mission creation software that plugs into the existing visualization platform."],
      ["Status", "Live as a Luminosity Lab venture project."]],
    skills: ["TypeScript", "Software architecture", "Python"],
    links: [["Lab page", "https://theluminositylab.com/projects/orbitscape"], ["orbitscape.space", "https://orbitscape.space"]] },
];

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#yr").textContent = new Date().getFullYear();

const ART = {
  pcb: `<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="70" y="35" width="60" height="50" rx="4"/>${[0,1,2,3,4].map(i=>`<path d="M70 ${42+i*9}H${30-i*4}V${10+i*6}"/><path d="M130 ${42+i*9}H${170+i*4}V${110-i*6}"/>`).join("")}<circle cx="100" cy="60" r="8"/></svg><div>STM32G4 · CAN</div>`,
  track: `<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="20" y="20" width="40" height="30"/><rect x="120" y="60" width="40" height="30"/><path d="M40 50 C60 100 100 30 140 60" stroke-dasharray="4 4"/></svg><div>YOLO + DeepSORT</div>`,
  heat: `<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 90 Q50 30 80 70 T140 50 T190 40"/><path d="M20 100H190M20 20V100"/></svg><div>temp / humidity loop</div>`,
  orbit: `<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="100" cy="60" r="14"/><ellipse cx="100" cy="60" rx="80" ry="30"/><circle cx="178" cy="55" r="4" fill="currentColor"/></svg><div>mission planning</div>`,
};

// ---------- render project grid ----------
const mediaHTML = m => m.video
  ? `<video src="${m.video}" poster="${m.poster}" muted loop playsinline preload="metadata"></video>`
  : m.img ? `<img src="${m.img}" alt="" loading="lazy" class="${m.fit ? "fit" : ""}">`
  : `<div class="art">${ART[m.art]}</div>`;
const galleryHTML = m => !m.gallery ? "" : `<div class="gal">${m.gallery.map(([src, cap, fit], i) =>
  `<button class="${i ? "" : "on"}" data-src="${src}" data-fit="${fit ? 1 : ""}" title="${cap}"><img src="${src}" alt="${cap}"><span>${cap}</span></button>`).join("")}</div>`;
$("#projects").innerHTML = PROJECTS.map((p, i) => `
<button class="card reveal" id="p-${p.id}" data-id="${p.id}" data-cat="${p.cat.join(" ")}" data-skills="${p.skills.join("|")}" style="transition-delay:${(i % 3) * 90}ms">
  <div class="media">${mediaHTML(p.media)}</div>
  <div class="body"><p class="tagline">${p.tagline}</p><h3>${p.title}</h3><p>${p.blurb}</p>
  <div class="tags">${p.skills.slice(0, 4).map(s => `<span class="tag" data-skill="${s}">${s}</span>`).join("")}${p.skills.length > 4 ? `<span class="tag">+${p.skills.length - 4}</span>` : ""}</div></div>
</button>`).join("");

function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  $("#mBody").innerHTML = `<div class="media">${mediaHTML(p.media)}</div><div class="m-in">
    <p class="tagline">${p.tagline}</p><h3>${p.title}</h3>
    ${galleryHTML(p.media)}
    <div class="tags">${p.skills.map(s => `<span class="tag" data-skill="${s}">${s}</span>`).join("")}</div>
    <div class="steps">${p.steps.map(([h, t]) => `<div class="step"><h4>${h}</h4><p>${t}</p></div>`).join("")}</div>
    <div class="links">${p.links.map(([l, u]) => `<a class="btn" href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join("")}</div></div>`;
  $("#modal").hidden = false; document.body.style.overflow = "hidden";
  const v = $("#mBody video"); v && !reduce && v.play().catch(() => {});
}
function closeModal() { $("#modal").hidden = true; document.body.style.overflow = ""; }
$(".m-x").onclick = closeModal;
$("#modal").onclick = e => e.target.id === "modal" && closeModal();

// ---------- skills ----------
const counts = {};
PROJECTS.forEach(p => p.skills.forEach(s => counts[s] = (counts[s] || 0) + 1));
$("#skillCloud").innerHTML = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([s, n]) => `<span class="tag" data-skill="${s}">${s}<b>${n}</b></span>`).join("");

// clicking a skill outlines matching cards; nothing gets grayed out
function focusSkill(skill) {
  closeModal(); setFilter("all");
  const hits = $$(".card").filter(el => el.dataset.skills.split("|").includes(skill));
  $$(".tag").forEach(t => t.classList.toggle("hot", t.dataset.skill === skill));
  $$(".card").forEach(el => el.classList.toggle("hit", hits.includes(el)));
  $("#skillHits").textContent = `${skill} → ${hits.map(h => $("h3", h).textContent).join(", ")}`;
  hits[0] && $("#work").scrollIntoView({ behavior: "smooth" });
  clearTimeout(focusSkill.t); focusSkill.t = setTimeout(() => { $$(".card").forEach(e => e.classList.remove("hit")); $$(".tag").forEach(t => t.classList.remove("hot")); }, 4000);
}
document.addEventListener("click", e => {
  const g = e.target.closest(".gal button");
  if (g) { const im = $("#mBody .media img"); im.src = g.dataset.src; im.className = g.dataset.fit ? "fit" : ""; $$(".gal button").forEach(b => b.classList.toggle("on", b === g)); return; }
  const z = e.target.closest("#mBody .media img.fit"); if (z) return open(z.src);
  const t = e.target.closest(".tag[data-skill]");
  if (t) { e.stopPropagation(); return focusSkill(t.dataset.skill); }
  const c = e.target.closest(".card"); if (c) openProject(c.dataset.id);
});
$$(".card").forEach(el => {
  el.addEventListener("mouseenter", () => { const s = el.dataset.skills.split("|"); $$("#skillCloud .tag").forEach(t => t.classList.toggle("hot", s.includes(t.dataset.skill))); const v = $("video", el); v && !reduce && v.play().catch(() => {}); });
  el.addEventListener("mouseleave", () => { $$("#skillCloud .tag").forEach(t => t.classList.remove("hot")); const v = $("video", el); v && v.pause(); });
});

// ---------- filters: hide non-matching cards ----------
function setFilter(f) {
  $$(".chip").forEach(x => x.classList.toggle("on", x.dataset.f === f));
  $$(".card").forEach(el => el.classList.toggle("hide", f !== "all" && !el.dataset.cat.includes(f)));
}
$$(".chip").forEach(c => c.onclick = () => setFilter(c.dataset.f));

// ---------- marquee: drifts, speeds up with scroll velocity ----------
const mqItems = ["5 projects", "<em>∞</em> in progress", "Rust", "STM32", "Computer vision", "Garmin '27", "PCB design", "Orbitscape", "Formula Electric", "ESP32", "Python", "TypeScript", "ASU"];
$("#mq").innerHTML = [...mqItems, ...mqItems].map(t => `<span>${t}</span><span>✦</span>`).join("");
let mqX = 0, lastY = scrollY, vel = 0;
(function mq() { vel = vel * .9 + Math.abs(scrollY - lastY) * .1; lastY = scrollY; mqX -= .5 + vel * .25; const w = $("#mq").scrollWidth / 2; if (-mqX > w) mqX += w; $("#mq").style.transform = `translateX(${mqX}px)`; if (!reduce) requestAnimationFrame(mq); })();

// ---------- split-line headline reveals ----------
$$("h2.sec").forEach(h => { h.classList.add("split"); h.classList.remove("reveal"); h.innerHTML = `<span class="ln"><span>${h.innerHTML}</span></span>`; });

// ---------- scroll observers ----------
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); if (e.target.dataset.count) countUp(e.target); }
}), { threshold: .15 });
$$(".reveal, .split, [data-count]").forEach(el => io.observe(el));

function countUp(el) {
  const end = +el.dataset.count; let t0;
  if (reduce) return el.textContent = end;
  requestAnimationFrame(function f(t) { t0 ??= t; const k = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); });
}

// side nav + progress bar + timeline draw
const sections = [["top", "Home"], ["about", "About"], ["experience", "Experience"], ["do", "What I do"], ["work", "Work"], ["skills", "Skills"], ["music", "Music"], ["contact", "Contact"]];
$(".sidenav").innerHTML = sections.map(([id, l]) => `<a href="#${id}" data-l="${l}"></a>`).join("");
const tl = $(".timeline");
function onScroll() {
  const h = document.documentElement, y = h.scrollTop;
  $("#progress").style.width = (y / (h.scrollHeight - innerHeight) * 100) + "%";
  let cur = sections[0][0];
  sections.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .4) cur = id; });
  $$(".sidenav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  const top = cur;
  $$(".topbar nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + top));
  const r = tl.getBoundingClientRect(); tl.style.setProperty("--drawn", Math.max(0, Math.min(100, (innerHeight * .7 - r.top) / r.height * 100)) + "%");
}
const pin = $("#do"), panels = $$(".panel");
function onPin() {
  const r = pin.getBoundingClientRect(), k = Math.max(0, Math.min(.999, -r.top / (r.height - innerHeight)));
  const i = Math.floor(k * panels.length);
  panels.forEach((p, j) => { p.classList.toggle("on", j === i); p.classList.toggle("past", j < i); });
  $("#doN").textContent = String(i + 1).padStart(2, "0"); $("#doBar").style.width = k * 100 + "%";
}
addEventListener("scroll", onPin, { passive: true }); onPin();
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// tilt on cards
if (!reduce) $$(".card").forEach(m => {
  m.addEventListener("mousemove", e => { const r = m.getBoundingClientRect(); m.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 6 + "deg"); m.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 6 + "deg"); });
  m.addEventListener("mouseleave", () => { m.style.setProperty("--rx", 0); m.style.setProperty("--ry", 0); });
});

// ---------- typer ----------
const words = ["race-car firmware", "computer vision", "PCBs", "mission software", "music"];
(function type(i = 0, j = 0, del = false) {
  const w = words[i % words.length]; $("#typer").textContent = w.slice(0, j);
  if (reduce) return $("#typer").textContent = words.join(", ");
  if (!del && j === w.length) return setTimeout(() => type(i, j, true), 1400);
  if (del && j === 0) return type(i + 1, 0, false);
  setTimeout(() => type(i, j + (del ? -1 : 1), del), del ? 35 : 70);
})();

// ---------- hero canvas: PCB traces that bend toward the cursor ----------
(function () {
  const c = $("#traces"), x = c.getContext("2d"); let W, H, nodes = [], mouse = { x: -999, y: -999 };
  function size() { W = c.width = c.offsetWidth * devicePixelRatio; H = c.height = c.offsetHeight * devicePixelRatio;
    nodes = Array.from({ length: Math.round(W * H / 26000 / devicePixelRatio) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 })); }
  size(); addEventListener("resize", size);
  c.parentElement.addEventListener("mousemove", e => { const r = c.getBoundingClientRect(); mouse = { x: (e.clientX - r.left) * devicePixelRatio, y: (e.clientY - r.top) * devicePixelRatio }; });
  c.parentElement.addEventListener("mouseleave", () => mouse = { x: -999, y: -999 });
  const col = () => getComputedStyle(document.documentElement).getPropertyValue("--a").trim();
  function frame() {
    x.clearRect(0, 0, W, H); const a = col(), R = 140 * devicePixelRatio;
    for (const n of nodes) {
      const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
      if (d < R * 1.6) { n.vx += dx / d * .02; n.vy += dy / d * .02; }
      n.vx *= .98; n.vy *= .98; n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H) n.vy *= -1;
    }
    x.strokeStyle = a; x.fillStyle = a; x.lineWidth = devicePixelRatio;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const p = nodes[i], q = nodes[j], d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < R) { x.globalAlpha = (1 - d / R) * .35; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, p.y); x.lineTo(q.x, q.y); x.stroke(); } // right-angle "traces"
    }
    x.globalAlpha = .6; nodes.forEach(n => { x.beginPath(); x.arc(n.x, n.y, 1.6 * devicePixelRatio, 0, 7); x.fill(); });
    if (!reduce) requestAnimationFrame(frame);
  }
  frame();
})();

// ---------- links ----------
[["#lnkSpotify", "spotify"], ["#lnkApple", "apple"], ["#lnkYoutube", "youtube"], ["#lnkSoundcloud", "soundcloud"]].forEach(([s, k]) => LINKS[k] ? $(s).href = LINKS[k] : $(s).remove());
if (LINKS.email) $("#lnkEmail").href = "mailto:" + LINKS.email; else $("#lnkEmail").remove();
$("#mcard").href = LINKS.spotify;

// ---------- headshot slideshow: add more photos to this list ----------
const HEADSHOTS = ["assets/headshot-pro.jpg", "assets/headshot.jpg", "assets/headshot-sketch.jpg", "assets/headshot-garage.jpg"];
$("#headshot").innerHTML = HEADSHOTS.map((src, i) => `<img src="${src}" alt="Aarnav" class="${i ? "" : "on"}">`).join("");
if (HEADSHOTS.length > 1 && !reduce) { let h = 0; setInterval(() => { const ims = $$("#headshot img"); ims[h].classList.remove("on"); h = (h + 1) % ims.length; ims[h].classList.add("on"); }, 3000); }

// ---------- command palette ----------
const cmds = [...sections.map(([id, l]) => [`Go to ${l}`, () => document.getElementById(id).scrollIntoView({ behavior: "smooth" })]),
  ...PROJECTS.map(p => [`Project: ${p.title}`, () => openProject(p.id)]),
  ...Object.keys(counts).map(s => [`Skill: ${s}`, () => focusSkill(s)]),
  ["Open GitHub", () => open("https://github.com/AarnavKannan")], ["Open LinkedIn", () => open("https://www.linkedin.com/in/aarnav-kannan/")]];
let sel = 0, shown = [];
function openPal() { $("#palette").hidden = false; $("#palIn").value = ""; renderPal(); $("#palIn").focus(); }
function closePal() { $("#palette").hidden = true; }
function renderPal() { const q = $("#palIn").value.toLowerCase(); shown = cmds.filter(c => c[0].toLowerCase().includes(q)).slice(0, 10); sel = 0; drawPal(); }
function drawPal() { $("#palList").innerHTML = shown.map((c, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}">${c[0]}</li>`).join(""); }
function run(i) { const c = shown[i]; closePal(); c && c[1](); }
$("#cmdBtn").onclick = openPal; $("#palIn").oninput = renderPal;
$("#palList").onclick = e => e.target.dataset.i && run(+e.target.dataset.i);
$("#palette").onclick = e => e.target.id === "palette" && closePal();
addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); $("#palette").hidden ? openPal() : closePal(); }
  if (e.key === "Escape") closeModal();
  if ($("#palette").hidden) return;
  if (e.key === "Escape") closePal();
  if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); drawPal(); }
  if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); drawPal(); }
  if (e.key === "Enter") run(sel);
});
