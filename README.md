# The Midnight Ledger

A text adventure and shop-management game set in Bellwick. Trading and inventory unlock when you take Ada’s shop key and ledger on Saturday morning. You can open for trade with what’s already on the shelves or carry on with the story.

**[Play The Midnight Ledger on GitHub Pages](https://jaderdias.github.io/midnight-ledger/)**

Use **Light mode** in the game header to switch to a parchment theme. Dark is the default, and your choice is saved in this browser independently of your game progress.

## Choice consequences

The human story spans nine chapters and eight days (Friday to the following Saturday). An Embraced protagonist has five more playable chapters, including a war six weeks after the Second Inquisition chapter. The shop becomes a source of testimony, Vale is introduced before the supernatural reveal, and the rescue leads to a quieter recovery and a chance to work with Miriam before deciding whether to accept the Embrace. Vale’s guards react to mistakes and can make later checks harder. Vale’s feeding rota is an abuse he hides from the Camarilla, not an accepted practice. The Embrace can be consensual (Brujah or Nosferatu) or the result of a failed check in a clearly warned trap (Tzimisce). All three sires act without the Prince’s leave, which affects the court route. Each clan has its own costs in the new chapters. Staying human remains a complete route. Existing vampire endings can continue into the new chapters without a restart; old vampire saves remain Brujah. Chapter 13 brings a Second Inquisition inquiry to Bellwick through mundane records. Existing saves that finished the vampire nights can continue into this chapter from the ending screen. The story is V5-inspired and simplifies clan gifts, banes, and rolls for the browser.

**Chapter 14: The War for Bellwick.** Make two commitments before the rival faction arrives. Spend £32 of actual shop cash on private security, give vitae to a ghoul company at a Hunger and Humanity cost, back Anca’s fleshcrafted szlachta, or strike a reciprocal pact with the valley’s independent Kindred. Your preparations change the odds and what happens at the bridge, the mill, or the courthouse. The war plays out through story choices and dice checks, not tactical combat. Continue from an existing Second Inquisition ending without restarting.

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
node tests/check.cjs && node tests/town.cjs && node tests/character.cjs && node tests/deposit.cjs && node tests/art.cjs && node tests/story-review.cjs && node tests/lead-review.cjs && node tests/pacing.cjs && node tests/nights.cjs && node tests/war.cjs
```
