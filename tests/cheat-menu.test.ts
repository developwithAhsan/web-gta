import {expect,test} from 'vitest';
import {cheatEntries} from '../src/ui/cheatEntries';
import {NativeCheats} from '../src/simulation/nativeCheats';

test('every enabled menu code triggers exactly the named PC cheat once',()=>{
 const cheats=new NativeCheats();
 expect(cheatEntries).toHaveLength(86);
 expect(new Set(cheatEntries.map(entry=>entry.code)).size).toBe(86);
 const enabled=cheatEntries.filter(entry=>!entry.unavailable);
 for(const entry of enabled){
  expect(entry.name).toBeTruthy();
  for(const letter of 'WASDHE')cheats.add(letter);
  expect(cheats.submit(entry.code),entry.code).toBe(entry.name);
 }
 expect(cheats.timesCheated).toBe(enabled.length);
 expect(cheatEntries.filter(e=>e.vehicle)).toHaveLength(17);
});
test('menu and keyboard share toggles without consuming partial keyboard codes',()=>{
 const cheats=new NativeCheats();
 cheats.submit('FULLCLIP');cheats.toggle('infiniteAmmo');
 expect(cheats.submit('FULLCLIP')).toBe('infiniteAmmo');
 expect(cheats.wasActive).toBe(true);
 for(const key of 'HESO')cheats.add(key);
 expect(cheats.submit('YAM')).toBeUndefined();
 expect(cheats.timesCheated).toBe(2);
});
