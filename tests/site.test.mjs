import test from "node:test";
import {runInNewContext} from "node:vm";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {dirname,join} from "node:path";
const root=join(dirname(fileURLToPath(import.meta.url)),"..");
const read=name=>readFileSync(join(root,name),"utf8");
test("site exposes navigable sections",()=>{
 const html=read("index.html");
 for(const id of ["main","work","about","process","themeToggle","projectSearch","projectCategory"]) {
   assert.ok(html.includes('id="'+id+'"'),"Missing "+id);
 }
});
test("responsive and accessible styling",()=>{
 const css=read("style.css");
 assert.match(css, /prefers-reduced-motion/);
 assert.match(css, /:focus-visible/);
 assert.match(css, /@media\(max-width:720px\)/);
});
const {projects, filter} = runInNewContext(
  read("projects.js") + "\n({projects: PROJECTS, filter: filterProjects})"
);
test("all 15 project records have unique canonical repository links and usable categories",()=>{
  const expected = new Set(["ForgeBridge", "ReproDeck", "ReproShot", "RouteWitness", "SpecWatt", "dordoi-cinema", "iot-smart-greenhouse-cs224-2026", "niri-pip", "niri-workbench", "niri-zones", "smart-campus-ai-cs224-2026", "smart-security-desk", "smart-support-hub", "specwatt-experience", "student-portfolio"]);
  for(const project of projects) {
    assert.ok(expected.delete(project.name), project.name);
    assert.equal(project.url, "https://github.com/t1ktakdev/" + project.name);
    assert.ok(read("index.html").includes('value="' + project.category + '"'));
  }
  assert.equal(expected.size, 0);
});
test("combine words in any order, handle Russian aliases and honor category",()=>{
  assert.equal(filter("  wayland   RUST ", "desktop").length,3);
  assert.equal(filter("ДАТЧИКИ теплица", "all")[0].name,"iot-smart-greenhouse-cs224-2026");
  assert.equal(filter("кино", "desktop").length,0);
  assert.equal(filter("  ", "all").length,15);
  assert.equal(filter("ReproShot", "all").length,1);
});
test("privacy-sensitive files are excluded",()=>{
 const ignore=read(".gitignore");
 for(const pattern of [".env","*.docx","*.pdf","node_modules/"])assert.ok(ignore.includes(pattern));
});
