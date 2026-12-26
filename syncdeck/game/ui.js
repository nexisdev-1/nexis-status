const $ = (id) => document.getElementById(id), post = (name, data = {}) => fetch(`https://${GetParentResourceName()}/${name}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
const T = DATA.text, order = Object.keys(DATA.pieces), rtl = ["he", "ar"].includes(DATA.lang);
let cat = "walls", finish = "concrete", snap = 2, held = null, timer;
document.documentElement.dir = rtl ? "rtl" : "ltr";
$("find").placeholder = T.find;
$("leave").textContent = T.leave;
const nameOf = (id) => (id[0] === "@" ? id.slice(1) : DATA.pieces[id].name);
function draw() {
  const q = $("find").value.trim().toLowerCase(), list = order.filter((id) => (q ? (DATA.pieces[id].name + " " + id).toLowerCase().includes(q) : DATA.pieces[id].cat === cat));
  $("cats").replaceChildren(...Object.entries(DATA.cats).map(([k, n]) => { const b = document.createElement("button"); b.textContent = n; b.className = !q && k === cat ? "on" : ""; b.onclick = () => { cat = k; $("find").value = ""; draw(); }; return b; }));
  $("finishes").replaceChildren(...DATA.finishes.map((f) => { const b = document.createElement("button"); b.style.backgroundImage = `url(tex/${f}.jpg)`; b.className = f === finish ? "on" : ""; b.title = DATA.finishNames[f]; b.onclick = () => { finish = f; post("finish", { finish }); draw(); }; return b; }));
  const cards = list.map((id) => { const n = order.indexOf(id), b = document.createElement("button"), i = document.createElement("i"); i.style.backgroundPosition = `-${(n % 10) * 80}px -${Math.floor(n / 10) * 80}px`; b.append(i, DATA.pieces[id].name); b.onclick = () => post("pick", { id, finish }); return b; });
  if (q.length > 1) { const words = q.split(/[\s_]+/), hits = []; for (const p of DATA.props) if (words.every((w) => p.includes(w)) && hits.push(p) > 119) break; for (const p of hits) { const b = document.createElement("button"); b.className = "prop"; b.textContent = p; b.onclick = () => post("pick", { id: "@" + p, finish }); cards.push(b); } }
  $("grid").replaceChildren(...cards);
}
const hud = () => { $("now").textContent = held ? nameOf(held) : ""; $("keys").textContent = `${held ? T.keysHeld : T.keysFree}  ·  ${T["snap" + snap]}`; };
$("find").oninput = draw;
$("close").onclick = () => post("close");
$("leave").onclick = () => post("leave");
addEventListener("keydown", (e) => { if (e.key === "Escape" || (e.code === "KeyQ" && document.activeElement !== $("find"))) post("close"); });
addEventListener("message", ({ data: m }) => {
  if ("build" in m) { $("hud").hidden = !m.build; if (!m.build) $("menu").hidden = true; }
  if ("snap" in m) snap = m.snap;
  if ("finish" in m) finish = m.finish;
  if ("held" in m) held = m.held || null;
  if ("menu" in m) { $("menu").hidden = !m.menu; $("hud").style.visibility = m.menu ? "hidden" : ""; if (m.menu) draw(); }
  if ("aim" in m) { $("aim").textContent = m.aim || ""; return; }
  if (m.note) { $("now").textContent = T[m.note]; clearTimeout(timer); timer = setTimeout(hud, 2500); return; }
  hud();
});
