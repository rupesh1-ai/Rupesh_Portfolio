const $=s=>document.querySelector(s),c=$('#c'),x=c.getContext('2d'),me=new Image();me.src='photo.webp';
let W,H,col='#2f8cff',auto=true,n=0;
const B=[...document.querySelectorAll('#sw button')];
function theme(i){col=B[i].style.getPropertyValue('--c');document.documentElement.style.setProperty('--a',col);B.forEach((b,j)=>b.setAttribute('aria-pressed',i==j))}
B.forEach((b,i)=>b.onclick=()=>{auto=false;theme(i)});theme(0);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!still)setInterval(()=>auto&&scrollY<40&&theme(++n%3),2600);
[['Face Recognition Attendance','FR','An attendance app that identifies people by face and records attendance. Built with Python, OpenCV, Streamlit and Pandas.'],['CivicPulse','CP'],['VirtualKey','VK'],['ThockType','TT']].forEach(([t,s,d])=>{const b=document.createElement('button');b.className='p';b.innerHTML=`<i>${s}</i><span>${t}</span>`;b.onclick=()=>{$('#d h4').textContent=t;$('#d p').textContent=d||'See the code and details on my GitHub profile.';$('#d').showModal()};$('#g').append(b)});
let R=1;const rnd=()=>(R=R*16807%2147483647)/2147483647;
const F=[...Array(420)].map(()=>[rnd()*6.283,rnd(),rnd()]),City=[...Array(34)].map(()=>[rnd(),.18+rnd()*.42,rnd()*997|0]);
const cl=v=>Math.max(0,Math.min(1,v)),seg=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
function size(){const d=Math.min(devicePixelRatio,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
function circle(X,Y,r,f){x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=f;x.fill()}
function glow(X,Y,r,a){const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col+a);g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,W,H)}
const bg=()=>{x.fillStyle='#05060a';x.fillRect(0,0,W,H)};
function hero(p){bg();glow(W/2,H*.45,Math.max(W,H)*.55,'bb');
 const z=seg(p,0,.24),s=Math.min(H*.86,W*1.15),X=(W-s)/2,Y=H-s,ex=X+s*.571,ey=Y+s*.316,k=Math.pow(34,z);
 x.save();x.translate(ex+(W/2-ex)*z,ey+(H/2-ey)*z);x.scale(k,k);x.translate(-ex,-ey);
 x.fillStyle='#f4f6fb';x.textAlign='center';let f=W*.2;x.font=`italic 900 ${f}px Archivo,Arial Black`;f*=Math.min(1,W*.92/x.measureText('RUPESH').width);x.font=`italic 900 ${f}px Archivo,Arial Black`;
 x.fillText('RUPESH',W/2,Y+s*.3);x.font=`italic 900 ${f*.28}px Archivo,Arial Black`;x.fillText('K R',W/2,Y+s*.3-f*.85);
 if(me.complete)x.drawImage(me,X,Y,s,s);x.restore()}
function iris(p){bg();const t=seg(p,.19,.37),m=Math.min(W,H),r=m*.4*Math.pow(3,seg(p,.19,.31)),X=W/2,Y=H/2;
 circle(X,Y,r*1.9,'#8a5a44');circle(X,Y,r*1.45,'#e9e4e2');circle(X,Y,r,'#1c0d06');
 F.forEach(([a,u,v])=>{x.strokeStyle=v>.7?col:v>.35?'#8a4f22':'#4a2710';x.lineWidth=r*.008*(1+v);x.beginPath();const i=r*(.28+u*.2),o=r*(.55+v*.42);x.moveTo(X+Math.cos(a)*i,Y+Math.sin(a)*i);x.lineTo(X+Math.cos(a+(u-.5)*.16)*o,Y+Math.sin(a+(u-.5)*.16)*o);x.stroke()});
 circle(X,Y,r*.3+Math.hypot(W,H)*seg(t,.45,1),'#000');if(t<.55)circle(X+r*.22,Y-r*.2,r*.07,'#fffc')}
function tunnel(p){bg();const t=seg(p,.35,.49),X=W/2,Y=H/2,M=Math.hypot(W,H)/2;glow(X,Y,M*.6,'55');
 for(let i=0;i<9;i++){const d=(i/9+t*2)%1,r=M*d*d*1.3;for(let j=0;j<40;j++){const a=j/40*6.283+i*.3+t*2;x.strokeStyle=j%3?col:'#fff';x.globalAlpha=d;x.lineWidth=1+d*d*12;x.beginPath();x.moveTo(X+Math.cos(a)*r,Y+Math.sin(a)*r);x.lineTo(X+Math.cos(a)*r*1.18,Y+Math.sin(a)*r*1.18);x.stroke()}}x.globalAlpha=1}
function city(){bg();glow(W*.7,H*.7,W*.6,'66');City.forEach(([u,h,s],i)=>{const w=W/17,X=(i%17)*w+u*20-10,y=H*(1-h*(i<17?1.25:.8));x.fillStyle=i<17?'#0b1020':'#111827';x.fillRect(X,y,w*.85,H);x.fillStyle=s%3?'#ffd98a99':col;for(let j=0;j<60;j++)if((j*s+j)%7<2)x.fillRect(X+5+(j%4)*w*.19,y+8+(j/4|0)*16,3,5)})}
function hoodiePath(){const q=new Path2D();q.moveTo(-22,8);q.bezierCurveTo(-55,12,-78,22,-86,48);q.lineTo(-112,190);q.quadraticCurveTo(-98,204,-80,196);q.lineTo(-62,104);q.lineTo(-66,232);q.quadraticCurveTo(0,250,66,232);q.lineTo(62,104);q.lineTo(80,196);q.quadraticCurveTo(98,204,112,190);q.lineTo(86,48);q.bezierCurveTo(78,22,55,12,22,8);q.quadraticCurveTo(0,30,-22,8);return q}
const HP=hoodiePath();
function hoodie(print,sw){x.save();x.fillStyle=col;x.fill(HP);const g=x.createLinearGradient(-112,0,112,0);[[0,'#000c'],[.22,'#0003'],[.38,'#0009'],[.5,'#fff2'],[.64,'#0008'],[.8,'#0002'],[1,'#000d']].forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fill(HP);
 x.strokeStyle='#0009';x.lineWidth=3;x.stroke(HP);x.beginPath();x.ellipse(0,14,30,15,0,0,7);x.fillStyle='#070a12';x.fill();x.fillStyle='#000a';x.fillRect(-64,222,128,10);
 if(print&&me.complete){x.save();x.beginPath();x.ellipse(0,138,52,70,0,0,7);x.clip();const k=me.width;x.fillStyle='#0b1020';x.fill();glowDot(0,120,75);x.drawImage(me,k*.22,0,k*.56,k*.754,-52,68,104,140);x.restore();x.strokeStyle='#fffc';x.lineWidth=2.5;x.beginPath();x.ellipse(0,138,52,70,0,0,7);x.stroke()}
 x.beginPath();x.moveTo(-34,8);x.bezierCurveTo(-48,50,-22,66,0,68);x.bezierCurveTo(22,66,48,50,34,8);x.quadraticCurveTo(0,34,-34,8);x.fillStyle=col;x.fill();x.fillStyle='#0005';x.fill();x.strokeStyle='#000a';x.lineWidth=2.5;x.stroke();
 if(sw){x.strokeStyle='#cbd5e1';x.lineWidth=3;x.beginPath();x.moveTo(-50,18);x.lineTo(0,-6);x.lineTo(50,18);x.moveTo(0,-6);x.quadraticCurveTo(0,-30,12,-28);x.stroke()}x.restore()}
function glowDot(X,Y,r){const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#fffa');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)}
function room(p){city();const t=seg(p,.48,.66),z=seg(p,.64,.75),u=Math.min(H/520,W/380),now=still?0:performance.now()/1000;
 const items=[];for(let i=0;i<14;i++){const a=i/14*6.283+(1-t)*3.6,d=Math.cos(a);items.push([d,Math.sin(a),i])}
 items.sort((m,n)=>m[0]-n[0]);const top=H*.5-150*u,R=Math.min(W*.6,520*u);
 x.strokeStyle='#cbd5e1';x.lineWidth=4;x.beginPath();x.ellipse(W/2,top-8,R,34*u,0,0,7);x.stroke();
 for(const [d,s,i] of items){const hero=i==0,k=u*(.55+.35*(d+1)/2)*(hero?1+.35*t+z*z*3.2:1);
  x.save();x.globalAlpha=hero?1:(.35+.65*(d+1)/2)*(1-z);x.translate(W/2+s*R*(hero?1-z:1),top+d*34*u+(hero?z*(H*.5-top-125*k):0));x.rotate(Math.sin(now*1.6+i)*.025*(1-z));
  x.scale(k*(hero?1:.45+.55*Math.abs(d)),k);hoodie(hero,true);x.restore()}}
function final(p){city();const t=seg(p,.75,.86),u=Math.min(H/440,W/300),k=u*(1.9-.9*t),X=W>700?W*.6:W/2,cx=W/2+(X-W/2)*t;
 x.strokeStyle='#f97316';x.lineWidth=3;const tx=W*.84,by=H*.86;x.beginPath();x.moveTo(tx-45,by);x.quadraticCurveTo(tx-8,H*.55,tx,H*.2);x.quadraticCurveTo(tx+8,H*.55,tx+45,by);for(let j=1;j<9;j++){const y=by-j*H*.07,w=45*Math.pow(1-j/10,2)+3;x.moveTo(tx-w,y);x.lineTo(tx+w,y)}x.stroke();
 x.save();x.translate(cx,H-245*k);x.scale(k,k);
 x.fillStyle='#8d5a3d';x.fillRect(-19,-30,38,48);circle(-35,-48,8,'#8d5a3d');circle(35,-48,8,'#8d5a3d');
 x.fillStyle='#0c0a0a';x.beginPath();x.moveTo(-34,-30);x.bezierCurveTo(-52,-108,30,-122,42,-78);x.bezierCurveTo(46,-52,36,-34,27,-18);x.quadraticCurveTo(0,-6,-27,-18);x.fill();
 hoodie(true);x.restore();
 x.fillStyle='#05060acc';x.fillRect(0,H*.9,W,H*.1);x.strokeStyle='#ffffff55';x.lineWidth=2;x.beginPath();x.moveTo(0,H*.9);x.lineTo(W,H*.9);x.stroke()}

const CAP=[[.07,.2,'Look closer'],[.22,.35,'See how I think'],[.37,.47,'Loading Python, AI, data'],[.52,.66,'One developer, many builds'],[.67,.74,'This one is me']];
function caption(p){const e=$('#cap'),c=CAP.find(c=>p>c[0]&&p<c[1]);if(!c){e.style.opacity=0;return}const t=(p-c[0])/(c[1]-c[0]);if(e.textContent!=c[2])e.textContent=c[2];e.style.opacity=Math.min(1,t*5,(1-t)*5);e.style.transform=`translateX(${(.5-t)*30}vw)`}
function frame(){const tr=$('#track'),p=cl(scrollY/(tr.offsetHeight-H));
 if(tr.getBoundingClientRect().bottom>0){
  const L=[[0,hero],[.19,iris],[.36,tunnel],[.48,room],[.75,final]];let i=L.length-1;while(p<L[i][0])i--;
  L[i][1](p);caption(p);
  if(i&&p<L[i][0]+.035){const a=1-(p-L[i][0])/.035;x.save();x.globalAlpha=a;x.fillStyle='#000';x.fillRect(0,0,W,H);x.restore()}
  const o=1-seg(p,0,.07);for(const id of ['#role','#hint','#sw']){$(id).style.opacity=o;$(id).style.visibility=o?'':'hidden'}
  $('#end').style.opacity=seg(p,.82,.9)}
 requestAnimationFrame(frame)}
frame();
document.querySelectorAll('.mq div').forEach((e,i)=>e.textContent=(i?'Face recognition  ✦  CivicPulse  ✦  VirtualKey  ✦  ThockType  ✦  ':'Python Developer  ✦  AI and Data Science  ✦  Computer Vision  ✦  ').repeat(6));
const S=['Python','SQL','C','HTML','CSS','JavaScript','OpenCV','Streamlit','Pandas','Git','GitHub','Linux','VS Code','AI','Data Analytics','Problem Solving'],G=$('#globe'),E=S.map(s=>{const b=document.createElement('b');b.textContent=s;G.append(b);return b});
let ang=0,drag=null;G.onpointerdown=e=>drag=e.clientX;addEventListener('pointerup',()=>drag=null);addEventListener('pointermove',e=>{if(drag!==null){ang+=(e.clientX-drag)*.008;drag=e.clientX}});
(function spin(){if(!still&&drag===null)ang+=.006;const R=Math.min(G.clientWidth*.36,170);E.forEach((e,i)=>{const y=1-2*(i+.5)/S.length,r=Math.sqrt(1-y*y),a=i*2.4+ang,z=Math.sin(a)*r,k=.6+(z+1)*.3;e.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*r*R}px,${y*R}px) scale(${k})`;e.style.opacity=.25+(z+1)*.37;e.style.color=z>.4?col:''});requestAnimationFrame(spin)})();
document.querySelectorAll('.p').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`perspective(600px) rotateY(${((e.clientX-r.left)/r.width-.5)*18}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*18}deg)`};b.onpointerleave=()=>b.style.transform=''});

// dancing letters
function split(el){let i=0;(function walk(n){[...n.childNodes].forEach(c=>{if(c.nodeType==1)return walk(c);if(c.nodeType!=3||!c.data.trim())return;const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const s=document.createElement('span');s.className='w';for(const ch of w){const l=document.createElement('span');l.className='l';l.style.setProperty('--i',i++);l.textContent=ch;s.append(l)}f.append(s)});c.replaceWith(f)})})(el)}
const T='main h3, main p, main dt, main dd, main .big a, .p>span, #end h2, #end p, #who h2, #rail b, #rail small';
document.querySelectorAll(T).forEach(split);
function sing(e){const b=e.target.closest&&e.target.closest(T+', #cap');if(!b||b.classList.contains('sing'))return;b.classList.add('sing');setTimeout(()=>b.classList.remove('sing'),1200)}
addEventListener('click',sing);
new MutationObserver(()=>{const e=$('#cap');if(!e.querySelector('.l'))split(e)}).observe($('#cap'),{childList:true});
// who's watching
$('#face').src=me.src;
const sec=[...document.querySelectorAll('main>section')];// globe, work, about, experience, skills, achievements, contact
const ORD=[[2,0,1,3,4,5,6],[3,5,4,6],[1,4,6],[0,5,6]],N=['Rupesh','Recruiter','Developer','Creative'];
function watch(k,go){sec.forEach((s,i)=>{const o=ORD[k].indexOf(i);s.hidden=o<0;s.style.order=o});document.querySelectorAll('.mq').forEach(m=>m.hidden=k>0);$('#rest').hidden=false;$('#now').hidden=false;$('#now').textContent=N[k]+' is watching · change';document.querySelectorAll('#rail button').forEach((b,j)=>b.setAttribute('aria-pressed',j==k));if(go)$(go).scrollIntoView()}
document.querySelectorAll('#rail button').forEach(b=>b.onclick=()=>watch(+b.dataset.k,'#rest'));
$('#now').onclick=()=>$('#who').scrollIntoView();
document.querySelectorAll('nav a').forEach(a=>a.onclick=e=>{e.preventDefault();const t=$(a.getAttribute('href'));if($('#rest').hidden||t.hidden)watch(0);$(a.getAttribute('href')).scrollIntoView()});
// intro
(function(){const I=$('#intro'),Wd=$('#word'),D=$('#dot'),Br=$('#bar'),root=document.documentElement;history.scrollRestoration='manual';scrollTo(0,0);
if(still){I.remove();return}root.style.overflow='hidden';const tm=[];
const end=()=>{tm.forEach(clearTimeout);I.style.opacity=0;root.style.overflow='';setTimeout(()=>I.remove(),600)};I.onclick=end;
const at=(t,f)=>tm.push(setTimeout(f,t)),go=(e,k,o)=>e.animate(k,{fill:'forwards',easing:'cubic-bezier(.3,1.4,.5,1)',...o});
function write(w){Wd.textContent='';[...w].forEach((ch,i)=>{const s=document.createElement('span');s.textContent=ch;Wd.append(s)});[...Wd.children].forEach((s,i)=>{const r=s.getBoundingClientRect();go(s,[{opacity:0,transform:`translate(${innerWidth/2-r.x-r.width/2}px,${innerHeight*.12}px) rotate(${i%2?120:-120}deg) scale(.3)`},{opacity:1,transform:'none'}],{duration:550,delay:i*110})})}
go(D,[{opacity:0,transform:'translateY(0)'},{opacity:1,transform:'translateY(-90px)',offset:.35},{opacity:1,transform:'scale(1.5,.6)',offset:.65},{opacity:1,transform:'translateY(-30px)',offset:.82},{opacity:1,transform:'none'}],{duration:1000,easing:'ease-in-out'});
at(900,()=>go(Br,[{opacity:1,transform:'translateY(-60vh)'},{opacity:1,transform:'none'}],{duration:450}));
at(1400,()=>{go(Br,[{opacity:1,transform:'rotate(0)'},{opacity:1,transform:'rotate(-75deg)'},{opacity:1,transform:'rotate(65deg)'},{opacity:0,transform:'rotate(0)'}],{duration:1100});write('K\u00a0R\u00a0RUPESH')});
at(3300,()=>{D.animate([{opacity:1},{opacity:0}],{fill:'forwards',duration:200});write('PORTFOLIO')});
at(5000,()=>go($('#noise'),[{opacity:0},{opacity:.6},{opacity:0}],{duration:800,easing:'linear'}));
at(5600,end)})();
