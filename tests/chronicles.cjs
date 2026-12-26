"use strict";
const assert = require("node:assert/strict");
const {books,replay,allowed,key} = require("../dist/chronicles.js");
const fs = require("node:fs");
const draw = require("../dist/chronicle-art.js");
assert.deepEqual(books.map(b=>b.id),["beckett","giovanni","isabel","lucita"]);
assert.equal(new Set(books.map(key)).size,books.length);
const panels=new Set();
function checkPanel(book,id,art) {
  const img = draw(book,id);
  const src = img.match(/src="([^"]+)"/)[1];
  assert.equal(src,"panels/"+book.id+"/"+id+".webp");
  const file=fs.readFileSync("dist/"+src);
  assert.equal(file.toString("ascii",8,16),"WEBPVP8 ");
  assert.equal(file.readUInt16LE(26)&16383,art.width);
  assert.equal(file.readUInt16LE(28)&16383,art.height);
  assert(art.alt && art.alt.length>10);
  assert(!panels.has(src));
  panels.add(src);
}
for (const book of books) {
  checkPanel(book,"cover",book.cover);
  const edges = new Set(), reached = new Set(), ends = new Set();
  let paths = 0, min = Infinity, max = 0;
  function walk(moves) {
    const s = replay(book,moves);
    assert.equal(s.history.length,moves.length);
    assert(moves.length < Object.keys(book.scenes).length,"cycle in "+book.id);
    const here = book.scenes[s.node];
    assert.equal(typeof s.scene.text,"string",s.node);
    assert(!s.scene.text.includes("undefined"));
    assert.equal(s.scene.title,here.title);
    reached.add(s.node);
    assert(here,s.node);
    assert(Object.values(s.scores).every(v=>v>=0));
    if (!here.choices.length) {
      ends.add(s.node);
      paths++;
      min = Math.min(min,moves.length);
      max = Math.max(max,moves.length);
      return;
    }
    assert(here.choices.some(c=>allowed(s,c)),"blocked at "+here.title);
    here.choices.forEach((c,i)=>{
      if (allowed(s,c)) {
        edges.add(s.node+"/"+i);
        walk([...moves,i]);
      } else {
        const denied = replay(book,[...moves,i]);
        assert.equal(denied.node,s.node);
        assert.equal(denied.history.length,moves.length);
      }
    });
  }
  walk([]);
  for (const [id,scene] of Object.entries(book.scenes)) {
    assert(reached.has(id),id);
    checkPanel(book,id,scene.art);
    scene.choices.forEach((c,i)=>{
      assert(edges.has(id+"/"+i),book.id+" unreachable choice "+id+"/"+i);
      assert(c.result && c.label);
      for (const stat of Object.keys({...c.change,...c.need})) assert(book.tracks.includes(stat));
    });
  }
  assert.equal(ends.size,3);
  assert(min>=7);
  for (const corrupt of [null,{},["0"],[999],[-1],[0.2]]) assert.equal(replay(book,corrupt).node,"start");
  console.log(book.name,{scenes:reached.size,choices:edges.size,paths,min,max,endings:ends.size});
}
assert.equal(panels.size,75);

// All four approaches meet at the club. The guest list, alley and journal
// must preserve how Lucita arranged the encounter.
const lucita=books.find(book=>book.id==="lucita");
for (const [opening,meeting,alley] of [
  [[0,0],/lay Josh’s necklace/,/matchbox/],
  [[0,1],/You let him go/,/pass it through his window/],
  [[1,0],/Josh stays in hospital/,/kept your word/],
  [[1,1],/photographing the loading bay/,/cut the phone line/]
]) {
  const s=replay(lucita,[...opening,0,1]);
  assert.equal(s.node,"alley");
  assert.match(s.scene.text,alley);
  assert.match(s.history[2].from.text,meeting);
}
const dinner=[0,0,0,0];
assert.match(replay(lucita,[...dinner,0,0]).scene.text,/Is she a vampire too/);
assert.match(replay(lucita,[...dinner,1,0]).scene.text,/We’re both vampires/);
assert.match(replay(lucita,[...dinner,1,0,1,0,1]).scene.text,/stagehand/);
assert.match(replay(lucita,[...dinner,1,0,1,1,1]).scene.text,/override in your pocket/);
