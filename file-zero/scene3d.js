/* مسرح الجريمة 3D — محرك WebGL صغير مخصوص للملف صفر (من غير مكتبات خارجية) */
var S3=(function(){
'use strict';
/* ---------- رياضيات ---------- */
var D2R=Math.PI/180;
function mul(a,b){var o=new Float32Array(16);for(var i=0;i<4;i++)for(var j=0;j<4;j++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
function ident(){var m=new Float32Array(16);m[0]=m[5]=m[10]=m[15]=1;return m}
function tr(x,y,z){var m=ident();m[12]=x;m[13]=y;m[14]=z;return m}
function ry(a){var m=ident(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m}
function rx(a){var m=ident(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m}
function rz(a){var m=ident(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m}
function chain(){var m=arguments[0];for(var i=1;i<arguments.length;i++)m=mul(m,arguments[i]);return m}
function persp(f,a,n,fa){var t=1/Math.tan(f/2),nf=1/(n-fa),m=new Float32Array(16);m[0]=t/a;m[5]=t;m[10]=(fa+n)*nf;m[11]=-1;m[14]=2*fa*n*nf;return m}
function norm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function lookAt(e,c,u){var f=norm([c[0]-e[0],c[1]-e[1],c[2]-e[2]]),s=norm(cross(f,u)),v=cross(s,f),m=ident();m[0]=s[0];m[4]=s[1];m[8]=s[2];m[1]=v[0];m[5]=v[1];m[9]=v[2];m[2]=-f[0];m[6]=-f[1];m[10]=-f[2];m[12]=-dot(s,e);m[13]=-dot(v,e);m[14]=dot(f,e);return m}
function xf(m,p,w){var x=p[0],y=p[1],z=p[2];return[m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,m[2]*x+m[6]*y+m[10]*z+m[14]*w]}
function hex(h){h=h.replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return[parseInt(h.substr(0,2),16)/255,parseInt(h.substr(2,2),16)/255,parseInt(h.substr(4,2),16)/255]}
function rnd(seed){var s=seed*9301+49297;return function(){s=(s*9301+49297)%233280;return s/233280}}

/* ---------- بنّاي الأشكال ---------- */
function B(){this.p=[];this.n=[];this.c=[];this.u=[];this.min=[1e9,1e9,1e9];this.max=[-1e9,-1e9,-1e9]}
B.prototype.v=function(m,p,n,c,u){var q=xf(m,p,1),nn=xf(m,n,0);this.p.push(q[0],q[1],q[2]);this.n.push(nn[0],nn[1],nn[2]);this.c.push(c[0],c[1],c[2]);this.u.push(u[0],u[1]);for(var i=0;i<3;i++){if(q[i]<this.min[i])this.min[i]=q[i];if(q[i]>this.max[i])this.max[i]=q[i]}};
B.prototype.quad=function(m,a,b,c,d,n,col,us,vs){us=us||1;vs=vs||1;this.v(m,a,n,col,[0,0]);this.v(m,b,n,col,[us,0]);this.v(m,c,n,col,[us,vs]);this.v(m,a,n,col,[0,0]);this.v(m,c,n,col,[us,vs]);this.v(m,d,n,col,[0,vs])};
// صندوق متمركز في (x,y,z) — y من تحت
B.prototype.box=function(x,y,z,w,h,d,col,o){o=o||{};var m=o.m||ident(),c=typeof col==='string'?hex(col):col,X0=x-w/2,X1=x+w/2,Y0=y,Y1=y+h,Z0=z-d/2,Z1=z+d/2,us=o.uv?w*o.uv:1,vs=o.uv?h*o.uv:1,ds=o.uv?d*o.uv:1,sh=o.flat?1:0;
function k(f){return sh?c:[c[0]*f,c[1]*f,c[2]*f]}
if(!o.noF)this.quad(m,[X0,Y0,Z1],[X1,Y0,Z1],[X1,Y1,Z1],[X0,Y1,Z1],[0,0,1],c,us,vs);
if(!o.noB)this.quad(m,[X1,Y0,Z0],[X0,Y0,Z0],[X0,Y1,Z0],[X1,Y1,Z0],[0,0,-1],k(.9),us,vs);
this.quad(m,[X1,Y0,Z1],[X1,Y0,Z0],[X1,Y1,Z0],[X1,Y1,Z1],[1,0,0],k(.93),ds,vs);
this.quad(m,[X0,Y0,Z0],[X0,Y0,Z1],[X0,Y1,Z1],[X0,Y1,Z0],[-1,0,0],k(.93),ds,vs);
if(!o.noT)this.quad(m,[X0,Y1,Z1],[X1,Y1,Z1],[X1,Y1,Z0],[X0,Y1,Z0],[0,1,0],k(1.04),us,ds);
if(!o.noBot)this.quad(m,[X0,Y0,Z0],[X1,Y0,Z0],[X1,Y0,Z1],[X0,Y0,Z1],[0,-1,0],k(.7),us,ds);return this};
B.prototype.cyl=function(x,y,z,r,h,seg,col,o){o=o||{};var m=chain(tr(x,y,z),o.m||ident()),c=typeof col==='string'?hex(col):col,r2=o.r2===undefined?r:o.r2;seg=seg||14;
for(var i=0;i<seg;i++){var a0=i/seg*2*Math.PI,a1=(i+1)/seg*2*Math.PI,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
this.quad(m,[c0*r,0,s0*r],[c1*r,0,s1*r],[c1*r2,h,s1*r2],[c0*r2,h,s0*r2],[ (c0+c1)/2,0,(s0+s1)/2],c);
if(!o.noT){this.v(m,[0,h,0],[0,1,0],c,[.5,.5]);this.v(m,[c1*r2,h,s1*r2],[0,1,0],c,[.5+c1/2,.5-s1/2]);this.v(m,[c0*r2,h,s0*r2],[0,1,0],c,[.5+c0/2,.5-s0/2])}}return this};
B.prototype.plane=function(x,y,z,w,d,col,o){o=o||{};var m=chain(o.m||ident(),tr(x,y,z)),c=typeof col==='string'?hex(col):col;this.quad(m,[-w/2,0,d/2],[w/2,0,d/2],[w/2,0,-d/2],[-w/2,0,-d/2],[0,1,0],c,o.us||1,o.vs||1);return this};
B.prototype.wallq=function(x,y,z,w,h,col,o){o=o||{};var m=chain(o.m||ident(),tr(x,y,z)),c=typeof col==='string'?hex(col):col;this.quad(m,[-w/2,0,0],[w/2,0,0],[w/2,h,0],[-w/2,h,0],[0,0,1],c,o.us||1,o.vs||1);return this};

/* ---------- خامات مرسومة ---------- */
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');f(x,w,h);return c}
function grain(x,w,h,n,a,seed){var r=rnd(seed||1);for(var k=0;k<n;k++){x.fillStyle='rgba(0,0,0,'+(r()*a)+')';x.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)}}
var TEX={
wood:function(){return cv(256,256,function(x,w,h){var r=rnd(3);for(var i=0;i<8;i++){var y=i*32;x.fillStyle=['#6e4c31','#5f412a','#74513a','#674630'][i%4];x.fillRect(0,y,w,31);for(var k=0;k<40;k++){x.strokeStyle='rgba(30,15,5,'+(.05+r()*.12)+')';x.beginPath();var yy=y+r()*31;x.moveTo(0,yy);x.bezierCurveTo(w*.3,yy+r()*4-2,w*.6,yy+r()*4-2,w,yy+r()*3-1.5);x.stroke()}x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,y+31,w,1);x.fillRect((i*97)%w,y,1.5,31)}})},
tile:function(){return cv(256,256,function(x,w,h){var r=rnd(7);for(var i=0;i<4;i++)for(var j=0;j<4;j++){var g=150+r()*25;x.fillStyle='rgb('+g+','+(g-8)+','+(g-20)+')';x.fillRect(i*64,j*64,64,64);for(var k=0;k<30;k++){x.fillStyle='rgba(90,80,70,'+r()*.25+')';x.fillRect(i*64+r()*64,j*64+r()*64,2,2)}}x.strokeStyle='#5a5448';x.lineWidth=2;for(var q=0;q<=4;q++){x.beginPath();x.moveTo(q*64,0);x.lineTo(q*64,h);x.stroke();x.beginPath();x.moveTo(0,q*64);x.lineTo(w,q*64);x.stroke()}})},
mosaic:function(){return cv(256,256,function(x,w,h){var r=rnd(12);for(var i=0;i<16;i++)for(var j=0;j<16;j++){var t=r();x.fillStyle=t<.6?'#8c8476':t<.85?'#6e6a60':'#a39a88';x.fillRect(i*16,j*16,16,16)}x.strokeStyle='rgba(40,36,30,.6)';for(var q=0;q<=16;q++){x.beginPath();x.moveTo(q*16,0);x.lineTo(q*16,h);x.stroke();x.beginPath();x.moveTo(0,q*16);x.lineTo(w,q*16);x.stroke()}})},
paper:function(){return cv(256,256,function(x,w,h){x.fillStyle='#5a4535';x.fillRect(0,0,w,h);for(var i=0;i<w;i+=32){x.fillStyle='rgba(255,236,190,.06)';x.fillRect(i,0,12,h)}var r=rnd(9);for(var j=0;j<60;j++){x.fillStyle='rgba(233,196,106,.07)';x.beginPath();x.arc(r()*w,r()*h,2,0,7);x.fill()}grain(x,w,h,400,.08,9)})},
paint:function(){return cv(256,256,function(x,w,h){x.fillStyle='#8a8170';x.fillRect(0,0,w,h);var r=rnd(21);for(var k=0;k<25;k++){var g=x.createRadialGradient(r()*w,r()*h,2,r()*w,r()*h,30+r()*40);g.addColorStop(0,'rgba(60,50,35,.12)');g.addColorStop(1,'rgba(60,50,35,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}x.fillStyle='#5d5446';x.fillRect(0,h*.62,w,h*.38);x.fillStyle='#3d362c';x.fillRect(0,h*.62,w,3);grain(x,w,h,900,.12,21)})},
paint2:function(){return cv(256,256,function(x,w,h){x.fillStyle='#6f7d78';x.fillRect(0,0,w,h);var r=rnd(5);for(var k=0;k<18;k++){x.fillStyle='rgba(30,40,38,'+r()*.08+')';x.fillRect(r()*w,r()*h,40+r()*60,20+r()*40)}grain(x,w,h,600,.1,5)})},
ktile:function(){return cv(256,256,function(x,w,h){for(var i=0;i<8;i++)for(var j=0;j<8;j++){x.fillStyle=(i+j)%2?'#d9d6cc':'#cfccc0';x.fillRect(i*32,j*32,32,32)}x.strokeStyle='#9a978c';for(var q=0;q<=8;q++){x.beginPath();x.moveTo(q*32,0);x.lineTo(q*32,h);x.stroke();x.beginPath();x.moveTo(0,q*32);x.lineTo(w,q*32);x.stroke()}grain(x,w,h,300,.1,2)})},
rug:function(){return cv(256,256,function(x,w,h){x.fillStyle='#5a1f22';x.fillRect(0,0,w,h);x.strokeStyle='#c9a86a';x.lineWidth=6;x.strokeRect(14,14,w-28,h-28);x.lineWidth=2;x.strokeRect(28,28,w-56,h-56);x.fillStyle='#2a3a5a';x.beginPath();x.moveTo(w/2,50);x.lineTo(w-50,h/2);x.lineTo(w/2,h-50);x.lineTo(50,h/2);x.closePath();x.fill();x.strokeStyle='#c9a86a';x.stroke();x.fillStyle='#c9a86a';x.beginPath();x.arc(w/2,h/2,16,0,7);x.fill();grain(x,w,h,1500,.15,4)})},
rug2:function(){return cv(256,256,function(x,w,h){x.fillStyle='#2b3b4f';x.fillRect(0,0,w,h);x.strokeStyle='#b9a27a';x.lineWidth=5;x.strokeRect(10,10,w-20,h-20);for(var i=0;i<6;i++){x.strokeStyle='rgba(185,162,122,.4)';x.strokeRect(30+i*12,30+i*12,w-60-i*24,h-60-i*24)}grain(x,w,h,1500,.15,8)})},
wax:function(){return cv(64,64,function(x,w,h){x.clearRect(0,0,w,h);x.fillStyle='rgba(245,238,215,.95)';x.beginPath();x.ellipse(32,32,13,10,.4,0,7);x.fill();x.beginPath();x.arc(45,24,4,0,7);x.fill();x.beginPath();x.arc(20,42,3,0,7);x.fill()})},
paint1:function(){return cv(128,128,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c3550');g.addColorStop(1,'#c47a3c');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#0d1a12';x.beginPath();x.moveTo(0,h*.75);x.lineTo(w*.3,h*.5);x.lineTo(w*.55,h*.7);x.lineTo(w*.8,h*.45);x.lineTo(w,h*.65);x.lineTo(w,h);x.lineTo(0,h);x.fill();x.fillStyle='#f4e3b0';x.beginPath();x.arc(w*.7,h*.28,9,0,7);x.fill()})},
portrait:function(){return cv(128,128,function(x,w,h){x.fillStyle='#3a2a20';x.fillRect(0,0,w,h);x.fillStyle='#d8c3a0';x.beginPath();x.ellipse(w/2,h*.42,22,28,0,0,7);x.fill();x.fillStyle='#2a1a12';x.beginPath();x.ellipse(w/2,h*.3,26,18,0,Math.PI,0);x.fill();x.fillStyle='#6a2f2f';x.fillRect(w*.25,h*.66,w*.5,h*.4)})},
wedding:function(){return cv(128,128,function(x,w,h){x.fillStyle='#ddd2b8';x.fillRect(0,0,w,h);x.fillStyle='#2a2a2a';x.beginPath();x.ellipse(w*.36,h*.35,12,15,0,0,7);x.fill();x.fillRect(w*.24,h*.5,w*.24,h*.5);x.fillStyle='#f6f2ea';x.beginPath();x.ellipse(w*.64,h*.36,12,15,0,0,7);x.fill();x.beginPath();x.moveTo(w*.5,h);x.lineTo(w*.64,h*.48);x.lineTo(w*.8,h);x.fill();x.filter='sepia(1)'})},
stairsV:function(){return cv(128,256,function(x,w,h){x.fillStyle='#07090a';x.fillRect(0,0,w,h);for(var i=0;i<9;i++){var y=h-i*24-24,s=1-i*.06;x.fillStyle='rgb('+(70-i*6)+','+(66-i*6)+','+(60-i*6)+')';x.fillRect(w*(.5-.45*s),y,w*.9*s,10);x.fillStyle='rgb('+(40-i*3)+','+(38-i*3)+','+(35-i*3)+')';x.fillRect(w*(.5-.45*s),y+10,w*.9*s,14)}x.strokeStyle='#3a3a3a';x.lineWidth=3;x.beginPath();x.moveTo(w*.95,h);x.lineTo(w*.78,h*.1);x.stroke()})},
steps:function(){return cv(128,256,function(x,w,h){x.clearRect(0,0,w,h);for(var k=0;k<9;k++){var cx=w*(k%2?.64:.36),cy=h-14-k*28;x.save();x.translate(cx,cy);x.rotate((k%2?.08:-.08));x.fillStyle='rgba(140,190,230,.7)';x.beginPath();x.ellipse(0,0,7,12,0,0,7);x.fill();x.beginPath();x.ellipse(0,-17,6,5,0,0,7);x.fill();x.fillStyle='rgba(140,190,230,.3)';x.beginPath();x.ellipse(2,8,10,6,0,0,7);x.fill();x.restore()}})},
glass:function(){return cv(64,128,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#14243a');g.addColorStop(1,'#0a1018');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='rgba(160,200,240,.35)';var r=rnd(2);for(var k=0;k<30;k++){var a=r()*w,b=r()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a-2,b+9);x.stroke()}x.fillStyle='#f4f0de';x.beginPath();x.arc(w*.7,h*.2,6,0,7);x.fill();x.fillStyle='#05080c';for(var q=0;q<5;q++)x.fillRect(q*13,h*.7-(q%3)*12,12,h)})},
clock:function(){return cv(128,128,function(x,w,h){x.fillStyle='#efe6d0';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#222';x.font='bold 15px serif';x.textAlign='center';x.textBaseline='middle';for(var i=1;i<=12;i++){var a=i/12*Math.PI*2-Math.PI/2;x.fillText(String(i),64+Math.cos(a)*48,64+Math.sin(a)*48)}})},
screen:function(){return cv(128,256,function(x,w,h){x.fillStyle='#0b1b2a';x.fillRect(0,0,w,h);x.fillStyle='#9fd3ff';x.font='bold 20px sans-serif';x.textAlign='center';x.fillText('ماما',w/2,70);x.font='16px sans-serif';x.fillStyle='#e8f3ff';x.fillText('9:16 → 9:38',w/2,105);x.fillStyle='#3ddc84';x.beginPath();x.arc(w/2,170,18,0,7);x.fill()})},
mail:function(){return cv(256,128,function(x,w,h){x.fillStyle='#6b6f70';x.fillRect(0,0,w,h);for(var i=0;i<5;i++)for(var j=0;j<2;j++){x.fillStyle='#585c5d';x.fillRect(6+i*50,8+j*60,44,52);x.fillStyle='#2b2d2e';x.fillRect(12+i*50,16+j*60,32,5);x.fillStyle='#c9c4b5';x.fillRect(16+i*50,36+j*60,22,10);x.fillStyle='#222';x.font='bold 9px sans-serif';x.textAlign='center';x.fillText(String(j*5+i+1),27+i*50,44+j*60)}})},
sign:function(){return cv(128,64,function(x,w,h){x.fillStyle='#e9e1c8';x.fillRect(0,0,w,h);x.fillStyle='#a11';x.font='bold 18px sans-serif';x.textAlign='center';x.fillText('عطلان',w/2,26);x.fillStyle='#222';x.font='13px sans-serif';x.fillText('النور قاطع',w/2,50)})},
n5:function(){return cv(64,64,function(x,w,h){x.fillStyle='#1b1b1b';x.fillRect(0,0,w,h);x.fillStyle='#e9e1c8';x.font='bold 40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('٥',w/2,h/2+2)})},
p9:function(){return cv(64,32,function(x,w,h){x.fillStyle='#c9a86a';x.fillRect(0,0,w,h);x.fillStyle='#2a1a0a';x.font='bold 22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('٩',w/2,h/2+1)})},
p10:function(){return cv(64,32,function(x,w,h){x.fillStyle='#c9a86a';x.fillRect(0,0,w,h);x.fillStyle='#2a1a0a';x.font='bold 22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('١٠',w/2,h/2+1)})},
tv:function(){return cv(128,64,function(x,w,h){x.fillStyle='#050607';x.fillRect(0,0,w,h);x.fillStyle='rgba(120,160,200,.12)';x.beginPath();x.moveTo(10,0);x.lineTo(50,0);x.lineTo(20,h);x.lineTo(0,h);x.fill()})},
fabric:function(){return cv(128,128,function(x,w,h){x.fillStyle='#bbb';x.fillRect(0,0,w,h);for(var i=0;i<w;i+=4){x.fillStyle='rgba(0,0,0,.06)';x.fillRect(i,0,2,h);x.fillRect(0,i,w,2)}grain(x,w,h,300,.12,6)})},
cork:function(){return cv(256,256,function(x,w,h){x.fillStyle='#a47b4f';x.fillRect(0,0,w,h);var r=rnd(31);for(var k=0;k<2500;k++){x.fillStyle=r()<.5?'rgba(80,50,20,.25)':'rgba(200,160,110,.25)';x.fillRect(r()*w,r()*h,2,2)}})},
panel:function(){return cv(256,256,function(x,w,h){x.fillStyle='#2e1f15';x.fillRect(0,0,w,h);for(var i=0;i<4;i++){x.fillStyle='#3a271a';x.fillRect(i*64+6,h*.52,52,h*.44);x.strokeStyle='#22160e';x.lineWidth=3;x.strokeRect(i*64+6,h*.52,52,h*.44);x.fillStyle='#24302c';x.fillRect(i*64,0,64,h*.48)}x.fillStyle='#1e140d';x.fillRect(0,h*.47,w,8);grain(x,w,h,900,.12,4)})},
drip:function(){return cv(64,64,function(x,w,h){x.clearRect(0,0,w,h);var r=rnd(14);for(var k=0;k<14;k++){x.fillStyle='rgba(120,170,210,'+(.25+r()*.4)+')';x.beginPath();x.ellipse(32+(r()-.5)*40,32+(r()-.5)*40,2+r()*7,2+r()*5,r()*3,0,7);x.fill()}})}
};
/* ---------- بنّاي الأشكال ---------- */
function B(){this.p=[];this.n=[];this.c=[];this.u=[];this.min=[1e9,1e9,1e9];this.max=[-1e9,-1e9,-1e9]}
B.prototype.v=function(m,p,n,c,u){var q=xf(m,p,1),nn=xf(m,n,0);this.p.push(q[0],q[1],q[2]);this.n.push(nn[0],nn[1],nn[2]);this.c.push(c[0],c[1],c[2]);this.u.push(u[0],u[1]);for(var i=0;i<3;i++){if(q[i]<this.min[i])this.min[i]=q[i];if(q[i]>this.max[i])this.max[i]=q[i]}};
B.prototype.quad=function(m,a,b,c,d,n,col,us,vs){us=us||1;vs=vs||1;this.v(m,a,n,col,[0,0]);this.v(m,b,n,col,[us,0]);this.v(m,c,n,col,[us,vs]);this.v(m,a,n,col,[0,0]);this.v(m,c,n,col,[us,vs]);this.v(m,d,n,col,[0,vs])};
B.prototype.box=function(x,y,z,w,h,d,col,o){o=o||{};var m=o.m||ident(),c=typeof col==='string'?hex(col):col,X0=x-w/2,X1=x+w/2,Y0=y,Y1=y+h,Z0=z-d/2,Z1=z+d/2,us=o.uv?w*o.uv:1,vs=o.uv?h*o.uv:1,ds=o.uv?d*o.uv:1;
function k(f){return[c[0]*f,c[1]*f,c[2]*f]}
this.quad(m,[X0,Y0,Z1],[X1,Y0,Z1],[X1,Y1,Z1],[X0,Y1,Z1],[0,0,1],c,us,vs);
this.quad(m,[X1,Y0,Z0],[X0,Y0,Z0],[X0,Y1,Z0],[X1,Y1,Z0],[0,0,-1],k(.9),us,vs);
this.quad(m,[X1,Y0,Z1],[X1,Y0,Z0],[X1,Y1,Z0],[X1,Y1,Z1],[1,0,0],k(.93),ds,vs);
this.quad(m,[X0,Y0,Z0],[X0,Y0,Z1],[X0,Y1,Z1],[X0,Y1,Z0],[-1,0,0],k(.93),ds,vs);
this.quad(m,[X0,Y1,Z1],[X1,Y1,Z1],[X1,Y1,Z0],[X0,Y1,Z0],[0,1,0],k(1.04),us,ds);
if(!o.noBot)this.quad(m,[X0,Y0,Z0],[X1,Y0,Z0],[X1,Y0,Z1],[X0,Y0,Z1],[0,-1,0],k(.7),us,ds);return this};
B.prototype.cyl=function(x,y,z,r,h,seg,col,o){o=o||{};var m=chain(o.m0||ident(),tr(x,y,z),o.m||ident()),c=typeof col==='string'?hex(col):col,r2=o.r2===undefined?r:o.r2;seg=seg||14;
for(var i=0;i<seg;i++){var a0=i/seg*2*Math.PI,a1=(i+1)/seg*2*Math.PI,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
this.quad(m,[c0*r,0,s0*r],[c1*r,0,s1*r],[c1*r2,h,s1*r2],[c0*r2,h,s0*r2],[(c0+c1)/2,0,(s0+s1)/2],c);
if(!o.noT){this.v(m,[0,h,0],[0,1,0],c,[.5,.5]);this.v(m,[c1*r2,h,s1*r2],[0,1,0],c,[.5+c1/2,.5-s1/2]);this.v(m,[c0*r2,h,s0*r2],[0,1,0],c,[.5+c0/2,.5-s0/2])}}return this};
// مستطيل أفقي (أرضية/ديكال)
B.prototype.plane=function(x,y,z,w,d,col,o){o=o||{};var m=chain(o.m||ident(),tr(x,y,z)),c=typeof col==='string'?hex(col):col;this.quad(m,[-w/2,0,d/2],[w/2,0,d/2],[w/2,0,-d/2],[-w/2,0,-d/2],[0,1,0],c,o.us||1,o.vs||1);return this};
// مستطيل رأسي بيبص لـ +z
B.prototype.wallq=function(x,y,z,w,h,col,o){o=o||{};var m=chain(o.m||ident(),tr(x,y,z)),c=typeof col==='string'?hex(col):col;this.quad(m,[-w/2,0,0],[w/2,0,0],[w/2,h,0],[-w/2,h,0],[0,0,1],c,o.us||1,o.vs||1);return this};
function P(b,tex,extra){var o={b:b,tex:tex||null};if(extra)for(var k in extra)o[k]=extra[k];return o}
var WHITE=[1,1,1];

/* ---------- الموديلات: الحيطة ورا عند z=0 والموديل طالع لـ +z ---------- */
var MD={};
MD.door=function(o){o=o||{};var parts=[],f=new B(),wood=o.col||'#5b3a24',fr=o.frame||'#3a2618';
f.box(-.5,0,.03,.08,2.18,.12,fr);f.box(.5,0,.03,.08,2.18,.12,fr);f.box(0,2.12,.03,1.08,.08,.12,fr);
f.wallq(0,0,.004,.92,2.12,o.inside||'#030303');parts.push(P(f));
var d=new B();d.box(0,0,.02,.9,2.1,.05,wood);[.55,1.45].forEach(function(y){d.box(-.2,y-.35,.05,.3,.6,.012,o.pan||'#6a4630');d.box(.2,y-.35,.05,.3,.6,.012,o.pan||'#6a4630')});
d.cyl(.36,1.0,.07,.025,.06,10,'#c9a86a',{m:rx(Math.PI/2)});d.box(.36,.92,.05,.05,.16,.012,'#b8964f');d.cyl(0,1.55,.045,.012,.012,8,'#111',{m:rx(Math.PI/2)});
if(o.key){d.box(.36,.86,.07,.012,.05,.04,'#e9c46a');d.cyl(.36,.89,.095,.022,.006,8,'#e9c46a',{m:rx(Math.PI/2)})}
parts.push(P(d,null,{mv:'hinge',pivot:[-.45,0,.02],hd:1}));
if(o.plate){var pl=new B();pl.wallq(0,1.72,.047,.16,.08,WHITE);parts.push(P(pl,o.plate,{mv:'hinge',pivot:[-.45,0,.02],hd:1}))}
if(o.keypad){var k=new B();k.box(.62,1.05,.03,.14,.22,.04,'#222');for(var i=0;i<3;i++)for(var j=0;j<4;j++)k.box(.585+i*.035,1.1+j*.035,.052,.024,.024,.006,'#777');parts.push(P(k));var led=new B();led.box(.62,1.235,.052,.05,.018,.006,WHITE);parts.push(P(led,null,{led:1}))}
if(o.mat){var mt=new B();mt.plane(0,.008,.45,.8,.5,'#4a3a2a');parts.push(P(mt))}
return{parts:parts}};
MD.doorway=function(o){o=o||{};var f=new B();f.box(-.55,0,.03,.1,2.2,.12,'#3a2618');f.box(.55,0,.03,.1,2.2,.12,'#3a2618');f.box(0,2.15,.03,1.2,.1,.12,'#3a2618');var g=new B();g.wallq(0,0,.006,1.0,2.15,WHITE);return{parts:[P(f),P(g,o.tex||null,{emitT:o.tex?.04:0,col0:1})]}};
MD.stairsUp=function(){var b=new B();for(var i=0;i<12;i++){b.box(0,i*.18,1.9-i*.27,1.3,.18,.27,'#7a7468');b.box(0,i*.18+.17,1.9-i*.27+.02,1.32,.02,.3,'#9a9284')}
b.box(-.68,0,1,.05,3.1,2.4,'#4a4640');var r=new B();for(var k=0;k<12;k++)r.box(.6,k*.18+.18,1.9-k*.27,.02,.9,.02,'#222');r.box(.6,.98,0,.04,.04,3.5,'#3a2618',{m:chain(tr(0,1.05,.4),rx(-.58),tr(0,-1.05,-.4))});
return{parts:[P(b),P(r)]}};
MD.stairsDown=function(){var b=new B();b.box(-.75,0,.4,.05,1,1.6,'#555');var g=new B();g.wallq(0,0,.006,1.3,2.2,WHITE);var r=new B();for(var k=0;k<8;k++)r.box(-.7+k*.2,0,1.2,.02,.95,.02,'#222');r.box(0,.95,1.2,1.6,.05,.05,'#3a2618');var fl=new B();fl.plane(0,.006,.6,1.3,1.2,'#050505');return{parts:[P(g,'stairsV',{emitT:.05}),P(r),P(fl)]}};
MD.elevator=function(){var b=new B();b.box(0,0,.03,1.2,2.3,.08,'#4a4e50');b.box(-.27,0,.08,.52,2.05,.02,'#8a8f92');b.box(.27,0,.08,.52,2.05,.02,'#8a8f92');b.box(.72,1.1,.05,.1,.2,.04,'#333');var s=new B();s.wallq(0,1.15,.095,.4,.2,WHITE);return{parts:[P(b),P(s,'sign')]}};
MD.mailbox=function(){var b=new B();b.box(0,1.1,.08,1.3,.66,.16,'#555a5c');var f=new B();f.wallq(0,1.1,.162,1.26,.62,WHITE);return{parts:[P(b),P(f,'mail')]}};
MD.entrance=function(){var f=new B();f.box(-.8,0,.04,.12,2.5,.14,'#2a2a2a');f.box(.8,0,.04,.12,2.5,.14,'#2a2a2a');f.box(0,2.45,.04,1.72,.12,.14,'#2a2a2a');f.box(0,1.15,.07,1.5,.06,.04,'#222');[-.4,.4].forEach(function(x){for(var i=0;i<7;i++)f.box(x-.3+i*.1,0,.07,.025,2.45,.025,'#1a1a1a')});var g=new B();g.wallq(0,0,.01,1.5,2.45,WHITE);return{parts:[P(g,'glass',{emitT:.18}),P(f)]}};
MD.footprints=function(o){var b=new B();b.plane(0,.006,0,.55,o.len||2.4,WHITE,{vs:(o.len||2.4)/1.4});return{parts:[P(b,'steps',{decal:1,wet:1})],free:1}};
MD.window=function(o){o=o||{};var b=new B(),y=o.y||.95,w=o.w||1.12,h=o.h||1.18;b.box(0,y,.03,w,h,.1,'#4b5a64');var g=new B();g.wallq(0,y+.05,.085,w-.12,h-.1,WHITE);var m=new B();m.box(0,y+.05,.09,.04,h-.1,.02,'#4b5a64');m.box(0,y+h*.55,.09,w-.12,.04,.02,'#4b5a64');m.box(0,y-.05,.12,w+.1,.05,.2,'#6a6a64');
var parts=[P(b),P(g,'glass',{emitT:.25}),P(m)];
if(o.bolt){var bo=new B();bo.box(-.02,y+h*.42,.12,.22,.04,.03,'#c9a86a');bo.box(.1,y+h*.42,.12,.04,.07,.04,'#a8884a');parts.push(P(bo))}
if(o.curtain){var c=new B();c.box(-w/2-.12,0,.12,.3,y+h+.25,.06,o.curtain);c.box(w/2+.12,0,.12,.3,y+h+.25,.06,o.curtain);c.box(0,y+h+.2,.1,w+.6,.04,.04,'#222');parts.push(P(c,'fabric'))}
return{parts:parts}};
MD.stove=function(){var b=new B();b.box(0,0,.32,.76,.86,.6,'#d9d4c8');b.box(0,.86,.32,.78,.04,.62,'#bdb6a8');
b.box(0,.12,.625,.62,.5,.02,'#cfc9bb');b.box(0,.2,.637,.44,.3,.006,'#101214');b.box(0,.64,.665,.5,.025,.03,'#9a9a9a');
[[-.18,.2],[.18,.2],[-.18,.45],[.18,.45]].forEach(function(q){b.cyl(q[0],.9,q[1],.09,.012,16,'#1a1a1a');b.cyl(q[0],.912,q[1],.05,.006,12,'#333')});
for(var i=0;i<4;i++)b.cyl(-.27+i*.18,.76,.63,.025,.03,10,'#222',{m:rx(Math.PI/2)});b.box(0,.86,.02,.78,.12,.04,'#bdb6a8');
var k=new B();k.cyl(.18,.912,.2,.055,.12,14,'#b08d57',{r2:.04});k.box(.29,.98,.2,.12,.015,.02,'#3a2618');
return{parts:[P(b),P(k)]}};
MD.counter=function(o){o=o||{};var w=o.w||1.4,b=new B();b.box(0,0,.3,w,.86,.58,'#7a5a3a');b.box(0,.86,.31,w+.02,.04,.62,'#cfc6b4');var parts0=[];for(var i=0;i<Math.round(w/.45);i++){var dd=new B(),x0=-w/2+.23+i*.45;dd.box(x0,.08,.6,.4,.7,.015,'#8a6a48');dd.box(x0+.14,.6,.612,.02,.12,.012,'#ccc');parts0.push(P(dd,null,{mv:'hinge',pivot:[x0-.2,0,.6],hd:1}))}b.box(0,.08,.32,w-.06,.02,.5,'#5a3e28');b.cyl(-w/2+.4,.1,.3,.04,.1,10,'#efe6d0');b.cyl(-w/2+.5,.1,.35,.04,.1,10,'#efe6d0');
if(o.sink){b.box(-.25,.86,.33,.5,.045,.4,'#9aa3a6');b.box(-.25,.87,.33,.42,.04,.32,'#5d6669');b.cyl(-.25,.9,.08,.015,.3,8,'#bbb');b.box(-.25,1.18,.16,.02,.02,.18,'#bbb')}
if(o.rack){b.box(.35,.9,.3,.36,.02,.26,'#888');for(var j=0;j<6;j++)b.box(.2+j*.06,.9,.3,.008,.12,.24,'#999')}
if(o.cups){b.cyl(.1,.9,.2,.035,.09,10,'#efe6d0');b.cyl(.2,.9,.26,.035,.09,10,'#efe6d0');b.cyl(.55,.9,.15,.04,.1,10,'#e7d9b0')}
return{parts:[P(b)].concat(parts0),box:1}};
MD.wallCab=function(o){var w=(o&&o.w)||1.4,b=new B();b.box(0,1.5,.17,w,.7,.34,'#7a5a3a');for(var i=0;i<Math.round(w/.45);i++){b.box(-w/2+.23+i*.45,1.53,.345,.4,.64,.01,'#8a6a48');b.box(-w/2+.23+i*.45+.14,1.56,.355,.02,.1,.01,'#ccc')}return{parts:[P(b)]}};
MD.fridge=function(){var b=new B();b.box(0,0,.02,.7,1.75,.04,'#cfcfc8');b.box(-.33,0,.34,.04,1.75,.66,'#d8d8d2');b.box(.33,0,.34,.04,1.75,.66,'#d8d8d2');b.box(0,1.71,.34,.7,.04,.66,'#d8d8d2');b.box(0,0,.34,.7,.06,.66,'#d8d8d2');
var in_=new B();in_.box(0,.06,.36,.62,1.64,.02,'#f4f4ee',{m:tr(0,0,-.3)});[.5,.9,1.3].forEach(function(y){in_.box(0,y,.36,.6,.015,.55,'#cfe3e8')});in_.cyl(-.15,.92,.3,.05,.2,10,'#e9f1f6');in_.box(.12,.52,.3,.2,.12,.15,'#c46a3a');in_.cyl(.18,1.32,.3,.04,.16,10,'#6a8a3a');
var d=new B();d.box(0,0,.69,.7,1.75,.04,'#e2e2dc');d.box(-.28,1.25,.72,.03,.35,.03,'#999');d.box(-.28,.55,.72,.03,.4,.03,'#999');d.box(0,1.15,.712,.68,.01,.01,'#999');
return{parts:[P(b),P(in_,null,{emitT:.22}),P(d,null,{mv:'hinge',pivot:[.35,0,.69],hd:-1})],box:1}};
MD.chairClothes=function(){var b=new B();b.box(0,.45,.45,.48,.05,.46,'#5a3a22');[[-.2,.25],[.2,.25],[-.2,.65],[.2,.65]].forEach(function(q){b.box(q[0],0,q[1],.04,.45,.04,'#4a2e1a')});b.box(0,.5,.24,.48,.55,.04,'#5a3a22');
var c=new B();c.box(0,.5,.3,.52,.42,.1,'#1f3550');c.box(0,.5,.47,.5,.04,.4,'#22395a');c.box(-.18,.22,.5,.16,.3,.04,'#1f3550');c.box(.05,.54,.6,.3,.06,.32,'#3a3a3a');
var d=new B();d.plane(0,.006,.5,.9,.8,WHITE);
return{parts:[P(b),P(c,'fabric',{wet:1}),P(d,'drip',{decal:1,wet:1})]}};
MD.phoneTable=function(){var b=new B();b.cyl(0,0,.4,.04,.62,10,'#2a1a10');b.cyl(0,.62,.4,.32,.03,20,'#5a3a22');b.box(0,.65,.4,.09,.01,.17,'#111');var s=new B();s.plane(0,.662,.4,.08,.15,WHITE);b.cyl(-.15,.65,.45,.04,.09,10,'#e9e1c8');b.box(.16,.65,.32,.12,.02,.18,'#c9a86a');return{parts:[P(b),P(s,'screen',{emitT:.9})]}};
MD.sofa=function(o){var w=(o&&o.w)||1.9,col=(o&&o.col)||'#5a2f2f',b=new B();b.box(0,.1,.45,w,.32,.8,col);b.box(0,.42,.18,w,.5,.22,col);b.box(-w/2+.1,.42,.45,.2,.22,.8,col);b.box(w/2-.1,.42,.45,.2,.22,.8,col);b.box(-w/4+.05,.42,.5,w/2-.2,.1,.6,col);b.box(w/4-.05,.42,.5,w/2-.2,.1,.6,col);[[-w/2+.1,.15],[w/2-.1,.15],[-w/2+.1,.8],[w/2-.1,.8]].forEach(function(q){b.box(q[0],0,q[1],.05,.1,.05,'#1a1008')});return{parts:[P(b,'fabric')]}};
MD.bed=function(o){var b=new B();b.box(0,0,1.0,1.5,.35,2.0,'#4a3220');b.box(0,.35,1.0,1.44,.22,1.94,'#e7e1d2');b.box(-.33,.57,.25,.55,.13,.32,'#f2eee4');b.box(.33,.57,.25,.55,.13,.32,'#f2eee4');b.box(0,.57,1.35,1.52,.07,1.28,(o&&o.col)||'#5a2f3a');b.box(0,0,.03,1.6,1.15,.07,'#3a2618');b.box(0,1.1,.03,1.66,.08,.09,'#2a1a10');return{parts:[P(b,'fabric')]}};
MD.wardrobe=function(o){o=o||{};var b=new B();b.box(0,0,.02,1.3,2.1,.04,'#4a2e1a');b.box(-.63,0,.3,.04,2.1,.58,'#5b3a24');b.box(.63,0,.3,.04,2.1,.58,'#5b3a24');b.box(0,2.06,.3,1.3,.04,.58,'#5b3a24');b.box(0,0,.3,1.3,.08,.58,'#4a2e1a');b.box(0,1.55,.3,1.2,.03,.5,'#4a2e1a');b.cyl(0,1.45,.3,.012,1.2,6,'#999',{m:rz(Math.PI/2),m0:tr(-.6,0,0)});
var r=rnd(17),cl=new B();for(var i=0;i<7;i++){var c=[.15+r()*.5,.12+r()*.3,.12+r()*.3];cl.box(-.5+i*.15,.6,.32,.12,.85,.4,c)}if(o.empty)cl=new B();cl.box(0,1.6,.3,.9,.18,.3,'#8a7a5a');
var dl=new B();dl.box(-.31,.1,.6,.6,1.92,.03,'#6a4630');dl.box(-.07,1.0,.625,.02,.2,.02,'#c9a86a');var dr=new B();dr.box(.31,.1,.6,.6,1.92,.03,'#6a4630');dr.box(.07,1.0,.625,.02,.2,.02,'#c9a86a');
return{parts:[P(b),P(cl,'fabric'),P(dl,null,{mv:'hinge',pivot:[-.61,0,.6],hd:1}),P(dr,null,{mv:'hinge',pivot:[.61,0,.6],hd:-1})],box:1}};
MD.dresser=function(){var b=new B();b.box(0,0,.25,1.1,.85,.48,'#5b3a24');for(var i=0;i<2;i++){b.box(0,.08+i*.26,.495,1.0,.22,.01,'#6a4630');b.box(0,.17+i*.26,.505,.14,.03,.02,'#c9a86a')}var dw=new B();dw.box(0,.6,.3,.98,.22,.44,'#5a3a22');dw.box(0,.6,.27,.92,.04,.38,'#2a1a10',{m:tr(0,.15,0)});dw.box(0,.6,.52,1.0,.22,.02,'#6a4630');dw.box(0,.69,.535,.14,.03,.02,'#c9a86a');dw.box(-.2,.8,.3,.3,.02,.22,'#efe6d0');dw.box(.2,.8,.25,.15,.02,.1,'#a33');b.box(0,1.0,.04,.7,.85,.04,'#2a1a10');var m=new B();m.wallq(0,1.05,.065,.6,.75,'#5a6a74');var j=new B();j.box(-.3,.85,.25,.06,.14,.06,'#d8c8a0');j.cyl(-.15,.85,.3,.05,.012,14,'#c9a86a');
return{parts:[P(b),P(m,null,{emitT:.06}),P(j),P(dw,null,{mv:'slide',sl:.35})],box:1}};
MD.plant=function(){var b=new B();b.cyl(0,0,0,.17,.34,14,'#9a4a2a',{r2:.21});b.cyl(0,.33,0,.19,.02,14,'#2a1a10');var r=rnd(5);
for(var i=0;i<12;i++){var a=i/12*Math.PI*2,t=.35+r()*.35;b.box(0,0,0,.06,.55+r()*.4,.01,[.12+r()*.08,.35+r()*.2,.12],{m:chain(tr(0,.33,0),ry(a),rz(t))})}return{parts:[P(b)],free:1}};
MD.clock=function(){var b=new B();b.cyl(0,1.75,0,.24,.05,24,'#4a3220',{m:rx(Math.PI/2)});var f=new B();f.cyl(0,1.75,0,.21,.052,24,WHITE,{m:rx(Math.PI/2)});
var h1=new B();h1.box(0,0,0,.02,.12,.004,'#111');var h2=new B();h2.box(0,0,0,.012,.17,.004,'#111');var h3=new B();h3.box(0,0,0,.004,.18,.004,'#a11');
return{parts:[P(b),P(f,'clock'),P(h1,null,{hand:'h',at:[0,1.75,.057]}),P(h2,null,{hand:'m',at:[0,1.75,.059]}),P(h3,null,{hand:'s',at:[0,1.75,.061]})]}};
MD.frame=function(o){var w=o.w||.62,h=o.h||.8,y=o.y||1.25,b=new B();b.box(0,y,.02,w,h,.04,o.col||'#c9a86a');var p=new B();p.wallq(0,y+.06,.042,w-.1,h-.12,WHITE);return{parts:[P(b),P(p,o.tex)]}};
MD.shelf=function(){var b=new B(),r=rnd(11);b.box(0,0,.18,1.0,2.0,.35,'#3a2618');for(var s=0;s<4;s++){b.box(0,.15+s*.48,.2,.94,.03,.33,'#2a1a10');for(var q=0;q<9;q++){var hh=.25+r()*.15;b.box(-.42+q*.1,.18+s*.48,.22,.08,hh,.25,[.2+r()*.4,.12+r()*.2,.1+r()*.15])}}return{parts:[P(b)]}};
MD.candleTable=function(){var b=new B();b.box(0,.6,0,.6,.06,.6,'#3a2618');[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]].forEach(function(q){b.box(q[0],0,q[1],.05,.6,.05,'#2a1a10')});b.cyl(-.08,.66,0,.035,.18,10,'#efe6d0');b.cyl(.1,.66,.06,.03,.12,10,'#efe6d0');b.cyl(0,.66,.02,.1,.01,14,'#c9a86a');b.cyl(.06,.66,-.12,.02,.004,8,'#f5eed7');
var f=new B();f.cyl(-.08,.84,0,.018,.05,8,[1,.75,.3],{r2:.002});f.cyl(.1,.78,.06,.015,.04,8,[1,.75,.3],{r2:.002});return{parts:[P(b),P(f,null,{flame:1})],free:1}};
MD.coffeeTable=function(){var b=new B();b.box(0,.38,0,1.0,.05,.55,'#4a2e1a');[[-.45,-.22],[.45,-.22],[-.45,.22],[.45,.22]].forEach(function(q){b.box(q[0],0,q[1],.05,.38,.05,'#3a2414')});b.cyl(.25,.43,.05,.04,.08,10,'#e9e1c8');b.box(-.2,.43,0,.3,.02,.22,'#c9c0a8');return{parts:[P(b)],free:1}};
MD.armchair=function(){var b=new B();b.box(0,0,0,.85,.42,.8,'#5a2f2f');b.box(0,.42,-.31,.85,.55,.18,'#4a2626');b.box(-.36,.42,0,.16,.25,.8,'#4a2626');b.box(.36,.42,0,.16,.25,.8,'#4a2626');return{parts:[P(b,'fabric')],free:1}};
MD.floorLamp=function(){var b=new B();b.cyl(0,0,0,.15,.03,12,'#222');b.cyl(0,0,0,.018,1.4,8,'#333');b.cyl(0,1.38,0,.25,.3,16,'#cbb88f',{r2:.15});return{parts:[P(b)],free:1}};
MD.rug=function(o){var b=new B();b.plane(0,.006,0,o.w||2.4,o.d||1.7,WHITE);return{parts:[P(b,o.tex||'rug')],free:1}};
MD.decal=function(o){var b=new B();b.plane(0,.007,0,o.w||.25,o.d||.25,WHITE);return{parts:[P(b,o.tex,{decal:1,wet:o.wet?1:0})],free:1}};
MD.tv=function(){var b=new B();b.box(0,0,.25,1.2,.5,.45,'#2a1a10');b.box(0,.5,.2,.9,.55,.05,'#0a0a0a');var s=new B();s.wallq(0,.53,.227,.84,.49,WHITE);return{parts:[P(b),P(s,'tv',{emitT:.03})]}};
MD.ceilLamp=function(o){var b=new B(),y=o.h||2.8;b.cyl(0,y-.3,0,.01,.3,6,'#222');b.cyl(0,y-.42,0,.25,.12,16,'#5a4a3a',{r2:.08});b.cyl(0,y-.47,0,.08,.06,10,'#e9e1c8');return{parts:[P(b)],free:1}};
MD.radiator=function(){var b=new B();for(var i=0;i<10;i++)b.box(-.4+i*.09,.15,.06,.07,.55,.08,'#cfcabd');return{parts:[P(b)]}};
MD.box=function(){var b=new B();b.box(0,0,.35,.5,.4,.4,'#a07a4a');b.box(0,.4,.35,.52,.02,.1,'#8a6a3a');return{parts:[P(b)]}};
MD.trash=function(){var b=new B();b.cyl(0,0,.25,.16,.45,14,'#4a4e50',{r2:.19});return{parts:[P(b)]}};
MD.table=function(){var b=new B();b.box(0,.72,0,1.0,.04,.7,'#6a4a30');[[-.44,-.3],[.44,-.3],[-.44,.3],[.44,.3]].forEach(function(q){b.box(q[0],0,q[1],.05,.72,.05,'#4a3220')});b.cyl(-.2,.76,.1,.035,.09,10,'#efe6d0');b.cyl(.2,.76,-.1,.11,.02,16,'#ddd');return{parts:[P(b)],free:1}};
MD.shoes=function(){var b=new B();b.box(-.08,0,.2,.1,.08,.26,'#2a1a10');b.box(.08,0,.24,.1,.08,.26,'#2a1a10');return{parts:[P(b)],free:1}};
/* ---------- حاجات بتتفتح ---------- */
MD.sideTable=function(){var b=new B();b.box(0,0,.25,.5,.6,.45,'#5a3a22');b.box(0,.6,.25,.54,.03,.49,'#4a2e1a');b.box(0,.05,.25,.46,.3,.41,'#2a1a10');b.cyl(.12,.63,.2,.08,.012,14,'#8a6a48');
var d=new B();d.box(0,.4,.25,.44,.16,.4,'#4a2e1a');d.box(0,.4,.25,.4,.02,.36,'#1a100a',{m:tr(0,.12,0)});d.box(0,.4,.46,.48,.17,.02,'#6a4630');d.box(0,.47,.475,.1,.025,.02,'#c9a86a');
return{parts:[P(b),P(d,null,{mv:'slide',sl:.3})],box:1}};
MD.phoneSmall=function(){var b=new B();b.box(0,0,0,.08,.012,.16,'#111');var s=new B();s.plane(0,.013,0,.07,.14,WHITE);return{parts:[P(b),P(s,'screen',{emitT:.95})],free:1}};
MD.jewelBox=function(){var b=new B();b.box(0,0,0,.24,.09,.17,'#7a1f2f');b.box(0,.02,0,.2,.075,.13,'#20080c');b.box(0,.09,-.07,.03,.01,.02,'#c9a86a');var l=new B();l.box(0,.09,0,.25,.03,.18,'#8a2535');l.box(0,.1,.085,.04,.02,.01,'#c9a86a');return{parts:[P(b),P(l,null,{mv:'lid',pivot:[0,.09,-.085]})],free:1}};
MD.mailbox=function(){var b=new B();b.box(0,1.1,.08,1.3,.66,.16,'#555a5c');var f=new B();f.wallq(0,1.1,.162,1.26,.62,WHITE);var dd=new B();dd.box(.32,1.12,.175,.22,.26,.012,'#6b6f70');dd.box(.41,1.24,.185,.02,.04,.01,'#222');var inn=new B();inn.box(.32,1.13,.1,.18,.18,.12,'#1a1a1a');inn.box(.32,1.14,.12,.14,.1,.01,'#efe6d0');return{parts:[P(b),P(f,'mail'),P(inn),P(dd,null,{mv:'hinge',pivot:[.21,0,.175],hd:1})],box:1}};
MD.carton=function(){var b=new B();b.box(0,0,0,.55,.42,.42,'#a07a4a');b.box(0,.02,0,.5,.4,.37,'#6a4a2a');b.cyl(-.1,.05,.05,.07,.25,10,'#2a3a4a');var l1=new B();l1.box(0,.42,-.105,.55,.015,.21,'#b08a5a');var l2=new B();l2.box(0,.42,.105,.55,.015,.21,'#b08a5a');return{parts:[P(b),P(l1,null,{mv:'lid',pivot:[0,.42,-.21]}),P(l2,null,{mv:'lid',pivot:[0,.42,.21],hd:-1})],free:1}};
/* ---------- المكتب ---------- */
MD.desk=function(){var b=new B();b.box(0,.74,0,1.7,.05,.8,'#4a2e1a');b.box(-.7,0,0,.3,.74,.76,'#3e2616');b.box(.7,0,0,.3,.74,.76,'#3e2616');b.box(0,.3,-.36,1.1,.44,.04,'#3e2616');b.box(.7,.06,.385,.26,.3,.01,'#4a2e1a');b.box(.7,.21,.395,.08,.02,.02,'#c9a86a');b.plane(0,.791,.05,1.0,.55,'#2a4a3a');
var d=new B();d.box(-.7,.48,.02,.26,.2,.7,'#3a2414');d.box(-.7,.48,.38,.28,.21,.02,'#4a2e1a');d.box(-.7,.57,.395,.08,.02,.02,'#c9a86a');d.box(-.72,.68,.1,.2,.01,.28,'#efe6d0');d.box(-.68,.69,.05,.2,.01,.28,'#e6dcc4');
return{parts:[P(b),P(d,null,{mv:'slide',sl:.4})],free:1}};
MD.deskLamp=function(){var b=new B();b.box(0,0,0,.24,.04,.16,'#c9a86a');b.box(0,.04,0,.03,.3,.03,'#c9a86a');b.cyl(0,.3,0,.18,.1,16,'#1f6b46',{r2:.05});var bl=new B();bl.cyl(0,.29,0,.05,.02,10,[1,.9,.6]);return{parts:[P(b),P(bl,null,{lampBulb:1})],free:1}};
MD.deskPhone=function(){var b=new B();b.box(0,0,0,.24,.08,.2,'#1a1a1a');b.cyl(0,.08,.02,.06,.01,14,'#333');var h=new B();h.box(0,.1,0,.28,.05,.07,'#222');h.box(-.12,.08,0,.06,.06,.08,'#222');h.box(.12,.08,0,.06,.06,.08,'#222');return{parts:[P(b),P(h,null,{ring:1})],free:1}};
MD.typewriter=function(){var b=new B();b.box(0,0,0,.42,.12,.32,'#232323');b.box(0,.12,-.08,.42,.08,.16,'#2a2a2a');b.cyl(0,.2,-.1,.04,.42,10,'#111',{m:rz(Math.PI/2),m0:tr(-.21,0,0)});b.box(0,.2,-.12,.3,.2,.01,'#efe6d0');for(var i=0;i<9;i++)for(var j=0;j<3;j++)b.cyl(-.16+i*.04,.12,.04+j*.04,.012,.02,6,'#ccc');return{parts:[P(b)],free:1}};
MD.folder=function(o){var b=new B();b.box(0,0,0,.32,.03,.24,o.col||'#d9a441');b.box(0,.03,0,.3,.006,.22,'#efe6d0');if(o.stamp)b.box(.06,.031,-.05,.12,.004,.04,'#c0392b');return{parts:[P(b)],free:1}};
MD.filingCab=function(){var b=new B();b.box(0,0,.3,.55,1.3,.58,'#56636b');var parts=[P(b)];for(var i=0;i<3;i++){var d=new B();d.box(0,.08+i*.41,.3,.5,.37,.56,'#45525a');d.box(0,.08+i*.41,.59,.52,.37,.02,'#4c5961');d.box(0,.3+i*.41,.605,.14,.03,.02,'#c9c9c9');d.box(0,.16+i*.41,.32,.44,.2,.45,'#d9a441');parts.push(P(d,null,{mv:'slide',sl:i===1?.38:0}))}return{parts:parts,box:1}};
MD.corkboard=function(o){var b=new B();b.box(0,1.1,.02,1.5,1.0,.04,'#4a3220');var c=new B();c.wallq(0,1.14,.045,1.42,.92,WHITE);var p=new B(),r=rnd(3),n=o.full?9:4;for(var i=0;i<n;i++){var x=-.55+(i%4)*.37+r()*.05,y=1.3+Math.floor(i/4)*.28-r()*.05;p.wallq(x,y,.05,.2,.24,i%3===1?'#fff7b0':'#f1ead8');p.cyl(x,y+.2,.055,.015,.012,8,'#c0392b',{m:rx(Math.PI/2)})}
if(o.full){p.wallq(0,1.35,.052,.16,.2,'#2b2b2b');for(var k=0;k<6;k++){var a=-.5+k*.2;p.box(a,1.5-(k%2)*.3,.056,.3,.006,.004,'#e3343f',{m:rz((k%2?.6:-.6))})}}return{parts:[P(b),P(c,'cork'),P(p)]}};
MD.paperFloor=function(){var b=new B();b.box(0,0,0,.21,.004,.29,'#efe6d0');b.box(0,.004,-.05,.15,.002,.01,'#888');b.box(0,.004,0,.12,.002,.01,'#888');return{parts:[P(b,null,{glow:1})],free:1}};
MD.coatRack=function(){var b=new B();b.cyl(0,0,0,.2,.03,12,'#2a1a10');b.cyl(0,0,0,.025,1.8,8,'#3a2414');for(var i=0;i<4;i++)b.box(0,1.7,0,.25,.03,.03,'#3a2414',{m:chain(ry(i*Math.PI/2),tr(.1,0,0))});b.box(.12,1.05,.0,.3,.7,.12,'#2e2b2a');b.cyl(.12,1.72,0,.16,.07,14,'#1e1c1a');return{parts:[P(b,'fabric')],free:1}};
MD.chair=function(){var b=new B();b.box(0,.45,0,.5,.08,.5,'#3a2010');b.box(0,.53,-.22,.5,.6,.08,'#3a2010');b.cyl(0,0,0,.03,.45,8,'#222');b.cyl(0,0,0,.26,.03,10,'#222');return{parts:[P(b)],free:1}};
MD.plate=function(o){var b=new B();b.box(0,0,0,.34,.08,.06,'#2a1a10');var t=new B();t.wallq(0,.01,.031,.3,.06,WHITE);return{parts:[P(b),P(t,o.tex||'plate')],free:1}};
/* ---------- الشيدر ---------- */
var VS='attribute vec3 aP,aN,aC;attribute vec2 aU;uniform mat4 uVP,uM;varying vec3 vP,vN,vC;varying vec2 vU;void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=(uM*vec4(aN,0.)).xyz;vC=aC;vU=aU;gl_Position=uVP*w;}';
var FS='precision mediump float;varying vec3 vP,vN,vC;varying vec2 vU;uniform sampler2D uT;uniform vec3 uE,uLP,uSD,uMoonD,uMoonC,uPL,uPC,uCam;uniform float uSpot,uAmb,uFlash,uHi,uWet,uA;'+
'void main(){vec4 tx=texture2D(uT,vU);vec3 base=vC*tx.rgb;vec3 n=normalize(vN);vec3 L=uLP-vP;float d=length(L);L/=d;'+
'float ca=dot(-L,normalize(uSD));float cone=smoothstep(.885,.975,ca)*.85+smoothstep(.72,.9,ca)*.15;cone*=uSpot;float att=1.3/(1.+.22*d*d);'+
'float df=max(dot(n,L),0.);vec3 V=normalize(uCam-vP);vec3 Hh=normalize(L+V);float sp=pow(max(dot(n,Hh),0.),uWet>0.?60.:28.)*(uWet>0.?1.6:.18);'+
'vec3 c=base*(vec3(uAmb)+uMoonC*max(dot(n,-uMoonD),0.)+vec3(1.,.9,.72)*cone*att*df*1.6);'+
'vec3 pl=uPL-vP;float pd=length(pl);c+=base*uPC*max(dot(n,pl/pd),0.)/(1.+3.*pd*pd);'+
'c+=vec3(1.,.95,.85)*cone*att*sp;c+=uE*tx.rgb;c+=base*uFlash;c+=uHi*vec3(.35,.28,.08)*(.4+cone);'+
'float fd=length(uCam-vP);c=mix(vec3(.008,.01,.012),c,exp(-fd*.1));gl_FragColor=vec4(pow(c,vec3(.72)),tx.a*uA);}';

/* ---------- المحرك ---------- */
var E=null;
function sh(gl,t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o}
function supported(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
function texOf(gl,name,cache){if(!name)return cache.white;if(cache[name])return cache[name];if(!TEX[name])return cache.white;var c=TEX[name](),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
var pot=(c.width&(c.width-1))===0&&(c.height&(c.height-1))===0;if(pot){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT)}else{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}cache[name]=t;return t}
function upload(gl,p){var b=p.b,n=b.p.length/3,a=new Float32Array(n*11);for(var i=0;i<n;i++){var o=i*11;a[o]=b.p[i*3];a[o+1]=b.p[i*3+1];a[o+2]=b.p[i*3+2];a[o+3]=b.n[i*3];a[o+4]=b.n[i*3+1];a[o+5]=b.n[i*3+2];a[o+6]=b.c[i*3];a[o+7]=b.c[i*3+1];a[o+8]=b.c[i*3+2];a[o+9]=b.u[i*2];a[o+10]=b.u[i*2+1]}var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);p.buf=buf;p.cnt=n;p.min=b.min;p.max=b.max;p.b=null}

function shell(A){var parts=[],w=A.w,d=A.d,H=A.h,fl=new B();fl.plane(0,0,0,w,d,WHITE,{us:w/2*(A.fu||2)/2,vs:d/2*(A.fu||2)/2});parts.push(P(fl,A.floor));
var ce=new B();ce.quad(ident(),[-w/2,H,d/2],[w/2,H,d/2],[w/2,H,-d/2],[-w/2,H,-d/2],[0,-1,0],hex(A.ceil||'#2a2a26'));parts.push(P(ce));
var wl=new B(),tb=new B(),walls=[[0,-d/2,0,w],[Math.PI,d/2,0,w],[Math.PI/2,-w/2,1,d],[-Math.PI/2,w/2,1,d]];
walls.forEach(function(q){var m=q[2]?chain(tr(q[1],0,0),ry(q[0])):chain(tr(0,0,q[1]),ry(q[0]));wl.wallq(0,0,0,q[3],H,WHITE,{m:m,us:q[3]/(A.wu||2),vs:H/2.8});tb.box(0,0,.015,q[3],.12,.03,'#2a1c12',{m:m});tb.box(0,H-.1,.03,q[3],.1,.06,'#3a2b20',{m:m})});
parts.push(P(wl,A.wall));parts.push(P(tb));return parts}
function place(A,o){var y=o.y||0;if(o.side){var s=o.side,off=o.off||0;if(s==='n')return chain(tr(off,y,-A.d/2),ry(0));if(s==='s')return chain(tr(-off,y,A.d/2),ry(Math.PI));if(s==='w')return chain(tr(-A.w/2,y,-off),ry(Math.PI/2));return chain(tr(A.w/2,y,off),ry(-Math.PI/2))}return chain(tr(o.at[0],y,o.at[1]),ry(o.ry||0))}
function itemById(id){if(!id||!E)return null;for(var i=0;i<E.ctx.items.length;i++)if(E.ctx.items[i].id===id)return E.ctx.items[i];return null}
var NOSOLID={footprints:1,rug:1,decal:1,doorway:1,door:1,entrance:1,stairsDown:1,window:1,frame:1,clock:1,wallCab:1,ceilLamp:1,phoneSmall:1,jewelBox:1,folder:1,paperFloor:1,deskLamp:1,deskPhone:1,typewriter:1,corkboard:1,plate:1,mailbox:1,elevator:1,radiator:1};
var DOORPT={door:[0,0,.45],doorway:[0,0,.45],entrance:[0,0,.45],stairsDown:[0,0,.6],stairsUp:[0,0,2.35]};
function buildArea(key){var gl=E.gl,A=E.level.areas[key],objs=[],solids=[];
shell(A).forEach(function(p){upload(gl,p);objs.push({parts:[p],M:ident()})});
A.obj.forEach(function(o,ix){var md=MD[o.m]?MD[o.m](o.o||{}):MD.box();md.parts.forEach(function(p){upload(gl,p)});var M=place(A,o),mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
md.parts.forEach(function(p){if(p.decal&&!md.free)return;for(var a=0;a<3;a++){mn[a]=Math.min(mn[a],p.min[a]);mx[a]=Math.max(mx[a],p.max[a])}});if(mn[0]>1e8){md.parts.forEach(function(p){for(var a=0;a<3;a++){mn[a]=Math.min(mn[a],p.min[a]);mx[a]=Math.max(mx[a],p.max[a])}})}
if(mx[1]-mn[1]<.14){mx[1]=mn[1]+.14}
var mov=md.parts.some(function(p){return !!p.mv}),ob={ix:ix,def:o,parts:md.parts,M:M,min:mn,max:mx,cen:xf(M,[(mn[0]+mx[0])/2,(mn[1]+mx[1])/2,(mn[2]+mx[2])/2],1),top:xf(M,[(mn[0]+mx[0])/2,Math.min(mx[1]+.1,A.h-.2),(mn[2]+mx[2])/2],1),openT:o.open?1:0,opened:!!o.open,cont:!!(o.box||md.box||(mov&&!o.exit&&o.m!=='door')),iact:false,small:!!md.free};
ob.iact=!!(o.item||o.exit||o.gate||o.act||ob.cont);
if(DOORPT[o.m]&&(o.exit||o.gate))ob.dp=xf(M,DOORPT[o.m],1);
// صلابة (للتصادم) — مستطيل على الأرض
if(!NOSOLID[o.m]&&!md.free&&mx[1]>.3||(md.free&&!NOSOLID[o.m]&&mx[1]>.35)){var xs=[],zs=[];[[mn[0],mn[2]],[mx[0],mn[2]],[mn[0],mx[2]],[mx[0],mx[2]]].forEach(function(c){var q=xf(M,[c[0],0,c[1]],1);xs.push(q[0]);zs.push(q[2])});solids.push([Math.min.apply(null,xs),Math.min.apply(null,zs),Math.max.apply(null,xs),Math.max.apply(null,zs)])}
objs.push(ob)});
return{key:key,A:A,objs:objs,solids:solids,yaw:A.yaw||0,pitch:-.08,eye:[A.eye[0],1.6,A.eye[1]]}}
function area(){return E.areas[E.cur]}

function init(ctx){
var wrap=document.createElement('div');wrap.className='s3'+(ctx.office?' s3o':'');wrap.innerHTML='<canvas></canvas><div class="s3l"></div><div class="s3x"></div><div class="s3room"></div><div class="s3joy" aria-label="امشي"><i></i></div><div class="s3z"><button data-z="-1" aria-label="قرّب">+</button><button data-z="1" aria-label="بعّد">−</button></div><div class="s3tip">'+(ctx.tip||'العصاية على الشمال تمشّيك • اسحب على الشاشة عشان تبص • قرّب من الحاجة ودوس عليها')+'</div><div class="s3fade"></div>';
var cvs=wrap.querySelector('canvas'),gl=cvs.getContext('webgl',{antialias:true,preserveDrawingBuffer:false})||cvs.getContext('experimental-webgl');if(!gl)return null;
var pr=gl.createProgram();gl.attachShader(pr,sh(gl,gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl,gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
var U={};['uVP','uM','uT','uE','uLP','uSD','uMoonD','uMoonC','uPL','uPC','uCam','uSpot','uAmb','uFlash','uHi','uWet','uA'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
var At={p:gl.getAttribLocation(pr,'aP'),n:gl.getAttribLocation(pr,'aN'),c:gl.getAttribLocation(pr,'aC'),u:gl.getAttribLocation(pr,'aU')};
var cache={};var w1=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,w1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));cache.white=w1;
gl.enable(gl.DEPTH_TEST);
E={gl:gl,U:U,A:At,cache:cache,wrap:wrap,cvs:cvs,fov:66,tYaw:null,tPitch:null,tFov:null,ctx:ctx,key:ctx.key,flash:0,nextFlash:performance.now()+7000,t0:performance.now(),last:performance.now(),run:false,level:ctx.level,areas:{},cur:null,busy:false,joy:[0,0],keys:{},bob:0,lampOn:true};
var st=ctx.state||{};go(st.area||ctx.level.start,null,true);if(st.pos){var a=area();a.eye[0]=st.pos[0];a.eye[2]=st.pos[1];a.yaw=E.yaw=st.yaw||a.yaw}
bindInput();return E}
function go(key,from,first){if(!E.areas[key])E.areas[key]=buildArea(key);E.cur=key;var a=area();
if(from){var en=a.objs.filter(function(o){return o.def&&o.def.exit===from&&o.dp})[0];if(en){var M=en.M,dir=norm(xf(M,[0,0,1],0)),p=xf(M,DOORPT[en.def.m]||[0,0,.45],1);a.eye[0]=p[0]+dir[0]*.75;a.eye[2]=p[2]+dir[2]*.75;a.yaw=Math.atan2(-dir[0],-dir[2]);a.pitch=-.05}}
E.yaw=a.yaw;E.pitch=a.pitch;E.tYaw=E.tPitch=null;E.armed=false;E.wrap.querySelector('.s3room').textContent=a.A.name;if(!first&&E.ctx.onMove)E.ctx.onMove(key,a.A.name);save3()}
function save3(){if(E&&E.ctx.onState){var a=area();E.ctx.onState({area:E.cur,pos:[a.eye[0],a.eye[2]],yaw:E.yaw})}}
function travel(o){if(E.busy)return;E.busy=true;var a=area(),from=E.cur;a.yaw=E.yaw;a.pitch=E.pitch;o.opening=1;if(E.ctx.onSfx)E.ctx.onSfx(o.def.m==='door'?'door':'steps');var fd=E.wrap.querySelector('.s3fade'),isD=o.def.m==='door';
setTimeout(function(){fd.classList.add('on')},isD?380:60);setTimeout(function(){o.opening=0;o.openT=o.def.open?1:0;go(o.def.exit,from);if(E.ctx.onSfx&&isD)E.ctx.onSfx('steps');setTimeout(function(){fd.classList.remove('on');E.busy=false},250)},isD?900:600)}

function camVec(){var cy=Math.cos(E.yaw),sy=Math.sin(E.yaw),cp=Math.cos(E.pitch),sp=Math.sin(E.pitch);return[-sy*cp,sp,-cy*cp]}
function eye(){return area().eye}
function pick(cx,cy){var EYE=eye(),r=E.cvs.getBoundingClientRect(),nx=(cx-r.left)/r.width*2-1,ny=1-(cy-r.top)/r.height*2,f=camVec(),rt=norm(cross(f,[0,1,0])),up=cross(rt,f),th=Math.tan(E.fov*D2R/2),as=r.width/r.height;
var d=norm([f[0]+rt[0]*nx*th*as+up[0]*ny*th,f[1]+rt[1]*nx*th*as+up[1]*ny*th,f[2]+rt[2]*nx*th*as+up[2]*ny*th]),best=null,bt=1e9;
area().objs.forEach(function(o){if(!o.iact||hidden(o))return;var M=o.M,ox=EYE[0]-M[12],oy=EYE[1]-M[13],oz=EYE[2]-M[14],lo=[M[0]*ox+M[1]*oy+M[2]*oz,M[4]*ox+M[5]*oy+M[6]*oz,M[8]*ox+M[9]*oy+M[10]*oz],ld=[M[0]*d[0]+M[1]*d[1]+M[2]*d[2],M[4]*d[0]+M[5]*d[1]+M[6]*d[2],M[8]*d[0]+M[9]*d[1]+M[10]*d[2]];
var t0=-1e9,t1=1e9;for(var a=0;a<3;a++){var pad=.08;if(Math.abs(ld[a])<1e-6){if(lo[a]<o.min[a]-pad||lo[a]>o.max[a]+pad)return}else{var ta=(o.min[a]-pad-lo[a])/ld[a],tb=(o.max[a]+pad-lo[a])/ld[a];if(ta>tb){var q=ta;ta=tb;tb=q}t0=Math.max(t0,ta);t1=Math.min(t1,tb)}}
var pr=(o.small?-.3:0)+(o.def.item&&!o.cont?-.15:0);if(t0<=t1&&t1>0&&t0+pr<bt){bt=t0+pr;best=o}});return best}
function hidden(o){if(o.def.cin===undefined)return false;var c=area().objs.filter(function(x){return x.ix===o.def.cin})[0];return c&&c.openT<.6}
function dist(o){var e=eye(),M=o.M,lx=e[0]-M[12],lz=e[2]-M[14],px=M[0]*lx+M[2]*lz,pz=M[8]*lx+M[10]*lz,dx=Math.max(o.min[0]-px,0,px-o.max[0]),dz=Math.max(o.min[2]-pz,0,pz-o.max[2]);return Math.hypot(dx,dz)}
function faceTo(o,fov){var EYE=eye(),v=[o.cen[0]-EYE[0],o.cen[1]-EYE[1],o.cen[2]-EYE[2]],yaw=Math.atan2(-v[0],-v[2]),pit=Math.atan2(v[1],Math.hypot(v[0],v[2]));while(yaw-E.yaw>Math.PI)yaw-=2*Math.PI;while(yaw-E.yaw<-Math.PI)yaw+=2*Math.PI;E.tYaw=yaw;E.tPitch=Math.max(-1.2,Math.min(.7,pit));if(fov)E.tFov=fov}
var REACH=1.5;
function act(o){if(!o||E.busy)return;var df=o.def,d=dist(o);
if(df.gate){var g=itemById(df.gate);if(g&&g.locked){if(d>REACH+.6){faceTo(o);hint('قرّب من الباب');return}faceTo(o);E.ctx.onPick(g);return}travel(o);return}
if(df.exit&&!df.item){travel(o);return}
if(d>REACH){faceTo(o);hint('قرّب أكتر عشان '+(o.cont?'تفتحه':'تفتّشه'));return}
if(o.cont){o.opened=!o.opened;if(E.ctx.onSfx)E.ctx.onSfx(o.opened?(o.parts.some(function(p){return p.mv==='slide'})?'drawer':'door'):'click');if(o.opened&&df.note&&!o.noted){o.noted=1;setTimeout(function(){E.ctx.onNote&&E.ctx.onNote(df.note)},350)}if(o.opened)faceTo(o);if(!o.opened||(!df.item&&!df.act))return}
if(df.act){if(!o.cont)faceTo(o);E.ctx.onAct&&E.ctx.onAct(df.act,o);return}
if(df.item){var it=itemById(df.item);if(it){faceTo(o,Math.min(E.fov,50));E.ctx.onPick(it)}}}
function hint(t){var h=E.wrap.querySelector('.s3h');if(!h){h=document.createElement('div');h.className='s3h';E.wrap.appendChild(h)}h.textContent=t;h.classList.add('on');clearTimeout(h._t);h._t=setTimeout(function(){h.classList.remove('on')},1600)}

function bindInput(){var c=E.cvs,pts={},sx=0,sy=0,moved=0,pd=0,ly=0,lp=0,J=E.wrap.querySelector('.s3joy'),K=J.querySelector('i'),jid=null,jc=[0,0];
c.style.touchAction='none';J.style.touchAction='none';
J.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();jid=e.pointerId;J.setPointerCapture&&J.setPointerCapture(jid);var r=J.getBoundingClientRect();jc=[r.left+r.width/2,r.top+r.height/2];jm(e)});
function jm(e){if(e.pointerId!==jid)return;var R=J.clientWidth/2,dx=e.clientX-jc[0],dy=e.clientY-jc[1],l=Math.hypot(dx,dy);if(l>R){dx*=R/l;dy*=R/l}K.style.transform='translate('+dx+'px,'+dy+'px)';E.joy=[dx/R,dy/R];J.classList.add('on')}
J.addEventListener('pointermove',jm);function je(e){if(e.pointerId!==jid)return;jid=null;E.joy=[0,0];K.style.transform='';J.classList.remove('on');save3()}J.addEventListener('pointerup',je);J.addEventListener('pointercancel',je);
c.addEventListener('pointerdown',function(e){c.setPointerCapture&&c.setPointerCapture(e.pointerId);pts[e.pointerId]=[e.clientX,e.clientY];sx=e.clientX;sy=e.clientY;moved=0;ly=E.yaw;lp=E.pitch;E.tYaw=E.tPitch=null;var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
c.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;pts[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]],nd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd){E.fov=Math.max(34,Math.min(78,E.fov*pd/nd));pd=nd}moved=99;return}
var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>6)moved=1;var r=c.getBoundingClientRect(),s=E.fov*D2R/r.height;E.yaw=ly-dx*s*1.15;E.pitch=Math.max(-1.2,Math.min(.7,lp-dy*s*1.15))});
c.addEventListener('pointerup',function(e){var was=pts[e.pointerId];delete pts[e.pointerId];if(!was)return;if(moved){save3();return}act(pick(e.clientX,e.clientY))});
c.addEventListener('pointercancel',function(e){delete pts[e.pointerId]});
c.addEventListener('wheel',function(e){e.preventDefault();E.fov=Math.max(34,Math.min(78,E.fov+e.deltaY*.03))},{passive:false});
E.wrap.querySelector('.s3z').addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(!b)return;E.tFov=Math.max(34,Math.min(78,(E.tFov||E.fov)+(+b.dataset.z)*10))});
E.wrap.querySelector('.s3l').addEventListener('click',function(e){var b=e.target.closest('[data-ex]');if(!b)return;var o=area().objs.filter(function(x){return x.ix===+b.dataset.ex})[0];if(!o)return;if(o.def.gate){var g=itemById(o.def.gate);if(g&&g.locked){faceTo(o);E.ctx.onPick(g);return}}travel(o)});
var kd=function(e){if(!E||!document.body.contains(E.wrap))return;var t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;var k=e.key.toLowerCase();if('wasd'.indexOf(k)>=0&&k.length===1||k.indexOf('arrow')===0){E.keys[k]=e.type==='keydown';if(e.type==='keydown'&&k.indexOf('arrow')===0)e.preventDefault()}};document.addEventListener('keydown',kd);document.addEventListener('keyup',kd);
E.vis=true}

function collide(a,x,z){var A=a.A,r=.3,mx=A.w/2-r,mz=A.d/2-r;x=Math.max(-mx,Math.min(mx,x));z=Math.max(-mz,Math.min(mz,z));
a.solids.forEach(function(s){var x0=s[0]-r,z0=s[1]-r,x1=s[2]+r,z1=s[3]+r;if(x>x0&&x<x1&&z>z0&&z<z1){var dl=x-x0,dr=x1-x,dt=z-z0,db=z1-z,m=Math.min(dl,dr,dt,db);if(m===dl)x=x0;else if(m===dr)x=x1;else if(m===dt)z=z0;else z=z1}});return[x,z]}
function move(dt){var a=area(),K=E.keys,jx=E.joy[0]+((K.d||K.arrowright)?1:0)-((K.a||K.arrowleft)?1:0),jy=E.joy[1]+((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0);
if(Math.abs(jx)<.08&&Math.abs(jy)<.08){E.bob*=.9;return}var sp=1.6*dt,fx=-Math.sin(E.yaw),fz=-Math.cos(E.yaw),rx_=Math.cos(E.yaw),rz_=-Math.sin(E.yaw);
var nx=a.eye[0]+(fx*-jy+rx_*jx)*sp,nz=a.eye[2]+(fz*-jy+rz_*jx)*sp,q=collide(a,nx,nz);a.eye[0]=q[0];a.eye[2]=q[1];E.bob+=dt*9*Math.min(1,Math.hypot(jx,jy));E.stepAcc=(E.stepAcc||0)+dt*Math.min(1,Math.hypot(jx,jy));if(E.stepAcc>.55){E.stepAcc=0;E.ctx.onStep&&E.ctx.onStep()}
// الأبواب: لما تمشي ناحيتها تنقلك
var hit=null;a.objs.forEach(function(o){if(!o.dp||!o.def.exit)return;var d=Math.hypot(a.eye[0]-o.dp[0],a.eye[2]-o.dp[2]);if(d<.55)hit=o});
if(!hit)E.armed=true;else if(E.armed&&!E.busy){var g=o2it(hit);if(g&&g.locked){E.armed=false;hint('الباب مقفول بقفل أرقام. دوس عليه');}else{E.armed=false;travel(hit)}}}
function o2it(o){return o.def.gate?itemById(o.def.gate):null}

function draw(now){var gl=E.gl,U=E.U,A=E.A,c=E.cvs,ar_=area(),AR=ar_.A,EYE=[ar_.eye[0],1.6+Math.sin(E.bob)*.025,ar_.eye[2]],dpr=Math.min(window.devicePixelRatio||1,1.5),W=Math.round(c.clientWidth*dpr),H=Math.round(c.clientHeight*dpr);if(!W||!H)return;if(c.width!==W||c.height!==H){c.width=W;c.height=H}gl.viewport(0,0,W,H);
gl.clearColor(.008,.01,.012,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
var f=camVec(),tgt=[EYE[0]+f[0],EYE[1]+f[1],EYE[2]+f[2]],VP=mul(persp(E.fov*D2R,W/H,.05,30),lookAt(EYE,tgt,[0,1,0]));E.VP=VP;E.EYE=EYE;
var rt=norm(cross(f,[0,1,0])),lp=[EYE[0]+rt[0]*.22,EYE[1]-.18,EYE[2]+rt[2]*.22];
var t=(now-E.t0)/1000,flick=.75+.25*Math.sin(t*9)*Math.sin(t*5.3+1),lampOn=AR.lamp&&E.lampOn;
gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform3fv(U.uLP,lp);gl.uniform3fv(U.uSD,[tgt[0]-lp[0],tgt[1]-lp[1],tgt[2]-lp[2]]);gl.uniform3fv(U.uCam,EYE);
gl.uniform1f(U.uSpot,AR.noFlash?0:1);gl.uniform1f(U.uAmb,(AR.amb||.035)+(lampOn?.05:0));gl.uniform3fv(U.uMoonD,norm([.3,-.35,1]));gl.uniform3fv(U.uMoonC,[.045,.06,.1]);
var pl=AR.pl||AR.lamp||[0,-50,0],pc=AR.lamp?(lampOn?[1.4,1.05,.6]:[0,0,0]):(AR.pl?[.6*flick,.34*flick,.1*flick]:[0,0,0]);gl.uniform3fv(U.uPL,pl);gl.uniform3fv(U.uPC,pc);gl.uniform1f(U.uFlash,E.flash);gl.uniform1i(U.uT,0);
var S=4*11;function bind(p){gl.bindBuffer(gl.ARRAY_BUFFER,p.buf);gl.enableVertexAttribArray(A.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,S,0);gl.enableVertexAttribArray(A.n);gl.vertexAttribPointer(A.n,3,gl.FLOAT,false,S,12);gl.enableVertexAttribArray(A.c);gl.vertexAttribPointer(A.c,3,gl.FLOAT,false,S,24);gl.enableVertexAttribArray(A.u);gl.vertexAttribPointer(A.u,2,gl.FLOAT,false,S,36)}
var decals=[],d=new Date(),hr=(d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,mn=(d.getMinutes()+d.getSeconds()/60)/60*Math.PI*2,sc=(d.getSeconds()+d.getMilliseconds()/1000)/60*Math.PI*2,ring=E.ctx.ringing&&E.ctx.ringing();
ar_.objs.forEach(function(o){if(o.def&&o.def.cin!==undefined&&hidden(o))return;var hi=o===E.hiObj?(.2+.16*Math.sin(t*5)):0,it=o.def?itemById(o.def.item||o.def.gate):null;
o.parts.forEach(function(p){if(p.decal){decals.push([o,p,hi]);return}var M=o.M,ot=o.openT||0;
if(p.mv==='hinge'||(p.pivot&&!p.mv)){M=chain(M,tr(p.pivot[0],p.pivot[1],p.pivot[2]),ry(-ot*(p.hd||1)*1.25),tr(-p.pivot[0],-p.pivot[1],-p.pivot[2]))}
else if(p.mv==='slide'){M=chain(M,tr(0,0,ot*(p.sl===undefined?.35:p.sl)))}
else if(p.mv==='lid'){M=chain(M,tr(p.pivot[0],p.pivot[1],p.pivot[2]),rx(ot*(p.hd||1)*-1.7),tr(-p.pivot[0],-p.pivot[1],-p.pivot[2]))}
if(p.ring&&ring){M=chain(M,tr(0,.12*(.5+.5*Math.sin(t*40)),0),rz(.06*Math.sin(t*55)))}
if(p.hand){var a=p.hand==='h'?hr:p.hand==='m'?mn:sc;M=chain(M,tr(p.at[0],p.at[1],p.at[2]),rz(-a))}
gl.uniformMatrix4fv(U.uM,false,M);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texOf(gl,p.tex,E.cache));
var em=[0,0,0];if(p.flame)em=[1.4*flick,.9*flick,.4*flick];if(p.emitT)em=[p.emitT,p.emitT,p.emitT*1.15];if(p.led)em=it&&it.solved?[.1,.9,.3]:[.95,.08,.05];if(p.lampBulb)em=lampOn?[1.6,1.4,.9]:[.05,.05,.05];if(p.glow)em=[.25+.15*Math.sin(t*4),.22+.13*Math.sin(t*4),.15];
gl.uniform3fv(U.uE,em);gl.uniform1f(U.uHi,hi);gl.uniform1f(U.uWet,p.wet?.6:0);gl.uniform1f(U.uA,1);bind(p);gl.drawArrays(gl.TRIANGLES,0,p.cnt)})});
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
decals.forEach(function(x){var o=x[0],p=x[1];gl.uniformMatrix4fv(U.uM,false,o.M);gl.bindTexture(gl.TEXTURE_2D,texOf(gl,p.tex,E.cache));gl.uniform3fv(U.uE,[0,0,0]);gl.uniform1f(U.uHi,x[2]);gl.uniform1f(U.uWet,p.wet?1:0);gl.uniform1f(U.uA,.92);bind(p);gl.drawArrays(gl.TRIANGLES,0,p.cnt)});
gl.depthMask(true);gl.disable(gl.BLEND)}

function proj(p){var m=E.VP,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.05)return null;return[(x/w*.5+.5)*E.cvs.clientWidth,(1-(y/w*.5+.5))*E.cvs.clientHeight]}
function esc3(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function labels(){var top=null,tdd=.955,f0=camVec(),E0=eye();area().objs.forEach(function(o){if(!o.iact||hidden(o)||(o.def.exit&&!o.def.item&&!o.def.act))return;var v=norm([o.cen[0]-E0[0],o.cen[1]-1.6,o.cen[2]-E0[2]]),q=dot(f0,v)+(o.small?.01:0);if(q>tdd&&dist(o)<3.5){tdd=q;top=o}});var h='',best=null,bd=1e9,W=E.cvs.clientWidth,Hh=E.cvs.clientHeight,seen={},f=camVec(),EYE=eye();area().objs.forEach(function(o){if(!o.iact||hidden(o))return;var df=o.def,it=itemById(df.item||df.gate),d=dist(o),v=norm([o.cen[0]-EYE[0],o.cen[1]-1.6,o.cen[2]-EYE[2]]),dd=dot(f,v);
if(dd>.9&&d<=REACH&&d<bd){bd=d;best=o}
var p=proj(df.exit&&!df.item&&!df.act?o.cen:o.top);if(!p||p[0]<-60||p[0]>W+60||dd<.3)return;p[1]=Math.max(44,Math.min(Hh-30,p[1]));var near=d<=REACH,x=p[0].toFixed(0),y=p[1].toFixed(0);
var cen=o===top;if(df.item&&it){var first=!seen[df.item];seen[df.item]=1;if((cen&&d<3.5||it.found&&dd>.8)&&first)h+='<div class="s3n'+(near?' lit':'')+(it.found?' done':'')+'" style="left:'+x+'px;top:'+y+'px">'+(it.num?'<i>'+it.num+'</i>':'')+(it.dec&&it.found?'<i class="x">×</i>':'')+esc3(it.n)+'</div>';else if(!it.found&&!cen&&d<5)h+='<div class="s3g" style="left:'+x+'px;top:'+(+y+14)+'px"></div>'}
else if((o.cont||df.act)&&!df.item&&d<3.2&&cen){h+='<div class="s3n c'+(near?' lit':'')+'" style="left:'+x+'px;top:'+y+'px">'+esc3(df.nm||'')+(o.cont&&near?' · '+(o.opened?'اقفل':'افتح'):'')+'</div>'}
if(df.exit){var lk=df.gate&&it&&it.locked;var yy=df.item?(+y+30):+y;h+='<button class="s3e'+(lk?' lk':'')+'" data-ex="'+o.ix+'" style="left:'+x+'px;top:'+yy+'px">'+(lk?'مقفولة · ':'')+esc3(df.xl||'ادخل')+'</button>'}});
E.hiObj=best;var L=E.wrap.querySelector('.s3l');if(L._h!==h){L.innerHTML=h;L._h=h}E.wrap.querySelector('.s3x').classList.toggle('on',!!best)}

function loop(){if(E.run)return;E.run=true;E.last=performance.now();requestAnimationFrame(frame)}
function frame(now){if(!E||!document.body.contains(E.wrap)){if(E)E.run=false;return}if(!E.vchk||now-E.vchk>300){E.vchk=now;var rr=E.wrap.getBoundingClientRect();E.vis=rr.bottom>0&&rr.top<innerHeight&&rr.width>0}if(!E.vis||document.hidden){E.last=now;requestAnimationFrame(frame);return}var dt=Math.min(.05,(now-E.last)/1000);E.last=now;
var k=.16;if(E.tYaw!==null){E.yaw+=(E.tYaw-E.yaw)*k;if(Math.abs(E.tYaw-E.yaw)<.002)E.tYaw=null}if(E.tPitch!==null){E.pitch+=(E.tPitch-E.pitch)*k;if(Math.abs(E.tPitch-E.pitch)<.002)E.tPitch=null}if(E.tFov!==null){E.fov+=(E.tFov-E.fov)*k;if(Math.abs(E.tFov-E.fov)<.1)E.tFov=null}
if(!E.busy)move(dt);
area().objs.forEach(function(o){if(!o.def)return;var it=o.def.gate?itemById(o.def.gate):null,g=o.opening||o.def.open?1:(it&&it.solved?.3:(o.opened?1:0));o.openT+=(g-o.openT)*.1});
if(!E.level.noThunder&&now>E.nextFlash){E.flash=.45;E.nextFlash=now+10000+Math.random()*9000}E.flash*=.88;if(E.flash<.01)E.flash=0;else if(Math.random()<.08)E.flash=.3;
draw(now);labels();requestAnimationFrame(frame)}

/* ---------- الواجهة ---------- */
function mount(slot,ctx){if(!supported())return false;
if(!E||E.key!==ctx.key||!E.gl||E.gl.isContextLost()){if(E&&E.gl){try{var lx=E.gl.getExtension('WEBGL_lose_context');lx&&lx.loseContext()}catch(e){}}E=null;if(!init(ctx))return false}
E.ctx=ctx;slot.replaceWith(E.wrap);E.vis=true;loop();return true}
function snap(){try{if(!E)return null;draw(performance.now());return E.cvs.toDataURL('image/jpeg',.8)}catch(e){return null}}
function whereIs(id){if(!E)return null;var ks=Object.keys(E.level.areas);for(var i=0;i<ks.length;i++){var A=E.level.areas[ks[i]];if(A.obj.some(function(o){return o.item===id||o.gate===id}))return ks[i]}return null}
function aim(id){if(!E)return null;var k=whereIs(id);if(k&&k!==E.cur)return E.level.areas[k].name;var o=area().objs.filter(function(x){return x.def&&(x.def.item===id||x.def.gate===id)})[0];if(o)faceTo(o);return null}
function lamp(){if(E){E.lampOn=!E.lampOn}}
return{update:function(ctx){if(E&&E.key===ctx.key)E.ctx=ctx},tex:function(n,f){TEX[n]=f;if(E&&E.cache[n]){E.gl.deleteTexture(E.cache[n]);delete E.cache[n]}},mount:mount,supported:supported,aim:aim,snap:snap,lamp:lamp,goto:function(k){if(E&&E.level.areas[k])go(k)},get:function(){return E},where:function(){return E?E.cur:null},walkTo:function(id){if(!E)return;var o=area().objs.filter(function(x){return x.def&&(x.def.item===id||x.def.gate===id||x.def.act===id||x.def.nm===id)})[0];if(!o)return false;var a=area(),dx=o.cen[0]-a.eye[0],dz=o.cen[2]-a.eye[2],l=Math.hypot(dx,dz),q=collide(a,o.cen[0]-dx/l*1.0,o.cen[2]-dz/l*1.0);a.eye[0]=q[0];a.eye[2]=q[1];faceTo(o);return true}}})();
