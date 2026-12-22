/* Clickable prototype engine. Reads window.PROTO (states.js): one image per state,
   pressable regions that move between states, Back / Start over, keyboard, scaling. */
(function () {
  "use strict";
  var P = window.PROTO, stage = document.getElementById("stage"), canvas = document.getElementById("canvas");
  var shot = canvas.querySelector("img.shot"), hots = document.getElementById("hots"), custom = document.getElementById("custom");
  var say = document.getElementById("say"), backBtn = document.getElementById("back"), resetBtn = document.getElementById("reset");
  var skipBtn = document.getElementById("skip"), skip = P.skip || null;
  if (skipBtn && skip) skipBtn.textContent = skip.label;
  var history = [], current = null, timer = null;

  // the next control to press carries a small tag, so the reader sees the screen can be used
  var touch = window.matchMedia && window.matchMedia("(hover: none)").matches;
  function addTag(b, h) {
    var t = document.createElement("span"), i = document.createElement("i");
    t.className = "tag" + (h.y < 64 ? " tag--below" : "") + (h.x + h.w / 2 < 70 ? " tag--l" : h.x + h.w / 2 > P.w - 70 ? " tag--r" : "");
    t.setAttribute("aria-hidden", "true"); i.textContent = touch ? "Tap" : "Click";
    t.appendChild(i); b.appendChild(t);
  }
  // a screen with no single next step shows everything pressable for a moment as it opens
  var flashT = null;
  function flash() { canvas.classList.add("hint"); clearTimeout(flashT); flashT = setTimeout(function () { canvas.classList.remove("hint"); }, 1400); }
  canvas.style.width = P.w + "px"; canvas.style.height = P.h + "px";
  if (P.phone) document.body.classList.add("phone");
  // inside a page the frame around the prototype carries Back and Start over
  var embed = /[?&]embed=1(&|$)/.test(location.search);
  if (embed) document.documentElement.classList.add("embed");

  function fit() {
    var s = Math.min(window.innerWidth / P.w, window.innerHeight / P.h);
    if (!isFinite(s) || s <= 0) s = 1;
    canvas.style.transform = "scale(" + s + ")"; canvas.style.setProperty("--s", s);
    stage.style.width = Math.round(P.w * s) + "px"; stage.style.height = Math.round(P.h * s) + "px";
  }
  window.addEventListener("resize", fit); fit();
  try { window.parent.postMessage({ type: "proto-size", name: P.name, width: P.w, height: P.h }, "*"); } catch (e) {}

  // load ahead only what the current screen can lead to, not every screen at once
  var loaded = {};
  function preload(id) { var st = P.states[id]; if (st && st.img && !loaded[id]) { loaded[id] = 1; var i = new Image(); i.src = st.img; } }
  function ahead(st) { (st.hots || []).forEach(function (h) { if (h.to) preload(h.to); }); if (st.auto) { preload(st.auto.to); var n = P.states[st.auto.to]; if (n && n.auto) preload(n.auto.to); } }

  function show(id, push) {
    var st = P.states[id]; if (!st) return;
    if (timer) { clearTimeout(timer); timer = null; }
    if (push && current) history.push(current);
    current = id; window.PROTO_STATE = id;
    // a state the product moves through by itself: wait as it does, then carry on (a press skips the wait)
    if (st.auto) timer = setTimeout(function () { timer = null; show(st.auto.to, false); }, st.auto.ms);
    if (st.img) { shot.hidden = false; shot.src = st.img; shot.alt = st.alt || ""; } else { shot.hidden = true; }
    custom.innerHTML = st.html || ""; loaded[id] = 1; ahead(st);
    hots.innerHTML = "";
    (st.hots || []).forEach(function (h, n) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "hot" + (h.next ? " next" : "");
      b.style.left = h.x + "px"; b.style.top = h.y + "px"; b.style.width = h.w + "px"; b.style.height = h.h + "px";
      if (h.r != null) b.style.borderRadius = h.r + "px";
      b.setAttribute("aria-label", h.label);
      b.addEventListener("click", function (e) { e.stopPropagation(); canvas.classList.add("used"); if (h.back) back(); else show(h.to, true); });
      if (h.next) addTag(b, h);
      hots.appendChild(b);
    });
    if ((st.hots || []).length && !(st.hots || []).some(function (h) { return h.next; })) flash();
    say.textContent = st.say || "";
    backBtn.disabled = history.length === 0;
    resetBtn.disabled = id === P.start && history.length === 0;
    // a lead-in can be skipped: the chip (or the page's own frame, when embedded) offers it while the lead-in is on screen
    var canSkip = !!skip && skip.from.indexOf(id) !== -1;
    if (skipBtn) skipBtn.hidden = !canSkip;
    try { window.parent.postMessage({ type: "proto-state", name: P.name, state: id, say: st.say || "", embed: embed, canBack: !backBtn.disabled, canReset: !resetBtn.disabled, trail: history.slice(), canSkip: canSkip, skipLabel: skip ? skip.label : "" }, "*"); } catch (e) {}
  }
  function back() { if (!history.length) return; var id = history.pop(); show(id, false); }
  function reset() { history = []; canvas.classList.remove("used"); show(P.start, false); }

  function go(id) { if (P.states[id] && id !== current) { canvas.classList.add("used"); show(id, true); } }
  function doSkip() { if (skip && skip.from.indexOf(current) !== -1) go(skip.to); }
  if (skipBtn) skipBtn.addEventListener("click", function (e) { e.stopPropagation(); doSkip(); });
  backBtn.addEventListener("click", function (e) { e.stopPropagation(); back(); });
  resetBtn.addEventListener("click", function (e) { e.stopPropagation(); reset(); });
  // pressing a part of the screen that is not live shows what is
  canvas.addEventListener("click", function () {
    var st = P.states[current] || {};
    if (st.auto) { show(st.auto.to, false); return; }
    canvas.classList.add("hint"); setTimeout(function () { canvas.classList.remove("hint"); }, 700);
  });
  document.addEventListener("keydown", function (e) {
    var st = P.states[current] || {}, keys = st.keys || {};
    var combo = ((e.metaKey || e.ctrlKey) ? "mod+" : "") + e.key;
    if (keys[combo]) { e.preventDefault(); canvas.classList.add("used"); show(keys[combo], true); return; }
    if (e.key === "Escape" && history.length) { e.preventDefault(); back(); }
  });
  window.addEventListener("message", function (e) {
    var d = e.data || {};
    if (d.type === "proto-back") back(); else if (d.type === "proto-reset") reset();
    // the page hands over where the reader is (opening or closing full screen)
    else if (d.type === "proto-sync" && P.states[d.state]) { history = (d.trail || []).filter(function (k) { return P.states[k]; }); if (d.state !== P.start || history.length) canvas.classList.add("used"); show(d.state, false); }
    else if (d.type === "proto-skip") doSkip(); else if (d.type === "proto-goto") go(d.state);
  });
  // ?state=<id> opens on that state; Start over still returns to the first screen
  var m = /[?&]state=([\w-]+)/.exec(location.search);
  show(m && P.states[m[1]] ? m[1] : P.start, false);
})();
