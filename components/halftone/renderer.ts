// Two-pass WebGL halftone. Pass 1 renders the slow field into a small texture (about one texel
// per screen cell), pass 2 screens it into dots, lines, squares or diamonds at full resolution.
// The field depends on time only through cos/sin of the loop angle, so every loop is seamless.
import { LOOP_SECONDS, type Preset } from '@/lib/presets';

const VERT = `attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const NOISE = `
vec3 permute(vec3 x){ return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 a0 = x - floor(x + 0.5);
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  mat2 r = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) { s += a * snoise(p); p = r * p; a *= 0.5; }
  return s;
}
float fbm2(vec2 p){
  mat2 r = mat2(1.6, 1.2, -1.2, 1.6);
  return 0.62 * snoise(p) + 0.24 * snoise(r * p);
}`;

const FIELD = `precision highp float;
uniform vec2 uFieldRes;
uniform float uAspect, uTime, uScale, uWarp, uLo, uHi;
uniform vec2 uSeed;
uniform int uMode;
${NOISE}
// How far the field travels per loop: smaller is a slower, calmer drift.
uniform float DRIFT;
void main(){
  vec2 uv = gl_FragCoord.xy / uFieldRes;
  float th = uTime * ${(Math.PI * 2 / LOOP_SECONDS).toFixed(8)};
  vec2 c = vec2(cos(th), sin(th));
  vec2 c2 = vec2(cos(2.0 * th), sin(2.0 * th));
  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0) * uScale;
  if (uMode == 2) p *= vec2(0.4, 1.3);
  if (uMode == 3) p *= vec2(1.35, 0.5);
  p += uSeed;
  vec2 q = vec2(fbm(p + DRIFT * c), fbm(p + vec2(5.2, 1.3) + DRIFT * vec2(-c.y, c.x)));
  vec2 r = vec2(fbm(p + 1.1 * q + vec2(1.7, 9.2) + 0.7 * DRIFT * c2), fbm(p + 1.1 * q + vec2(8.3, 2.8) - 0.7 * DRIFT * c2.yx));
  float v = 0.5 + 0.62 * fbm2(p + uWarp * r);
  if (uMode == 1) {
    vec2 o = (uv - vec2(0.32, 0.62)) * vec2(uAspect, 1.0);
    float d = length(o + 0.06 * q);
    float ring = pow(0.5 + 0.5 * sin(d * 24.0 - th), 3.0);
    v = mix(v, v * (0.45 + 1.1 * ring), 0.65 * smoothstep(1.2, 0.1, d));
  }
  gl_FragColor = vec4(smoothstep(uLo, uHi, v), 0.0, 0.0, 1.0);
}`;

const SCREEN = `precision highp float;
uniform vec2 uRes;
uniform float uCell, uAngle;
uniform int uFamily;
uniform sampler2D uField, uMask;
uniform float uMaskOn, uDim;
uniform vec3 uLens;
uniform float uMag, uRingW;
uniform vec3 uC0, uC1, uC2, uC3, uBg;
uniform vec4 uFade;
vec3 ramp(float v){
  vec3 c = mix(mix(uC3, uC2, 0.35), uC2, smoothstep(0.05, 0.5, v));
  c = mix(c, uC1, smoothstep(0.42, 0.8, v));
  return mix(c, uC0, smoothstep(0.78, 1.0, v));
}
void main(){
  vec2 px = gl_FragCoord.xy;
  // Printer's loupe: inside the ring the whole print (screen, field, letters) is magnified.
  float ld = uLens.z > 0.0 ? distance(px, uLens.xy) : 1e6;
  if (ld < uLens.z) px = uLens.xy + (px - uLens.xy) / uMag;
  float ca = cos(uAngle), sa = sin(uAngle);
  vec2 g = vec2(ca * px.x + sa * px.y, -sa * px.x + ca * px.y) / uCell;
  vec2 id = floor(g) + 0.5;
  vec2 l = g - id;
  vec2 s = (uFamily == 1 ? vec2(g.x, id.y) : id) * uCell;
  vec2 uv = clamp(vec2(ca * s.x - sa * s.y, sa * s.x + ca * s.y) / uRes, 0.0, 1.0);
  float v = texture2D(uField, uv).r;
  if (uMaskOn > 0.5) { float m = texture2D(uMask, uv).r; v = mix(v * uDim, 0.6 + 0.4 * v, m); }
  float f = 1.0;
  if (uFade.x > 0.0) f *= smoothstep(0.0, uFade.x, 1.0 - uv.y);
  if (uFade.y > 0.0) f *= smoothstep(0.0, uFade.y, uv.y);
  if (uFade.z > 0.0) f *= smoothstep(0.0, uFade.z, uv.x);
  if (uFade.w > 0.0) f *= smoothstep(0.0, uFade.w, 1.0 - uv.x);
  v *= f;
  float aa = 0.9 / uCell;
  float cov;
  if (uFamily == 0) { float r = 0.54 * sqrt(v); cov = 1.0 - smoothstep(r - aa, r + aa, length(l)); }
  else if (uFamily == 1) { float h = 0.5 * v; cov = 1.0 - smoothstep(h - aa, h + aa, abs(l.y)); }
  else if (uFamily == 2) { float r = 0.48 * sqrt(v); cov = 1.0 - smoothstep(r - aa, r + aa, max(abs(l.x), abs(l.y))); }
  else { float r = 0.66 * sqrt(v); cov = 1.0 - smoothstep(r - aa, r + aa, abs(l.x) + abs(l.y)); }
  vec3 col = mix(uBg, ramp(v), cov * step(0.01, v));
  if (uLens.z > 0.0) col = mix(col, uC0, 0.85 * (1.0 - smoothstep(0.0, uRingW, abs(ld - uLens.z))));
  float n = fract(sin(dot(px, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor = vec4(col + (n - 0.5) * 0.02, 1.0);
}`;

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGLRenderingContext, vs: string, fs: string) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? 'shader');
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'link');
  const u = (name: string) => gl.getUniformLocation(prog, name);
  return { prog, u };
}

export type Renderer = {
  draw: (t: number) => void;
  resize: () => void;
  /** A white-on-black image (e.g. text) the screen prints brighter; null clears it. */
  setMask: (src: TexImageSource | null) => void;
  /** Loupe centre and radius in CSS px from the canvas's top left; radius 0 hides it. */
  setLens: (x: number, y: number, r: number) => void;
  /** Swaps the palette, paper and dim (for a theme change) without rebuilding the context. */
  setInks: (preset: Preset) => void;
  dispose: () => void;
};

/** Returns null when WebGL is unavailable; callers show the palette fallback instead. */
export function createRenderer(canvas: HTMLCanvasElement, preset: Preset): Renderer | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return null;

  let field, screen;
  try {
    field = compile(gl, VERT, FIELD);
    screen = compile(gl, VERT, SCREEN);
  } catch {
    return null;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = (w: number, h: number) => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  };

  const fbo = gl.createFramebuffer();
  let fieldTex: WebGLTexture | null = null;
  let maskTex: WebGLTexture | null = null;
  const lens = { x: 0, y: 0, r: 0 };
  const LOUPE_MAG = 2.6;
  let fw = 2, fh = 2, cell = preset.cell;
  let [c0, c1, c2, c3] = preset.palette.map(rgb);
  let bg = rgb(preset.bg);
  let dim = preset.dim ?? 0.3;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
    if (canvas.width === w && canvas.height === h && fieldTex) return;
    canvas.width = w;
    canvas.height = h;
    // Finer screen on narrow plates so small type and phones keep enough cells.
    cell = preset.cell * Math.min(1, Math.max(0.66, canvas.clientWidth / 560)) * dpr;
    fw = Math.max(2, Math.ceil((w / cell) * 1.5));
    fh = Math.max(2, Math.ceil((h / cell) * 1.5));
    if (fieldTex) gl!.deleteTexture(fieldTex);
    fieldTex = texture(fw, fh);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
    gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, fieldTex, 0);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
  }

  function draw(t: number) {
    if (!gl || gl.isContextLost()) return;
    const w = canvas.width, h = canvas.height, aspect = w / h;

    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, fw, fh);
    gl.useProgram(field!.prog);
    const fu = field!.u;
    gl.uniform2f(fu('uFieldRes'), fw, fh);
    gl.uniform1f(fu('uAspect'), aspect);
    gl.uniform1f(fu('uTime'), t);
    gl.uniform1f(fu('uScale'), preset.scale);
    gl.uniform1f(fu('uWarp'), preset.warp);
    gl.uniform1f(fu('DRIFT'), preset.drift ?? 0.13);
    gl.uniform1f(fu('uLo'), preset.lo);
    gl.uniform1f(fu('uHi'), preset.hi);
    gl.uniform2f(fu('uSeed'), preset.seed[0], preset.seed[1]);
    gl.uniform1i(fu('uMode'), preset.mode);
    // Keep the field texture off every unit while it is the render target.
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(screen!.prog);
    const su = screen!.u;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fieldTex);
    gl.uniform1i(su('uField'), 0);
    gl.uniform2f(su('uRes'), w, h);
    gl.uniform1f(su('uCell'), cell);
    gl.uniform1f(su('uAngle'), (preset.angle * Math.PI) / 180);
    gl.uniform1i(su('uFamily'), ['dot', 'line', 'square', 'diamond'].indexOf(preset.family));
    gl.uniform3fv(su('uC0'), c0);
    gl.uniform3fv(su('uC1'), c1);
    gl.uniform3fv(su('uC2'), c2);
    gl.uniform3fv(su('uC3'), c3);
    gl.uniform3fv(su('uBg'), bg);
    gl.uniform4fv(su('uFade'), preset.fade);
    gl.uniform1f(su('uMaskOn'), maskTex ? 1 : 0);
    gl.uniform1f(su('uDim'), dim);
    const k = w / Math.max(1, canvas.clientWidth);
    gl.uniform3f(su('uLens'), lens.x * k, h - lens.y * k, lens.r * k);
    gl.uniform1f(su('uMag'), LOUPE_MAG);
    gl.uniform1f(su('uRingW'), 1.2 * k);
    if (maskTex) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, maskTex);
      gl.uniform1i(su('uMask'), 1);
      gl.activeTexture(gl.TEXTURE0);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function setMask(src: TexImageSource | null) {
    if (!gl || gl.isContextLost()) return;
    if (!src) {
      if (maskTex) gl.deleteTexture(maskTex);
      maskTex = null;
      return;
    }
    if (!maskTex) maskTex = texture(1, 1);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, maskTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.activeTexture(gl.TEXTURE0);
  }

  function setInks(p: Preset) {
    [c0, c1, c2, c3] = p.palette.map(rgb);
    bg = rgb(p.bg);
    dim = p.dim ?? 0.3;
  }

  function dispose() {
    gl!.getExtension('WEBGL_lose_context')?.loseContext();
  }

  resize();
  function setLens(x: number, y: number, r: number) {
    lens.x = x;
    lens.y = y;
    lens.r = r;
  }

  return { draw, resize, setMask, setLens, setInks, dispose };
}
