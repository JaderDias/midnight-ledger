# The Midnight Ledger

[Play The Midnight Ledger](https://jaderdias.github.io/midnight-ledger/)

After twenty-seven years away, you return to Bellwick with a letter from a solicitor. Your aunt Ada is missing. Her shop is still stocked, her bills are paid, and the bus driver refuses to take you across the causeway.

## Playing

Choose an action by clicking, tapping, or pressing its number. The **Character** panel lets you name the protagonist or change their identity at any time. Your memories affect your character sheet and lock in Chapter 8. Light mode uses a parchment background. Both themes use the same original SVG illustrations, which reflect the time, location, people and evidence in the scene.

The opening investigation spans nine chapters. The order you visit witnesses matters. A third stop costs time. Coming back to a conversation lets you pick up the remaining decisions, with earlier text available to reread.

Checks show the odds before a reroll. A die showing 6 or higher counts as a success. Each pair of tens adds two more successes. On a failure or messy critical, spend one Willpower to reroll up to three ordinary dice once. A pending roll survives a refresh. Training costs experience, and practice can also raise Observation, Rapport and Resolve.

## Businesses

Saturday’s handover unlocks the map, contacts, leads and trading. Open **Businesses** to appoint Jo Marchant at Ada’s Provisions. You can buy Orchard Lane Bakery, Bridge Street Laundry and the county print shop, each with its own manager. All four businesses share a cash balance.

Managers handle pricing, trade and replenishment without using your actions. They settle when you start the next shop day or the story advances to another date. A time jump counts as a single transition. **Recent shifts** shows receipts and costs. Take the keys back whenever you want manual control. Weather, inspections, weekly overhead and local emergencies affect trade.

## Later chapters

<details>
<summary>Story spoilers and supernatural rules</summary>

Staying human leads to a complete ending. The Embrace opens five additional chapters, including the Second Inquisition and the War for Bellwick. Brujah and Nosferatu have consent routes. The Tzimisce route involves a clearly signposted trap. All three sires act without the Prince’s leave.

This fan chronicle adapts V5 for solo play. Hunger dice replace ordinary dice and cannot be rerolled with Willpower. Waking and using powers risk a Hunger increase. Feeding sources carry different costs. Stains prompt Remorse, and losing all Humanity ends the character’s story.

The people you protect, your exposure, and agreements with local factions can affect later checks. Prepare two commitments for the war. Matching both to your objective earns an additional die. What becomes of the people who helped you depends on how you settle your obligations. A failed objective offers a recovery path, including an explicitly optional risk of Final Death.

</details>

## Saves and hosting

Progress saves in the current browser. Restart keeps your identity and town progress, including businesses, and clears the story and backstory answers. Older saves are upgraded on load.

Publish the contents of `dist/` on a static web server, or keep the directory together and open `dist/index.html` locally. There is no build step, backend or external asset service. The live page uses the existing GitHub Pages publishing branch.

## Tests

Run from the repository root with Node.js.

```sh
for test_file in tests/*.cjs; do node "$test_file" || exit 1; done
```

The suites cover story routes, dialogue and consequences, investigation order, art, character sheets, rules, saved rolls, businesses, leads and endings. The interface test runs the scripts in page order against a simulated DOM.
