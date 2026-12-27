document.addEventListener('contextmenu', event => event.preventDefault(), {capture:true})

const id = name => document.getElementById(name)
id('year').textContent = new Date().getFullYear()
const gallery = id('gallery')
if (gallery) {
  const images = [...gallery.querySelectorAll('img')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let current = 0, timer, paused = reduced.matches, visible = false
  function change(step) {
    for (const effect of gallery.querySelector('figcaption').getAnimations?.({subtree:true}) ?? []) {
      if (effect.animationName === 'elapsed') effect.currentTime = 0
    }
    const next = (current + step + images.length) % images.length
    images[current].setAttribute('aria-hidden','true')
    current = next
    images[current].setAttribute('aria-hidden','false')
    id('place').textContent = images[current].dataset.name
    id('count').textContent = '0'+(current+1)+' / 0'+images.length
  }
  function update() {
    clearInterval(timer)
    gallery.classList.toggle('moving',visible && !paused && !document.hidden)
    if (visible && !paused && !document.hidden) timer = setInterval(()=>change(1),6000)
    id('pause').setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
    id('pause').querySelector('path').setAttribute('d',paused?'M7 4v16l12-8z':'M8 5v14m8-14v14')
  }
  for (const [key,step] of [['prev',-1],['next',1]]) id(key).onclick=()=>{change(step);update()}
  id('pause').onclick=()=>{paused=!paused;update()}
  document.addEventListener('visibilitychange',update)
  reduced.addEventListener('change',()=>{paused=reduced.matches;update()})
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()},{threshold:.12}).observe(gallery)
  update()
  id('copy').onclick=async()=>{
    const code=document.querySelector('pre code')
    let copied=false
    try {await navigator.clipboard.writeText(code.textContent);copied=true}
    catch {
      const range=document.createRange()
      range.selectNodeContents(code)
      const selection=getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      try {copied=document.execCommand('copy')} catch {}
      if(copied) selection.removeAllRanges()
    }
    id('status').textContent=copied?'Copied!':'Selected. Use Copy.'
    setTimeout(()=>id('status').textContent='',3500)
  }
  const frame=id('session')
  const screen=id('screen')
  if(!document.fullscreenEnabled && !frame.webkitRequestFullscreen) {
    screen.lastChild.textContent=' Open player'
    screen.onclick=()=>window.open(frame.src,'_blank','noopener')
  } else screen.onclick=async()=>{
    try {await (frame.requestFullscreen || frame.webkitRequestFullscreen).call(frame); frame.focus()}
    catch {screen.lastChild.textContent=' Open player';screen.onclick=()=>window.open(frame.src,'_blank','noopener')}
  }
}

function followPrompt(){
  const key='sa-follow-dismissed'
  try{if(localStorage.getItem(key))return}catch{}
  const note=id('follow')
  let elapsed=0,shown=0
  const close=()=>{
    note.hidden=true
    clearInterval(tick)
    try{localStorage.setItem(key,'1')}catch{}
  }
  note.querySelector('button').onclick=close
  const tick=setInterval(()=>{
    const away=document.hidden || document.fullscreenElement || document.webkitFullscreenElement ||
      (id('player') && id('player').getBoundingClientRect().bottom>0)
    if(away){note.hidden=true;return}
    if(!document.hasFocus() || ++elapsed<60)return
    note.hidden=false
    if(!note.matches(':hover,:focus-within') && ++shown>=13)close()
  },1000)
}
followPrompt()

// Keep content visible even if scripting or motion is disabled.
if (gallery) {
  const paintSky = () => id('about').style.setProperty('--sky','url("/site/sunset.webp")')
  if ('IntersectionObserver' in window) {
    const backdrop = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      paintSky()
      backdrop.disconnect()
    }, {rootMargin:'0px 0px 20px'})
    backdrop.observe(id('about'))
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        reveal.unobserve(entry.target)
        if (motion.matches) entry.target.classList.add('arrive')
      }
    }, {rootMargin:'0px 0px -22px'})
    document.querySelectorAll('.block .tag, #about h1, #about .lead, #about .split>div, #gallery, .snippet, #faq>div:last-child, #quick .trio>div').forEach(item=>reveal.observe(item))
  } else paintSky()
}

