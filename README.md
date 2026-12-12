# The Midnight Ledger

A text adventure and shop-management game set in Bellwick. Trading and inventory unlock when you take Ada’s shop key and ledger on Saturday morning. You can open for trade with what’s already on the shelves or carry on with the story.

**[Play The Midnight Ledger on GitHub Pages](https://jaderdias.github.io/midnight-ledger/)**

Use **Light mode** in the game header to switch to a parchment theme. Dark is the default, and your choice is saved in this browser independently of your game progress.

## Choice consequences

The main story spans nine chapters and eight days (Friday to the following Saturday). The shop becomes a source of testimony, Vale is introduced before the supernatural reveal, and the rescue leads to a quieter recovery and a chance to work with Miriam before deciding whether to accept the Embrace. Vale’s guards react to mistakes and can make later checks harder. Vale’s feeding rota is an abuse he hides from the Camarilla, not an accepted practice. The optional Embrace is an Anarch’s deliberate breach of the Third Tradition in Camarilla territory; it affects the court route. Staying human remains a complete route. Existing browser saves continue to work.

Every main-story and lead decision gets an in-world response. Checks can change that response, and some things you learn or arrange on the way help in later scenes.

## Scene illustrations

The story, town, and open leads have original vector illustrations. Locations keep their own backdrop, with lighting and portraits changing to match the current page. The artwork also works offline.

## Backstory and checks

The game opens on the road, not with a form. Name your character at Ada’s envelope, remember an old crush at the market if you want, and optionally describe your orientation later. The crush changes a memory in the next scene, not your orientation or dice. The Character panel remains available for editing name, gender, and orientation.

In Chapter 8, leaving the planning scene locks the six backstory questions for that playthrough. Late story checks use the sheet: a relevant attribute of 3+ and a relevant skill of 2+ each contribute one die, on top of the story pool. The choice label shows when the sheet adds dice. Identity details remain editable and do not affect rolls.

**Restart** clears story progress, the childhood crush, and backstory answers. It keeps your character identity and town progress.

## Host it yourself

Publish the contents of `dist/` on any static web server. The entry point is `index.html`. No build step, backend, dependencies, API keys, or ChatGPT login are required. The GitHub visibility setting and the visibility of the hosted site are separate.

To play locally on a desktop, open `dist/index.html` in your browser and keep the other files in `dist/` alongside it. On iPhone, use the GitHub Pages link above or your own HTTPS URL in Safari. The game saves in the browser; saves from a different domain or device do not transfer automatically.

## Tests

```sh
node tests/check.cjs && node tests/town.cjs && node tests/character.cjs && node tests/deposit.cjs && node tests/art.cjs && node tests/story-review.cjs && node tests/lead-review.cjs && node tests/pacing.cjs
```
