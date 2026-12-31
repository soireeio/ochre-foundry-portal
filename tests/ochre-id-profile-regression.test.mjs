import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("achievement showcase text receives the full content width", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.id-showcase-achievements \.id-showcase-content\s*\{[^}]*grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css, /\.id-profile-achievement-row\s*\{[^}]*grid-template-columns:32px minmax\(0,1fr\) auto/);
  assert.match(css, /\.id-profile-achievement-empty\s*\{[^}]*grid-column:1\/-1/);
});

test("recent activity empty state shows a deliberate, truthful data layout", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(js, /id-profile-activity-empty-preview/);
  assert.match(js, /id-profile-activity-empty-field/);
  assert.match(js, /Henüz oyun oturumu yok/);
  assert.match(css, /\.id-profile-activity-empty-preview\s*\{[^}]*grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
});

test("profile editor opens as a centered dialog instead of a bottom sheet", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const centeredRule = css.slice(css.lastIndexOf("#id-profile-edit-modal{"));
  const modalRule = centeredRule.slice(0, centeredRule.indexOf("}"));
  assert.match(modalRule, /align-items:center/);
  assert.match(modalRule, /padding:20px/);
  assert.match(css, /\.id-profile-edit-sheet\s*\{[^}]*border-radius:16px/);
});

test("MFA RLS checks verified factors through a private, scoped helper", async () => {
  const sql = await read("supabase/migrations/20261231190000_fix_mfa_rls_factor_access.sql");
  assert.match(sql, /CREATE SCHEMA IF NOT EXISTS private/i);
  assert.match(sql, /SECURITY DEFINER/i);
  assert.match(sql, /SET search_path = ''/i);
  assert.match(sql, /auth\.uid\(\)/i);
  assert.match(sql, /auth\.mfa_factors/i);
  assert.match(sql, /REVOKE ALL ON FUNCTION private\.user_has_verified_mfa_factor\(\) FROM PUBLIC, anon/i);
  assert.match(sql, /GRANT EXECUTE ON FUNCTION private\.user_has_verified_mfa_factor\(\) TO authenticated/i);
  for (const table of ["ochre_cloud_saves", "ochre_entitlements", "ochre_friends", "ochre_game_sessions", "ochre_platform_accounts", "ochre_profiles", "ochre_user_achievements", "veyrath_player_characters"]) {
    assert.match(sql, new RegExp("ALTER POLICY require_aal2_for_mfa_enabled_users ON public\\." + table, "i"));
  }
  assert.doesNotMatch(sql, /GRANT\s+SELECT\s+ON\s+auth\.mfa_factors/i);
});

test("profile bootstrap and display-name edits use narrow authenticated grants", async () => {
  const sql = await read("supabase/migrations/20261231190500_grant_profile_display_name_client_access.sql");
  assert.match(sql, /GRANT INSERT \(user_id\) ON TABLE public\.ochre_profiles TO authenticated/i);
  assert.match(sql, /GRANT UPDATE \(display_name\) ON TABLE public\.ochre_profiles TO authenticated/i);
  assert.doesNotMatch(sql, /GRANT\s+(INSERT|UPDATE)\s+ON TABLE public\.ochre_profiles/i);
});
