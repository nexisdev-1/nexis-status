// @name Mirror and circle
// @name:he שיקוף ומעגל
// @name:ru Зеркало и круг
// @name:ar انعكاس ودائرة
// @about Mirrors the selection, or spreads it around a circle
// @about:he משקף את הבחירה או מפזר אותה סביב מעגל
// @about:ru Отражает выделенное или расставляет по кругу
// @about:ar يعكس التحديد أو يوزعه حول دائرة
// @author SyncDeck
const T = syncdeck.text, need = T({ en: "Select something in the build first.", he: "קודם בוחרים משהו בבנייה.", ru: "Сначала выделите что-нибудь.", ar: "حدّد شيئًا في البناء أولًا." });
const pick = async (fn) => { const l = await syncdeck.selection(); return l.length ? syncdeck.add(fn(l).map((o) => ({ ...o, id: undefined }))) : syncdeck.toast(need); };
syncdeck.form({ axis: { label: T({ en: "Mirror across", he: "שיקוף לפי", ru: "Отразить по", ar: "العكس حول" }), options: [["x", "X"], ["y", "Y"]] }, at: { label: T({ en: "Mirror line", he: "קו השיקוף", ru: "Линия отражения", ar: "خط الانعكاس" }), type: "number", step: 1, value: 0 } },
  T({ en: "Mirror", he: "לשקף", ru: "Отразить", ar: "اعكس" }), (v) => pick((l) => l.map((o) => (v.axis === "x" ? { ...o, x: 2 * v.at - o.x, turn: -o.turn } : { ...o, y: 2 * v.at - o.y, turn: 180 - o.turn }))));
syncdeck.form({ n: { label: T({ en: "How many", he: "כמה", ru: "Сколько", ar: "العدد" }), min: 2, max: 48, value: 8 }, r: { label: T({ en: "Radius, m", he: "רדיוס, מ׳", ru: "Радиус, м", ar: "نصف القطر، م" }), min: 1, max: 40, value: 10 } },
  T({ en: "Circle", he: "למעגל", ru: "По кругу", ar: "دائرة" }), (v) => pick((l) => Array.from({ length: v.n }, (_, i) => i * 360 / v.n).flatMap((d) => l.map((o) => ({ ...o, x: l[0].x + Math.cos(d * Math.PI / 180) * v.r + o.x - l[0].x, y: l[0].y + Math.sin(d * Math.PI / 180) * v.r + o.y - l[0].y, turn: d + 90 + o.turn - l[0].turn })))));
