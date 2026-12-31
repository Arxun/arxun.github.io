import{r as n,j as r}from"./jsx-runtime-Baehr4Gm.js";import{ah as G,ag as N,Y as M,ab as W,o as _,I as m,r as A,a7 as z,v as c,D as y,q as B,a6 as F,h as L,x as H}from"./three-NPel3R87.js";import{p as q}from"./index-94w_d5-e.js";import{t as K}from"./runtime-BujngWKi.js";import{F as X}from"./FxLight-8QuwEmLL.js";import{dU as Y,dV as k}from"./chapter1-D4Vdgp3H.js";import{a as J}from"./r3f-Bi-sxl79.js";const C=new Map;function Q(i){if(C.has(i))return C.get(i);const s=new L().load(q(i));return s.colorSpace=H,s.anisotropy=4,C.set(i,s),s}const Z=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,$=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    // 柔和中心光幕：正对视线的柱心柔亮、两侧边缘渐隐（正反两面叠加成均匀体积光感）
    float facing = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.6);
    float vert = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.3, 1.0, vUv.y));
    float bands = 0.85 + 0.15 * sin(vUv.y * 26.0 - uTime * 5.0);
    gl_FragColor = vec4(uColor, facing * vert * bands * uOpacity);
  }
`,w=new F;function se({x:i,z:s,radius:e=1.85,tint:u="#7ef5e2",accent:f="#ffe3a3",visibleWhen:E,intensityScale:x=1}){const v=n.useRef(null),R=n.useRef(null),b=n.useRef(null),P=n.useRef(null);n.useRef(null);const h=n.useRef(null),j=n.useRef(null),O=n.useMemo(()=>Q("/props/fx/magic-circle-runes.png"),[]),o=n.useMemo(()=>({outerPlane:new _(e*2,e*2),innerPlane:new _(e*1.42,e*1.42),disc:new W(e*1.03,56),outerRim:new M(e*1,e*1.055,64),midRim:new M(e*.72,e*.745,56),stoneRing:new M(e*1.08,e*1.18,64),innerRing:new M(e*.52,e*.56,48),beam:new N(e*.82,e*.96,3.6,36,1,!0),mote:new G(.045,6,5)}),[e]),t=n.useMemo(()=>({stone:new z({color:"#333d42",roughness:.9,metalness:.05}),disc:new m({color:"#0b1e26",transparent:!0,opacity:.74,depthWrite:!1}),outerRim:new m({color:u,transparent:!0,opacity:.92,blending:c,depthWrite:!1,toneMapped:!1}),midRim:new m({color:f,transparent:!0,opacity:.78,blending:c,depthWrite:!1,toneMapped:!1}),outer:new m({map:O,color:u,transparent:!0,opacity:.85,blending:c,depthWrite:!1,side:y,toneMapped:!1}),inner:new m({map:O,color:f,transparent:!0,opacity:.65,blending:c,depthWrite:!1,side:y,toneMapped:!1}),innerRing:new m({color:f,transparent:!0,opacity:.45,blending:c,depthWrite:!1,side:y,toneMapped:!1}),beam:new A({uniforms:{uColor:{value:new B(u)},uOpacity:{value:.12},uTime:{value:0}},vertexShader:Z,fragmentShader:$,transparent:!0,depthWrite:!1,side:y,blending:c,toneMapped:!1,customProgramCacheKey:()=>"teleport-fresnel-beam-v1"}),mote:new m({color:f,transparent:!0,opacity:.85,blending:c,depthWrite:!1,toneMapped:!1})}),[O,u,f]);return n.useEffect(()=>()=>{for(const d of Object.values(o))d.dispose();for(const d of Object.values(t))d.dispose()},[o,t]),J(({clock:d},D)=>{const S=E?!!E():!0;if(v.current){v.current.visible=S;const g=K(i,s);v.current.position.set(i,g,s)}if(!S)return;const l=d.elapsedTime,V=Math.min(D,.06),a=Y(k);if(R.current&&(R.current.rotation.z+=V*(.22+a*2.2)),b.current&&(b.current.rotation.z-=V*(.38+a*3.1)),t.outer.opacity=Math.min(1,(.72+.12*Math.sin(l*1.8))*x+a*.25),t.inner.opacity=Math.min(1,(.52+.1*Math.sin(l*2.3+1))*x+a*.3),P.current){const g=.72+a*1.5+.06*Math.sin(l*2.1);P.current.scale.set(1,g,1)}if(t.beam.uniforms.uTime.value=l,t.beam.uniforms.uOpacity.value=(.11+.04*Math.sin(l*2))*x+a*.48,j.current&&(j.current.intensity=1.1+a*3.6),h.current){for(let p=0;p<28;p++){const T=(l*(.24+a*.85)+p/28)%1,I=p*2.39996+l*(.7+a*2.5),U=e*(.78-.42*T)*(.85+.15*Math.sin(p*7.3));w.position.set(Math.cos(I)*U,.12+T*3.2,Math.sin(I)*U),w.scale.setScalar(Math.max(.05,Math.sin(T*Math.PI)*(1+a*.8))),w.updateMatrix(),h.current.setMatrixAt(p,w.matrix)}h.current.instanceMatrix.needsUpdate=!0}}),r.jsxs("group",{ref:v,position:[i,0,s],children:[r.jsx("mesh",{geometry:o.stoneRing,material:t.stone,rotation:[-Math.PI/2,0,0],position:[0,.05,0],receiveShadow:!0}),r.jsx("mesh",{geometry:o.disc,material:t.disc,rotation:[-Math.PI/2,0,0],position:[0,.09,0],renderOrder:2}),r.jsx("mesh",{geometry:o.outerRim,material:t.outerRim,rotation:[-Math.PI/2,0,0],position:[0,.13,0],renderOrder:3}),r.jsx("mesh",{geometry:o.midRim,material:t.midRim,rotation:[-Math.PI/2,0,0],position:[0,.13,0],renderOrder:3}),r.jsxs("group",{position:[0,.15,0],children:[r.jsx("mesh",{ref:R,geometry:o.outerPlane,material:t.outer,rotation:[-Math.PI/2,0,0],renderOrder:3}),r.jsx("mesh",{ref:b,geometry:o.innerPlane,material:t.inner,rotation:[-Math.PI/2,0,0],position:[0,.02,0],renderOrder:3}),r.jsx("mesh",{geometry:o.innerRing,material:t.innerRing,rotation:[-Math.PI/2,0,0],position:[0,.03,0],renderOrder:3})]}),r.jsx("mesh",{ref:P,geometry:o.beam,material:t.beam,position:[0,1.8,0],renderOrder:4}),r.jsx("instancedMesh",{ref:h,args:[o.mote,t.mote,28],frustumCulled:!1,renderOrder:5}),r.jsx(X,{ref:j,position:[0,.9,0],color:u,intensity:1.2,distance:9,decay:2})]})}export{se as T,$ as a,Z as b};
