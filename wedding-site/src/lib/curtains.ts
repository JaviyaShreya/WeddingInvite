/**
 * Premium theatre curtains rendered with a WebGL fragment shader.
 *
 * Each drape is procedural velvet: real-time fold lighting (the folds deepen and
 * darken as the fabric gathers), velvet rim sheen, tone-on-tone damask, a gold
 * embroidered leading edge, bullion fringe on the hem, and a tasselled tieback.
 * A swagged pelmet with a gold-trimmed board and tassels hangs across the top.
 *
 * Opening is modelled per row: the rod pulls first and the hem lags behind,
 * the cloth cinches at the tieback into an hourglass, then settles with a
 * small damped sway, so it reads as heavy fabric rather than a sliding panel.
 * They then stay framing the page and draw away as the guest scrolls.
 */

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uS, uT, uExit, uVal, uSwags, uTime, uValH;
const float PI = 3.14159265;
const vec3 RED = vec3(.80, .64, .40);   // champagne-gold silk
const vec3 SHEEN = vec3(1., .93, .76);
const vec3 GOLD = vec3(.74, .53, .22);
const float DUR = 2.9;
const float LAG = .6;
const vec3 LD = vec3(-.36, .48, .80);

float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float ease(float p) { p = clamp(p, 0., 1.); return p < .5 ? 4. * p * p * p : 1. - pow(-2. * p + 2., 3.) / 2.; }
vec4 over(vec4 top, vec4 bot) { return top + bot * (1. - top.a); }

vec3 velvet(vec3 n, float h, float m) {
  vec3 l = normalize(LD);
  float diff = max(dot(n, l), 0.);
  float rim = pow(1. - max(n.z, 0.), 2.);
  float ao = .64 + .36 * (.5 + .5 * h);
  vec3 base = RED * mix(1., 1.06, m);
  float sp = pow(max(dot(reflect(-l, n), vec3(0., 0., 1.)), 0.), 10.);
  vec3 c = base * (.38 + .78 * diff) * ao + SHEEN * (rim * .22 + sp * .38) * ao;
  c += vec3(1., .95, .82) * m * .03 * diff;
  return c;
}
vec3 gold(vec3 n, float k) {
  vec3 l = normalize(LD);
  float diff = max(dot(n, l), 0.);
  float sp = pow(max(dot(reflect(-l, n), vec3(0., 0., 1.)), 0.), 18.);
  return GOLD * (.35 + .75 * diff) * k + vec3(1., .92, .7) * sp * .55;
}
float damask(vec2 p) {
  vec2 t = vec2(56., 78.);
  vec2 q = p / t;
  q.x += .5 * mod(floor(q.y), 2.);
  vec2 c = fract(q) - .5;
  c.x *= t.x / t.y;
  float r = length(c);
  float a = atan(c.y, c.x);
  float petals = .17 + .06 * cos(a * 6.);
  float flower = smoothstep(petals + .02, petals, r);
  float ring = smoothstep(.025, 0., abs(r - .30));
  float dia = smoothstep(.025, 0., abs(abs(c.x) + abs(c.y) - .47));
  return clamp(flower * .9 + ring * .5 + dia * .45, 0., 1.);
}
vec4 tassel(vec2 p, vec2 c) {
  vec2 d = (p - c) / uS;
  vec4 o = vec4(0.);
  float yy = d.y - 6.;
  if (yy > 0. && yy < 38.) {
    float hw = mix(4.5, 10.5, yy / 38.);
    if (abs(d.x) < hw) {
      float id = floor(d.x / hw * 7.);
      float len = 38. - 6. * hash(id + 3.);
      float a = (yy < len ? 1. : 0.) * smoothstep(hw, hw - 1., abs(d.x));
      vec3 col = GOLD * (.5 + .5 * cos(d.x / hw * 1.3)) * (1.05 - .35 * yy / 38.) * (.8 + .2 * sin(fract(d.x / hw * 7.) * PI));
      if (yy < 5.) col = GOLD * 1.15 * (.65 + .35 * cos(d.x / hw * 1.6));
      o = vec4(col * a, a);
    }
  }
  float r = length(d);
  if (r < 7.5) {
    vec3 n = normalize(vec3(d / 7.5, sqrt(max(0., 1. - dot(d, d) / 56.25))));
    float a = smoothstep(7.5, 6.5, r);
    o = over(vec4(gold(n, 1.) * a, a), o);
  }
  return o;
}

float rowE(float yn) { return ease((uT - LAG * yn) / DUR); }
float rowCW(float yn, float W) {
  float tt = uT - LAG * yn;
  float settle = max(tt - DUR, 0.);
  float wob = tt > DUR ? .05 * exp(-settle * 2.4) * sin(settle * 8.) : 0.;
  float tie = .58;
  float g = yn < tie ? mix(.115, .066, smoothstep(0., 1., yn / tie)) : mix(.066, .165, smoothstep(0., 1., (yn - tie) / (1. - tie)));
  float wo = g * max(W, 440. * uS);
  return mix(W, wo, rowE(yn)) * (1. + wob);
}

/* one drape with its outer edge at the left of the screen (the right drape is mirrored) */
vec4 curtain(vec2 p, float H) {
  float hw = uRes.x * .5;
  float ov = 14. * uS;
  float W = hw + ov + 10. * uS;
  float E = -ov - uExit * (.36 * max(W, 440. * uS) + 90. * uS);
  float yn = p.y / H;
  float e = rowE(yn);
  float cw = rowCW(yn, W);
  float u = (p.x - E) / cw;
  vec4 o = vec4(0.);
  float hem = H - H * .06 * e * pow(clamp(u, 0., 1.), 1.6);

  float distOut = p.x - (E + cw);
  if (distOut > 0.) {
    float a = .26 * exp(-distOut / (26. * uS)) * e * (1. - uExit);
    o = vec4(vec3(.10, .03, .02) * a, a);
  }
  if (u >= 0. && u <= 1. && p.y < hem) {
    float fxc = u * W / uS, yc = p.y / uS;
    float sw = (1. - e * .6) * .35 * sin(yc / 240. + uTime * .7 + fxc / 310.);
    float rip = uT > 0. ? .5 * sin(yc / 90. - uT * 4.5) * exp(-uT * .7) : 0.;
    float ph = 2. * PI * fxc / 68. + 1.4 * sin(fxc / 170. + 1.7) + sw + rip;
    float h = sin(ph);
    float s = .58 * cos(ph) / max(cw / W, .04);
    vec3 n = normalize(vec3(-s, 0., 1.));
    vec3 col = velvet(n, h, damask(vec2(fxc, yc)));
    float sx = p.x / uRes.x - .5;
    col *= .74 + .46 * exp(-sx * sx * 3.) * (1. - .35 * yn);

    float bu = (1. - u) * W / uS;
    if (bu < 30.) {
      float g = smoothstep(2.4, 1.2, abs(bu - 3.)) + smoothstep(1.8, .8, abs(bu - 27.));
      if (bu > 6. && bu < 24.) {
        float cy = mod(yc, 26.) - 13., cx = bu - 15.;
        float dm = abs(cx) + abs(cy) * .8;
        g = max(g, .9 * (smoothstep(1.4, .4, abs(dm - 6.)) + smoothstep(2.2, 1.2, length(vec2(cx, cy)))));
      }
      col = mix(col, gold(n, 1.), clamp(g, 0., 1.));
    }
    float alpha = 1.;
    float hb = (hem - p.y) / uS;
    if (hb < 22.) {
      float yy = 22. - hb;
      if (yy < 5.) {
        col = gold(normalize(vec3(n.x, (yy - 2.5) / 3., 1.)), .95 + .25 * sin(fxc * 1.2 + yy * 2.));
      } else {
        float id = floor(fxc / 3.);
        float st = fract(fxc / 3.);
        alpha = step(yy, 22. - 5. * hash(id)) * smoothstep(0., .25, st) * smoothstep(1., .7, st);
        col = gold(n, .8 - .3 * (yy / 22.));
      }
    }
    alpha *= clamp((1. - u) * cw, 0., 1.);
    o = over(vec4(col * alpha, alpha), o);
  }
  // tieback: a twisted gold rope cinching the drape, with a tassel at the leading edge
  float ty = .58 * H;
  float et = rowE(.58);
  float ta = smoothstep(.6, .92, et) * (1. - uExit);
  if (ta > 0.) {
    float cwT = rowCW(.58, W);
    float dy = (p.y - ty) / uS;
    if (abs(dy) < 5.5 && p.x > E && p.x < E + cwT + 3. * uS) {
      vec3 n = normalize(vec3(0., dy / 6., 1.));
      vec3 col = gold(n, .85 + .3 * sin(p.x / uS * .9 + dy * 1.3));
      float a = smoothstep(5.5, 4.5, abs(dy)) * ta;
      o = over(vec4(col * a, a), o);
    }
    vec4 t = tassel(p, vec2(E + cwT + 2. * uS, ty + 3. * uS));
    o = over(t * ta, o);
  }
  return o;
}

vec4 valance(vec2 p) {
  float vH = uValH;
  float y = p.y + uVal * vH * 1.6;
  float bh = vH * .30;
  float S = uRes.x / uSwags;
  float f = fract(p.x / S);
  float sf = sin(PI * f);
  float yb = bh + (vH - bh) * (.32 + .68 * sf);
  float xc = p.x / uS, yc = y / uS;
  vec4 o = vec4(0.);
  float below = (y - yb) / uS;
  if (below > 0.) {
    float a = .30 * exp(-below / 16.);
    o = vec4(vec3(.10, .03, .02) * a, a);
  }
  if (below >= 0. && below < 18.) {
    float st = fract(xc / 3.);
    float a = step(below, 18. - 5. * hash(floor(xc / 3.) + 7.)) * smoothstep(0., .25, st) * smoothstep(1., .7, st);
    o = over(vec4(GOLD * (.9 - .4 * below / 18.) * a, a), o);
  }
  if (y >= 0. && y < yb) {
    vec3 col;
    if (y < bh) {
      vec3 n = normalize(vec3(0., -.25 * (y / bh - .5), 1.));
      col = velvet(n, .6, damask(vec2(xc, yc)));
      float yy = (bh - y) / uS;
      float g = smoothstep(2., 1., abs(yy - 3.)) + smoothstep(1.4, .6, abs(yy - 9.)) + smoothstep(2.4, 1., abs(yc - 4.));
      float cx = mod(xc, 30.) - 15., cy = (y - bh * .5) / uS;
      g += .8 * smoothstep(1.2, .3, abs(abs(cx) + abs(cy) * 1.4 - 6.)) * step(12., yy);
      col = mix(col, gold(n, 1.), clamp(g, 0., 1.));
    } else {
      float v = (y - bh) / max(yb - bh, 1.);
      float ph = v * PI * 5.;
      float sl = 1.3 * cos(ph) * (1. + 1.2 * (1. - sf));
      vec3 n = normalize(vec3(-cos(PI * f) * .8 * v, -sl * .6, 1.));
      col = velvet(n, sin(ph), damask(vec2(xc, yc)) * .6) * (.85 + .25 * sf);
      float ed = (yb - y) / uS;
      if (ed < 4.5) col = gold(normalize(vec3(0., (ed - 2.2) / 2.5, 1.)), 1.);
    }
    o = vec4(col, 1.);
  }
  float k = floor(p.x / S + .5);
  if (k >= 1. && k <= uSwags - 1.) {
    vec2 c = vec2(k * S + sin(uTime * 1.1 + k) * 1.5 * uS, bh + (vH - bh) * .32 + 5. * uS);
    o = over(tassel(vec2(p.x, y), c), o);
  }
  return o;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec4 acc = curtain(p, uRes.y);
  acc = over(curtain(vec2(uRes.x - p.x, p.y), uRes.y), acc);
  acc = over(valance(p), acc);
  gl_FragColor = acc;
}`;

export type Curtains = {
  /** start the clock: curtains begin parting after `delayMs` */
  play(delayMs: number): void;
  /** 0 = framing the page, 1 = drawn fully out of view (scrubbed by scroll) */
  setExit(p: number): void;
  reset(): void;
  destroy(): void;
};
export function createCurtains(canvas: HTMLCanvasElement): Curtains | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
    return s;
  };
  let prog: WebGLProgram;
  try {
    prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "link");
  } catch (err) {
    console.warn("Curtains disabled:", err);
    return null;
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { res: U("uRes"), s: U("uS"), t: U("uT"), exit: U("uExit"), val: U("uVal"), swags: U("uSwags"), time: U("uTime"), valH: U("uValH") };

  const born = performance.now();
  let t0 = -1;
  let exitP = 0;
  let raf = 0;
  let dpr = 1;

  const size = () => {
    const phone = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    dpr = Math.min(window.devicePixelRatio || 1, phone ? 1 : 1.5);
    const w = Math.round(window.innerWidth * dpr);
    const h = Math.round(window.innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
  };
  const io = (p: number) => { p = Math.min(1, Math.max(0, p)); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
  const draw = (now: number) => {
    const ex = io(exitP);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.s, dpr);
    gl.uniform1f(u.t, t0 < 0 ? -1 : (now - t0) / 1000);
    gl.uniform1f(u.exit, ex);
    gl.uniform1f(u.val, ex);
    gl.uniform1f(u.swags, Math.max(2, Math.round(window.innerWidth / 340)));
    gl.uniform1f(u.time, (now - born) / 1000);
    gl.uniform1f(u.valH, Math.min(128, Math.max(64, window.innerHeight * 0.12)) * dpr);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    canvas.style.visibility = exitP >= 1 ? "hidden" : "";
    // stop once the curtains have finished opening and settled (or are out of view);
    // after that a frame is drawn only when scrolling moves them
    const settled = t0 >= 0 && (now - t0) / 1000 > 2.9 + 0.6 + 1.6;
    return exitP >= 1 || settled;
  };
  let playing = false;
  const loop = (now: number) => {
    raf = 0;
    const done = draw(now);
    if (playing && !done) raf = requestAnimationFrame(loop);
  };
  const onResize = () => { size(); if (!raf) draw(performance.now()); };
  size();
  draw(performance.now());
  window.addEventListener("resize", onResize);

  return {
    play(delayMs) {
      t0 = performance.now() + delayMs;
      exitP = 0;
      playing = true;
      if (!raf) raf = requestAnimationFrame(loop);
    },
    setExit(p) {
      const was = exitP;
      exitP = Math.min(1, Math.max(0, p));
      if (exitP !== was && !raf) raf = requestAnimationFrame((now) => { raf = 0; draw(now); });
    },
    reset() {
      cancelAnimationFrame(raf); raf = 0; t0 = -1; exitP = 0; playing = false; canvas.style.visibility = "";
      size(); draw(performance.now());
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    },
  };
}
