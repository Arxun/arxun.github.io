import{r as a,j as u}from"./jsx-runtime-Baehr4Gm.js";import{r as m,q as l,aA as f}from"./three-DcLSqPZ1.js";import{a as p}from"./r3f-Bh_bskN_.js";function w({top:n="#cfdae4",horizon:o="#e3e9ed",bottom:t="#c9d3da",exponent:e=.7}={}){return new m({side:f,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new l(n)},uHorizon:{value:new l(o)},uBottom:{value:new l(t)},uExp:{value:e}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uBottom;
      uniform float uExp;
      varying vec3 vDir;
      void main() {
        float h = vDir.y;
        vec3 col = h > 0.0
          ? mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), uExp))
          : mix(uHorizon, uBottom, pow(clamp(-h, 0.0, 1.0), 0.5));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function E({radius:n=300,...o}){const t=a.useRef(),e=a.useMemo(()=>w(o),[o.top,o.horizon,o.bottom]);return a.useEffect(()=>()=>e.dispose(),[e]),p(({camera:s})=>{var i;return(i=t.current)==null?void 0:i.position.copy(s.position)}),u.jsx("mesh",{ref:t,material:e,renderOrder:-10,frustumCulled:!1,children:u.jsx("sphereGeometry",{args:[n,24,16]})})}const d=new Map;function v(n,o){const t=Date.now(),e=d.get(n);return e&&e.message===o&&t-e.at<2e3?(e.count+=1,!1):((e==null?void 0:e.count)>1&&console.error(`[武来·${n}] 上条同类错误重复 ${e.count} 次`),d.set(n,{at:t,message:o,count:1}),!0)}function c(n,o,t){const e=(o==null?void 0:o.message)??String(o);v(n,e)&&(console.error(`[武来·${n}]`,o),t!==void 0&&console.error(`[武来·${n}] detail:`,t),o!=null&&o.stack&&console.error(o.stack))}function b(n,o){return(...t)=>{try{o(...t)}catch(e){c(n,e)}}}function L(n){const o=r=>{c("window.error",r.error??r.message,{filename:r.filename,lineno:r.lineno,colno:r.colno})},t=r=>{c("unhandledrejection",r.reason)};window.addEventListener("error",o),window.addEventListener("unhandledrejection",t);const e=n==null?void 0:n.domElement,s=r=>{console.error("[武来·WebGL] context lost（画面可能卡死，需刷新）",r)},i=()=>{console.warn("[武来·WebGL] context restored")};return e==null||e.addEventListener("webglcontextlost",s),e==null||e.addEventListener("webglcontextrestored",i),()=>{window.removeEventListener("error",o),window.removeEventListener("unhandledrejection",t),e==null||e.removeEventListener("webglcontextlost",s),e==null||e.removeEventListener("webglcontextrestored",i)}}function y({vehicle:n,world:o,combat:t}){const e="[武来·init]";n==null?console.error(`${e} vehicle 为 null/undefined，疑为 vehicles 循环依赖`):typeof n.inCar!="boolean"?console.error(`${e} vehicle.inCar 异常`,n):console.info(`${e} vehicle OK`,{inCar:n.inCar,id:n.vehicleId}),o==null?console.error(`${e} combat world 未就绪`):typeof o.lock!="boolean"&&console.warn(`${e} world.lock 类型异常`,o.lock),t==null&&console.error(`${e} combat 未就绪`)}export{E as S,L as a,b as g,y as l,c as r};
