"use strict";

(() => {
  const {books, key, replay, allowed} = Chronicles;
  const $ = id => document.querySelector("#" + id);
  const collection = $("collection");
  const bellwick = $("bellwick");
  const original = {
    id:"bellwick", name:"Bellwick", subtitle:"The Midnight Ledger",
    date:"2026", location:"Bellwick", blurb:"Return after twenty-seven years to find your aunt missing, her shop still trading and the last bus turning back."
  };
  const catalogue = [...books,original];
  let active, state, started = false;
  const unsaved = new Map();

  function read(book) {
    if (unsaved.has(book.id)) return unsaved.get(book.id);
    try { return JSON.parse(localStorage.getItem(key(book))); }
    catch { return null; }
  }
  function save(moves) {
    state = replay(active,moves);
    try {
      localStorage.setItem(key(active),JSON.stringify(moves));
      unsaved.delete(active.id);
    } catch { unsaved.set(active.id,moves); }
  }
  const paragraphs = text => text.split("|").map(p=>`<p>${p}</p>`).join("");
  function progress(book) {
    if (book === original) {
      const current = restore();
      if (!current) return "";
      if (current.node==="end") return "View ending";
      return current.turns ? `Resume · ${current.turns} decision${current.turns===1?"":"s"}` : "Resume";
    }
    const current = replay(book,read(book));
    if (!current.history.length) return "";
    return book.scenes[current.node].choices.length ? `Resume · ${current.history.length} decision${current.history.length===1?"":"s"}` : "View ending";
  }
  function menu() {
    collection.innerHTML = `<section class="library" aria-labelledby="book-title">
      <div class="shelf-heading"><h1 id="book-title" tabindex="-1">Choose a story</h1>
      <span>In order of setting · Separate saves</span></div>
      <div class="volumes">${catalogue.map((book,i)=>{
        const resume = progress(book);
        return `<a class="volume" href="#${book.id}">
          <div class="jacket" id="cover-${book.id}">${book.cover?ChronicleArt(book.cover):""}</div>
          <div class="binding">
            <div class="dateline"><span>0${i+1} &nbsp; ◆ &nbsp; ${book.date}${book.published?"*":""}</span><span>${book.location}</span></div>
            <h2>${book.name}</h2><p class="subtitle">${book.subtitle}</p>
            <p class="premise">${book.blurb}</p>
            <div class="book-action"><span>${resume||"Start story"} →</span><small>${book.published?"Published "+book.published:"Original game"}</small></div>
          </div></a>`;
      }).join("")}</div>
      <p class="shelf-note">* The seasons and years for the three comic adaptations are this game’s timeline. The comics leave their exact dates open. Bellwick’s 1999 photograph places its return in 2026.</p>
      <details class="credits"><summary>About these stories and saves</summary>
      <p>These are unofficial interactive adaptations of three Vampire: The Masquerade comics published by Moonstone. The game adds choices, new dialogue and alternate endings. Each story saves separately in this browser. You can play them in any order.</p>
      ${books.map(b=>`<p><strong>${b.name}</strong> · ${b.by}</p>`).join("")}
      <p>Stories include violence, predation and death. Bellwick is the original campaign with character creation, dice and businesses.</p></details></section>`;
    BellwickArt.story($("cover-bellwick"),"start");
  }
  function outcome(record) {
    return Object.entries(record.changes).map(([k,n])=>n===0 ? k+" stays at zero" :
      (n>0?"+":"")+n+" "+k).join(" · ");
  }
  function option(choice,index) {
    const can = allowed(state,choice);
    const tags = [
      ...Object.entries(choice.need).map(([k,n])=>`Requires ${n} ${k}`),
      ...Object.entries(["count","hunter"].includes(state.node)?{}:choice.change).map(([k,n])=>`${n>0?"+":""}${n} ${k}`)
    ];
    return `<button class="choice" data-pick="${index}" ${can?"":"disabled"}><span class="key">${index+1}</span>
      <span><b>${choice.label}</b>${tags.length?`<small class="tag">${tags.join(" · ")}</small>`:""}</span></button>`;
  }
  function render() {
    const {node,history,scores} = state;
    const scene = active.scenes[node];
    const end = scene.choices.length===0;
    const [speaker,...place] = scene.place.split(" · ");
    const split = active.id==="isabel" && ["Isabel","Nicholas"].includes(speaker);
    const pov = split ? (speaker==="Isabel"?"Isabel Giovanni":"Nicholas Pope") : active.role;
    const previous = history.at(-1);
    const sun = scene.place.includes("Outside time")?"No sunlight":scene.place.includes("Sunrise near")?"☾ Sun down · Sunrise near":"☾ Sun down";
    const next = catalogue[catalogue.indexOf(active)+1];
    collection.innerHTML = `<div class="night-view">${ChronicleArt(scene.art)}</div>
      <div class="layout"><section class="story" aria-labelledby="book-title">
        <p class="eyebrow">${active.name} · ${active.date} · ${end?"Ending":"Scene "+(history.length+1)}</p>
        <h1 id="book-title" tabindex="-1">${scene.title}</h1>
        <p class="where">${(split?place.join(" · "):scene.place).replace(" · Sunrise near","").replace(" · Outside time","")} &nbsp; <span>${sun}</span></p>
        ${unsaved.has(active.id)?'<p role="alert">Storage unavailable. Progress lasts until you close or reload this page.</p>':""}
        <div class="prose">${previous?`<p class="echo">${previous.choice.result}<small>${outcome(previous)}</small></p>`:""}
          <div class="narrator">Playing as ${pov}</div>${paragraphs(scene.text)}</div>
        <div class="meter-row">${Object.entries(scores).map(([k,n])=>`<span>${k} <strong>${n}</strong></span>`).join("")}</div>
        ${end?`<div class="end-links"><a class="filledbtn" href="#stories">All stories</a>
          <a class="smallbtn" href="#${next.id}">${progress(next)?"Open":"Start"} ${next.name} →</a>
          <button class="smallbtn" data-replay>Play again</button></div>`:
          `<p class="prompt">What do you do?</p><div class="choices">${scene.choices.map(option).join("")}</div>`}
      </section>
      <aside class="sheet"><p class="eyebrow">Field notes</p><h2>${active.subtitle}</h2>
      <p>${active.advice}</p>
      <details><summary>How to play</summary><p>Choose an action or press its number. Each score starts at zero and cannot fall below zero. Requirements unlock choices without spending points. Return to Stories whenever you like.</p></details>
      <hr class="rule"><h3>Decisions · ${history.length}</h3>
      ${history.length ? history.slice().reverse().map(({from,choice})=>`<details class="memory"><summary>${from.title}</summary>${paragraphs(from.text)}<p><strong>${choice.label}</strong></p><p>${choice.result}</p></details>`).join("") : "<p>Open a past decision here to reread it.</p>"}
      <hr class="rule"><small>Adapted from ${active.name} · ${active.by}</small></aside></div>`;
  }
  function top() {
    $("book-title").focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function choose(i) {
    if (!active) return;
    const choice = active.scenes[state.node].choices[i];
    if (!choice || !allowed(state,choice)) return;
    save([...state.history.map(h=>h.index),i]);
    render();
    top();
  }
  function restart() {
    if (!active || !confirm(`Restart ${active.name}? This erases only this story’s decisions. Your other stories are safe.`)) return;
    save([]);
    render();
    top();
  }
  function route() {
    const selected = catalogue.find(b=>b.id===location.hash.slice(1));
    const campaign = selected===original;
    active = campaign ? null : selected;
    document.documentElement.dataset.book = selected?.id||"stories";
    collection.hidden = campaign;
    bellwick.hidden = !campaign;
    $("stories").hidden = !selected;
    $("restart-book").hidden = !active;
    $("brand-line").textContent = campaign?"A BELLWICK STORY":active?active.name.toUpperCase():"STORY COLLECTION";
    document.title = (selected?selected.name+" · ":"")+"The Midnight Ledger";
    if (campaign) {
      collection.innerHTML = "";
      if (!started) { boot(); started = true; }
      window.scrollTo?.(0,0);
      return;
    }
    if (active) {
      state = replay(active,read(active));
      render();
    } else menu();
    top();
  }
  $("stories").addEventListener("click",()=>{ location.hash="stories"; });
  $("restart-book").addEventListener("click",restart);
  collection.addEventListener("click",e=>{
    if (e.target.closest("[data-replay]")) return restart();
    const button = e.target.closest("[data-pick]");
    if (button && !button.disabled) choose(Number(button.dataset.pick));
  });
  window.addEventListener("keydown",e=>{
    if (!active || e.altKey || e.ctrlKey || e.metaKey || e.repeat || !/^[1-9]$/.test(e.key)) return;
    choose(Number(e.key)-1);
  });
  window.addEventListener("hashchange",route);
  route();
})();
