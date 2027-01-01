import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");

test("Friends tab uses the requested compact heading and four segment pills", async () => {
  const html = await read("../site/account/index.html");
  const js = await read("../site/assets/ochre-id-redesign.js");
  assert.match(html, /id="friends-section"/);
  assert.match(html, /ochre-id-friends\.css\?v=20270101-friends-preview-1/);
  assert.match(html, /ochre-id\.js\?v=20270101-friends-preview-1/);
  for (const label of ["Tümü", "Mesajlar", "İstekler", "Davet Et"]) assert.ok(html.includes(label), "Missing segment: " + label);
  assert.doesNotMatch(html, /07 \/ OCHRE SOCIAL|Oyuncu arkadaşların\./);
  assert.match(js, /id-friends-count/);
  assert.match(js, /Ochre ID ile arkadaşlarını bul\./);
});

test("Friends presentation removes the obsolete active-now block and group headers", async () => {
  const js = await read("../site/assets/ochre-id-redesign.js");
  assert.doesNotMatch(js, /id-friends-active|AKTİF ŞİMDİ|id-friend-group-title/);
  assert.match(js, /friend-state/);
  assert.match(js, /total\s*\+\s*" friends"|total\s*\+\s*" arkadaş"/);
});

test("Friends-only stylesheet uses the requested Ochre palette, 20px gutters and sans typography", async () => {
  const css = await read("../site/assets/ochre-id-friends.css");
  for (const color of ["#101014", "#18181C", "#D9A441", "#EDEDEF", "#96969E"]) {
    assert.ok(css.toLowerCase().includes(color.toLowerCase()), "Missing Friends palette color " + color);
  }
  assert.match(css, /padding-inline:\s*20px/);
  assert.match(css, /system-ui/);
  assert.doesNotMatch(css, /Georgia|font:[^;]*Georgia/i);
});
