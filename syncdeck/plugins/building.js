// @name Building generator
// @name:he מחולל מבנים
// @name:ru Генератор зданий
// @name:ar مولّد المباني
// @about A whole building from four sliders
// @about:he מבנה שלם מארבעה מחוונים
// @about:ru Целое здание за четыре ползунка
// @about:ar مبنى كامل بأربعة منزلقات
// @author SyncDeck
const T = syncdeck.text, fin = (await syncdeck.finishes()).map((f) => [f.id, f.name]);
syncdeck.form({
  w: { label: T({ en: "Width", he: "רוחב", ru: "Ширина", ar: "العرض" }), min: 1, max: 8, value: 3 },
  d: { label: T({ en: "Depth", he: "עומק", ru: "Глубина", ar: "العمق" }), min: 1, max: 8, value: 2 },
  n: { label: T({ en: "Floors", he: "קומות", ru: "Этажи", ar: "الطوابق" }), min: 1, max: 12, value: 3 },
  glass: { label: T({ en: "Windows, %", he: "חלונות, %", ru: "Окна, %", ar: "النوافذ، %" }), min: 0, max: 100, step: 5, value: 60 },
  wall: { label: T({ en: "Walls", he: "קירות", ru: "Стены", ar: "الجدران" }), options: fin },
  floor: { label: T({ en: "Floor", he: "רצפה", ru: "Пол", ar: "الأرضية" }), options: fin },
  front: { label: T({ en: "Glass front", he: "חזית זכוכית", ru: "Стеклянный фасад", ar: "واجهة زجاجية" }), type: "checkbox", value: false }
}, T({ en: "Build it", he: "לבנות", ru: "Построить", ar: "ابنِ" }), async (v) => {
  const { x: ox, y: oy, z: oz } = await syncdeck.focus(), out = [], put = (piece, x, y, z, turn = 0, finish = "") => out.push({ piece, finish, x: ox + x, y: oy + y, z: oz + z, turn });
  const W = v.w * 4, D = v.d * 4, X = (i) => -W / 2 + 2 + i * 4, Y = (j) => -D / 2 + 2 + j * 4, hole = (k) => (k % 2 ? 0 : v.w - 1), side = () => (Math.random() * 100 < v.glass ? "wall_window" : "wall4"), mid = Math.floor((v.w - 1) / 2);
  for (let k = 0; k <= v.n; k++) {
    const z = k * 3.4, top = k === v.n;
    for (let i = 0; i < v.w; i++) for (let j = 0; j < v.d; j++) if (!k || top || i !== hole(k - 1) || j !== v.d - 1) put("floor4", X(i), Y(j), z, 0, v.floor);
    if (top) { for (let i = 0; i < v.w; i++) for (const s of [-1, 1]) put("parapet", X(i), s * D / 2, z, 0, v.wall); for (let j = 0; j < v.d; j++) for (const s of [-1, 1]) put("parapet", s * W / 2, Y(j), z, 90, v.wall); break; }
    for (let i = 0; i < v.w; i++) {
      const door = !k && i === mid;
      put(door ? "wall_door" : v.front ? "wall_glass" : side(), X(i), -D / 2, z, 0, v.wall);
      if (door) put("door", X(i), -D / 2, z, 0, "wood");
      put(side(), X(i), D / 2, z, 180, v.wall);
      put("ceiling", X(i), Y(0), z + 3.2);
    }
    for (let j = 0; j < v.d; j++) for (const s of [-1, 1]) put(side(), s * W / 2, Y(j), z, s * 90, v.wall);
    for (const a of [-1, 1]) for (const b of [-1, 1]) put("pillar", a * W / 2, b * D / 2, z, 0, v.wall);
    if (k < v.n - 1) put("stairs", X(hole(k)), Y(v.d - 1), z, 180, "concrete");
  }
  await syncdeck.add(out);
});
