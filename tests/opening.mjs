import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = f => fs.readFileSync(new URL("../public/" + f, import.meta.url), "utf8");
const store = new Map();
const sessionStorage = { getItem: k => store.get(k), setItem: (k,v) => store.set(k,v) };
const before = "2027-01-14T22:59:59Z";
const today = "2027-01-14T23:00:00Z";
const after = "2027-01-15T23:00:00Z";
function visit(instant, search = "", hash = "") {
  const handlers = {}, label = {};
  const dialog = {
    open:false, showModal(){ this.open = true; },
    close(){ this.open = false; (handlers.close || []).forEach(fn => fn()); },
    addEventListener(k,fn){ (handlers[k] ??= []).push(fn); },
    querySelector:s => s === "[data-opening-label]" ? label : null
  };
  const element = {addEventListener(){}, style:{}, classList:{add(){}, toggle(){}}, getAttribute(){return "";}};
  const document = {...element, body:element, documentElement:element,
    querySelectorAll:s => s === "dialog" ? [dialog] : [],
    querySelector:s => s === "#opening" ? dialog : [".site-header",".nav-toggle"].includes(s) ? element : null};
  const ctx=vm.createContext({
    document, window:{...element,removeEventListener(){}}, sessionStorage, location:{hash,search},URLSearchParams,
    Date:class extends Date { constructor(...args){ super(...(args.length ? args : [instant])); } },
    setInterval(){},clearInterval(){}, console
  });
  vm.runInContext(read("assets/js/menu-data.js"),ctx);
  vm.runInContext(read("assets/js/app.js"),ctx);
  const open=dialog.open;
  if (open) {
    assert.equal(document.body.style.overflow,"hidden");
    dialog.close();
    assert.equal(document.body.style.overflow,"");
  }
  return open ? label.textContent : null;
}
assert.match(read("index.html"), /datetime="2027-01-15"[\s\S]*15\. Januar[\s\S]*2027/);
assert.match(read("speisekarte/pizza.html"), /class="opening-action" href="\.\.\/speisekarte\/index.html"/);
for (const file of ["impressum","bestellen","datenschutz","widerruf","allergene"])
  assert(!read(file+".html").includes('id="opening"'));
assert.equal(visit(before,"","#warenkorb"),null);
assert.equal(visit(before),"Neueröffnung");
assert.equal(visit(before),null);
assert.equal(visit(before,"?demo=1&eroeffnung=1"),"Neueröffnung");
assert.equal(visit(today),"Heute ist Neueröffnung!");
assert.equal(visit(today),null);
assert.equal(visit(after,"?demo=1&eroeffnung=1"),null);
console.log("Eröffnung: Termine in Europe/Berlin, Wiederholung, Dialog und Navigation geprüft.");
