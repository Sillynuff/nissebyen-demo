import{C as e,Cr as t,Ct as n,Dt as r,Et as i,J as a,Jn as o,Kt as s,P as c,T as l,Tt as u,V as d,Vt as f,Xn as p,Yt as m,Zn as h,_ as g,_t as _,at as v,b as y,d as b,fr as x,gt as ee,nt as S,ot as C,rr as w,s as te,st as ne,wr as T,y as E,zn as re}from"./three-DAiSMgNy.js";import{D as ie,F as ae,I as oe,M as se,R as ce,S as D,a as le,f as ue,j as de,k as O,l as fe,x as pe,y as k,z as me}from"./langvatnet-CR-Si0W0.js";import{_ as he,a as ge,c as _e,d as A,f as ve,g as ye,h as j,i as be,l as M,m as xe,n as N,o as Se,p as P,r as Ce,s as F,t as I,u as L}from"./lakeUnder-DjtT60_L.js";import{i as we}from"./copyGeometry-Cl3Wu19p.js";import{l as R}from"./flora-CWlIfcz1.js";import{i as Te,n as Ee,r as De}from"./dive-DdMrFhA_.js";import{n as Oe,t as ke}from"./underwater-CcAFHlkk.js";import{t as Ae}from"./tarnGate-BoyGDwza.js";var je=Math.PI*2,Me=6853707,Ne=[],z=class{constructor(e){this.random=R(e),this.xyz=new Float32Array(3456),this.rgb=new Float32Array(this.xyz.length),this.end=0,this.tints=new Map}tint(e){return e.isColor?e:(this.tints.has(e)||this.tints.set(e,new l(e)),this.tints.get(e))}face(e,t,n,r,i=1){this.end===this.xyz.length&&([this.xyz,this.rgb]=[this.xyz,this.rgb].map(e=>{let t=new Float32Array(e.length*2);return t.set(e),t}));let a=this.tint(r);for(let r of[e,t,n])this.xyz.set(r,this.end),this.rgb[this.end]=a.r*i,this.rgb[this.end+1]=a.g*i,this.rgb[this.end+2]=a.b*i,this.end+=3}lump(e,t,n,r,i,a,o,{detail:s=0,yaw:c=0,rough:l=.12,light:u=1}={}){let d=Ne[s]??=new te(1,s).attributes.position,f=Math.cos(c),p=Math.sin(c),m=this.random()*je,h=e=>{let s=d.getX(e),c=d.getY(e),u=d.getZ(e),h=1+l*Math.sin(3.7*s+4.2*u-2.8*c+m);return[t+f*i*s*h+p*o*u*h,n+a*c*h,r+f*o*u*h-p*i*s*h]};for(let t=0;t<d.count;t+=3)this.face(h(t),h(t+1),h(t+2),e,u)}limb(t,r,{sides:i=6,steps:a=1,furrow:o=0,moss:s=!1}={}){let c=r.map(([e,t,n])=>new T(e,t,n)),l=a===1?c:new e(c).getPoints((c.length-1)*a),u=new T,d=new T,f=new T,p=l.length-1,m;for(let e=0;e<=p;e++){let c=l[e],h=Math.min(r.length-2,Math.floor(e/a)),g=n.lerp(r[h][3],r[h+1][3],e/a-h);u.subVectors(l[Math.min(p,e+1)],l[Math.max(e-1,0)]).normalize(),(!e||Math.abs(u.dot(d))>.99)&&(Math.abs(u.y)>.94?d.set(1,0,0):d.set(0,1,0)),f.crossVectors(u,d).normalize(),d.crossVectors(f,u);let _=Array.from({length:i},(t,n)=>{let r=n*je/i,a=g*(1+o*(n%3==0?-.075:.05+.045*Math.cos(e+n))),s=a*Math.cos(r),l=a*Math.sin(r);return[c.x+d.x*s+f.x*l,c.y+d.y*s+f.y*l,c.z+d.z*s+f.z*l]});for(let n=0;n<i;n++){let r=(n+1)%i;if(m&&e!==p||this.face([c.x,c.y,c.z],_[m?n:r],_[m?r:n],t,.85),!m)continue;let a=(_[n][1]+_[r][1]-2*c.y)/(2*g),l=s&&a>.27+.23*Math.sin(e*.72+n),u=(1+o*(n%3==0?-.4:n%3==1?.28:-.06))*(1+o*.12*Math.sin(e*.68+n));this.face(m[n],m[r],_[r],l?Me:t,u),this.face(m[n],_[r],_[n],l?Me:t,u)}m=_}}mesh(e,t){let n=new y;n.setAttribute(`position`,new E(this.xyz.slice(0,this.end),3)),n.setAttribute(`color`,new E(this.rgb.slice(0,this.end),3)),n.computeVertexNormals(),n.computeBoundingSphere();let r=new i(n,t);return r.name=e,r}},{sin:B,cos:V,hypot:H,PI:Pe,min:Fe,max:Ie,floor:Le}=Math,U=Pe*2,Re=n.smoothstep,W=null;function ze(){if(W)return W;W=[];let e=R(604);for(let t=0;t<4e3&&W.length<270;t++){let t=-248+486*e(),n=-650+170*e();if(O(t,n)>-3)continue;let r=M(t,n),i=2.4+4.4*e();if(r<1.7||H(t-N.x,n-N.z)<N.reach+i||H((t-F.tang.x)/1.2,(n-F.tang.z)/.65)<F.tang.r||W.some(e=>H(e.x-t,e.z-n)<2.5+(e.r+i)*.68))continue;let a=r<3.4?[`rosett`,`salat`,`tjønnaks`]:r<8?[`tusenblad`,`tjønnaks`,`gress`,`salat`]:[`gress`,`rosett`,`tusenblad`],o=Le(e()*a.length);W.push({x:t,z:n,r:i,deep:r,kinds:[a[o],a[(o+1)%a.length]],tone:Le(e()*3)})}return W}function Be(e,t){let n=0;for(let r of ze()){let i=H(r.x-e,r.z-t);i<r.r*1.5&&(n=Ie(n,1-Re(i,r.r*.5,r.r*1.5)))}return n}var Ve={gress(e,t){for(let n=0;n<6;n++){let r=n*2.4+t(),i=.55+.45*t(),a=.08+.3*t(),o=.045+.035*t(),s=.35+.5*t(),c=e=>.13*B(e*5+n*1.7)*e;e.ribbon(5,e=>({x:V(r)*(a+s*e*e)-B(r)*c(e),y:i*(e-.12*s*e**4),z:B(r)*(a+s*e*e)+V(r)*c(e),a:r+1.7*e+1.1,w:o*(.7+.8*e)*(1-e**5),tone:.55+.75*e+n%2*.1}))}},tusenblad(e,t){for(let n=0;n<2;n++){let r=n*2.5+t(),i=1-.27*n,a=.1+.25*n,o=e=>[V(r)*(a+.22*e*e),i*e,B(r)*(a+.22*e*e)];e.ribbon(3,e=>({x:o(e)[0],y:o(e)[1],z:o(e)[2],a:r+1,w:.02,tone:.6}));for(let t=0;t<9;t++){let n=.14+.86*t/8,[r,i,a]=o(n),s=.33*(1-.62*n)*(t?1:.7);for(let o=0;o<5;o++){let c=o/5*U+t*.6,l=.6+.7*n+o%2*.12;e.face(n,l,[r,i-.012,a],[r+V(c-.15)*s*.62,i+.034,a+B(c-.15)*s*.62],[r+V(c+.05)*s,i+.075,a+B(c+.05)*s])}}}},tjønnaks(e,t){for(let n=0;n<2;n++){let r=n*2.6+t(),i=1-.3*n,a=.1+.25*n,o=e=>[V(r)*(a+.2*e)+.05*B(e*7),i*e,B(r)*(a+.2*e)+.05*V(e*6)];e.ribbon(4,e=>({x:o(e)[0],y:o(e)[1],z:o(e)[2],a:r+1,w:.022,tone:.7}));for(let t=0;t<9;t++){let n=.12+.1*t,i=.36*(1-.45*n),[a,s,c]=o(n);e.blade([a,s,c],r+t*2.5,i,i*.3,.5+.35*n,n,.62+.6*n)}}},rosett(e,t){for(let n=0;n<12;n++){let r=n*2.4+.4*t(),i=.6+.4*t(),a=.55+.4*t();e.ribbon(2,e=>({x:V(r)*a*e*e,y:i*(e-.22*e*e)*1.2,z:B(r)*a*e*e,a:r+Pe/2,w:.055*(1-e)+.004,tone:.55+.75*e}))}},salat(e,t){for(let n=0;n<8;n++){let r=n*2.4+.5*t(),i=n>4;e.blade([V(r)*.05,.02,B(r)*.05],r,i?.62:.95,i?.3:.4,i?1.5:.62,.05,i?1.15:.8,.14)}}};function He(){let e=[],t=[],n=[],r=(n,r,i,a,o)=>t.push(a,o)&&e.push(n,r,i)/3-1;return{leaf:{face(e,t,...i){let[a,o,s]=i.map(n=>r(...n,e,t));n.push(a,o,s)},ribbon(e,t){let i=null;for(let a=0;a<=e;a++){let o=a/e,{x:s,y:c,z:l,a:u,w:d,tone:f}=t(o),p=[-1,1].map(e=>r(s+V(u)*d*e,c,l+B(u)*d*e,o,f));i&&n.push(i[0],i[1],p[0],i[1],p[1],p[0]),i=p}},blade([e,t,i],a,o,s,c,l,u,d=0){let f=[0,.38,.75,1].map(n=>[e+V(a)*o*n,t+o*(c*n-.45*n*n),i+B(a)*o*n]),p=f.map((e,t)=>r(...e,l+.12*t,u*(.8+.1*t)));for(let e of[-1,1]){let t=[.38,.75].map((t,n)=>{let i=s*(n?.8:1),c=f[n+1];return r(c[0]-B(a)*i*e,c[1]+i*.3+d*o*(n?e:-e)*.6,c[2]+V(a)*i*e,l+.15,u*(e>0?1.12:.9))});n.push(p[0],t[0],p[1],p[1],t[0],t[1],p[1],t[1],p[2],p[2],t[1],p[3])}}},xyz:e,own:t,index:n}}var Ue={gress:[[3498042,10337112],[3107418,8175770],[6969900,12756306]],tusenblad:[[4157508,10931304],[7024444,13660254],[3107416,8834984]],tjønnaks:[[5929010,12434261],[8212266,13802062],[4420682,10273898]],rosett:[[4160080,8832124],[5012026,11126882],[3108962,7651238]],salat:[[5212742,12901500],[6061876,12109404],[8014396,13601382]]},We={gress:[1.1,2.4,.55,.35],tusenblad:[.9,1.9,.75,.4],tjønnaks:[.8,1.7,.75,.4],rosett:[.22,.28,.32,.25],salat:[.45,.4,.5,.35]},Ge={gress:1.7,tusenblad:1.7,tjønnaks:1.4,rosett:3.6,salat:1.7},Ke=48;function*qe(e,{COMMON:t,HAZED:n},r){let s=R(77),c=new Map,l=(e,t,n,r,i,a)=>{let o=M(t,n);if(r=Fe(r,o-1.05),r<.18)return;let l=`${e} ${Le((t+270)/Ke)}`;c.has(l)||c.set(l,{kind:e,spot:[],size:[],root:[],tip:[]});let u=c.get(l),[d,f]=Ue[e][a];u.spot.push(t,D-o-.1,n,s()*U),u.size.push(r,i,.05+.13*s());let p=.82+.36*s();for(let[e,t]of[[u.root,d],[u.tip,f]])for(let n of[16,8,0])e.push(Fe(255,(t>>n&255)*p))},u=r?.5:1;for(let e of ze())e.kinds.forEach((t,n)=>{let[r,i,a,o]=We[t],c=Math.round(Ge[t]*e.r*e.r*(n?.35:1)*u*.62);for(let u=0;u<c;u++){let c=s()*U,u=e.r*(n?.7+.6*s():1.15*s()**.62),d=u/e.r,f=e.x+V(c)*u,p=e.z+B(c)*u;if(O(f,p)>-1.5||A(f,p))continue;let m=We[t][0]>.6?.85+.55*Re(e.deep,3.5,7):1;l(t,f,p,(r+i*s()**1.6)*m*(1-.35*Fe(1,d)),a+o*s(),s()<.85?e.tone:Le(s()*3))}}),s()<.15&&(yield);yield;for(let e=0;e<(r?500:1100);e++){let e=-250+490*s(),t=-650+170*s();if(O(e,t)>-2||A(e,t)||H(e-N.x,t-N.z)<N.reach)continue;let n=M(e,t),r=s()<.45?`rosett`:n<4?`salat`:s()<.6?`gress`:`tusenblad`,[i,a,o,c]=We[r];l(r,e,t,i+a*s()**2,o+c*s(),Le(s()*3))}yield;let{tang:d}=F,f=r?330:640;for(let e=0,t=0;t<f&&e<f*9;e++){let e=d.x+(s()-.5)*2*d.r*1.15,n=d.z+(s()-.5)*2*d.r*.62,r=B(e*.42+1.2*B(n*.3))*B(n*.5+.9*B(e*.21))+.25,i=M(e,n),a=H(e-d.x,n-d.z);if(r<0||a<4.5||i<3||j(e,n)<2||H((e-d.x)/1.15,(n-d.z)/.62)>d.r)continue;t++;let o=B(e*.19+n*.13)>.35;l(o?`tusenblad`:`gress`,e,n,3+3.4*s(),o?.9:.75+.4*s(),s()<.75?0:o?1:2),s()<.5&&l(s()<.5?`salat`:`rosett`,e+s()*2-1,n+s()*2-1,.35+.35*s(),.5+.3*s(),0),t%90==0&&(yield)}yield;let p=new o({uniforms:e,side:2,vertexShader:`
      attribute vec2 own; // how far up it is (what the swell takes), how light
      attribute vec4 spot; // where it stands, which way it's turned
      attribute vec3 size, root, tip; // m tall, m wide, how it leans
      uniform float time;
      uniform vec3 elf;
      varying vec3 vAt, vColour;
      void main() {
        vec3 b = vec3(position.xz * size.y, position.y * size.x);
        float c = cos(spot.w), s = sin(spot.w), up = own.x;
        vec3 p = spot.xyz + vec3(b.x * c - b.y * s, b.z, b.x * s + b.y * c);
        p.xz += vec2(c, s) * size.z * size.x * up * up;
        // A slow swell goes through them, and they part for whoever swims in between
        float w = up * min(3., size.x) * .72;
        w *= w;
        p.x += w * (.075 * sin(time * .7 + p.x * .35 + p.z * .22) + .03 * sin(time * 1.6 + p.z * 1.3));
        p.z += w * (.06 * sin(time * .55 + p.z * .4 - p.x * .18));
        vec3 off = p - elf;
        p.xz += normalize(off.xz + 1e-4) * (1. - smoothstep(.3, 1.9, length(off))) * min(1., up * size.x) * .8;
        vAt = p;
        vColour = mix(root, tip, clamp(up * 1.1 - .1, 0., 1.)) * own.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,fragmentShader:`
      ${t}
      varying vec3 vAt, vColour;
      void main() {
        // (one right in front of the camera thins out)
        float lens = length(vAt - cameraPosition);
        if (lens < 2.2 && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) > smoothstep(.7, 2.2, lens)) discard;
        float deep = ${D.toFixed(3)} - vAt.y;
        float open = openLight(vAt.xz) * mix(1., .5, smoothstep(1., 14., deep));
        vec3 light = mix(vec3(.25, .46, .52), vec3(.12, .22, .34), night) + mix(vec3(.52, .8, .86), vec3(.16, .3, .5), night) * open * .95;
        float close = length(vAt - elf);
        light += vec3(.34, .44, .45) * exp(-close * close / 60.) * .75;
        gl_FragColor = vec4(vColour * vColour * light * 1.75, 1.);
        ${n}
      }`}),m={};for(let[e,t]of Object.entries(Ve)){let n=He();t(n.leaf,R(9)),m[e]={position:new a(n.xyz,3),own:new a(n.own,2),index:new x(n.index,1)}}let h=[];for(let{kind:e,spot:t,size:n,root:r,tip:a}of c.values()){let o=new C;o.setAttribute(`position`,m[e].position),o.setAttribute(`own`,m[e].own),o.setIndex(m[e].index),o.setAttribute(`spot`,new v(new Float32Array(t),4)),o.setAttribute(`size`,new v(new Float32Array(n),3)),o.setAttribute(`root`,new v(new Uint8Array(r),3,!0)),o.setAttribute(`tip`,new v(new Uint8Array(a),3,!0)),o.instanceCount=t.length/4;let s=new g,c=new T;for(let e=0;e<t.length;e+=4)s.expandByPoint(c.set(t[e],t[e+1],t[e+2]));o.boundingBox=s.expandByScalar(3.5),o.boundingSphere=s.getBoundingSphere(new w);let l=new i(o,p);l.name=`planter: ${e}`,h.push(l)}return h}var Je={sik:{back:6258578,belly:15660277,fin:10135214,dots:0,long:.46,tall:1,sail:1,n:[22,26],r:[5,6],speed:.62,deep:[3,7]},fjellrøye:{back:4152422,belly:15294522,fin:15161906,dots:3,edge:1,long:.5,tall:1,sail:.9,n:[9,9],r:[4,4],speed:.5,deep:[2.6,6]},fjellørret:{back:7301694,belly:15259556,fin:10123850,dots:2,long:.66,tall:1.05,sail:1,n:[2,3],r:[4,5],speed:.45,deep:[2.4,5]},harr:{back:6187640,belly:14212578,fin:8211054,dots:1,long:.6,tall:.98,sail:2.1,n:[7,6],r:[3,3],speed:.4,deep:[2.2,4]},ørekyte:{back:7174725,belly:15327150,fin:12163674,dots:0,long:.17,tall:.95,sail:.8,n:[34,26],r:[1.3,1.2],speed:.4,deep:[1.9,3.2]},storrøye:{back:3560028,belly:14242094,fin:15161906,dots:3,edge:1,long:1.05,tall:1.12,sail:.85,n:[2,1],r:[8,4],speed:.55,deep:[6,10]}},Ye=[[`harr`,F.bekk.x+3,F.bekk.z+1,2.7],[`harr`,-206,-588,2.8],[`fjellrøye`,F.tang.x-4,F.tang.z+2,3.6],[`fjellrøye`,F.tang.x+17,F.tang.z-6,3.2],[`sik`,26,-580,4.6],[`sik`,-132,-590,5.4],[`sik`,176,-540,5],[`storrøye`,0,-594,8.6],[`ørekyte`,112,-500,2.4],[`ørekyte`,122,-503,2.6]];function Xe(){let e=R(41),t=Ye.map(([e,t,n,r])=>[e,t,n,r,Je[e].r[0]]),n=(e,t,n,r)=>{for(let i=0;i<8;i++){let a=i/8*U,o=e+V(a)*n*1.3,s=t+B(a)*n*.95;if(O(o,s)>-1||M(o,s)<r+.9||A(o,s))return!1}return H(e-N.x,t-N.z)>N.reach+n};for(let[r,i]of[[`sik`,9],[`fjellrøye`,11],[`fjellørret`,15],[`harr`,3],[`ørekyte`,14],[`storrøye`,3]]){let a=Je[r];for(let o=0,s=0;s<i&&o<500;o++){let i=-245+480*e(),o=-645+160*e(),c=a.r[0]+a.r[1]*e(),l=a.deep[0]+(a.deep[1]-a.deep[0])*e();n(i,o,c,l)&&!t.some(([e,t,n])=>H(t-i,n-o)<(e===r?34:12))&&(t.push([r,i,o,l,c]),s++)}}return t}function Ze(){let e=[],t=[],n=[],r=[],i=(r,i,a,o,s)=>(t.push(o),n.push(...s),e.push(r,i,a)/3-1);[[.5,0,-.005],[.475,.03,.042],[.41,.056,.082],[.3,.074,.112],[.14,.08,.126],[-.04,.068,.108],[-.2,.044,.07],[-.32,.02,.036],[-.37,.012,.034]].forEach(([e,t,n],a)=>{for(let o=0;o<8;o++){let s=o/8*U+Pe/8;if(i(V(s)*t,B(s)*Ie(n,.004),e,0,[V(s),B(s),0]),a){let e=(a-1)*8,t=a*8,n=(o+1)%8;r.push(e+o,e+n,t+o,e+n,t+n,t+o)}}});let a=(e,...t)=>{let n=t.map((t,n)=>i(...t,e[n]??1,[1,.3,0]));for(let e=1;e<t.length-1;e++)r.push(n[0],n[e],n[e+1])};a([],[0,0,-.35],[0,.05,-.39],[0,.155,-.53],[0,.03,-.46]),a([],[0,0,-.35],[0,.03,-.46],[0,-.03,-.46]),a([1,1,2,1],[0,0,-.35],[0,-.03,-.46],[0,-.155,-.53],[0,-.05,-.39]),a([1.2,5,5,1.2],[0,.1,.13],[0,.185,.03],[0,.17,-.09],[0,.09,-.08]),a([],[0,.05,-.23],[0,.092,-.28],[0,.04,-.28]),a([1,2,2,1],[0,-.05,-.17],[0,-.13,-.24],[0,-.115,-.27],[0,-.035,-.27]);for(let e of[-1,1]){a([1,2,2],[.05*e,-.05,.27],[.135*e,-.095,.15],[.055*e,-.075,.17]),a([1,2,2],[.03*e,-.095,.03],[.075*e,-.145,-.05],[.02*e,-.095,-.05]);for(let[t,n,a]of[[.021,.0585,3],[.0135,.0615,4]]){let o=i(e*(n+.004),.024,.408,a,[e,0,0]);for(let r=0;r<6;r++)i(e*(n-.004),.024+B(r/6*U)*t,.408+V(r/6*U)*t,a,[e,0,0]);for(let e=0;e<6;e++)r.push(o,o+1+e,o+1+(e+1)%6)}}return{xyz:e,part:t,normal:n,index:r}}function Qe(e,{COMMON:t,HAZED:n},r){let s=Ze(),c=new a(s.xyz,3),l=new a(s.normal,3),u=new a(s.part,1),d=new x(s.index,1),f=R(5),p=(e,t)=>e.push(t>>16&255,t>>8&255,t&255),m=new Map;for(let[e,t,n,i,a]of Xe()){let o=Le((t+270)/Ke);m.has(o)||m.set(o,{place:[],own:[],look:[],back:[],under:[],fins:[],box:new g});let s=m.get(o),c=Je[e],l=Math.round((c.n[0]+c.n[1]*f())*(r&&c.n[0]>5?.55:1)),u=f()<.5?-1:1;for(let e=0;e<l;e++)s.place.push(t,D-i,n,a*u),s.own.push(f(),f(),c.long*(.78+.44*f()),c.speed),s.look.push(c.tall*(.94+.12*f()),c.sail,c.dots,c.edge??0),p(s.back,c.back),p(s.under,c.belly),p(s.fins,c.fin);let d=a*1.3+4;for(let e of[-1,1])s.box.expandByPoint(new T(t+e*d,D-i+e*3,n+e*d))}let h=new o({uniforms:e,side:2,vertexShader:`
      attribute vec4 place, own, look; // the shoal's middle, how wide it goes round (under 0: the other way); when, where in it, m long, m/s; tall, sail, dots, white edges
      attribute vec3 back, under, fins;
      attribute float part;
      uniform float time;
      uniform vec3 elf;
      varying vec3 vAt, vSkin, vNormal, vBack, vUnder, vFin;
      varying float vPart, vDots, vEdge;
      float wide() { return abs(place.w); }
      vec3 along(float t) {
        // Round the middle in a ring that bends, up and down a little, close to the others
        float w = wide(), a = sign(place.w) * t / w + own.x * (1.1 + 4. / w);
        float r = w * (.72 + .28 * sin(a * 2. + place.x) + .3 * (own.y - .5));
        return vec3(cos(a) * r, min(1., w * .16) * (.55 * sin(a * 3. + own.y * 6.3) + (own.y - .5) * 1.5), sin(a) * r * .7);
      }
      void main() {
        // (in fits and starts, as fish do)
        float t = (time + .55 * sin(time * .8 + own.x * 6.3)) * own.w;
        vec3 p = place.xyz + along(t), q = place.xyz + along(t + .15);
        // Out of the way of whoever comes
        vec3 off = p - elf;
        float near = 1. - smoothstep(.9, 3.8, length(off));
        vec3 flee = normalize(off + 1e-3) * near * vec3(2.4, 1., 2.4);
        p += flee; q += flee * 1.06;
        vec3 z = normalize(q - p + vec3(1e-4, 0., 0.)), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x);
        vec3 b = position;
        // (a harr's back fin is a sail, high and long)
        bool sail = part > 4.5 || abs(part - 1.2) < .1;
        if (part > 4.5) b.y = .1 + (b.y - .1) * look.y;
        if (sail) b.z = .02 + (b.z - .02) * (.4 + .6 * look.y);
        vSkin = b;
        b.y *= look.x;
        b *= own.z;
        float beat = time * (6. + 7. * near) * (.35 / sqrt(own.z) + .4) + own.x * 30.;
        b.x += sin(beat + position.z * 5.) * .085 * own.z * smoothstep(.3, -.5, position.z);
        vAt = p + x * b.x + y * b.y + z * b.z;
        vNormal = normalize(x * normal.x + y * normal.y);
        vBack = back; vUnder = under; vFin = fins;
        vPart = sail ? 1. : part; vDots = look.z; vEdge = look.w;
        gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.);
      }`,fragmentShader:`
      ${t}
      varying vec3 vAt, vSkin, vNormal, vBack, vUnder, vFin;
      varying float vPart, vDots, vEdge;
      void main() {
        vec3 c;
        if (vPart > 3.5 && vPart < 4.01) c = vec3(.03, .03, .05);
        else if (vPart > 2.99 && vPart < 3.01) c = vec3(.95, .66, .22);
        else if (vPart > .01) c = mix(vFin, vec3(1., .96, .88), vEdge * smoothstep(1.72, 1.86, vPart) * step(vPart, 2.01));
        else {
          c = mix(vUnder, vBack, smoothstep(-.028, .012, vSkin.y + .012 * sin(vSkin.z * 21.)));
          // Dots in rows down its side, and the edge of its gills
          vec2 g = vec2(vSkin.z * 17., vSkin.y * 24.);
          g.x += .5 * floor(mod(g.y, 2.));
          float d = length(fract(g) - .5 + .16 * vec2(sin(floor(g.x) * 4.7), cos(floor(g.y) * 7.1 + floor(g.x))));
          float where_ = step(.5, vDots) * step(-.02, vSkin.y) * step(vSkin.z, .3);
          vec3 dot_ = vDots < 1.5 ? vec3(.12, .13, .17) : vDots < 2.5 ? vec3(.8, .16, .11) : vec3(.96, .84, .7);
          if (vDots > 1.5 && vDots < 2.5) c = mix(c, vec3(1., .85, .57), where_ * (1. - smoothstep(.3, .36, d)));
          c = mix(c, dot_, where_ * (1. - smoothstep(.17, .23, d)));
          c *= 1. - .35 * (1. - smoothstep(.0, .009, abs(vSkin.z - .315 + 1.8 * vSkin.y * vSkin.y)));
        }
        vec3 n = normalize(vNormal);
        float open = openLight(vAt.xz);
        vec3 light = mix(vec3(.24, .4, .47), vec3(.12, .2, .32), night) * (.8 + .3 * n.y) + mix(vec3(.5, .74, .78), vec3(.16, .3, .46), night) * open * (.75 + .45 * n.y);
        float close = length(vAt - elf);
        light += vec3(.3, .37, .38) * exp(-close * close / 42.);
        // A side that turns to the light flashes
        vec3 half_ = normalize(normalize(cameraPosition - vAt) + vec3(.25, .9, .15));
        float flash = vPart < .01 ? pow(max(dot(n, half_), 0.), 14.) * (.12 + .75 * open) : 0.;
        gl_FragColor = vec4(c * c * light * 1.9 + flash * vec3(.6, .85, .85) * mix(1., .4, night), 1.);
        ${n}
      }`});return[...m.values()].map(e=>{let t=new C;for(let[e,n]of Object.entries({position:c,normal:l,part:u}))t.setAttribute(e,n);t.setIndex(d);for(let n of[`place`,`own`,`look`])t.setAttribute(n,new v(new Float32Array(e[n]),4));for(let n of[`back`,`under`,`fins`])t.setAttribute(n,new v(new Uint8Array(e[n]),3,!0));t.instanceCount=e.place.length/4,t.boundingBox=e.box,t.boundingSphere=e.box.getBoundingSphere(new w);let n=new i(t,h);return n.name=`fiskestimer`,n})}var{hypot:$e,min:et,max:tt,sin:nt,cos:rt}=Math,it=-.2,at=1.2,ot=1.8,st=[.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4],ct={id:`langvatnet`,level:D,splash:Oe,createDive:Ee,holds:(e,t)=>O(e,t)<0,depthAt:(e,t,n=0)=>P(e,t,n+1),landAt:(e,t)=>D-P(e,t),standAt:(e,t)=>j(e,t)<it?D-pe:le,swimAt:(e,t)=>D-pe,deepAt:(e,t)=>j(e,t)<it,iceAt:j,under:e=>e>=at,openingAt:(e,t)=>ie(e,t),keepOut:(e,t)=>!!se(e,t),roofAt(e,t,n,r=null){let i=Te(r);return ye(e,t,n+1)?Ce-ve(e,t)+ot-i.draft:j(e,t)>-.3&&n>i.underIce*.7?i.underIce+xe(e,t):0},swimTo(e,t,n,r=null){if(n<at){if(j(e.x,e.z)>-.45){let n=ie(t.x,t.z,-.6)??he(t.x,t.z).w;ae(n,e.x,e.z)>-.45&&([e.x,e.z]=ce(n,e.x,e.z,-.45))}if(n<.3)return}let i=Te(r),a=n+i.draft,o=.12+1.5*$e(e.x-t.x,e.z-t.z);for(let[t,n,r,i]of Se){let s=e.x-t,c=e.z-n;if(Math.abs(s)>r+1||Math.abs(c)>r+1)continue;let l=$e(s,c);if(l<r+.3&&l>1e-4&&a>M(t,n)-i){let t=et(o,r+.3-l);e.x+=s/l*t,e.z+=c/l*t}}let s=(e,t)=>{if(O(e,t)>-.5)return!1;let r=De(P(e,t,n+1),i);return r<n-.35?!1:n<at||j(e,t)<-.45||r>=i.underIce+xe(e,t)-.05};if(s(e.x,e.z))return;let c=e.x-t.x,l=e.z-t.z;for(let n of st){let r=rt(n),i=nt(n),a=t.x+(c*r-l*i)*r,o=t.z+(c*i+l*r)*r;if(s(a,o))return void([e.x,e.z]=[a,o])}[e.x,e.z]=[t.x,t.z]},edgeAt(e,t){let n=ie(e,t);if(!n||ae(n,e,t)<-1.1)return null;let[r,i]=ce(n,e,t,.75);return{x:r,z:i,y:le}},dryAt(e,t){let{w:n}=he(e,t),[r,i]=ce(n,e,t,.75);return{x:r,z:i,y:le}},holdCamera(e,t){let n=D-t.y,r=ye(t.x,t.z,n+.6),i=n=>{let i=t.x+(e.x-t.x)*n,a=t.z+(e.z-t.z)*n,o=t.y+(e.y-t.y)*n,s=D-o;return O(i,a)>-.4?!1:r?ye(i,a,s+.6)?s>13.4-ve(i,a)+.35&&s<13.1:s<P(i,a,s+.6)-.3&&$e(i-t.x,a-t.z)>.5&&P(i,a,0)>s+.3:s<P(i,a,s+.6)-.3},a=1;for(let e=1;e<=12;e++)if(!i(e/12)){a=tt(.12,(e-1)/12);break}a<1&&(e.x=t.x+(e.x-t.x)*a,e.z=t.z+(e.z-t.z)*a,e.y=t.y+(e.y-t.y)*a),e.y=et(e.y,D-.9-xe(e.x,e.z))}},{sin:G,cos:K,hypot:q,PI:lt,min:J,max:Y,floor:X,exp:ut}=Math,Z=lt*2,Q={x:-272,z:-656,w:536,h:184},dt=95,ft=9,pt=4796482,mt={isbad:.55,kroken:.8},$=`
  uniform float time, night, density;
  uniform vec3 hazeUp, hazeMid, hazeDown, elf;
  uniform sampler2D lightMap, iceMap;
  /** The water's own colour that way: lighter up, darker down. */
  vec3 hazeAt(vec3 dir) {
    return dir.y > 0. ? mix(hazeMid, hazeUp, smoothstep(0., .8, dir.y)) : mix(hazeMid, hazeDown, smoothstep(0., .75, -dir.y));
  }
  /** How much of the day comes in through the open water over there, 0..1. */
  float openLight(vec2 p) {
    return texture2D(lightMap, (p - vec2(${Q.x.toFixed(1)}, ${Q.z.toFixed(1)})) / vec2(${Q.w.toFixed(1)}, ${Q.h.toFixed(1)})).r;
  }`,ht=`
  #include <tonemapping_fragment>
  { vec3 to = vAt - cameraPosition; float far = length(to);
    gl_FragColor.rgb = mix(hazeAt(to / max(far, 1e-3)), gl_FragColor.rgb, exp(-density * density * far * far)); }
  #include <colorspace_fragment>`;function gt(e){return new o({uniforms:e,vertexShader:`
      attribute vec3 color;
      varying vec3 vAt, vNormal, vColour;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vAt = p.xyz;
        vNormal = mat3(modelMatrix) * normal;
        vColour = color;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      ${$}
      varying vec3 vAt, vNormal, vColour;
      void main() {
        vec3 n = normalize(vNormal);
        float deep = ${D.toFixed(3)} - vAt.y;
        float open = openLight(vAt.xz) * mix(1., .5, smoothstep(1., 14., deep));
        float up = max(n.y, 0.);
        // The net of light the waves in the råk throw on the bottom
        float net = 0.;
        if (open > .05 && up > .2) {
          vec2 q = vAt.xz * .085;
          float a = texture2D(iceMap, q + vec2(time * .011, time * .007)).g, b = texture2D(iceMap, q * 1.13 - vec2(time * .009, -time * .012) + .4).g;
          net = smoothstep(.2, .75, min(a, b) * 1.9) * up * (1. - .55 * smoothstep(3., 13., deep));
        }
        // Grain: silt that lies in drifts, fine gravel and shells
        vec4 grain = texture2D(iceMap, vAt.xz / 13.), specks = texture2D(iceMap, vAt.xz / 5. + .2);
        float rough = mix(1., .74 + .5 * grain.b + .16 * specks.b - .2 * specks.a, smoothstep(.3, .8, up));
        vec3 sky = mix(vec3(.52, .8, .86), vec3(.16, .3, .5), night);
        vec3 through = mix(vec3(.17, .33, .4), vec3(.07, .13, .23), night); // (what the ice lets down)
        vec3 light = through * (.62 + .38 * n.y) * 1.5 + sky * open * (.3 + .95 * up) * (1. + 1.7 * net);
        // …and a little by the elf, so there's always something to see close by
        float close = length(vAt - elf);
        light += vec3(.34, .44, .45) * exp(-close * close / 60.) * (.55 + .45 * dot(n, normalize(elf + vec3(0., 1.5, 0.) - vAt)));
        gl_FragColor = vec4(vColour * light * rough * 1.55, 1.);
        ${ht}
      }`})}function _t(e){return new o({uniforms:e,side:2,vertexShader:`
      varying vec3 vAt, vNormal;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vAt = p.xyz;
        vNormal = normal;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      ${$}
      varying vec3 vAt, vNormal;
      void main() {
        vec3 to = vAt - cameraPosition;
        float far = max(length(to), 1e-3);
        vec3 dir = to / far;
        float open = openLight(vAt.xz);
        float flat_ = smoothstep(-.45, -.98, vNormal.y);
        vec2 p = vAt.xz;
        vec4 wide = texture2D(iceMap, p / 47.);
        // (what's frozen deeper in moves a little against what's at its face)
        vec4 inner = texture2D(iceMap, (p + dir.xz / max(abs(dir.y), .25) * .35) / 21. + .37);
        vec4 fine = texture2D(iceMap, mat2(.8, -.6, .6, .8) * p / 9.);
        float snow = smoothstep(.32, .75, wide.b); // drifts lying on it: darker
        vec3 day = mix(vec3(.1, .3, .36), vec3(.045, .1, .19), night);
        vec3 edge = mix(vec3(.3, .82, .84), vec3(.09, .26, .4), night);
        vec3 c = day * (1.05 - .6 * snow) + edge * open * (.62 + .3 * fine.b);
        float cracks = wide.r * .85 + inner.r * .6;
        c += edge * cracks * (.16 + .75 * open) * flat_;
        c += edge * fine.g * .16 * (.3 + open) * flat_;
        float bubbles = inner.a * smoothstep(.42, .6, wide.b);
        c = mix(c, edge * (.42 + .8 * open), bubbles * .75 * flat_);
        // The hanging ice and the cut sides stand in the light
        // (clear in the middle, light along their sides, as ice is)
        float side = 1. - abs(dot(normalize(vNormal), dir));
        c = mix(c, edge * (.16 + .5 * open + (.5 + .7 * open) * side * side * side + .12 * fine.b + .25 * wide.r), 1. - flat_);
        // The elf's own little light on it
        float close = length(vAt - elf);
        c += edge * .2 * exp(-close * close / 16.);
        // At a slant it mirrors the dark
        float slant = flat_ * smoothstep(.5, .08, abs(dir.y));
        c = mix(c, hazeAt(vec3(dir.x, -dir.y, dir.z)) * .8, slant * .55);
        gl_FragColor = vec4(c, 1.);
        ${ht}
      }`})}function vt(e){return new o({uniforms:e,side:2,vertexShader:`
      varying vec3 vAt;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vAt = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      ${$}
      varying vec3 vAt;
      void main() {
        vec3 to = vAt - cameraPosition;
        float far = max(length(to), 1e-3);
        vec2 p = vAt.xz;
        vec2 wave = vec2(
          sin(p.x * 1.9 + p.y * .8 + time * 1.1) + .6 * sin(p.x * -3.7 + p.y * 3.1 - time * 1.6) + .35 * sin(p.x * 7.3 + p.y * 5.6 + time * 2.4),
          sin(p.y * 2.3 - p.x * 1.1 - time * .9) + .6 * sin(p.y * 4.3 + p.x * 2.8 + time * 1.4) + .35 * sin(p.y * 8.1 - p.x * 4.9 - time * 2.7));
        vec2 off = to.xz / far + wave * .04;
        float r = length(off);
        float window = 1. - smoothstep(.62, .84, r);
        vec3 day = mix(vec3(.55, .86, .9), vec3(.9, 1., .98), 1. - smoothstep(0., .6, r));
        float lights = smoothstep(.1, 1., sin(off.x * 5. + off.y * 2.4 + time * .16 + .8 * sin(off.y * 6. - time * .1)));
        vec3 dark = vec3(.05, .13, .27) + vec3(.05, .5, .36) * lights * (1. - r);
        vec3 c = mix(mix(vec3(.12, .42, .46), vec3(.02, .09, .16), night), mix(day, dark, night), window);
        float net = 1. - smoothstep(0., .55, abs(wave.x + wave.y));
        c += mix(vec3(.4, .5, .46), vec3(.08, .2, .22), night) * net * net * (.35 + .65 * window);
        gl_FragColor = vec4(c * 1.15, 1.);
        ${ht}
      }`})}function yt(e){return new o({uniforms:e,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
      attribute vec4 own; // how far round, how far down 0..1, strength, warm
      varying vec3 vAt, vNormal;
      varying vec4 vOwn;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vAt = p.xyz;
        vNormal = normal;
        vOwn = own;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      ${$}
      varying vec3 vAt, vNormal;
      varying vec4 vOwn;
      void main() {
        vec3 to = vAt - cameraPosition;
        float far = max(length(to), 1e-3);
        // Thick through its middle, nothing at its sides, so it has no outline
        float thick = abs(dot(normalize(vNormal.xz), normalize(to.xz + 1e-4)));
        thick = thick * thick * (3. - 2. * thick);
        float a = vOwn.x * 6.2832;
        float rays = .62 + .38 * sin(a * 9. + time * .23) * sin(a * 14. - time * .31 + 1.) + .22 * sin(a * 31. + time * .5);
        float down = pow(max(1. - vOwn.y, 0.), 1.7) * smoothstep(0., .03, vOwn.y);
        float seen = exp(-far / 46.) * smoothstep(1.5, 9., far);
        vec3 day = vec3(.46, .92, .9), moon = vec3(.12, .36, .5), lamp = vec3(1., .62, .26);
        vec3 c = mix(day, mix(moon, lamp, vOwn.w), night);
        float strong = vOwn.z * mix(.3, .2 + .18 * vOwn.w, night);
        gl_FragColor = vec4(c, clamp(thick * rays * down * seen * strong, 0., 1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function bt(e){let t=new i(new b(70,24,14),new o({uniforms:e,side:1,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 way;
      void main() {
        way = position;
        gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.);
      }`,fragmentShader:`
      ${$}
      varying vec3 way;
      void main() {
        gl_FragColor = vec4(hazeAt(normalize(way)), 1.);
        #include <colorspace_fragment>
      }`}));return t.name=`vannet innover`,t.renderOrder=-1e3,t.frustumCulled=!1,t}function*xt(){let e=Q.w/2,t=Q.h/2,n=new Uint8Array(e*t*4);for(let r=0;r<t;r++){let t=Q.z+(r+.5)*2;for(let i=0;i<e;i++){let a=Q.x+(i+.5)*2,o=0;for(let e of ue){if(q(a-e.x,t-e.z)-Y(e.hw,e.hd)*1.4>36)continue;let n=St(e,a,t);o=Y(o,(mt[e.id]??1)*ut(-Y(0,n+.5)/ft))}n[(r*e+i)*4]=n[(r*e+i)*4+3]=255*o}r%12==11&&(yield)}let r=new c(n,e,t);return r.minFilter=r.magFilter=ee,r.needsUpdate=!0,r}function St(e,t,n){let r=K(e.ry),i=G(e.ry),a=t-e.x,o=n-e.z,s=a*r-o*i,c=a*i+o*r;return q(s,c)-oe(e,Math.atan2(c,s))}function*Ct(e){let t=new Uint8Array(e*e*4),n=R(77),r=e=>({n:e,at:Array.from({length:e*e},()=>[n(),n(),n()])}),i=r(5),a=r(13),o=r(22),s=r(6),l=({n:e,at:t},n,r)=>{let i=X(n*e),a=X(r*e),o=9,s=9,c=0;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){let d=t[(a+u+e)%e*e+(i+l+e)%e],f=q(i+l+d[0]-n*e,a+u+d[1]-r*e);f<o?[s,o,c]=[o,f,d[2]]:f<s&&(s=f)}return[o,s,c]},u=({n:e,at:t},n,r)=>{let i=n*e,a=r*e,o=X(i),s=X(a),c=(i-o)**2*(3-2*(i-o)),l=(a-s)**2*(3-2*(a-s)),u=(n,r)=>t[(r+e)%e*e+(n+e)%e][2];return(u(o,s)*(1-c)+u(o+1,s)*c)*(1-l)+(u(o,s+1)*(1-c)+u(o+1,s+1)*c)*l};for(let n=0;n<e;n++){for(let r=0;r<e;r++){let c=r/e,d=n/e,f=(n*e+r)*4,p=.018*G(Z*(3*d+c))+.009*G(Z*(7*c-2*d)),[m,h]=l(i,(c+p+1)%1,(d-p+1)%1),[g,_]=l(a,(c+p+1)%1,(d+p+1)%1),[v,,y]=l(o,c,d);t[f]=255*Y(0,1-(h-m)/.055)**1.5,t[f+1]=255*Y(0,1-(_-g)/.3)**2,t[f+2]=255*(.65*u(s,c,d)+.35*u(i,c,d));let b=.1+.3*y;t[f+3]=y<.35?0:255*(v<b?.45+.55*(v/b)**3:0)}n%24==23&&(yield)}let d=new c(t,e,e);return d.wrapS=d.wrapT=re,d.magFilter=ee,d.minFilter=_,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,d}var wt=10131064,Tt=4939354,Et=7635594,Dt=5075792,Ot=[5926778,6848390,4807784],kt=3,At=16;function*jt(e){let t=[],r=new l,i=new l,a=(e,t,n)=>(G(e*12.9898+t*78.233+n)*43758.5453%1+1)%1,o=(e,t)=>{let n=Q.x+e*kt+(a(e,t,0)-.5)*1.5,r=Q.z+t*kt+(a(e,t,4)-.5)*1.5,i=O(n,r);return[n,i>0?D+J(.5,i*.2):D-M(n,r),r]},s=Math.ceil(Q.w/kt),c=Math.ceil(Q.h/kt);for(let l=0;l<s;l+=At)for(let u=0;u<c;u+=At){let d=new z(l*100+u),f=[];for(let e=l;e<=J(s,l+At);e++){let t=[];for(let n=u;n<=J(c,u+At);n++)t.push(o(e,n));f.push(t)}yield;let p=(e,t,o)=>{if(J(e[1],t[1],o[1])>D)return;let s=(e[0]+t[0]+o[0])/3,c=(e[2]+t[2]+o[2])/3,l=D-(e[1]+t[1]+o[1])/3,u=Y(e[1],t[1],o[1])-J(e[1],t[1],o[1]),f=1-n.smoothstep(q(s-F.bekk.x,c-F.bekk.z),14,46),p=Y(Be(s,c),1-n.smoothstep(q(s-F.tang.x,c-F.tang.z),20,48));r.set(Et).lerp(i.set(Tt),n.smoothstep(l,2,8)),r.lerp(i.set(wt),Y(f*.9,.35*a(X(s/9),X(c/9),2))),r.lerp(i.set(Dt),p*.6),u>1.5&&r.lerp(i.set(Ot[0]),J(.8,(u-1.5)*.7)),d.face(e,t,o,r,.86+.26*a(s,c,9))};for(let e=0;e<f.length-1;e++)for(let t=0;t<f[0].length-1;t++){let[n,r,i,a]=[f[e][t],f[e+1][t],f[e][t+1],f[e+1][t+1]];(e+t)%2?(p(n,i,r),p(r,i,a)):(p(n,i,a),p(n,a,r))}d.end&&t.push(d.mesh(`bunnen`,e)),yield}return t}function*Mt(e){let t=[],n=R(31);for(let r=0;r<4;r++){let i=new z(500+r);for(let e=0;e<75;e++){let e=-250+125*(r+n()),t=-640+150*n(),a=M(e,t);if(O(e,t)>-2||a<1.6||A(e,t)||q(e-F.bekk.x,t-F.bekk.z)<12)continue;let o=.25+1.05*n()**3*(a>4?1.5:.8);for(let r=o>.7?3:1;r--;){let a=n()*Z,s=r?o*1.2:0,c=r?o*(.3+.3*n()):o,[l,u]=[e+K(a)*s,t+G(a)*s];i.lump(Ot[X(n()*3)],l,D-M(l,u)+c*.25,u,c,c*.72,c*(.8+.3*n()),{detail:+(c>.75),yaw:n()*Z,rough:.17}),c>.6&&n()<.6&&i.lump(Dt,l,D-M(l,u)+c*.82,u,c*.7,c*.2,c*.62,{rough:.2})}}t.push(i.mesh(`steiner på bunnen`,e)),yield}return t}function*Nt(e){let t=new z(912),{random:r}=t,i=D-Ce,a=(e,t)=>L(e,t)<.3&&e>N.x+5&&A(e,t)<ve(e,t)+.5,o=N.r+N.wall+2.2,s=(e,t)=>{let n=(t+e%2/2)/40*Z,r=o*e/13,a=N.x+K(n)*r*(K(n)>0?1.13:1),s=N.z+G(n)*r,c=A(a,s);return[a,c?i+c+(e?.5*(G(a*2.3+s)*G(s*1.9-a)):0):D-M(a,s)-.4,s]};for(let e=0;e<13;e++)for(let n=0;n<40;n++){let i=e%2,[o,c,l,u]=[s(e,n),s(e,(n+1)%40+0),s(e+1,n),s(e+1,(n+1)%40)];for(let[e,n,s]of i?[[o,c,u],[o,u,l]]:[[o,c,l],[c,u,l]]){if(a((e[0]+n[0]+s[0])/3,(e[2]+n[2]+s[2])/3))continue;let i=Math.abs((n[0]-e[0])*(s[2]-e[2])-(n[2]-e[2])*(s[0]-e[0]));t.face(e,n,s,i>2.2&&r()<.5?Dt:Ot[X(r()*3)],.8+.35*r())}}yield;let c=(e,t)=>{let r=L(e,t),a=ve(e,t),o=1-n.smoothstep(r,-1.1,.5);return[e,i-.3+(a+.3)*Math.sqrt(o)+.22*G(e*1.7+t*2.3)*o,t]},l=.95;for(let e=N.x-N.r-2;e<N.x+N.reach-1.6;e+=l)for(let n=N.z-N.r-2;n<N.z+N.r+2;n+=l){if(J(L(e,n),L(e+l,n),L(e,n+l),L(e+l,n+l))>.6)continue;let[i,a,o,s]=[c(e,n),c(e+l,n),c(e,n+l),c(e+l,n+l)],u=()=>Ot[X(r()*3)];t.face(i,a,s,u(),.75+.3*r()),t.face(i,s,o,u(),.75+.3*r())}yield;let u=N.x+N.reach-2.2;for(let e=0;e<=12;e++){let n=e/12*lt,a=N.z+K(n)*(N.mouth+1.1),o=i+G(n)*(ve(u,N.z)+.9),s=1.1+.55*r();t.lump(Ot[e%3],u-.5+r()*1.1,o,a,s,s*.85,s*1.05,{detail:1,yaw:r()*Z,rough:.18}),r()<.45&&t.lump(Dt,u-.2,o+s*.72,a,s*.75,s*.22,s*.7,{rough:.2})}return yield*Pt(t,i),t.mesh(`Langvassormens hule`,e)}function*Pt(e,t){let{random:n}=e,r=(e,t)=>[N.x+K(e)*t,N.z+G(e)*t],[i,a]=r(2.5,5.6);for(let n of[-.32,.32])e.limb(10510394,[[i-.9,t+.45+n,a,.05],[i+.6,t+.4+n,a+.15,.05],[i+1,t+.7+n,a+.2,.04]],{sides:5});for(let n=0;n<4;n++)e.limb(12745288,[[i-.7+n*.4,t+.06,a+.03*n,.07],[i-.7+n*.4,t+.84,a+.03*n,.07]],{sides:4});let[o,s]=r(3.5,5.5);e.limb(9067064,[[o,t+.05,s,.42],[o,t+.5,s,.52],[o,t+1,s,.42]],{sides:9,steps:2});let[c,l]=r(3,6);e.limb(14201178,[[c,t+.1,l,.5],[c,t+.35,l,.4],[c,t+.75,l,.27],[c,t+.95,l,.1]],{sides:10,steps:2});for(let n of[0,.35])e.limb(11680308,[[r(4.1,5.9)[0]+n,t+.05,r(4.1,5.9)[1],.07],[r(4.1,6.6)[0]+n,t+2.2,r(4.1,6.6)[1],.05]],{sides:4});for(let i=0;i<26;i++){let[a,o]=r(2.1+2.3*n(),5+1.3*n()),s=.1+.16*n();e.lump([14201178,11680308,4161434,14998984,9067064][i%5],a,t+s*.7,o,s,s*.8,s,{yaw:n()*Z,rough:.05})}yield}function*Ft(e){let t=[],n=new z(233),{random:r}=n;for(let[e,t,i,a,o,s]of _e){let c=D-M(e,t),l=n=>[e+G(a)*K(o)*i*n*n,c+i*n,t+G(a)*G(o)*i*n*n];n.limb(pt,[[...l(-.05),s*1.15],[...l(.35),s*.8],[...l(.7),s*.5],[...l(1),.04]],{sides:7,steps:2,furrow:.5,moss:!0});for(let e=0;e<15;e++){let t=.16+.78*e/15,a=e*2.4+r(),o=(1-t)*i*.36*(.55+.6*r())+.25,[s,c,u]=l(t),d=[s+K(a)*o,c-o*(.12+.2*r()),u+G(a)*o];if(n.limb(pt,[[s,c,u,.055+.05*(1-t)],[...d,.02]],{sides:4,moss:r()<.4}),r()<.65)for(let e=0;e<2;e++){let t=.45+.5*r(),i=.3+.8*r(),[a,o,l]=[s+(d[0]-s)*t,c+(d[1]-c)*t,u+(d[2]-u)*t];for(let t of[1,-1])n.face([a-.09*t,o,l],[a+.09*t,o,l+.03],[a+.05,o-i,l+.04],[6126922,8362581,4155984][e%3],.9)}}yield}t.push(n.mesh(`de sunkne granene`,e));let i=new z(41),a=D-M(I.x,I.z),[o,s]=[K(I.ry),G(I.ry)],c=.62,l=(e,t,n)=>{let r=t*K(c)-n*G(c),i=t*G(c)+n*K(c);return[I.x+e*o+i*s,a+.5+r,I.z-e*s+i*o]},u=e=>{let t=(e-.5)*I.long,n=.78*Math.sqrt(Y(.02,1-(2*e-1)**2*(e>.5?1:.72))),r=.55+.3*(2*e-1)**2;return[[t,r,-n],[t,.05,-n*.82],[t,-.3,0],[t,.05,n*.82],[t,r,n]].map(e=>l(...e))};for(let e=0;e<9;e++){let[t,n]=[u(e/9),u((e+1)/9)];for(let r=0;r<4;r++)if(e!==5||r!==2)for(let[e,a,o]of[[t[r],t[r+1],n[r+1]],[t[r],n[r+1],n[r]]]){let t=r===0||r===3?11028540:9067068;i.face(e,a,o,t,.8+.3*i.random()),i.face(e,o,a,7162420,.8+.3*i.random())}}for(let e of[-1,.2,1.1])i.limb(10119748,[[...l(e,.28,-.62),.09],[...l(e,.28,.62),.09]],{sides:4});let d=[I.x+1.9,I.z+1.4];i.limb(12159576,[[d[0],D-M(...d)+.12,d[1],.05],[d[0]+2.2,D-M(d[0]+2.2,d[1]+.8)+.2,d[1]+.8,.045]],{sides:5}),t.push(i.mesh(`robåten`,e)),yield;let f=new z(8),p=D-P(k.x,k.z)+1.3;return f.limb(14674154,[[k.x,D,k.z,.012],[k.x,p,k.z,.012]],{sides:3}),f.limb(15906890,[[k.x,p+.05,k.z,.02],[k.x,p-.08,k.z,.07],[k.x,p-.26,k.z,.02]],{sides:6}),t.push(f.mesh(`Snøres snøre`,e)),t}function It(e,t){return Array.from({length:t},(n,r)=>{let i=r/t*Z,a=oe(e,i)-.08;return me(e,K(i)*a,G(i)*a)})}function*Lt(e,n,r){let o=D-ge,s=ue.map(e=>It(e,e.id===`isbad`?28:56)),c=new p(Array.from({length:160},(e,t)=>de(t/160*Z,1,1.5)).map(([e,n])=>new t(e,-n)));for(let e of s)c.holes.push(new f(e.map(([e,n])=>new t(e,-n))));let l=new h(c);yield;let u=[],d=[],m=[],g=l.attributes.position;for(let e=0;e<g.count;e++)u.push(g.getX(e),o,-g.getY(e)),d.push(0,-1,0);m.push(...l.index.array),l.dispose();let _=(e,t,n,r,i)=>{let a=u.length/3;for(let a of[e,t,n,r])u.push(...a),d.push(...i);m.push(a,a+1,a+2,a+1,a+3,a+2)};for(let e of s)e.forEach(([t,n],r)=>{let[i,a]=e[(r+1)%e.length],s=q(i-t,a-n)||1;_([t,o,n],[i,o,a],[t,D,n],[i,D,a],[(a-n)/s,0,(t-i)/s])});let v=R(19);for(let[e,t,n,r]of be)for(let i=0;i<4;i++){let a=v()*Z,s=i?.3+.35*v():1,[c,l]=i?[e+K(a)*n*.85,t+G(a)*n*.85]:[e,t],f=i?6:9,p=i?4:7,h=r*s,g=n*(i?.42:.72),_=v()*Z,y=u.length/3;for(let e=0;e<=p;e++)for(let t=0;t<=f;t++){let n=e/p,r=_+t/f*Z,i=g*(1-n)**.8*(1+.9*(1-n)**8)*(1+.16*G(n*17+_)+.13*G(t%f*2.4+_))+.015;u.push(c+K(r)*i+.12*G(n*4+_)*n,o+.02-h*n,l+G(r)*i);let a=J(1,n*4);d.push(K(r)*.97*a,-1+.75*a,G(r)*.97*a),e&&t&&m.push(y+(e-1)*(f+1)+t-1,y+e*(f+1)+t-1,y+(e-1)*(f+1)+t,y+(e-1)*(f+1)+t,y+e*(f+1)+t-1,y+e*(f+1)+t)}}let b=(e,t,n)=>{let r=new i(e,t);return r.name=n,r},x=(e,t,n)=>{let r=new y;return r.setAttribute(`position`,new a(e,3)),r.setAttribute(`normal`,new a(t,3)),r.setIndex(n),r.computeBoundingSphere(),r},ee=b(x(u,d,m),e,`isen fra undersiden`);yield;let S=[],C=[],w=[];for(let[e,t]of s.entries()){let n=S.length/3,r=ue[e];S.push(r.x,D-.05,r.z),C.push(0,-1,0),t.forEach(([e,r],i)=>{S.push(e,D-.05,r),C.push(0,-1,0),w.push(n,n+1+i,n+1+(i+1)%t.length)})}let te=b(x(S,C,w),n,`åpent vann fra undersiden`),ne=[],T=[],E=[],re=[],ie=[...ue.map((e,t)=>({x:e.x,z:e.z,rim:s[t],strong:e.id===`isbad`?1.25:1,warm:+(e.id===`isbad`)})),...[...fe,k].map(({x:e,z:t})=>({x:e,z:t,strong:.9,warm:0,rim:Array.from({length:9},(n,r)=>[e+K(r/9*Z)*.2,t+G(r/9*Z)*.2])}))];for(let{x:e,z:t,rim:n,strong:r,warm:i}of ie){let a=M(e,t)-.2,o=n.length<12,s=ne.length/3,c=n.length,l=n.map((e,t)=>{let[r,i]=n[(t+c-1)%c],[a,o]=n[(t+1)%c],s=q(a-r,o-i)||1;return[(i-o)/s,(a-r)/s]});for(let u=0;u<=6;u++)for(let d=0;d<=c;d++){let[f,p]=n[d%c],m=u/6,h=1+(o?1.6:.16)*m;ne.push(e+(f-e)*h+a*m*.1,D-.06-a*m,t+(p-t)*h+a*m*.07),T.push(l[d%c][0],0,l[d%c][1]),E.push(d/c,m,r,i),u&&d&&re.push(s+(u-1)*(c+1)+d-1,s+(u-1)*(c+1)+d,s+u*(c+1)+d-1,s+(u-1)*(c+1)+d,s+u*(c+1)+d,s+u*(c+1)+d-1)}}let ae=x(ne,T,re);ae.setAttribute(`own`,new a(E,4));let oe=b(ae,r,`lyssøylene`);return oe.renderOrder=10,[ee,te,oe]}var Rt=9,zt=6;function Bt(e){let t=new y,n=new E(new Float32Array(162),3).setUsage(d),r=new E(new Float32Array(54),1).setUsage(d);t.setAttribute(`position`,n),t.setAttribute(`size`,r);let i=new s(t,new o({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float size;
      uniform float pixels;
      varying float seen;
      void main() {
        vec4 v = viewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * v;
        gl_PointSize = clamp(size * pixels / max(-v.z, .1), 1.5, 70.);
        seen = step(.001, size) * smoothstep(.4, 1.2, -v.z) * exp(-v.z * v.z * .0012);
      }`,fragmentShader:`
      uniform float night;
      varying float seen;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        if (r > 1. || seen <= 0.) discard;
        float rim = smoothstep(.45, .88, r) * (1. - smoothstep(.93, 1., r));
        float glint = 1. - smoothstep(0., .34, length(p - vec2(-.32, -.36)));
        gl_FragColor = vec4(mix(vec3(.6, .95, .95), vec3(1.), glint) * mix(1.15, .62, night), min(1., (rim * .9 + glint + .14) * seen));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));i.name=`bobler mot råka`,i.frustumCulled=!1,i.renderOrder=21;let a=Array.from({length:Rt},(e,t)=>({left:t*.7,on:!1,trail:[],x:0,y:0,z:0,to:null})),c=D-ge-.07;function l(e,t,n){let r=he(t.x,t.z),i=Math.atan2(r.z-t.z,r.x-t.x)+(Math.random()-.5)*2.2,a=2.5+8*Math.random();if(e.x=t.x+K(i)*a,e.z=t.z+G(i)*a,e.on=r.far>1.5&&O(e.x,e.z)<-2&&j(e.x,e.z)>.5,e.left=e.on?11+5*Math.random():.6,!e.on)return;let o=D-P(e.x,e.z);e.y=n?c:Y(o+.2,t.y-1-2*Math.random()),e.to=he(e.x,e.z),e.sizes=Array.from({length:zt},()=>.05+.13*Math.random()**2),e.seed=Math.random()*9,e.trail=[],e.age=0}return{points:i,update(e,t,i){for(let[o,s]of a.entries()){if(s.left-=e,s.left<=0&&l(s,t,!1),s.on){if(s.age+=e,s.y<c)s.y=J(c,s.y+1.5*e);else{let t=s.to.x-s.x,n=s.to.z-s.z,r=q(t,n)||1;s.x+=t/r*1.5*e,s.z+=n/r*1.5*e,j(s.x,s.z)<-.4&&(s.left=J(s.left,.25))}s.trail.unshift([s.x+.12*G(i*3+s.seed),s.y,s.z+.12*K(i*2.6+s.seed)]),s.trail.length>160&&(s.trail.length=160)}for(let t=0;t<zt;t++){let i=s.on?s.trail[J(s.trail.length-1,Math.round(t*.24/Y(e,.008)))]:null,a=o*zt+t;i&&n.setXYZ(a,i[0],i[1],i[2]),r.setX(a,i?s.sizes[t]*J(1,s.age*2)*J(1,s.left*2):0)}}n.needsUpdate=r.needsUpdate=!0}}}var Vt=10;function Ht(){let e=[0,0,0],t=[1,1,1,1],i=[];for(let[n,r]of[[.55,.75],[1,0]])for(let i=0;i<20;i++){let a=i/20*Z;e.push(K(a)*n*(.5+.16*G(a)),0,G(a)*n*1.15),t.push(1,1,1,r)}for(let e=0;e<20;e++){let t=(e+1)%20;i.push(0,1+t,1+e,1+e,1+t,21+e,1+t,21+t,21+e)}let o=new y;o.setAttribute(`position`,new a(e,3)),o.setAttribute(`color`,new a(t,4)),o.setIndex(i);let s=new ne(o,new r({color:270646,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Vt);s.name=`skygger under isen`,s.frustumCulled=!1,s.count=0,s.userData.noStand=!0,s.raycast=()=>{};let c=new u,l=new m,d=new T(0,1,0),f=new T,p=new T;return{mesh:s,step(e,t){let r=0;for(let i of e){let e=1-n.smoothstep(i.deep??0,2.4,6);r>=Vt||!(i.deep>1)||e<.05||q(i.x-t.x,i.z-t.z)>60||O(i.x,i.z)>0||j(i.x,i.z)<.3||s.setMatrixAt(r++,c.compose(f.set(i.x,le,i.z),l.setFromAxisAngle(d,i.ry??0),p.set(e,1,e)))}s.count=r,s.visible=r>0,r&&(s.instanceMatrix.needsUpdate=!0)}}}function Ut(e){let t=e.geometry,{color:r,normal:i}=t.attributes;t.isInstancedBufferGeometry||(i&&we(t),r?.array instanceof Float32Array&&t.setAttribute(`color`,new E(Uint16Array.from(r.array,e=>Math.round(n.clamp(e,0,1)*65535)),r.itemSize,!0)))}function*Wt(e,{low:r=matchMedia(`(pointer: coarse)`).matches}={}){let i=new S;i.name=`Langvatnet under isen`,i.visible=!1,i.userData.noBatch=!0;let a={time:{value:0},night:{value:0},density:{value:.05},pixels:{value:600},hazeUp:{value:new l},hazeMid:{value:new l},hazeDown:{value:new l},elf:{value:new T(0,-99,0)},lightMap:{value:null},iceMap:{value:null}};a.lightMap.value=yield*xt(),a.iceMap.value=yield*Ct(r?256:384),yield;let o=gt(a),s=new S;s.name=`under isen`,s.add(bt(a));let c=[...yield*jt(o),...yield*Mt(o),yield*Nt(o),...yield*Ft(o),...yield*qe(a,{COMMON:$,HAZED:ht},r),...yield*Lt(_t(a),vt(a),yt(a)),...Qe(a,{COMMON:$,HAZED:ht},r)];s.add(...c),s.traverse(e=>e.isMesh&&Ut(e));let u=Bt(a),d=ke({low:r});s.add(u.points),s.traverse(e=>{e.castShadow=e.receiveShadow=!1,e.userData.noStand=!0,e.raycast=()=>{},e.matrixAutoUpdate=!1});let f=new t;u.points.onBeforeRender=(e,t,n)=>{let r=e.getRenderTarget();r?f.set(r.width,r.height):e.getDrawingBufferSize(f),a.pixels.value=f.y/2*n.projectionMatrix.elements[5]};let p=Ht();i.add(s,d.group,p.mesh),e.add(i);let m=[5813424,2323068,932426].map(e=>new l(e)),h=[2320508,1263196,533562].map(e=>new l(e)),g=[a.hazeUp.value,a.hazeMid.value,a.hazeDown.value],_=new l,v=new T,y=new T(.4,1,.28),b=0,x=!1,ee=0,C=1,w=[],te=t=>{if(t)for(let t of e.children.flatMap(e=>e.name===`langvatnet`?e.children:[]))t.isInstancedMesh&&w.push([t,t.layers.mask])&&(t.layers.mask=0);if(!t)for(let[e,t]of w.splice(0))e.layers.mask=t},ne=(e,t)=>ut(-Y(0,j(e,t))/11);function E(e,t,r,i,o,c=!1){let l=t.position,f=c||O(l.x,l.z)>0?-1:D-l.y,p=x;if(Ae.under=x=f>0,x!==p&&(x&&(ee=t.far),t.far=x?dt:ee,t.updateProjectionMatrix(),e.background=x?_:null,s.visible=x,te(x)),x){let t=ne(l.x,l.z);C+=(t-C)*(p?1-ut(-o*1.6):1);let s=(1-.62*r)*(1-.28*n.smoothstep(f,3,14));g.forEach((e,t)=>e.copy(h[t]).lerp(m[t],C*.85).multiplyScalar(s)),a.density.value=.036+.008*(1-C),a.night.value=r,_.copy(g[1]),e.fog.color.copy(g[1]),e.fog.density=a.density.value,i&&(i.root.getWorldPosition(a.elf.value).y+=.9),u.update(J(o,.1),a.elf.value,b)}return i?.swimming&&i.diveDepth>.5&&(i.head.getWorldPosition(v),O(v.x,v.z)<0&&d.breathe(`self`,i.head,D-(j(v.x,v.z)>0?ge:0),!!i.hasDivingGear)),d.step(o,t,{under:x,level:D,sight:26,night:r,sun:y,light:x?.06+.8*C:.8}),x}return{group:i,open(){s.visible=!1,Object.assign(Ae,{on:ct,look:E,step:(e,t)=>x?p.mesh.visible=!1:p.step(e,t)})},show(e){i.visible=e,e||(d.stop(),te(!1),Ae.under=!1)},update(e){b+=e,a.time.value=b},dispose(){Object.assign(Ae,{on:null,look:null,step:null,under:!1}),a.lightMap.value.dispose(),a.iceMap.value.dispose()}}}export{Wt as buildLakeUnder};