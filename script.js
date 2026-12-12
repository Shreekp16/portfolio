// Portfolio interactions: typewriter, scroll reveal, count-up, tilt, sidebar menu, modals.
(function(){
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var roles=["Data Science","Machine Learning","Python","SQL","Data Analytics","Problem Solving"],tw=document.getElementById("tw"),ri=0,ci=0,del=false;
function type(){var w=roles[ri];if(rm){tw.textContent=w;return}
ci+=del?-1:1;tw.textContent=w.slice(0,ci);var t=del?45:90;
if(!del&&ci===w.length){del=true;t=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=300}
setTimeout(type,t)}
type();
var bar=document.getElementById("bar"),nav=document.getElementById("nav"),top=document.getElementById("top");
var links=[].slice.call(document.querySelectorAll(".links a[href^='#']:not(.btn)")),secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
function sc(){var h=document.documentElement,y=window.scrollY,m=h.scrollHeight-innerHeight;
bar.style.width=(m>0?y/m*100:0)+"%";nav.classList.toggle("s",y>30);top.classList.toggle("v",y>500);
var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
links.forEach(function(a,i){a.classList.toggle("on",i===cur)})}
addEventListener("scroll",sc,{passive:true});sc();
var mb=document.getElementById("mb"),lk=document.querySelector(".links"),ov=document.getElementById("ov"),lb=document.getElementById("lb");function sb(o){lk.classList.toggle("open",o);ov.classList.toggle("show",o);document.body.style.overflow=o?"hidden":""}mb.onclick=function(){sb(true)};ov.onclick=document.getElementById("cl").onclick=function(){sb(false)};[].forEach.call(lk.querySelectorAll("a"),function(a){a.addEventListener("click",function(){sb(false)})});document.getElementById("ava").onclick=function(){lb.classList.add("show")};lb.onclick=function(){lb.classList.remove("show")};addEventListener("keydown",function(e){if(e.key==="Escape"){lb.classList.remove("show");sb(false)}});
top.onclick=function(){scrollTo({top:0,behavior:"smooth"})};
function count(el){var n=+el.dataset.n,s=null;if(rm){el.textContent=n+"+";return}
(function f(t){if(!s)s=t;var p=Math.min((t-s)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p===1?"+":"");if(p<1)requestAnimationFrame(f)})(performance.now())}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
var t=e.target;setTimeout(function(){t.classList.add("in")},t.dataset.d||0);
[].forEach.call(t.querySelectorAll("[data-n]"),count);io.unobserve(t)})},{threshold:.15});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){var t=e.target;
if(e.isIntersecting&&e.intersectionRatio>=.15){clearTimeout(t._t);t._t=setTimeout(function(){t.classList.add("in")},+t.dataset.d||0)}
else if(!e.isIntersecting){clearTimeout(t._t);t.classList.remove("in")}})},{threshold:[0,.15]});
[].forEach.call(document.querySelectorAll(".rv"),function(el,i){el.dataset.d=(i%4)*90;if(el.matches(".proj,.card,.ct")){if(el.matches(".proj,.ct"))el.dataset.d=0;io2.observe(el)}else io.observe(el)});
if(!rm&&matchMedia("(hover:hover)").matches){
[].forEach.call(document.querySelectorAll(".tilt"),function(el){
el.addEventListener("mousemove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
el.style.transform="perspective(800px) rotateY("+x*10+"deg) rotateX("+-y*10+"deg) translateY(-4px)"});
el.addEventListener("mouseleave",function(){el.style.transform=""})})}
var mo=null;function om(id){var m=document.getElementById(id);if(!m)return;var f=m.querySelector("iframe");if(f&&!f.getAttribute("src"))f.setAttribute("src",f.dataset.src);m.classList.add("show");document.body.style.overflow="hidden";mo=m}
function cm(){if(mo){mo.classList.remove("show");mo=null;document.body.style.overflow=""}}
[].forEach.call(document.querySelectorAll("[data-open]"),function(a){a.addEventListener("click",function(e){e.preventDefault();sb(false);om(a.dataset.open)})});
[].forEach.call(document.querySelectorAll(".modal"),function(m){m.addEventListener("click",function(e){if(e.target===m||e.target.hasAttribute("data-close"))cm()})});
addEventListener("keydown",function(e){if(e.key==="Escape")cm()});
})();
