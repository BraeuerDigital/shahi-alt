import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {webcrypto,createHash} from 'node:crypto';
const read = f=>fs.readFileSync(new URL('../public/assets/js/'+f,import.meta.url),'utf8');
const menu=read('menu-data.js'), app=read('app.js');
const storage=()=>{ const m=new Map(); return {setItem:(k,v)=>m.set(k,v),getItem:k=>m.get(k),removeItem:k=>m.delete(k)}; };
const localStorage=storage(),sessionStorage=storage();
function init(search, presentation=true) {
  const el={addEventListener(){},classList:{add(){},toggle(){}},getAttribute(){return ""}};
  const document={...el,body:el,documentElement:el,querySelectorAll:()=>[],querySelector:s=>[".site-header",".nav-toggle"].includes(s)?el:null};
  const ctx=vm.createContext({window:{...el,crypto:webcrypto},document,console,setInterval(){},localStorage,sessionStorage,location:{search},URLSearchParams});
  vm.runInContext(menu,ctx);
  if (!presentation) ctx.window.SHAHI_DATA.operation.presentation=false;
  vm.runInContext(app.replace(/\}\)\(\);\s*$/, 'window.test={items,cart,GROUPS,lineCalc,sanitizeSel,selValid,addToCart,replaceLine,totals,modeAvailable,waUrl,DEMO,places,matchingPlaces,requestNote,zones,selectPlace: (p)=>{linesEl=true;F.place={value:p};document.querySelector=s=>s==="[data-mode]:checked"?{value:"Lieferung"}:null;return totals();},dishHtml,selectionSum};})();'),ctx);
  return {...ctx.window.test, data:ctx.window.SHAHI_DATA};
}
const normal=init('',false);
assert(!normal.modeAvailable('Abholung'));
assert(!normal.items.some(i=>i.groups.includes('ueberb-extra')));
const demo=init('');
assert(demo.modeAvailable('Lieferung') && demo.modeAvailable('Abholung'));
assert.equal(demo.waUrl('Demo'),'');
const {items,data,GROUPS:G}=demo;
assert.equal(items.length,166);
assert.equal(data.categories.length,16);
const priceHash=createHash('sha256').update(JSON.stringify([data.items.map(i=>[i.id,i.nr,i.prices,i.pfand]),data.delivery.zones.map(z=>[z.id,z.minOrder,z.fee]),data.hours])).digest('hex');
assert.equal(priceHash,"26b0de84f80a60abac9cf2a0b2f060277938f49cec9110f69296d46d05e721f4", "Shahi-Preise, Pfand oder Liefer- und Öffnungszeiten weichen vom Ausgangsstand ab");
const get=nr=>items.find(i=>i.nr===nr);
function calc(nr,sel={},v=0,qty=1){
  const it=get(nr), clean=demo.sanitizeSel(it,sel,v);
  assert(demo.selValid(it,clean,v),nr);
  const c=demo.lineCalc({_id:it._id,sel:clean,v,qty});
  assert.equal(c.unit, it.prices[v].price+demo.selectionSum(it,clean));
  return c;
}
let variants=0;
for(const it of items){
  assert(demo.dishHtml(it,false).includes(it._id));
  for (const [v,p] of it.prices.entries()){
    variants++;
    const sel={};
    for(const id of it.groups){
      const g=G[id];
      if(g.type==='one')sel[id]=[0];
      if(g.totalByVariant)sel[id]=Array(g.totalByVariant[v]).fill(0);
    }
    const clean=demo.sanitizeSel(it,sel,v);
    assert(demo.selValid(it,clean,v));
    assert.equal(demo.lineCalc({_id:it._id,v,sel:clean,qty:1}).total,p.price,it._id);
  }
}
assert.equal(items.filter(i=>i.category==='burger'&&i.groups.includes('dips')).length,17);
assert(!G['burger-vegetarisch'].options.some(o=>o.name.includes('Fleisch')));
assert.equal(calc('20',{'burger-beilage':[1],'burger-extras':[3],dips:[7]}).unit,1050);
assert.equal(calc('116').unit,990);
assert.equal(calc('97',{'ueberb-extra':[0]}).unit,1350);
assert.equal(calc('139',{'nudel-sorte':[1],'nudel-ueberbacken':[0]}).unit,1140);
assert.equal(calc('136').details[0].t,'Keine zusätzlichen Beläge');
assert.equal(calc('136',{'partypizza-belaege':[1,2,3,4,5]}).details[0].t.split(', ').length,4);
assert.equal(calc('90',{'doener-sosse':[0],'doener-extra-im':[2]}).unit,700);
const sauces={'doener-sosse':[0,1],'doener-extra-im':[2,2],'doener-becher':[5,5]};
const doner=calc('90',sauces);
assert.equal(doner.unit,1060);
assert.equal(doner.details.map(d=>d.k).join('|'),'Soße im Döner|EXTRA IM DÖNER|SEPARAT IM BECHER');
assert(!get('96').groups.includes('doener-extra-im'));
const plate={'platte-burger':[0,0,1,1],'platte-beilage':[1],'platte-sossen':[1,1,2,3],'dips-extra':[7,7]};
assert(!demo.selValid(get('71'),{'platte-burger':[0]},0));
assert.equal(calc('71',plate,1).unit,4990);
assert.equal(calc('71',plate,0).unit,3590);
assert.equal(calc('73',{'platte-beilage':[0],'menue-burger':[1],'menue-getraenk':[3]}).unit,1850);
assert.equal(G['menue-getraenk'].options.length,8);
demo.addToCart(get('71'),1,plate,1,'');
demo.addToCart(get('90'),0,sauces,2,'');
const restored=init('');
assert.equal(restored.totals().grand,7110);
assert.equal(restored.cart[0].sel['platte-sossen'].join(), '1,1,2,3');
restored.replaceLine(restored.cart[0],0,plate,1,'');
assert.equal(restored.totals().grand,5710);
assert.equal(init('',false).cart.length,0);
assert(init('?demo=0').DEMO);
assert.equal(localStorage.getItem('shahi-demo-cart-v2'),undefined);
assert.equal(demo.places.length,114);
assert.equal(new Set(demo.places.map(p=>p.name)).size,114);
assert.equal(demo.matchingPlaces('Rissegg')[0].name,'Rißegg');
assert.equal(demo.matchingPlaces('Aepfingen')[0].zip,'88437');
assert.equal(demo.matchingPlaces('88447').length,8);
assert.equal(demo.matchingPlaces('Reinstetten')[0].zip,'88416');
assert.equal(demo.matchingPlaces('außerhalb').length,0);
for (const p of demo.places) {
  const t=restored.selectPlace(p.name);
  assert.equal(t.fee,[100,200,300][p.zone]);
  assert.equal(t.zone.minOrder,[1500,2500,4500][p.zone]);
  assert.equal(t.grand,5710+t.fee);
}
assert.equal(restored.selectPlace('').feeOpen,true);
assert.equal(demo.places.some(p=>p.name==='Ochsenhausen'||p.name==='Steinhausen an der Rottum'),false);
assert.equal(demo.places.find(p=>p.name==='Mundeldingen').border,true);
assert(!demo.places.some(p=>p.name==='Oberstadion'));
assert.equal(data.delivery.locations.length,115);
for (const p of data.delivery.locations) {
  const t = restored.selectPlace(p.name);
  const expected = p.meters<=5000 ? 100 : p.meters<=7000 ? 200 : p.meters<=12000 ? 300 : null;
  if (expected===null) assert(t.feeOpen);
  else assert.equal(t.fee, expected, p.name);
}
for (const [place, price] of [['Warthausen',100],['Rißegg',100],['Stafflangen',200],['Bahnstock',300],['Ringschnait',300]]) {
  assert.equal(restored.selectPlace(place).fee, price, place);
}
// Zusätzliche Lieferorte aus der Prüfliste vom 23.12., Seite 3.
const added = [
  ["Halde", "Jordanbad", "Königshofen", "Waldhofen", "Unterreute"],
  ["Burren", "Schlottertal", "Stockland", "Hammerschmiede"],
  ["Buschhorn", "Rehmoos", "Berg", "Busenberg", "Linden", "Zum Stein", "Hedelberg", "Weiler", "Sommershausen", "Ziegelstadel", "Ödenahlen"]
];
added.forEach((names,zone)=>names.forEach(name=>{
  const match=demo.matchingPlaces(name).filter(p=>p.name.split(' (')[0]===name);
  assert.equal(match.length,1,name);
  const p=match[0];
  assert.equal(p.zone,zone,name);
  assert.equal(p.border,["Stockland","Buschhorn","Berg","Ziegelstadel","Ödenahlen"].includes(name),name);
  assert(normal.places.some(x=>x.name===p.name),name);
  assert(demo.matchingPlaces(p.zip).some(x=>x.name===p.name),name);
}));
assert.equal(demo.matchingPlaces("Oedenahlen")[0].zip,"88422");
assert.equal(demo.matchingPlaces("88400").length,26);
for (const name of ["Mösmühle","Ruckweg","Winkel","Ziegelhütte","Oberstadion"]) {
  assert.match(demo.requestNote(name),/auf Anfrage/);
  assert(!demo.places.some(p=>p.name===name));
}
assert.equal(data.restaurant.whatsappNumber,"491796950047");
assert.equal(data.restaurant.phoneLink,"+4973513470400");
assert.equal(data.restaurant.phonesMore.length,0);
assert.equal(data.restaurant.email,"shahikueche@gmail.com");
assert.equal(data.restaurant.legalForm,"GbR");
assert.equal(data.restaurant.owner,"SHAHI Küche GbR");
assert.equal(data.restaurant.representative,"Rehan Naveed Raja und Alamshahi Ruhollah");
const limits = vm.createContext({window:{}});
vm.runInContext(menu.replace(/locations: \[[\s\S]*?\n    \],/, 'locations: [5000,5001,7000,7001,12000,12001].map(meters=>({meters})), '),limits);
assert.equal(JSON.stringify(limits.window.SHAHI_DATA.delivery.zones.map(z=>z.places.map(p=>p.meters))), '[[5000],[5001,7000],[7001,12000]]');
console.log("Alle Lieferorte, Versandblockade, PLZ-Suche und Tarifstufen OK");
console.log(items.length,'Positionen,',variants,'Preise, Auswahlregeln, Bon, Warenkorb und Vorschautrennung OK');
