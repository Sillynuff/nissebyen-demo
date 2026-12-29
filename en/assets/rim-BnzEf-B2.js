import{T as e}from"./three-DAiSMgNy.js";var t={color:{value:new e(12047103)},strength:{value:.35},lift:{value:0}};function n(e){return e.onBeforeCompile=e=>{e.uniforms.uRimColor=t.color,e.uniforms.uRimStrength=t.strength,e.uniforms.uRimLift=t.lift,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRimColor;
uniform float uRimStrength;
uniform float uRimLift;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {
          float rimF = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
          totalEmissiveRadiance += uRimColor * pow(rimF, 4.0) * uRimStrength + diffuseColor.rgb * uRimLift;
        }`)},e.customProgramCacheKey=()=>`rim`,e}function r(n){t.strength.value=.1+.12*n,t.lift.value=.14*n,t.color.value.lerpColors(new e(16773852),new e(10470143),n)}export{t as n,r,n as t};