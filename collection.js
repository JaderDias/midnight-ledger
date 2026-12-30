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
          <div class="jacket" id="cover-${book.id}">${book.cover?ChronicleArt(book,"cover"):""}</div>
          <div class="binding">
            <div class="dateline"><span>0${i+1} &nbsp; ◆ &nbsp; ${book.date}${book.published?"*":""}</span><span>${book.location}</span></div>
            <h2>${book.name}</h2><p class="subtitle">${book.subtitle}</p>
            <p class="premise">${book.blurb}</p>
            <div class="book-action"><span>${resume||"Start story"} →</span><small>${book.published?"Published "+book.published:"Original game"}</small></div>
          </div></a>`;
      }).join("")}</div>
      <p class="shelf-note">* Beckett moves between wartime Berlin and a later heist set in 2002 for this game. The 2003 seasons are also adaptation choices. Bellwick’s 1999 photograph places its return in 2026.</p>
      <details class="credits"><summary>About these stories and saves</summary>
      <p>These are unofficial interactive adaptations of four Vampire: The Masquerade comics published by Moonstone. The illustrations are details from the original covers and interior panels. Select a scene illustration to enlarge it. The game adds choices, new dialogue and alternate endings. Each story saves separately in this browser. You can play them in any order.</p>
      ${books.map(b=>`<p><strong>${b.name}</strong> · ${b.by} · Cover by ${b.coverBy}</p>`).join("")}
      <p>Stories include violence, predation and death. Bellwick is the original campaign with character creation, dice and businesses.</p></details></section>`;
    BellwickArt.story($("cover-bellwick"),"start");
  }
  function outcome(record) {
    return Object.entries(record.changes).map(([k,n])=>n===0 ? k+" stays at zero" :
      (n>0?"+":"")+n+" "+k).join(" · ");
  }
  function favourNote() {
    const {name,first,last,hint} = active.favour;
    if (state.node !== first && state.node !== last) return "";
    const later = active.scenes[last].choices.find(c=>c.favour);
    const requirement = Object.entries(later.need).map(([k,n])=>n+" "+k).join(" and ");
    const firstOption = active.scenes[first].choices.find(c=>c.favour);
    const note = state.spentAt ? "Favour used at “"+active.scenes[state.spentAt].title+"”." :
      state.node===first ? (allowed(state,firstOption) ? hint : "You can still save the favour.")+" The later option needs "+requirement+"." :
      allowed(state,later) ? "Last chance to call in this favour." : "You kept the favour but fell short of the requirements.";
    return `<div class="favour-note"><strong>${name}</strong> ${note}</div>`;
  }
  function option(choice,index) {
    if (choice.favour && state.spentAt) return "";
    const can = allowed(state,choice);
    const tags = [
      ...(choice.favour ? ["Spend favour"] : []),
      ...Object.entries(choice.need).map(([k,n])=>{
        const gap = n-state.scores[k];
        return gap>0 ? `${gap} more ${k} needed (${state.scores[k]}/${n})` : `${n} ${k} met`;
      }),
      ...Object.entries(["count","hunter"].includes(state.node)?{}:choice.change).map(([k,n])=>`${n>0?"+":""}${n} ${k}`)
    ];
    return `<button class="choice" data-pick="${index}" ${can?"":"disabled"}><span class="key">${index+1}</span>
      <span><b>${choice.label}</b>${tags.length?`<small class="tag">${tags.join(" · ")}</small>`:""}</span></button>`;
  }
  function render() {
    const {node,history,scores,scene} = state;
    const end = scene.choices.length===0;
    const [speaker,...place] = scene.place.split(" · ");
    const split = active.id==="isabel" && ["Isabel","Nicholas"].includes(speaker);
    const pov = split ? (speaker==="Isabel"?"Isabel Giovanni":"Nicholas Pope") : active.role;
    const previous = history.at(-1);
    const sun = scene.place.includes("Outside time")?"No sunlight":scene.place.includes("Sunrise near")?"☾ Sun down · Sunrise near":"☾ Sun down";
    const next = catalogue[catalogue.indexOf(active)+1];
    const date = active.id==="beckett" ? (scene.place.startsWith("Wartime")?"World War II":"2002") : active.date;
    // Finish the action in the scene where it happened, before changing location or POV.
    const transition = previous ? `<section class="choice-result" id="choice-result" tabindex="-1"
        aria-labelledby="last-action" aria-describedby="last-result">
      <div id="last-action"><span>You chose</span> ${previous.choice.label}</div>
      <p id="last-result">${previous.choice.result}</p>
      <small>${[previous.choice.favour && "Favour used",outcome(previous)].filter(Boolean).join(" · ")}</small>
    </section>` : "";
    collection.innerHTML = `${transition}<section class="panel-title" aria-labelledby="book-title">
      <button class="panel-open" data-panel aria-label="Enlarge artwork · ${scene.art.alt}" aria-haspopup="dialog">
        ${ChronicleArt(active,node)}
        <span aria-hidden="true">⤢</span>
      </button>
      <div class="chapter-heading">
        <p class="eyebrow">${active.name} · ${date} · ${end?"Ending":"Scene "+(history.length+1)}</p>
        <h1 id="book-title" tabindex="-1">${scene.title}</h1>
        <p class="where">${(split?place.join(" · "):scene.place).replace(" · Sunrise near","").replace(" · Outside time","")} &nbsp; <span>${sun}</span></p>
      </div>
    </section>
    <div class="layout"><section class="story" aria-labelledby="book-title">
        ${unsaved.has(active.id)?'<p role="alert">Storage unavailable. Progress lasts until you close or reload this page.</p>':""}
        <div class="prose"><div class="narrator">Playing as ${pov}</div>${paragraphs(scene.text)}</div>
        <div class="meter-row">${Object.entries(scores).map(([k,n])=>`<span>${k} <strong>${n}</strong></span>`).join("")}</div>
        ${end?`<div class="end-links"><a class="filledbtn" href="#stories">All stories</a>
          <a class="smallbtn" href="#${next.id}">${progress(next)?"Open":"Start"} ${next.name} →</a>
          <button class="smallbtn" data-replay>Play again</button></div>`:
          `${favourNote()}<p class="prompt">What do you do?</p><div class="choices">${scene.choices.map(option).join("")}</div>`}
      </section>
      <aside class="sheet"><p class="eyebrow">Field notes</p><h2>${active.subtitle}</h2>
      <p>${active.advice}</p>
      <details><summary>How to play</summary><p>Choose an action or press its number. Each score starts at zero and cannot fall below zero. Requirements unlock choices without spending points. Each story has one favour. Use it now or keep it for a later choice. Return to Stories whenever you like.</p></details>
      <hr class="rule"><h3>Decisions · ${history.length}</h3>
      ${history.length ? history.slice().reverse().map(({from,choice})=>`<details class="memory"><summary>${from.title}</summary>${paragraphs(from.text)}<p><strong>${choice.label}</strong></p><p>${choice.result}</p></details>`).join("") : "<p>Open a past decision here to reread it.</p>"}
      <hr class="rule"><small>Adapted from ${active.name} · ${active.by}</small></aside></div>`;
  }
  function top() {
    const first = active && state.history.length ? $("choice-result") : $("book-title");
    first.focus({preventScroll:true});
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
  const panelDialog = $("panel-dialog");
  function route() {
    if (panelDialog.open) panelDialog.close();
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
    if (active && e.target.closest("[data-panel]")) {
      $("panel-detail").innerHTML = `${ChronicleArt(active,state.node)}
        <p id="panel-caption">${active.name} · ${active.scenes[state.node].title}</p>
        <small>${active.by}</small>`;
      panelDialog.showModal();
      return;
    }
    if (e.target.closest("[data-replay]")) return restart();
    const button = e.target.closest("[data-pick]");
    if (button && !button.disabled) choose(Number(button.dataset.pick));
  });
  window.addEventListener("keydown",e=>{
    if (!active || panelDialog.open || e.altKey || e.ctrlKey || e.metaKey || e.repeat || !/^[1-9]$/.test(e.key)) return;
    choose(Number(e.key)-1);
  });
  window.addEventListener("hashchange",route);
  route();
})();
