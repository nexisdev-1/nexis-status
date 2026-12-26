// @name 3D letters
// @name:he אותיות תלת מימד
// @name:ru 3D-буквы
// @name:ar حروف ثلاثية الأبعاد
// @about Writes your server name out of crates
// @about:he כותב את שם השרת שלך מארגזים
// @about:ru Пишет имя сервера из ящиков
// @about:ar يكتب اسم خادمك من الصناديق
// @author SyncDeck
const T = syncdeck.text, fin = (await syncdeck.finishes()).map((f) => [f.id, f.name]);
const form = syncdeck.form({ text: { label: T({ en: "Text, any language", he: "טקסט, בכל שפה", ru: "Текст на любом языке", ar: "النص بأي لغة" }), type: "text", value: "FIVEM" }, high: { label: T({ en: "Rows", he: "שורות", ru: "Рядов", ar: "الصفوف" }), min: 7, max: 14, value: 9 }, finish: { label: T({ en: "Material", he: "חומר", ru: "Материал", ar: "الخامة" }), options: fin } },
  T({ en: "Write", he: "לכתוב", ru: "Написать", ar: "اكتب" }), async (v) => {
    const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true }), k = v.high * 1.35, font = `900 ${k}px Arial, sans-serif`;
    g.font = font; c.width = Math.min(120, Math.ceil(g.measureText(v.text).width) + 4); c.height = Math.ceil(k * 1.3);
    g.font = font; g.textBaseline = "alphabetic"; g.fillText(v.text, 2, k);
    const d = g.getImageData(0, 0, c.width, c.height).data, at = await syncdeck.focus(), out = [];
    let low = 0; for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 120) low = Math.max(low, y);
    for (let y = 0; y <= low; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 120) out.push({ piece: "crate", finish: v.finish, x: at.x + (x - c.width / 2) * 1.2, y: at.y, z: at.z + (low - y) * 1.2, turn: 0 });
    if (out.length > 900) return syncdeck.toast(T({ en: "Try a shorter text.", he: "עדיף טקסט קצר יותר.", ru: "Возьмите текст короче.", ar: "جرّب نصًا أقصر." }));
    await syncdeck.add(out);
  });
form.finish.value = "black";
