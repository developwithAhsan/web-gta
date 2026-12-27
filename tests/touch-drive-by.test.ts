import {expect,test} from 'vitest';
import {Input} from '../src/input/Input';
import {DriveByButton} from '../src/input/touchOverlay';

function fixture(){
 const target={addEventListener(){}};
 (globalThis as any).window??=target;
 const input=new Input(target as unknown as HTMLCanvasElement,()=>{});
 const button={classList:{add(){},remove(){}}} as unknown as HTMLElement;
 return {input,button,control:new DriveByButton(input)};
}

test('a short left tap waits for the look signal and releases after the pose is ready',()=>{
 const {input,button,control}=fixture();
 control.start(1,'KeyQ',button);
 control.end(1,true);
 control.end(1,false); // lost capture after pointerup
 control.sample(false,false,false,16);
 expect(input.down('KeyQ')).toBe(true);
 expect(input.down('ControlRight')).toBe(false);
 control.sample(true,false,false,32);
 expect(input.down('ControlRight')).toBe(true);
 control.sample(true,false,true,112);
 expect(input.down('ControlRight')||input.down('KeyQ')).toBe(false);
 input.dispose();
});

test('switching sides, a stale lift and a canceled gesture do not leave a direction held',()=>{
 const {input,button,control}=fixture();
 control.start(1,'KeyQ',button);
 control.sample(true,false,false,20);
 control.start(2,'KeyE',button);
 control.end(1,true);
 expect(input.down('KeyQ')||input.down('ControlRight')).toBe(false);
 expect(input.down('KeyE')).toBe(true);
 control.sample(false,true,false,50);
 control.sample(false,true,true,170);
 expect(input.down('ControlRight')).toBe(true);
 control.end(2,false);
 expect(input.down('KeyE')||input.down('ControlRight')).toBe(false);
 input.dispose();
});

test('bike forward fire waits out a previous side glance and stalled taps expire',()=>{
 const {input,button,control}=fixture();
 control.start(1,'forward',button);
 control.end(1,true);
 control.sample(false,true,false,16);
 expect(input.down('ControlRight')).toBe(false);
 control.sample(false,false,false,33);
 expect(input.down('ControlRight')).toBe(true);
 control.sample(false,false,false,600);
 expect(input.down('ControlRight')).toBe(false);
 input.dispose();
});
