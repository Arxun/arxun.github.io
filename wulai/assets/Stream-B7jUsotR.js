import{r as k,j as P}from"./jsx-runtime-Baehr4Gm.js";import{r as I,D as L,q as O,b0 as V,b1 as q,Z as W,ak as _}from"./three-NPel3R87.js";import{w as Z}from"./combatStore-DXh33_jb.js";import{a as H}from"./r3f-Bi-sxl79.js";const J=`
attribute float aDepth;
attribute float aFall;
uniform float uTime;
uniform float uSpeed;
varying vec2 vFlow;
varying float vDepth;
varying float vFall;
#include <common>
#include <fog_pars_vertex>
void main() {
  vFlow = uv;
  vDepth = aDepth;
  vFall = aFall;
  vec3 p = position;
  float t = uTime * uSpeed;
  p.y += (sin(uv.y * 2.4 - t * 2.2) * 0.02 + sin(uv.y * 5.1 + uv.x * 3.0 - t * 3.1) * 0.012) * (1.0 - aFall * 0.6);
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,K=`
uniform float uTime;
uniform float uSpeed;
uniform float uOpacity;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
varying vec2 vFlow;
varying float vDepth;
varying float vFall;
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

void main() {
  float t = uTime * uSpeed;
  float rush = 1.0 + vFall * 2.4;
  // 两层沿流向错速滚动的波纹，加一层拉长的水线
  float n1 = vnoise(vec2(vFlow.x * 1.3, (vFlow.y - t * 1.1 * rush) * 0.6));
  float n2 = vnoise(vec2(vFlow.x * 2.9 + 7.3, (vFlow.y - t * 1.9 * rush) * 1.25));
  float streak = vnoise(vec2(vFlow.x * 4.2 + 3.1, (vFlow.y - t * 1.5 * rush) * 0.3));
  float flow = n1 * 0.6 + n2 * 0.4;

  float shore = smoothstep(0.0, 0.16, vDepth);
  float shallow = 1.0 - smoothstep(0.04, 0.42, vDepth);

  vec3 col = mix(uDeep, uShallow, clamp(shallow * 0.75 + flow * 0.3, 0.0, 1.0));
  float foam = smoothstep(0.62, 0.9, flow + shallow * 0.3 + vFall * 0.55);
  foam = max(foam * (0.3 + vFall), smoothstep(0.66, 0.9, streak) * 0.3);
  foam = clamp(foam, 0.0, 1.0);
  col = mix(col, uFoam, foam);

  float alpha = shore * mix(uOpacity, 1.0, clamp(foam + vFall * 0.5, 0.0, 1.0));
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,A=6;function N(f,h,v,F){const s=[0];for(let t=1;t<f.length;t++)s.push(s[t-1]+Math.hypot(f[t][0]-f[t-1][0],f[t][1]-f[t-1][1]));const p=s[s.length-1],x=Math.max(2,Math.min(F,Math.ceil(p/v))),e=[];let r=0;for(let t=0;t<=x;t++){const o=p*t/x;for(;r<f.length-2&&s[r+1]<o;)r++;const n=f[r],c=f[r+1],l=Math.max(1e-6,s[r+1]-s[r]),i=(o-s[r])/l,m=n[2]??h,S=c[2]??h;e.push({x:n[0]+(c[0]-n[0])*i,z:n[1]+(c[1]-n[1])*i,half:m+(S-m)*i,d:o})}for(let t=0;t<e.length;t++){const o=e[Math.max(0,t-1)],n=e[Math.min(e.length-1,t+1)],c=Math.max(1e-6,Math.hypot(n.x-o.x,n.z-o.z));e[t].tx=(n.x-o.x)/c,e[t].tz=(n.z-o.z)/c}return e}function Q({points:f,width:h=1,heightAt:v,lift:F=.28,margin:s=.9,step:p=2,maxSegments:x=120}){const e=N(f,h,p,x);let r=1/0;for(let a=0;a<e.length;a++)r=Math.min(r,v(e[a].x,e[a].z)+F),e[a].y=r;const t=e[0],o=e[e.length-1],n=t.half+s,c=o.half+s;e.unshift({...t,x:t.x-t.tx*n,z:t.z-t.tz*n,d:t.d-n}),e.push({...o,x:o.x+o.tx*c,z:o.z+o.tz*c,d:o.d+c});const l=e.length,i=A+1,m=new Float32Array(l*i*3),S=new Float32Array(l*i*2),R=new Float32Array(l*i),U=new Float32Array(l*i);for(let a=0;a<l;a++){const u=e[a],M=e[Math.max(0,a-1)],z=e[Math.min(l-1,a+1)],D=Math.max(1e-6,z.d-M.d),T=Math.min(1,Math.max(0,((M.y-z.y)/D-.12)/.5)),j=u.half+s;for(let b=0;b<i;b++){const E=b/A*2-1,B=u.x-u.tz*E*j,C=u.z+u.tx*E*j,y=a*i+b;m[y*3]=B,m[y*3+1]=u.y,m[y*3+2]=C,S[y*2]=E*j,S[y*2+1]=u.d;const G=u.y-v(B,C);R[y]=a===0||a===l-1||b===0||b===A?Math.min(G,0):G,U[y]=T}}const d=new Uint16Array((l-1)*A*6);let g=0;for(let a=0;a<l-1;a++)for(let u=0;u<A;u++){const M=a*i+u,z=M+1,D=M+i,T=D+1;d[g++]=M,d[g++]=D,d[g++]=z,d[g++]=z,d[g++]=D,d[g++]=T}const w=new W;return w.setAttribute("position",new _(m,3)),w.setAttribute("uv",new _(S,2)),w.setAttribute("aDepth",new _(R,1)),w.setAttribute("aFall",new _(U,1)),w.setIndex(new _(d,1)),w.computeBoundingSphere(),w}function et({points:f,width:h=1,heightAt:v,lift:F=.28,margin:s=.9,step:p=2,maxSegments:x=120,color:e="#6f8b8f",shallow:r="#a9bcba",foam:t="#eef3f1",opacity:o=.8,speed:n=1}){const c=k.useMemo(()=>Q({points:f,width:h,heightAt:v,lift:F,margin:s,step:p,maxSegments:x}),[f,h,v,F,s,p,x]),l=k.useMemo(()=>new I({vertexShader:J,fragmentShader:K,uniforms:{...V.clone(q.fog),uTime:{value:0},uSpeed:{value:n},uOpacity:{value:o},uDeep:{value:new O(e)},uShallow:{value:new O(r)},uFoam:{value:new O(t)}},transparent:!0,depthWrite:!1,side:L,fog:!0}),[e,r,t,o,n]);return k.useEffect(()=>()=>c.dispose(),[c]),k.useEffect(()=>()=>l.dispose(),[l]),H((i,m)=>{Z.paused||(l.uniforms.uTime.value+=Math.min(m,.05))}),P.jsx("mesh",{geometry:c,material:l,renderOrder:1})}export{et as S};
