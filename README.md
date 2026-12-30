# The Midnight Ledger

[Play The Midnight Ledger](https://jaderdias.github.io/midnight-ledger/)

## Story collection

Choose any story from the menu. **Stories** returns to the collection without resetting the active game. Each card shows its setting and a separate resume or replay state.

| Game setting | Story | Comic publication |
| --- | --- | --- |
| World War II & 2002 | [Beckett](https://jaderdias.github.io/midnight-ledger/#beckett) · Nights Remembered | July 2002 |
| Spring 2003 | [Giovanni](https://jaderdias.github.io/midnight-ledger/#giovanni) · The Machiavelli Conundrum | January 2003 |
| Summer 2003 | [Isabel](https://jaderdias.github.io/midnight-ledger/#isabel) · The Road Back | January 2003 |
| Autumn 2003 | [Lucita](https://jaderdias.github.io/midnight-ledger/#lucita) · The Succubus Club | September 2003 |
| 2026 | [Bellwick](https://jaderdias.github.io/midnight-ledger/#bellwick) · The Midnight Ledger | Original game |

The four unofficial adaptations use an illustrative calendar. Beckett moves between wartime Berlin and a modern museum heist. We use 2002 for the latter and label the two periods separately in play. The order introduces Isabel in Giovanni before her summer festival in Beijing. Lucita looks back at the 1993 attack in Chicago. Bellwick’s twenty-seven-year gap follows a photograph from 1999. [Comic publication listing](https://www.keycollectorcomics.com/series/vampire-the-masquerade-1,95063/).

The short stories have fixed protagonists and two scores each. Choose an action or press its number. Higher scores unlock further decisions. Each story has three endings, including alternate outcomes created for the game. Field notes let you review earlier scenes. Restart affects only the story you’re playing. The adaptations use new prose with details from the original covers and panels. Tap a panel for a larger view. The four books load their images individually, with an independent WebP file for each scene under `dist/panels/`. Bellwick retains its original SVG artwork. See the collection menu for creative credits.

## Calling in a favour

Each story offers a favour you can use once per playthrough. Using it early can get you past trouble. If you hold it back, the later offer may open a route your scores alone wouldn’t allow. The first offer previews the later requirements. Locked actions show exactly how many points you’re missing. Switching stories or reloading preserves the decision.

In Bellwick, Lenore can arrange a diversion at the switchboard. Use it for a guaranteed copy of the entries or risk trying to move the people and records before the lockdown. Finding an exit in advance adds two dice to the attempt. A delay that makes the lockdown harder also affects the shortcut. The favour is spent even if the roll fails.

## Bellwick

After twenty-seven years away, you return to Bellwick with a letter from a solicitor. Your aunt Ada is missing. Her shop is still stocked, her bills are paid, and the bus driver refuses to take you across the causeway.

## Playing

Choose an action by clicking, tapping, or pressing its number. At Ada’s house, pick Robin or Alex for the name on her envelope, write your own, or keep reading. Change it any time under **Character**, where gender and orientation also stay available. Answer each backstory question to reveal the scene’s actions. This takes no time and costs no turn. Your answers shape your character sheet, and you can revise them under **Character** until you leave the planning scene in Chapter 8. Light mode uses a parchment background. Both themes use the same original SVG illustrations, which reflect the time, location, people and evidence in the scene.

Each scene shows **Sun up** or **Sun down** beside its time and location. A second cue marks the approach of sunrise or sunset and the moments just after. The indicator follows the story in both themes. Side leads have their own times.

The opening investigation spans nine chapters. The order you visit witnesses matters. A third stop costs time. Coming back to a conversation lets you pick up the remaining decisions, with earlier text available to reread.

Checks show the odds before a reroll. A die showing 6 or higher counts as a success. Each pair of tens adds two more successes. On a failure or messy critical, spend one Willpower to reroll up to three ordinary dice once. A pending roll survives a refresh. Training costs experience, and practice can also raise Observation, Rapport and Resolve.

## Businesses

Saturday’s handover unlocks the map, contacts, leads and trading. Open **Businesses** to appoint Jo Marchant at Ada’s Provisions. You can buy Orchard Lane Bakery, Bridge Street Laundry and the county print shop, each with its own manager. All four businesses share a cash balance.

Managers handle pricing, trade and replenishment without using your actions. They settle when you start the next shop day or the story advances to another date. A time jump counts as a single transition. **Recent shifts** shows receipts and costs. Take the keys back whenever you want manual control. Weather, inspections, weekly overhead and local emergencies affect trade.

Ada’s shelves include everyday groceries. A normal shift runs for eight hours. Counter staff and market helpers earn £10 per hour. Jo, Peg and David earn £12 per hour and Kitty earns £14. An assistant can split Jo’s shift. The tills distinguish revenue, wages, stock purchases and weekly expenses. New games start with £200. Older ledgers convert cash, outstanding bills and cumulative totals at ten to one, preserving ownership and the original amounts on dated receipts.

## Time in Bellwick

Every new story date can settle a shift. **Trade ahead** takes that settlement early and gives you fresh actions. You can do this once per story date while the window is open. Each use makes a specific upcoming check one point harder. The town shows the cost before you commit, and the story shows the changed odds. Following the story incurs no delay. The search for Ada gives way to the inspection, then later threats if you continue into the night chapters.

After the last chapter on your route, every third day brings a delivery round. Hire a driver for each business or close all tills the following day and spend three actions covering the routes. Closing is always available, even with no cash or actions left today.

## Later chapters

<details>
<summary>Story spoilers and supernatural rules</summary>

Staying human leads to a complete ending. The Embrace opens five additional chapters, including the Second Inquisition and the War for Bellwick. Brujah and Nosferatu have consent routes. The Tzimisce route involves a clearly signposted trap. All three sires act without the Prince’s leave.

This fan chronicle adapts V5 for solo play. Hunger dice replace ordinary dice and cannot be rerolled with Willpower. Waking and using powers risk a Hunger increase. Feeding sources carry different costs. Stains prompt Remorse, and losing all Humanity ends the character’s story.

The people you protect, your exposure, and agreements with local factions can affect later checks. Prepare two commitments for the war. Matching both to your objective earns an additional die. What becomes of the people who helped you depends on how you settle your obligations. A failed objective offers a recovery path, including an explicitly optional risk of Final Death.

</details>

## Saves and hosting

Choosing Bellwick resumes the existing campaign and town save. Confirming **Restart** clears the story, backstory answers and all town progress, including purchases, managers, inventory changes, leads and elapsed days. When you take the keys again, you start on day 1 with £200 and only Ada’s shop. Your character’s name, gender, orientation, theme and any unlocked replay option stay available. Upgrading an older save does not trigger a restart.

Publish the contents of `dist/` on a static web server, or keep the directory together and open `dist/index.html` locally. There is no build step, backend or external asset service. The live page uses the existing GitHub Pages publishing branch.

## Tests

Run from the repository root with Node.js.

```sh
for test_file in tests/*.cjs; do node "$test_file" || exit 1; done
```

The suites cover story routes, dialogue and consequences, investigation order, art, character sheets, rules, saved rolls, businesses, leads and endings. The interface test runs the scripts in page order against a simulated DOM.
