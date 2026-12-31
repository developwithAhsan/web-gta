import {readFileSync,mkdirSync,writeFileSync,cpSync} from 'node:fs'
import {pages,credit,address} from './articles.mjs'
import {home,title,description,faq,scenes} from './home.mjs'
import {makePlayer} from './player.mjs'

// Preserve the existing standalone distribution for subdirectory builds.
if (process.env.BASE_PATH && process.env.BASE_PATH !== '/') process.exit(0)
const origin = new URL(process.env.SITE_ORIGIN || 'https://playgtasa.cc').origin
const screenshots = scenes.map(([file]) => origin+'/site/'+file+'.webp')
const write = (path,data) => {
  mkdirSync('dist/'+path.split('/').slice(0,-1).join('/'),{recursive:true})
  writeFileSync('dist/'+path,data)
}
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths = {
  left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',down:'M12 3v17m-7-7 7 7 7-7',pause:'M8 5v14m8-14v14',arrow:'M5 19 19 5M6 5h13v13',
  code:'m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18',full:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  copy:'M9 9h12v12H9zM5 15H3V3h12v2',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3h.1',
  pad:'M7 6h10q4 0 5 11 0 4-6-1H8q-6 5-6 1Q3 6 7 6Zm0 3v4m-2-2h4m6 1h.1M18 10h.1',
  instagram:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0m1-5h.1',
  github:'M9 22v-4q-6-1-6-7 0-2 2-4-1-2 0-4l4 2q3-1 6 0l4-2q1 2 0 4 2 2 2 4 0 6-6 7v4M9 20q-4 1-5-2l-2-1',
  email:'M2 5h20v14H2zM2 6l10 7 10-7',portfolio:'M3 7h18v13H3zM9 7V4h6v3M3 12h18m-9 0v2'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
const network = {instagram:'https://www.instagram.com/ahsan0world/',github:'https://github.com/developwithAhsan',portfolio:'https://muhammad-ahsan.pages.dev/',email:'mailto:'+address,code:'/#embed'}
const socials = (n=5) => Object.entries(network).slice(0,n).map(([k,url])=>`<a aria-label="${k==='code'?'Embed':k}" href="${url}" ${url.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''}>${icon(k)}</a>`).join('')
const brand = '<a class="brand" href="/">San Andreas</a>'
const link = k=>`<a href="/${k}/">${pages[k].label}</a>`
const year = new Date().getUTCFullYear()
const footer = `<footer><div class="wrap">
  <div class="columns"><div>${brand}<p>Independent browser player and guides for GTA San Andreas.</p><span>${credit}</span></div>
  <nav aria-label="Explore"><h3>Explore</h3><a href="/">Home</a>${['guide','requirements','troubleshooting','about'].map(link).join('')}<a href="/#embed">Embed on Your Site</a></nav>
  <nav aria-label="Information"><h3>Information</h3>${['contact','privacy-policy','terms','disclaimer','dmca','copyright'].map(link).join('')}<a href="/sitemap/">Sitemap</a></nav>
  <div><h3>Connect</h3><div class="row social">${socials()}</div></div></div>
  <div class="fine">© <span id="year">${year}</span> San Andreas · Original website material only. All rights reserved.<br>Grand Theft Auto: San Andreas and its assets belong to Rockstar Games and their respective owners. This site is independent.</div>
  <div class="tea">Made with ❤️ and one cup of tea ☕</div></div></footer>
  <aside id="follow" hidden><button aria-label="Dismiss follow suggestion">×</button><strong>Follow the developer</strong><p>Get browser game updates from Ahsan.</p><div class="row social">${socials(2)}</div></aside>`
const header = `<header><div class="wrap row">${brand}<a class="push" href="/">Home</a><a class="wide" href="/guide/">How to Play</a><a href="/#player" class="cta">Play now</a></div></header>`
const routes = ['/',...Object.keys(pages).map(k=>'/'+k+'/'),'/sitemap/']
pages.sitemap = {label:'Sitemap',title:'San Andreas Website Sitemap',description:'Find the browser game, player guides, help pages, contact information and website policies in one place.',body:`<h2>Player and guides</h2><div class="links"><a href="/">Play GTA San Andreas</a><a href="/#about">About the game and screenshots</a><a href="/guide/#cheats">GTA San Andreas cheat codes</a><a href="/#embed">Embed on your site</a><a href="/#faq">Frequently asked questions</a>${['guide','requirements','troubleshooting'].map(link).join('')}</div><h2>Website and policies</h2><div class="links">${Object.keys(pages).slice(3).map(link).join('')}</div>`}
const homepageKeywords = [
  "gta san andreas online",
  "gta san andreas online play",
  "gta san andreas online play in browser",
  "gta san andreas online in browser",
  "gta san andreas online play in browser mobile",
  "gta san andreas online website play",
  "gta san andreas web edition online",
  "gta san andreas online play now free",
  "gta san andreas online free play",
  "gta san andreas online free game",
  "free gta san andreas online",
  "game gta san andreas online",
  "game gta san andreas online play free",
  "can you play gta san andreas online",
  "how to play gta san andreas online on laptop",
  "gta san andreas online mobile",
  "gta san andreas online for android",
  "gta san andreas online for pc",
  "gta san andreas online multiplayer",
  "project gta san andreas online",
  "gta san andreas definitive edition online play",
  "gta san andreas online release date",
  "gta san andreas online github",
  "existe el gta san andreas online",
  "gta sa online",
  "gta sa play online",
  "play gta sa online",
  "gta sa browser",
  "gta sa in browser",
  "gta sa online in browser",
  "play gta sa online browser",
  "can you play gta sa online",
  "how to play gta sa online in browser",
  "project gta sa online",
  "GTA San Andreas"
].join(', ')
function shareTags(url,name,summary) {
  const image=origin+'/site/san-andreas-share.png'
  const imageAlt='GTA San Andreas artwork of a man wearing an orange cap, sunglasses and a gold chain'
  return `<meta property="og:site_name" content="San Andreas Browser Player"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="${escape(name)}"><meta property="og:description" content="${escape(summary)}">
<meta property="og:image" content="${image}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="640"><meta property="og:image:height" content="640"><meta property="og:image:alt" content="${imageAlt}">
<meta name="twitter:card" content="summary"><meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="${imageAlt}"><meta name="twitter:title" content="${escape(name)}"><meta name="twitter:description" content="${escape(summary)}">`
}
function page(path,label,name,summary,body) {
  const url=origin+path, top=path==='/', missing=path==='/404.html'
  // Parse the full article and shortcut bar before starting the WebGL frame.
  const launch = top ? `<script>document.getElementById('session').src='/embed'+location.search</script>` : ''
  const graph=[
    {'@type':'WebSite','@id':origin+'/#website',name:'San Andreas Browser Player',url:origin+'/',inLanguage:'en',creator:{'@type':'Person',name:'Muhammad Ahsan',url:network.portfolio}},
    {'@type':path==='/about/'?'AboutPage':path==='/contact/'?'ContactPage':'WebPage','@id':url+'#webpage',url,name,description:summary,inLanguage:'en',isPartOf:{'@id':origin+'/#website'}}
  ]
  if (top) {
    graph[1].mainEntity = {'@id':url+'#game'}
    graph[1].primaryImageOfPage = {'@type':'ImageObject',contentUrl:screenshots[0],width:1152,height:648}
    graph[1].hasPart = {'@id':url+'#faq'}
    graph.push({
      '@type':'VideoGame','@id':url+'#game',name:'Grand Theft Auto: San Andreas',
      alternateName:['GTA San Andreas','GTA SA'],url,image:origin+'/site/san-andreas-share.png',
      screenshot:screenshots,gamePlatform:'Web browser',playMode:'https://schema.org/SinglePlayer',
      publisher:{'@type':'Organization',name:'Rockstar Games'}
    },{
      '@type':'FAQPage','@id':url+'#faq',url:url+'#faq',inLanguage:'en',
      mainEntity:faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))
    })
  } else {
    graph[1].breadcrumb = {'@id':url+'#breadcrumb'}
    graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:['Home',label].map((item,i)=>({'@type':'ListItem',position:i+1,name:item,item:i?url:origin+'/'}))})
  }
  return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${top?'<meta name="monetag" content="97a1c5d3a1f1d713749217923acfc8af">':''}
<title>${escape(name)}</title><meta name="description" content="${escape(summary)}">${top?'<meta name="keywords" content="'+escape(homepageKeywords)+'">':''}
${missing?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`}
<meta name="theme-color" content="#101311"><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=sa"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=sa">
${top?'<link rel="manifest" href="/manifest.webmanifest">':''}
${shareTags(url,name,summary)}
<link rel="preload" href="/site/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site/site.css"><script defer src="/site/site.js"></script></head>
<body>${top?body:missing?header+body:header+`<main class="article"><nav aria-label="Breadcrumb"><a href="/">Home</a> / ${label}</nav><h1>${label}</h1>${body}<a class="external" href="/">← Back to the game</a></main>`}${footer}${launch}</body></html>`
}
cpSync('site/static','dist/site',{recursive:true})
const playerTags=shareTags(origin+'/embed','GTA San Andreas Browser Player',description)
const originalPlayer=readFileSync('dist/index.html','utf8').replace('</head>',playerTags+'</head>')
write('index.html',page('/','Home',title,description,home(origin,icon,escape)))
makePlayer(originalPlayer,write)
for (const [slug,p] of Object.entries(pages)) write(slug+'/index.html',page('/'+slug+'/',p.label,p.title,p.description,p.body))
write('404.html',page('/404.html','Page not found','404 – Page Not Found | GTA San Andreas Online','Return to the game or browse the San Andreas site map.',`
  <main class="lost-road">
    <div class="wrap">
      <div>
        <div class="lost-code">Error 404</div>
        <h1>Page not found</h1>
        <p>This road ends here. The link may be out of date, or the address may be misspelled.</p>
        <div class="row"><a class="cta" href="/#player">${icon('pad')} Back to the game</a><a class="external" href="/sitemap/">Site map ${icon('right')}</a></div>
        <p class="lost-help">Game won’t load? <a href="/troubleshooting/">Get help</a></p>
      </div>
      <div class="lost-map" aria-hidden="true">
        <svg viewBox="0 0 320 320" fill="none">
          <path d="M65 225H127L157 195V147H215V110" stroke="#07140c" stroke-width="10" stroke-linejoin="round"/>
          <path d="M65 225H127L157 195V147H215V110" stroke="#aff3a9" stroke-width="5" stroke-linejoin="round"/>
          <path d="M46 210L82 225L46 240L53 225Z" fill="white" stroke="#07140c" stroke-width="3"/>
          <path d="M215 112Q188 85 188 71A27 27 0 1 1 242 71Q242 85 215 112Z" fill="#ffd480" stroke="#09110c" stroke-width="4"/>
          <path d="M207 66C207 54 224 55 224 65C224 72 215 71 215 77M215 85V86" stroke="#09110c" stroke-width="5" stroke-linecap="round"/>
        </svg>
      </div>
    </div>
  </main>`))
// Cloudflare's protected email links are not site pages. Keep its rendering
// scripts and image transforms accessible while excluding utility URLs.
write('robots.txt',`User-agent: *
Allow: /
Allow: /cdn-cgi/scripts/
Allow: /cdn-cgi/image/
Disallow: /cdn-cgi/

Sitemap: ${origin}/sitemap.xml
`)
const images = screenshots.map(src=>`<image:image><image:loc>${src}</image:loc></image:image>`).join('\n')
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes.map(path=>`<url><loc>${origin}${path}</loc>${path==='/' ? '\n'+images+'\n' : ''}</url>`).join('\n')}
</urlset>
`)
write('_headers',`/*
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/site/*
  Cache-Control: public, max-age=0, must-revalidate
/embed
  X-Robots-Tag: noindex
${routes.map(route=>route+"\n  Content-Security-Policy: frame-ancestors 'self'").join('\n')}
`)
write('_redirects','/embed/ /embed 301\n')
