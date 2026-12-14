// 12월 크리스마스 장식. 2027-01-01 0시부터 자동으로 꺼진다. 장식만 하며 누르기를 가로채지 않는다.
(function(){
 var now=Date.now(); if(now<Date.parse("2026-12-01T00:00:00+09:00")||now>=Date.parse("2027-01-01T00:00:00+09:00")) return;
 var dark=!!document.getElementById("gate"); // 주류 페이지
 var css=document.createElement("style");
 css.textContent=[
  ".xm-lights{display:flex;justify-content:space-between;height:20px;margin:0 -4px 8px;border-top:2px solid #2f6b45;pointer-events:none}",
  ".xm-lights i{width:9px;height:13px;margin-top:1px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--c);box-shadow:0 0 9px 2px var(--c);animation:xmTwinkle 2.4s ease-in-out infinite alternate}",
  ".xm-lights i:nth-child(odd){animation-delay:1.2s;margin-top:5px}",
  "@keyframes xmTwinkle{from{opacity:1}to{opacity:.35}}",
  ".xm-greet{display:block;margin:0 auto 6px;font-size:13px;font-weight:900;letter-spacing:.12em;color:#f6d78b;text-align:center}",
  "header{background:radial-gradient(circle at 18% 30%,#ffffff22 0 2px,transparent 3px),radial-gradient(circle at 82% 55%,#ffffff22 0 2px,transparent 3px),linear-gradient(#8f1026,#0c4a2c)!important;padding-top:6px!important}",
  "#xm-snow{position:fixed;inset:0;pointer-events:none;z-index:6;overflow:hidden}",
  "#xm-snow b{position:absolute;top:-4vh;border-radius:50%;background:#fff;opacity:.8;animation:xmFall linear infinite}",
  dark?"":"#xm-snow b{box-shadow:0 0 0 1px #9db4cc55}",
  "@keyframes xmFall{to{transform:translate3d(var(--dx),110vh,0)}}",
  "@media(prefers-reduced-motion:reduce){#xm-snow{display:none}.xm-lights i{animation:none}}"
 ].join("");
 document.head.appendChild(css);
 var lights=document.createElement("div"); lights.className="xm-lights"; lights.setAttribute("aria-hidden","true");
 var colors=["#ff5a5f","#ffd166","#5ee08a","#6cc5ff"];
 for(var i=0;i<16;i++){var l=document.createElement("i");l.style.setProperty("--c",colors[i%4]);lights.appendChild(l)}
 var greet=document.createElement("span"); greet.className="xm-greet"; greet.textContent="🎄 MERRY CHRISTMAS 🎄";
 var head=document.querySelector("header");
 if(head){head.prepend(lights,greet); greet.style.background="none"}
 else{var t=document.getElementById("title"); if(t)t.before(lights,greet)}
 var snow=document.createElement("div"); snow.id="xm-snow"; snow.setAttribute("aria-hidden","true");
 for(var k=0;k<22;k++){var f=document.createElement("b"),s=3+Math.random()*4,d=9+Math.random()*9;
  f.style.cssText="left:"+Math.random()*100+"%;width:"+s+"px;height:"+s+"px;animation-duration:"+d+"s;animation-delay:-"+Math.random()*d+"s;--dx:"+(Math.random()*60-30)+"px";
  snow.appendChild(f)}
 document.body.appendChild(snow);
})();
