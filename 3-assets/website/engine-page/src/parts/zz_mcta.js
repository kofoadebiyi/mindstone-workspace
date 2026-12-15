/* mobile: sign-up bar while the hero and close are out of view */
addEventListener('scroll',()=>{let b=document.querySelector('.mcta');
 if(!b){b=document.createElement('a');b.className='mcta';b.href='#';b.textContent='Register for a free trial';document.body.appendChild(b)}
 const h=document.querySelector('.hero'),c=document.querySelector('.closer2'),H=innerHeight;
 const off=x=>!x||(()=>{const r=x.getBoundingClientRect();return r.bottom<0||r.top>H})();
 b.classList.toggle('on',off(h)&&off(c))},{passive:true});
