import {cheats} from './cheats.mjs'

export const address = 'ahsan.ahsan.2977@gmail.com'
export const mail = '<a href="mailto:'+address+'">'+address+'</a>'
export const developer = '<a href="https://muhammad-ahsan.pages.dev/" target="_blank" rel="noopener noreferrer">Ahsan</a>'
export const credit = 'Developed by '+developer
export const pages = {}
function add(slug,label,title,description,body) {
  pages[slug] = {label,title,description,body}
}

add('guide','How to Play','How to Play GTA San Andreas in a Browser','Start a new game, ride your first bike, learn the radar, switch to touch controls and save a second copy of your progress before a difficult mission.',`
<p>Start at the <a href="/#player">player</a>. If you are using a phone, turn it sideways so your thumbs have room on either side of the picture. On a laptop, click inside the game to give it keyboard focus. Sound may need that first click or tap too.</p>
<p>Jump to <a href="#keyboard">keyboard controls</a>, <a href="#touch">mobile controls</a>, <a href="#map">map and waypoints</a>, <a href="#cheats">cheat codes</a> or <a href="#saves">save slots</a>.</p>
<h2>Start a new campaign</h2>
<ol><li>Wait for <strong>Start Game</strong> to become available. Leave the tab open while the first part of the world loads.</li>
<li>Choose <strong>Start Game → New Game</strong> to see CJ arrive back in Los Santos. To pick up a previous session, choose <strong>Load Game</strong> and check the slot before confirming.</li>
<li>Once you have control, spend a moment moving the camera. Find the bicycle and the route out of the alley. You can practise here before heading out into traffic.</li></ol>
<h2>Ride home</h2>
<p>Stand beside the bicycle and use the vehicle action. Wait until CJ is seated before accelerating. Start with short taps on the steering keys. The camera follows the turn, so holding the key until the street looks straight can send you across the next lane.</p>
<p>Look at the radar before you reach a junction. The marker gives you a direction, but a wall, railway line or freeway can sit between you and it. Take the next clear road if you miss a turn. When you reach Grove Street, slow down and approach the mission marker on foot if riding through it does nothing.</p>
<h2 id="keyboard">Keyboard and mouse</h2>
<p>These are the default actions. The same key can do different things when you are driving, on foot or looking at a menu.</p>
<table><thead><tr><th>Action</th><th>Input</th></tr></thead><tbody>
<tr><td>Move or steer</td><td>W A S D</td></tr>
<tr><td>Sprint / jump / crouch</td><td>Shift / Space / C</td></tr>
<tr><td>Enter or exit a vehicle</td><td>F</td></tr>
<tr><td>Accelerate / brake or reverse</td><td>W / S</td></tr>
<tr><td>Handbrake / horn</td><td>Space / H</td></tr>
<tr><td>Look around / aim</td><td>Move mouse / right button</td></tr>
<tr><td>Fire / switch weapon</td><td>Left button / Q or E</td></tr>
<tr><td>Change camera</td><td>V or Home</td></tr>
<tr><td>Map / pause</td><td>M / Escape</td></tr>
<tr><td>Open the Cheats menu</td><td>F2</td></tr>
</tbody></table>
<p>For a bicycle jump, hold and release left Ctrl. When riding, the left mouse button or right Ctrl lets you fire without charging a jump. In an aircraft, W and S change throttle, the up and down arrows control pitch, A and D bank and Q and E steer the rudder. G operates retractable landing gear where fitted.</p>
<h2 id="map">Use the map between missions</h2>
<p>Open the map with M or tap the radar. Set a waypoint, close the map and compare the marker with the streets around you. Look for a bridge first when a channel or expressway divides the route. Heading straight toward a marker can put you under the road you need.</p>
<p>When a mission sends you after a moving vehicle, watch the next intersection as well as the target. Brake before the corner, turn and then accelerate. Leaving a little distance makes it easier to follow a sudden change of direction without colliding.</p>
<h2 id="touch">Set up touch controls</h2>
<p>Use your left thumb on the movement stick. Drag an empty area on the right to look around. Tap the weapon icon to cycle forward or swipe left on it to go back. The game changes buttons as CJ gets into a car, starts swimming or enters a shop. A missing vehicle button can simply mean you are standing too far from the door.</p>
<p>Open <strong>Controls</strong> to adjust the layout, steering and sensitivity. Test one change at a time on a quiet road. If the camera swings past a target, reduce sensitivity before moving the buttons. On a hybrid laptop you can <a href="/?touch=1">start with touch enabled</a> or <a href="/?touch=0">use desktop controls</a>. Both links reload the player, so save first.</p>
${cheats}
<h2 id="saves">How to save and load your game in the browser</h2>
<p>At a save point, choose one of eight slots and confirm. Keep two slots in rotation. Save the start of a difficult stretch in one, then use the other after you finish it. Check the load list before overwriting an older save.</p>
<p>Return with the same browser profile and site address. A bookmark remembers where the page is, but it cannot transfer your campaign. Private browsing, a different domain and some embedded views can have separate storage. See <a href="/privacy-policy/">how browser storage works</a> before clearing any data.</p>
<h2>Take a break safely</h2>
<p>Pause before leaving the player to read a guide. Escape can also release the mouse or exit fullscreen, so check that the pause menu is visible. A background tab may be suspended to make room for another application. Save if you intend to close the lid or switch apps for a while.</p>
<p>If the picture freezes, start with the <a href="/troubleshooting/">loading checklist</a>. For a new device, check <a href="/requirements/">browser requirements</a> before beginning a long session.</p>`)

add('requirements','Browser Requirements','Browser Requirements for GTA San Andreas','Check WebGL 2, WebAssembly, memory and storage before playing on a Chromebook, laptop, Android phone, iPhone or iPad.',`
<p>The player runs locally in your browser. A fast connection helps the first load, but it cannot make a graphics driver draw the world faster. Check these four things separately.</p>
<h2>Graphics and browser support</h2>
<p>Use a current browser with JavaScript, WebGL 2 and WebAssembly enabled. The player uses Three.js for the 3D view and Rapier with WebAssembly for physics. You do not need a WebGPU adapter for this player. The browser also needs to be able to run web workers for background tasks.</p>
<p>The startup check tries to create a WebGL 2 context. Passing that check means the browser can open a drawing surface. It cannot predict whether a particular device will maintain a steady frame rate in traffic.</p>
<h2>Memory and available space</h2>
<p>There is no verified minimum RAM figure for this build. The world, textures and browser tabs compete for memory. Close unused tabs and video calls before playing on a smaller machine. Leave some free storage if you want the browser to retain downloaded files. Avoid private browsing for a campaign you plan to keep.</p>
<h2>Connection</h2>
<p>The menu, scripts and starting area arrive first. More files can be requested as you travel. Use a stable connection for the first session. A cached start screen alone does not establish that every area will work offline. Metered users should expect game data to count toward their allowance.</p>
<h2>Choose a device</h2>
<ul><li><strong>Chromebook or PC.</strong> Try an up-to-date Chrome, Edge or Firefox browser with graphics acceleration available. A school or work policy may restrict it. A mouse helps with simultaneous movement and camera control.</li>
<li><strong>Android.</strong> Try a current Chrome browser in landscape. Open the link outside a messaging app if the embedded browser does not offer fullscreen.</li>
<li><strong>iPhone or iPad.</strong> Try Safari directly. Fullscreen and storage availability depend on the device and browser. Turn off rotation lock if the screen stays upright.</li></ul>
<p>For the first test, load the opening area, move the camera and ride a short distance. Check that the controls remain responsive after a few turns. If performance drops, try reducing graphics or population in Display. See the <a href="/guide/">controls guide</a> or <a href="/troubleshooting/">diagnose a loading problem</a>.</p>`)

add('troubleshooting','Troubleshooting','Why Has GTA San Andreas Stopped Loading?','Use the last screen you saw to diagnose a stalled download, WebGL warning, black screen, missing controls or a save that no longer appears.',`
<p>Before reloading, note what still works. A moving menu with a disabled start button points to a different problem from a frozen picture after ten minutes of driving. If the game still responds, save first. Avoid clearing site data while troubleshooting.</p>
<h2 id="graphics">Game loading paused</h2>
<p>The player checks for WebGL 2, WebAssembly and workers. If one is unavailable, the page can still display this guide. Open the site in a full browser and check for updates. In browsers that expose a graphics acceleration setting, make sure it is enabled and restart the browser after saving your work.</p>
<p>On a managed Chromebook, the administrator may control acceleration. Ask whether WebGL 2 is available on your device. Avoid changing experimental flags or bypassing managed settings. The model name alone does not tell you what the browser can run.</p>
<h2>The menu opens but Start Game stays disabled</h2>
<p>Menu artwork can appear before the opening world is ready. On a first visit, leave the tab in front and let the transfer finish. If you switched between Wi-Fi and mobile data midway, wait until one connection is stable before retrying. Check whether your network needs a sign-in page.</p>
<p>If a progress value stops changing, write down the exact label beside it. A download and the work of preparing data for the renderer can take different amounts of time. Repeated refreshes may restart the same operation. Try one reload on a stable connection. If it stops in exactly the same place again, include that detail in your report.</p>
<h2 id="black-screen">The picture goes black</h2>
<p>First exit fullscreen. If you can still hear the game, pause it and check whether the image returns in a smaller view. Close other graphics-heavy tabs and restart the browser if the problem persists. If the screen went black immediately after switching apps on a phone, the operating system may have suspended the tab or released its graphics resources.</p>
<p>If the player works in a new browser profile, compare extensions and site permissions. Leave your original profile intact so you can return to its saves. If it fails only on another website, <a href="/embed" target="_blank" rel="noopener">open the player directly</a> to rule out restrictions imposed by the enclosing page.</p>
<h2>The tab closes or stutters</h2>
<p>A tab that disappears without an in-game message may have run out of available memory. Close unused applications and try again after the device cools. Where available, lower graphics and population settings in Display. Test the same route after a single change. This helps distinguish a demanding intersection from a slowdown affecting every area.</p>
<h2 id="input">Controls or sound are missing</h2>
<p>Click or tap inside the player after using a page link. A browser can keep keyboard focus on the last button you used. If Escape only releases the pointer, check the menu before pressing it again. For silent playback, check tab mute and device volume, then interact with the game. Some browsers wait for a gesture before starting audio.</p>
<p>On a phone, turn the device sideways and check rotation lock. Touch actions change with the current activity. If a touchscreen laptop starts with mouse controls, see the <a href="/guide/#touch">touch override links</a>. Save before switching modes because those links reopen the page.</p>
<h2 id="missing-save">My save is missing</h2>
<p>Check the full address, browser profile and device you used last time. A game embedded on another domain can have its own storage partition. Reopen the original page and choose Start Game → Load Game. Do not create a replacement save in the same slot until you have checked. Clearing browser data or leaving private browsing may remove local progress. There is no account-based restore tool here.</p>
<h2>Send a useful report</h2>
<p>Include the device model, browser version, site address, exact message and the last action that worked. Mention whether it happened on a direct visit or in an iframe. A cropped screenshot is useful if it hides personal details. <a href="/contact/">Contact the developer</a> or review the <a href="/requirements/">requirements</a> before trying another device.</p>`)

add('about','About Us','About the San Andreas Browser Website','Meet Muhammad Ahsan, the developer maintaining this independent website, and learn how its browser player, guides and support resources fit together.',`
<p>When you open this site, the player comes first. Everything below it is here to answer the questions that come up a few minutes later. How do I get on the bike? Where did my save go? Why does the menu work on my phone while the world struggles to load?</p>
<h2>Who looks after the site?</h2>
<p>Muhammad ${developer} maintains the website, its browser integration and the player guides. The <a href="https://github.com/developwithAhsan/web-gta">project repository</a> builds on the work of <a href="https://github.com/sir-teo/web-gta">sir-teo and contributors</a>. This is an independent project. Rockstar North developed the original Grand Theft Auto: San Andreas and Rockstar Games published it. This site has no official affiliation with them.</p>
<h2>What runs in the browser?</h2>
<p>Your browser downloads the code and game data it needs and runs the simulation on your device. A desktop with a mouse and a phone using touch controls can display the same location quite differently. The guides describe this player’s menus and bindings. A shortcut from a console guide may do something else here.</p>
<p>We keep the articles separate from the rendering code. If your device cannot draw the game, you can still read the <a href="/requirements/">compatibility notes</a>, look up the controls or send a bug report. The <a href="/embed">standalone player</a> uses the same build without the rest of the homepage.</p>
<h2>Help improve the guides</h2>
<p>If a control works differently on your device, tell us the label shown on your screen and what happened when you pressed it. Include your browser and whether you were playing in a frame. That makes a report easier to reproduce than a general description of poor performance.</p>
<p>Use <a href="/contact/">Contact Us</a> for corrections and accessibility feedback. Use the <a href="/copyright/">copyright and takedown page</a> for questions about a particular image, file or credit.</p>`)

add('contact','Contact Us','Contact Ahsan About the Browser Player','Report a loading problem, flag an incorrect control, ask about an embed or contact Muhammad Ahsan about website accessibility and credits.',`
<p>Email Muhammad Ahsan at ${mail}. Include a short subject such as “Black screen after Start Game on ChromeOS” or “Touch controls overlap in landscape”. There is no account or support form to complete.</p>
<h2>For a technical issue</h2>
<p>Include the page address, device model, operating system, browser version and the last step that worked. Say whether you opened the player directly or inside another site. If you can repeat the issue, list the steps in order. For a display problem, a cropped screenshot is often more useful than a long description.</p>
<p>Remove names, notifications and account details from screenshots. Never send passwords, browser cookies, private save files or full game archives. You can also try the <a href="/troubleshooting/">loading checklist</a> first.</p>
<h2>For other requests</h2>
<p>For a guide correction, link to the section and include the label you see in the player. For privacy requests, see the <a href="/privacy-policy/">Privacy Policy</a>. Rights holders can use the <a href="/dmca/">copyright notice checklist</a>.</p>`)

const date = '<p class="date">Effective December 27, 2026</p>'
add('privacy-policy','Privacy Policy','Privacy Policy for the San Andreas Browser Site','Learn what the player saves on your device, what hosting and email providers may receive, and how to manage cookies, cached game files and privacy requests.',date+`
<p>Muhammad Ahsan operates this independent website. This policy covers the pages we serve and our player when another website embeds it. You can use the site without creating an account.</p>
<h2>Requests to the site</h2>
<p>Cloudflare serves the pages, scripts, images and game files. To deliver and protect those requests, Cloudflare may process your IP address, the URL requested, time, browser and device headers, referring site and response details. Technical logs may be used for reliability, traffic measurement and abuse prevention. Provider retention depends on the service and its settings. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</a>.</p>
<h2>What stays in your browser</h2>
<ul><li><strong>Local storage</strong> holds game progress and preferences such as audio, camera, controls and display settings. The website also remembers dismissal of the developer follow prompt.</li>
<li><strong>Browser cache and Cache Storage</strong> can retain scripts, textures and other game resources. A service worker helps the browser reuse previously fetched content. Saved games and downloaded resources are separate kinds of data.</li>
<li><strong>IndexedDB</strong> is a browser database. The current website does not use it for an account or cloud save system.</li></ul>
<p>The player uses browser capabilities such as graphics support and touch availability locally. We do not offer server backup or automatic transfer of campaign saves between devices. Stored data can remain until you delete it, storage is evicted or a private session ends.</p>
<h2>Cookies, ads and external sites</h2>
<p>The website code does not set advertising cookies or include Google AdSense, third-party advertising pixels or a separate visitor analytics script. Hosting and security services may use cookies when needed to handle traffic or security checks. This site does not sell personal information.</p>
<p>Opening a social or portfolio link takes you to another service with its own policies. If you play in an iframe, the surrounding website can collect information independently. Your browser may block or separate that frame’s storage. Opening the player here may therefore show different saves.</p>
<h2>Email and retention</h2>
<p>Contact links open your email software. Sending a message shares your address, text and any attachments with the operator and email providers. Messages are used to answer your request, investigate reports or address legal obligations. We keep correspondence as needed for those purposes and related disputes, then delete it when no longer needed. Copyright notices may have to be shared with affected parties.</p>
<h2>Your choices and security</h2>
<p>You can block storage or clear data in your browser’s site settings. <strong>Deleting site data can permanently remove your saves.</strong> Use your own browser profile on a shared device. HTTPS protects data in transit, but no storage or communication method is risk-free.</p>
<p>Depending on where you live, you may have rights to access, correct, delete, restrict or object to processing of personal information, or to contact a privacy authority. Email ${mail} with enough context to locate the relevant correspondence. We may need to confirm your identity. We cannot remotely edit data held only on your device.</p>
<h2>Children and updates</h2>
<p>The game contains mature content. This site is not directed to children. If a child has sent personal information, a parent or guardian can contact us to request removal. We will post changes on this page and revise its effective date.</p>`)

add('terms','Terms of Service','Terms of Service for the Browser Player','Read the conditions for accessing the website, using the hosted player, embedding it on another site and looking after your local progress.',date+`
<p>These terms apply when you use this website or its hosted player. If you do not agree, discontinue use. Only access the service where you are permitted to do so under applicable law, age restrictions and any relevant licence terms. The game includes violence, strong language and mature themes.</p>
<h2>Using the website</h2>
<p>Use the site lawfully and respect other visitors and rights holders. Do not interfere with availability, overload the service, evade access restrictions, inject deceptive controls, collect other visitors’ information or misrepresent the site as an official product. You are responsible for your device, connection and data charges.</p>
<h2>Ownership and embedding</h2>
<p>The website’s original writing and integration are separate from the game and third-party materials. Rockstar Games and the respective rights holders retain their rights. Software components remain subject to their own licences. These terms do not transfer ownership or grant permission to extract, resell or redistribute underlying files.</p>
<p>To display the hosted player, use the <a href="/#embed">provided iframe</a> without disguising its origin, covering its controls or implying endorsement. You are responsible for the permissions, disclosures and audience suitability of your own website. Embedding may be limited if it is misused.</p>
<h2>Availability and saved games</h2>
<p>The game may change or be interrupted during maintenance. Browser updates, device limits and storage settings can affect compatibility. Save locally before leaving a session. We do not guarantee uninterrupted access, permanent storage or recovery of lost progress.</p>
<h2>Messages and third parties</h2>
<p>Only send information you are entitled to share. We may use a report and its attachments to investigate and respond. External links and hosting services have their own terms. See the <a href="/privacy-policy/">Privacy Policy</a> for data handling.</p>
<h2>Limits and changes</h2>
<p>The site is provided as available. To the extent permitted by law, the operator disclaims implied warranties and liability for indirect loss arising from use or interruption of the service. Nothing here limits rights or remedies that cannot legally be excluded. Changes will appear here with an updated date. Direct questions to ${mail}.</p>`)

add('disclaimer','Disclaimer','Independent Website and Gameplay Disclaimer','Understand the relationship between this independent site and the original game, how browser features may differ and where to report inaccuracies.',`
<p>This website is independently maintained by Muhammad Ahsan. It is not an official Rockstar Games or Take-Two Interactive website and is not sponsored or endorsed by either company. The game name identifies the subject of this site.</p>
<h2>Versions and performance</h2>
<p>The browser implementation can differ from PC, console and mobile releases in controls, rendering, mission behavior and available features. A screenshot records one scene on one device. It cannot predict your frame rate or whether the entire campaign will work on your hardware.</p>
<p>Check your connection and storage before playing on a metered or shared device. See <a href="/requirements/">Browser Requirements</a> for practical checks. Game content includes mature themes. Follow the age guidance and rules applicable where you live.</p>
<h2>External resources</h2>
<p>Linked sites maintain their own content and policies. A link does not imply a partnership. Please <a href="/contact/">report inaccurate instructions</a> or use <a href="/copyright/">Copyright and Takedown</a> to flag a rights issue.</p>`)

add('copyright','Copyright and Takedown','Copyright, Credits and Takedown Requests','Find credits for the original game and browser website, request an attribution correction or report specific material for removal or restriction.',`
<h2>Credits and ownership</h2>
<p>Rockstar North developed Grand Theft Auto: San Andreas. Rockstar Games published it. Names, trademarks, artwork, characters, audio, software and other game materials belong to their respective rights holders. The site’s copyright notice covers its original editorial and website material only.</p>
<p>The <a href="https://github.com/developwithAhsan/web-gta">browser project</a> builds on work by <a href="https://github.com/sir-teo/web-gta">sir-teo and contributors</a>. Individual software and font licences remain in effect. Website integration and guides are maintained by Muhammad Ahsan.</p>
<h2>Ask for a correction or removal</h2>
<p>Email ${mail} with the subject “Copyright review”. Include the specific page or file address, the work involved, your relationship to it and the change you are requesting. For an image in the gallery, include its caption. If a page on another site embeds the player, identify both addresses so we can distinguish the hosted material from the surrounding page.</p>
<p>We will review the report, request clarification when necessary and correct credits, restrict access or remove material where appropriate. If you intend to send a formal US copyright notice, use the <a href="/dmca/">DMCA notice and counter-notice instructions</a>.</p>`)

add('dmca','DMCA','DMCA Notices and Counter-Notifications','What to include in a copyright notice or counter-notification, where to send it and how the website handles reports of mistaken removal.',`
<p>Send a copyright notice to Muhammad Ahsan at ${mail} with the subject “DMCA notice”. This is the operator’s contact address. We make no claim of registered agent status. For general credit corrections, see <a href="/copyright/">Copyright and Takedown</a>.</p>
<h2>What to include in a notice</h2>
<ol><li>Identify the work you own or represent. For several works on this site, provide a representative list.</li>
<li>Identify each item at issue and supply the precise URLs and details needed to find it.</li>
<li>Give your name, mailing address, telephone number and email address.</li>
<li>State your good-faith belief that the owner, its representative and the law do not authorize the disputed use.</li>
<li>Confirm that the information is accurate and state under penalty of perjury that you are authorized to act for the owner of the exclusive right involved.</li>
<li>Include the owner’s or authorized representative’s physical or electronic signature.</li></ol>
<h2>Review and response</h2>
<p>We review notices promptly and may seek missing details, remove or restrict access and notify affected contributors as appropriate. Relevant information may be shared to address the claim. Do not include unrelated sensitive data.</p>
<h2>If material was removed by mistake</h2>
<p>Where the US counter-notification process applies, send a signed counter-notice identifying what was removed and its former location. Include your name, address and telephone number. State under penalty of perjury that you believe in good faith that a mistake or misidentification led to removal.</p>
<p>Include consent to the jurisdiction of the US federal district court covering your address, or, if outside the US, a judicial district where the service provider may be found. Agree to accept service of process from the original complainant or their agent. A counter-notice may be forwarded to the claimant. Restoration depends on the applicable process and any court action.</p>
<p>Misrepresentations may have legal consequences. Review the <a href="https://www.copyright.gov/512/">US Copyright Office guidance on Section 512</a> or seek qualified advice if you are unsure how to proceed.</p>`)
