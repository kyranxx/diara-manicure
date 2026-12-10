import Script from "next/script"

// Winter snowfall overlay. Seasonal (1 Dec – end of Feb), off for prefers-reduced-motion,
// starts after the page is idle (lazyOnload), ~30 fps, pauses in hidden tabs, ignores clicks.
// z-index 90: above the navbar (50) and mobile booking bar (40), below the lightbox (100) and cookie banner (9999).
const snowfallScript = `(()=>{var m=new Date().getMonth();if(m>1&&m<11||document.getElementById("diara-snow")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var c=document.createElement("canvas"),x=c.getContext("2d"),s=document.createElement("canvas"),g=s.getContext("2d"),R=Math.min(devicePixelRatio||1,1.5),f=[],W,H,l=0,q=0;
if(!x||!g)return;s.width=s.height=32;var k=g.createRadialGradient(16,16,0,16,16,16);
k.addColorStop(0,"#fff");k.addColorStop(.2,"#f7f9fd");k.addColorStop(.5,"rgba(198,212,234,.9)");k.addColorStop(1,"rgba(170,188,216,0)");g.fillStyle=k;g.fillRect(0,0,32,32);
c.id="diara-snow";c.setAttribute("aria-hidden","true");c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90;opacity:0;transition:opacity 2s";
function n(t){return{x:Math.random()*W,y:t?Math.random()*H:-12,r:3+Math.random()*5,v:.35+Math.random()*.55,a:Math.random()*7,w:.5+Math.random(),o:.6+Math.random()*.4}}
function z(){W=innerWidth;H=innerHeight;c.width=W*R;c.height=H*R;x.setTransform(R,0,0,R,0,0);var N=W<768?25:50;while(f.length<N)f.push(n(1));f.length=N}
function d(t){q=requestAnimationFrame(d);var e=t-l;if(e<30)return;e=Math.min(e,100)/16.7;l=t;x.clearRect(0,0,W,H);
for(var i=0,p;p=f[i];i++){p.y+=p.v*e*(.6+p.r*.1);p.a+=.012*e*p.w;p.x+=Math.sin(p.a)*.4*e;
if(p.y>H+12)f[i]=n(0);else if(p.x>W+12)p.x=-12;else if(p.x<-12)p.x=W+12;x.globalAlpha=p.o;x.drawImage(s,p.x-p.r,p.y-p.r,p.r*2,p.r*2)}}
z();document.body.appendChild(c);requestAnimationFrame(function(){c.style.opacity="1"});addEventListener("resize",z);
document.addEventListener("visibilitychange",function(){cancelAnimationFrame(q);if(!document.hidden)q=requestAnimationFrame(d)});q=requestAnimationFrame(d)})()`

export function SnowfallScript() {
  return <Script id="snowfall-runtime" strategy="lazyOnload" dangerouslySetInnerHTML={{ __html: snowfallScript }} />
}
