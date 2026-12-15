/* ===== zz_mock (r39 QC): mocks, chips, layout. Pairs with zz_mock.css. No section copy here. ===== */

/* Layout 2 credibility band: one sentence under 10,000+ (the second one repeated the heading) */
PROOF_COPY.bigCaption='professionals coached by Mindstone';

/* No demo company name anywhere a buyer can see */
ARCH_COPY._.goalK='';ARCH_COPY._.winT='Connected AI tools';

/* Phone carousel: the dots are indicators, not controls; the "1 / 5" counter is hidden in CSS */
{const ZMK_FEAT=SEC.FEAT;SEC.FEAT=()=>ZMK_FEAT().replace('<span class="f7-dt">','<span class="f7-dt" aria-hidden="true">')}

/* How it works, layout 1: all four step screens sit in the stage, under their step; the active one is lit.
   Clicking a screen selects its step, same as the rail. */
{const ZMK_HB=RUN.howB;RUN.howB=r=>{ZMK_HB(r);const I=[...r.querySelectorAll('.how-rail button')];
 r.querySelectorAll('.how-fw').forEach((f,j)=>f.addEventListener('click',()=>I[j]&&I[j].click()))}}

/* Owner step 4: the Back it / Backed toggle is a picture, not a control */
{const ZMK_G=HOW_V.goal;HOW_V.goal=()=>ZMK_G().replace('<button type="button" class="zv-back" tabindex="-1">','<span class="zv-back" aria-hidden="true">').replace(/<\/span><\/button><\/div><\/div>$/,'</span></span></div></div>')}
