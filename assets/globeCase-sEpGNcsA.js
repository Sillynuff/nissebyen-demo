import{Bt as e,Dt as t,Et as n,Jt as r,O as i,U as a,Y as o,b as s,c,cn as l,d as u,ln as d,nt as f,st as p,y as m}from"./three-BJEEpjwx.js";import{f as h,g,m as _,n as v,o as y,r as b,t as x}from"./furnitureKit-NeNStJdc.js";import{o as S}from"./buildings-BPjtA3bv.js";var C={village:10360885,lake:354158,train:1331518,peak:4207745,shelter:10172706,trail:1922943,church:7811919,rescue:11870507,rune:2114662,lantern:8005975,penguin:1343122,beaver:7487524},w=`
  varying vec3 vN, vEye;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    vN = normalMatrix * normal;
    vEye = -p.xyz;
    gl_Position = projectionMatrix * p;
  }`,T=h(()=>new e({vertexShader:w,fragmentShader:`
    varying vec3 vN, vEye;
    void main() {
      vec3 n = normalize(vN);
      vec3 r = reflect(-normalize(vEye), n);
      float sky = smoothstep(-.22, .08, r.y);
      float strip = pow(max(0., 1. - abs(r.x + .55)), 10.);
      float shine = strip + pow(max(0., 1. - abs(r.y - .42)), 8.);
      vec3 brass = mix(vec3(.31,.096,.013), vec3(.87,.43,.084), sky);
      brass += vec3(.62,.35,.065) * pow(max(0., -r.y), 2.);
      gl_FragColor = vec4(mix(brass, vec3(1.,.93,.58), min(1.,shine * .85)), 1.);
      #include <colorspace_fragment>
    }`})),E=h(()=>new e({transparent:!0,depthWrite:!1,vertexShader:w,fragmentShader:`
    varying vec3 vN, vEye;
    void main() {
      vec3 n = normalize(vN);
      vec3 eye = normalize(vEye);
      float facing = clamp(dot(n,eye),0.,1.);
      float edge = pow(1. - facing, 3.);
      // Curved window highlights and a fine second reflection inside the rim.
      vec2 p = n.xy;
      float arc = exp(-230. * pow(abs(facing - .52), 2.));
      float window = arc * smoothstep(.2,.65,p.y) * smoothstep(.15,.48,-p.x);
      float glint = pow(max(0., dot(n,normalize(vec3(-.52,.68,.6)))), 165.);
      float rim = exp(-350. * pow(abs(facing - .24), 2.));
      float crescent = rim * smoothstep(.35,.9,p.x - .25*p.y);
      float light = window*.46 + glint*.7 + crescent*.56;
      vec3 tint = mix(vec3(.22,.66,.88),vec3(.94,.99,1.),clamp(light*2.+edge,0.,1.));
      gl_FragColor = vec4(tint, min(.95,.02 + .84*edge + light + .085*rim));
      #include <colorspace_fragment>
    }`}));function D(e,t){let n=new a,r=g(e,.22,{metalness:.19}),i=T(),s=(e,r)=>y(n,new o(r.map(([e,t])=>new l(e,t)),t?80:40),e);s(r,[[0,0],[98,0],[104,3],[105,8],[103,12],[97,17],[93,21],[91,26],[91,58],[94,62],[97,65],[95,71],[83,77],[0,77]]),s(i,[[103,6],[106,7],[106,10],[103,12],[99,14]]),s(i,[[92,20],[96,21],[96,24],[91,26]]),s(i,[[91,58],[94,59],[96,61],[94,63]]),s(i,[[94,67],[98,68],[98,72],[92,75],[83,77],[77,83],[76,90],[81,95],[81,99],[78,101],[0,101]]),s(r,[[76,81],[80,83],[78,88],[80,92],[77,94]]),s(g(15267583,.58),[[78,100],[79,103],[75,105],[0,105]]);for(let e=0;e<24;e++){let r=new a;if(r.rotation.y=e*Math.PI/12,n.add(r),e%6==0?(_(r,i,0,42,92,16),y(r,new c(4),i,0,42,94)):y(r,new c(4),i,0,42,91).scale.y=e%2?1.8:.85,t)for(let e of[29,55])y(r,new c(1.25),i,0,e,91)}return n.scale.y=.8,S(n)}var O=h(()=>{let e=new Uint8Array(4096);for(let t=0;t<1024;t++){let n=(t%32-15.5)/16,r=((t>>5)-15.5)/16,i=Math.hypot(n,r),a=Math.exp(-Math.abs(n*r)*70)*(1-i);e.set([255,255,255,255*Math.max(0,a,1-i**3*5)],t*4)}let t=new i(e,32,32);return t.magFilter=f,t.needsUpdate=!0,t});function k(e,i){let a=i?112:44,o=new m(new Float32Array(a*3),3),c=new m(new Float32Array(a*3),3),l=e=>p.euclideanModulo(Math.sin(e*12.9898)*43758.5453,1),u=Array.from({length:a},(e,t)=>{let n=76*Math.sqrt(l(t+1)),r=162+Math.sqrt(9025-n**2),i=l(t+702)*2*Math.PI,a=t%9==0,o=.55+.45*l(t+65);return c.setXYZ(t,o,a?.67:o,a?.21:1),{radius:n,top:r,angle:i,velocity:0,height:106+l(t+304)*(r-106),speed:9+16*l(t+501)}}),f=new s().setAttribute(`position`,o).setAttribute(`color`,c);f.boundingSphere=new r(new d(0,162,0),100);let h=new n(f,new t({map:O(),size:i?.017:.012,vertexColors:!0,transparent:!0,opacity:.94,depthWrite:!1}));h.raycast=()=>{},e.add(h);let g=0;return{shake:()=>{g=1;for(let e of u)e.velocity=80+13*e.speed},update:e=>{g=Math.max(0,g-e/3);let t=Math.exp(-3*e);u.forEach((n,r)=>{n.angle+=e*(.1+.04*Math.sin(r)+g*(2+.19*n.speed)),n.velocity*=t,n.height+=e*(n.velocity-n.speed*(1+g)),n.height<105&&(n.height=n.top),n.height>n.top&&(n.height=n.top,n.velocity*=-.45),o.setXYZ(r,n.radius*Math.cos(n.angle),n.height,n.radius*Math.sin(n.angle))}),o.needsUpdate=!0}}}function A(e,t,n){let r=new a,i=new a,o=D(C[e],n);o.position.y=21,i.add(o),i.position.y=-.021,i.scale.setScalar(.001),r.add(i);let s=new a;s.name=`miniature`,s.position.y=102,i.add(s);let c=t(s),l=k(i,n),d=y(i,new u(100,n?64:32,n?48:20),E(),0,162,0);d.name=`glass`,d.castShadow=d.receiveShadow=!1,d.renderOrder=2;let f=new Set([v(),x(),b(),T(),E()]);r.userData.dispose=()=>{let e=new Set;r.traverse(t=>{t.isSprite||t.geometry?.dispose(),t.material&&!f.has(t.material)&&e.add(t.material)});for(let t of e)t.dispose()},r.userData.shake=l.shake;let p=0;return r.userData.update=e=>{l.update(e),c(p+=e)},r.userData.update(0),r}export{A as n,T as r,E as t};