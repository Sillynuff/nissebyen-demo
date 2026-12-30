import{o as e}from"./dom-C_rCqQUr.js";import{n as t}from"./illustrations-CXV5koAk.js";import{_n as n,_t as r,ln as i}from"./audio-Cia2Ukcb.js";import{t as a}from"./december-BCcC7yk8.js";var o=`<svg class="gift-bands" viewBox="0 0 78 100">
<defs>
  <linearGradient id="gift-v"><stop stop-color="#99611f"/><stop offset=".1" stop-color="#d79b45"/><stop offset=".4" stop-color="#ffe9b1"/><stop offset=".6" stop-color="#f2ca7c"/><stop offset=".9" stop-color="#c98a37"/><stop offset="1" stop-color="#8d571c"/></linearGradient>
  <linearGradient id="gift-h" x2="0" y2="1" href="#gift-v"/>
  <linearGradient id="gift-round"><stop stop-color="#2a0509" stop-opacity=".7"/><stop offset=".05" stop-color="#2a0509" stop-opacity=".25"/><stop offset=".075" stop-color="#2a0509" stop-opacity=".6"/><stop offset=".1" stop-color="#2a0509" stop-opacity="0"/><stop offset=".95" stop-color="#2a0509" stop-opacity="0"/><stop offset="1" stop-color="#2a0509" stop-opacity=".6"/></linearGradient>
  <linearGradient id="gift-over" x2="0" y2="1"><stop stop-color="#2a0509" stop-opacity=".6"/><stop offset=".04" stop-color="#2a0509" stop-opacity="0"/><stop offset=".96" stop-color="#2a0509" stop-opacity="0"/><stop offset="1" stop-color="#2a0509" stop-opacity=".65"/></linearGradient>
  <linearGradient id="gift-loop" x1=".1" y1="0" x2=".6" y2="1"><stop stop-color="#fff0c4"/><stop offset=".35" stop-color="#f4cd80"/><stop offset=".75" stop-color="#cf9140"/><stop offset="1" stop-color="#96601f"/></linearGradient>
  <linearGradient id="gift-back" x2="1" y2=".4"><stop stop-color="#b87a30"/><stop offset="1" stop-color="#5d3410"/></linearGradient>
  <linearGradient id="gift-tail" x2=".3" y2="1"><stop stop-color="#94591c"/><stop offset=".35" stop-color="#e8b762"/><stop offset=".7" stop-color="#ffe4a4"/><stop offset="1" stop-color="#cc8f3e"/></linearGradient>
  <radialGradient id="gift-knot" cx=".4" cy=".3" r=".8"><stop stop-color="#fff3cf"/><stop offset=".45" stop-color="#efc170"/><stop offset="1" stop-color="#94591c"/></radialGradient>
</defs>
  <g class="gift-ribbon gift-ribbon--across">
    <rect y="9.1" width="78" height="7.6" fill="#1c0307" opacity=".35"/><rect y="8.5" width="78" height="7" fill="url(#gift-h)"/>
    <path d="M0 9.3H78M0 14.7H78" stroke="#8d571c" stroke-width=".22" stroke-dasharray=".9 .6"/><rect y="8.5" width="78" height="7" fill="url(#gift-round)"/>
  </g>
  <g class="gift-ribbon gift-ribbon--down">
    <rect x="64.3" width="7.8" height="100" fill="#1c0307" opacity=".35"/><rect x="64.5" width="7" height="100" fill="url(#gift-v)"/>
    <path d="M65.3 0V100M70.7 0V100" stroke="#8d571c" stroke-width=".22" stroke-dasharray=".9 .6"/><rect x="64.5" width="7" height="100" fill="url(#gift-over)"/>
  </g></svg>`,s=`
  <path d="M1 .6C-5-9.5-16-13.6-19.6-8.4-22.6-3.4-13 4.2 1 1.6Z" fill="url(#gift-loop)"/>
  <path d="M-5-2.4C-9.4-7.6-15.4-9.9-17.2-7.2-18.4-4.3-12.6-.6-5-2.4Z" fill="url(#gift-back)"/>
  <path d="M-5-2.4C-9.4-7.6-15.4-9.9-17.2-7.2" fill="none" stroke="#fff3cf" stroke-width=".35" opacity=".8"/>
  <path d="M-1.6-1.4Q-5-3.4-7.4-7.2M-1.6.6Q-6 1.4-10.6.4" fill="none" stroke="#8d571c" stroke-width=".4" stroke-linecap="round" opacity=".7"/>`,c=`
  <path d="M-1.6.8C-3.4 7-6.6 12.6-7.4 23.4L-3.9 21-1 24.4C-1 15.4 1.9 9 2.6 1.6Z" fill="url(#gift-tail)"/>
  <path d="M-.2 3.4C-1.4 9-3.4 13-3.9 19.4" fill="none" stroke="#8d571c" stroke-width=".35" opacity=".5"/>`,l=`<svg class="gift-bow" viewBox="-24 -16 48 42">
  <g>${c}</g><g transform="scale(-1 1) rotate(9)">${c}</g>
  <g>${s}</g><g transform="scale(-1 1) rotate(5)">${s}</g>
  <path d="M-2.9-2.2C-1.6-3.5 1.6-3.5 2.9-2.2 3.7-.6 3.7 1.6 2.9 3 1.5 4.1-1.5 4.1-2.9 3-3.7 1.6-3.7-.6-2.9-2.2Z" fill="url(#gift-knot)"/>
  <path d="M-1.3-2.7Q-.5.4-1.2 3.4M1.2-2.8Q.5.2 1.3 3.3" fill="none" stroke="#8d571c" stroke-width=".35" opacity=".6"/></svg>`,u=e=>{let t=document.createElement(`template`);return t.innerHTML=e,t.content.firstChild};function d(s){let c=matchMedia(`(prefers-reduced-motion: reduce)`).matches,d=!1,f=()=>{d||(d=!0,r(()=>{n(),i(.76)}),p.classList.add(`is-open`),setTimeout(()=>p.isConnected&&s.open(`album`,{december:!0}),c?0:900))},p=e(`div`,{class:`gift-stage`,"aria-hidden":`true`,onclick:f},e(`div`,{class:`gift-book`},e(`span`,{class:`gift-book__title`},`My December`),e(`span`,{class:`gift-book__picture`},e(`img`,{src:a+`#cover`,alt:``})),e(`span`,{class:`gift-book__name`},s.state.me.name),u(o),u(l)),e(`span`,{class:`gift-tag`},`To `+s.state.me.name,e(`br`),`From all of us in Nisseville`));return[p,e(`h2`,{class:`gift-title`},`A present for you`),e(`p`,{class:`gift-text`},`We’ve gathered your trail through December in a book of its own, with photos, catches and moments. Watch it as a film, or turn the pages yourself.`),e(`div`,{class:`gift-actions`},e(`button`,{type:`button`,class:`btn btn--primary gift-open`,onclick:f},t(`🎁 Open the present`)),e(`button`,{type:`button`,class:`gift-later`,onclick:()=>s.close()},`I’ll open it later`)),e(`p`,{class:`gift-note`},`The book is waiting for you at the top of the Photo Album.`)]}export{d as decemberGift};