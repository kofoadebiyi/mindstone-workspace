/* r41: product film section, between the logo band and the features (Kofo, 14 Dec 2026).
   Video and poster are served by mindstone.com from /assets/videos/. */
const FILM={src:'/assets/videos/transformation-engine-launch-film-v2.mp4',poster:'/assets/videos/transformation-engine-launch-film-v2.jpg'};
SEC.FILM=()=>`<section class="zs film" id="film"><div class="in">
 <div class="film-hd"><h2>Meet the Transformation Engine.</h2></div>
 <div class="film-box"><video playsinline preload="none" poster="${FILM.poster}" aria-label="Transformation Engine launch film"><source src="${FILM.src}" type="video/mp4"></video><button class="film-play" type="button" aria-label="Play the Transformation Engine film"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg><span>Play the film</span></button></div>
</div></section>`;
{const i=ORDER.indexOf('BAND');ORDER.splice(i<0?0:i+1,0,'FILM');}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.film-play');if(!b)return;const v=b.parentNode.querySelector('video');v.controls=true;v.preload='auto';b.remove();v.play().catch(()=>{});try{window.posthog&&posthog.capture('engine_film_play',{page:location.pathname})}catch(_){}});
