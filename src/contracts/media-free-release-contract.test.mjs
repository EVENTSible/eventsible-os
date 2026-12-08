import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { APPROVED_PUBLIC_ASSETS } from "../../scripts/approved-public-assets.mjs";
import { spawnSync } from "node:child_process";

test("provider builds reject raw source and contaminated media-free input", () => {
  const root=process.cwd(), fixture=fs.mkdtempSync(path.join(root,".release-guard-test-"));
  const script=path.join(root,"scripts/check-release-input.mjs");
  const check=(env)=>spawnSync(process.execPath,[script],{cwd:fixture,env:{...process.env,...env},encoding:"utf8"}).status;
  try {
    fs.writeFileSync(path.join(fixture,"package.json"),JSON.stringify({name:"eventsible-release-test"}));
    assert.notEqual(check({NETLIFY:"true"}),0);
    assert.notEqual(check({NETLIFY:"",VERCEL_ENV:"production"}),0);
    assert.notEqual(check({NETLIFY:"",VERCEL_ENV:"preview"}),0);
    fs.writeFileSync(path.join(fixture,"media-free-release.json"),JSON.stringify({version:1,packageName:"eventsible-release-test",approvedPublicAssets:Object.entries(APPROVED_PUBLIC_ASSETS).map(([path,sha256])=>({path,sha256}))}));
    for (const file of Object.keys(APPROVED_PUBLIC_ASSETS)) { fs.mkdirSync(path.dirname(path.join(fixture,file)),{recursive:true}); fs.copyFileSync(path.join(root,file),path.join(fixture,file)); }
    fs.writeFileSync(path.join(fixture,"public/illustration.svg"),'<svg xmlns="http://www.w3.org/2000/svg"/>');
    assert.equal(check({NETLIFY:"true"}),0);
    assert.equal(check({NETLIFY:"",VERCEL_ENV:"preview"}),0);
    fs.appendFileSync(path.join(fixture,"public/media/real/eventsible-team.jpg"),"altered");
    assert.notEqual(check({NETLIFY:"true"}),0);
    fs.copyFileSync(path.join(root,"public/media/real/eventsible-team.jpg"),path.join(fixture,"public/media/real/eventsible-team.jpg"));
    fs.writeFileSync(path.join(fixture,"public/unapproved.jpg"),"synthetic contaminated fixture");
    assert.notEqual(check({NETLIFY:"true"}),0);
  } finally {
    assert.ok(fixture.startsWith(root+path.sep+".release-guard-test-"));
    fs.rmSync(fixture,{recursive:true});
  }
});

test("preparation keeps exact reviewed assets, drops unknown media and excludes environment input", () => {
  const root = process.cwd(), fixture = fs.mkdtempSync(path.join(root, ".release-preparation-test-"));
  const run = (cmd, args) => {
    const result = spawnSync(cmd, args, { cwd: fixture, encoding: "utf8", env: { ...process.env, VERCEL_ENV: "", NETLIFY: "" } });
    assert.equal(result.status, 0, result.stderr);
  };
  try {
    fs.mkdirSync(path.join(fixture, "scripts"));
    for (const file of ["prepare-media-free-release.mjs", "check-release-input.mjs", "approved-public-assets.mjs"]) {
      fs.copyFileSync(path.join(root, "scripts", file), path.join(fixture, "scripts", file));
    }
    for (const file of Object.keys(APPROVED_PUBLIC_ASSETS)) {
      fs.mkdirSync(path.dirname(path.join(fixture, file)), { recursive: true });
      fs.copyFileSync(path.join(root, file), path.join(fixture, file));
    }
    fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({ name: "eventsible-release-test" }));
    fs.writeFileSync(path.join(fixture, ".env"), "SYNTHETIC_TEST_ONLY=not-a-credential");
    fs.writeFileSync(path.join(fixture, "public/unreviewed.jpg"), "unreviewed fixture");
    run("git", ["init", "-q"]);
    run("git", ["add", "."]);
    run("git", ["-c", "user.name=Release fixture", "-c", "user.email=fixture@example.invalid", "commit", "-qm", "Synthetic fixture"]);
    run(process.execPath, ["scripts/prepare-media-free-release.mjs"]);
    const prepared = path.join(fixture, ".media-free-release");
    assert.equal(fs.existsSync(path.join(prepared, ".env")), false);
    assert.equal(fs.existsSync(path.join(prepared, "public/unreviewed.jpg")), false);
    for (const file of Object.keys(APPROVED_PUBLIC_ASSETS)) {
      assert.deepEqual(fs.readFileSync(path.join(prepared, file)), fs.readFileSync(path.join(root, file)));
    }
    assert.equal(spawnSync(process.execPath, ["scripts/check-release-input.mjs"], {
      cwd: prepared, encoding: "utf8", env: { ...process.env, VERCEL_ENV: "preview" },
    }).status, 0);
  } finally {
    assert.ok(fixture.startsWith(root + path.sep + ".release-preparation-test-"));
    fs.rmSync(fixture, { recursive: true });
  }
});
