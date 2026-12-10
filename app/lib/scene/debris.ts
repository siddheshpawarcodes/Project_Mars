import * as THREE from 'three';
import { clamp, smooth } from './math';

/**
 * Close-up asteroids that tumble past as you scroll, and a comet (bright head, blue ion tail,
 * faint curved dust tail) that crosses the sky every so often.
 */
export function createDebris(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
  /* ---------- Space debris: detailed asteroids drifting past, plus comets ---------- */
  scene.add(new THREE.HemisphereLight(0x8aa0c8, 0x1c0e08, .1));
  const mulberry = (a: number) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const R = mulberry(7);
  const hash3 = (x: number, y: number, z: number) => { const s = Math.sin(x*127.1 + y*311.7 + z*74.7)*43758.5453; return s - Math.floor(s); };
  const lerpN = (a: number, b: number, t: number) => a + (b-a)*t;
  function vn3(x: number, y: number, z: number) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x-xi, yf = y-yi, zf = z-zi;
    const u = xf*xf*(3-2*xf), v = yf*yf*(3-2*yf), w = zf*zf*(3-2*zf);
    return lerpN(
      lerpN(lerpN(hash3(xi,yi,zi),hash3(xi+1,yi,zi),u), lerpN(hash3(xi,yi+1,zi),hash3(xi+1,yi+1,zi),u), v),
      lerpN(lerpN(hash3(xi,yi,zi+1),hash3(xi+1,yi,zi+1),u), lerpN(hash3(xi,yi+1,zi+1),hash3(xi+1,yi+1,zi+1),u), v), w)*2 - 1;
  }

  // tileable rocky surface texture (used for colour + bump detail)
  const rockTex = (() => {
    const S = 384, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d')!, im = g.createImageData(S,S);
    const hh = (x: number, y: number, P: number) => { x = ((x%P)+P)%P; y = ((y%P)+P)%P; const s = Math.sin(x*127.1 + y*311.7)*43758.5453; return s - Math.floor(s); };
    const vn = (x: number, y: number, P: number) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x-xi, yf = y-yi, u = xf*xf*(3-2*xf), v = yf*yf*(3-2*yf);
      return lerpN(lerpN(hh(xi,yi,P),hh(xi+1,yi,P),u), lerpN(hh(xi,yi+1,P),hh(xi+1,yi+1,P),u), v); };
    for(let y=0;y<S;y++) for(let x=0;x<S;x++){
      let a = 0, amp = .5, P = 4;
      for(let o=0;o<6;o++){ a += amp*vn(x/S*P, y/S*P, P); amp *= .5; P *= 2; }
      const pit = Math.pow(vn(x/S*24, y/S*24, 24), 5)*.5;        // small pits
      const v = Math.max(0, Math.min(1, a*1.05 - pit));
      const k = (y*S + x)*4, c = 40 + v*190;
      const stain = Math.pow(Math.max(0, vn(x/S*5 + 3, y/S*5 + 1, 5) - .5) * 2.4, 1.5); // rusty mineral staining
      const q = Math.min(1, stain);
      im.data[k] = Math.min(255, c*.82 + q*95); im.data[k+1] = Math.min(255, c*.9 + q*42); im.data[k+2] = Math.min(255, c*1.0 - q*30); im.data[k+3] = 255;
    }
    g.putImageData(im,0,0);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  })();

  function makeRock(seed: number) {
    const rnd = mulberry(seed);
    const geo = new THREE.SphereGeometry(1, 160, 110);
    const p = geo.attributes.position, n = p.count, v = new THREE.Vector3();
    const cr = Array.from({length:30}, (_, i) => ({ d:new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize(),
      r: i < 10 ? .16 + rnd()*.3 : .05 + rnd()*.11,         // 10 big craters, 20 small deep pits
      k: i < 10 ? .06 + rnd()*.1 : .06 + rnd()*.1 }));
    const sx = .8 + rnd()*.45, sy = .68 + rnd()*.45, sz = .78 + rnd()*.45, o = rnd()*40;
    const col = new Float32Array(n*3);
    for(let i=0;i<n;i++){
      v.fromBufferAttribute(p,i).normalize();
      let h = vn3(v.x*1.2+o, v.y*1.2+o, v.z*1.2+o)*.26 + vn3(v.x*3.1+o, v.y*3.1, v.z*3.1)*.11 + vn3(v.x*7.4, v.y*7.4+o, v.z*7.4)*.045 + vn3(v.x*16, v.y*16, v.z*16+o)*.015
        + vn3(v.x*34+o, v.y*34, v.z*34)*.007 + vn3(v.x*62, v.y*62+o, v.z*62)*.003;
      let dents = 0;
      for(const c of cr){
        const ang = Math.acos(Math.max(-1, Math.min(1, v.dot(c.d)))), t = ang/c.r;
        if(t < 1) dents -= c.k*Math.pow(1 - t*t, .7);        // steep-walled bowl
        const w = (t-.98)*9; dents += c.k*.6*Math.exp(-w*w);  // sharp raised lip
      }
      h += dents;
      const r = 1 + h;
      p.setXYZ(i, v.x*r*sx, v.y*r*sy, v.z*r*sz);
      const shade = Math.max(.12, Math.min(1, .6 + h*1.4 + dents*2.4 + vn3(v.x*5+o, v.y*5, v.z*5)*.1)); // pits go dark
      const rust = Math.max(0, Math.min(1, (h + .02)*3.2));                                          // raised edges pick up rust
      col[i*3] = shade*(.9 + rust*.22); col[i*3+1] = shade*(.93 + rust*.02); col[i*3+2] = shade*(1 - rust*.2);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col,3));
    geo.computeVertexNormals();
    // smooth the normals across the UV seam / poles (duplicate vertices share a position)
    const nr = geo.attributes.normal, map = new Map<string, number[]>(), key = (i: number) => Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3);
    for(let i=0;i<n;i++){ const k = key(i), a = map.get(k) || [0,0,0]; a[0]+=nr.getX(i); a[1]+=nr.getY(i); a[2]+=nr.getZ(i); map.set(k,a); }
    for(let i=0;i<n;i++){ const a = map.get(key(i))!, l = Math.hypot(a[0],a[1],a[2]) || 1; nr.setXYZ(i, a[0]/l, a[1]/l, a[2]/l); }
    return geo;
  }
  const rockGeos = [11, 29, 47, 83].map(makeRock);
  const rockMat = new THREE.MeshStandardMaterial({ vertexColors:true, map:rockTex, roughness:.98, metalness:.02 });
  // Triplanar texturing: the rock texture is projected from three directions and blended, so there is no pole
  // where it pinches into a starburst. The fine relief comes from the mesh itself.
  rockMat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vOP; varying vec3 vON;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position; vON = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vOP; varying vec3 vON;')
      .replace('#include <map_fragment>', `
        vec3 tw = pow(abs(normalize(vON)), vec3(4.0)); tw /= (tw.x + tw.y + tw.z);
        vec3 tp = vOP * 1.7;
        vec4 tc = texture2D(map, tp.yz)*tw.x + texture2D(map, tp.xz)*tw.y + texture2D(map, tp.xy)*tw.z;
        diffuseColor *= tc;`);
  };
  // [x as a fraction of half-width, depth, size as a fraction of half-height, start phase]
  const rockDefs: [number, number, number, number][] = [
    [-1.02, 11.6, .36, .10], [ 1.06, 10.9, .30, .62], [-.66, 8.2, .24, .45], [ .72, 7.2, .20, .86],
    [-1.0,  5.0, .15, .25], [ .50, 4.0, .12, .06], [ .12, 2.0, .09, .72], [-.34,-2.0, .10, .31],
    [ .86, -3.0, .12, .55], [-.80,-4.0, .10, .80], [ .38,-6.0, .08, .16], [-.12,-8.0, .07, .60],
    [ .98, 9.4, .17, .93], [-.52, 3.0, .09, .52]
  ];
  const rocks = rockDefs.map(([xf, z, sf, ph], i) => {
    const m = new THREE.Mesh(rockGeos[i%4], rockMat); m.rotation.set(R()*6, R()*6, R()*6); m.visible = false; scene.add(m);
    return { m, xf, z, sf, ph, sp:new THREE.Vector3(R()-.5, R()-.5, R()-.5).multiplyScalar(.45) };
  });

  // comets: bright head, blue ion tail, warm dust tail
  const tailVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
  const noiseGLSL = `float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x), mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x), f.y); }`;
  const tailMat = (col: number, spread: number, curve: number) => new THREE.ShaderMaterial({
    uniforms:{ uCol:{value:new THREE.Color(col)}, uT:{value:0}, uA:{value:0}, uW:{value:spread}, uK:{value:curve} },
    vertexShader:tailVS,
    fragmentShader:`precision highp float; varying vec2 vUv; uniform vec3 uCol; uniform float uT,uA,uW,uK; ${noiseGLSL}
      void main(){
        float a = vUv.x, y = (vUv.y-.5)*2. - uK*a*a, c = abs(y);
        float w = .025 + a*uW;
        float core = exp(-(c*c)/(w*w)*1.5);
        float fade = pow(1.-a,2.2)*smoothstep(0.,.07,a);
        float s = .55 + .45*n(vec2(a*34. - uT*2., y*16.));
        gl_FragColor = vec4(uCol*core*fade*s*uA, 1.);
      }`,
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide
  });
  const headMat = new THREE.ShaderMaterial({
    uniforms:{ uCol:{value:new THREE.Color(0xcfe4ff)}, uA:{value:0} }, vertexShader:tailVS,
    fragmentShader:`precision highp float; varying vec2 vUv; uniform vec3 uCol; uniform float uA;
      void main(){ float r = length(vUv-.5)*2.; float g = exp(-r*r*18.)*.9 + exp(-r*4.5)*.12; gl_FragColor = vec4(uCol*g*uA, 1.); }`,
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending
  });
  const tailGeo = new THREE.PlaneGeometry(1,1); tailGeo.translate(.5,0,0);
  const ionMat = tailMat(0x9cc4ff, .30, 0.), dustMat = tailMat(0xf2d6b0, .65, .55);
  const comet = {
    grp: new THREE.Group(), on: false, next: 4, t0: 0, dur: 10, p0: new THREE.Vector2(), p1: new THREE.Vector2(),
    ion: new THREE.Mesh(tailGeo, ionMat),
    dust: new THREE.Mesh(tailGeo, dustMat),
    head: new THREE.Mesh(new THREE.PlaneGeometry(1,1), headMat),
    core: new THREE.Mesh(rockGeos[2], rockMat),
  };
  comet.grp.add(comet.ion, comet.dust, comet.head, comet.core); comet.grp.visible = false; comet.ion.renderOrder = comet.dust.renderOrder = comet.head.renderOrder = 5;
  scene.add(comet.grp);

  function update(dt: number, el: number, view: { H: number; narrow: boolean; comets: boolean }) {
    const { H, narrow } = view;
    const scrollY = window.scrollY;
    const asp = camera.aspect, tH = Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
    const vis = smooth(clamp((scrollY - H*.25)/(H*.7), 0, 1));     // the debris field appears once Mars has shrunk away
    const fit = Math.min(1, asp*1.15);
    rocks.forEach((r,i) => {
      const dist = camera.position.z - r.z, hz = tH*dist, wz = hz*asp, par = 14/dist;
      const ph = (((r.ph + scrollY/H*.2*par + el*.003*par) % 1) + 1) % 1;
      const s = r.sf*hz*fit*vis;
      r.m.visible = s > .002 && !(narrow && i%2 === 1);
      r.m.scale.setScalar(s);
      r.m.position.set(r.xf*wz, (ph*2-1)*1.75*hz, r.z);
      r.m.rotation.x += r.sp.x*dt; r.m.rotation.y += r.sp.y*dt; r.m.rotation.z += r.sp.z*dt;
    });

    if(view.comets && !comet.on && el > comet.next){
      const l2r = Math.random() < .5, y0 = .25 + Math.random()*.6;
      comet.p0.set(l2r ? -1.35 : 1.35, y0); comet.p1.set(l2r ? 1.35 : -1.35, y0 - .35 - Math.random()*.45);
      comet.t0 = el; comet.dur = 12 + Math.random()*5; comet.on = true; comet.grp.visible = true;
    }
    if(comet.on){
      const t = (el - comet.t0)/comet.dur;
      if(t >= 1){ comet.on = false; comet.grp.visible = false; comet.next = el + 14 + Math.random()*12; }
      else {
        const z = -2, dist = camera.position.z - z, hz = tH*dist, wz = hz*asp;
        const x = lerpN(comet.p0.x, comet.p1.x, t), y = lerpN(comet.p0.y, comet.p1.y, t);
        const vx = (comet.p1.x - comet.p0.x)*wz, vy = (comet.p1.y - comet.p0.y)*hz;
        comet.grp.position.set(x*wz, y*hz, z);
        comet.grp.rotation.z = Math.atan2(-vy, -vx);
        const L = Math.min(hz*1.7, wz*1.15), a = smooth(clamp(t/.12, 0, 1))*smooth(clamp((1-t)/.12, 0, 1));
        comet.ion.scale.set(L, hz*.16, 1); comet.dust.scale.set(L*.72, hz*.5, 1);
        ionMat.uniforms.uA.value = .6*a; dustMat.uniforms.uA.value = .34*a;
        ionMat.uniforms.uT.value = dustMat.uniforms.uT.value = el;
        headMat.uniforms.uA.value = a; comet.head.scale.setScalar(hz*.13);
        comet.core.scale.setScalar(hz*.028); comet.core.rotation.y += dt*.8;
      }
    }
  }

  return { update };
}
