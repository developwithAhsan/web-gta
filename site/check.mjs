import {strict as assert} from 'node:assert'
import {readFileSync,existsSync} from 'node:fs'
import {pages} from './articles.mjs'

// The standalone subdirectory build does not generate the website.
if (process.env.BASE_PATH && process.env.BASE_PATH !== '/') process.exit(0)

const read = file => readFileSync('dist/'+file,'utf8')
const sitemap=read('sitemap.xml')
const origin=new URL(process.env.SITE_ORIGIN || 'https://playgtasa.cc').origin
const paths=['/',...Object.keys(pages).map(slug=>'/'+slug+'/'),'/sitemap/']
const titles=new Set(), descriptions=new Set()
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1])
assert.deepEqual(locations.sort(),paths.map(path=>origin+path).sort(),'Sitemap must contain each public URL exactly once')

// The generated robots file has one group. Only Cloudflare utility URLs
// may be blocked. The embed must remain crawlable for its noindex to be read.
const robots=read('robots.txt').trim().split(/\r?\n/).map(line=>line.trim()).filter(Boolean)
assert.deepEqual(robots.filter(line=>/^user-agent:/i.test(line)),['User-agent: *'])
assert.deepEqual(robots.filter(line=>/^disallow:/i.test(line)),['Disallow: /cdn-cgi/'])
assert.deepEqual(robots.filter(line=>/^sitemap:/i.test(line)),['Sitemap: '+origin+'/sitemap.xml'])
assert.ok(robots.includes('Allow: /') && robots.includes('Allow: /cdn-cgi/scripts/'))
const directives=read('_headers').split(/\r?\n(?=\S)/).filter(rule=>/x-robots-tag:/i.test(rule))
assert.deepEqual(directives.map(rule=>rule.trim()),['/embed\n  X-Robots-Tag: noindex'],'Only the standalone player should have a robots header')
for (const path of paths) {
  const html=read(path.slice(1)+'index.html')
  assert.equal([...html.matchAll(/<link\b[^>]*\brel=["']canonical["']/gi)].length,1,path+' must have one canonical URL')
  assert.ok(html.includes('rel="canonical" href="'+origin+path+'"'))
  assert.equal([...html.matchAll(/<h1>/g)].length,1)
  for(const [tag] of html.matchAll(/<meta\b[^>]*>/gi)){
    if(/name=["'](?:robots|googlebot)["']/i.test(tag)) assert.doesNotMatch(tag,/\b(?:noindex|none|nofollow)\b/i,path)
  }
  assert.ok(!html.includes('/assets/game-'))
  titles.add(html.match(/<title>(.*?)<\/title>/)[1])
  descriptions.add(html.match(/name="description" content="([^"]+)"/)[1])
  const graph=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
  assert.equal(graph.find(node=>node['@type']==='WebSite').url,origin+'/')
  const page=graph.find(node=>node.isPartOf)
  assert.equal(page.url,origin+path)
  assert.equal(page.isPartOf['@id'],origin+'/#website')
  if(path==='/'){
    assert.equal(html.match(/<h1>(.*?)<\/h1>/)[1],page.name)
    assert.equal(html.match(/<title>(.*?)<\/title>/)[1],page.name)
    assert.equal(html.match(/name="description" content="([^"]+)"/)[1],page.description)
    const lead=html.match(/<p class="lead">(.+?)<\/p>/)[1]
    assert.equal(lead.replace(/<[^>]+>/g,''),page.description)
    assert.ok(lead.startsWith('<strong><em>') && lead.includes('</em></strong>'))
    assert.ok(lead.includes('<strong>cheat codes</strong>'))
    assert.equal(graph.find(node=>node['@id']===page.mainEntity['@id']).url,origin+'/')
    assert.ok(html.includes('href="'+origin+'/embed"'))
    assert.ok(html.includes('src=&quot;'+origin+'/embed&quot;'))
  }else{
    const crumbs=graph.find(node=>node['@type']==='BreadcrumbList').itemListElement
    assert.deepEqual(crumbs.map(item=>item.item),[origin+'/',origin+path])
  }
  assert.ok(html.includes('property="og:url" content="'+origin+path+'"'))
  for (const key of ['og','twitter']) {
    assert.ok(html.includes(key+':title" content="'+html.match(/<title>(.*?)<\/title>/)[1]+'"'))
    assert.ok(html.includes(key+':description" content="'+html.match(/name="description" content="([^"]+)"/)[1]+'"'))
  }
  for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=new URL(href,origin+path)
    if(url.origin!==origin)continue
    const local=url.pathname.slice(1)
    const file=local==='embed'?'embed.html':local.endsWith('/') || !local?local+'index.html':local
    assert.ok(existsSync('dist/'+file),href)
    if(url.hash) assert.ok(read(file).includes('id="'+url.hash.slice(1)+'"'),href)
  }
}
for(const file of [...paths.map(p=>p.slice(1)+'index.html'),'embed.html','404.html']){
  const html=read(file)
  for(const [,tag] of html.matchAll(/(<img\b[^>]*>)/gi)) assert.match(tag,/\salt="[^"]+"/,file)
  for(const key of ['og','twitter']){
    assert.ok(html.includes(key+':image" content="'+origin+'/site/san-andreas-share.png"'),file)
    assert.ok(new RegExp(key+':image:alt" content="[^"]+"').test(html),file)
  }
}
assert.ok(existsSync('dist/site/san-andreas-share.png'))
assert.equal(titles.size,paths.length)
assert.equal(descriptions.size,paths.length)
const front=read('index.html')
const graph=JSON.parse(front.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
const pictures=[...front.matchAll(/<img [^>]*src="([^"]+)"/g)].map(match=>origin+match[1])
assert.ok(pictures.length>0)
assert.deepEqual([...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m=>m[1]),pictures)
assert.deepEqual(graph.find(node=>node['@type']==='VideoGame').screenshot,pictures)
const questions=graph.find(node=>node['@type']==='FAQPage').mainEntity
assert.deepEqual(questions.map(q=>[q.name,q.acceptedAnswer.text]),
  [...front.matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/g)].map(m=>m.slice(1)))
const guide=read('guide/index.html')
const {cheatEntries}=await import('../src/ui/cheatEntries.ts')
const codes=html=>[...html.matchAll(/<code>([A-Z]+)<\/code>/g)].map(m=>m[1]).sort()
const [enabled,disabled]=guide.split('<summary>Unavailable in this browser version')
assert.ok(front.includes('href="/guide/#cheats"') && guide.includes('id="cheats"'))
for (const unavailable of [true,false]) {
  const expected=cheatEntries.filter(row=>row.unavailable===unavailable).map(row=>row.code).sort()
  assert.deepEqual(codes(unavailable?disabled||'':enabled),expected)
}
const launch=front.indexOf("document.getElementById('session').src=")
for(const element of ['id="screen"','id="about"','id="gallery"','id="embed"','id="faq"','<footer']){
  assert.ok(front.includes(element)&&front.indexOf(element)<launch,element+' must precede player startup')
}
assert.ok(read('embed.html').includes('noindex'))
assert.ok(read('embed.html').includes('property="og:url" content="'+origin+'/embed"'))
assert.ok(!sitemap.includes(origin+'/embed'))
assert.ok(!read('embed.html').includes('<footer>'))
const missing=read('404.html')
assert.ok(missing.includes('noindex') && !missing.includes('rel="canonical"'))
assert.ok(!sitemap.includes(origin+'/404') && !missing.includes('<iframe'))
assert.ok(missing.includes('<h1>Page not found</h1>') && missing.includes('Error 404'))
for(const target of ['/#player','/sitemap/','/troubleshooting/']) assert.ok(missing.includes('href="'+target+'"'))
assert.ok(existsSync('dist/play/menu/bgmap.webp'))
console.log(paths.length+' pages verified, including metadata, internal links, JSON-LD and sitemap.')
