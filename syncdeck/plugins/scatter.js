// @name Scatter
// @name:he פיזור
// @name:ru Россыпь
// @name:ar نثر
// @about Trees, crates or anything else, spread at random
// @about:he עצים, ארגזים או כל דבר אחר בפיזור אקראי
// @about:ru Деревья, ящики и что угодно в случайном порядке
// @about:ar أشجار أو صناديق أو أي شيء آخر بشكل عشوائي
// @author SyncDeck
const T = syncdeck.text, all = await syncdeck.pieces();
const form = syncdeck.form({
  piece: { label: T({ en: "Piece", he: "חלק", ru: "Деталь", ar: "القطعة" }), options: all.map((p) => [p.id, p.name]) },
  n: { label: T({ en: "How many", he: "כמה", ru: "Сколько", ar: "العدد" }), min: 1, max: 150, value: 20 },
  r: { label: T({ en: "Radius, m", he: "רדיוס, מ׳", ru: "Радиус, м", ar: "نصف القطر، م" }), min: 2, max: 80, value: 20 },
  gap: { label: T({ en: "Space between, m", he: "מרווח, מ׳", ru: "Промежуток, м", ar: "المسافة، م" }), min: 0, max: 10, value: 3 }
}, T({ en: "Scatter", he: "לפזר", ru: "Разбросать", ar: "انثر" }), async (v) => {
  const c = await syncdeck.focus(), out = [];
  for (let k = 0; k < v.n * 40 && out.length < v.n; k++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * v.r, x = c.x + Math.cos(a) * d, y = c.y + Math.sin(a) * d; if (out.every((o) => Math.hypot(o.x - x, o.y - y) >= v.gap)) out.push({ piece: v.piece, x, y, z: c.z, turn: Math.floor(Math.random() * 360) }); }
  await syncdeck.add(out);
});
form.piece.value = "tree";
