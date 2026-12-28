import {CHEATS} from '../simulation/nativeCheats';
import {cheatEntries,type CheatEntry} from './cheatEntries';
import './cheatMenu.css';

interface CheatActions {
  canOpen():boolean;
  hold():void;
  resume():void;
  submit(entry:CheatEntry):string|undefined;
}

export function cheatMenu(root:HTMLElement, actions:CheatActions) {
  const trigger=document.createElement('button');
  trigger.className='cheat-switch';
  trigger.textContent='Cheats';
  trigger.title='Cheats (F2)';
  trigger.setAttribute('aria-keyshortcuts','F2');
  trigger.setAttribute('aria-haspopup','dialog');
  root.querySelector('.touch-switch')!.after(trigger);
  const panel=document.createElement('dialog');
  panel.className='cheat-menu';
  panel.setAttribute('aria-labelledby','cheat-heading');
  panel.innerHTML=`
    <div class="cheat-head">
      <h2 id="cheat-heading">Cheats</h2>
      <input type="search" placeholder="Find an effect or code" aria-label="Find an effect or code" autocomplete="off" spellcheck="false">
      <button class="cheat-close" autofocus>Close</button>
    </div>
    <div class="cheat-groups" aria-label="Categories"></div>
    <div class="cheat-list"></div>
    <div class="cheat-note" role="status"></div>`;
  root.append(panel);
  const search=panel.querySelector('input')!;
  const list=panel.querySelector<HTMLElement>('.cheat-list')!;
  const groups=panel.querySelector<HTMLElement>('.cheat-groups')!;
  const note=panel.querySelector<HTMLElement>('.cheat-note')!;
  const back=panel.querySelector<HTMLButtonElement>('.cheat-close')!;
  let filter='All';

  function close(){
    if(!panel.open)return;
    panel.close();
    actions.resume();
  }
  function choose(entry:CheatEntry){
    if(!panel.open||entry.unavailable)return;
    const error=actions.submit(entry);
    if(error){note.textContent=error;return;}
    close();
  }
  function render(){
    const query=search.value.trim().toLowerCase();
    const content=document.createDocumentFragment();
    let count=0;
    for(const entry of cheatEntries){
      if(filter!=='All'&&entry.group!==filter)continue;
      if(query&&![entry.effect,entry.code,entry.group].some(text=>text.toLowerCase().includes(query)))continue;
      const row=document.createElement('button');
      row.disabled=entry.unavailable;
      row.className='cheat-row';
      const label=document.createElement('span'),code=document.createElement('code');
      label.textContent=entry.effect;
      code.textContent=entry.code;
      row.append(label,code);
      if(entry.unavailable||entry.name&&CHEATS.isActive(entry.name)){
        const badge=document.createElement('small');
        badge.textContent=entry.unavailable?'Unavailable in this version':'Active';
        label.append(badge);
      }
      row.onclick=()=>choose(entry);
      content.append(row);
      count++;
    }
    list.replaceChildren(content);
    list.scrollTop=0;
    note.textContent=count?count+' shown · Select to apply. Cheats may affect missions and saves.':'No matches. Try another code or category.';
    for(const b of groups.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.textContent===filter));
  }
  for(const group of new Set(['All',...cheatEntries.map(c=>c.group)])){
    const button=document.createElement('button');
    button.textContent=group;
    button.onclick=()=>{
      filter=group;
      search.value='';
      button.scrollIntoView({block:'nearest',inline:'nearest'});
      render();
    };
    groups.append(button);
  }
  function show(){
    if(panel.open||!trigger.getClientRects().length||!actions.canOpen())return;
    actions.hold();
    filter='All';search.value='';
    render();
    panel.showModal();
    groups.scrollLeft=0;
    if(matchMedia('(pointer:fine)').matches)list.querySelector<HTMLButtonElement>('button:enabled')?.focus({preventScroll:true});
  }
  trigger.onpointerdown=e=>e.stopPropagation();
  trigger.onclick=show;
  search.oninput=render;
  back.onclick=close;
  panel.oncancel=e=>{e.preventDefault();close();};
  panel.onkeydown=e=>{
    // No movement, firing or letter shortcuts while using the picker.
    e.stopPropagation();
    if(e.key==='Escape'||e.key==='F2'){e.preventDefault();if(!e.repeat)close();return;}
    if(e.key==='Enter'&&e.repeat){e.preventDefault();return;}
    if(e.key==='Enter'&&e.target===search){e.preventDefault();list.querySelector<HTMLButtonElement>('button:enabled')?.click();return;}
    if(!e.key.startsWith('Arrow')||e.altKey||e.ctrlKey||e.metaKey)return;
    const horizontal=e.key==='ArrowLeft'||e.key==='ArrowRight';
    if(e.target===search&&horizontal)return;
    e.preventDefault();
    const step=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1;
    const items=[...list.querySelectorAll<HTMLButtonElement>('button:enabled')];
    const current=document.activeElement as HTMLElement;
    const group=groups.querySelector<HTMLButtonElement>('[aria-pressed=true]')!;
    if(groups.contains(current)&&horizontal){
      const tabs=[...groups.querySelectorAll('button')];
      tabs[(tabs.indexOf(current as HTMLButtonElement)+step+tabs.length)%tabs.length].focus();
    }else if(!list.contains(current)){
      (step>0?items[0]??group:group).focus();
    }else{
      const columns=horizontal||items.length<2||items[0].offsetTop!==items[1].offsetTop?1:2;
      const next=items.indexOf(current as HTMLButtonElement)+step*columns;
      (next<0?group:items[Math.min(next,items.length-1)]).focus();
    }
  };
  const shortcut=(e:KeyboardEvent)=>{
    if(e.key!=='F2'||e.repeat||e.altKey||e.ctrlKey||e.metaKey||panel.open||!actions.canOpen())return;
    e.preventDefault();e.stopPropagation();show();
  };
  document.addEventListener('keydown',shortcut);
  return {
    get open(){return panel.open;},
    close,
    dispose(){document.removeEventListener('keydown',shortcut);panel.remove();trigger.remove();}
  };
}
