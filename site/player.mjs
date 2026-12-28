import {readFileSync,readdirSync} from 'node:fs'
import {serviceWorkerSource, shellVersion} from '../scripts/serviceWorker.mjs'

// Keep the Vite game entry, assets and inline start-package code in one document.
export function makePlayer(original, write) {
  const title = '<title>GTA San Andreas Browser Player</title><meta name="robots" content="noindex,follow">'
  const elements = []
  const html = original.replace('<div id="game-menu"', '<div id="game-menu" data-boot').replace('<title>San Andreas</title>', title)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>|<link rel="(?:modulepreload|preload)"[^>]*>/g, tag => {
      elements.push(tag)
      return ''
    })
  if (!elements.some(tag => tag.includes('type="module"')) || !elements.some(tag => tag.includes('__startScenePack'))) throw Error('Check the Vite player entry')
  const player = html.replace('</head>', `<style>
    body:has(#orientation:not([hidden])) #app{visibility:hidden}
    body {height:100dvh}
    ::selection{background-color:#a8e6aa;color:#101311;text-shadow:none}
    body:has(#orientation:not([hidden])),body:has(#app[hidden]) {background:#151917 url('/title-street.jpg') center/cover fixed}
    .player-note,#expand,#direct,#restore-alert {position:fixed;z-index:10000;color:#fff;background:#101813f5;border:1px solid #ffffff40;border-radius:8px;font:16px/1.5 Arial,sans-serif}
    .player-note{top:50%;left:50%;transform:translate(-50%,-50%);padding:24px;width:min(90%,430px);text-align:center;max-height:95dvh;overflow:auto}
    .player-note strong{display:block;font-size:21px}.player-note p{margin:8px 0}.player-note a,#direct{color:#adf5bd}
    #expand,#direct,#restore-alert{right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));padding:9px;cursor:pointer;line-height:1}
    #expand svg{display:block}#close-alert{position:absolute;right:0;top:0;width:40px;height:40px;cursor:pointer;font-size:22px;color:white;border:0;background:none}
    #restore-alert{left:12px;right:auto}#orientation svg{margin:8px auto 18px}
    @media(prefers-reduced-motion:no-preference){#orientation svg{animation:turn 2.8s infinite ease-in-out}@keyframes turn{0%,20%{transform:rotate(0)}55%,95%{transform:rotate(-90deg)}}}
    @media(pointer:coarse){body:has(.world):has(#game-menu[hidden]) #expand{display:none}}
    ${readFileSync('site/settings.css','utf8')}
    </style></head>`).replace('</body>', `
    <div id="stage-controls" hidden><button id="expand" aria-label="Toggle fullscreen" title="Toggle fullscreen"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg></button><a href="/embed" id="direct" target="_blank" rel="noopener" hidden>Open player</a></div>
    <div class="player-note" id="orientation" hidden><svg width="38" height="48" viewBox="0 0 38 48" fill="none" stroke="#acf0b8" stroke-width="3"><rect x="6" y="2" width="26" height="44" rx="5"/><path d="M16 40h6"/></svg><strong>Rotate your device</strong><p>Turn your phone sideways to play.</p></div>
    <div class="player-note" role="alert" id="compat" hidden><button id="close-alert" aria-label="Dismiss warning">×</button><strong>Game loading paused</strong><p id="reason"></p><a href="/troubleshooting/#graphics" target="_blank" rel="noopener">Why did loading stop?</a> · <a href="/embed" target="_blank" rel="noopener">Open player</a></div>
    <button id="restore-alert" hidden>Game loading paused</button>
    <template id="game-entry">${elements.join('\n')}</template>
    <script>${readFileSync('site/player.js','utf8')}</script>
    </body>`)
  write('embed.html',player)
  // The empty relative URL resolves to the scope root, without a redirect from /index.html.
  const urls = JSON.parse(readFileSync('dist/sw.js','utf8').match(/,SHELL=(\[.*?\]);/)[1])
  if (urls[0] !== 'index.html') throw Error('Unexpected service worker shell')
  urls[0] = 'embed'
  urls.push('', ...readdirSync('dist/site').filter(file=>/\.(css|js|woff2|webp)$/.test(file)).map(file=>'site/'+file))
  const stable = new Map(urls.filter(u=>!u.startsWith('assets/')).map(u=>[u,u==='embed'?player:readFileSync('dist/'+(u||'index.html'))]))
  write('sw.js', serviceWorkerSource(urls,shellVersion(urls,stable)))
}
