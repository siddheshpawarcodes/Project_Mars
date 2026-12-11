import * as THREE from 'three';
import { clamp, smooth } from './math';
import { launchFx } from './state';
import { createMars } from './mars';
import { createNebula } from './nebula';
import { createDebris } from './debris';

interface MarsKey {
  el: HTMLElement;
  fx: number;
  fy: number;
  sf: number;
  spin: number;
  ly: number;
  c: number;
  at: 'start' | 'center' | 'end';
}
type MarsPose = Pick<MarsKey, 'fx' | 'fy' | 'sf' | 'spin' | 'ly'>;

export interface SceneOptions {
  /** Slows the scene right down and turns off comets for people who prefer less motion. */
  reducedMotion: boolean;
}

/**
 * Starts the whole 3D backdrop on a canvas and returns a function that tears it down again.
 * Mars moves between the keys defined by `data-mars` attributes on the page sections (see `lib/sections.ts`).
 */
export function createSpaceScene(canvas: HTMLCanvasElement, { reducedMotion }: SceneOptions): () => void {
  const coarse = matchMedia('(pointer: coarse)').matches; // phones and tablets
  const maxDpr = Math.min(window.devicePixelRatio, coarse ? 1.5 : 2);
  // Smoothing the edges (MSAA) is costly and not needed on dense screens, where pixels are already tiny.
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: window.devicePixelRatio < 1.5, alpha: false, powerPreference: 'high-performance' });
  let dpr = maxDpr;
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 1);

  const scene = new THREE.Scene();
  // Long lens, far camera: keeps a huge planet round instead of stretched at the edges.
  const camera = new THREE.PerspectiveCamera(18, 1, 0.1, 600);
  camera.position.z = 16;
  const LIGHT = new THREE.Vector3(-0.85, 0.3, 0.42).normalize();

  const marsObjects = createMars(scene, LIGHT);
  const { group, tilt, mars, moon, stars, sun, marsMat, marsFast, atmoMat, mapState, disposeMap } = marsObjects;
  const nebula = createNebula(scene);
  const debris = createDebris(scene, camera);

  // Compile every shader now, including things that are hidden until later (comets, asteroids). Otherwise each one
  // compiles the first time it appears, which shows up as a stutter.
  {
    const hidden: THREE.Object3D[] = [];
    scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
    renderer.compile(scene, camera);
    hidden.forEach((o) => { o.visible = false; });
  }

  // Keyframes from the DOM: x, y, planet size, spin, light height.
  const keys: MarsKey[] = [];
  document.querySelectorAll<HTMLElement>('[data-mars]').forEach((el) => {
    const mk = (s: string, at: MarsKey['at']): MarsKey => {
      const [fx, fy, sf, spin, ly] = s.split(',').map(Number);
      return { el, fx, fy, sf, spin, ly, c: 0, at };
    };
    keys.push(mk(el.dataset.mars ?? '0,0,1,0,0', (el.dataset.marsAt as MarsKey['at'] | undefined) ?? 'center'));
    if (el.dataset.marsEnd) keys.push(mk(el.dataset.marsEnd, 'end'));
  });
  const parEls = [...document.querySelectorAll<HTMLElement>('[data-par]')];

  let W = 1, H = 1, halfH = 1, halfW = 1, narrow = false;
  let sizedW = 0, sizedH = 0, sizedDpr = 0, redrawNow = false;
  function measure() {
    W = window.innerWidth;
    H = window.innerHeight;
    narrow = W / H < 0.95;
    // Resizing a canvas wipes it, which shows as a flash. So only do it when the size or sharpness really changed.
    if (W !== sizedW || H !== sizedH || dpr !== sizedDpr) {
      sizedW = W; sizedH = H; sizedDpr = dpr;
      renderer.setSize(W, H, false);
      redrawNow = true;
    }
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
    nebula.setAspect(W / H);
    nebula.measure(H);
    for (const k of keys) {
      const top = k.el.offsetTop, h = k.el.offsetHeight;
      k.c = k.at === 'start' ? top + H / 2 : k.at === 'end' ? top + h - H / 2 : top + h / 2;
    }
    // Resizing a canvas empties it. Draw straight away so the empty canvas is never shown (that was the flicker).
    if (redrawNow && firstFrameT >= 0) renderer.render(scene, camera);
    redrawNow = false;
  }

  function target(): MarsPose {
    const y = window.scrollY + H / 2;
    let i = 0;
    while (i < keys.length - 1 && y >= keys[i + 1].c) i++;
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
    let t = a === b ? 0 : clamp((y - a.c) / (b.c - a.c), 0, 1);
    t = i === 0 ? smooth(clamp(t / 0.8, 0, 1)) : smooth(clamp((t - 0.2) / 0.6, 0, 1));
    const pose = (k: MarsKey): MarsPose => {
      if (!narrow) return k;
      if (k === keys[0]) return { fx: 0, fy: 1.08, sf: 1.6, spin: k.spin, ly: k.ly };
      return { fx: 0, fy: 0.72, sf: 0.24, spin: k.spin, ly: k.ly };
    };
    const A = pose(a), B = pose(b), L = (p: number, q: number) => p + (q - p) * t;
    // Zoom "punch" while travelling between chapters.
    const punch = 1 + 0.16 * Math.sin(Math.PI * t);
    return { fx: L(A.fx, B.fx), fy: L(A.fy, B.fy), sf: L(A.sf, B.sf) * punch, spin: L(A.spin, B.spin), ly: L(A.ly, B.ly) };
  }

  const cur: MarsPose = { fx: 0, fy: 1.75, sf: 2.15, spin: 0.05, ly: -0.55 };
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  let last = performance.now(), el = 0;
  let prevY = window.scrollY, lean = 0, accT = 0, accN = 0, settleUntil = performance.now() + 4000; // ignore start-up
  // The intro fade only starts once the first frame has really been drawn (shader compiling can take a while)
  // and the real Mars map is ready, so the planet appears once, already looking right, instead of changing under you.
  const MAP_WAIT_MS = 5000;
  let firstFrameT = -1, fadeStartT = -1;
  const motion = reducedMotion ? 0.25 : 1;

  const onPointer = (e: PointerEvent) => {
    tmx = (e.clientX / W) * 2 - 1;
    tmy = (e.clientY / H) * 2 - 1;
  };

  // Setting a CSS variable makes the browser restyle everything inside, so only do it when the value changed.
  const lastVar = new WeakMap<HTMLElement, Record<string, string>>();
  function setVar(el: HTMLElement, name: string, value: string) {
    const seen = lastVar.get(el) ?? {};
    if (seen[name] === value) return;
    seen[name] = value;
    lastVar.set(el, seen);
    el.style.setProperty(name, value);
  }

  let raf = 0;
  const FRAME_MS = 1000 / 60 - 1.5;
  function frame(now: number) {
    // Hold a steady 60 frames a second. On 120 Hz screens an uncapped loop swings between fast and slow, which feels worse.
    if (now - last < FRAME_MS) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const dtReal = Math.min((now - last) / 1000, 0.05);
    last = now;
    const dt = dtReal * motion;
    el += dt;
    const tg = target(), k = 1 - Math.exp(-dtReal * 5.2);
    cur.fx += (tg.fx - cur.fx) * k;
    cur.fy += (tg.fy - cur.fy) * k;
    cur.sf += (tg.sf - cur.sf) * k;
    cur.spin += (tg.spin - cur.spin) * k;
    cur.ly += (tg.ly - cur.ly) * k;
    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;
    launchFx.boost *= Math.exp(-dtReal * 1.1);

    const scrollY = window.scrollY;
    const dy = scrollY - prevY;
    prevY = scrollY;
    const vel = dy / Math.max(dtReal, 0.001);
    lean += (clamp(vel * 0.00005, -0.22, 0.22) - lean) * 0.08;

    LIGHT.set(-0.85, cur.ly, 0.42).normalize();
    sun.position.copy(LIGHT).multiplyScalar(10);

    const clock = performance.now();
    if (fadeStartT === -1 && firstFrameT >= 0 && (mapState.ready || clock - firstFrameT > MAP_WAIT_MS)) {
      if (mapState.ready) {
        // Upload the big texture and compile the light planet shader now, while nothing is visible yet,
        // so neither can cause a hitch later.
        renderer.initTexture(marsMat.uniforms.uMap.value as THREE.Texture);
        marsMat.uniforms.uMix.value = 1;
        mars.material = marsFast;
      }
      fadeStartT = -2; // draw one hidden frame first, then start the fade
    }
    const fade = fadeStartT < 0 ? 0 : smooth(clamp((clock - fadeStartT) / 2800, 0, 1)); // real time, so slow GPUs don't stay dim
    marsMat.uniforms.uFade.value = fade;
    // If the map arrives late (slow connection), fade it in gently.
    if (fadeStartT >= 0) {
      marsMat.uniforms.uMix.value += ((mapState.ready ? 1 : 0) - marsMat.uniforms.uMix.value) * (1 - Math.exp(-dtReal * 1.2));
      if (mars.material !== marsFast && mapState.ready && marsMat.uniforms.uMix.value > 0.995) mars.material = marsFast;
    }
    atmoMat.uniforms.uFade.value = fade;
    const introScale = 0.95 + 0.05 * fade;

    const tt = now / 1000;
    const sx = Math.sin(tt * 53) * 0.6 + Math.sin(tt * 31 + 1.3) * 0.4, sy = Math.sin(tt * 47 + 2.1) * 0.6 + Math.sin(tt * 29) * 0.4;
    const shakeX = sx * launchFx.shake, shakeY = sy * launchFx.shake; // smooth wobble, not per-frame random noise
    group.position.set(cur.fx * halfW + mx * 0.14 + shakeX, cur.fy * halfH - my * 0.1 + shakeY, 0);
    group.scale.setScalar(cur.sf * halfH * introScale);
    group.rotation.z = lean;
    // Slow idle spin, plus the planet turns with your scrolling.
    mars.rotation.y += (cur.spin * 0.32 + launchFx.boost * 0.1) * dt * 2.2 + dy * 0.0011 * (reducedMotion ? 0.3 : 1);
    tilt.rotation.x = my * 0.12;
    tilt.rotation.y = mx * 0.1;
    const a = el * 0.18;
    moon.position.set(Math.cos(a) * 1.95, Math.sin(a) * 0.32, Math.sin(a) * 1.95);
    moon.rotation.y = a;
    moon.visible = cur.sf < 1.2;

    const sp = scrollY / Math.max(1, document.body.scrollHeight - H);
    stars.rotation.y = el * 0.003 + sp * 1.3;
    stars.rotation.x = sp * 0.7;
    stars.position.y = sp * 18;

    nebula.update({ y: scrollY + H / 2, el, fade, H, mx, my, narrow });
    debris.update(dt, el, { H, narrow, comets: !reducedMotion });
    renderer.render(scene, camera);
    if (firstFrameT < 0) firstFrameT = performance.now();
    if (fadeStartT === -2) fadeStartT = performance.now();

    // Parallax + tilt on visuals and big numerals.
    for (const p of parEls) {
      const r = p.getBoundingClientRect();
      if (r.bottom < -200 || r.top > H + 200) continue;
      const off = (r.top + r.height / 2 - H / 2) / H;
      setVar(p, '--py', (off * parseFloat(p.dataset.par ?? '0')).toFixed(1) + 'px');
      if (p.classList.contains('vframe')) {
        setVar(p, '--ry', (mx * 5).toFixed(1) + 'deg');
        setVar(p, '--rx', (-my * 4).toFixed(1) + 'deg');
      }
    }

    // Adaptive resolution. Only ever steps DOWN, and waits after each change: moving both ways made it flip back and
    // forth, and every change reallocates the canvas (a hitch plus a visible change of sharpness).
    if (now > settleUntil) {
      accT += dtReal;
      accN++;
      if (accN === 45) {
        const avg = accT / accN;
        if (avg > 0.025 && dpr > 1) {
          dpr = Math.max(1, dpr - (avg > 0.045 ? 0.5 : 0.25));
          renderer.setPixelRatio(dpr);
          measure();
          settleUntil = now + 2500;
        }
        accT = 0;
        accN = 0;
      }
    }
    raf = requestAnimationFrame(frame);
  }

  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  window.addEventListener('pointermove', onPointer);
  // The page can change height after mount (e.g. the sideways-scroll section sizes itself), so re-measure.
  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(document.body);
  const timers = [window.setTimeout(measure, 700), window.setTimeout(measure, 2500)];
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    resizeObserver.disconnect();
    window.removeEventListener('resize', measure);
    window.removeEventListener('load', measure);
    window.removeEventListener('pointermove', onPointer);
    scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      m.geometry?.dispose?.();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose?.();
    });
    disposeMap();
    renderer.dispose();
  };
}
