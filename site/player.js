// Run in the player document. The game owns all game UI and input bindings.
(() => {
  // The iframe has its own document. Keep mouse down/up available for aiming.
  document.addEventListener('contextmenu', event => event.preventDefault(), {capture:true})
  const byId = id => document.getElementById(id)
  const rotate = matchMedia('(orientation:portrait) and (pointer:coarse)')
  const warning = byId('compat')
  const stage = byId('stage-controls')
  const full = byId('expand')
  const game = byId('app')
  // The title controller exposes Options only after installing the start scene.
  // An enabled Play button alone can also mean a retry after a failed download.
  const menu = byId('game-menu')
  const options = byId('title-options')
  const play = byId('play')
  const ready = new MutationObserver(() => {
    if (options.hidden || play.disabled || play.hidden) return
    ready.disconnect()
    menu.removeAttribute('data-boot')
    if (document.hasFocus() && (document.activeElement === document.body || menu.contains(document.activeElement))) {
      play.focus({preventScroll:true})
    }
  })
  ready.observe(menu, {subtree:true, attributes:true, attributeFilter:['hidden','disabled']})
  for (const panel of menu.querySelectorAll('.audio-panel,.display-panel,.controls-panel')) {
    const hint = document.createElement('p')
    hint.className = 'menu-keys'
    hint.textContent = '↑ ↓ Move   ·   ← → Adjust   ·   Enter Select   ·   Esc Back'
    panel.append(hint)
  }
  let booted = false
  let failed = false
  let inHome = false
  try { inHome = parent !== self && parent.document.querySelector('#session')?.contentWindow === self } catch {}
  function warn(reason) {
    failed = true
    game.hidden = true
    byId('orientation').hidden = true
    byId('reason').textContent = reason
    warning.hidden = false
  }
  function start() {
    byId('orientation').hidden = !rotate.matches || failed
    if (booted || failed || rotate.matches) return
    let gl
    try { gl = document.createElement('canvas').getContext('webgl2') } catch {}
    if (!gl) return warn('WebGL 2 is unavailable. Check graphics acceleration or try another browser.')
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    if (typeof WebAssembly !== 'object' || !window.Worker) return warn('This player needs WebAssembly and web workers. Open it in a current browser.')
    booted = true
    // Release the existing prefetch, module and preload hints together, once.
    for (const source of byId('game-entry').content.children) {
      const node = document.createElement(source.localName)
      for (const attr of source.attributes) node.setAttribute(attr.name, attr.value)
      node.textContent = source.textContent
      if (node.type === 'module') node.onerror = () => warn('The game script could not load. Check your connection and reload this page.')
      document.head.append(node)
    }
  }
  stage.hidden = inHome
  full.hidden = !document.fullscreenEnabled && !document.documentElement.webkitRequestFullscreen
  full.onclick = async () => {
    try {
      const root = document.documentElement
      if (document.fullscreenElement || document.webkitFullscreenElement) await (document.exitFullscreen || document.webkitExitFullscreen).call(document)
      else await (root.requestFullscreen || root.webkitRequestFullscreen).call(root)
    } catch { full.hidden = true; byId('direct').hidden = false }
  }
  byId('close-alert').onclick = () => { warning.hidden = true; byId('restore-alert').hidden = false }
  byId('restore-alert').onclick = () => { warning.hidden = false; byId('restore-alert').hidden = true }
  if (inHome) {
    // On a fresh visit keyboard focus is in the parent, outside the iframe.
    // Only claim menu input while the title is visible at the top of the page.
    const focusTitle = event => {
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey ||
          event.target !== parent.document.body || parent.scrollY > 1 ||
          menu.dataset.mobileTitle !== 'home' || menu.hasAttribute('data-boot') ||
          !play.getClientRects().length || play.disabled || parent.getSelection()?.toString()) return
      if (!['Enter','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return
      event.preventDefault()
      const buttons = [...menu.querySelectorAll('.menu-actions button:enabled')].filter(b => b.getClientRects().length)
      const step = event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1 : 1
      const target = event.key === 'Enter' ? play : buttons[(buttons.indexOf(play)+step+buttons.length)%buttons.length]
      target.focus({preventScroll:true})
      if (event.key === 'Enter') play.click()
    }
    parent.addEventListener('keydown',focusTitle)
    window.addEventListener('pagehide',()=>parent.removeEventListener('keydown',focusTitle))
    // Allow a wheel or a swipe on the title backdrop to reach the article.
    // Once play begins, leave movement, zoom and weapon selection to the game.
    const canScroll = target => !document.fullscreenElement && !parent.document.fullscreenElement &&
      (failed || rotate.matches || parent.scrollY > 2 || (byId('game-menu')?.getClientRects().length &&
      !target.closest('select,input,textarea,.controls-panel,.display-panel,.audio-panel')))
    window.addEventListener('wheel', e => {
      if (!e.ctrlKey && canScroll(e.target)) parent.scrollBy(0, e.deltaY * (e.deltaMode === 1 ? 16 : 1))
    }, {passive:true})
    let y
    window.addEventListener('touchstart', e => {
      y = e.touches.length === 1 && canScroll(e.target) ? e.touches[0].clientY : undefined
    }, {passive:true})
    window.addEventListener('touchmove', e => {
      if (y === undefined || e.touches.length !== 1) return
      const next = e.touches[0].clientY
      parent.scrollBy(0, y-next)
      y = next
    }, {passive:true})
  }
  rotate.addEventListener('change',start)
  start()
})()
