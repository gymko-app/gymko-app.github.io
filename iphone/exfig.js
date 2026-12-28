/* Gymko · figure animate degli esercizi (terza stesura).
   ANGOLI nel piano della figura: 0 = verso il basso, 90 = avanti (destra), 180 = in alto, -90 = indietro.
   Regola anatomica unica: l'avambraccio ruota solo in avanti rispetto all'omero (flessione del gomito ≥ 0),
   la gamba solo indietro rispetto alla coscia (flessione del ginocchio ≤ 0). La cinematica inversa sceglie sempre
   la soluzione che la rispetta; test/figcheck.js controlla tutti i fotogrammi di tutti gli schemi.
   Braccio: [omero, avambraccio, lung. omero, lung. avambraccio, polso]  (angoli assoluti; le lunghezze < 1 sono scorci)
            {p:[x,y]} mano in un punto fisso · {w:[omero, avambraccio]} angoli rispetto al busto · {hd:1} mano alla testa
   Gamba:   [coscia, gamba] oppure {p:[x,y]} caviglia in un punto fisso.
   Viste: S di lato · F di fronte · E panca vista dalla testa. */
(function(){
var TO=34,UA=17,FA=16,TH=23,SH=23,R=Math.PI/180;
function n1(v){return Math.round(v*10)/10}
function dv(a,l){return [Math.sin(a*R)*l,Math.cos(a*R)*l]}
function ez(u){return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2}
/* sg=-1 braccio, +1 gamba: segno del prodotto vettoriale fra i due segmenti */
function ik(ax,ay,bx,by,l1,l2,sg){var dx=bx-ax,dy=by-ay,d=Math.sqrt(dx*dx+dy*dy)||.01,m=l1+l2-.05;if(d>m){dx*=m/d;dy*=m/d;d=m;bx=ax+dx;by=ay+dy}var mn=Math.abs(l1-l2)+3;if(d<mn){dx*=mn/d;dy*=mn/d;d=mn;bx=ax+dx;by=ay+dy}
  var a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a)),ex=ax+dx*a/d-dy*h/d,ey=ay+dy*a/d+dx*h/d,c=(ex-ax)*(by-ey)-(ey-ay)*(bx-ex);
  if(c*sg<0){ex=ax+dx*a/d+dy*h/d;ey=ay+dy*a/d-dx*h/d}return [ex,ey,bx,by]}
var F0={p:[80,104]},HANG=[0,3],BK={w:[-55,106]},RK={w:[38,196]},FQ={w:[84,238]},GB={w:[12,150]},HIP=[-35,58],CROSS={w:[28,140]},FWD=[84,88],HD={hd:1};
function std(x,y,t,a,o){var q={h:[x,y],t:t,a:a,l:F0};for(var k in (o||{}))q[k]=o[k];return q}
/* corpo teso (piegamenti, rematore inverso): caviglia fissa, mano fissa, distanza spalla-mano data */
function line80(A,H,d,sgn){var best=null,be=1e9;for(var i=-250;i<=900;i++){var a=(sgn>0?i/10:180-i/10)*R,sx=A[0]+80*Math.cos(a),sy=A[1]-80*Math.sin(a),e=Math.abs(Math.sqrt(Math.pow(sx-H[0],2)+Math.pow(sy-H[1],2))-d)+(sy>100?50:0);if(e<be-1e-6){be=e;best=a}if(sgn<0&&e<.3)break}
  var c=Math.cos(best),s=Math.sin(best);return {h:[A[0]+45.500*c,A[1]-45.500*s],t:sgn>0?90-best/R:-(best/R-90)-0,a:{p:H},l:{p:A}}}
/* ---- arredi: linee del telaio, imbottiture ---- */
function ln(d){return '<path class="fx" d="'+d+'"/>'}
function pad(x1,y1,x2,y2,w){return '<path class="pdo" stroke-width="'+(w||5)+'" d="M'+n1(x1)+' '+n1(y1)+'L'+n1(x2)+' '+n1(y2)+'"/><path class="pdi" stroke-width="'+((w||5)-2.6)+'" d="M'+n1(x1)+' '+n1(y1)+'L'+n1(x2)+' '+n1(y2)+'"/>'}
function stack(x,y,h){return '<rect class="eq" x="'+x+'" y="'+y+'" width="15" height="'+(h||34)+'" rx="2"/>'+ln('M'+(x+3)+' '+(y+8)+'h9M'+(x+3)+' '+(y+15)+'h9M'+(x+3)+' '+(y+22)+'h9')+ln('M'+(x+7.5)+' '+y+'V'+(y-14))}
/* panca con lo schienale a deg gradi reali: 0 piana, positivi inclinata, negativi declinata */
function bench(deg,noleg,raise){var hx=88,hy=78-(raise||0),t=-(90-deg),ux=Math.sin(t*R),uy=-Math.cos(t*R),bx=Math.cos(t*R)*-1,by=-Math.sin(t*R);/* b = verso il dorso */
  var o=9,x0=hx+bx*o,y0=hy+by*o,x1=x0+ux*47,y1=y0+uy*47,s='',f=106;
  if(deg>60){x1=x0+ux*40;y1=y0+uy*40}
  s+=ln('M'+n1(x0+ux*16)+' '+n1(y0+uy*16)+'V'+f+'M'+n1(hx+12)+' '+n1(hy+9)+'V'+f+'M'+n1(x0+ux*16-7)+' '+f+'h14M'+n1(hx+5)+' '+f+'h14');
  if(Math.abs(deg)>3&&deg<85)s+=deg>0?pad(hx-6,hy+9,hx+19,hy+7):pad(x0,y0,hx+17,hy+11);
  s+=pad(x0+(deg===0?26:0),y0,x1,y1);
  if(deg!==0){var r=17,vx=x0-1,vy=y0+1,a0=180,a1=180-deg,p=function(a,q){return n1(vx+Math.cos(a*R)*q)+' '+n1(vy-Math.sin(a*R)*q)};
    s+='<path class="arc" d="M'+p(a0,r+9)+'L'+n1(vx)+' '+n1(vy)+'M'+p(a0,r)+'A'+r+' '+r+' 0 0 '+(deg>0?1:0)+' '+p(a1,r)+'"/>';
    var am=180-deg/2,q=deg>50?r+9:r+10;s+='<text class="dg" x="'+n1(vx+Math.cos(am*R)*q-(deg>50?3:5))+'" y="'+n1(vy-Math.sin(am*R)*q+(deg>0?3:5))+'">'+Math.abs(deg)+'°</text>'}
  return s}
function onBench(deg,a,o){var t=-(90-deg),q={h:[88,78-((o&&o.up)||0)],t:t,a:a,l:{p:[deg<0?112:108,deg<0?98:104]}};return q}
function toHip(deg){return 90-deg}
var STOOL=pad(42,90,72,90)+ln('M48 93v13M66 93v13'),FLOORBAR=ln('M50 106h40');
/* la sbarra corre da spalla a spalla: di lato se ne vede solo la sezione, appesa al suo sostegno */
function barTop(y,x){return ln('M'+x+' '+(y-3)+'V'+(y-15)+'M'+(x-15)+' '+(y-15)+'h30')+'<circle class="eqf" cx="'+x+'" cy="'+y+'" r="3.600"/>'}
var SIT={h:[58,81],t:0,l:{p:[82,104]}};
function sit(t,a,o){var q={h:[58,81],t:t,a:a,l:{p:[82,104]}};for(var k in (o||{}))q[k]=o[k];return q}
function kn(x,t,a){return {h:[x,81],t:t,a:a,l:[0,-88]}}
/* leva di una macchina: dal perno alla caviglia, con il rullo dal lato giusto della gamba */
function legLever(side){return function(J){var kx=J.L[0],ky=J.L[1],dx=J.L[2]-kx,dy=J.L[3]-ky,l=Math.sqrt(dx*dx+dy*dy)||1;dx/=l;dy/=l;var fx=dy*side,fy=-dx*side,px=kx+dx*18.500+fx*7,py=ky+dy*18.500+fy*7;return {b:['M'+n1(kx)+' '+n1(ky)+'L'+n1(px)+' '+n1(py)],c:[[px,py,4.200]],bc:[[kx,ky,3.200]]}}}
function handLever(px,py){return function(J){return {b:['M'+px+' '+py+'L'+n1(J.A[2])+' '+n1(J.A[3])]}}}
function strap(x,y){return function(J){return {b:['M'+(x==null?n1(J.A[2]):x)+' '+y+'L'+n1(J.A[2])+' '+n1(J.A[3])]}}}
var SEATM=pad(46,83,72,83)+pad(45,79,41,40)+ln('M58 86v20M44 106h34M43 62H30M30 34v72');
/* ================= SCHEMI =================
   k pose · v vista · pr arredo fisso · dyn parti mobili · cb cavi [x,y,(a|b)] · on punto dell'attrezzo · g:'n' presa neutra
   slow/fast ritmo · loop ciclo · cyc ciclo già chiuso · two attrezzo in entrambe le mani */
var P={
/* --- gambe --- */
SQ:function(o,e){var a0,a1,on='',pr='',g='n';if(o.belt){a0=[20,70];a1=[45,95];on='no'}else if(e==='b'||e==='m'){a0=a1=BK;on='sh'}else if(e==='d'){a0=a1=HANG}else if(e==='k'){a0=a1=GB}else{a0=[8,14];a1=FWD}
  if(e==='m'&&!o.belt)pr=ln('M80 -6V106');if(o.fwd)return {k:[{h:[82,60],t:0,a:a0,l:{p:[96,104]}},{h:[76,82],t:8,a:a1,l:{p:[99,104]}}],on:on,pr:ln('M76 -6V106')};
  return {k:[std(81,59,5,a0,{l:{p:[78,104]}}),std(64,83,40,a1,{l:{p:[78,104]}})],on:on,pr:pr,g:g,belt:o.belt,two:e==='d'}},
SI:function(){return {k:[std(79,59,0,[10,14]),{h:[80,72],t:-38,a:[70,76],l:{p:[80,101]},toe:[89,105]}]}},
WS:function(){return {k:[{h:[57,81],t:0,a:[8,60],l:[90,0]},{h:[57,81.500],t:0,a:[8,60],l:[90,0]}],pr:ln('M47 8V106'),slow:1}},
SF:function(o,e){var a=o.fr?[90,91]:e==='b'?FQ:e==='d'?[8,8]:GB;return {k:[std(79,59,2,a),std(66,84,22,a)],on:e==='b'?'fd':''}},
ZS:function(){return {k:[std(78,59,2,[14,104]),std(66,84,24,[30,120])],on:'el'}},
SO:function(o,e){return {k:[std(78,59,0,[178,180]),std(66,83,28,[178,182])],uni:1}},
TR:function(o,e){return {k:[std(66,84,22,e==='p'?GB:RK),std(78,58,0,[176,180])],two:e==='k'}},
LU:function(o,e){var a=(e==='b'||e==='m')?BK:(e==='d'||e==='k')?HANG:HIP;if(o.bulg)return {k:[{h:[72,63],t:6,a:a,l:{p:[90,104]},m:{p:[40,83]}},{h:[66,82],t:14,a:a,l:{p:[90,104]},m:{p:[40,83]}}],on:(e==='b'||e==='m')?'sh':'',pr:pad(24,90,46,90)+ln('M30 93v13M42 93v13'),g:'n',two:e==='d'};
  return {k:[{h:[73,64],t:2,a:a,l:{p:[96,104]},m:{p:[47,97]},toe2:[55,106]},{h:[72,82],t:3,a:a,l:{p:[96,104]},m:{p:[47,97]},toe2:[55,106]}],on:(e==='b'||e==='m')?'sh':'',g:'n',two:e==='d',pr:e==='m'?ln('M70 0V106'):''}},
SU:function(o,e){var a=e==='b'?BK:e==='d'?HANG:HIP;return {k:[{h:[72,62],t:12,a:a,l:{p:[96,82]},m:{p:[70,104]}},{h:[94,38],t:2,a:a,l:{p:[96,82]},m:{p:[86,80]}}],on:e==='b'?'sh':'',g:'n',two:e==='d',pr:'<rect class="eq" x="84" y="87" width="30" height="19" rx="2"/>'}},
PS:function(o,e){var g=e==='k';return {k:[{h:[78,59],t:2,a:g?GB:FWD,l:F0,m:[22,4]},{h:[62,88],t:40,a:g?GB:[80,86],l:F0,m:[92,90]}]}},
LP:function(o){var P1={h:[56,90],t:-52,a:{p:[64,84]},l:{p:[88,59]},tf:[-.7,-.7]},P2={h:[56,90],t:-52,a:{p:[64,84]},l:{p:[73,72]},tf:[-.7,-.7]};if(o.calf){P1={h:[56,90],t:-52,a:{p:[64,84]},l:{p:[86,61]},toe:[77,54]};P2={h:[56,90],t:-52,a:{p:[64,84]},l:{p:[86,61]},toe:[84,51]}}
  return {k:[P1,P2],pr:pad(56,100,25,70)+pad(54,99,66,101)+ln('M42 88V106M62 103v3M34 106h84M72 106L128 50'),dyn:function(J){var x=o.calf?J.toe[0]+5:J.L[2]+3,y=o.calf?J.toe[1]+3:J.L[3]-3;return {b:['M'+n1(x-13)+' '+n1(y-13)+'L'+n1(x+11)+' '+n1(y+11),'M'+n1(x+5)+' '+n1(y+3)+'l8 -8'],c:[[x+15,y-8,7.500]]}}}},
HK:function(){var a={w:[42,176]};return {k:[{h:[76,59],t:-28,a:a,l:{p:[99,98]},tf:[.95,.3]},{h:[86,78],t:-28,a:a,l:{p:[99,98]},tf:[.95,.3]}],pr:ln('M36 4L98 118M90 106h34M118 106V96')+pad(94,102,116,109,4),dyn:function(J){var bx=-Math.cos(28*R)*8.500,by=-Math.sin(28*R)*8.500*-1;return {b:[],pd:[[J.x+bx,J.y-4,J.sx+bx-2,J.sy-4]]}}}},
LE:function(){var q=function(s){return {h:[58,76],t:-8,a:{p:[60,84]},l:[88,s]}};return {k:[q(2),q(86)],mus1:1,pr:pad(48,84,76,84)+pad(47,79,41,42)+ln('M62 87v19M46 106h40M41 58H28M81 77V106')+stack(14,68,38),dyn:legLever(1)}},
LC:function(o,e){var q=function(s){return {h:[74,70],t:90,a:{p:[112,88]},l:[-89,s]}};return {k:[q(-93),q(-200)],pr:pad(44,79,112,79)+ln('M58 82v24M104 82v24M48 106h66')+(e==='c'?'':ln('M51 71V106')+stack(136,68,38)),dyn:e==='c'?null:legLever(-1)}},
LK:function(o,e){var q=function(s){return {h:[58,76],t:-8,a:{p:e==='m'?[70,66]:[50,84]},l:[88,s]}};if(e!=='m')return {k:[q(80),q(-14)],pr:pad(34,85,76,85)+ln('M42 88v18M70 88v18M136 62V106M128 106h16'),cbl:[136,96]};return {k:[q(82),q(-18)],pr:pad(48,84,74,84)+pad(47,79,41,42)+ln('M60 87v19M46 106h40M41 58H28M81 77V106')+stack(14,68,38),dyn:function(J){var z=legLever(-1)(J);z.pd=[[68,66,79,67]];return z}}},
LT:function(){var q=function(s){return {h:[74,59],t:12,a:{p:[98,46]},l:[-2,s],m:{p:[80,104]}}};return {k:[q(-4),q(-112)],pr:ln('M100 20V106M88 106h24')+pad(84,62,84,76,5)+stack(112,68,38),dyn:legLever(-1)}},
AS:function(){return {k:[{h:[58,78],t:62,a:{p:[92,95]},l:{p:[78,104]}},{h:[58,84],t:34,a:{p:[92,74]},l:{p:[80,104]}},{h:[77,59],t:-8,a:{p:[92,40]},l:{p:[80,104]}}],stone:1,on:'no'}},
DL:function(o,e){return {k:[std(60,80,54,[-6,-4]),std(78,59,-1,[8,10])],big:1,g:o.trap?'n':'',two:e==='d',cb:e==='v'?[[86,107]]:null}},
HG:function(o,e){return {k:[std(78,59,0,[9,11]),std(57,65,68,[-8,-6])],two:e==='d',pr:e==='m'?ln('M86 -4V106'):''}},
HS:function(o,e){return {k:[{h:[78,59],t:0,a:[8,10],l:F0,m:[-6,-14]},{h:[72,61],t:76,a:[-6,-4],l:F0,m:[-84,-88]}],uni:1}},
GM:function(o,e){return {k:[std(78,59,0,BK),std(57,65,70,BK)],on:'sh'}},
GS:function(){return {k:[sit(2,BK),sit(56,BK)],on:'sh',pr:STOOL}},
PT:function(){return {k:[std(57,66,66,[-42,-38]),std(78,59,-3,[6,10])],cb:[[8,92]]}},
KS:function(o){var w={l:{p:[76,104]},m:{p:[88,101]},toe2:[96,103.500]};return {k:[std(56,67,64,[-44,-40],w),std(78,59,-4,[86,90],w)],btw:1}},
HT:function(o,e){var w=e==='b'||e==='m'||e==='o';return {k:[{h:[66,99],t:-51,a:{p:[60,88]},l:{p:[97,104]}},{h:[74,79],t:-89,a:{p:[66,70]},l:{p:[97,104]}}],on:'hi',pr:pad(20,88,43,88)+ln('M26 91v15M38 91v15')}},
GB:function(o,e){return {k:[{h:[72,100],t:-90,a:e==='b'?{p:[68,91]}:[92,92],l:{p:[97,104]}},{h:[69,84],t:-118,hd:30,a:e==='b'?{p:[65,75]}:[78,80],l:{p:[97,104]}}],on:'hi'}},
SC:function(){return {k:[{h:[66,86],t:-114,hd:26,a:[80,82],l:{p:[110,82]}},{h:[69,80],t:-124,hd:36,a:[74,76],l:{p:[90,82]}}],dyn:function(J){return {bc:[[J.L[2]+1,J.L[3]+15,12]]}}}},
CA:function(o,e){var a=(e==='b'||e==='m')?BK:(e==='d')?HANG:[30,80],m=o.uni?[10,-62]:undefined;return {k:[{h:[79,61.500],t:1,a:a,l:{p:[80,106]},toe:[90,103],m:m},{h:[81,51],t:1,a:a,l:{p:[83,96]},toe:[90,104],m:m}],on:(e==='b'||e==='m')?'sh':'',g:'n',two:e==='d'&&!o.uni,pr:'<rect class="eq" x="86" y="107" width="18" height="4" rx="1"/>'+(e==='c'||e==='e'?ln('M104 40V106'):'')+(e==='m'?ln('M75 -14V106'):'')}},
TI:function(o,e){if(e==='m')return {k:[{h:[79,55],t:1,a:BK,l:{p:[80,99]},toe:[90,107]},{h:[79,55],t:1,a:BK,l:{p:[80,99]},toe:[89,95]}],on:'sh',smith:1,pr:'<rect class="eq" x="70" y="103" width="15" height="6" rx="1"/>'+ln('M75 -14V106')};return {k:[{h:[70,60],t:-6,a:HIP,l:{p:[88,103]},toe:[98,106]},{h:[70,60],t:-6,a:HIP,l:{p:[88,103]},toe:[96,95]}],pr:ln('M58 8V106')}},
CS:function(o,e){var q=function(y,x){return {h:[56,80],t:0,a:{p:[72,70]},l:{p:[x,y]},toe:[90,104]}};return {k:[q(105,80),q(96,82)],on:'kn',pr:STOOL+'<rect class="eq" x="86" y="107" width="16" height="4" rx="1"/>',dyn:e==='m'?function(J){return {pd:[[J.L[0]-8,J.L[1]-7,J.L[0]+5,J.L[1]-7]],b:['M'+n1(J.L[0]+3)+' '+n1(J.L[1]-8)+'L122 66'],c:[[104,J.L[1]-14,7.500]]}}:null}},
AE:function(o,e){return {k:[{h:[76,59],t:4,a:{p:[100,44]},l:[0,-3],m:F0},{h:[76,59],t:12,a:{p:[100,46]},l:[-42,-48],m:F0}],pr:ln('M102 30V106'),cbl:[118,104]}},
AF:function(o,e){return {k:[{h:[76,59],t:0,a:HIP,l:[-4,-10],m:F0},{h:[76,59],t:0,a:HIP,l:[92,4],m:F0}],cbl:[30,102],pr:ln('M28 60V106')}},
AA:function(o,e){var add=o.add;return {v:'F',k:[{h:[80,59],a:[34,-62],l:add?[28,28]:[3,2],m:[3,2]},{h:[80,59],a:[34,-62],l:add?[-13,-13]:[32,32],m:[3,2]}],cbl:add?[150,104]:[14,104]}},
MW:function(){var K=[],q=function(x,a,b,za,zb){var g=function(fx,z,m){var hx=x+(m?-5.200:5.200),j=ik(hx,60.5,fx,103.500-z,TH,SH,m?-1:1),t=m?-1:1;return [Math.atan2((j[0]-hx)*t,j[1]-60.5)/R,Math.atan2((j[2]-j[0])*t,j[3]-j[1])/R]};K.push({h:[x,60.5],tl:0,a:{p:[x+12,42.5],sc:.8},b:{p:[x-12,42.5],sc:.8},l:g(a,za||0,0),m:g(b,zb||0,1)})};
  /* x bacino, piede destro, piede sinistro */
  var c=48,i;q(c,c+11,c-11);for(i=0;i<3;i++){q(c+4,c+20,c-11,5,0);q(c+8,c+29,c-11);q(c+13,c+29,c-1,0,5);c+=18;q(c-2,c+11,c-11)}for(i=0;i<3;i++){q(c-4,c+11,c-20,0,5);q(c-8,c+11,c-29);q(c-13,c+1,c-29,5,0);c-=18;if(i<2)q(c+2,c+11,c-11)}
  return {v:'F',k:K,loop:1,dur:9,bandL:1,pr:[30,48,66,84,102,120].map(function(x){return ln('M'+x+' 110v3.500')}).join('')}},
AL:function(){return {v:'F',k:[{h:[62,95],tl:78,a:[4,60,.5,.6],b:{p:[88,102],sc:.8},l:[-86,-87],m:[84,85]},{h:[62,95],tl:78,a:[4,60,.5,.6],b:{p:[88,102],sc:.8},l:[-86,-87],m:[128,128]}]}},
AM:function(o){var A={h:[80,72],a:{p:[98,70]},b:{p:[62,70]},l:[14,4,.55,1]},B={h:[80,72],a:{p:[98,70]},b:{p:[62,70]},l:[70,12,.8,1]};return {v:'F',k:o.add?[B,A]:[A,B],pr:pad(62,79,98,79)+pad(80,75,80,36,16)+ln('M72 83v23M88 83v23M62 106h36'),dyn:function(J){var s=o.add?-1:1;return {c:[[J.L[0]+5*s,J.L[1]+1,4],[J.L2[0]-5*s,J.L2[1]+1,4]]}}}},
QK:function(){var q=function(l){return {h:[60,81],t:80,a:{p:[94,105]},l:l,m:[0,-88]}};return {k:[q([2,-88]),q([-92,-176])]}},
BD:function(){return {k:[{h:[60,81],t:80,a:{p:[94,105]},b:[2,6],l:[2,-86],m:[0,-88]},{h:[60,81],t:80,a:{p:[94,105]},b:[94,98],l:[-92,-94],m:[0,-88]}],slow:1}},
NH:function(){var q=function(g){return {h:[56+22.800*Math.sin(g*R),104-22.800*Math.cos(g*R)],t:g,a:CROSS,l:[-g,-88]}};return {k:[q(0),q(62)],pr:pad(28,94,42,94,4)+ln('M26 97v9')+pad(30,107,66,107,3)}},
NR:function(){var q=function(g){return {h:[70+22.800*Math.sin(g*R),104-22.800*Math.cos(g*R)],t:g,a:CROSS,l:[-g,-88]}};return {k:[q(0),q(-42)]}},
/* --- spinte --- */
BP:function(o,e){var d=o.deg||0,u=toHip(d);if(o.floor)return {k:[{h:[88,99],t:-90,a:[178,180],l:{p:[112,104]}},{h:[88,99],t:-90,a:[98,180],l:{p:[112,104]}}],two:(e==='d'||e==='k')&&!o.uni,g:o.neu?'n':''};
  return {k:[onBench(d,[178,180]),onBench(d,[u-9+Math.max(0,d)*.35,181])],pr:bench(d)+(e==='m'?ln('M'+(d>10?72:67)+' -2V106'):''),two:(e==='d'||e==='k')&&!o.uni,g:o.neu?'n':'',cb:e==='v'||e==='e'?[[20,104]]:null}},
OS:function(o,e){var d=o.deg||80;return {nob:o.lev,k:[onBench(d,e==='b'||e==='m'?[38,190]:[22,184]),onBench(d,[172,180])],pr:bench(d)+(e==='m'&&!o.lev?ln('M96 -20V106'):''),two:(e==='d'||e==='k')&&!o.uni,g:o.neu?'n':'',dyn:o.lev?handLever(44,20):null,cb:e==='v'?[[30,104]]:null}},
MP:function(o){var E=o.up?[108,112]:o.dn?[62,66]:[80,86];return {k:[{h:[58,80],t:-4,a:[-24,o.up?112:o.dn?70:88],l:{p:[82,104]}},{h:[58,80],t:-4,a:E,l:{p:[82,104]}}],pr:pad(46,89,72,89)+pad(48,82,44,38)+ln('M58 92v14M44 106h34M44 60H30M30 0v106M30 0H66')+stack(12,68,38),dyn:handLever(66,0)}},
PU:function(o,e){var A=o.feet?[24,78]:[24,101],H=o.hands?[92,82]:o.ring?[98,96]:[99,104];return {k:[line80(A,H,32.500,1),line80(A,H,o.hands?10:11,1)],pr:(o.hands?'<rect class="eq" x="80" y="87" width="30" height="19" rx="2"/>':'')+(o.feet?'<rect class="eq" x="8" y="85" width="26" height="21" rx="2"/>':''),dyn:o.ring?strap(98,-10):null}},
HP:function(){return {k:[{h:[84,37],t:180,a:{p:[84,104]},l:[180,180]},{h:[80,56],t:178,a:{p:[84,104]},l:[180,180]}]}},
HH:function(){return {k:[{h:[84,37],t:180,a:{p:[84,104]},l:[180,180]},{h:[83,37],t:179,a:{p:[84,104]},l:[181,181]}],slow:1}},
PK:function(){return {k:[{h:[62,58],t:130,a:{p:[98,104]},l:{p:[48,101]}},{h:[69,65],t:140,a:{p:[98,104]},l:{p:[48,101]}}]}},
FL:function(o,e){return {v:'E',k:[{h:[80,80],a:[170,186]},{h:[80,80],a:[84,112]}],tag:o.deg,cb:e==='v'?[[152,100,'a'],[8,100,'b']]:null,eon:1,oneArm:o.uni}},
BF:function(o){var A={h:[80,72],a:[90,90,.95,.95],l:[16,3,.5,1]},B={h:[80,72],a:[88,92,.1,-.55],l:[16,3,.5,1]};return {v:'F',k:o.rev?[B,A]:[A,B],pr:pad(66,79,94,79)+pad(80,76,80,36,18)+ln('M80 32V10M52 10h56M80 84v22M62 106h36'),dyn:function(J){return {b:['M108 10L'+n1(J.A[2])+' '+n1(J.A[3]),'M52 10L'+n1(J.A2[2])+' '+n1(J.A2[3])],c:[[J.A[2],J.A[3],3.500],[J.A2[2],J.A2[3],3.500]]}}}},
XO:function(o,e){var lo=o.low,c=e==='v'||e==='e',q=function(u){var th=-6+u*100,ph=(lo?56-u*40:4+u*22)*R,f=function(g){var x=Math.cos(g*R)*Math.cos(ph),y=Math.sin(ph);return [Math.atan2(x,y)/R,Math.sqrt(x*x+y*y)]},a=f(th),b=f(th+26);return {h:[80,59],a:[a[0],b[0],a[1],b[1]],l:[6,3]}};return {v:'F',k:[0,.2,.4,.6,.8,1].map(q),cb:c?(lo?[[148,104,'a'],[12,104,'b']]:[[152,-16,'a'],[8,-16,'b']]):null,one:o.uni}},
XP:function(o,e){return {k:[{h:[74,60],t:6,a:[-28,88],l:{p:[92,104]},m:{p:[58,102]}},{h:[76,60],t:9,a:[80,88],l:{p:[92,104]},m:{p:[58,102]}}],cb:e==='v'?[[8,38]]:null}},
OP:function(o,e){var a0=e==='d'||e==='k'?[24,186]:[38,194];return {k:[std(78,59,0,a0),std(78,59,-1,[174,180])],two:(e==='d'||e==='k')&&!o.uni,g:o.neu?'n':'',cb:e==='v'?[[60,104]]:e==='e'?[[80,106]]:null}},
LM:function(){return {k:[{h:[66,76],t:30,a:[34,168],l:{p:[76,104]}},{h:[79,58],t:14,a:[122,130],l:{p:[76,104]}}],lm:[158,106],plm:1,on:'no'}},
ZP:function(){return {k:[{h:[58,99],t:0,a:[38,194],l:[90,91]},{h:[58,99],t:-1,a:[174,180],l:[90,91]}]}},
DI:function(o,e){var X={k:[{h:[80,46],t:4,a:{p:[83,45]},l:o.belt?[-6,-74]:[10,-66]},{h:[75,58],t:28,a:{p:[81,45]},l:o.belt?[-2,-74]:[14,-70]}],belt:o.belt,dyn:o.ring?strap(82,-20):e==='e'?function(J){return {b:['M82 45Q'+n1(J.L[0])+' '+n1(J.L[1]+16)+' 84 45']}}:null};if(!o.ring)X.prF='<path class="barr" d="M52 49H112"/>'+ln('M56 50V106M108 50V106M50 106h12M102 106h12');return X},
DM:function(){return {k:[{h:[58,80],t:6,a:[-46,40],l:{p:[82,104]}},{h:[58,80],t:6,a:[2,8],l:{p:[82,104]}}],pr:pad(46,89,72,89)+pad(48,82,46,44)+ln('M58 92v14M44 106h34M30 30v76M30 30h20'),dyn:handLever(34,96)}},
DB:function(o){return {k:[{h:[66,83],t:-3,a:{p:[57,82]},l:{p:[109,103]}},{h:[68,98],t:-7,a:{p:[57,82]},l:{p:[109,103]}}],pr:pad(24,88,57,88)+ln('M30 91v15M52 91v15')}},
/* --- spalle --- */
LR:function(o,e){var leg=o.sit?[14,2,.5,1]:[5,3],h=o.sit?[80,72]:[80,59],up=o.y?[146,150]:[88,84],a0=[7,11],pr=o.sit?pad(68,79,92,79)+ln('M74 82v24M86 82v24'):'';
  if(e==='v'&&!o.y)return {v:'F',k:[{h:h,a:[-9,-22],b:[34,-62],l:leg},{h:h,a:[88,82],b:[34,-62],l:leg}],cb:[[8,103,'a']],pr:pr+ln('M6 0V106M0 106h14'),one:1};
  if(e==='m')return {v:'F',k:[{h:[80,72],a:[10,-6,1,.7],l:[14,2,.5,1]},{h:[80,72],a:[86,64,1,.7],l:[14,2,.5,1]}],pr:pad(66,79,94,79)+pad(80,76,80,36,18)+ln('M80 84v22M62 106h36'),dyn:function(J){return {b:['M92 34L'+n1(J.A[0]+3)+' '+n1(J.A[1]),'M68 34L'+n1(J.A2[0]-3)+' '+n1(J.A2[1])],c:[[J.A[0]+4,J.A[1]-1,4],[J.A2[0]-4,J.A2[1]-1,4]]}}};
  if(o.uni)return {v:'F',k:[{h:h,a:a0,b:[34,-62],l:leg},{h:h,a:up,b:[34,-62],l:leg}],pr:pr,one:1};
  return {v:'F',k:[{h:h,a:a0,l:leg},{h:h,a:up,l:leg}],pr:pr,cb:e==='v'?[[14,104,'a'],[146,104,'b']]:e==='e'?[[84,106,'a'],[76,106,'b']]:null}},
CD:function(){var q=function(g){var c=Math.cos(g*R)*11,d=Math.sin(g*R)*11;return {h:[80,59],a:{p:[80+c,36+d],sc:.72},b:{p:[80-c,36-d],sc:.72},l:[6,3]}};return {v:'F',k:[q(-70),q(0),q(70)],wheel:1}},
LF:function(o,e){var top=o.over?[174,178]:[88,92];if(o.deg)return {k:[onBench(o.deg,[10,14]),onBench(o.deg,[112,116])],pr:bench(o.deg),two:e==='d'};return {k:[std(78,59,0,[6,10]),std(78,59,-2,top)],two:e==='d'&&!o.uni,cb:e==='v'?[[34,104]]:null}},
RP:function(){return {k:[{h:[70,70],t:20,a:[30,84],b:[66,116],l:{p:[84,104]}},{h:[70,70],t:20,a:[66,116],b:[30,84],l:{p:[84,104]}}],fast:1,rope:1}},
RF:function(o,e){return {v:'F',k:[{h:[80,60],tf:.62,a:[3,5],l:[8,3]},{h:[80,60],tf:.62,a:[84,88],l:[8,3]}],bent:1,cb:e==='v'||e==='e'?[[24,104,'a'],[136,104,'b']]:null,one:o.uni}},
CP:function(){return {v:'F',k:[{h:[80,59],a:[4,2],l:[6,3]},{h:[80,59],a:[88,3],l:[6,3]},{h:[80,59],a:[88,3,1,-1],l:[6,3]},{h:[80,59],a:[166,2,1,-1],l:[6,3]}]}},
UR:function(o,e){return {v:'F',k:[{h:[80,59],a:[-7,-9],l:[6,3]},{h:[80,59],a:[104,-76,1,.95],l:[6,3]}],cb:e==='v'?[[80,106,'a'],[80,106,'b']]:e==='e'?[[84,106,'a'],[76,106,'b']]:null}},
SH:function(o,e){return {v:'F',k:[{h:[80,59],s:1.500,a:[7,4],l:[6,3]},{h:[80,59],s:-6,a:[7,4],l:[6,3]}],cb:e==='v'?[[80,106,'a'],[80,106,'b']]:null}},
SX:function(){var q=function(g){var c=Math.cos(g*R),d=Math.sin(g*R),sx=80-(g?1:0)+34*Math.sin(g*R),sy=59-34*Math.cos(g*R);return {h:[80-g*.06,59],tl:g,a:{p:[sx+17*c+1.500*d,sy+17*d-1.500*c],sc:.8},b:{p:[sx-17*c+1.500*d,sy-17*d-1.500*c],sc:.8},l:[9,5]}};return {v:'F',k:[q(0),q(30)],s0:1}},
SB:function(o,e){return {v:'F',k:[{h:[80,59],tl:-4,a:[4,3],b:[34,-62],l:[7,4]},{h:[79,59],tl:27,a:[2,1],b:[34,-62],l:[7,4]}],one:1,s0:1}},
WM:function(){return {v:'F',k:[{h:[80,59],tl:0,a:[6,4],b:[176,180],l:[14,10]},{h:[76,60],tl:66,a:[4,2],b:[180,180],l:[14,10]}],two2:'b'}},
ER:function(o,e){var I=[3,86,1,-.92],O=[3,86,1,.95];return {v:'F',k:[{h:[80,59],a:o.int?O:I,b:[6,4],l:[6,3]},{h:[80,59],a:o.int?I:O,b:[6,4],l:[6,3]}],one:1,cb:e==='v'||e==='e'?[[o.int?152:8,52,'a']]:null,pr:e==='v'||e==='e'?ln(o.int?'M154 0V106':'M6 0V106'):''}},
FP:function(o,e){return {k:[{h:[74,59],t:0,a:[92,94,1,1],l:{p:[84,104]},m:{p:[68,103]}},{h:[73,59],t:-5,a:[92,132,-.28,.86],l:{p:[84,104]},m:{p:[68,103]}}],x3:1,cb:[[148,14]],rope2:1,pr:ln('M150 -14V106')}},
PA:function(){return {v:'F',k:[{h:[80,59],a:[90,90,.12,.2],l:[6,3]},{h:[80,59],a:[88,90],l:[6,3]}],band:1}},
/* --- tirate --- */
RO:function(o,e){var g=(e==='d'||e==='k')?'n':'',two=(e==='d'||e==='k')&&!o.uni;if(o.pen)return {k:[{h:[54,64],t:85,a:[-3,-1],l:{p:[76,104]}},{h:[54,64],t:85,a:[-104,4],l:{p:[76,104]}}],big:1};
  return {k:[std(57,65,60,[-3,-1],{l:{p:[78,104]}}),std(57,65,60,[-88,4],{l:{p:[78,104]}})],two:two,g:g,lm:o.lm?[6,106]:null,plm:o.lm,on:o.lm?'no':'',pr:e==='m'?ln('M86 -4V106'):''}},
R1:function(o,e){return {k:[{h:[62,60],t:82,a:[-3,0],b:{p:[104,84]},l:{p:[70,104]},m:[0,-86]},{h:[62,60],t:82,a:[-88,2],b:{p:[104,84]},l:{p:[70,104]},m:[0,-86]}],g:'n',uni:1,pr:pad(28,90,118,90)+ln('M38 93v13M108 93v13')}},
RC:function(o,e){var d=o.deg==null?35:o.deg,t=90-d,h=d?[64,76]:[60,62],ux=Math.sin(t*R),uy=-Math.cos(t*R),fx=Math.cos(t*R),fy=Math.sin(t*R),q=function(a){return {h:h,t:t,a:a,l:d?{p:[46,103]}:[-82,-86]}},x0=h[0]+fx*9-ux*8,y0=h[1]+fy*9-uy*8,x1=x0+ux*46,y1=y0+uy*46;
  var arms=o.curl?[[0,6],[0,138]]:o.rear?[[0,2],[-82,-60]]:[[-2,0],[-86,4]];
  return {k:[q(arms[0]),q(arms[1])],two:e==='d',g:(e==='d'&&!o.curl)||o.ham?'n':'',pr:pad(x0,y0,x1,y1)+ln('M'+n1(x0+ux*18)+' '+n1(y0+uy*18)+'L'+n1(x0+ux*18+4)+' 106M'+n1(x0+ux*18-10)+' 106h28')+(d?'<path class="arc" d="M'+n1(x0)+' '+n1(y0)+'h26M'+n1(x0+18)+' '+n1(y0)+'A18 18 0 0 0 '+n1(x0+18*ux)+' '+n1(y0+18*uy)+'"/><text class="dg" x="'+n1(x0+21)+'" y="'+n1(y0-3)+'">'+d+'°</text>':'')}},
SR:function(o,e){return {k:[{h:[54,88],t:10,a:[78,84],l:{p:[97,90]}},{h:[54,88],t:-4,a:[-36,82],l:{p:[97,90]}}],cb:[[148,72]],pr:pad(38,97,72,97)+ln('M46 100v6M66 100v6M108 72V106M100 106h44')+pad(106,78,104,102,4)+stack(142,68,38)}},
IR:function(o){var A=[126,101],H=[74,56];return {k:[line80(A,H,32.500,-1),line80(A,H,15,-1)],pr:o.ring?'':'<circle class="eqf" cx="74" cy="55" r="3.500"/>'+ln('M74 59V106M66 106h16'),dyn:o.ring?strap(74,-10):null,barH:1}},
PD:function(o,e){var l0=o.belt?[-8,-74]:[2,-34],l1=o.belt?[-4,-74]:[6,-40];return {k:[{h:[78,47],t:0,a:{p:[81,-20]},l:l0},{h:[80,26],t:-11,a:{p:[84,-20]},l:l1}],prF2:o.ring?'':barTop(-20,83),dyn:o.ring?strap(82,-54):e==='o'&&o.band?function(J){return {b:['M86 -20Q'+n1(J.L[0]+7)+' '+n1(J.L[1]+13)+' 81 -20']}}:null,belt:o.belt}},
MU:function(o){return {k:[{h:[80,79],t:0,a:{p:[82,12]},l:[24,-98]},{h:[79,51],t:-12,a:{p:[82,12]},l:[30,-20]},{h:[69,34],t:28,a:{p:[82,12]},l:[24,-20]},{h:[80,13],t:3,a:{p:[82,12]},l:[6,-12]}],prF2:o.ring?'':barTop(12,82),dyn:o.ring?strap(82,-60):null}},
LD:function(o,e){return {k:[{h:[60,83],t:-2,a:[168,174],l:{p:[84,104]}},{h:[60,83],t:-14,a:[8,162],l:{p:[84,104]}}],cb:[[74,-24]],pr:pad(46,92,74,92)+ln('M58 95v11M46 106h40M118 -24V106M74 -24H118')+pad(70,71,84,71,5)+stack(110,68,38)}},
HA:function(o){var y=47,b=o.one?[4,8]:null,q=function(d,s){var z={h:[80,y-d],s:s,t:d?-3:0,a:{p:[82,-20]},l:[2,-24]};if(b)z.b=b;return z};return {k:[q(0,-2),q(o.one?1:4,o.one?-1:2)],prF2:barTop(-20,82),slow:o.one}},
PO:function(o,e){var d=o.deg||0;return {k:[onBench(d,[172,188]),onBench(d,[250-d*.4,270-d*.4])],pr:bench(d),cb:e==='v'?[[4,60]]:null,uni:1}},
SA:function(o,e){return {k:[std(72,60,18,[122,130]),std(72,60,20,[6,14])],cb:[[146,-18]],pr:ln('M148 -20V106')}},
/* --- braccia: l'omero resta fermo --- */
CU:function(o,e){var h=o.sit?sit:function(t,a){return std(78,59,t,a)},c=o.back;return {k:[h(0,c?[-24,-16]:[-3,6]),h(0,c?[-24,112]:[-3,140])],two:e==='d'&&!o.uni,g:o.ham?'n':'',pr:o.sit?STOOL:'',cb:e==='v'?[c?[24,104]:[112,104]]:null}},
CH:function(){return {v:'F',k:[{h:[80,59],a:[90,94],l:[6,3]},{h:[80,59],a:[90,226],l:[6,3]}],cb:[[154,14,'a'],[6,14,'b']]}},
CI:function(o,e){var d=o.deg==null?50:o.deg;return {k:[onBench(d,[-3,4]),onBench(d,[-3,136])],pr:bench(d),two:e==='d'&&!o.uni,g:o.ham?'n':''}},
PC:function(o,e){return {k:[{h:[52,82],t:12,a:[44,52],l:{p:[76,104]}},{h:[52,82],t:12,a:[44,166],l:{p:[76,104]}}],g:o.ham?'n':'',two:e==='d'&&!o.uni,pr:pad(40,91,66,91)+ln('M54 94v12M42 106h52M84 76V106')+pad(66,55,88,79,6),dyn:e==='m'?handLever(76,64):null,cb:e==='v'?[[118,104]]:null}},
CC:function(o,e){var q=function(f){return {h:[56,82],t:44,a:[-2,f],l:{p:[84,104]}}};return {k:[q(4),q(138)],pr:STOOL,uni:1}},
TP:function(o,e){return {k:[std(76,59,8,[-4,104]),std(76,59,8,[-4,2])],cb:[[98,-22]],pr:ln('M112 -22V106M98 -22h14'),uni:1}},
TO:function(o,e){var h=o.sit?sit:function(t,a){return std(78,59,t,a)};return {k:[h(0,[172,298]),h(0,[172,180])],pr:o.sit?STOOL:'',cb:e==='v'||e==='e'?[[34,104]]:null,uni:1}},
TK:function(o,e){var d=o.deg||0;return {k:[onBench(d,[186,190]),onBench(d,[188,296])],pr:bench(d),two:e==='d'&&!o.uni,g:e==='d'?'n':'',cb:e==='v'||e==='e'?[[4,102]]:null}},
TB:function(o,e){return {k:[std(59,65,62,[-72,0]),std(59,65,62,[-72,-66])],g:'n',two:!o.uni}},
WR:function(o,e){var q=function(w){return {h:[52,82],t:38,a:[10,92,1,1,w],l:{p:[78,104]}}};return {k:[q(o.inv?38:-38),q(o.inv?-34:44)],pr:STOOL,g:'',cb:e==='v'?[[126,104]]:null}},
/* --- addome --- */
CR:function(o){if(o.ball)return {k:[{h:[78,84],t:-84,a:HD,l:{p:[104,104]}},{h:[78,84],t:-52,a:HD,l:{p:[104,104]}}],pr:'<circle class="eq" cx="62" cy="98" r="13"/>'.replace('98','97')};var e=o.situp?-14:-60;return {k:[{h:[76,99],t:-88,a:HD,l:{p:[104,104]}},{h:[76,99],t:e,a:o.pr?[70,120]:HD,l:{p:[104,104]}}]}},
VU:function(){return {k:[{h:[78,99],t:-88,a:[266,270],l:[92,91]},{h:[76,99],t:-42,a:[112,116],l:[132,130]}]}},
RV:function(o,e){return {k:[{h:[72,99],t:-90,a:[89,91],l:[150,62]},{h:[69,93],t:-101,a:[86,90],l:[208,120]}],cbl:e==='v'?[150,102]:null}},
RS:function(){return {k:[{h:[72,99],t:-90,a:[89,91],l:[94,92]},{h:[72,99],t:-90,a:[89,91],l:[172,168]}]}},
SK:function(){return {k:[{h:[72,99],t:-86,a:[86,90],l:[98,96],m:[138,134]},{h:[72,99],t:-86,a:[86,90],l:[138,134],m:[98,96]}]}},
BG:function(){return {k:[{h:[72,99],t:-90,a:[178,180],b:[178,180],l:[176,92],m:[176,92]},{h:[72,99],t:-90,a:[178,180],b:[262,266],l:[100,96],m:[176,92]}],slow:1}},
BC:function(){return {k:[{h:[74,99],t:-62,a:HD,l:[164,70],m:[108,104]},{h:[74,99],t:-62,a:HD,l:[108,104],m:[164,70]}]}},
LG:function(o){var a={p:[82,-20]},q=function(l,m,t){var z={h:[79,47],t:t,a:a,l:l};if(m)z.m=m;return z},U=[142,14],D=[2,-6];if(o.alt)return {k:[q(D,D,0),q(U,D,-8),q(D,D,0),q(D,U,-8)],loop:1,prF2:barTop(-20,82)};return {k:[q(D,null,0),q(o.knee?U:[102,99],null,-10)],prF2:barTop(-20,82)}},
RT:function(o){return {k:[{h:[52,82],t:60,a:{p:[86,99]},l:{p:[25,102]}},{h:[64,91],t:82,a:{p:[128,99]},l:{p:[25,102]}}],on:'wh',rings:o.ring}},
KC:function(){return {k:[{h:[52,81],t:10,a:HD,l:[0,-88]},{h:[50,81],t:74,a:HD,l:[-3,-88]}],cb:[[100,-20]],pr:ln('M112 -20V106M100 -20h12')}},
PL:function(){return {k:[{h:[69,93],t:80,a:[0,90],l:{p:[24,101]}},{h:[69,92],t:79,a:[-2,89],l:{p:[24,101]}}],slow:1}},
SP:function(){return {v:'F',k:[{h:[66,91],tl:79,a:[4,70,.5,.5],b:[176,180],l:[-79,-80],m:[79,80]},{h:[66,87],tl:75,a:[4,70,.7,.5],b:[176,180],l:[-74,-75],m:[74,75]}],slow:1}},
MC:function(){var b=line80([24,99],[99,104],32.500,1),q=function(x,y){var f=function(k){return k?[[72,98],[78,106.500]]:[[24,99],[28,107]]};return {h:b.h,t:b.t,a:{p:[99,104]},l:{p:f(x)[0]},m:{p:f(y)[0]},toe:f(x)[1],toe2:f(y)[1]}};return {k:[q(0,1),q(1,0)],fast:1}},
PR:function(o){var c={p:[80,40],sc:.8};return {v:'F',k:[{h:[80,59],a:c,b:c,l:[9,5]},{h:[80,59],a:{p:[80,36],sc:.45},b:{p:[80,36],sc:.45},l:[9,5]}].concat(o.rot?[{h:[80,59],sw:.6,a:{p:[106,35],sc:.8},b:{p:[106,35],sc:1},l:[9,5]}]:[]),join:1,cb:[[4,38,'a']],pr:ln('M2 -6V106')}},
TW:function(o,e){return {v:'F',k:[{h:[80,86],a:{p:[55,74]},b:{p:[55,74]},l:[50,-22,.62,.6]},{h:[80,86],a:{p:[105,74]},b:{p:[105,74]},l:[50,-22,.62,.6]}],join:1}},
WC:function(o,e){return {v:'F',k:[{h:[80,59],tl:-6,a:{p:[58,12]},b:{p:[54,14]},l:[12,6]},{h:[80,61],tl:10,a:{p:[112,62]},b:{p:[108,64]},l:[12,6]}],join:1,cb:e==='v'?[[6,-18,'a']]:null}},
DF:function(){var q=function(g){return {h:[42+34*Math.sin(g*R),94+34*Math.cos(g*R)],t:-g,a:{p:[18,95]},l:[g,g]}};return {k:[q(140),q(98)],pr:pad(12,103,72,103)}},
HB:function(){return {k:[{h:[78,99],t:-79,a:[256,260],l:[100,99]},{h:[78,99],t:-76,a:[253,258],l:[103,102]}],slow:1}},
/* --- schiena e catena posteriore --- */
HE:function(o){var l={p:[37,99]};return {k:[{h:[68,68],t:128,a:CROSS,l:l},{h:[68,68],t:47,a:CROSS,l:l}],pr:pad(66,80,80,68,6)+ln('M72 78V106M56 106h34M40 106l-4-8')+pad(28,92,36,100,4)}},
SM:function(){return {k:[{h:[70,100],t:90,a:[90,92],l:[-90,-90]},{h:[70,100],t:72,a:[104,108],l:[-106,-108]}]}},
FK:function(){var q=function(l,m){return {h:[74,72],t:90,a:{p:[112,90]},l:l,m:m}};return {k:[q([-84,-86],[-100,-103]),q([-100,-103],[-84,-86])],fast:1,pr:pad(78,82,118,82,6)+ln('M84 85v21M112 85v21')}},
RH:function(){var q=function(l){return {h:[72,59],t:88,a:{p:[110,79]},l:l}};return {k:[q([4,-4]),q([-90,-92])],pr:pad(66,69,114,69,6)+ln('M76 72v34M106 72v34M66 106h50')}},
SS:function(){return {k:[std(78,59,0,[172,178]),std(68,61,112,[2,6])],slow:1}},
SG:function(){return {k:[{h:[48,99],t:-3,a:[52,60],l:[90,91]},{h:[48,99],t:50,a:[66,76],l:[90,91]}],slow:1}},
NK:function(){return {k:[std(78,59,0,[-2,4],{hd:26}),std(78,59,0,[-2,4],{hd:-26})],slow:1}},
FR:function(o){var z=o.z,q=function(d){
    if(z==='qu')return {h:[66+d,90],t:80,a:[2,92],l:[-84,-88]};if(z==='an')return {h:[72+d,93],t:80,a:[2,92],l:[-62,-88,.7,1],m:[-88,-90]};
    if(z==='leg')return {h:[52+d,97],t:-18,a:[-38,-4],l:[86,92]};return {h:[74+d,92],t:-80,hd:18,a:HD,l:{p:[106,104]}}},x=z==='qu'?50:z==='an'?66:z==='leg'?78:52;
  return {k:[q(-7),q(7)],prF:'<circle class="eqf" cx="'+x+'" cy="'+(z==='an'?101:102)+'" r="5.500"/>',slow:1}},
/* --- esplosivi, cardio, trasporti --- */
OL:function(o,e){var k=[std(60,80,54,[-6,-4]),{h:[80,53],t:-6,a:[18,26],l:{p:[82,98]},toe:[90,105]},std(68,76,14,e==='b'||e==='m'?FQ:GB)];if(o.over)k.push(std(78,59,0,[174,180]));else k.push(std(78,59,0,e==='b'||e==='m'?FQ:GB));return {k:k,big:1,on:'',two:e==='d'}},
JU:function(){return {k:[std(62,82,42,[-52,-44]),{h:[82,38],t:2,a:[158,164],l:[4,-10]}],shad:1}},
JJ:function(){return {v:'F',k:[{h:[80,59],a:[7,6],l:[3,2]},{h:[80,57],a:[156,166],l:[22,19]}],fast:1}},
RN:function(o){return {aq:o.aq,k:[{h:[76,57],t:9,a:[-48,40],b:[38,128],l:[42,-14],m:[-16,-84]},{h:[76,55],t:9,a:[-4,84],b:[-4,84],l:[4,-24],m:[20,-70]},{h:[76,57],t:9,a:[38,128],b:[-48,40],l:[-16,-84],m:[42,-14]},{h:[76,55],t:9,a:[-4,84],b:[-4,84],l:[20,-70],m:[4,-24]}],loop:1,fast:1}},
RJ:function(){var a=[-16,62],b=[-16,70];return {k:[{h:[78,60],t:0,a:a,l:{p:[80,104]}},{h:[78,55],t:0,a:b,l:{p:[79,99]}},{h:[78,48],t:0,a:b,l:{p:[78,91]}},{h:[78,55],t:0,a:b,l:{p:[79,99]}}],loop:1,fast:1,rj:1}},
CY:function(){var k=[],i;for(i=0;i<6;i++){var a=i*60*R,q=function(b){return {p:[80+8*Math.sin(b),86-8*Math.cos(b)]}};k.push({h:[60,56],t:38,a:{p:[104,46]},l:q(a),m:q(a+Math.PI)})}return {k:k,loop:1,fast:1,pr:pad(50,63,68,63,5)+ln('M60 66L68 100M68 100H100M100 100L96 46M96 46h10M97 60L110 92L100 100M80 83L110 85M80 99L110 99')+'<circle class="eq" cx="110" cy="92" r="13"/><circle class="fx" cx="110" cy="92" r="3"/><circle class="fx" cx="80" cy="91" r="8"/>'}},
RW:function(){return {k:[{h:[86,91],t:26,a:[80,84],l:{p:[108,97]}},{h:[62,91],t:-16,a:[-36,80],l:{p:[103,97]}}],cb:[[148,82]],pr:ln('M34 104H150M146 104V74')+pad(116,88,110,104,4),dyn:function(J){return {pd:[[J.x-9,J.y+9,J.x+9,J.y+9]]}}}},
SW:function(){var q=function(u,l){return {h:[70,64],t:86,a:[u,u+22],b:[u-180,u-158],l:[-90+l,-94+l],m:[-90-l,-94-l]}};return {k:[q(100,6),q(10,-6),q(-80,6),q(-170,-6),q(-260,6)],cyc:1,x3:1,pr:ln('M4 74q8-5 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0')}},
CW:function(o){if(o.zer)return {k:[{h:[78,59],t:-2,a:[34,112],l:{p:[92,103]},m:{p:[64,99]}},{h:[78,58],t:-2,a:[34,112],l:{p:[78,104]},m:{p:[80,96]}},{h:[78,59],t:-2,a:[34,112],l:{p:[64,99]},m:{p:[92,103]}},{h:[78,58],t:-2,a:[34,112],l:{p:[80,96]},m:{p:[78,104]}}],loop:1,on:'el'};return {k:[{h:[78,59],t:3,a:HANG,l:{p:[94,102]},m:{p:[62,99]}},{h:[78,58],t:3,a:HANG,l:{p:[78,104]},m:{p:[80,96]}},{h:[78,59],t:3,a:HANG,l:{p:[62,99]},m:{p:[94,102]}},{h:[78,58],t:3,a:HANG,l:{p:[80,96]},m:{p:[78,104]}}],loop:1,g:'n',two:1}},
DG:function(o){var sled=function(x){return '<rect class="eq" x="'+x+'" y="84" width="20" height="16" rx="2"/>'+ln('M'+(x-5)+' 104h30')};if(o.back)return {k:[{h:[52,66],t:-16,a:[74,78],l:{p:[72,104]},m:{p:[42,102]}},{h:[50,68],t:-16,a:[74,78],l:{p:[56,96]},m:{p:[48,104]}},{h:[52,66],t:-16,a:[74,78],l:{p:[42,102]},m:{p:[72,104]}},{h:[50,68],t:-16,a:[74,78],l:{p:[48,104]},m:{p:[56,96]}}],loop:1,pr:sled(128),toSled:[128,94],arr:-1};if(o.fwd)return {k:[{h:[96,64],t:24,a:[-20,60],b:[30,100],l:{p:[112,103]},m:{p:[72,99]}},{h:[96,64],t:24,a:[30,100],b:[-20,60],l:{p:[72,99]},m:{p:[112,103]}}],pr:sled(14),harn:[34,94],arr:1};return {arr:1,k:[{h:[58,66],t:50,a:[74,80],l:{p:[72,103]},m:{p:[28,97]}},{h:[58,66],t:50,a:[74,80],l:{p:[28,97]},m:{p:[72,103]}}],pr:ln('M114 34V100M106 104h40')+'<rect class="eq" x="122" y="82" width="20" height="20" rx="2"/>'}},
TH:function(o){return {k:[{h:[76,58],t:-8,a:[172,186],l:{p:[88,104]},m:{p:[64,103]}},{h:[70,68],t:46,a:[34,42],l:{p:[88,104]},m:{p:[60,103]}}]}},
TC:function(){return {k:[{h:[74,60],t:0,a:[4,112],l:{p:[90,104]},m:{p:[62,103]}},{h:[78,60],t:8,a:[84,88],l:{p:[90,104]},m:{p:[62,103]}}]}},
TG:function(){return {k:[{h:[72,98],t:-90,a:[180,180],l:{p:[98,104]},m:[90,91]},{h:[68,98],t:-44,a:[180,180],b:{p:[26,104]},l:{p:[98,104]},m:[90,91]},{h:[70,81],t:0,a:[180,180],b:[8,10],l:{p:[93,104]},m:{p:[47,103]}},{h:[78,59],t:0,a:[180,180],b:[8,10],l:F0,m:F0}],uni:1}},
/* --- calisthenics --- */
FV:function(o){var l=o.tuck?[196,70]:[91,90];if(o.back)return {k:[{h:[100,32],t:90,a:{p:[132,2]},l:[-90,-91]},{h:[100,30],t:90,a:{p:[132,0]},l:[-90,-91]}].map(function(q){q.a=[172,176];return q}),prF2:barTop(-3,134),slow:1};return {k:[{h:[98,31],t:-90,a:{p:[65,-2]},l:l},{h:[98,29],t:-90,a:{p:[65,-2]},l:l}],prF2:barTop(-3,65),slow:1}},
PN:function(o){var l=o.tuck?[34,-92]:[-90,-91];return {k:[{h:[58,72],t:88,a:{p:[84,104]},l:l},{h:[58,71],t:87,a:{p:[84,104]},l:l}],slow:1}},
LS:function(o){var l=o.vs?[132,132]:[90,91],t=o.vs?-20:0;return {k:[{h:[74,88],t:t,a:{p:[78,88]},l:l},{h:[74,86],t:t,a:{p:[78,88]},l:l}],prF:ln('M66 91h24M70 91v15M86 91v15'),slow:1}},
HF:function(){return {v:'F',k:[{h:[60,46],tl:90,a:{p:[126,68]},b:{p:[126,24]},l:[-90,-90],m:[90,90]},{h:[60,44],tl:89,a:{p:[126,68]},b:{p:[126,24]},l:[-91,-91],m:[91,91]}],pr:'<path class="barr" d="M126 -12V106"/>',slow:1}}
};
function sm(q){var n=q.length,s='M'+n1(q[0][0])+' '+n1(q[0][1]),i;for(i=0;i<n;i++){var a=q[(i+n-1)%n],b=q[i],c=q[(i+1)%n],d=q[(i+2)%n];
  s+='C'+n1(b[0]+(c[0]-a[0])/6)+' '+n1(b[1]+(c[1]-a[1])/6)+' '+n1(c[0]-(d[0]-b[0])/6)+' '+n1(c[1]-(d[1]-b[1])/6)+' '+n1(c[0])+' '+n1(c[1])}return s+'z'}
function loc(ax,ay,dx,dy,fx,fy,L){return L.map(function(p){return [ax+dx*p[0]+fx*p[1],ay+dy*p[0]+fy*p[1]]})}
function seg(ax,ay,bx,by,f){var dx=bx-ax,dy=by-ay,l=Math.sqrt(dx*dx+dy*dy)||1;dx/=l;dy/=l;return sm(loc(ax,ay,dx,dy,dy,-dx,f(l)))}
function lens(a,b,o,w){return function(l){var A=a*l,B=b*l,m=(A+B)/2;return [[A,o],[m-(B-A)*.2,o-w],[m+(B-A)*.2,o-w],[B,o],[m+(B-A)*.2,o+w],[m-(B-A)*.2,o+w]]}}
/* essere fluido, metà macchia metà stickman: nessun vestito né tratto umano, ma i volumi dei muscoli sono al loro posto */
var SH_TH=function(l){return [[-4,0],[0,-5],[l*.36,-5],[l*.8,-3],[l+1,-2.7],[l+2.9,0],[l,3.1],[l*.72,4.1],[l*.35,5.2],[0,4.6]]},
 SH_SN=function(l){return [[-2.8,0],[0,-2.9],[l*.28,-4.7],[l*.6,-2.9],[l,-1.7],[l+1.6,0],[l,1.8],[l*.45,2.7],[0,3.1]]},
 SH_UA=function(l){return [[-3.6,0],[0,-3.7],[l*.5,-3.5],[l*.9,-2],[l+2,0],[l*.9,2],[l*.55,3.7],[l*.2,3.9],[0,3.7]]},
 SH_FA=function(l){return [[-2,0],[0,-2.3],[l*.3,-3],[l*.8,-1.6],[l+.6,-1.3],[l+1,0],[l+.6,1.3],[l*.8,1.6],[l*.3,2.8],[0,2.3]]};
var TORSO=[[-5,-1.5],[-2.4,-6.4],[4,-6],[12,-4.2],[23,-6.4],[31,-6.2],[36,-2.6],[37,1],[33.500,5],[26,7.200],[16,4.800],[6,4.900],[-2.500,4.200]];
/* dove sta ogni muscolo: [segmento, da, a, scostamento verso il davanti, semispessore] */
var MSC={qu:['th',.1,.88,2,2.4],fe:['th',.1,.88,-2.3,2.1],an:['th',.02,.6,-.2,1.9],ab:['th',-.16,.26,-.6,2.8],po:['sn',.04,.62,-2.2,1.9],bi:['ua',.18,.95,1.5,1.8],tr:['ua',.1,.95,-1.6,1.6],av:['fa',0,.75,0,2.1],
 sp:['ua',-.22,.36,.1,3],pe:['to',.6,.95,3.4,2.9],ad:['to',.08,.6,2.7,1.9],do:['to',.36,.86,-2.900,2.500],sc:['to',.6,.95,-3.200,2.300],lo:['to',.02,.36,-3.200,2.100],gl:['to',-.15,.18,-3,3.400],tz:['to',.82,1.14,-2,2],co:['to',1.02,1.24,0,1.900]};
/* margini da includere nell'inquadratura quando c'è un macchinario: [sinistra, destra, alto] */
var EXT={RN:[null,null,null],RJ:[24,136,-8],CD:[40,120,null],SX:[40,122,null],PR:[2,122,null],AF:[24,null,null],AL:[4,null,30],LM:[null,166,null],AS:[null,112,null],FK:[24,null,null],MW:[22,138,null],LE:[10,112,30],LC:[20,153,40],LK:[10,140,30],LT:[56,130,16],LP:[22,136,24],HK:[26,126,0],MP:[8,null,-2],DM:[26,null,26],SR:[null,160,50],LD:[null,128,-26],AM:[50,110,null],BF:[46,114,14],LR:[20,140,null],XO:[6,154,-18],CH:[2,158,null],DG:[8,152,null],CY:[null,126,null],TP:[null,116,-24],KC:[null,114,-22],SA:[null,150,-20],FL:[14,146,30],WC:[30,130,-10],ER:[34,126,null],PC:[null,null,null],DI:[46,114,null],HE:[24,null,null],RT:[null,136,null],SW:[4,136,null],CS:[null,126,null]};
/* ---- scheletro ---- */
function flexA(j,sx,sy){var u=Math.atan2(j[0]-sx,j[1]-sy)/R,f=Math.atan2(j[2]-j[0],j[3]-j[1])/R;return [u,f]}
function limb(sp,sx,sy,t,l1,l2,sg,mir,head,cx){
  if(sp.sc){l1*=sp.sc;l2*=sp.sc}if(sp.p||sp.hd){var q=sp.p||[head[0],head[1]],j=ik(sx,sy,q[0],q[1],l1,l2,sg);if(cx!=null){var k=ik(sx,sy,q[0],q[1],l1,l2,-sg);if(Math.abs(k[0]-cx)+k[1]*.3>Math.abs(j[0]-cx)+j[1]*.3)j=k}return j.concat([null])}
  var a=sp.w?[sp.w[0]-t,sp.w[1]-t]:sp,e=dv(a[0],l1*(a[2]==null?1:a[2])),h=dv(a[1],l2*(a[3]==null?1:a[3])),s=mir?-1:1;return [sx+e[0]*s,sy+e[1],sx+(e[0]+h[0])*s,sy+e[1]+h[1],a[4]==null?null:a[4]]}
function joints(p,D){
  var x=p.h[0],y=p.h[1],s=p.s||0,J={x:x,y:y,ph:0,t:p.t||0,toe:p.toe||null,toe2:p.toe2||null,tf:p.tf&&p.tf.length?p.tf:null,v:D.v||'S'};
  if(D.v){var tl=(p.tl||0)*R,ux=Math.sin(tl),uy=-Math.cos(tl),lx=Math.cos(tl),ly=Math.sin(tl),T=TO*(typeof p.tf==='number'?p.tf:1),E=D.v==='E',w=(E?12:10)*(p.sw==null?1:p.sw),cx=x+(E?0:T*ux),cy=(E?y-7:y+T*uy)+s,hw=5.200;
    J.tl=tl;J.tfs=typeof p.tf==='number'?p.tf:1;J.sx=cx;J.sy=cy;J.lat=[lx,ly];J.s1=[cx+w*lx,cy+w*ly];J.s2=[cx-w*lx,cy-w*ly];J.h1=[x+hw*lx,y+hw*ly];J.h2=[x-hw*lx,y-hw*ly];
    J.ht=(p.tl||0)*.85;var hd=D.bent?-2:12.800;J.hx=E?x:cx+Math.sin(J.ht*R)*hd;J.hy=E?y+1:cy-Math.cos(J.ht*R)*hd-s*.75;
    J.A=limb(p.a,J.s1[0],J.s1[1],0,UA,FA,-1,false,null,cx);J.A2=limb(p.b||p.a,J.s2[0],J.s2[1],0,UA,FA,-1,true,null,cx);
    if(!E){J.L=limb(p.l,J.h1[0],J.h1[1],0,TH,SH,1,false);J.L2=limb(p.m||p.l,J.h2[0],J.h2[1],0,TH,SH,1,true)}
    return J}
  var t=J.t*R,sx=x+TO*Math.sin(t),sy=y-TO*Math.cos(t)+s,ht=t+((p.hd||0)-(J.t>20&&J.t<120?Math.min(30,.45*(J.t-20)):0))*R;
  J.sx=sx;J.sy=sy;J.ht=ht/R;J.hx=sx+12.400*Math.sin(ht)+Math.cos(ht);J.hy=sy-12.400*Math.cos(ht)+Math.sin(ht);J.s1=[sx,sy];J.h1=J.h2=[x,y];
  var hp=[J.hx-3*Math.cos(ht)+2*Math.sin(ht),J.hy-3*Math.sin(ht)-2*Math.cos(ht)];
  J.A=limb(p.a,sx,sy,J.t,UA,FA,-1,false,hp);J.L=limb(p.l,x,y,J.t,TH,SH,1,false);
  var b=p.b||(D.two?p.a:null);J.s2=p.b?[sx,sy]:[sx+4.500,sy-1.500];if(b)J.A2=limb(b,J.s2[0],J.s2[1],J.t,UA,FA,-1,false,hp);
  var m=p.m;if(m)J.L2=limb(m,x,y,J.t,TH,SH,1,false);else if(D.belt){var a=flexA(J.L,x,y);if(p.l.p)J.L2=limb([a[0]+13,a[1]+13],x,y,0,TH,SH,1,false);}
  return J}
function raw(sp,J,leg){if(sp.w)return [sp.w[0]-J.t,sp.w[1]-J.t];if(!sp.p&&!sp.hd)return sp;var q=leg?J.L:J.A,u=flexA(q,leg?J.x:J.sx,leg?J.y:J.sy),d=u[1]-u[0];if(leg){while(d>1)d-=360;while(d<-359)d+=360}else{while(d<-1)d+=360;while(d>359)d-=360}return [u[0],u[0]+d]}
function mix(a,b,u){return a+(b-a)*u}
function lerpP(a,b,u,D){
  var o={h:[mix(a.h[0],b.h[0],u),mix(a.h[1],b.h[1],u)],t:mix(a.t||0,b.t||0,u),s:mix(a.s||0,b.s||0,u),hd:mix(a.hd||0,b.hd||0,u),tl:mix(a.tl||0,b.tl||0,u)},Ja,Jb;
  if(typeof a.tf==='number')o.tf=mix(a.tf,b.tf,u);else o.tf=a.tf||b.tf;
  if(a.toe||b.toe){var c=a.toe||b.toe,d=b.toe||a.toe;o.toe=[mix(c[0],d[0],u),mix(c[1],d[1],u)]}
  if(a.toe2||b.toe2){var c2=a.toe2||b.toe2,d2=b.toe2||a.toe2;o.toe2=[mix(c2[0],d2[0],u),mix(c2[1],d2[1],u)]}if(a.sw!=null||b.sw!=null)o.sw=mix(a.sw==null?1:a.sw,b.sw==null?1:b.sw,u);
  ['a','b','l','m'].forEach(function(k){var p=a[k],q=b[k];if(!p&&!q)return;p=p||q;q=q||p;
    if(p.p&&q.p){o[k]={p:[mix(p.p[0],q.p[0],u),mix(p.p[1],q.p[1],u)],sc:mix(p.sc||1,q.sc||1,u)};return}if(p.hd&&q.hd){o[k]=p;return}
    if(!D.v){if(p.p||p.hd||p.w)p=raw(p,Ja=Ja||joints(a,D),k==='l'||k==='m');if(q.p||q.hd||q.w)q=raw(q,Jb=Jb||joints(b,D),k==='l'||k==='m')}
    o[k]=[0,1,2,3,4].map(function(i){var z=i===2||i===3?1:0,v=p[i]==null?z:p[i],w=q[i]==null?z:q[i];return p[i]==null&&q[i]==null?null:mix(v,w,u)})});
  return o}
function poseAt(D,u){var K=D.k,n=K.length-1,x=u*n,i=Math.min(n-1,Math.floor(x));return lerpP(K[i],K[i+1],x-i,D)}
function frames(D){var F=frames0(D);F.forEach(function(J,i){J.ph=i/Math.max(1,F.length-1)});return F}
function frames0(D){var K=D.k,S=[],i,j,N=K.length>12?2:5;
  if(D.loop||D.cyc){var n=D.loop?K.length:K.length-1;for(i=0;i<n;i++)for(j=0;j<N;j++)S.push(joints(lerpP(K[i],K[(i+1)%K.length],j/N,D),D));S.push(joints(lerpP(K[0],K[0],0,D),D));return S}
  var T=[],M=K.length>2?22:14;for(i=0;i<=M;i++)T.push(joints(poseAt(D,ez(i/M)),D));return T.concat([T[M],T[M]],T.slice(0,M).reverse(),[T[0]])}
function toeOf(J,L,k){if(k===1&&J.toe)return J.toe;if(k===2&&J.toe2)return J.toe2;if(k===1&&J.tf)return [L[2]+J.tf[0]*9,L[3]+J.tf[1]*9];
  var dx=L[2]-L[0],dy=L[3]-L[1],d=Math.sqrt(dx*dx+dy*dy)||1;dx/=d;dy/=d;
  /* gamba quasi verticale vicino a terra: la punta tocca il pavimento, il tallone può essere sollevato */
  if(L[3]>93&&dy>.5){var z=106.500-L[3];return [L[2]+Math.sqrt(Math.max(30,90-z*z)),106.500]}
  /* altrimenti piede ad angolo retto con la gamba; se finirebbe sotto terra (ginocchio a terra) si distende all'indietro */
  if(L[3]-dx*8>109)return [L[2]+dx*9,Math.min(107,L[3]+dy*9+1.500)];return [L[2]+dy*7+dx*2,L[3]-dx*7+dy*2]}
/* ---- corpo ---- */
var TF=[[-5,0],[-4,4.500],[1,7.800],[5,7.900],[13,5.800],[22,8.400],[29,11],[34,10.500],[37,5],[39,0]];TF=TF.concat(TF.slice(1,9).reverse().map(function(q){return [q[0],-q[1]]}));
var MF={pe:[[27,4.800,4.200,4.600]],ad:[[11,0,8,3.200]],do:[[21,6.800,6.500,1.900]],sc:[[28,6,4.500,3]],tz:[[35.500,4.800,2.600,4]],lo:[[8,3.500,5,2]],co:[[40,0,3,2.200]]};
var ML={qu:['th',.08,.86,0,2.900],fe:['th',.15,.85,0,2.500],an:['th',.02,.62,-2.200,1.800],ab:['th',-.14,.28,2.800,2.400],gl:['th',-.16,.2,2,3],po:['sn',.06,.6,0,2.500],bi:['ua',.2,.92,0,2],tr:['ua',.14,.92,1,1.900],av:['fa',0,.75,0,2.200],sp:['ua',-.22,.36,.4,3.200]};
function M0(m){return MSC[m]?MSC[m][0]:''}
function parts(J,mus,sec){var o={},F=J.v!=='S';
  function leg(l,h,k,mir){o['th'+k]=seg(h[0],h[1],l[0],l[1],SH_TH);o['sn'+k]=seg(l[0],l[1],l[2],l[3],SH_SN);
    if(F){var dd=Math.atan2(l[2]-l[0],l[3]-l[1]),out=mir?-1:1,low=l[3]>92,fx=low?0:Math.sin(dd),fy=low?1:Math.cos(dd);o['ft'+k]=sm(loc(l[2],l[3],fx,fy,fy*out,-fx*out,[[-2.500,-1.800],[1,-2.800],[4.500,-3],[5.500,0],[4.800,4.600],[1.500,4],[-2.500,2]]));return}
    var tt=toeOf(J,l,k===''?1:2),dx=tt[0]-l[2],dy=tt[1]-l[3],d=Math.sqrt(dx*dx+dy*dy)||1;dx/=d;dy/=d;var px=l[0]-l[2],py=l[1]-l[3],fx2=-dy,fy2=dx;if(fx2*px+fy2*py>0){fx2=-fx2;fy2=-fy2}
    o['ft'+k]=sm(loc(l[2],l[3],dx,dy,fx2,fy2,[[-3.400,1.400],[-1.800,-1.800],[1.600,-2.200],[5.500,.2],[9.200,1.200],[10.600,3],[8.500,4.100],[3,3.900],[-2.200,4.100]]))}
  function arm(a,s,k){o['ua'+k]=seg(s[0],s[1],a[0],a[1],SH_UA);o['fa'+k]=seg(a[0],a[1],a[2],a[3],SH_FA);
    var dx=a[2]-a[0],dy=a[3]-a[1],d=Math.sqrt(dx*dx+dy*dy)||1;dx/=d;dy/=d;if(a[4]!=null){var g=Math.atan2(dx,dy)+a[4]*R;dx=Math.sin(g);dy=Math.cos(g)}
    var hs=F?.95:1;o['hn'+k]=sm(loc(a[2],a[3],dx,dy,dy,-dx,[[-2.600,-1.300],[.4,-2.900],[3.300,-2],[4,.6],[2,2.900],[-.6,2.600],[-2.600,1.300]].map(function(q){return [q[0]*hs,q[1]*hs]})))}
  if(J.L)leg(J.L,J.h1,'',false);arm(J.A,J.s1,'');if(J.L2)leg(J.L2,J.h2,'2',true);if(J.A2)arm(J.A2,J.s2,'2');
  var S0,ux,uy;
  if(J.v==='E'){o.to=sm([[64,74],[68,67],[75,64.500],[80,66],[85,64.500],[92,67],[96,74],[91,81],[69,81]].map(function(q){return [q[0],q[1]+J.y-80]}));if(mus==='pe')o.mu='M'+'67.500 70.500q3-5 8.500-4.500 3 .5 3 4.500-5 3.500-11.500 0zM92.500 70.500q-3-5-8.500-4.500-3 .5-3 4.500 5 3.500 11.500 0z'}
  else if(F){ux=Math.sin(J.tl);uy=-Math.cos(J.tl);var lx=J.lat[0],ly=J.lat[1],sc=J.tfs;o.to=sm(TF.map(function(q){var a=q[0]*sc;return [J.x+ux*a+lx*q[1],J.y+uy*a+ly*q[1]+(q[0]>30?(J.sy-(J.y+uy*TO*sc))*.6:0)]}));
    o.nk=sm(loc(J.sx,J.sy,ux,uy,lx,ly,[[-1,-4.500],[3,-3],[7,-2.600],[7,2.600],[3,3],[-1,4.500]]))}
  else{ux=J.sx-J.x;uy=J.sy-J.y;var ul=Math.sqrt(ux*ux+uy*uy)||1;ux/=ul;uy/=ul;o.to=sm(loc(J.x,J.y,ux,uy,-uy,ux,TORSO));
    var hr=J.ht*R,vx=Math.sin(hr),vy=-Math.cos(hr);o.nk=sm([].concat(loc(J.sx,J.sy,ux,uy,-uy,ux,[[-2,-3.600],[2,-2.600]]),loc(J.hx,J.hy,vx,vy,-vy,vx,[[-6.500,-2.500],[-3,-1.500],[-3,1.500],[-6.500,1.700]]),loc(J.sx,J.sy,ux,uy,-uy,ux,[[2,2.300],[-2,3.600]])));
    o.bl='M'+[[4,-6.500],[3,5.200]].map(function(q){return n1(J.x+ux*q[0]-uy*q[1])+' '+n1(J.y+uy*q[0]+ux*q[1])}).join('L')}
  function S1(k,far){var L=far?J.L2:J.L,A=far?J.A2:J.A,s=far?J.s2:J.s1,h=far?J.h2:J.h1;return {th:L&&[h[0],h[1],L[0],L[1]],sn:L&&[L[0],L[1],L[2],L[3]],ua:A&&[s[0],s[1],A[0],A[1]],fa:A&&[A[0],A[1],A[2],A[3]],to:[J.x,J.y,J.sx,J.sy]}[k]}
  function mu(m){if(!F){var M=MSC[m],q=S1(M[0]);return seg(q[0],q[1],q[2],q[3],lens(M[1],M[2],M[3]*(M[0]==='to'?-1:1),M[4]))}
    if(J.v==='E'&&MF[m])return '';
    if(MF[m]){var s='',lx=J.lat[0],ly=J.lat[1];MF[m].forEach(function(e){[1,-1].forEach(function(g){if(g<0&&!e[1])return;var c=[];for(var i=0;i<8;i++){var a=i*45*R;c.push([(e[0]+Math.cos(a)*e[2])*J.tfs,(e[1]+Math.sin(a)*e[3])*g])}s+=sm(c.map(function(z){return [J.x+ux*z[0]+lx*z[1],J.y+uy*z[0]+ly*z[1]]}))})});return s}
    var N=ML[m];if(!N)return '';var r='';[0,1].forEach(function(f){if(f&&J.one&&/ua|fa/.test(N[0]))return;var q=S1(N[0],f);if(q)r+=seg(q[0],q[1],q[2],q[3],lens(N[1],N[2],f?-N[3]:N[3],N[4]))});return r}
  if(MSC[mus]&&!o.mu)o.mu=mu(mus);(sec||[]).forEach(function(m,i){if(MSC[m])o['m'+i]=mu(m)});
  return o}
/* testa: una goccia con due occhi, e un ricciolo d'inchiostro che ondeggia; con lo sforzo gli occhi si stringono e schizza qualche goccia */
var HDP='M-7.300.4C-7.500-4.700-4.300-7.900.3-7.900 5-7.900 7.800-4.600 7.700-.2 7.600 4.300 4.700 7.300.6 7.400-3.900 7.500-7.100 4.700-7.300.4z';
function headSVG(mood,an,dur){var ef=mood==='e',st=an&&ef,kt='0;0.28;0.62',an1=function(v){return st?'<animate attributeName="opacity" dur="'+dur+'s" repeatCount="indefinite" calcMode="discrete" keyTimes="'+kt+'" values="'+v+'"/>':''};
  var c0='M-7.300 1.500C-8.600-2.200-10.600-4.600-14.600-6.400-9.600-8.200-3.600-9.200 1.600-7.800z',c1='M-7.300 1.500C-9-1.400-11-2.600-15.200-3.200-10.800-6.600-4.600-9.400 1.600-7.800z';
  var curl='<path class="CL" d="'+c0+'">'+(an?'<animate attributeName="d" dur="1.900s" repeatCount="indefinite" values="'+c0+';'+c1+';'+c0+'" calcMode="spline" keyTimes="0;0.5;1" keySplines=".4 0 .6 1;.4 0 .6 1"/>':'')+'</path>';
  var hd='<path class="CL" d="'+HDP+'"/>',eyes=mood==='r'?'<path class="d2" d="M.4-.1q1.300 1.500 2.700 0M4.700-.2q1 1.300 2 .1"/>'
   :'<g'+(st?'':ef?' opacity="0"':'')+'>'+an1('1;0;1')+'<ellipse class="ey" cx="1.700" cy="-.6" rx="1.250" ry="2.100"/><ellipse class="ey" cx="5.500" cy="-.7" rx="1" ry="1.900"/></g>'+(ef?'<g'+(st?' opacity="0"':'')+'>'+an1('0;1;0')+'<ellipse class="ey" cx="1.700" cy="-.3" rx="1.700" ry=".75"/><ellipse class="ey" cx="5.600" cy="-.4" rx="1.300" ry=".7"/><path class="d2" d="M-.4-2.100l3.500.5M4.600-1.700l2.400-.5"/></g>':'');
  var sp=ef?'<g'+(st?' opacity="0"':'')+'>'+an1('0;1;0')+'<path class="hi" d="M-13-11.500q2 1.900.5 3.200-1.600.7-2-.9-.1-1.300 1.500-2.300z"/><circle class="hi" cx="-8.800" cy="-11.800" r="1"/><circle class="hi" cx="-16.800" cy="-9.200" r=".8"/></g>':'';
  return {o:curl.replace('CL','ot')+hd.replace('CL','ot'),f:curl.replace('CL','bd')+hd.replace('CL','bd')+eyes+sp}}
/* testa di fronte: due occhi alla stessa altezza */
function headF(mood,an,dur,E){var ef=mood==='e',st=an&&ef,kt='0;0.28;0.62',a1=function(v){return st?'<animate attributeName="opacity" dur="'+dur+'s" repeatCount="indefinite" calcMode="discrete" keyTimes="'+kt+'" values="'+v+'"/>':''};
  var c0='M-7.200-1.500C-7.600-6.500-5-10.500 1-14.500 0-10.800 2.200-9.200 5.400-5.800z',c1='M-7.200-1.500C-8.400-6.300-7-11-2.500-15.200-2.400-11.400 1.200-9.600 5.400-5.800z';
  var body='<path class="CL" d="'+c0+'">'+(an?'<animate attributeName="d" dur="1.900s" repeatCount="indefinite" values="'+c0+';'+c1+';'+c0+'" calcMode="spline" keyTimes="0;0.5;1" keySplines=".4 0 .6 1;.4 0 .6 1"/>':'')+'</path><circle class="CL" r="7.500"/>';
  if(E)body='<circle class="CL" r="7.600"/><path class="CL" d="M-5 5.500Q-3.500 11.500 3 14 2 10.500 5.200 5.400z"/>';
  var y=E?-3.600:-.4,op='<g'+(st?'':ef?' opacity="0"':'')+'>'+a1('1;0;1')+'<ellipse class="ey" cx="-2.700" cy="'+y+'" rx="1.200" ry="2"/><ellipse class="ey" cx="2.700" cy="'+y+'" rx="1.200" ry="2"/></g>',sq=ef?'<g'+(st?' opacity="0"':'')+'>'+a1('0;1;0')+'<ellipse class="ey" cx="-2.800" cy="'+y+'" rx="1.600" ry=".7"/><ellipse class="ey" cx="2.800" cy="'+y+'" rx="1.600" ry=".7"/></g>':'';
  if(mood==='r'){op='<path class="d2" d="M-4-.4q1.300 1.500 2.600 0M1.400-.4q1.300 1.500 2.600 0"/>';sq=''}
  return {o:body.replace(/CL/g,'ot'),f:body.replace(/CL/g,'bd')+op+sq}}
/* ---- attrezzi ---- */
function plate(r){return '<circle r="'+r+'" class="eqf"/><circle r="'+n1(r*.62)+'" class="eq3"/><circle r="2.600" class="eq2"/>'}
function eqNear(e,D,neu){ /* disegno centrato sulla mano; neu = manubrio visto per il lungo, ruota con l'avambraccio */
  if(e==='b')return plate(D.big?14:11);if(e==='z')return plate(8);if(e==='m')return D.smith&&!D.nob?plate(11):'';
  if(e==='d')return neu?'<rect x="-9" y="-1.600" width="18" height="3.200" rx="1.600" class="eq2"/><rect x="-11" y="-5.500" width="6" height="11" rx="2" class="eqf"/><rect x="5" y="-5.500" width="6" height="11" rx="2" class="eqf"/>':'<circle r="6.400" class="eqf"/><circle r="3.800" class="eq3"/><circle r="1.500" class="eq2"/>';
  if(e==='k')return '<path d="M-4 2q-1.500-6 4-6t4 6" class="eqs"/><circle cy="8" r="7" class="eqf"/>';if(e==='p')return '<circle r="8.500" class="eqf"/><path d="M-8.500 0q8.500 5 17 0M0-8.500q-4 8.500 0 17" class="eq3"/>';
  if(e==='o')return D.oe?plate(9):'';return ''}
var OE={DL:1,OL:1,CW:1,LF:1,CU:1,OP:1,SU:1,TO:1,SF:1,WR:1,TW:1,CR:1,LR:1};
var NOEQ={PL:1,SP:1,PU:1,QK:1,MC:1};
var SMITH={TI:1,DL:1,SQ:1,LU:1,BP:1,OS:1,HG:1,RO:1,CA:1,OL:1,UR:1,SH:1,TK:1,OP:1,PS:1,HT:1};
/* opt: anim, ghost (posa di partenza tratteggiata), at (istante 0-1), sec (muscoli secondari), v (varianti da exVar) */
window.exFig=function(pat,eq,mus,opt){opt=opt||{};eq=eq||'c';var V=opt.v||{},code=P[pat]?pat:'SS',D=P[code](V,eq);D.oe=OE[code];D.smith=SMITH[code];if(V.uni)D.two=0;
  if(eq==='e'&&!D.cb&&!D.v&&!D.belt&&!D.dyn&&D.on!=='no'&&'SQ HG GM DL'.indexOf(code)>=0)D.cb=[[80,107]];if(eq!=='v'&&eq!=='e'&&!/^(SR|LD|KC|TP|SA|RW|FP|PT)$/.test(code))D.cb=null;if(eq!=='v'&&eq!=='e'&&code!=='LK')D.cbl=null;
  var an0=!!opt.anim,fr=an0?frames(D):[joints(poseAt(D,opt.at!=null?opt.at:1),D)],dur=D.dur?D.dur:D.slow?6:D.fast?(D.loop?1.500:1.200):D.cyc?3.200:D.k.length>3?4.600:3.400;if(!an0)fr[0].ph=opt.at!=null?opt.at:.75;fr.forEach(function(J){J.one=D.one});
  function an(attr,vals){return an0?'<animate attributeName="'+attr+'" dur="'+dur+'s" repeatCount="indefinite" values="'+vals.join(';')+'"/>':''}
  var sec=opt.sec||[],PT=fr.map(function(J){return parts(J,mus,sec)});
  function pt(k,cls){var v=PT.map(function(o){return o[k]});if(!v[0])return '';return '<path class="'+cls+'" d="'+v[0]+'">'+an('d',v)+'</path>'}
  function all(L,cls){return L.map(function(k){return pt(k,cls)}).join('')}
  function mus1(segs){return sec.map(function(m,i){return segs.indexOf(M0(m))>=0?pt('m'+i,'hi2'):''}).join('')+(segs.indexOf(M0(mus))>=0?pt('mu','hi'):'')}
  function mv(g,vals,type){return '<g transform="'+type+'('+vals[0]+')">'+(an0?'<animateTransform attributeName="transform" type="'+type+'" dur="'+dur+'s" repeatCount="indefinite" values="'+vals.join(';')+'"/>':'')+g+'</g>'}
  function mvp(g,f){return mv(g,fr.map(function(J){var q=f(J);return n1(q[0])+' '+n1(q[1])}),'translate')}
  function mpath(cls,f){var v=fr.map(f);return '<path class="'+cls+'" d="'+v[0]+'">'+an('d',v)+'</path>'}
  var chk=[0,.25,.5,.75,1].map(function(u){return joints(poseAt(D,u),D)}).concat(fr);
  function crop(){var a=1e3,b=-1e3,t=1e3,x=EXT[code]||[];chk.forEach(function(J){var q=[[J.hx,J.hy-3],[J.x,J.y],[J.A[0],J.A[1]],[J.A[2],J.A[3]]];if(J.L)q.push([J.L[0],J.L[1]],[J.L[2],J.L[3]]);if(J.L2)q.push([J.L2[2],J.L2[3]]);if(J.A2)q.push([J.A2[2],J.A2[3]]);q.forEach(function(z){a=Math.min(a,z[0]);b=Math.max(b,z[0]);t=Math.min(t,z[1])})});
    a-=15;b+=16;t-=15;if(x[0]!=null)a=Math.min(a,x[0]);if(x[1]!=null)b=Math.max(b,x[1]);if(x[2]!=null)t=Math.min(t,x[2]);var bt=112,h=Math.max(bt-t,86),w=b-a;if(w<h*1.250){var d=(h*1.250-w)/2;a-=d;w=h*1.250}else h=w/1.250;return n1(a)+' '+n1(bt-h)+' '+n1(w)+' '+n1(h)}
  var mood=D.slow?'r':D.fast||D.cyc||code==='CW'?'s':'e',F=!!D.v,s='<svg viewBox="'+crop()+'" class="exf" aria-hidden="true">'+(D.pr||'')+(D.aq?'':'<path class="gr" d="M-60 110H260"/>');
  function dyn(part){if(!D.dyn)return '';var q=fr.map(D.dyn),o='';
    if(part==='b'){(q[0].b||[]).forEach(function(z,i){o+=mpath('fx',function(J){return D.dyn(J).b[i]})});(q[0].bc||[]).forEach(function(z,i){o+=mvp('<circle class="eq" r="'+z[2]+'"/>',function(J){return D.dyn(J).bc[i]})});
      (q[0].pd||[]).forEach(function(z,i){var f=function(J){var w=D.dyn(J).pd[i];return 'M'+n1(w[0])+' '+n1(w[1])+'L'+n1(w[2])+' '+n1(w[3])};o+=mpath('pdo p5',f)+mpath('pdi p2',f)})}
    else (q[0].c||[]).forEach(function(z,i){o+=mvp('<circle class="eqf" r="'+z[2]+'"/><circle class="eq2" r="'+n1(z[2]*.3)+'"/>',function(J){return D.dyn(J).c[i]})});return o}
  s+=dyn('b');
  if(D.rj)s+=mpath('rp2',function(J){var g=(180-360*J.ph)*R,x=J.A[2],y=J.A[3],dx=Math.sin(g),dy=Math.cos(g),l=56-4*Math.abs(dx),px=dy*9,py=-dx*9;return 'M'+n1(x)+' '+n1(y)+'Q'+n1(x+dx*l*.55+px)+' '+n1(y+dy*l*.55+py)+' '+n1(x+dx*l)+' '+n1(y+dy*l)+'Q'+n1(x+dx*l*.55-px)+' '+n1(y+dy*l*.55-py)+' '+n1(x)+' '+n1(y)});
  if(D.toSled)s+=mpath('cb',function(J){return 'M'+n1(J.A[2])+' '+n1(J.A[3])+'L'+D.toSled[0]+' '+D.toSled[1]});
  if(D.harn)s+=mpath('cb',function(J){return 'M'+n1(J.x-3)+' '+n1(J.y-8)+'L'+D.harn[0]+' '+D.harn[1]});
  if(D.arr){var ax=D.arr<0?[96,68]:D.harn?[122,148]:[108,136];s+='<path class="arr" d="M'+ax[0]+' 12H'+ax[1]+'M'+(ax[1]-6*D.arr)+' 7L'+ax[1]+' 12L'+(ax[1]-6*D.arr)+' 17"/>'}
  function lmPl(){return D.plm?[14,20].map(function(q){return mpath('pdo p5',function(J){var dx=J.A[2]-D.lm[0],dy=J.A[3]-D.lm[1],d=Math.sqrt(dx*dx+dy*dy);dx/=d;dy/=d;var x=J.A[2]-dx*q,y=J.A[3]-dy*q;return 'M'+n1(x-dy*11)+' '+n1(y+dx*11)+'L'+n1(x+dy*11)+' '+n1(y-dx*11)})}).join(''):''}
  if(opt.ghost&&!D.slow&&!D.loop){var gj=joints(poseAt(D,0),D),g=parts(gj,'');s+='<g class="gh">'+(F?['ua','fa','ua2','fa2']:['to','th','sn','ua','fa']).map(function(k){return g[k]?'<path d="'+g[k]+'"/>':''}).join('')+(F?'':'<circle cx="'+n1(gj.hx)+'" cy="'+n1(gj.hy)+'" r="7.600"/>')+'</g>'}
  function cable(q,to){return mpath('cb',function(J){var z=to(J);return 'M'+q[0]+' '+q[1]+'L'+n1(z[0])+' '+n1(z[1])})+'<circle class="fd" cx="'+q[0]+'" cy="'+q[1]+'" r="3"/>'}
  function cabs(){return (D.cb||[]).map(function(q){if(D.oneArm&&q[2]==='b')return '';return cable(q,q[2]==='b'?function(J){return [J.A2[2],J.A2[3]]}:function(J){return [J.A[2],J.A[3]]})}).join('')}
  if(D.cbl)s+=cable(D.cbl,function(J){return [J.L[2],J.L[3]]});
  if(!F)s+=cabs();
  if(D.lm)s+=mpath('barr',function(J){return 'M'+D.lm[0]+' '+D.lm[1]+'L'+n1(J.A[2])+' '+n1(J.A[3])});
  if(D.rope)s+=mpath('rp2',function(J){return 'M'+n1(J.A[2])+' '+n1(J.A[3])+'Q120 '+n1(J.A[3]+34)+' 160 104'})+mpath('rp2',function(J){return 'M'+n1(J.A2[2])+' '+n1(J.A2[3])+'Q120 '+n1(J.A2[3]+34)+' 160 104'});
  if(D.rings)s+=mpath('cb',function(J){return 'M'+n1(J.A[2])+' '+n1(J.A[3])+'L108 -30'});
  var hv=fr.map(function(J){return n1(J.hx)+' '+n1(J.hy)}),hr=fr.map(function(J){return n1(J.ht)}),H0=F?headF(mood,an0,dur,D.v==='E'):headSVG(mood,an0,dur);
  function H(k){return mv(mv(H0[k],hr,'rotate'),hv,'translate')}
  var neu=D.g==='n'&&eq==='d',E1=eqNear(eq,D,neu),haveE=E1&&D.on!=='no'&&!NOEQ[code];
  function hold(far){var A=function(J){return far?J.A2:J.A};if(neu)return mv(mv(E1,fr.map(function(J){var a=A(J);return n1(-Math.atan2(a[2]-a[0],a[3]-a[1])/R)}),'rotate'),fr.map(function(J){var a=A(J),d=Math.atan2(a[2]-a[0],a[3]-a[1]);return n1(a[2]+Math.sin(d)*1.500)+' '+n1(a[3]+Math.cos(d)*1.500)}),'translate');
    return mvp(E1,function(J){var a=A(J),d=Math.atan2(a[2]-a[0],a[3]-a[1])+(a[4]||0)*R;return [a[2]+Math.sin(d)*(a[4]!=null?4.500:1.500),a[3]+Math.cos(d)*(a[4]!=null?4.500:1.500)]})}
  var A3=['ua','fa','hn'],A4=['ua2','fa2','hn2'];
  if(F){
    if(D.v==='E')s+=ln('M66 80L60 98M94 80L100 98')+'<path class="ot" d="M66 82L62 104M94 82L98 104"/><g class="far"><path class="lgo" d="M70 80L62 82 60 104M90 80L98 82 100 104"/><path class="lgi" d="M70 80L62 82 60 104M90 80L98 82 100 104"/></g>'.replace(/<path class="ot"[^>]*>/,'')+pad(68,86,92,86,7)+ln('M80 90V106M68 106h24')+(D.tag?'<text class="dg" x="106" y="104">panca '+Math.abs(D.tag)+'°</text>':'');
    var B=D.v==='E'?['to']:['nk','to','th','sn','ft','th2','sn2','ft2'];
    function armsF(){return all(A3.concat(A4),'ot')+mvp('<circle r="3" class="bd"/>',function(J){return J.s1})+mvp('<circle r="3" class="bd"/>',function(J){return J.s2})+all(A3.concat(A4),'bd')+mus1(['ua','fa'])}
    if(D.bent)s+=all(['to','th','sn','ft','th2','sn2','ft2'],'ot')+all(['to','th','sn','ft','th2','sn2','ft2'],'bd')+mus1(['th','sn','to'])+armsF()+H('o')+H('f');
    else s+=all(B,'ot')+H('o')+all(B,'bd')+mus1(['to','th','sn'])+(D.v==='E'?'':H('f'))+armsF()+(D.v==='E'?H('o')+H('f'):'');
    s+=cabs();
    if(D.band)s+=mpath('cb',function(J){return 'M'+n1(J.A2[2])+' '+n1(J.A2[3])+'L'+n1(J.A[2])+' '+n1(J.A[3])});
    if(D.bandL)s+=mpath('cb',function(J){return 'M'+n1(J.L2[0]-3)+' '+n1(J.L2[1])+'L'+n1(J.L[0]+3)+' '+n1(J.L[1])+'M'+n1(J.L2[2]-2)+' '+n1(J.L2[3]-3)+'L'+n1(J.L[2]+2)+' '+n1(J.L[3]-3)});
    if(D.wheel){haveE=false;s+=mvp('<circle class="eqf" r="13"/>',function(J){return [80,36]})+mpath('eq3 whl',function(J){var g=Math.atan2(J.A[3]-36,J.A[2]-80),o='';for(var i=0;i<3;i++){var q=g+i*Math.PI/3,c=Math.cos(q)*13,d=Math.sin(q)*13;o+='M'+n1(80-c)+' '+n1(36-d)+'L'+n1(80+c)+' '+n1(36+d)}return o})+'<circle class="eq2" cx="80" cy="36" r="3"/>'+[0,1].map(function(k){return mvp('<circle class="hnd" r="3.200"/>',function(J){var a=k?J.A2:J.A;return [a[2],a[3]]})}).join('')}
    if(haveE&&code==='LR'&&eq==='d'){ /* braccia un po' avanti: il manubrio si vede di tre quarti */
      s+=[0,1].map(function(k){if(k&&D.one)return '';var f=function(sg){return function(J){var a=k?J.A2:J.A,q=k?J.s2:J.s1,m=k?-1:1,e=Math.min(1,Math.abs(a[0]-q[0])/17);return [a[2]-m*sg*(1+3.800*e),a[3]+sg*(1+1.200*e)]}};
        return mvp('<circle class="eqf" r="5.200"/>',f(-1))+mpath('barr',function(J){var u=f(-1)(J),w=f(1)(J);return 'M'+n1(u[0])+' '+n1(u[1])+'L'+n1(w[0])+' '+n1(w[1])})+mvp('<circle class="eqf" r="6.800"/><circle class="eq3" r="4"/><circle class="eq2" r="1.500"/>',f(1))}).join('');haveE=false}
    if(haveE){
      if((eq==='b'||eq==='m')&&!D.join){var y0=D.s0?function(J){return [J.s1[0]+20,J.s1[1]-1,J.s2[0]-20,J.s2[1]-1]}:function(J){return [J.A[2]+17,J.A[3]+1,J.A2[2]-17,J.A2[3]+1]};
        s+=mpath('barr',function(J){var q=y0(J);return 'M'+n1(q[0])+' '+n1(q[1])+'L'+n1(q[2])+' '+n1(q[3])})+[0,2].map(function(i){return mvp('<rect class="eqf" x="-2.500" y="-10" width="5" height="20" rx="2"/>',function(J){var q=y0(J);return [q[i]+(i?3:-3),q[i+1]]})}).join('')}
      else if(D.join)s+=mvp(eq==='b'?plate(8):E1,function(J){return [J.A[2]+1,J.A[3]+1]});
      else if(D.two2)s+=hold(true);else s+=hold(false)+(D.one||D.oneArm?'':hold(true))}
    return s+dyn('c')+'</svg>'}
  /* ---- vista di lato: lontano, zavorra, corpo, braccio vicino, attrezzo ---- */
  s+='<g class="far">'+(PT[0].ua2?(haveE&&D.two&&neu?hold(true):'')+all(A4,'ot')+all(A4,'bd')+(haveE&&D.two&&!neu?hold(true):''):'')+(PT[0].th2?all(['th2','sn2','ft2'],'ot')+all(['th2','sn2','ft2'],'bd'):'')+'</g>';
  if(D.belt)s+=mpath('chn',function(J){return 'M'+n1(J.x-4)+' '+n1(J.y)+'L'+n1(J.x+3)+' '+n1(Math.min(92,J.y+22))+'L'+n1(J.x+7)+' '+n1(J.y)})+mvp(plate(9),function(J){return [J.x+3,Math.min(97,J.y+27)]});
  if(D.cyc)s=s.replace(/$/,'');
  var B2=['nk','to','th','sn','ft'];
  s+=all(B2,'ot')+H('o')+all(B2,'bd')+mus1(['to','th','sn'])+H('f');
  if(D.belt)s+=pt('bl','blt');
  s+=(D.prF||'');
  var onb=D.on&&D.on!=='no'&&D.on!=='wh';
  if(D.stone)s+=mvp('<circle class="eqf" r="13"/><path class="eq3" d="M-7-4q3-5 8-5M-3 6q5 2 8-2"/>',function(J){return [J.A[2]-4,Math.min(95,J.A[3]+1)]});
  if(haveE&&!onb&&neu)s+=hold(false);
  if(D.prF2)s+=D.prF2;
  var LG=['th','sn','ft'];
  s+=all(A3,'ot')+mvp('<circle r="3" class="bd"/>',function(J){return J.s1})+all(A3,'bd')+mus1(['ua','fa']);
  if(eq==='v'&&(D.cb||D.cbl)&&D.cb)s+=mvp('<circle r="2.600" class="eqf"/>',function(J){return [J.A[2],J.A[3]]});
  s+=lmPl();
  if(D.stone)s+='';
  if(D.aq)s+='<path class="wat" d="M-60 32q8-5 16 0'+'t16 0'.repeat(18)+'V200H-60z"/><path class="rp2" d="M-60 32q8-5 16 0'+'t16 0'.repeat(18)+'"/>';
  if(D.on==='wh')s+=D.rings?'':mvp(plate(eq==='b'?11:8),function(J){return [J.A[2]+2,Math.min(J.A[3]+1,98)]});
  else if(haveE){if(onb)s+=mvp(E1,function(J){var t=J.t*R,fx=Math.cos(t),fy=Math.sin(t),ux=Math.sin(t),uy=-Math.cos(t);return D.on==='sh'?[J.sx-fx*5.500+ux*2,J.sy-fy*5.500+uy*2]:D.on==='fd'?[J.sx+fx*7+ux*1.500,J.sy+fy*7+uy*1.500]:D.on==='hi'?[J.x+2,J.y-10]:D.on==='kn'?[J.L[0]-4,J.L[1]-8]:[J.A[0]+3,J.A[1]-5]});else if(!neu)s+=hold(false)}
  /* braccia e peso fra le gambe: la gamba vicina passa davanti */
  if(D.btw)s+=all(LG,'ot')+all(LG.concat(['to']),'bd')+mus1(['to','th','sn'])+pt('ua','ot')+mvp('<circle r="3" class="bd"/>',function(J){return J.s1})+pt('ua','bd')+mus1(['ua']);
  if(0)s+='<path class="rp2" d="M88 48C120-60 40-60 72 48">'+(an0?'<animate attributeName="d" dur="1.200s" repeatCount="indefinite" values="M88 48C120-60 40-60 72 48;M88 48C124 40 36 40 72 48;M88 48C120 140 40 140 72 48;M88 48C124 40 36 40 72 48;M88 48C120-60 40-60 72 48"/>':'')+'</path>';
  return s+dyn('c')+'</svg>'};
/* ================= DAL NOME ALLA FIGURA =================
   schema e varianti ricavati dal nome italiano; own = nome nella scheda della persona, da cui si leggono i gradi */
window.exVar=function(m,own){
  var n=' '+m[0].toLowerCase()+' ',w=n+' '+String(own||'').toLowerCase()+' ',p=m[2],e=m[3],v={},has=function(r){return r.test(n)},T=function(c){p=c};
  var g=String(own||'').match(/(\d{1,2})\s*(?:°|gradi)/);v.deg=g?+g[1]:null;
  if(/a un braccio|a una mano|un solo|singolo/.test(w))v.uni=1;if(/martello|neutra|palm[oi] intern/.test(w))v.neu=v.ham=1;
  if(/sedut[oa]|seduta rialzata/.test(n)&&p!=='SR')v.sit=1;
  var dec=has(/declinat/),inc=has(/inclinat/);
  if(p==='LP'&&has(/chair squat/)){p='SQ';v.fwd=1}
  if(p==='SQ'){if(has(/sissy/))T('SI');else if(has(/wall sit/))T('WS');else if(has(/cintura|belt/))v.belt=1}
  else if(p==='SF'){if(has(/zercher/))T('ZS');v.fr=has(/frankenstein/)}
  else if(p==='SO'){if(has(/thruster|wall ball/))T('TR')}
  else if(p==='LU'){if(has(/step-up/))T('SU');else if(has(/bulgar|sospensione/))v.bulg=1}
  else if(p==='LP'){if(has(/calf/))v.calf=1;else if(has(/hack|pendulum|squat alla macchina|squat sdraiato/))T('HK')}
  else if(p==='LC'){if(has(/seduto/))T('LK')}
  else if(p==='AB'){if(has(/leg curl/))T('LT');else if(has(/abductor|adductor/)){T('AM');v.add=has(/adductor/)}else if(has(/estensione|posteriore/))T('AE');else if(has(/flessione/))T('AF');else if(has(/monster/))T('MW');else if(has(/sdraiato di lato/))T('AL');else{T('AA');v.add=has(/adduzion/)}}
  else if(p==='HG'){if(has(/good morning da seduto/))T('GS');else if(has(/good morning/))T('GM');else if(has(/pull-through/))T('PT');else if(has(/swing|otto|passaggio/))T('KS');else if(has(/una gamba/))T('HS')}
  else if(p==='HT'){if(has(/leg curl|scivolate/))T('SC');else if(has(/ponte|glute bridge|bacino/))T('GB')}
  else if(p==='CA'){if(has(/tibial/))T('TI');if(has(/monopodalico/))v.uni=1}
  else if(p==='QK'){if(has(/bird/))T('BD')}
  else if(p==='NH'){if(has(/inverso/))T('NR')}
  else if(p==='BP'||p==='IP'){T('BP');if(has(/floor/))v.floor=1;if(v.deg==null)v.deg=m[2]==='IP'?(has(/alzata di spalle/)?30:30):dec?-15:0;else if(dec&&v.deg>0)v.deg=-v.deg}
  else if(p==='MP'){v.up=inc;v.dn=dec}
  else if(p==='OP'){if(has(/landmine/))T('LM');else if(has(/z press/))T('ZP');else if(v.sit||has(/anti-gravity|para press/)||has(/alla macchina/)){T('OS');v.lev=has(/alla macchina/)}}
  else if(p==='PU'){if(has(/inclinati|mani rialzate|trx|body-up/))v.hands=1;if(has(/declinati|piedi/))v.feet=1;if(has(/anelli|trx/)){v.ring=1;v.hands=0}}
  else if(p==='HP'){if(has(/pike/))T('PK');else if(has(/^ verticale/))T('HH')}
  else if(p==='FL'){if(has(/machine/))T('BF');else if(v.deg==null)v.deg=dec?-15:inc?30:0}
  else if(p==='XO'){if(has(/pallof/))T('PR');else if(has(/chest press|boxe|sacco|svend|compressioni/))T('XP');v.low=has(/bassi/)}
  else if(p==='DI'){if(has(/panche/))T('DB');else if(has(/macchina/))T('DM');else if(has(/zavorrat/))v.belt=1;else if(has(/anelli/))v.ring=1}
  else if(p==='LR'){if(has(/battle/))T('RP');else if(has(/car drivers/))T('CD');else if(has(/frontal|manubrio |su panca inclinata con (manubri|bilanciere)/)&&!has(/laterali e/)){T('LF');v.over=has(/sopra la testa/);if(v.deg==null)v.deg=inc?45:null}v.y=has(/ a y /)}
  else if(p==='SB'){if(has(/windmill|bent press/))T('WM');else if(e==='b')T('SX')}
  else if(p==='ER'){if(has(/face pull|rematore/))T('FP');else if(has(/pull-apart/))T('PA');else if(has(/pec deck/)){T('BF');v.rev=1}else if(has(/cuban/))T('CP');v.int=has(/interna/)}
  else if(p==='RO'){v.pen=has(/pendlay/)||/dead-stop|pendlay/.test(w);if(has(/landmine|t-bar con maniglia|meadows/))v.lm=1;else if(has(/inclinata|appoggio/)){T('RC');v.deg=v.deg==null?35:v.deg}else if(has(/prono/)){T('RC');v.deg=0}else if(has(/a un braccio con (manubrio|kettle)|kroc/))T('R1')}
  else if(p==='IR'){v.ring=has(/anelli|trx|cinghie|sospensione/)}
  else if(p==='PD'){v.belt=has(/zavorrat/);v.ring=has(/anelli/);v.band=has(/elastico/)}
  else if(p==='MU'){v.ring=has(/anelli/)}
  else if(p==='PO'){if(v.deg==null)v.deg=dec?-15:inc?30:0}
  else if(p==='CU'){if(has(/cavi alti/))T('CH');v.back=has(/bayesian/)}
  else if(p==='CI'){if(v.deg==null)v.deg=has(/supino/)?20:50}
  else if(p==='PC'){if(has(/prono|spider/)){T('RC');v.curl=1;v.deg=v.deg==null?(has(/panca alta/)?0:45):v.deg}else if(has(/concentrazione/))T('CC');else if(has(/un braccio sulla panca inclinata/)){T('CI');v.deg=50}}
  else if(p==='TK'){if(v.deg==null)v.deg=dec?-15:inc?30:0}
  else if(p==='WR'){v.inv=has(/inverso/)}
  else if(p==='CR'){v.situp=has(/sit-up/);v.pr=has(/otis|distensione/);v.ball=e==='s'&&!has(/gambe/)}
  else if(p==='RV'){if(has(/dead bug/))T('BG');else if(has(/scissor/))T('SK');else if(has(/raccolta delle gambe|alzate delle gambe/))T('RS')}
  else if(p==='LG'){v.knee=has(/ginocchi/);v.alt=has(/alternat/)}
  else if(p==='HA'){v.one=has(/un braccio/)}
  else if(p==='CW'){v.zer=has(/conan/)}
  else if(p==='RN'){v.aq=has(/acqua/)}
  else if(p==='DG'){v.back=has(/indietro/);v.fwd=!v.back&&has(/traino/)}
  else if(p==='FR'){v.z=has(/tibiale/)?'qu':{an:'an',ab:'qu',qu:'qu',fe:'leg',po:'leg',gl:'leg'}[m[4]]||'bk'}
  else if(p==='RT'){v.ring=has(/trx/)}
  else if(p==='TW'){if(has(/pallof/)){T('PR');v.rot=1}else if(has(/bicicletta|ginocchio|obliqu|incrociato|jackknife/))T('BC');else if(has(/cavo|landmine|judo|pirate|spell|torsione completa/))T('WC')}
  else if(p==='HE'){if(has(/sforbiciate/))T('FK');else if(has(/superman|senza panca|arch/))T('SM')}
  else if(p==='OL'){v.over=has(/slancio|jerk|strappo|snatch|distensione|log/)}
  else if(p==='TH'){if(has(/petto|cucchiaio|respinta/))T('TC')}
  else if(p==='FV'){v.back=has(/back/);v.tuck=has(/raccolto/)}
  else if(p==='PN'){v.tuck=has(/raccolta/)}
  else if(p==='LS'){v.vs=has(/v-sit/)}
  else if(p==='DL'){v.trap=has(/trap bar|telaio/);if(has(/atlas|barile|sacco/))T('AS')}
  if(p==='RC'&&/deltoidi posteriori/.test(n))v.rear=1;
  return {p:p,v:v}};
window.exFigE=function(m,opt,own){var x=exVar(m,own),o={};for(var k in (opt||{}))o[k]=opt[k];o.v=x.v;return exFig(x.p,m[3],m[4],o)};
/* elenco delle figure davvero diverse, per il controllo visivo: [chiave, esercizio] */
window.exKinds=function(all){var S={},O=[],W={b:0,z:0,d:1,v:2,m:2,k:3,c:3,o:4,p:4,s:5,e:6,r:6},PR={HK:/hack squat alla/,TK:/skull crusher con bil/,LC:/sdraiato/,LK:/^leg curl da seduto$/,PD:/^trazioni alla sbarra/,DI:/^dip alle parallele$/,MU:/^muscle-up$/,TI:/tibialis/,RO:/^rematore con bilanciere$/,SF:/^front squat con/,XO:/^croci ai cavi$/,CR:/^crunch$/,SB:/manubrio/,LR:/^alzate laterali con man/,DG:/spinta della/,RN:/^corsa$|tapis/,PL:/^plank$/,SS:/punte|dita dei piedi/,LG:/^alzate/,SW:/stile libero/,OS:/da seduto con man/};
  (window.EXDB||[]).forEach(function(m){var x=exVar(m),v=x.v,sig=Object.keys(v).filter(function(k){return v[k]&&!(k==='neu'&&v.ham)&&k!=='sit'||k==='sit'&&'CU TO LR'.indexOf(x.p)>=0&&v.sit}).map(function(k){return k+v[k]}).join(','),key=all?x.p+'|'+m[3]+'|'+sig:x.p,w=(PR[x.p]&&PR[x.p].test(m[0].toLowerCase())?-9:0)+(W[m[3]]||0);if(!S[key]){S[key]=[key,m,w];O.push(S[key])}else if(!all&&w<S[key][2]){S[key][1]=m;S[key][2]=w}});return O};
window.exJoints=function(pat,eq,v){var D=P[pat](v||{},eq);return {D:D,f:frames(D)}};
window.exToe=toeOf;
window.exPatterns=Object.keys(P);
/* ---- logo dei muscoli: corpo davanti o dietro con la zona accesa ---- */
var BODY='<circle cx="24" cy="6.5" r="4.6" class="bd"/><path class="bd" d="M21.5 11h5l.6 2.6 7 2.2q3 1.2 3.4 4.6l1.6 13.6q.3 2.4-1.6 2.5-1.7.1-2.1-2l-2.4-11.5-.8 9.5 1 7.5.4 11-2 14q-.3 2-2.3 2t-2.2-2l-1.9-16.5h-.8L22.4 67q-.3 2-2.3 2t-2.2-2l-2-14 .4-11 1-7.5-.8-9.5-2.4 11.500q-.4 2.100-2.100 2-1.900-.1-1.600-2.500l1.600-13.600q.4-3.400 3.400-4.600l7-2.200z"/>';
var Z={co:[0,'<rect x="21.6" y="10.400" width="4.800" height="4" rx="1.500"/>'],tz:[1,'<path d="M24 11.500l6.500 4.300L24 23l-6.500-7.200z"/>'],sp:[0,'<ellipse cx="13.800" cy="18.600" rx="3" ry="3.400"/><ellipse cx="34.200" cy="18.600" rx="3" ry="3.400"/>'],pe:[0,'<path d="M23.400 17.500v7q-5.400 1.600-7-2.600.6-4.300 7-4.400zM24.600 17.500v7q5.400 1.600 7-2.600-.6-4.300-7-4.400z"/>'],
bi:[0,'<ellipse cx="12.600" cy="24.800" rx="2" ry="3.800"/><ellipse cx="35.400" cy="24.800" rx="2" ry="3.800"/>'],tr:[1,'<ellipse cx="12.600" cy="24.800" rx="2.100" ry="4"/><ellipse cx="35.400" cy="24.800" rx="2.100" ry="4"/>'],av:[0,'<ellipse cx="11" cy="32" rx="1.800" ry="3.800"/><ellipse cx="37" cy="32" rx="1.800" ry="3.800"/>'],
ad:[0,'<rect x="20" y="26" width="8" height="12.500" rx="2.500"/>'],do:[1,'<path d="M17 21.500q5 1.500 6.400 11.500-4.500-1-5.800-4zM31 21.500q-5 1.500-6.400 11.500 4.500-1 5.800-4z"/>'],sc:[1,'<path d="M18.500 18.500h11l-2 7.500h-7z"/>'],lo:[1,'<rect x="20" y="29" width="8" height="8" rx="2.500"/>'],
gl:[1,'<ellipse cx="20.300" cy="41" rx="3.500" ry="3.600"/><ellipse cx="27.700" cy="41" rx="3.500" ry="3.600"/>'],qu:[0,'<ellipse cx="19.600" cy="48" rx="2.800" ry="6.600"/><ellipse cx="28.400" cy="48" rx="2.800" ry="6.600"/>'],fe:[1,'<ellipse cx="19.600" cy="50.500" rx="2.600" ry="5.600"/><ellipse cx="28.400" cy="50.500" rx="2.600" ry="5.600"/>'],
an:[0,'<ellipse cx="22" cy="45" rx="1.500" ry="4.600"/><ellipse cx="26" cy="45" rx="1.500" ry="4.600"/>'],ab:[1,'<ellipse cx="17" cy="39.500" rx="1.700" ry="3.600"/><ellipse cx="31" cy="39.500" rx="1.700" ry="3.600"/>'],po:[1,'<ellipse cx="19.800" cy="61" rx="2" ry="4.400"/><ellipse cx="28.200" cy="61" rx="2" ry="4.400"/>']};
window.exMus={qu:'Quadricipiti',sp:'Spalle',ad:'Addominali',pe:'Petto',fe:'Femorali',tr:'Tricipiti',bi:'Bicipiti',do:'Dorsali',sc:'Centro schiena',po:'Polpacci',lo:'Lombari',av:'Avambracci',gl:'Glutei',tz:'Trapezi',an:'Adduttori',co:'Collo',ab:'Abduttori'};
window.exLogo=function(m,sec,size){var z=Z[m];return '<svg viewBox="6 0 36 71" width="'+Math.round((size||44)*.52)+'" height="'+(size||44)+'" class="exl" aria-hidden="true">'+BODY+(sec||[]).filter(function(x){return Z[x]&&(!z||Z[x][0]===z[0])}).map(function(x){return '<g class="m2">'+Z[x][1]+'</g>'}).join('')+(z?'<g class="m1">'+z[1]+'</g>':'')+'</svg>'};
})();
