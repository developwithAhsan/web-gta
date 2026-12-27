import {credit} from './articles.mjs'

export const title = 'Play GTA San Andreas Online | Free in Browser'
const opening = 'Play GTA San Andreas (2004) free in your browser with PC and mobile touch controls.'
const features = 'Explore San Andreas, complete missions, and use cheat codes on PC.'
export const description = opening+' '+features
export const faq = [
  ['Can I play GTA San Andreas online in my browser?', 'Yes. You can play Grand Theft Auto: San Andreas on this website. Scroll up to the player, wait for Start Game and choose New Game to begin. Online access here means a single-player game running in your browser.'],
  ['Do I need to install an app?', 'No separate game client is needed. Your browser still downloads scripts, models, textures and other game data, so the first visit can use a significant amount of data.'],
  ['Can I play on Android, iPhone or iPad?', 'Open this page in a current mobile browser such as Chrome on Android or Safari on iOS. Turn your device sideways. Graphics support, available memory and fullscreen behavior vary by device.'],
  ['Will it work on a Chromebook?', 'It can, provided your browser can run WebGL 2, WebAssembly and web workers. Close unused tabs and check that your school or work profile allows hardware acceleration.'],
  ['Which browser should I use? Is WebGPU required?', 'Try an updated Chrome, Edge, Firefox or Safari browser. This player uses WebGL 2 for graphics and WebAssembly for physics. It does not require WebGPU.'],
  ['Why is the first load slow?', 'The start button waits for the opening world data. Some files can be reused on a later visit, while new streets, interiors and scenes can still trigger downloads.'],
  ['What if the screen is black or loading stops?', 'Exit fullscreen, check the connection and close other graphics-heavy tabs. If the player never starts, look for a WebGL warning. Try the troubleshooting guide before clearing any browser data.'],
  ['How do I use fullscreen?', 'Choose Fullscreen below the player. Press Escape or use your device’s exit gesture to leave. If your browser limits fullscreen in a frame, open the standalone player.'],
  ['Can I change the touch controls?', 'Yes. Open Controls in the player to adjust layout and steering. If a hybrid device shows the wrong controls, save first, then use the touch override links in How to Play.'],
  ['Can I use a keyboard, mouse or controller?', 'Yes. Click inside the game first. Use WASD to move and the mouse to look around. For a compatible gamepad, connect it and press a button with the player in focus.'],
  ['How do I use GTA San Andreas cheat codes on PC?', 'Click inside the game and type the code during gameplay with the pause menu closed. Type HESOYAM to restore health and armor and add $250,000, or type KANGAROO to jump higher. Look for the confirmation message in the game.'],
  ['Where is my progress saved?', 'Choose a slot at a save point. Return to this site in the same browser profile, then select Start Game and Load Game. A different device, address or embedded website may have separate storage.'],
  ['Will clearing site data delete my saves?', 'It can. Your browser holds local progress as well as cached files. Avoid clearing site storage or ending a private session if you need to keep a save.'],
  ['Can I join a multiplayer server?', 'No. This player runs a single-player campaign. There is no multiplayer lobby or server browser.'],
  ['How do I put the game on my website?', 'Copy the iframe in Embed on your site and paste it into an HTML block. Keep the fullscreen permission and test the published page. Some site editors restrict external frames.'],
  ['How can I contact the developer?', 'Use Contact Us in the footer to email Ahsan. Include your device, browser version, the page address and the last action that worked.']
]
const scenes = [
  ['grove','Ganton','CJ looking across the Grove Street cul-de-sac at a parked car'],
  ['strip','Las Venturas','CJ on a Las Venturas boulevard beside a police car at sunset'],
  ['square','Los Santos','CJ on a downtown Los Santos street near City Hall'],
  ['pier','Santa Maria Beach','CJ standing on the pier at Santa Maria Beach with the ocean behind him']
]
export function home(origin,icon,escape) {
  const code = `<iframe
  src="${origin}/embed"
  title="GTA San Andreas Browser Player"
  width="960" height="540" loading="lazy"
  allow="fullscreen; gamepad; autoplay" allowfullscreen
  style="width:100%;height:auto;aspect-ratio:16/9;border:0">
</iframe>`
  return `
  <a class="skip" href="#about">Skip to game information</a>
  <main>
  <section id="player" aria-label="GTA San Andreas player">
    <iframe id="session" title="GTA San Andreas Browser Player" allow="fullscreen; gamepad; autoplay" allowfullscreen></iframe>
    <script>document.getElementById('session').src='/embed'+location.search</script>
    <noscript><p>Enable JavaScript to play. You can still read the guide below.</p></noscript>
  </section>
  <nav class="bar" aria-label="Player shortcuts"><div class="wrap row">
    <a href="#about">${icon('down')} Game info</a>
    <a href="#embed" class="wide">${icon('code')} Embed</a>
    <a href="#faq" class="wide">FAQs</a>
    <a href="/guide/" target="_blank" rel="noopener" class="push">${icon('pad')} Controls</a>
    <a href="/troubleshooting/" target="_blank" rel="noopener" class="wide">${icon('help')} Help</a>
    <button id="screen">${icon('full')} Fullscreen</button>
  </div></nav>
  <div class="wrap">
    <section id="about" class="block">
      <div class="tag">Single player &nbsp; / &nbsp; Open world</div>
      <h1>${title}</h1>
      <p class="lead"><strong><em>${opening.replace(/GTA San Andreas \(2004\)|PC|mobile touch controls/g,'<span>$&</span>')}</em></strong> ${features.replace('cheat codes','<strong>cheat codes</strong>')}</p>
      <div class="split">
        <div><h2>About GTA San Andreas</h2>
        <p>Five years after leaving Los Santos, Carl “CJ” Johnson returns for his mother’s funeral. His first trip home ends in an alley with a bicycle. The ride back to Grove Street introduces the neighborhood you’ll spend the next few hours trying to hold together.</p>
        <p>Follow the story from Los Santos through the countryside, up the hills of San Fierro and out to the casinos of Las Venturas. Between missions, try a different route across town, change CJ’s clothes or haircut, work on his driving skills or take a taxi shift.</p>
        <p>This independent browser version runs on your device. The browser downloads game data as you play, with no separate client to install. Controls and mission behavior can differ from other editions.</p>
        <div class="credit">Website &amp; browser integration · ${credit}</div></div>
        <figure id="gallery" aria-label="Gameplay screenshots" aria-roledescription="carousel">
          <div class="shots">${scenes.map(([file,name,alt],i)=>`<img loading="lazy" decoding="async" width="1152" height="648" src="/site/${file}.webp" alt="${alt}" data-name="${name}" aria-hidden="${!!i}">`).join('')}</div>
          <figcaption class="row"><span id="count">01 / 04</span><strong id="place">${scenes[0][1]}</strong>
          <button class="push" id="prev" aria-label="Previous image">${icon('left')}</button>
          <button id="pause" aria-label="Pause slideshow">${icon('pause')}</button>
          <button id="next" aria-label="Next image">${icon('right')}</button></figcaption>
        </figure>
      </div>
    </section>
    <section id="embed" class="block split">
      <div><div class="tag">${icon('code')} Player</div><h2>Embed on your site</h2>
      <p>Paste this code into an HTML block to show just the game. The frame scales with the width of your page. Keep the fullscreen and gamepad permissions so visitors can use them where supported.</p>
      <a class="external" href="${origin}/embed" target="_blank" rel="noopener">${origin}/embed ${icon('arrow')}</a></div>
      <div class="snippet"><div class="row"><b>HTML</b><span id="status" role="status"></span><button class="push" id="copy">${icon('copy')} Copy code</button></div>
      <pre tabindex="0"><code>${escape(code)}</code></pre></div>
    </section>
    <section id="faq" class="block split"><div><div class="tag">Player support</div><h2>Frequently asked questions</h2><p>Need a hand with a specific issue?</p>
    <div class="links"><a href="/guide/">How to Play ${icon('arrow')}</a><a href="/requirements/">Browser Requirements ${icon('arrow')}</a><a href="/troubleshooting/">Troubleshooting ${icon('arrow')}</a></div></div>
    <div>${faq.map(([q,a],i)=>`<details ${!i?'open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
    <section id="quick" class="block"><div class="tag">Quick guide</div><h2>Your first few minutes</h2>
      <div class="trio"><div><h3>Get around</h3><p>Click inside the game. Use WASD to move, Shift to sprint and Space to jump. Stand beside the bike and press F. In a car, use W to accelerate and S to slow down. Open the map with M.</p></div>
      <div><h3>Play on a phone</h3><p>Turn your phone sideways. Steer with the left stick and drag on the right to look around. Tap the radar to see the map. The buttons change when you climb into a vehicle.</p></div>
      <div><h3>Keep your progress</h3><p>Choose a slot at a save point before leaving. Saves stay in this browser profile. A bookmark won’t transfer a save to a different device. Read about <a href="/privacy-policy/">local storage</a>.</p></div></div>
      <h3>How the browser runs the game</h3><p>Three.js draws the city using WebGL 2. The Rapier physics engine runs through WebAssembly, and workers prepare game data in the background. A first visit needs a stable connection. On a low-memory laptop, close unused tabs before you start. If the screen goes black, <a href="/troubleshooting/">check the loading guide</a> before resetting your browser.</p>
      <a class="external" href="#player">Back to the game ↑</a>
    </section>
  </div></main>`
}
