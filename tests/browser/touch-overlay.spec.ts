import {test,expect} from '@playwright/test';
import {endStoryMission,stopDrawing} from './freeRoam';

test.use({hasTouch:true,isMobile:true,viewport:{width:844,height:390}});

test('the touch switch, entry and directional fire follow the player and vehicle',async({page})=>{
 test.setTimeout(270000);
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 await page.getByRole('button',{name:'Explore San Andreas',exact:true}).click({timeout:120000});
 await endStoryMission(page);
 await stopDrawing(page);
 const button=(name:string)=>page.getByRole('button',{name,exact:true});
 const toggle=button('Touch controls');
 await expect(toggle).toHaveAttribute('aria-pressed','true');
 await toggle.tap();
 await expect(page.locator('.touch-stick-zone')).toBeHidden();
 await toggle.tap();
 await expect(page.locator('.touch-stick-zone')).toBeVisible();
 await page.waitForFunction(()=>{
  const g=(window as any).__game;
  return g.state().player.grounded&&!!g.state().nativeCar;
 },undefined,{timeout:60000});
 await page.evaluate(()=>(window as any).__game.placeCar(2491,13.3,1680,0));
 await page.evaluate(()=>{
  const g=(window as any).__game;
  g.placePlayer(2491,g.groundAt(2491,1684,300)+.05,1684);
  g.turnPlayer(0);
 });
 await expect(button('Enter')).toBeVisible({timeout:30000});
 await page.waitForFunction(()=>(window as any).__game.state().player.grounded);
 await button('Enter').tap();
 await page.waitForFunction(()=>(window as any).__game.state().carEntry.phase==='seated',undefined,{timeout:60000});
 await expect(button('Steer right')).toBeVisible();
 await expect(button('Fire left')).toBeHidden();
 await expect(button('Fire')).toBeHidden();
 await page.locator('.touch-steering-choice [data-steering=arrows]').tap();
 await page.evaluate(()=>{
  const inv=(window as any).__game.weapons().inventory;
  inv.give(28,500);
  inv.select(28);
 });
 const ammo=()=>page.evaluate(()=>{
  const a=(window as any).__game.weapons().inventory.ammo.get(28);
  return a.clip+a.reserve;
 });
 async function shoot(label:string){
  const before=await ammo();
  await button(label).tap({timeout:15000});
  await expect.poll(ammo,{timeout:12000}).toBeLessThan(before);
 }
 await shoot('Fire left');
 await shoot('Fire right');
 await button('Exit').tap();
 await expect(page.locator('.touch-controls')).toHaveAttribute('data-mode','foot',{timeout:30000});
 await expect(button('Fire left')).toBeHidden();
 const handle=await page.evaluate(()=>{
  const g=(window as any).__game,p=g.sim.player.position;
  return g.missionForProfiling().vehicles.create(461,{x:p.x+6,y:-p.z+12,z:-100},90);
 });
 await page.waitForFunction(h=>!!(window as any).__game.missionForProfiling().vehicles.entity(h),handle,{timeout:60000});
 await page.evaluate(h=>(window as any).__game.missionForProfiling().runtime.world.warpPedIntoCar(1,h),handle);
 await expect(button('Fire left')).toBeVisible({timeout:20000});
 await shoot('Fire');
 await shoot('Fire right');
 await shoot('Fire left');
 await page.evaluate(()=>{(window as any).__game.missionForProfiling().runtime.game.playerInfo.canDoDriveBy=false;});
 await expect(button('Fire left')).toBeHidden();
 await expect(button('Fire right')).toBeHidden();
 await expect(button('Fire')).toBeHidden();
 expect(errors).toEqual([]);
});
