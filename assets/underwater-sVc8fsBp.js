import{Bt as e,Et as t,K as n,M as r,U as i,b as a,cn as o,ln as s,q as c,ut as l,w as u,y as d}from"./three-BJEEpjwx.js";import{Yn as f,Zn as p,s as m}from"./audio-DKbXPZ2y.js";import{r as h}from"./glitchLog-Ccxal8j8.js";var g={in:[[0,2.48]],plunge:[[2.61,2.36],[5.1,2.33]],out:[[7.56,.85],[8.54,.94]],under:[[9.61,2.5],[12.24,2.6]],up:[[14.97,2.29]]},_=.015,v=44100,y=null,b=null,x={};function S(){return b??=fetch(new URL(new URL(`vann-CqRrdE8U.mp3`,import.meta.url).href,``+import.meta.url)).then(e=>{if(!e.ok)throw Error(String(e.status));return e.arrayBuffer()}).then(e=>new OfflineAudioContext(1,1,v).decodeAudioData(e)).then(e=>{let t=e.getChannelData(0).findIndex(e=>Math.abs(e)>.05)/e.sampleRate;y={buffer:e,shift:Math.min(.09,Math.max(0,t-_))}}).catch(e=>h(`Vannlydene: ${e.message}`)),b}function C(e,t,n=null){if(!y||!f()||t<.01)return!1;let{ctx:r,master:i}=m(),a=g[e];x[e]=x[e]==null?Math.floor(Math.random()*a.length):(x[e]+1)%a.length;let[o,s]=a[x[e]],c=r.createBufferSource(),l=r.createGain();return c.buffer=y.buffer,c.playbackRate.value=.93+.14*Math.random(),l.gain.value=t,c.connect(l).connect(n??i),c.start(r.currentTime,o+y.shift,s),!0}function w(e=.5,t=1){let n=e<=.2?`out`:e<=.55?`in`:`plunge`;C(n,(n===`out`?.17:.12+.215*e)*t)||p(e,t)}var T=2e4,E=560,D=.22,ee=.42,O=.27,k,A,j,M,N,P,F=null,I=!1,L=0,R=0,z=null;function B(){if(!f())return!1;if(M)return!0;({ctx:k,master:A,limiter:j}=m()),M=k.createBiquadFilter(),M.type=`lowpass`,M.Q.value=.4,M.frequency.value=Math.min(T,k.sampleRate/2-100),N=k.createGain(),P=k.createGain(),N.gain.value=P.gain.value=0,N.connect(j),P.connect(j),A.connect(M).connect(j),A.disconnect(j),z=k.createBuffer(1,k.sampleRate*4,k.sampleRate);let e=z.getChannelData(0),t=0;for(let n=0;n<e.length;n++)e[n]=3.2*(t=(t+.02*(Math.random()*2-1))/1.02);let n=k.sampleRate/4;for(let t=0;t<n;t++)e[e.length-n+t]=e[e.length-n+t]*(1-t/n)+e[t]*(t/n);return!0}function V(){let e=[],t=(t,n=1)=>{let r=k.createBufferSource();return r.buffer=t,r.loop=!0,t===z&&(r.loopStart=.25),r.playbackRate.value=n,r.start(0,Math.random()*t.duration),e.push(r),r},n=(e,t,n)=>{let r=k.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r},r=k.createGain(),i=k.createGain();return r.gain.value=D,i.gain.value=D*.5,t(z,.6).connect(n(`lowpass`,150,.8)).connect(r).connect(N),t(z,1.3).connect(n(`bandpass`,330,.9)).connect(i).connect(N),{swell(e){r.gain.setTargetAtTime(D*(.8+.25*Math.sin(e*.5)),e,.6),i.gain.setTargetAtTime(D*(.42+.22*Math.sin(e*.37+2)),e,.6)},stop(t){for(let n of e)n.stop(t)}}}function H(e,t,n){let r=k.createOscillator(),i=k.createGain(),a=1150-800*t+160*Math.random(),o=.045+.075*t;r.frequency.setValueAtTime(a,e),r.frequency.exponentialRampToValueAtTime(a*(1.5+.5*Math.random()),e+o),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+.006),i.gain.exponentialRampToValueAtTime(1e-4,e+o),r.connect(i).connect(P),r.start(e),r.stop(e+o+.02)}function U(e,t,n,r=k.currentTime){for(let i=0;i<e;i++)H(r+t*Math.random()**1.5,Math.random()**1.4,n*(.35+.65*Math.random()))}function W(e,t,n,r,i,{q:a=.8,top:o=.1,when:s=0,rate:c=1}={}){let l=k.currentTime+s,u=k.createBufferSource(),d=k.createBiquadFilter(),f=k.createGain();u.buffer=z,u.playbackRate.value=c,d.type=e,d.Q.value=a,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(n,l+r),f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(i,l+r*o),f.gain.exponentialRampToValueAtTime(1e-4,l+r),u.connect(d).connect(f).connect(P),u.start(l,Math.random()*2,r+.05)}function G(e){if(e===I)return;I=e;let t=k.currentTime;M.frequency.cancelScheduledValues(t),M.frequency.setTargetAtTime(e?E:Math.min(T,k.sampleRate/2-100),t,e?.05:.09),e?(F??=V(),P.gain.setValueAtTime(A.gain.value,t),C(`under`,ee,P)):C(`up`,O,P),N.gain.setTargetAtTime(e?A.gain.value:0,t,e?.25:.1),L=0}var K={step(e){if(!e&&!I&&!F||!B())return;G(e);let t=k.currentTime;t<L||(L=t+.25,clearTimeout(R),e&&(R=setTimeout(()=>K.stop(),1500)),P.gain.setTargetAtTime(A.gain.value,t,.05),N.gain.setTargetAtTime(e?A.gain.value:0,t,e?.25:.1),e?F?.swell(t):F&&=(F.stop(t+1),null))},breathIn(e=1){!I||e<.05||!f()||W(`bandpass`,1500,2300,1.35,.55*e,{q:1.4,top:.4,rate:2})},breathOut(e=1,t=!0){!I||e<.05||!f()||(t&&W(`lowpass`,520,300,1.9,.9*e,{top:.2,rate:1.4}),U(t?20:6,t?1.9:.7,.1*e))},stop(){if(clearTimeout(R),!M)return;I=!1;let e=k.currentTime;M.frequency.cancelScheduledValues(e),M.frequency.setTargetAtTime(Math.min(T,k.sampleRate/2-100),e,.05),N.gain.setTargetAtTime(0,e,.1),F?.stop(e+.6),F=null}},q=220,J=1.15,Y=13,X=17,Z=1.1,Q=1.6,te=(e,t)=>Math.min(14,Math.max(0,e)/(J+t*6));function ne(e,t,n=0){let r=t?4.8:7.5,i=e+n*2-(t?0:1.5),a=Math.floor(i/r),o=i-a*r;return t?{n:a,in:o<1.5?Math.sin(o/1.5*Math.PI):0,out:o>2&&o<4?Math.sin((o-2)/2*Math.PI):0}:{n:a,in:0,out:a>=0&&o<.6?.45:0}}var $=`
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`;function re(n){let i=new a,o=new d(new Float32Array(660),3).setUsage(r),s=new d(new Float32Array(880).fill(-1),4).setUsage(r);i.setAttribute(`position`,o),i.setAttribute(`born`,s);let c=new e({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 born;
      uniform float time, pixels, sight;
      varying float seen, shine;
      void main() {
        float age = time - born.x;
        float left = born.y - age;
        vec3 p = position;
        // It wobbles as it goes up, and spreads from the others
        float turn = born.w * 40. + age * (5. + 3. * born.w);
        p.y += age * (${J.toFixed(2)} + born.z * 6.);
        p.xz += vec2(sin(turn), cos(turn * .83)) * (.03 + .05 * min(age, 1.5));
        vec4 v = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * v;
        float off = -v.z;
        gl_PointSize = clamp(born.z * (1. + .12 * age) * pixels / max(off, .1), 1.5, 90.);
        seen = age < 0. || left < 0. ? 0. : smoothstep(0., .12, age) * smoothstep(0., .15, left) * smoothstep(.35, .9, off) * (1. - smoothstep(sight * .5, sight, off));
        shine = .75 + .25 * sin(turn * 2.);
        if (seen <= 0.) gl_Position = vec4(2., 2., 2., 1.);
      }`,fragmentShader:`
      uniform float bright;
      varying float seen, shine;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        if (r > 1.) discard;
        // A thin bright rim, clear in the middle, the light from over it caught up to the left and faintly below
        float rim = smoothstep(.55, .9, r) * (1. - smoothstep(.93, 1., r));
        float glint = 1. - smoothstep(.0, .3, length(p - vec2(-.34, -.38)));
        float low = (1. - smoothstep(.0, .4, length(p - vec2(.3, .42)))) * .35;
        float a = (rim * .78 + glint * .95 + low + .07) * seen * shine;
        gl_FragColor = vec4(mix(vec3(.5, .8, .88), vec3(.95, 1., 1.), glint + rim * .4) * bright, min(a, 1.));${$}
      }`}),l=new t(i,c);l.name=`bubbles`;let u=0,f=-1;return{points:l,alive:e=>e<f,add(e,t,n,r,i,a){let c=te(a-n,i);c>.05&&(o.setXYZ(u,t,n,r),s.setXYZW(u,e,c,i,Math.random()),u=(u+1)%q,f=Math.max(f,e+c),o.needsUpdate=s.needsUpdate=!0)},clear(){s.array.fill(-1),s.needsUpdate=!0,f=-1}}}function ie(n,r){let i=new a;i.setAttribute(`position`,new d(Float32Array.from({length:n*3},()=>Math.random()),3)),i.setAttribute(`kind`,new d(Float32Array.from({length:n},()=>Math.random()),1));let o=new e({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float kind;
      uniform float time, pixels, level, still, amount, sight;
      varying float seen, own;
      void main() {
        // A box of them that goes with the camera: each stands in the water, and one you leave behind turns up ahead
        vec3 drift = vec3(sin(time * .11 + kind * 40.) * .5 + time * .05, sin(time * .17 + kind * 70.) * .3 - time * .035, cos(time * .13 + kind * 55.) * .5) * still;
        vec3 p = mod(position * ${Y.toFixed(1)} + drift - cameraPosition, ${Y.toFixed(1)}) - ${(Y/2).toFixed(2)};
        float far = length(p);
        vec4 v = viewMatrix * vec4(p + cameraPosition, 1.);
        gl_Position = projectionMatrix * v;
        float size = .016 + .034 * kind * kind * kind;
        gl_PointSize = clamp(size * pixels / max(-v.z, .1), 1.6, 11.);
        own = kind;
        seen = amount * smoothstep(.5, 1.5, far) * (1. - smoothstep(${(Y*.28).toFixed(2)}, ${(Y*.49).toFixed(2)}, far)) * smoothstep(0., .25, level - p.y - cameraPosition.y);
        if (seen <= 0.) gl_Position = vec4(2., 2., 2., 1.);
      }`,fragmentShader:`
      uniform float bright, alight;
      varying float seen, own;
      void main() {
        float r = length(gl_PointCoord * 2. - 1.);
        float a = (1. - smoothstep(.2, 1., r)) * seen * (.42 + .4 * own);
        // (in a sea that glows at night a few of them do too)
        float lit = alight * step(.72, own);
        gl_FragColor = vec4(mix(vec3(.78, .95, .9) * bright, vec3(.25, .95, 1.), lit), min(1., a * (1. + lit)));${$}
      }`}),s=new t(i,o);return s.name=`motes`,s}function ae(t,r){let i=new c;i.setAttribute(`position`,new d(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute(`own`,new n(Float32Array.from({length:t*4},()=>Math.random()),4)),i.instanceCount=t;let a=new e({uniforms:r,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`
      attribute vec4 own;
      uniform float time, level, still, sight;
      uniform vec3 beam;
      varying vec2 at;
      varying float seen, mine;
      void main() {
        // Where it comes through the surface: fixed in the sea, and round again ahead of you as you swim on
        vec2 from = mod(own.xy * ${34 .toFixed(1)} - cameraPosition.xz, ${34 .toFixed(1)}) - ${X.toFixed(1)};
        float off = length(from);
        vec3 top = vec3(from.x + cameraPosition.x, level, from.y + cameraPosition.z);
        float len = 7. + 6. * own.z;
        vec3 mid = top + beam * len * .4;
        vec3 side = normalize(cross(beam, cameraPosition - mid) + vec3(1e-4, 0., 0.));
        // (wider the deeper it goes)
        float wide = (.45 + 1.5 * own.w * own.w) * (.55 + .9 * position.y);
        vec3 p = top + beam * len * position.y + side * position.x * wide;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        at = position.xy;
        mine = own.z * 31. + own.w * 17.;
        // Each comes and goes as the waves over it gather the light and let it go
        float t = time * still;
        float swell = .5 + .5 * sin(t * (.35 + .3 * own.z) + mine) * sin(t * .23 + mine * 1.7);
        seen = smoothstep(.12, .85, swell) * smoothstep(2., 5., off) * (1. - smoothstep(${(X*.62).toFixed(1)}, ${X.toFixed(1)}, off)) * (1. - smoothstep(sight * .45, sight * 1.05, off));
      }`,fragmentShader:`
      uniform float time, still, strength;
      uniform vec3 tint;
      varying vec2 at;
      varying float seen, mine;
      void main() {
        float x = at.x * at.x;
        float a = (1. - x) * (1. - x) * (1. - x);
        // Finer rays in it
        a *= .74 + .26 * sin(at.x * 7. + mine + time * still * .5) * sin(at.x * 5.3 - mine - time * still * .37);
        a *= smoothstep(0., .05, at.y) * pow(max(1. - at.y, 0.), 1.4) * seen * strength;
        gl_FragColor = vec4(tint, a);${$}
      }`}),o=new l(i,a);return o.name=`light shafts`,o}function oe(t){let n=new a;n.setAttribute(`position`,new d(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=new e({uniforms:t,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
      varying vec2 at;
      void main() {
        at = position.xy;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,fragmentShader:`
      uniform float time, still, under, down, up, aspect, bright;
      varying vec2 at;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float cloud(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
      }
      // Fine bubbles, one in some of the squares of a net that every other column stands askew in
      float froth(vec2 p, float often) {
        p.y += hash(vec2(floor(p.x), 4.)) * 9.;
        vec2 cell = floor(p), here = fract(p) - .5;
        float n = hash(cell);
        float r = .08 + .26 * hash(cell + 7.) * hash(cell + 9.);
        float d = length(here - (vec2(hash(cell + 3.), hash(cell + 5.)) - .5) * (.98 - 2. * r));
        return step(n, often) * (smoothstep(r * .4, r * .85, d) * .8 + .2) * (1. - smoothstep(r * .8, r, d));
      }
      void main() {
        vec2 p = vec2(at.x * aspect, at.y);
        float edge = length(at * vec2(.78, .84));
        float t = time * still;
        // The edges close in, and breathe a little with the swell
        float dark = smoothstep(.5, 1.25, edge + .03 * sin(t * .7 + at.x * 3.)) * .62 * under;
        float light = 0.;
        // Going under: foam rushing up past you, thickest at first and at the edges
        if (down > 0.) {
          float past = 1. - down;
          float foam = cloud(p * vec2(2.6, 1.5) - vec2(0., past * 7.)) * .6 + cloud(p * vec2(6., 3.4) - vec2(2., past * 12.)) * .4;
          foam = smoothstep(.95 - .75 * down, 1.25 - .55 * down, foam + .22 * edge);
          float f = froth(p * 9. - vec2(0., past * 13.), .4 * down) * .7 + froth(p * 17. + vec2(1.1, -past * 21.), .55 * down) * .55;
          light += (foam * (.25 + .6 * smoothstep(.2, 1.1, edge)) + f) * smoothstep(0., .4, down);
        }
        // Coming up: the last of the water slides down off the glass, and a few drops after it
        if (up > 0.) {
          float past = 1. - up;
          float rim = 1.3 - past * 4.2 - .5 * cloud(vec2(p.x * 1.7, 3.)) - .22 * cloud(vec2(p.x * 5.3, 8.));
          float d = rim - at.y; // (over 0: still water here)
          float sheet = smoothstep(0., .12, d);
          light += .34 * smoothstep(-.012, 0., d) * exp(-max(d, 0.) * 26.) + sheet * .2 * smoothstep(.35, .95, cloud(vec2(p.x * 7., at.y * 1.4 + past * 5.)));
          dark += sheet * .1;
          float lane = p.x * 9.;
          float id = hash(vec2(floor(lane), 11.));
          float drop = 1.2 - past * (.9 + 1.8 * id) - .9 * hash(vec2(floor(lane), 5.));
          float dx = (fract(lane) - .5) / (.07 + .06 * id), dy = at.y - drop;
          float body = 1. - smoothstep(.5, 1., length(vec2(dx, dy / (dy > 0. ? .09 : .02))));
          light += step(.5, id) * body * .26 * smoothstep(0., .3, up) * (1. - sheet);
        }
        light = min(light, 1.) * .62;
        gl_FragColor = vec4(vec3(.72, .93, 1.) * light * light * bright, 1.); // (squared: the canvas's own curve lifts it again)${$}
        float a = clamp(dark + light * .9, 0., .9);
        gl_FragColor = vec4(gl_FragColor.rgb + vec3(.004, .07, .1) * dark, a);
      }`}),i=new l(n,r);return i.name=`under water, on the view`,i.renderOrder=900,i}function se({low:e=!1,reduced:t=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches}={}){globalThis.OfflineAudioContext&&S();let n={time:{value:0},pixels:{value:600},aspect:{value:1.6},level:{value:0},sight:{value:20},still:{value:t?.15:1},amount:{value:0},bright:{value:1},alight:{value:0},strength:{value:0},tint:{value:new u(.72,1,.95)},beam:{value:new s(0,-1,0)},under:{value:0},down:{value:0},up:{value:0}},r=re(n),a=ie(e?220:560,n),c=ae(e?18:34,n),l=oe(n),d=new i;d.name=`under water`,d.userData.noBatch=!0;let f=new o,p=new s;for(let e of[c,a,r.points,l])e.frustumCulled=!1,e.userData.noStand=!0,e.raycast=()=>{},e!==l&&(e.renderOrder=20),d.add(e);r.points.onBeforeRender=a.onBeforeRender=(e,t,r)=>{let i=e.getRenderTarget();i?f.set(i.width,i.height):e.getDrawingBufferSize(f),n.pixels.value=f.y/2*r.projectionMatrix.elements[5]};let m=new Map,h=K,g=0,_=!1,v=!0;function y(e,t,n,i,a,o){for(let s=0;s<i;s++){let i=Math.random();r.add(g-Math.random()*.03,e+(Math.random()-.5)*a,t+(Math.random()-.5)*a,n+(Math.random()-.5)*a,.03+.1*i*i,o)}}return{group:d,puff:y,breathe(t,n,r,i,a=1){let o=m.get(t);o||m.set(t,o={began:g,seed:Math.random(),at:g,n:-9,inN:-9,owed:0});let s=Math.min(.1,g-o.at);o.at=g;let c=ne(g-o.began,i,o.seed);if(c.in>0&&o.inN!==c.n&&(o.inN=c.n,h.breathIn(a)),c.out>0){o.n!==c.n&&(o.n=c.n,o.owed=1,h.breathOut(a,i)),o.owed+=c.out*s*(i?20:16)*(e?.6:1);let t=Math.floor(o.owed);o.owed-=t;for(let e=0;e<t;e++)n.localToWorld(p.set(Math.random()<.5?-.62:.62,-.1,.35)),y(p.x,p.y,p.z,1,.16,r)}},step(i,o,{under:s,level:u=0,sight:d=20,night:f=0,light:p=1,sun:b=null,warm:x=0,alight:S=0,sway:C=!0}){g+=Math.min(i,.1),n.time.value=g;for(let[e,t]of m)g-t.at>.5&&m.delete(e);if(s!==_){if(!v&&!t&&((s?n.down:n.up).value=1),(s?n.up:n.down).value=0,s&&!v){let t=o.position;for(let n=0,r=e?24:60;n<r;n++){let e=Math.random()*Math.PI*2,n=.7+Math.random()*1.9;y(t.x+Math.cos(e)*n,u-.25-Math.random()*1.3,t.z+Math.sin(e)*n,1,.2,u)}}_=s}v=!1,h.step(s),n.down.value=Math.max(0,n.down.value-i/Z),n.up.value=Math.max(0,n.up.value-i/Q),n.under.value+=(+!!s-n.under.value)*Math.min(1,i*5),!s&&n.under.value<.01&&(n.under.value=0);let w=Math.max(0,u-o.position.y);if(n.level.value=u,n.sight.value=d,n.aspect.value=o.aspect,n.bright.value=(1-.68*f)*(1-.03*Math.min(w,12)),n.alight.value=S,n.amount.value=n.under.value,n.strength.value=.5*p*(1-.8*f)*(1-.3*x)*Math.max(.25,1-w/26)*n.under.value,n.tint.value.setRGB(.66+.3*x,1-.14*x,.93-.33*x),b){let e=Math.hypot(b.x,b.z)||1,t=Math.min(.62,e/Math.max(b.length(),1e-4)/1.33);n.beam.value.set(-b.x/e*t,-Math.sqrt(1-t*t),-b.z/e*t)}a.visible=c.visible=n.under.value>0,r.points.visible=r.alive(g),l.visible=n.under.value>0||n.up.value>0,s&&C&&!t&&o.rotateZ(.0095*Math.sin(g*.62)*n.under.value+.004*Math.sin(g*1.07+1))},show(e=!0){for(let t of d.children)t.visible=e},stop(){h.stop(),m.clear(),r.clear(),_=!1,v=!0,n.under.value=n.down.value=n.up.value=0},get bubbling(){return r.alive(g)}}}export{C as n,w as r,se as t};