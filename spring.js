/* Fjädrande knappar: trycks ihop (93 %) och studsar tillbaka. Gäller alla knappar utom flikarna .wt, som har egen kod. */
(()=>{const SEL='.btn,button:not(.wt),[role="button"],input[type="submit"]',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const st=document.createElement('style');st.textContent=`${SEL.split(',').map(s=>s+':active').join(',')}{transform:scale(.93)!important;transition:transform .12s ease-out!important}`;document.head.appendChild(st);
/* Samma avstånd text-pil överallt, räknat i em från texten: länkpilar .45em, knappar .55em till pilcirkelns kant */
const ds=document.createElement('style');ds.textContent='.btn{gap:.55em!important}.tl .pil,.v2-menu-cta .pil,.own-a .pil{margin-left:.45em!important;font-size:1em!important;width:.85em!important;height:.85em!important}';document.head.appendChild(ds);
if(reduce)return;
document.addEventListener('click',e=>{const b=e.target.closest(SEL);if(!b||b.disabled)return;
b.animate([{transform:'scale(.93)'},{transform:'scale(1.07)',offset:.35},{transform:'scale(.98)',offset:.65},{transform:'scale(1.015)',offset:.85},{transform:'scale(1)'}],{duration:1200,easing:'ease-in-out'})},true);})();
