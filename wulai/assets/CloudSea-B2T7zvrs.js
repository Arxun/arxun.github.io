import{r as m,j as l}from"./jsx-runtime-Baehr4Gm.js";import{o as d,r as h,q as c,b0 as g,b1 as x}from"./three-NPel3R87.js";import{w}from"./combatStore-CvIrEKx2.js";import{a as b}from"./r3f-Bi-sxl79.js";const y=`
uniform float uTime;
uniform float uAmp;
varying vec2 vUv;
varying float vH;
varying vec3 vWorld;
#include <common>
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec3 p = position;
  float t = uTime * 0.028;
  float w = sin(p.x * 0.046 + t) * 0.62 + sin(p.z * 0.038 - t * 0.72) * 0.5;
  w += sin((p.x * 0.7 + p.z) * 0.078 + t * 1.15) * 0.32;
  w += sin((p.x - p.z * 0.6) * 0.13 - t * 0.9) * 0.18;
  p.y += w * uAmp;
  vH = w;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorld = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,_=`
uniform float uTime;
uniform float uOpacity;
uniform vec3 uLow;
uniform vec3 uHigh;
uniform vec3 uShade;
varying vec2 vUv;
varying float vH;
varying vec3 vWorld;
#include <common>
#include <fog_pars_fragment>

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * vnoise(p);
    p = p * 2.07 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s;
}

void main() {
  vec2 p = vWorld.xz * 0.045 + vec2(uTime * 0.012, -uTime * 0.008);
  float n = fbm(p);
  float billow = fbm(p * 0.42 + 3.1);
  float h = clamp(n * 0.5 + billow * 0.38 + vH * 0.22 + 0.08, 0.0, 1.0);
  float hx = fbm(p + vec2(0.045, 0.0)) - fbm(p - vec2(0.045, 0.0));
  float hz = fbm(p + vec2(0.0, 0.045)) - fbm(p - vec2(0.0, 0.045));
  vec3 nrm = normalize(vec3(-hx * 7.5, 1.0, -hz * 7.5));
  float lit = clamp(dot(nrm, normalize(vec3(0.42, 0.74, 0.32))), 0.0, 1.0);
  vec3 col = mix(uShade, uLow, smoothstep(0.12, 0.46, h));
  col = mix(col, uHigh, smoothstep(0.5, 0.9, h));
  col *= 0.48 + lit * 0.68;
  gl_FragColor = vec4(col, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;function s(i,r,n,a,o=1){const e=o<.999;return new h({vertexShader:y,fragmentShader:_,uniforms:{...g.clone(x.fog),uTime:{value:0},uOpacity:{value:o},uAmp:{value:i},uLow:{value:new c(r)},uHigh:{value:new c(n)},uShade:{value:new c(a)}},fog:!0,transparent:e,depthWrite:!e})}function H({y:i=6,size:r=520,seed:n=3,amp:a=1,opacity:o=1}){const e=m.useMemo(()=>{const f=new d(r,r,96,96);return f.rotateX(-Math.PI/2),f},[r]),t=m.useMemo(()=>[s(5.6*a,"#9aafbc","#e4eef3","#4e6472",o*.55),s(4.2*a,"#c5d5de","#f4f8fa","#6d8492",o*.75),s(3.1*a,"#dce6eb","#ffffff","#8aa0ac",o*.9)],[a,o]);return m.useEffect(()=>()=>{e.dispose(),t.forEach(f=>f.dispose())},[e,t]),b((f,v)=>{if(w.paused)return;const u=Math.min(v,.05);for(const p of t)p.uniforms.uTime.value+=u}),l.jsxs("group",{children:[l.jsx("mesh",{geometry:e,material:t[0],position:[n*.01,i-1.8,0]}),l.jsx("mesh",{geometry:e,material:t[1],position:[0,i+.5,n*.02]}),l.jsx("mesh",{geometry:e,material:t[2],position:[-n*.01,i+2.2,0]})]})}export{H as C};
