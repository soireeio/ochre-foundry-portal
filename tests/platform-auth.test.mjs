import test from "node:test";
import assert from "node:assert/strict";
import { normalizeUsername, validatePassword, filterCatalogGames, filterLibraryEntitlements } from "../site/platform/platform-auth-core.mjs";

test("normalizes valid usernames and rejects malformed values",()=>{
 assert.equal(normalizeUsername("  Alp_07 "),"alp_07");
 assert.equal(normalizeUsername("a"),"");
 assert.equal(normalizeUsername("name.with.dot"),"");
 assert.equal(normalizeUsername("name with space"),"");
 assert.equal(normalizeUsername("admin"),"");
});
test("validates passwords by UTF-8 byte length",()=>{
 assert.equal(validatePassword("correct-horse-battery"),true);
 assert.equal(validatePassword("short"),false);
 assert.equal(validatePassword("ş".repeat(5)),false);
 assert.equal(validatePassword("ş".repeat(6)),true);
 assert.equal(validatePassword("a".repeat(73)),false);
});
test("filters catalogue by title, status and platform",()=>{
 const games=[{title:"Kokvara Oath",status:"development",platforms:["pc","android"]},{title:"Ashen Vale",status:"available",platforms:["pc"]},{title:"Old World",status:"archived",platforms:["android"]}];
 assert.deepEqual(filterCatalogGames(games,{query:"kok"}).map(g=>g.title),["Kokvara Oath"]);
 assert.deepEqual(filterCatalogGames(games,{status:"available"}).map(g=>g.title),["Ashen Vale"]);
 assert.deepEqual(filterCatalogGames(games,{platform:"android"}).map(g=>g.title),["Kokvara Oath","Old World"]);
});
test("only active entitlements appear in filtered library",()=>{
 const rows=[{game_id:"a",status:"active",platform:"steam"},{game_id:"b",status:"revoked",platform:"steam"},{game_id:"c",status:"active",platform:"google_play"}];
 assert.deepEqual(filterLibraryEntitlements(rows,"steam").map(x=>x.game_id),["a"]);
 assert.deepEqual(filterLibraryEntitlements(rows).map(x=>x.game_id),["a","c"]);
});
