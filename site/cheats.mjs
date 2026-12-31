// Generate static HTML from the same entries the player shows. No game code
// or data fetch is needed to read this reference in a browser.
import {cheatEntries} from '../src/ui/cheatEntries.ts'

const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const available = cheatEntries.filter(entry => !entry.unavailable)
const disabled = cheatEntries.filter(entry => entry.unavailable)
const groups = Object.entries(Object.groupBy(available, entry => entry.group))

function table(group, rows) {
  return `<details><summary>${escape(group)} (${rows.length})</summary>
<table aria-label="${escape(group)}"><thead><tr><th scope="col">Effect</th><th scope="col">Code</th></tr></thead>
<tbody>${rows.map(({effect,code}) => `<tr><td>${escape(effect)}</td><td><code>${escape(code)}</code></td></tr>`).join('\n')}</tbody></table></details>`
}

export const cheats = `
<h2 id="cheats">GTA San Andreas cheat codes for PC and mobile</h2>
<p>Save in a separate slot before you experiment. Cheats can change missions and saved progress. Once you control CJ, close the map and resume the game.</p>
<ul>
<li><strong>On a phone or tablet</strong>, tap <strong>Cheats</strong>, pick a category and tap an effect. For example, choose Spawn and tap Get a jetpack. The player applies ROCKETMAN and closes the menu.</li>
<li><strong>On a PC or laptop</strong>, click inside the game and press <strong>F2</strong>. Search by effect or code, move with the arrow keys and press Enter to apply. Press Escape to cancel. You can also type a code directly during play.</li>
</ul>
<p>For health, armor and $250,000, use <strong>HESOYAM</strong>. To try the Hydra jet, go outside to a clear stretch of road or runway and use <strong>JUMPJET</strong>. The player blocks vehicle spawns indoors.</p>
<p>The browser menu offers ${available.length} selectable codes. Open a category below to look up the exact entry. Apply it in the <a href="/#player" target="_blank" rel="noopener">game</a> or return to the tab where you’re already playing.</p>
${groups.map(([name, rows]) => table(name, rows)).join('\n')}
${disabled.length ? table('Unavailable in this browser version',disabled) : ''}
<p>If a code is greyed out, the browser player has disabled that entry. If the whole menu is missing, finish loading, close any open dialogs and leave the touch layout editor. For keyboard problems, check <a href="/troubleshooting/#input">player focus and controls</a>.</p>`
