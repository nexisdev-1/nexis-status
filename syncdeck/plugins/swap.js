// @name Swap and count
// @name:he החלפה וספירה
// @name:ru Замена и подсчёт
// @name:ar استبدال وعدّ
// @about Changes a material or piece everywhere, and shows what the build uses
// @about:he מחליף חומר או חלק בכל מקום, ומראה ממה הבנייה מורכבת
// @about:ru Меняет материал или деталь везде и показывает состав
// @about:ar يغيّر خامة أو قطعة في كل مكان ويعرض مكونات البناء
// @author SyncDeck
const T = syncdeck.text, fin = (await syncdeck.finishes()).map((f) => [f.id, f.name]), all = await syncdeck.pieces(), names = Object.fromEntries(all.map((p) => [p.id, p.name])), list = all.map((p) => [p.id, p.name]);
const from = T({ en: "From", he: "מ", ru: "Из", ar: "من" }), to = T({ en: "To", he: "אל", ru: "В", ar: "إلى" }), go = T({ en: "Swap", he: "להחליף", ru: "Заменить", ar: "استبدل" });
const pair = (o) => ({ a: { label: from, options: o }, b: { label: to, options: o } });
syncdeck.form(pair(fin), go, async (v) => syncdeck.update((await syncdeck.objects()).filter((o) => o.finish === v.a).map((o) => ({ id: o.id, finish: v.b }))));
syncdeck.form(pair(list), go, async (v) => syncdeck.update((await syncdeck.objects()).filter((o) => o.piece === v.a).map((o) => ({ id: o.id, piece: v.b }))));
const box = document.createElement("div"); document.body.append(box);
const count = async () => { const n = {}; for (const o of await syncdeck.objects()) n[o.piece] = (n[o.piece] || 0) + 1; box.replaceChildren(...Object.entries(n).sort((a, b) => b[1] - a[1]).map(([k, c]) => { const p = document.createElement("p"); p.textContent = `${c} × ${names[k] || k}`; return p; })); };
syncdeck.on("change", count); count();
