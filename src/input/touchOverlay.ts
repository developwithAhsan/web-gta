import type {Input} from './Input';
import type {TouchControls} from './TouchControls';

/** A hybrid laptop can have a mouse as its primary pointer. Offer the pad
 * without changing the renderer, simulation clock or platform defaults. */
export function touchOverlay(parent: HTMLElement, mobile: TouchControls | undefined, create: () => TouchControls) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'touch-switch';
  button.hidden = true;
  button.setAttribute('aria-label', 'Touch controls');
  const hybrid = navigator.maxTouchPoints > 0 || matchMedia('(any-pointer: coarse)').matches;
  const start = !!mobile || (hybrid && new URLSearchParams(location.search).get('touch') !== '0');
  let pad = mobile;
  let enabled = false;
  let manual = false;
  function set(on: boolean) {
    enabled = on;
    if (enabled) {
      pad ??= create();
      pad.setKeyboard(false);
    } else pad?.setVisible(false);
    if (!mobile) document.documentElement.classList.toggle('touch', enabled);
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? 'Touch ON' : 'Touch OFF';
  }
  set(start);
  parent.append(button);
  button.onpointerdown = event => event.stopPropagation();
  button.onclick = event => {
    event.stopPropagation();
    manual = true;
    set(!enabled);
    button.blur();
  };
  return {
    sync(playing: boolean, controller: boolean) {
      const hide = !playing || !!pad?.adjusting;
      if (button.hidden !== hide) button.hidden = hide;
      pad?.setVisible(playing && enabled && (!controller || manual));
      return enabled ? pad : undefined;
    },
    keyboard(active: boolean) {
      if (!manual && enabled) pad?.setKeyboard(active);
    },
    dispose() {
      pad?.dispose();
      button.remove();
      if (!mobile && enabled) document.documentElement.classList.remove('touch');
    }
  };
}

type Direction = 'KeyQ' | 'KeyE' | 'forward';

/** A drive-by needs a sampled direction and the rider's firing pose.
 * Keep a quick tap until that pose is ready, bounded in game time.
 * The engine still handles the weapon, clip, cooldown and shot itself. */
export class DriveByButton {
  private active?: {
    id: number; key: Direction; button: HTMLElement; started: number;
    lifted: boolean; firing: boolean; ready: boolean;
  };
  private now = 0;
  constructor(private input: Input) {}

  start(id: number, key: Direction, button: HTMLElement) {
    this.cancel();
    this.active = {id, key, button, started: this.now, lifted: false, firing: false, ready: false};
    if (key !== 'forward') this.input.hold(key);
    button.classList.add('on');
  }

  sample(left: boolean, right: boolean, ready: boolean, now: number) {
    this.now = now;
    const shot = this.active;
    if (!shot) return;
    if (shot.key !== 'forward' && !this.input.heldBy(shot.key, 'touch')) return this.cancel();
    if (shot.lifted && now - shot.started > 550) return this.cancel();
    if (shot.firing) {
      if (!this.input.heldBy('ControlRight', 'touch')) return this.cancel();
      shot.ready ||= ready;
      if (shot.ready && shot.lifted) this.cancel();
      return;
    }
    // The first tick of Q or E is still a forward glance. Let it settle.
    if (left !== (shot.key === 'KeyQ') || right !== (shot.key === 'KeyE')) return;
    shot.firing = true;
    this.input.hold('ControlRight');
  }

  end(id: number, completed: boolean) {
    const shot = this.active;
    if (!shot || shot.id !== id || shot.lifted) return;
    if (!completed || shot.ready) return this.cancel();
    shot.lifted = true;
    shot.button.classList.remove('on');
  }

  cancel() {
    const shot = this.active;
    if (!shot) return;
    if (shot.key !== 'forward') this.input.cancel(shot.key);
    if (shot.firing) this.input.cancel('ControlRight');
    shot.button.classList.remove('on');
    this.active = undefined;
  }
}
