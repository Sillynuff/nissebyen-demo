import{Bt as e,Et as t,Ht as n,It as r,J as i,Jt as a,K as o,L as s,M as c,O as l,S as u,St as d,Tt as f,U as p,Ut as m,b as h,cn as g,d as _,dt as v,kt as y,ln as b,lt as x,nt as S,q as ee,rn as C,rt as te,s as w,st as T,ut as ne,v as re,w as E,y as D}from"./three-BJEEpjwx.js";import{D as ie,F as ae,I as oe,M as se,R as ce,S as O,a as le,f as ue,j as de,k,l as fe,x as pe,y as A,z as me}from"./langvatnet-CR-Si0W0.js";import{_ as he,a as ge,b as _e,c as ve,d as j,f as ye,g as be,h as xe,i as M,l as N,m as Se,o as Ce,p as we,r as P,s as Te,t as Ee,u as De,v as F,w as Oe,y as ke}from"./serpentSound-Qt8jwWyl.js";import{i as Ae}from"./copyGeometry-7F0mLTEw.js";import{l as I}from"./flora-kTHIi_Nw.js";import{r as je,t as Me}from"./zones-BbwctcqM.js";import{i as Ne,n as Pe,r as Fe}from"./dive-DdMrFhA_.js";import{r as Ie,t as Le}from"./underwater-C8Eel3YB.js";import{t as Re}from"./tarnGate-DS3p240v.js";var ze=Math.PI*2,Be=6853707,Ve=[],He=class{constructor(e){this.random=I(e),this.xyz=new Float32Array(3456),this.rgb=new Float32Array(this.xyz.length),this.end=0,this.tints=new Map}tint(e){return e.isColor?e:(this.tints.has(e)||this.tints.set(e,new E(e)),this.tints.get(e))}face(e,t,n,r,i=1){this.end===this.xyz.length&&([this.xyz,this.rgb]=[this.xyz,this.rgb].map(e=>{let t=new Float32Array(e.length*2);return t.set(e),t}));let a=this.tint(r);for(let r of[e,t,n])this.xyz.set(r,this.end),this.rgb[this.end]=a.r*i,this.rgb[this.end+1]=a.g*i,this.rgb[this.end+2]=a.b*i,this.end+=3}lump(e,t,n,r,i,a,o,{detail:s=0,yaw:c=0,rough:l=.12,light:u=1}={}){let d=Ve[s]??=new w(1,s).attributes.position,f=Math.cos(c),p=Math.sin(c),m=this.random()*ze,h=e=>{let s=d.getX(e),c=d.getY(e),u=d.getZ(e),h=1+l*Math.sin(3.7*s+4.2*u-2.8*c+m);return[t+f*i*s*h+p*o*u*h,n+a*c*h,r+f*o*u*h-p*i*s*h]};for(let t=0;t<d.count;t+=3)this.face(h(t),h(t+1),h(t+2),e,u)}limb(e,t,{sides:n=6,steps:r=1,furrow:i=0,moss:a=!1}={}){let o=t.map(([e,t,n])=>new b(e,t,n)),s=r===1?o:new u(o).getPoints((o.length-1)*r),c=new b,l=new b,d=new b,f=s.length-1,p;for(let o=0;o<=f;o++){let u=s[o],m=Math.min(t.length-2,Math.floor(o/r)),h=T.lerp(t[m][3],t[m+1][3],o/r-m);c.subVectors(s[Math.min(f,o+1)],s[Math.max(o-1,0)]).normalize(),(!o||Math.abs(c.dot(l))>.99)&&(Math.abs(c.y)>.94?l.set(1,0,0):l.set(0,1,0)),d.crossVectors(c,l).normalize(),l.crossVectors(d,c);let g=Array.from({length:n},(e,t)=>{let r=t*ze/n,a=h*(1+i*(t%3==0?-.075:.05+.045*Math.cos(o+t))),s=a*Math.cos(r),c=a*Math.sin(r);return[u.x+l.x*s+d.x*c,u.y+l.y*s+d.y*c,u.z+l.z*s+d.z*c]});for(let t=0;t<n;t++){let r=(t+1)%n;if(p&&o!==f||this.face([u.x,u.y,u.z],g[p?t:r],g[p?r:t],e,.85),!p)continue;let s=(g[t][1]+g[r][1]-2*u.y)/(2*h),c=a&&s>.27+.23*Math.sin(o*.72+t),l=(1+i*(t%3==0?-.4:t%3==1?.28:-.06))*(1+i*.12*Math.sin(o*.68+t));this.face(p[t],p[r],g[r],c?Be:e,l),this.face(p[t],g[r],g[t],c?Be:e,l)}p=g}}mesh(e,t){let n=new h;n.setAttribute(`position`,new D(this.xyz.slice(0,this.end),3)),n.setAttribute(`color`,new D(this.rgb.slice(0,this.end),3)),n.computeVertexNormals(),n.computeBoundingSphere();let r=new ne(n,t);return r.name=e,r}},{sin:L,cos:R,hypot:z,PI:Ue,min:We,max:Ge,floor:Ke}=Math,qe=Ue*2,Je=T.smoothstep,Ye=null,Xe=()=>Ye??je(Ze());function*Ze(){if(Ye)return Ye;let e=Me(),t=[],n=I(604);for(let r=0;r<4e3&&t.length<270;r++){yield*e();let r=-248+486*n(),i=-650+170*n();if(k(r,i)>-3)continue;let a=j(r,i),o=2.4+4.4*n();if(a<1.7||z(r-M.x,i-M.z)<M.reach+o||z((r-N.tang.x)/1.2,(i-N.tang.z)/.65)<N.tang.r||t.some(e=>z(e.x-r,e.z-i)<2.5+(e.r+o)*.68))continue;let s=a<3.4?[`rosett`,`salat`,`tjønnaks`]:a<8?[`tusenblad`,`tjønnaks`,`gress`,`salat`]:[`gress`,`rosett`,`tusenblad`],c=Ke(n()*s.length);t.push({x:r,z:i,r:o,deep:a,kinds:[s[c],s[(c+1)%s.length]],tone:Ke(n()*3)})}return Ye??=t}function Qe(e,t){let n=0;for(let r of Xe()){let i=z(r.x-e,r.z-t);i<r.r*1.5&&(n=Ge(n,1-Je(i,r.r*.5,r.r*1.5)))}return n}var $e={gress(e,t){for(let n=0;n<6;n++){let r=n*2.4+t(),i=.55+.45*t(),a=.08+.3*t(),o=.045+.035*t(),s=.35+.5*t(),c=e=>.13*L(e*5+n*1.7)*e;e.ribbon(5,e=>({x:R(r)*(a+s*e*e)-L(r)*c(e),y:i*(e-.12*s*e**4),z:L(r)*(a+s*e*e)+R(r)*c(e),a:r+1.7*e+1.1,w:o*(.7+.8*e)*(1-e**5),tone:.55+.75*e+n%2*.1}))}},tusenblad(e,t){for(let n=0;n<2;n++){let r=n*2.5+t(),i=1-.27*n,a=.1+.25*n,o=e=>[R(r)*(a+.22*e*e),i*e,L(r)*(a+.22*e*e)];e.ribbon(3,e=>({x:o(e)[0],y:o(e)[1],z:o(e)[2],a:r+1,w:.02,tone:.6}));for(let t=0;t<9;t++){let n=.14+.86*t/8,[r,i,a]=o(n),s=.33*(1-.62*n)*(t?1:.7);for(let o=0;o<5;o++){let c=o/5*qe+t*.6,l=.6+.7*n+o%2*.12;e.face(n,l,[r,i-.012,a],[r+R(c-.15)*s*.62,i+.034,a+L(c-.15)*s*.62],[r+R(c+.05)*s,i+.075,a+L(c+.05)*s])}}}},tjønnaks(e,t){for(let n=0;n<2;n++){let r=n*2.6+t(),i=1-.3*n,a=.1+.25*n,o=e=>[R(r)*(a+.2*e)+.05*L(e*7),i*e,L(r)*(a+.2*e)+.05*R(e*6)];e.ribbon(4,e=>({x:o(e)[0],y:o(e)[1],z:o(e)[2],a:r+1,w:.022,tone:.7}));for(let t=0;t<9;t++){let n=.12+.1*t,i=.36*(1-.45*n),[a,s,c]=o(n);e.blade([a,s,c],r+t*2.5,i,i*.3,.5+.35*n,n,.62+.6*n)}}},rosett(e,t){for(let n=0;n<12;n++){let r=n*2.4+.4*t(),i=.6+.4*t(),a=.55+.4*t();e.ribbon(2,e=>({x:R(r)*a*e*e,y:i*(e-.22*e*e)*1.2,z:L(r)*a*e*e,a:r+Ue/2,w:.055*(1-e)+.004,tone:.55+.75*e}))}},salat(e,t){for(let n=0;n<8;n++){let r=n*2.4+.5*t(),i=n>4;e.blade([R(r)*.05,.02,L(r)*.05],r,i?.62:.95,i?.3:.4,i?1.5:.62,.05,i?1.15:.8,.14)}}};function et(){let e=[],t=[],n=[],r=(n,r,i,a,o)=>t.push(a,o)&&e.push(n,r,i)/3-1;return{leaf:{face(e,t,...i){let[a,o,s]=i.map(n=>r(...n,e,t));n.push(a,o,s)},ribbon(e,t){let i=null;for(let a=0;a<=e;a++){let o=a/e,{x:s,y:c,z:l,a:u,w:d,tone:f}=t(o),p=[-1,1].map(e=>r(s+R(u)*d*e,c,l+L(u)*d*e,o,f));i&&n.push(i[0],i[1],p[0],i[1],p[1],p[0]),i=p}},blade([e,t,i],a,o,s,c,l,u,d=0){let f=[0,.38,.75,1].map(n=>[e+R(a)*o*n,t+o*(c*n-.45*n*n),i+L(a)*o*n]),p=f.map((e,t)=>r(...e,l+.12*t,u*(.8+.1*t)));for(let e of[-1,1]){let t=[.38,.75].map((t,n)=>{let i=s*(n?.8:1),c=f[n+1];return r(c[0]-L(a)*i*e,c[1]+i*.3+d*o*(n?e:-e)*.6,c[2]+R(a)*i*e,l+.15,u*(e>0?1.12:.9))});n.push(p[0],t[0],p[1],p[1],t[0],t[1],p[1],t[1],p[2],p[2],t[1],p[3])}}},xyz:e,own:t,index:n}}var tt={gress:[[3498042,10337112],[3107418,8175770],[6969900,12756306]],tusenblad:[[4157508,10931304],[7024444,13660254],[3107416,8834984]],tjønnaks:[[5929010,12434261],[8212266,13802062],[4420682,10273898]],rosett:[[4160080,8832124],[5012026,11126882],[3108962,7651238]],salat:[[5212742,12901500],[6061876,12109404],[8014396,13601382]]},nt={gress:[1.1,2.4,.55,.35],tusenblad:[.9,1.9,.75,.4],tjønnaks:[.8,1.7,.75,.4],rosett:[.22,.28,.32,.25],salat:[.45,.4,.5,.35]},rt={gress:1.7,tusenblad:1.7,tjønnaks:1.4,rosett:3.6,salat:1.7},it=48;function*at(t,{COMMON:n,HAZED:r},i){let c=I(77),l=c,u=new Map,d=(e,t,n,r,i,a,o=j(t,n),s=c)=>{if(r=We(r,o-1.05),Math.abs(r)<.18)return;let l=`${e} ${Ke((t+270)/it)}`;u.has(l)||u.set(l,{kind:e,spot:[],size:[],root:[],tip:[]});let d=u.get(l),[f,p]=tt[e][a];d.spot.push(t,O-o-.1,n,s()*qe),d.size.push(r,i,.05+.13*s());let m=.82+.36*s();for(let[e,t]of[[d.root,f],[d.tip,p]])for(let n of[16,8,0])e.push(We(255,(t>>n&255)*m))},f=i?.5:1;for(let e of Xe())e.kinds.forEach((t,n)=>{let[r,i,a,o]=nt[t],s=Math.round(rt[t]*e.r*e.r*(n?.35:1)*f*.62);for(let c=0;c<s;c++){let s=l()*qe,c=e.r*(n?.7+.6*l():1.15*l()**.62),u=c/e.r,f=e.x+R(s)*c,p=e.z+L(s)*c;if(k(f,p)>-1.5||Se(f,p))continue;let m=nt[t][0]>.6?.85+.55*Je(e.deep,3.5,7):1;d(t,f,p,(r+i*l()**1.6)*m*(1-.35*We(1,u)),a+o*l(),l()<.85?e.tone:Ke(l()*3))}}),l()<.15&&(yield);yield;for(let e=0;e<(i?500:1100);e++){let e=-250+490*l(),t=-650+170*l();if(k(e,t)>-2||Se(e,t)||z(e-M.x,t-M.z)<M.reach)continue;let n=j(e,t),r=l()<.45?`rosett`:n<4?`salat`:l()<.6?`gress`:`tusenblad`,[i,a,o,s]=nt[r];d(r,e,t,i+a*l()**2,o+s*l(),Ke(l()*3))}yield;let{tang:p}=N,m=i?330:640;for(let e=0,t=0;t<m&&e<m*9;e++){let e=p.x+(l()-.5)*2*p.r*1.15,n=p.z+(l()-.5)*2*p.r*.62,r=L(e*.42+1.2*L(n*.3))*L(n*.5+.9*L(e*.21))+.25,i=j(e,n),a=z(e-p.x,n-p.z);if(r<0||a<4.5||i<3||F(e,n)<2||z((e-p.x)/1.15,(n-p.z)/.62)>p.r)continue;t++;let o=L(e*.19+n*.13)>.35;d(o?`tusenblad`:`gress`,e,n,3+3.4*l(),o?.9:.75+.4*l(),l()<.75?0:o?1:2),l()<.5&&d(l()<.5?`salat`:`rosett`,e+l()*2-1,n+l()*2-1,.35+.35*l(),.5+.3*l(),0),t%90==0&&(yield)}yield,ot(d,i),yield;let h=new e({uniforms:t,side:2,vertexShader:`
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
        float w = up * min(3., abs(size.x)) * .72;
        w *= w;
        p.x += w * (.075 * sin(time * .7 + p.x * .35 + p.z * .22) + .03 * sin(time * 1.6 + p.z * 1.3));
        p.z += w * (.06 * sin(time * .55 + p.z * .4 - p.x * .18));
        vec3 off = p - elf;
        p.xz += normalize(off.xz + 1e-4) * (1. - smoothstep(.3, 1.9, length(off))) * min(1., up * abs(size.x)) * .8;
        vAt = p;
        vColour = mix(root, tip, clamp(up * 1.1 - .1, 0., 1.)) * own.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,fragmentShader:`
      ${n}
      varying vec3 vAt, vColour;
      void main() {
        // (one right in front of the camera thins out)
        float lens = length(vAt - cameraPosition);
        if (lens < 2.2 && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) > smoothstep(.7, 2.2, lens)) discard;
        float deep = ${O.toFixed(3)} - vAt.y;
        float open = openLight(vAt.xz) * mix(1., .5, smoothstep(1., 14., deep));
        vec3 light = mix(vec3(.25, .46, .52), vec3(.12, .22, .34), night) + mix(vec3(.52, .8, .86), vec3(.16, .3, .5), night) * open * .95;
        float close = length(vAt - elf);
        light += vec3(.34, .44, .45) * exp(-close * close / 60.) * .75;
        gl_FragColor = vec4(vColour * vColour * light * 1.75, 1.);
        ${r}
      }`}),g={};for(let[e,t]of Object.entries($e)){let n=et();t(n.leaf,I(9)),g[e]={position:new s(n.xyz,3),own:new s(n.own,2),index:new C(n.index,1)}}let _=[];for(let{kind:e,spot:t,size:n,root:r,tip:i}of u.values()){let s=new ee;s.setAttribute(`position`,g[e].position),s.setAttribute(`own`,g[e].own),s.setIndex(g[e].index),s.setAttribute(`spot`,new o(new Float32Array(t),4)),s.setAttribute(`size`,new o(new Float32Array(n),3)),s.setAttribute(`root`,new o(new Uint8Array(r),3,!0)),s.setAttribute(`tip`,new o(new Uint8Array(i),3,!0)),s.instanceCount=t.length/4;let c=new re,l=new b;for(let e=0;e<t.length;e+=4)c.expandByPoint(l.set(t[e],t[e+1],t[e+2]));s.boundingBox=c.expandByScalar(3.5),s.boundingSphere=c.getBoundingSphere(new a);let u=new ne(s,h);u.name=`planter: ${e}`,_.push(u)}return _}function ot(e,t){let n=I(290),r=t?.55:1,i=[0,1].flatMap(e=>Array.from({length:24},(t,n)=>Oe(e,n*1.5))),a=(e,t,n)=>i.every(r=>z(r.x-e,r.z-t)>n),o=(e,t)=>L(e*.55+1.3*L(t*.4))*L(t*.6+L(e*.35));for(let t=0;t<900*r;t++){let t=n()*qe,r=25*Math.sqrt(n()),i=M.x+3+R(t)*r*1.1,s=M.z+L(t)*r,c=Se(i,s),l=o(i,s),u=n()<.35?0:1;if(c){if(we(i,s)<1.4&&i>M.x+8||c<M.high*.62)continue;let t=n()<.4?`gress`:n()<.5?`rosett`:`tusenblad`,r=1-c/M.high;e(t,i,s,t===`rosett`?.35+.3*n():(.6+1.1*n())*(.7+r),.55+.4*n(),u,ge-c+.35,n)}else l>-.25&&a(i,s,2.2)&&(e(l>.35?`tusenblad`:`gress`,i,s,(2+3.6*n())*(.7+.5*Ge(0,l)),.75+.4*n(),u,void 0,n),n()<.4&&e(n()<.5?`salat`:`rosett`,i+n()-.5,s+n()-.5,.35+.4*n(),.5+.3*n(),0,void 0,n))}let s=M.x+M.reach-2;for(let t=0;t<46*r;t++){let r=t%2?1:-1,i=s+.6+4.5*n(),a=M.z+r*(2.3+3.2*n()**1.4);e(n()<.7?`gress`:`tusenblad`,i,a,2.4+2.4*n(),.8+.4*n(),n()<.3?0:1,void 0,n)}for(let t=0;t<34*r;t++){let t=(n()*2-1)*M.mouth,r=s+.7+1.1*n(),i=xe(r,M.z)+.7-1.3*(t/M.mouth)**2;e(`gress`,r,M.z+t,-(1+1.5*n()),.4+.3*n(),n()<.3?0:1,ge-i,n)}}var st={sik:{back:6258578,belly:15660277,fin:10135214,dots:0,long:.46,tall:1,sail:1,n:[22,26],r:[5,6],speed:.62,deep:[3,7]},fjellrøye:{back:4152422,belly:15294522,fin:15161906,dots:3,edge:1,long:.5,tall:1,sail:.9,n:[9,9],r:[4,4],speed:.5,deep:[2.6,6]},fjellørret:{back:7301694,belly:15259556,fin:10123850,dots:2,long:.66,tall:1.05,sail:1,n:[2,3],r:[4,5],speed:.45,deep:[2.4,5]},harr:{back:6187640,belly:14212578,fin:8211054,dots:1,long:.6,tall:.98,sail:2.1,n:[7,6],r:[3,3],speed:.4,deep:[2.2,4]},ørekyte:{back:7174725,belly:15327150,fin:12163674,dots:0,long:.17,tall:.95,sail:.8,n:[34,26],r:[1.3,1.2],speed:.4,deep:[1.9,3.2]},storrøye:{back:3560028,belly:14242094,fin:15161906,dots:3,edge:1,long:1.05,tall:1.12,sail:.85,n:[2,1],r:[8,4],speed:.55,deep:[6,10]}},ct=[[`harr`,N.bekk.x+3,N.bekk.z+1,2.7],[`harr`,-206,-588,2.8],[`fjellrøye`,N.tang.x-4,N.tang.z+2,3.6],[`fjellrøye`,N.tang.x+17,N.tang.z-6,3.2],[`sik`,26,-580,4.6],[`sik`,-132,-590,5.4],[`sik`,176,-540,5],[`storrøye`,0,-594,8.6],[`ørekyte`,112,-500,2.4],[`ørekyte`,122,-503,2.6]];function*lt(){let e=Me(),t=I(41),n=ct.map(([e,t,n,r])=>[e,t,n,r,st[e].r[0]]),r=(e,t,n,r)=>{for(let i=0;i<8;i++){let a=i/8*qe,o=e+R(a)*n*1.3,s=t+L(a)*n*.95;if(k(o,s)>-1||j(o,s)<r+.9||Se(o,s))return!1}return z(e-M.x,t-M.z)>M.reach+n};for(let[i,a]of[[`sik`,9],[`fjellrøye`,11],[`fjellørret`,15],[`harr`,3],[`ørekyte`,14],[`storrøye`,3]]){let o=st[i];for(let s=0,c=0;c<a&&s<500;s++){yield*e();let a=-245+480*t(),s=-645+160*t(),l=o.r[0]+o.r[1]*t(),u=o.deep[0]+(o.deep[1]-o.deep[0])*t();r(a,s,l,u)&&!n.some(([e,t,n])=>z(t-a,n-s)<(e===i?34:12))&&(n.push([i,a,s,u,l]),c++)}}return n}function ut(){let e=[],t=[],n=[],r=[],i=(r,i,a,o,s)=>(t.push(o),n.push(...s),e.push(r,i,a)/3-1);[[.5,0,-.005],[.475,.03,.042],[.41,.056,.082],[.3,.074,.112],[.14,.08,.126],[-.04,.068,.108],[-.2,.044,.07],[-.32,.02,.036],[-.37,.012,.034]].forEach(([e,t,n],a)=>{for(let o=0;o<8;o++){let s=o/8*qe+Ue/8;if(i(R(s)*t,L(s)*Ge(n,.004),e,0,[R(s),L(s),0]),a){let e=(a-1)*8,t=a*8,n=(o+1)%8;r.push(e+o,e+n,t+o,e+n,t+n,t+o)}}});let a=(e,...t)=>{let n=t.map((t,n)=>i(...t,e[n]??1,[1,.3,0]));for(let e=1;e<t.length-1;e++)r.push(n[0],n[e],n[e+1])};a([],[0,0,-.35],[0,.05,-.39],[0,.155,-.53],[0,.03,-.46]),a([],[0,0,-.35],[0,.03,-.46],[0,-.03,-.46]),a([1,1,2,1],[0,0,-.35],[0,-.03,-.46],[0,-.155,-.53],[0,-.05,-.39]),a([1.2,5,5,1.2],[0,.1,.13],[0,.185,.03],[0,.17,-.09],[0,.09,-.08]),a([],[0,.05,-.23],[0,.092,-.28],[0,.04,-.28]),a([1,2,2,1],[0,-.05,-.17],[0,-.13,-.24],[0,-.115,-.27],[0,-.035,-.27]);for(let e of[-1,1]){a([1,2,2],[.05*e,-.05,.27],[.135*e,-.095,.15],[.055*e,-.075,.17]),a([1,2,2],[.03*e,-.095,.03],[.075*e,-.145,-.05],[.02*e,-.095,-.05]);for(let[t,n,a]of[[.021,.0585,3],[.0135,.0615,4]]){let o=i(e*(n+.004),.024,.408,a,[e,0,0]);for(let r=0;r<6;r++)i(e*(n-.004),.024+L(r/6*qe)*t,.408+R(r/6*qe)*t,a,[e,0,0]);for(let e=0;e<6;e++)r.push(o,o+1+e,o+1+(e+1)%6)}}return{xyz:e,part:t,normal:n,index:r}}function*dt(t,{COMMON:n,HAZED:r},i){let c=ut(),l=new s(c.xyz,3),u=new s(c.normal,3),d=new s(c.part,1),f=new C(c.index,1),p=I(5),m=(e,t)=>e.push(t>>16&255,t>>8&255,t&255),h=new Map;for(let[e,t,n,r,a]of yield*lt()){let o=Ke((t+270)/it);h.has(o)||h.set(o,{place:[],own:[],look:[],back:[],under:[],fins:[],box:new re});let s=h.get(o),c=st[e],l=Math.round((c.n[0]+c.n[1]*p())*(i&&c.n[0]>5?.55:1)),u=p()<.5?-1:1;for(let e=0;e<l;e++)s.place.push(t,O-r,n,a*u),s.own.push(p(),p(),c.long*(.78+.44*p()),c.speed),s.look.push(c.tall*(.94+.12*p()),c.sail,c.dots,c.edge??0),m(s.back,c.back),m(s.under,c.belly),m(s.fins,c.fin);let d=a*1.3+4;for(let e of[-1,1])s.box.expandByPoint(new b(t+e*d,O-r+e*3,n+e*d))}let g=new e({uniforms:t,side:2,vertexShader:`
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
      ${n}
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
        ${r}
      }`});return[...h.values()].map(e=>{let t=new ee;for(let[e,n]of Object.entries({position:l,normal:u,part:d}))t.setAttribute(e,n);t.setIndex(f);for(let n of[`place`,`own`,`look`])t.setAttribute(n,new o(new Float32Array(e[n]),4));for(let n of[`back`,`under`,`fins`])t.setAttribute(n,new o(new Uint8Array(e[n]),3,!0));t.instanceCount=e.place.length/4,t.boundingBox=e.box,t.boundingSphere=e.box.getBoundingSphere(new a);let n=new ne(t,g);return n.name=`fiskestimer`,n})}var{sin:B,cos:V,PI:H,hypot:ft,min:pt,max:mt}=Math,U=H*2,ht=O-ge,W=(e,t,n=0)=>[M.x+V(e)*t,ht+n,M.z+B(e)*t],gt=[W(1.02,5.6,2.35),W(2.45,5.6,1.15),W(-2.1,5.6,1.15)],_t=[0,1,2,3,4].map(e=>({at:W(H+(e-2)*.17,5.3,2.55),size:.98-.11*e})),vt=.5,yt=`
  const vec3 LAMPS[${gt.length}] = vec3[](${gt.map(e=>`vec3(${e.map(e=>e.toFixed(2)).join(`, `)})`).join(`, `)});
  vec3 lampLight(vec3 p, vec3 n, out float room) {
    room = 0.;
    vec2 d = p.xz - vec2(${M.x.toFixed(1)}, ${M.z.toFixed(1)});
    if (dot(d, d) > 900.) return vec3(0.);
    // (not through the rock: the mound's outside is dark)
    float way = max(step(length(d), 8.4), step(0., d.x) * (1. - smoothstep(3.9, 6.5 + max(0., d.x - 12.) * .7, abs(d.y))));
    way *= 1. - smoothstep(5.2, 6., p.y - (${ht.toFixed(2)}));
    if (way <= 0.) return vec3(0.);
    room = way * (1. - smoothstep(9., 16., length(d)));
    float sum = 0.;
    for (int i = 0; i < ${gt.length}; i++) {
      vec3 to = LAMPS[i] - p;
      float far = dot(to, to);
      vec3 l = to / sqrt(far + 1e-4);
      sum += (.3 + .7 * max(dot(n, l), 0.)) * (.9 + .1 * sin(time * (1.1 + .3 * float(i)) + float(i) * 2.1)) / (1. + .3 * far + .035 * far * far);
    }
    return way * sum * vec3(3.7, 1.6, .5);
  }`,bt=class extends He{swing=[];part({y:e=0,phase:t=0,sway:n=0,alight:r=!1},i){let a=this.end/3;i();for(let i=a;i<this.end/3;i++)this.swing.push(e,t,n,r?2:1)}round=[];slab(e,t,n,{thick:r=.03,edge:i=.55,middle:a,light:o=1}={}){let s=a??t.reduce((e,n)=>[e[0]+n[0]/t.length,e[1]+n[1]/t.length],[0,0]),c=t.length,l=t.map(([e,t])=>[s[0]+(e-s[0])*.62,s[1]+(t-s[1])*.62]);for(let a=0;a<c;a++){let u=t[a],d=t[(a+1)%c],f=l[a],p=l[(a+1)%c];for(let t of[1,-1]){let[a,c,l,m,h]=[n(...u,t*r*i),n(...d,t*r*i),n(...f,t*r),n(...p,t*r),n(...s,t*r)];this.sheet([[a,c,m],[a,m,l],[l,m,h]],e,o)}let[m,h,g,_]=[n(...u,r*i),n(...d,r*i),n(...u,-r*i),n(...d,-r*i)];this.sheet([[m,h,_],[m,_,g]],e,o*.85)}}sheet(e,t,n=1){for(let[r,i,a]of e)this.face(r,i,a,t,n),this.face(r,a,i,t,n)}bar(e,t,n,r=1){let i;for(let a=0;a<t.length;a++){let[o,s,c,l,u]=t[a],d=t[mt(0,a-1)],f=t[pt(t.length-1,a+1)],p=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],m=ft(...p),h=[p[1]*n[2]-p[2]*n[1],p[2]*n[0]-p[0]*n[2],p[0]*n[1]-p[1]*n[0]].map(e=>e/m),g=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([e,t])=>[0,1,2].map(r=>[o,s,c][r]+n[r]*l*e+h[r]*u*t));if(!i||a===t.length-1){let[t,n,a,o]=i?g:[...g].reverse();this.face(t,n,a,e,r*.85),this.face(t,a,o,e,r*.85)}if(i)for(let t=0;t<4;t++){let n=(t+1)%4;this.face(i[t],g[n],i[n],e,r*(t%2?.85:1)),this.face(i[t],g[t],g[n],e,r*(t%2?.85:1))}i=g}}marble(e,t,n,r,i,a){let o=this.end,s=this.random()*U,c=(i,a)=>{let o=i/6*H,c=a/10*U+i*.5,l=[B(o)*V(c),V(o),B(o)*B(c)];return[e+r*(l[0]*V(s)-l[1]*B(s)),t+r*(l[0]*B(s)+l[1]*V(s)),n+r*l[2]]};for(let e=0;e<6;e++)for(let t=0;t<10;t++){let n=t===0?a:i,[r,o,s,l]=[c(e,t),c(e,t+1),c(e+1,t),c(e+1,t+1)];e&&this.face(r,o,l,n),e<5&&this.face(r,l,s,n)}this.round.push([o,this.end,[e,t,n]])}finish(e,t){let n=this.mesh(e,t),{position:r,normal:i}=n.geometry.attributes;for(let[e,t,[n,a,o],s=1]of this.round)for(let c=e/3;c<t/3;c++){let e=[r.getX(c)-n,(r.getY(c)-a)*s,r.getZ(c)-o],t=ft(...e);i.setXYZ(c,...e.map(e=>e/t))}return n.geometry.setAttribute(`swing`,new s(this.swing,4)),n}},xt=e=>Math.atan2(-V(e),-B(e)),St=[[12071983,15787730],[3104655,15787730],[4160074,15253850],[15261904,12071983],[14256683,5913128]];function*Ct(e){let t=new bt(77),{random:n}=t;for(let[e,[n,r,i]]of gt.entries()){let a=e===0;t.part({},()=>{t.limb(11039788,[[n,r-.26,i,.17],[n,r-.19,i,.18]],{sides:8}),t.limb(11039788,[[n,r+.19,i,.17],[n,r+.27,i,.12],[n,r+.36,i,.04]],{sides:8});for(let e=0;e<4;e++){let a=e/4*U+.4;t.limb(9067556,[[n+V(a)*.15,r-.2,i+B(a)*.15,.014],[n+V(a)*.15,r+.2,i+B(a)*.15,.014]],{sides:3})}t.limb(9067556,Array.from({length:7},(e,t)=>[n+V(t/6*H)*.13,r+.3+B(t/6*H)*.2,i,.014]),{sides:3})}),t.part({alight:!0},()=>{let e=t.end;t.limb(16762995,[[n,r-.17,i,.03],[n,r-.1,i,.085],[n,r-.02,i,.085],[n,r+.08,i,.045],[n+.012,r+.19,i,.004]],{sides:10,steps:2}),t.round.push([e,t.end,[n,r-.03,i],.3])}),t.part({},()=>{if(a){let e=ht+xe(n,i)-.2;t.limb(11770476,[[n,r+.47,i,.017],[n,e-.1,i,.017]],{sides:4}),t.lump(11770476,n,r+.53,i,.035,.045,.035,{rough:.1}),t.limb(4867650,Array.from({length:9},(t,r)=>[n+V(r/8*U)*.09,e+B(r/8*U)*.09,i,.016]),{sides:4}),t.limb(4867650,[[n,e+.07,i,.025],[n,e+.4,i,.03]],{sides:5})}else t.lump(5926778,n+.04,r-1.02,i,.76,.5,.66,{detail:1,rough:.15,yaw:e}),t.lump(4807784,n-.02,r-.6,i,.5,.34,.46,{detail:1,rough:.12,yaw:e+1}),t.lump(7765354,n,r-1.13,i,1.15,.2,1.02,{detail:1,rough:.12,yaw:e*2}),t.lump(6848390,n+.62,r-1.08,i+.3*(e===1?-1:1),.3,.24,.26,{detail:1,rough:.18,yaw:e}),t.lump(5075792,n-.12,r-.42,i+.3,.24,.1,.17,{detail:1,rough:.25})})}yield;{let e=[H-.52,H+.52].map(e=>W(e,5.45,2.85)),n=W(H,5.25,2.8);t.part({},()=>{let r=[e[1][0]-e[0][0],e[1][2]-e[0][2]],i=ft(...r),[a,o]=[r[0]/i,r[1]/i],s=[-o,0,a],c=(t,r=0)=>[n[0]+(t<.5?e[0][0]-n[0]:e[1][0]-n[0])*Math.abs(2*t-1),.5*(e[0][1]+n[1])+r,n[2]+(t<.5?e[0][2]-n[2]:e[1][2]-n[2])*Math.abs(2*t-1)],l=[[-.14,.02,.06],[-.05,0,.075],[.25,0,.075],[.5,.03,.07],[.75,0,.08],[1.02,0,.085],[1.1,.05,.08],[1.17,.17,.065],[1.2,.33,.04],[1.195,.44,.012]];t.bar(11891770,l.map(([e,t,n])=>[...c(e,t),n,.022]),s),t.bar(14923896,l.slice(1,8).map(([e,t,n])=>[...c(e,t-.024),n*.22,.004]),s);for(let e of[.46,.54])t.bar(5913128,[-1,0,1].map(t=>[c(e)[0]+s[0]*t*.085,c(e,t?.03:.13)[1],c(e)[2]+s[2]*t*.085,.03,.012]),[a,0,o]);t.bar(9276036,[[...c(.47,.03),.095,.012],[...c(.51,.03),.095,.012]],s);for(let e of[.06,.94]){let[n,r,i]=c(e),l=ft(n-M.x,i-M.z),u=[n+(n-M.x)/l*.2,r+1.35,i+(i-M.z)/l*.2];for(let e of[-.03,.03])t.limb(11770476,Array.from({length:7},(t,c)=>[n+a*e+s[0]*V(c/6*U)*.1,r+B(c/6*U)*.045,i+o*e+s[2]*V(c/6*U)*.1,.017]),{sides:4});t.limb(11770476,[[n,r+.03,i,.02],[...u,.02]],{sides:4})}});for(let[e,{at:[n,r,i],size:a}]of _t.entries())t.part({y:r,sway:-1-e},()=>{t.limb(13933109,[[n,r-.12,i,.04],[n,r-.17,i,.12*a],[n,r-.17-.12*a,i,.19*a],[n,r-.17-.42*a,i,.23*a],[n,r-.17-.56*a,i,.34*a]],{sides:12,steps:2}),t.limb(15778920,[[n,r-.17-.36*a,i,.235*a],[n,r-.17-.41*a,i,.245*a]],{sides:12}),t.lump(8215082,n,r-.19-.6*a,i,.07*a,.08*a,.07*a,{rough:0})}),t.part({y:r,sway:-1-e},()=>t.limb(12071983,[[n,r+.24,i,.018],[n,r-.13,i,.018]],{sides:4}))}yield;{let e=1.12,r=t=>W(e+.98*t,5.75,2.5-.3*B(t*H));t.part({},()=>{t.limb(14207396,Array.from({length:11},(e,t)=>[...r(t/10),.014]),{sides:3});for(let e of[0,1]){let[n,i,a]=r(e);t.lump(5926778,n+.05,i+.02,a+.12,.2,.16,.2,{rough:.2})}});for(let i=0;i<10;i++){let a=.06+i*.095+(i%2?-.018:.018),[o,s,c]=r(a),l=xt(e+.98*a)+(n()-.5)*.5,[u,d]=St[i/2|0],f=V(l),p=-B(l);if(t.part({y:s,phase:i*1.3},()=>t.lump(13212254,o,s,c,.022,.07,.035,{yaw:l,rough:0})),i===9)continue;let m=i%2?1:-1;t.part({y:s,phase:i*1.3,sway:.11},()=>{let e=(e,t,n)=>[o+f*e-p*n,s+t,c+p*e+f*n],n=(t,n,r)=>e(r*V(t/14*U),n,.055*B(t/14*U)*(t%2?.82:1));for(let e=0;e<14;e++)for(let[r,i,a]of[[-.03,-.08,d],[-.08,-.12,u],[-.12,-.19,d]]){let o=[n(e,r,.092),n(e+1,r,.092),n(e,i,.092),n(e+1,i,.092)];t.sheet([[o[0],o[1],o[3]],[o[0],o[3],o[2]]],a,e%2?.72:1)}t.slab(u,[[-.1,-.18],[-.122,-.3],[-.115,-.42],[-.075,-.52],[0,-.555],[.075,-.52],[.115,-.42],[.122,-.3],[.1,-.18]],e,{thick:.05,edge:.6}),t.slab(u,[[.09,-.23],[.16,-.25],[.205,-.31],[.205,-.39],[.175,-.42],[.142,-.38],[.1,-.35]].map(([e,t])=>[e*m,t]),e,{thick:.036,edge:.6});for(let n of[-1,1]){let r=(r,i,a)=>t.sheet([[e(r-a,i,n*.0515),e(r,i+a,n*.0515),e(r+a,i,n*.0515)],[e(r-a,i,n*.0515),e(r+a,i,n*.0515),e(r,i-a,n*.0515)]],d);for(let e of[-.255,-.455])for(let t of[-.05,0,.05])r(t,e,.013);for(let[e,t]of[[0,.036],[.036,0],[0,-.036],[-.036,0]])r(e,t-.355,.024);for(let e of[-.07,.07])r(e,-.355,.013)}})}}yield;for(let e=0;e<8;e++){let n=1.12+(e/2|0)*.27+e%2*.09,[r,i,a]=W(n,5.6),o=.95+.09*(e/2|0),s=[9064236,15261904,3817290,12071983][e/2|0],c=n+.75,[l,u]=[-V(c),-B(c)];t.part({},()=>{let e=(e,t,n)=>[r+(l*e-u*n)*o,i+(t+.02)*o,a+(u*e+l*n)*o];t.slab(s,[[-.15,.13],[-.165,.22],[-.13,.32],[-.135,.5],[.045,.5],[.05,.36],[.11,.28],[.21,.235],[.265,.18],[.255,.13]],e,{thick:.085,edge:.62,middle:[-.03,.22]}),t.slab(3877408,[[-.165,.085],[-.165,.135],[.265,.135],[.27,.112],[.07,.108],[0,.112],[-.06,.085]],e,{thick:.068,edge:1,middle:[.02,.12]});let n=e(-.045,.505,0);t.limb(15985881,Array.from({length:9},(t,n)=>[...e(-.045+.09*V(n/8*U),.505,.065*B(n/8*U)),.03*o]),{sides:5}),t.lump(2761248,...n,.07*o,.02*o,.05*o,{rough:0});for(let n=0;n<4;n++){let r=[.056,.058,.085,.13][n],i=[.45,.385,.325,.285][n];t.limb(15985881,[[...e(r-.02,i+.02,-.05),.009],[...e(r+.012,i+.006,0),.01],[...e(r-.02,i-.008,.05),.009]],{sides:3})}let c=[-u,0,l];t.bar(12898518,[[-.2,.02],[-.1,.012],[.1,.012],[.24,.02],[.31,.05],[.345,.105],[.325,.155],[.29,.15]].map(([t,n],r)=>[...e(t,n,0),.009,(r>5?.012:.026)*o]),c);for(let n of[-.11,.13])t.bar(10465464,[[...e(n,.03,0),.012,.03*o],[...e(n,.1,0),.03,.035*o]],c)})}yield;for(let e=0;e<14;e++){let n=e%2?1:-1,r=e/2|0,i=n*(.62+.085*r),a=5.2-r%3*.32,o=.7+.34*(r*5%4),[s,,c]=W(i,a),l=ht+xe(s,c)-.05,u=l-o,d=[15265264,14723134,14176303,8373448][e%4],f={y:l,phase:e*2.1,sway:.07};t.part(f,()=>t.limb(14674154,[[s,l+.3,c,.005],[s,u,c,.005]],{sides:3})),t.part(f,()=>{let n=e*1.1,r=e=>.035*B((e+.03)*17),i=.95+e%3*.16,a=(e,t,a)=>[s+(V(n)*e-B(n)*(a+r(t)))*i,u+t*i,c+(B(n)*e+V(n)*(a+r(t)))*i];t.slab(d,[[0,-.02],[-.022,-.05],[-.045,-.13],[-.066,-.23],[-.05,-.31],[0,-.345],[.05,-.31],[.066,-.23],[.045,-.13],[.022,-.05]],a,{thick:.012,edge:.3,middle:[0,-.21]});for(let[n,r,i]of[[0,-.27,.017],[-.022,-.21,.014],[.022,-.21,.014],[0,-.15,.012]])for(let o of[-1,1]){let s=e=>a(n+i*V(e/5*U),r+i*B(e/5*U),o*.0135);t.sheet([[s(0),s(1),s(2)],[s(0),s(2),s(3)],[s(0),s(3),s(4)]],[12729138,12729138,16249830,16249830][e%4])}let[o,l,f]=a(0,-.345,0);t.lump(10134696,s,u-.005,c,.016,.022,.016,{rough:0});for(let e of[0,2.1,4.2])t.limb(10134696,[[o,l,f,.007],[o,l-.08,f,.007],[o+V(e)*.04,l-.115,f+B(e)*.04,.007],[o+V(e)*.065,l-.075,f+B(e)*.065,.003]],{sides:3})}),t.part({},()=>t.limb(4867650,[[s-.05,l+.35,c,.013],[s-.04,l-.03,c,.013],[s+.04,l-.03,c,.013],[s+.05,l+.35,c,.013]],{sides:4}))}{let e=-1.42,[n,r,i]=W(e,5.15),a=xt(e)+.42,o=.3,s=[V(a),-B(a)],c=[-s[1],s[0]],l=(e,t,a)=>{let l=e*V(o)-t*B(o),u=e*B(o)+t*V(o);return[n+s[0]*l+c[0]*a,r+.24+u,i+s[1]*l+c[1]*a]},u=[c[0],0,c[1]];t.part({},()=>{for(let e of[-.25,.25]){t.bar(10510394,[[-.72,0],[-.2,0],[.42,0],[.62,.05],[.76,.17],[.8,.32],[.73,.43],[.62,.45]].map(([t,n])=>[...l(t,n,e),.022,.03]),u),t.bar(9280160,[[-.72,-.036],[.42,-.036],[.63,.016],[.785,.15]].map(([t,n])=>[...l(t,n,e),.024,.006]),u);for(let n of[-.55,0,.4])t.limb(10510394,[[...l(n,0,e),.026],[...l(n,.27,e*.94),.026]],{sides:5})}for(let e of[-.55,0,.4])t.limb(10510394,[[...l(e,.26,-.3),.028],[...l(e,.26,.3),.028]],{sides:5});for(let e=0;e<5;e++)t.bar(e%2?12745288:11680308,[[...l(-.72,.305,(e-2)*.118),.05,.014],[...l(.52+(e===2?.06:0),.305,(e-2)*.118),.05,.014]],u);t.limb(10510394,[[...l(.7,.44,-.29),.026],[...l(.7,.44,.29),.026]],{sides:5}),t.limb(14207396,[[...l(.7,.44,-.2),.013],[...l(.95,.1,-.12),.013],[...l(.9,-.2,.1),.013],[...l(.72,.1,.24),.013],[...l(.7,.44,.2),.013]],{sides:4,steps:4});let[e,,n]=l(.5,0,0);t.lump(6848390,e,r+.1,n,.42,.3,.36,{detail:1,rough:.16})})}return yield,t.part({},()=>{let[e,r,i]=W(-2.72,5.05),a=[-V(-2.22),-B(-2.22)],o=(t,n)=>[e+a[0]*t,r+n,i+a[1]*t];t.limb(11022892,[[...o(-.02,.2),.225],[...o(-.2,.19),.2],[...o(-.42,.13),.13],[...o(-.6,.08),.075],[...o(-.7,.07),.04]],{sides:11,steps:2}),t.lump(15985881,...o(-.77,.09),.09,.09,.09,{detail:1,rough:.14});let s=[-a[1],a[0]];t.limb(15985881,Array.from({length:15},(t,n)=>[e+s[0]*.225*V(n/14*U),r+.2+.2*B(n/14*U),i+s[1]*.225*V(n/14*U),.055]),{sides:6});let c=[[3967622,15262930],[2971528,12574948],[10631730,15780234],[5078854,14999736],[12156716,16181968]];for(let e=0;e<24;e++){let i=.032+.018*n(),a=e<15,l=a?.02+e%3*.07+.03*n():.26+.4*n()**1.5,u=a?((e/3|0)-2)*.065+.03*n():(n()-.5)*.6,[d,,f]=o(l,0);t.marble(d+s[0]*u,r+(a?.15-e%3*.055:.02)+i,f+s[1]*u,i,...c[e%5])}}),t.finish(`samlingen`,e)}function wt(n,{low:r=!1}={}){let i=new p;i.name=`The Longwater Serpent’s home`;let o=r?30:60,s=gt.length+o,c=new Float32Array(s*3),l=new Float32Array(s*4);gt.forEach((e,t)=>{c.set(e,t*3),l.set([.95,t,0,0],t*4)});for(let e=gt.length;e<s;e++){let t=e%8==0,n=Math.random()*U,r=6.2*Math.sqrt(Math.random()),i=t?[M.x+8+10*Math.random(),ht+.8+2.6*Math.random(),M.z+(Math.random()-.5)*5]:W(n,r,.6+3.4*Math.random());c.set(i,e*3),l.set([.035+.035*Math.random(),Math.random()*40,1,t?.6:1],e*4)}let u=new h;u.setAttribute(`position`,new D(c,3)),u.setAttribute(`kind`,new D(l,4)),u.boundingSphere=new a(new b(M.x+7,ht+2,M.z),20);let d=new t(u,new e({uniforms:n,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 kind; // m across, phase, a mote or a lantern, strength
      uniform float time, pixels, density;
      uniform vec3 elf;
      varying float seen, mote;
      void main() {
        vec3 p = position;
        mote = kind.z;
        float t = time * .22 + kind.y;
        p += mote * vec3(sin(t * 1.3 + kind.y) * .9, sin(t * .9 + kind.y * 2.) * .5, cos(t * 1.1) * .9);
        vec3 off = p - elf;
        p += mote * normalize(off + 1e-3) * (1. - smoothstep(.2, 1.8, length(off))) * .9;
        vec4 v = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * v;
        float far = max(-v.z, .1);
        gl_PointSize = clamp(kind.x * pixels / far, 2., 420.);
        seen = exp(-density * density * far * far * .55) * smoothstep(.3, 1.4, far)
          * (mote > .5 ? kind.w * (.35 + .65 * pow(.5 + .5 * sin(time * .8 + kind.y * 3.), 2.)) : .85 + .1 * sin(time * 1.3 + kind.y * 2.1));
      }`,fragmentShader:`
      varying float seen, mote;
      void main() {
        float r = length(gl_PointCoord * 2. - 1.);
        if (r > 1.) discard;
        float k = mote > .5 ? 1. - smoothstep(.15, 1., r) : pow(1. - r, 2.6) * .5;
        gl_FragColor = vec4(mix(vec3(1., .62, .24), vec3(1., .66, .26) * .55, mote) * k * seen, 1.);
        #include <colorspace_fragment>
      }`}));d.name=`the light in the cave`,d.renderOrder=22,i.add(d);let m=new f(16754768,17,13,1.5);m.position.set(...W(H,.6,3.5)),i.add(m);let g=_t.map(()=>({by:0,speed:0})),_={value:_t.map(()=>0)},v=new Map;return{group:i,rung:_,step(e,t){let n=[];for(let[e,r]of t.entries()){if(ft(r.x-M.x,r.z-M.z)>9||r.deep<6)continue;let t=O-r.deep-.4;for(let[i,a]of _t.entries()){let o=e*8+i,s=ft(r.x-a.at[0],r.z-a.at[2])<.62&&Math.abs(t-a.at[1]+vt)<1.05;s&&!v.get(o)&&(g[i].speed+=3.2,Ee(i,a),n.push(i)),v.set(o,s)}}return g.forEach((t,n)=>{t.speed+=(-34*t.by-.9*t.speed)*pt(e,.05),t.by+=t.speed*pt(e,.05),_.value[n]=t.by}),n}}}var{hypot:Tt,min:Et,max:Dt,sin:Ot,cos:kt}=Math,At=-.2,jt=1.2,Mt=1.8,Nt=[.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4],Pt={id:`langvatnet`,level:O,splash:Ie,createDive:Pe,holds:(e,t)=>k(e,t)<0,depthAt:(e,t,n=0)=>be(e,t,n+1),landAt:(e,t)=>O-be(e,t),standAt:(e,t)=>F(e,t)<At?O-pe:le,swimAt:(e,t)=>O-pe,deepAt:(e,t)=>F(e,t)<At,iceAt:F,under:e=>e>=jt,openingAt:(e,t)=>ie(e,t),keepOut:(e,t)=>!!se(e,t),roofAt(e,t,n,r=null){let i=Ne(r);return ke(e,t,n+1)?ge-Dt(2.1,ye(e,t))+Mt-i.draft:F(e,t)>-.3&&n>i.underIce*.7?i.underIce+he(e,t):0},swimTo(e,t,n,r=null){if(n<jt){if(F(e.x,e.z)>-.45){let n=ie(t.x,t.z,-.6)??_e(t.x,t.z).w;ae(n,e.x,e.z)>-.45&&([e.x,e.z]=ce(n,e.x,e.z,-.45))}if(n<.3)return}let i=Ne(r),a=n+i.draft,o=.12+1.5*Tt(e.x-t.x,e.z-t.z);for(let[t,n,r,i]of ve){let s=e.x-t,c=e.z-n;if(Math.abs(s)>r+1||Math.abs(c)>r+1)continue;let l=Tt(s,c);if(l<r+.3&&l>1e-4&&a>j(t,n)-i){let t=Et(o,r+.3-l);e.x+=s/l*t,e.z+=c/l*t}}let s=(e,t)=>{if(k(e,t)>-.5)return!1;let r=Fe(be(e,t,n+1),i);return r<n-.35?!1:n<jt||F(e,t)<-.45||r>=i.underIce+he(e,t)-.05};if(s(e.x,e.z))return;let c=e.x-t.x,l=e.z-t.z;for(let n of Nt){let r=kt(n),i=Ot(n),a=t.x+(c*r-l*i)*r,o=t.z+(c*i+l*r)*r;if(s(a,o))return void([e.x,e.z]=[a,o])}[e.x,e.z]=[t.x,t.z]},edgeAt(e,t){let n=ie(e,t);if(!n||ae(n,e,t)<-1.1)return null;let[r,i]=ce(n,e,t,.75);return{x:r,z:i,y:le}},dryAt(e,t){let{w:n}=_e(e,t),[r,i]=ce(n,e,t,.75);return{x:r,z:i,y:le}},holdCamera(e,t){let n=O-t.y,r=ke(t.x,t.z,n+.6),i=(e,t)=>r&&we(e,t)<1&&Tt(e-M.x,t-M.z)<M.reach+1,a=(e,t,n)=>i(e,t)?Et(n,O-ge+ye(e,t)-.55):n,o=n=>{let o=t.x+(e.x-t.x)*n,s=t.z+(e.z-t.z)*n,c=O-a(o,s,t.y+(e.y-t.y)*n);return k(o,s)>-.4?!1:i(o,s)?we(o,s)<-.25&&c<13.1:r?c<13.1&&c>9.2:c<be(o,s,c+.6)-.3},s=1;for(let e=1;e<=12;e++)if(!o(e/12)){s=Dt(.12,(e-1)/12);break}s<1&&(e.x=t.x+(e.x-t.x)*s,e.z=t.z+(e.z-t.z)*s,e.y=t.y+(e.y-t.y)*s),e.y=a(e.x,e.z,e.y),e.y=Et(e.y,O-.9-he(e.x,e.z))}},{sin:G,cos:K,hypot:q,PI:Ft,min:J,max:Y,floor:X,exp:It}=Math,Z=Ft*2,Q={x:-272,z:-656,w:536,h:184},Lt=95,Rt=9,zt=4796482,Bt={isbad:.55,kroken:.8},Vt=`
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
  }`,Ht=`
  #include <tonemapping_fragment>
  { vec3 to = vAt - cameraPosition; float far = length(to);
    gl_FragColor.rgb = mix(hazeAt(to / max(far, 1e-3)), gl_FragColor.rgb, exp(-density * density * far * far)); }
  #include <colorspace_fragment>`;function Ut(t){return new e({uniforms:t,vertexShader:`
      attribute vec3 color;
      attribute vec4 swing;
      uniform float time, rung[5];
      uniform vec3 elf;
      varying vec3 vAt, vNormal, vColour;
      varying float vAlight;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vNormal = mat3(modelMatrix) * normal;
        if (swing.z != 0.) {
          // From its hook, along the wall
          vec2 to = normalize(p.xz - vec2(${M.x.toFixed(1)}, ${M.z.toFixed(1)}));
          float down = swing.x - p.y, by = swing.z < 0. ? rung[int(-swing.z - .5)] + .025 * sin(time * .7 + swing.z)
            : swing.z * (sin(time * .8 + swing.y) + 3. * (1. - smoothstep(.3, 1.6, length(p.xyz - elf))) * sin(time * 3. + swing.y));
          p.xz += vec2(-to.y, to.x) * down * sin(by);
          p.y = swing.x - down * cos(by);
        }
        vAt = p.xyz;
        vAlight = swing.w;
        vColour = color;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      ${Vt}
      ${yt}
      varying vec3 vAt, vNormal, vColour;
      varying float vAlight;
      void main() {
        vec3 n = normalize(vNormal);
        float deep = ${O.toFixed(3)} - vAt.y;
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
        float room = 0.;
        vec3 lamps = lampLight(vAt, n, room);
        light = light * (1. - .7 * room) + lamps; // (rock over you: it's the lanterns that light it)
        // (raked fine by its body in there, and coarser out by the walls: no pattern all over)
        if (room > 0.) {
          vec4 fine = texture2D(iceMap, vAt.xz / 3.1 + .37);
          rough = mix(rough, .86 + .3 * fine.b * smoothstep(3., 6.5, length(vAt.xz - vec2(${M.x.toFixed(1)}, ${M.z.toFixed(1)}))) - .1 * grain.a, room * smoothstep(.3, .8, up));
        }
        vec3 c = vColour * light * rough * 1.55;
        // (a flame, or something that glows by itself)
        if (vAlight > 1.5) {
          // (whitest in the middle, orange at its edge)
          float heart = pow(clamp(dot(n, normalize(cameraPosition - vAt)), 0., 1.), 1.6);
          c = mix(vec3(1.1, .3, .02), vec3(1.5, .95, .25), heart) * (1. + .1 * sin(time * 1.3 + vAt.x));
        }
        gl_FragColor = vec4(c, 1.);
        ${Ht}
      }`})}function Wt(t){return new e({uniforms:t,side:2,vertexShader:`
      varying vec3 vAt, vNormal;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vAt = p.xyz;
        vNormal = normal;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      ${Vt}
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
        ${Ht}
      }`})}function Gt(t){return new e({uniforms:t,side:2,vertexShader:`
      varying vec3 vAt;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vAt = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      ${Vt}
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
        ${Ht}
      }`})}function Kt(t){return new e({uniforms:t,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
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
      ${Vt}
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
      }`})}function qt(t){let n=new ne(new _(70,24,14),new e({uniforms:t,side:1,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 way;
      void main() {
        way = position;
        gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.);
      }`,fragmentShader:`
      ${Vt}
      varying vec3 way;
      void main() {
        gl_FragColor = vec4(hazeAt(normalize(way)), 1.);
        #include <colorspace_fragment>
      }`}));return n.name=`vannet innover`,n.renderOrder=-1e3,n.frustumCulled=!1,n}function*Jt(){let e=Q.w/2,t=Q.h/2,n=new Uint8Array(e*t*4),r=Me();for(let i=0;i<t;i++){let t=Q.z+(i+.5)*2;for(let r=0;r<e;r++){let a=Q.x+(r+.5)*2,o=0;for(let e of ue){if(q(a-e.x,t-e.z)-Y(e.hw,e.hd)*1.4>36)continue;let n=Yt(e,a,t);o=Y(o,(Bt[e.id]??1)*It(-Y(0,n+.5)/Rt))}n[(i*e+r)*4]=n[(i*e+r)*4+3]=255*o}yield*r()}let i=new l(n,e,t);return i.minFilter=i.magFilter=S,i.needsUpdate=!0,i}function Yt(e,t,n){let r=K(e.ry),i=G(e.ry),a=t-e.x,o=n-e.z,s=a*r-o*i,c=a*i+o*r;return q(s,c)-oe(e,Math.atan2(c,s))}function*Xt(e){let t=new Uint8Array(e*e*4),n=I(77),i=e=>({n:e,at:Array.from({length:e*e},()=>[n(),n(),n()])}),a=i(5),o=i(13),s=i(22),c=i(6),u=({n:e,at:t},n,r)=>{let i=X(n*e),a=X(r*e),o=9,s=9,c=0;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){let d=t[(a+u+e)%e*e+(i+l+e)%e],f=q(i+l+d[0]-n*e,a+u+d[1]-r*e);f<o?[s,o,c]=[o,f,d[2]]:f<s&&(s=f)}return[o,s,c]},d=({n:e,at:t},n,r)=>{let i=n*e,a=r*e,o=X(i),s=X(a),c=(i-o)**2*(3-2*(i-o)),l=(a-s)**2*(3-2*(a-s)),u=(n,r)=>t[(r+e)%e*e+(n+e)%e][2];return(u(o,s)*(1-c)+u(o+1,s)*c)*(1-l)+(u(o,s+1)*(1-c)+u(o+1,s+1)*c)*l},f=Me();for(let n=0;n<e;n++){for(let r=0;r<e;r++){let i=r/e,l=n/e,f=(n*e+r)*4,p=.018*G(Z*(3*l+i))+.009*G(Z*(7*i-2*l)),[m,h]=u(a,(i+p+1)%1,(l-p+1)%1),[g,_]=u(o,(i+p+1)%1,(l+p+1)%1),[v,,y]=u(s,i,l);t[f]=255*Y(0,1-(h-m)/.055)**1.5,t[f+1]=255*Y(0,1-(_-g)/.3)**2,t[f+2]=255*(.65*d(c,i,l)+.35*d(a,i,l));let b=.1+.3*y;t[f+3]=y<.35?0:255*(v<b?.45+.55*(v/b)**3:0)}yield*f()}let p=new l(t,e,e);return p.wrapS=p.wrapT=r,p.magFilter=S,p.minFilter=te,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,p}var Zt=10131064,Qt=4939354,$t=7635594,en=5075792,tn=5007957,$=[5926778,6848390,4807784],nn=3,rn=16;function*an(e){let t=[],n=new E,r=new E,i=(e,t,n)=>(G(e*12.9898+t*78.233+n)*43758.5453%1+1)%1,a=(e,t)=>{let n=Q.x+e*nn+(i(e,t,0)-.5)*1.5,r=Q.z+t*nn+(i(e,t,4)-.5)*1.5,a=k(n,r);return[n,a>0?O+J(.5,a*.2):O-j(n,r),r]},o=Math.ceil(Q.w/nn),s=Math.ceil(Q.h/nn),c=Me();yield*Ze();for(let l=0;l<o;l+=rn)for(let u=0;u<s;u+=rn){let d=new He(l*100+u),f=[];for(let e=l;e<=J(o,l+rn);e++){let t=[];for(let n=u;n<=J(s,u+rn);n++)t.push(a(e,n));f.push(t),yield*c()}let p=(e,t,a)=>{if(J(e[1],t[1],a[1])>O)return;let o=(e[0]+t[0]+a[0])/3,s=(e[2]+t[2]+a[2])/3,c=O-(e[1]+t[1]+a[1])/3,l=Y(e[1],t[1],a[1])-J(e[1],t[1],a[1]),u=1-T.smoothstep(q(o-N.bekk.x,s-N.bekk.z),14,46),f=Y(Qe(o,s),1-T.smoothstep(q(o-N.tang.x,s-N.tang.z),20,48));n.set($t).lerp(r.set(Qt),T.smoothstep(c,2,8)),n.lerp(r.set(Zt),Y(u*.9,.35*i(X(o/9),X(s/9),2))),n.lerp(r.set(en),f*.6),l>1.5&&n.lerp(r.set($[0]),J(.8,(l-1.5)*.7)),d.face(e,t,a,n,.86+.26*i(o,s,9))};for(let e=0;e<f.length-1;e++){for(let t=0;t<f[0].length-1;t++){let[n,r,i,a]=[f[e][t],f[e+1][t],f[e][t+1],f[e+1][t+1]];(e+t)%2?(p(n,i,r),p(r,i,a)):(p(n,i,a),p(n,a,r))}yield*c()}d.end&&t.push(d.mesh(`bunnen`,e)),yield*c()}return t}function*on(e){let t=[],n=I(31),r=Me();for(let i=0;i<4;i++){let a=new He(500+i);for(let e=0;e<75;e++){let e=-250+125*(i+n()),t=-640+150*n(),o=j(e,t);if(k(e,t)>-2||o<1.6||Se(e,t)||q(e-N.bekk.x,t-N.bekk.z)<12)continue;let s=.25+1.05*n()**3*(o>4?1.5:.8);for(let r=s>.7?3:1;r--;){let i=n()*Z,o=r?s*1.2:0,c=r?s*(.3+.3*n()):s,[l,u]=[e+K(i)*o,t+G(i)*o];a.lump($[X(n()*3)],l,O-j(l,u)+c*.25,u,c,c*.72,c*(.8+.3*n()),{detail:+(c>.75),yaw:n()*Z,rough:.17}),c>.6&&n()<.6&&a.lump(en,l,O-j(l,u)+c*.82,u,c*.7,c*.2,c*.62,{rough:.2})}yield*r()}t.push(a.mesh(`steiner på bunnen`,e)),yield*r()}return t}function sn(e,{cols:t,closed:n,rows:r,at:i,out:a,seed:o,tone:s,ledge:c,loose:l=0}){let u=I(o),d=r.slice(1).map((e,n)=>{let r=[];for(let e=0,i=n%3,a=u(),o=1,s=0,c=0;e<t;e++,i--)i<=0&&([i,a,o]=[1+X(u()*3.6),u(),.76+.3*u()],l&&([s,c]=[(u()-.5)*l,(u()-.5)*l/i])),r.push([a,o*(.97+.06*u()),s,s+c]),s+=c;return r}),f=(t,n,r,i,a,o,s)=>{for(let[c,l,u]of[[t,n,i],[t,i,r]]){let[t,n,r]=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],[i,d,f]=[u[0]-c[0],u[1]-c[1],u[2]-c[2]],p=[n*f-r*d,r*i-t*f,t*d-n*i],m=p[0]*a[0]+p[1]*a[1]+p[2]*a[2]<0;e.face(c,m?u:l,m?l:u,o,s)}};for(let e=0;e<r.length-1;e++)for(let o=0;o<t;o++){let[t,u,p,m]=d[e][o],h=a(o),g=e?l*.9:0,_=[i(o,r[e],t,-g),i(o+1,r[e],t,-g)],v=[i(o,r[e+1],t,p),i(o+1,r[e+1],t,m)];if(!_[0]||!_[1]||!v[0]||!v[1])continue;f(_[0],_[1],v[0],v[1],h,s(e,_[0]),u);let y=d[e][o+1]??(n?d[e][0]:null);if(y&&(y[0]!==t||y[2]!==m)){let[t,n]=[i(o+1,r[e],y[0],-g),i(o+1,r[e+1],y[0],y[2])],a=t&&(_[1][0]-t[0])*h[0]+(_[1][2]-t[2])*h[2]>0?1:-1,c=[_[1][0]-_[0][0],0,_[1][2]-_[0][2]].map(e=>e*a);t&&n&&f(_[1],t,v[1],n,c,s(e,_[1]),.9*(a>0?u:y[1]))}if(e===r.length-2)continue;let b=d[e+1][o][0],x=[i(o,r[e+1],b,p),i(o+1,r[e+1],b,m)];if(!x[0]||!x[1])continue;let S=(x[0][0]-v[0][0]+x[1][0]-v[1][0])*h[0]+(x[0][2]-v[0][2]+x[1][2]-v[1][2])*h[2];S<=0||!l?f(v[0],v[1],x[0],x[1],[0,S<0?1:-1,0],c(e,v[0],S),u):f(i(o,r[e+1],t,-l*.9),i(o+1,r[e+1],t,-l*.9),i(o,r[e+1],b,-l*.9),i(o+1,r[e+1],b,-l*.9),[0,-1,0],c(e,v[0],S),u)}}function*cn(e){let t=new He(912),{random:n}=t,r=O-ge,i=[0,1,0,2,0,1,2,0],a=(e,t)=>G(e*.7+1.2*G(t*.5))*G(t*.8+e*.2),o=(e,t)=>we(e,t)<.3&&e>M.x+5&&Se(e,t)<xe(e,t)+.5,s=e=>e%46/46*Z,c=e=>(M.r+M.wall)*(1+.07*G(e*4+.6)+.04*G(e*9+2));sn(t,{cols:46,closed:!0,seed:41,loose:.8,rows:[-.5,.9,2.1,3.4,4.5,5.6,6.5,7.15],out:e=>[K(s(e+.5)),.25,G(s(e+.5))],at(e,t,n,i=0){let a=s(e),l=t>0&&t<7?.3*G(a*2+1)+.12*G(a*7+t):0,u=c(a)*(1-(Y(0,t)/M.high)**2)**(1/2.6)-.5+1.6*n*(t>6?.4:1),d=M.x+K(a)*u/(K(a)>0?.87:1),f=M.z+G(a)*u;return o(d,f)&&t<5?null:[d,r+t+l+i,f]},tone:e=>$[i[e%8]],ledge:(e,[t,,n],r)=>r<0&&a(t,n)>-.25?tn:$[i[e%8]]}),yield;for(let e=0;e<15;e++){let i=.75+e/15*(Z-1.5)+.25*n(),a=[11.2,8.6,12.4][e%3]+n(),o=i+(n()-.5)*1.6,s=.5+.7*n(),c=M.x+K(i)*a/(K(i)>0?.87:1),l=M.z+G(i)*a,u=r+(Se(c,l)||.3),d=.75+.55*n();t.limb($[(e+1)%3],[[c+K(o)*s*1.3,u-1.1*d,l+G(o)*s*1.3,.95*d],[c,u+.3*d,l,1.05*d],[c-K(o)*s*.9,u+1.25*d,l-G(o)*s*.9,.72*d]],{sides:5})}for(let e=0;e<72;e++){let i=e<34,o=e*2.39996,s=i?2+8*Math.sqrt((e+.5)/34):11.6+4.2*n()**1.6,c=M.x+K(o)*s*(K(o)>0?1.1:1),l=M.z+G(o)*s,u=Se(c,l);if(we(c,l)<1.2&&c>M.x+7)continue;let d=i?.8+.9*n():(.35+1.15*n()**2)*(1.25-.05*Y(0,s-11)),f=u&&i?r+u-.2*d:O-j(c,l)+.18*d;t.lump($[e%3],c,f,l,d*1.25,d*.68,d,{detail:1,yaw:n()*Z,rough:.2,light:.8+.25*n()}),a(c,l)>-.1&&d>.6&&t.lump(tn,c,f+d*.5,l,d*.95,d*.26,d*.75,{detail:1,yaw:n()*Z,rough:.24})}yield;let l=[];{let e=[],t=M.x+M.reach-1.4;for(let n=t;n>M.x+5.4;n-=.05)e.push([n,M.z+M.mouth*(1+.16*T.smoothstep(n-M.x,8,M.reach))]);let n=Math.atan2(e.at(-1)[1]-M.z,e.at(-1)[0]-M.x);for(let t=n;t<=Z-n;t+=.008){let n=M.r*(1+.05*G(t*3+1)+.04*G(t*5));e.push([M.x+K(t)*n,M.z+G(t)*n])}for(let n=M.x+5.4;n<t;n+=.05)e.push([n,M.z-M.mouth*(1+.16*T.smoothstep(n-M.x,8,M.reach))]);let r=0;for(let t=1;t<e.length;t++)(r-=q(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]))<=0&&(l.push(e[t]),r=.88);for(let[e,t]of l.entries()){let n=l[Y(0,e-1)],r=l[J(l.length-1,e+1)],i=q(r[0]-n[0],r[1]-n[1]);t.push((r[1]-n[1])/i,-(r[0]-n[0])/i)}}let u=(e,t)=>{let n=J(1,((e+.3)/(t+.3))**2),r=0,i=1;for(let e=0;e<12;e++){let e=(r+i)/2;e*e*(3-2*e)<1-n?r=e:i=e}return-1.1+1.6*r},d=3.55,f=(e,t,n)=>{let[i,a,o,s]=l[e],c=xe(i,a),f=t/d*(c-.42),p=u(f,c)+.06+.42*n*(t<d?1:.3);return[i+o*p,r+f+(t>0&&t<d?.16*G(e*.42)+.06*G(e*1.9+t):0),a+s*p]};sn(t,{cols:l.length-1,seed:58,rows:[-.3,.75,1.35,2.2,2.75,d],at:f,out:e=>l[e]&&[-l[e][2],0,-l[e][3]],tone:e=>$[i[(e+3)%8]],ledge:e=>$[i[(e+3)%8]]}),yield;let p=[0,.22,.5,.78,1],m=(e,t)=>{let[n,i]=l[e],a=f(e,d,.5),o=[Y(M.x,n),M.z];if(!t)return a;let s=a[0]+(o[0]-a[0])*p[t],c=a[2]+(o[1]-a[2])*p[t];return[s,r+xe(s,c)-.02+(t<4?.2*G(s*1.7+c*2.3)+.14:0),c]};for(let e=0;e<l.length-1;e++)for(let r=0;r<4;r++){let[i,a,o,s]=[m(e,r),m(e+1,r),m(e,r+1),m(e+1,r+1)];for(let[c,l,u]of(e+r)%2?[[i,a,s],[i,s,o]]:[[i,a,o],[a,s,o]]){let i=(l[2]-c[2])*(u[0]-c[0])-(l[0]-c[0])*(u[2]-c[2]);Math.abs(i)>1e-4&&t.face(c,i>0?u:l,i>0?l:u,$[r===0?1:(X(e/5)+r)%2?0:2],.74+.1*n())}}for(let[e,n,i]of[[.72,6,.7],[2.28,5.2,1.15],[2.42,5.7,.6],[2.2,5.8,.45],[-2.52,5.3,.95],[-2.38,5.8,.5],[-.98,5.7,.8],[-1.1,6,.45],[3.6,4.7,.4]]){let a=M.x+K(e)*n,o=M.z+G(e)*n,s=r+xe(a,o)+.2;t.limb($[1],[[a,s,o,.3],[a+.02,s-.35,o,.17],[a,s-.35-i*.5,o+.02,.09],[a,s-.35-i,o,.015]],{sides:7})}let h=new E(Zt).lerp(new E(Qt),.45),g=new E(Qt).lerp(new E(tn),.25),_=(e,n,r)=>{let i=r.map(e=>h.clone().lerp(g,e)),a=(e,n,r,a)=>{let o=t.end;t.face(e,n,r,h);for(let[s,[c,,l]]of[e,n,r].entries()){let e=.9+.07*G(c*1.3+.8*G(l*.9))*G(l*1.1+c*.4),n=i[a[s]];t.rgb.set([n.r*e,n.g*e,n.b*e],o+s*3)}};for(let t=0;t<e;t++)for(let e=0;e<r.length-1;e++){let[r,i,o,s]=[n(t,e),n(t+1,e),n(t,e+1),n(t+1,e+1)];for(let[t,n,c,l,u,d]of[[r,i,s,e,e,e+1],[r,s,o,e,e+1,e+1]])(n[2]-t[2])*(c[0]-t[0])-(n[0]-t[0])*(c[2]-t[2])>0?a(t,n,c,[l,u,d]):a(t,c,n,[l,d,u])}};_(l.length-1,(e,t)=>{let[n,i,a,o]=l[e],s=.75+.4*G(e*.55)*G(e*.21+1),[c,u]=[[.75,.6],[-.1,.36],[-1.1,.1],[-2.6+.35*G(e*.7)+.2*G(e*1.7),.02]][t];return[n+a*c,r+u*s,i+o*c]},[0,.1,.35,.6]),_(28,(e,t)=>{let n=e/28*Z,[i,a]=[[.02,.03],[1.2,.03],[2.15,.045],[2.7,.1],[3.2,.16],[3.8,.09],[4.9,.02]][t],o=1+.06*G(n*3+1)+.04*G(n*5)+(t%6?.05*G(n*9+t*2.3):0);return[M.x+K(n)*i*o,r+a*(.85+.3*G(n*4)),M.z+G(n)*i*o]},[1,.95,.85,.65,.45,.4,.6]);for(let e=0;e<70;e++){let[i,a,o,s]=l[X(n()*l.length)],c=.25-1.9*n()**2,u=.04+.13*n()**3;t.lump($[e%3],i+o*c,r+Y(.03,.24+.2*c),a+s*c,u*1.2,u*.8,u,{yaw:n()*Z,rough:.2})}yield;let v=M.x+M.reach-2.2;for(let e=0;e<=12;e++){let i=e/12*Ft,a=M.z+K(i)*(M.mouth+1.1),o=r+G(i)*(xe(v,M.z)+.9),s=1.1+.55*n();if(t.lump($[e%3],v-.5+n()*1.1,o,a,s,s*.85,s*1.05,{detail:1,yaw:n()*Z,rough:.18}),n()<.7)for(let e=0;e<3;e++){let r=s*(.34+.3*n());t.lump(tn,v+.1+(e-.6)*.42*s,o+s*(.7-.13*e*e),a+(n()-.5)*s,r,r*.5,r*1.15,{detail:1,rough:.26,light:.8+.3*n()})}}for(let e=0;e<10;e++){let i=e%2?1:-1,a=v-1.2-.95*e*.62,o=.6+.4*n();t.lump($[(e+1)%3],a,r+[.3,2.3,1.1][X(e/2)%3],M.z+i*(M.mouth*1.06+.42*o),o*1.1,o*.75,o*.6,{detail:1,yaw:n()*.6,rough:.2})}return t.mesh(`Langvassormens hule`,e)}function*ln(e){let t=[],n=new He(233),{random:r}=n;for(let[e,t,i,a,o,s]of De){let c=O-j(e,t),l=n=>[e+G(a)*K(o)*i*n*n,c+i*n,t+G(a)*G(o)*i*n*n];n.limb(zt,[[...l(-.05),s*1.15],[...l(.35),s*.8],[...l(.7),s*.5],[...l(1),.04]],{sides:7,steps:2,furrow:.5,moss:!0});for(let e=0;e<15;e++){let t=.16+.78*e/15,a=e*2.4+r(),o=(1-t)*i*.36*(.55+.6*r())+.25,[s,c,u]=l(t),d=[s+K(a)*o,c-o*(.12+.2*r()),u+G(a)*o];if(n.limb(zt,[[s,c,u,.055+.05*(1-t)],[...d,.02]],{sides:4,moss:r()<.4}),r()<.65)for(let e=0;e<2;e++){let t=.45+.5*r(),i=.3+.8*r(),[a,o,l]=[s+(d[0]-s)*t,c+(d[1]-c)*t,u+(d[2]-u)*t];for(let t of[1,-1])n.face([a-.09*t,o,l],[a+.09*t,o,l+.03],[a+.05,o-i,l+.04],[6126922,8362581,4155984][e%3],.9)}}yield}t.push(n.mesh(`de sunkne granene`,e));let i=new He(41),a=O-j(P.x,P.z),[o,s]=[K(P.ry),G(P.ry)],c=.62,l=(e,t,n)=>{let r=t*K(c)-n*G(c),i=t*G(c)+n*K(c);return[P.x+e*o+i*s,a+.5+r,P.z-e*s+i*o]},u=e=>{let t=(e-.5)*P.long,n=.78*Math.sqrt(Y(.02,1-(2*e-1)**2*(e>.5?1:.72))),r=.55+.3*(2*e-1)**2;return[[t,r,-n],[t,.05,-n*.82],[t,-.3,0],[t,.05,n*.82],[t,r,n]].map(e=>l(...e))};for(let e=0;e<9;e++){let[t,n]=[u(e/9),u((e+1)/9)];for(let r=0;r<4;r++)if(e!==5||r!==2)for(let[e,a,o]of[[t[r],t[r+1],n[r+1]],[t[r],n[r+1],n[r]]]){let t=r===0||r===3?11028540:9067068;i.face(e,a,o,t,.8+.3*i.random()),i.face(e,o,a,7162420,.8+.3*i.random())}}for(let e of[-1,.2,1.1])i.limb(10119748,[[...l(e,.28,-.62),.09],[...l(e,.28,.62),.09]],{sides:4});let d=[P.x+1.9,P.z+1.4];i.limb(12159576,[[d[0],O-j(...d)+.12,d[1],.05],[d[0]+2.2,O-j(d[0]+2.2,d[1]+.8)+.2,d[1]+.8,.045]],{sides:5}),t.push(i.mesh(`robåten`,e)),yield;let f=new He(8),p=O-be(A.x,A.z)+1.3;return f.limb(14674154,[[A.x,O,A.z,.012],[A.x,p,A.z,.012]],{sides:3}),f.limb(15906890,[[A.x,p+.05,A.z,.02],[A.x,p-.08,A.z,.07],[A.x,p-.26,A.z,.02]],{sides:6}),t.push(f.mesh(`Snøres snøre`,e)),t}function un(e,t){return Array.from({length:t},(n,r)=>{let i=r/t*Z,a=oe(e,i)-.08;return me(e,K(i)*a,G(i)*a)})}function*dn(e,t,r){yield;let i=O-Te,a=ue.map(e=>un(e,e.id===`isbad`?28:56)),o=new n(Array.from({length:160},(e,t)=>de(t/160*Z,1,1.5)).map(([e,t])=>new g(e,-t)));for(let e of a)o.holes.push(new d(e.map(([e,t])=>new g(e,-t))));let c=new m(o);yield;let l=[],u=[],f=[],p=c.attributes.position;for(let e=0;e<p.count;e++)l.push(p.getX(e),i,-p.getY(e)),u.push(0,-1,0);f.push(...c.index.array),c.dispose();let _=(e,t,n,r,i)=>{let a=l.length/3;for(let a of[e,t,n,r])l.push(...a),u.push(...i);f.push(a,a+1,a+2,a+1,a+3,a+2)};for(let e of a)e.forEach(([t,n],r)=>{let[a,o]=e[(r+1)%e.length],s=q(a-t,o-n)||1;_([t,i,n],[a,i,o],[t,O,n],[a,O,o],[(o-n)/s,0,(t-a)/s])});let v=I(19);for(let[e,t,n,r]of Ce)for(let a=0;a<4;a++){let o=v()*Z,s=a?.3+.35*v():1,[c,d]=a?[e+K(o)*n*.85,t+G(o)*n*.85]:[e,t],p=a?6:9,m=a?4:7,h=r*s,g=n*(a?.42:.72),_=v()*Z,y=l.length/3;for(let e=0;e<=m;e++)for(let t=0;t<=p;t++){let n=e/m,r=_+t/p*Z,a=g*(1-n)**.8*(1+.9*(1-n)**8)*(1+.16*G(n*17+_)+.13*G(t%p*2.4+_))+.015;l.push(c+K(r)*a+.12*G(n*4+_)*n,i+.02-h*n,d+G(r)*a);let o=J(1,n*4);u.push(K(r)*.97*o,-1+.75*o,G(r)*.97*o),e&&t&&f.push(y+(e-1)*(p+1)+t-1,y+e*(p+1)+t-1,y+(e-1)*(p+1)+t,y+(e-1)*(p+1)+t,y+e*(p+1)+t-1,y+e*(p+1)+t)}}let y=(e,t,n)=>{let r=new ne(e,t);return r.name=n,r},b=(e,t,n)=>{let r=new h;return r.setAttribute(`position`,new s(e,3)),r.setAttribute(`normal`,new s(t,3)),r.setIndex(n),r.computeBoundingSphere(),r};yield;let x=y(b(l,u,f),e,`isen fra undersiden`);yield;let S=[],ee=[],C=[];for(let[e,t]of a.entries()){let n=S.length/3,r=ue[e];S.push(r.x,O-.05,r.z),ee.push(0,-1,0),t.forEach(([e,r],i)=>{S.push(e,O-.05,r),ee.push(0,-1,0),C.push(n,n+1+i,n+1+(i+1)%t.length)})}let te=y(b(S,ee,C),t,`åpent vann fra undersiden`),w=[],T=[],re=[],E=[],D=[...ue.map((e,t)=>({x:e.x,z:e.z,rim:a[t],strong:e.id===`isbad`?1.25:1,warm:+(e.id===`isbad`)})),...[...fe,A].map(({x:e,z:t})=>({x:e,z:t,strong:.9,warm:0,rim:Array.from({length:9},(n,r)=>[e+K(r/9*Z)*.2,t+G(r/9*Z)*.2])}))];for(let{x:e,z:t,rim:n,strong:r,warm:i}of D){let a=j(e,t)-.2,o=n.length<12,s=w.length/3,c=n.length,l=n.map((e,t)=>{let[r,i]=n[(t+c-1)%c],[a,o]=n[(t+1)%c],s=q(a-r,o-i)||1;return[(i-o)/s,(a-r)/s]});for(let u=0;u<=6;u++)for(let d=0;d<=c;d++){let[f,p]=n[d%c],m=u/6,h=1+(o?1.6:.16)*m;w.push(e+(f-e)*h+a*m*.1,O-.06-a*m,t+(p-t)*h+a*m*.07),T.push(l[d%c][0],0,l[d%c][1]),re.push(d/c,m,r,i),u&&d&&E.push(s+(u-1)*(c+1)+d-1,s+(u-1)*(c+1)+d,s+u*(c+1)+d-1,s+(u-1)*(c+1)+d,s+u*(c+1)+d,s+u*(c+1)+d-1)}}let ie=b(w,T,E);ie.setAttribute(`own`,new s(re,4));let ae=y(ie,r,`lyssøylene`);return ae.renderOrder=10,[x,te,ae]}var fn=9,pn=6;function mn(n){let r=new h,i=new D(new Float32Array(162),3).setUsage(c),a=new D(new Float32Array(54),1).setUsage(c);r.setAttribute(`position`,i),r.setAttribute(`size`,a);let o=new t(r,new e({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));o.name=`bobler mot råka`,o.frustumCulled=!1,o.renderOrder=21;let s=Array.from({length:fn},(e,t)=>({left:t*.7,on:!1,trail:[],x:0,y:0,z:0,to:null})),l=O-Te-.07;function u(e,t,n){let r=_e(t.x,t.z),i=Math.atan2(r.z-t.z,r.x-t.x)+(Math.random()-.5)*2.2,a=2.5+8*Math.random();if(e.x=t.x+K(i)*a,e.z=t.z+G(i)*a,e.on=r.far>1.5&&k(e.x,e.z)<-2&&F(e.x,e.z)>.5,e.left=e.on?11+5*Math.random():.6,!e.on)return;let o=O-be(e.x,e.z);e.y=n?l:Y(o+.2,t.y-1-2*Math.random()),e.to=_e(e.x,e.z),e.sizes=Array.from({length:pn},()=>.05+.13*Math.random()**2),e.seed=Math.random()*9,e.trail=[],e.age=0}return{points:o,update(e,t,n){for(let[r,o]of s.entries()){if(o.left-=e,o.left<=0&&u(o,t,!1),o.on){if(o.age+=e,o.y<l)o.y=J(l,o.y+1.5*e);else{let t=o.to.x-o.x,n=o.to.z-o.z,r=q(t,n)||1;o.x+=t/r*1.5*e,o.z+=n/r*1.5*e,F(o.x,o.z)<-.4&&(o.left=J(o.left,.25))}o.trail.unshift([o.x+.12*G(n*3+o.seed),o.y,o.z+.12*K(n*2.6+o.seed)]),o.trail.length>160&&(o.trail.length=160)}for(let t=0;t<pn;t++){let n=o.on?o.trail[J(o.trail.length-1,Math.round(t*.24/Y(e,.008)))]:null,s=r*pn+t;n&&i.setXYZ(s,n[0],n[1],n[2]),a.setX(s,n?o.sizes[t]*J(1,o.age*2)*J(1,o.left*2):0)}}i.needsUpdate=a.needsUpdate=!0}}}var hn=10;function gn(){let e=[0,0,0],t=[1,1,1,1],n=[];for(let[n,r]of[[.55,.75],[1,0]])for(let i=0;i<20;i++){let a=i/20*Z;e.push(K(a)*n*(.5+.16*G(a)),0,G(a)*n*1.15),t.push(1,1,1,r)}for(let e=0;e<20;e++){let t=(e+1)%20;n.push(0,1+t,1+e,1+e,1+t,21+e,1+t,21+t,21+e)}let r=new h;r.setAttribute(`position`,new s(e,3)),r.setAttribute(`color`,new s(t,4)),r.setIndex(n);let a=new i(r,new v({color:270646,vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),hn);a.name=`skygger under isen`,a.frustumCulled=!1,a.count=0,a.userData.noStand=!0,a.raycast=()=>{};let o=new x,c=new y,l=new b(0,1,0),u=new b,d=new b;return{mesh:a,step(e,t){let n=0;for(let r of e){let e=1-T.smoothstep(r.deep??0,2.4,6);n>=hn||!(r.deep>1)||e<.05||q(r.x-t.x,r.z-t.z)>60||k(r.x,r.z)>0||F(r.x,r.z)<.3||a.setMatrixAt(n++,o.compose(u.set(r.x,le,r.z),c.setFromAxisAngle(l,r.ry??0),d.set(e,1,e)))}a.count=n,a.visible=n>0,n&&(a.instanceMatrix.needsUpdate=!0)}}}function _n(e){let t=e.geometry,{color:n,normal:r}=t.attributes;if(t.isInstancedBufferGeometry||(r&&Ae(t),!(n?.array instanceof Float32Array)))return;let i=n.array,a=new Uint16Array(i.length);for(let e=0;e<i.length;e++)a[e]=Math.round(J(1,Y(0,i[e]))*65535);t.setAttribute(`color`,new D(a,n.itemSize,!0))}function*vn(e,{low:t=matchMedia(`(pointer: coarse)`).matches}={}){let n=new p;n.name=`Langvatnet under isen`,n.visible=!1,n.userData.noBatch=!0;let r={time:{value:0},night:{value:0},density:{value:.05},pixels:{value:600},hazeUp:{value:new E},hazeMid:{value:new E},hazeDown:{value:new E},elf:{value:new b(0,-99,0)},lightMap:{value:null},iceMap:{value:null}};r.lightMap.value=yield*Jt(),r.iceMap.value=yield*Xt(t?256:384),yield;let i=wt(r,{low:t});r.rung=i.rung;let a=Ut(r),o=new p;o.name=`under isen`,o.add(qt(r));let s=[...yield*an(a),...yield*on(a),yield*cn(a),yield*Ct(a),...yield*ln(a),...yield*at(r,{COMMON:Vt,HAZED:Ht},t),...yield*dn(Wt(r),Gt(r),Kt(r))];yield,s.push(...yield*dt(r,{COMMON:Vt,HAZED:Ht},t)),o.add(...s);let c=[],l=Me();o.traverse(e=>e.isMesh&&c.push(e));for(let e of c)_n(e),yield*l();let u=mn(r);yield;let d=Le({low:t});yield,o.add(u.points,i.group),o.traverse(e=>{e.castShadow=e.receiveShadow=!1,e.userData.noStand=!0,e.raycast=()=>{},e.matrixAutoUpdate=!1});let f=new g;u.points.onBeforeRender=(e,t,n)=>{let i=e.getRenderTarget();i?f.set(i.width,i.height):e.getDrawingBufferSize(f),r.pixels.value=f.y/2*n.projectionMatrix.elements[5]};let m=gn();n.add(o,d.group,m.mesh),e.add(n);let h=[5813424,2323068,932426].map(e=>new E(e)),_=[2320508,1263196,533562].map(e=>new E(e)),v=[r.hazeUp.value,r.hazeMid.value,r.hazeDown.value],y=new E,x=new b,S=new b(.4,1,.28),ee=0,C=!1,te=0,w=1,ne=[],re=t=>{if(t)for(let t of e.children.flatMap(e=>e.name===`langvatnet`?e.children:[]))t.isInstancedMesh&&ne.push([t,t.layers.mask])&&(t.layers.mask=0);if(!t)for(let[e,t]of ne.splice(0))e.layers.mask=t},D=(e,t)=>It(-Y(0,F(e,t))/11);function ie(e,t,n,a,s,c=!1){let l=t.position,f=c||k(l.x,l.z)>0?-1:O-l.y,p=C;if(Re.under=C=f>0,C!==p&&(C&&(te=t.far),t.far=C?Lt:te,t.updateProjectionMatrix(),e.background=C?y:null,o.visible=C,re(C)),C){let t=D(l.x,l.z);w+=(t-w)*(p?1-It(-s*1.6):1);let o=(1-.62*n)*(1-.28*T.smoothstep(f,3,14));v.forEach((e,t)=>e.copy(_[t]).lerp(h[t],w*.85).multiplyScalar(o)),r.density.value=.036+.008*(1-w),r.night.value=n,y.copy(v[1]),e.fog.color.copy(v[1]),e.fog.density=r.density.value,a&&(a.root.getWorldPosition(r.elf.value).y+=.9),u.update(J(s,.1),r.elf.value,ee),Re.swimmers&&Re.rung.push(...i.step(s,Re.swimmers))}return a?.swimming&&a.diveDepth>.5&&(a.head.getWorldPosition(x),k(x.x,x.z)<0&&d.breathe(`self`,a.head,O-(F(x.x,x.z)>0?Te:0),!!a.hasDivingGear)),d.step(s,t,{under:C,level:O,sight:26,night:n,sun:S,light:C?.06+.8*w:.8}),C}return{group:n,open(){o.visible=!1,Object.assign(Re,{on:Pt,look:ie,step:(e,t)=>(Re.swimmers=e,C?m.mesh.visible=!1:m.step(e,t))})},show(e){n.visible=e,e||(d.stop(),re(!1),Re.under=!1)},update(e){ee+=e,r.time.value=ee},dispose(){Object.assign(Re,{on:null,look:null,step:null,under:!1,swimmers:null}),r.lightMap.value.dispose(),r.iceMap.value.dispose()}}}export{vn as buildLakeUnder};