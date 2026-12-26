// @name Repeat
// @name:he חזרה
// @name:ru Повтор
// @name:ar تكرار
// @about Copies the selection in a line, a staircase or a spiral
// @about:he משכפל את הבחירה בקו, במדרגות או בספירלה
// @about:ru Копирует выделенное в ряд, лестницей или по спирали
// @about:ar ينسخ التحديد في خط أو درج أو حلزون
// @author SyncDeck
const T = syncdeck.text, need = T({ en: "Select something in the build first.", he: "קודם בוחרים משהו בבנייה.", ru: "Сначала выделите что-нибудь.", ar: "حدّد شيئًا في البناء أولًا." });
syncdeck.form({
  n: { label: T({ en: "Copies", he: "עותקים", ru: "Копий", ar: "النسخ" }), min: 1, max: 60, value: 6 },
  x: { label: "X", type: "number", step: .1, value: 4 },
  y: { label: "Y", type: "number", step: .1, value: 0 },
  z: { label: "Z", type: "number", step: .1, value: 0 },
  r: { label: T({ en: "Turn each copy", he: "סיבוב כל עותק", ru: "Поворот каждой копии", ar: "تدوير كل نسخة" }), type: "number", step: 5, value: 0 }
}, T({ en: "Repeat", he: "לשכפל", ru: "Повторить", ar: "كرّر" }), async (v) => {
  const list = await syncdeck.selection();
  if (!list.length) return syncdeck.toast(need);
  const cx = list.reduce((s, o) => s + o.x, 0) / list.length, cy = list.reduce((s, o) => s + o.y, 0) / list.length, out = [];
  let px = 0, py = 0;
  for (let i = 1; i <= v.n; i++) {
    const a = v.r * (i - 1) * Math.PI / 180, b = v.r * i * Math.PI / 180;
    px += v.x * Math.cos(a) - v.y * Math.sin(a); py += v.x * Math.sin(a) + v.y * Math.cos(a);
    for (const o of list) { const dx = o.x - cx, dy = o.y - cy; out.push({ ...o, id: undefined, x: cx + px + dx * Math.cos(b) - dy * Math.sin(b), y: cy + py + dx * Math.sin(b) + dy * Math.cos(b), z: o.z + v.z * i, turn: o.turn + v.r * i }); }
  }
  await syncdeck.add(out);
});
