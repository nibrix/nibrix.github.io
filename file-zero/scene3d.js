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
function hex(h){h=h.replace('#','');return[parseInt(h.substr(0,2),16)/255,parseInt(h.substr(2,2),16)/255,parseInt(h.substr(4,2),16)/255]}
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
var TEX={
wood:function(){return cv(256,256,function(x,w,h){var r=rnd(3);x.fillStyle='#6b4a30';x.fillRect(0,0,w,h);for(var i=0;i<8;i++){var y=i*32;x.fillStyle=['#6e4c31','#5f412a','#74513a','#674630'][i%4];x.fillRect(0,y,w,31);for(var k=0;k<40;k++){x.strokeStyle='rgba(30,15,5,'+(.05+r()*.12)+')';x.beginPath();var yy=y+r()*31;x.moveTo(0,yy);x.bezierCurveTo(w*.3,yy+r()*4-2,w*.6,yy+r()*4-2,w,yy+r()*3-1.5);x.stroke()}x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,y+31,w,1);x.fillRect((i*97)%w,y,1.5,31)}})},
paper:function(){return cv(256,256,function(x,w,h){x.fillStyle='#5a4535';x.fillRect(0,0,w,h);for(var i=0;i<w;i+=32){x.fillStyle='rgba(255,236,190,.06)';x.fillRect(i,0,12,h)}var r=rnd(9);for(var j=0;j<60;j++){x.fillStyle='rgba(233,196,106,.07)';x.beginPath();x.arc(r()*w,r()*h,2,0,7);x.fill()}x.fillStyle='rgba(0,0,0,.08)';for(var k=0;k<400;k++)x.fillRect(r()*w,r()*h,1,1)})},
rug:function(){return cv(256,256,function(x,w,h){x.fillStyle='#5a1f22';x.fillRect(0,0,w,h);x.strokeStyle='#c9a86a';x.lineWidth=6;x.strokeRect(14,14,w-28,h-28);x.lineWidth=2;x.strokeRect(28,28,w-56,h-56);x.fillStyle='#2a3a5a';x.beginPath();x.moveTo(w/2,50);x.lineTo(w-50,h/2);x.lineTo(w/2,h-50);x.lineTo(50,h/2);x.closePath();x.fill();x.strokeStyle='#c9a86a';x.stroke();x.fillStyle='#c9a86a';x.beginPath();x.arc(w/2,h/2,16,0,7);x.fill();var r=rnd(4);for(var k=0;k<1500;k++){x.fillStyle='rgba(0,0,0,'+r()*.15+')';x.fillRect(r()*w,r()*h,2,2)}})},
paint1:function(){return cv(128,128,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c3550');g.addColorStop(1,'#c47a3c');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#0d1a12';x.beginPath();x.moveTo(0,h*.75);x.lineTo(w*.3,h*.5);x.lineTo(w*.55,h*.7);x.lineTo(w*.8,h*.45);x.lineTo(w,h*.65);x.lineTo(w,h);x.lineTo(0,h);x.fill();x.fillStyle='#f4e3b0';x.beginPath();x.arc(w*.7,h*.28,9,0,7);x.fill()})},
paint2:function(){return cv(128,128,function(x,w,h){x.fillStyle='#3a2a20';x.fillRect(0,0,w,h);x.fillStyle='#d8c3a0';x.beginPath();x.ellipse(w/2,h*.42,22,28,0,0,7);x.fill();x.fillStyle='#2a1a12';x.beginPath();x.ellipse(w/2,h*.3,26,18,0,Math.PI,0);x.fill();x.fillStyle='#6a2f2f';x.fillRect(w*.25,h*.66,w*.5,h*.4)})},
stairs:function(){return cv(128,256,function(x,w,h){x.fillStyle='#07090a';x.fillRect(0,0,w,h);for(var i=0;i<9;i++){var y=h-i*24-24,s=1-i*.06;x.fillStyle='rgb('+(70-i*6)+','+(66-i*6)+','+(60-i*6)+')';x.fillRect(w*(.5-.45*s),y,w*.9*s,10);x.fillStyle='rgb('+(40-i*3)+','+(38-i*3)+','+(35-i*3)+')';x.fillRect(w*(.5-.45*s),y+10,w*.9*s,14)}x.strokeStyle='#3a3a3a';x.lineWidth=3;x.beginPath();x.moveTo(w*.95,h);x.lineTo(w*.78,h*.1);x.stroke();x.fillStyle='rgba(120,170,210,.35)';for(var k=0;k<5;k++){x.beginPath();x.ellipse(w*(.4+(k%2)*.2),h-20-k*30,5,9,0,0,7);x.fill()}})},
steps:function(){return cv(128,128,function(x,w,h){x.clearRect(0,0,w,h);for(var k=0;k<6;k++){var cx=w*(k%2?.62:.38),cy=h-12-k*21;x.save();x.translate(cx,cy);x.fillStyle='rgba(150,200,235,.75)';x.beginPath();x.ellipse(0,0,6,10,0,0,7);x.fill();x.beginPath();x.ellipse(0,-14,5,4,0,0,7);x.fill();x.restore()}})},
glass:function(){return cv(64,128,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#14243a');g.addColorStop(1,'#0a1018');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='rgba(160,200,240,.35)';for(var k=0;k<30;k++){var a=Math.random()*w,b=Math.random()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a-2,b+9);x.stroke()}x.fillStyle='#f4f0de';x.beginPath();x.arc(w*.7,h*.2,6,0,7);x.fill()})},
clock:function(){return cv(128,128,function(x,w,h){x.fillStyle='#efe6d0';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#222';x.font='bold 15px serif';x.textAlign='center';x.textBaseline='middle';for(var i=1;i<=12;i++){var a=i/12*Math.PI*2-Math.PI/2;x.fillText(String(i),64+Math.cos(a)*48,64+Math.sin(a)*48)}})}
};

/* ---------- الموديلات (كل موديل: أجزاء، كل جزء ممكن يتحرك) ---------- */
// كل موديل بيرجع {parts:[{b,tex,anim,emit}],w,kind}
function P(b,tex,extra){var o={b:b,tex:tex||null};if(extra)for(var k in extra)o[k]=extra[k];return o}
var MD={};
MD.door=function(opt){var parts=[],f=new B(),wood=opt.col||'#5b3a24';
f.box(-.5,0,.03,.08,2.18,.12,'#3a2618');f.box(.5,0,.03,.08,2.18,.12,'#3a2618');f.box(0,2.12,.03,1.08,.08,.12,'#3a2618');
f.wallq(0,0,.004,.92,2.12,'#030303');parts.push(P(f));
var d=new B();d.box(0,0,.02,.9,2.1,.05,wood);[[.55],[1.45]].forEach(function(y){d.box(-.2,y[0]-.35,.05,.3,.6,.012,'#6a4630');d.box(.2,y[0]-.35,.05,.3,.6,.012,'#6a4630')});
d.cyl(.36,1.0,.07,.025,.06,10,'#c9a86a',{m:rx(Math.PI/2)});d.box(.36,1.0,.05,.05,.14,.012,'#b8964f');d.box(0,1.62,.051,.16,.06,.005,'#c9a86a');
if(opt.key){d.box(.36,.88,.08,.012,.05,.04,'#e9c46a');d.cyl(.36,.92,.1,.018,.006,8,'#e9c46a',{m:rx(Math.PI/2)})}
parts.push(P(d,null,{pivot:[-.45,0,.02],open:opt.open||0}));
if(opt.keypad){var k=new B();k.box(.62,1.05,.03,.14,.22,.04,'#222');for(var i=0;i<3;i++)for(var j=0;j<4;j++)k.box(.585+i*.035,1.1+j*.035,.052,.024,.024,.006,'#777');parts.push(P(k));var led=new B();led.box(.62,1.235,.052,.05,.018,.006,[1,1,1]);parts.push(P(led,null,{led:1}))}
return{parts:parts,kind:'door'}};
MD.stairs=function(){var f=new B();f.box(-.55,0,.03,.1,2.25,.14,'#2e2b27');f.box(.55,0,.03,.1,2.25,.14,'#2e2b27');f.box(0,2.18,.03,1.2,.1,.14,'#2e2b27');
var s=new B();s.wallq(0,0,.006,1.0,2.18,[1,1,1]);
var st=new B();st.plane(0,.004,.85,.55,1.5,[1,1,1]);
return{parts:[P(f),P(s,'stairs',{emitT:.05}),P(st,'steps',{decal:1,wet:1})],kind:'door'}};
MD.stove=function(){var b=new B();b.box(0,0,.32,.76,.86,.6,'#d9d4c8');b.box(0,.86,.32,.78,.04,.62,'#bdb6a8');
b.box(0,.12,.625,.62,.5,.02,'#cfc9bb');b.box(0,.2,.637,.44,.3,.006,'#101214');b.box(0,.64,.665,.5,.025,.03,'#9a9a9a');
[[-.18,.2],[.18,.2],[-.18,.45],[.18,.45]].forEach(function(q){b.cyl(q[0],.9,q[1],.09,.012,16,'#1a1a1a');b.cyl(q[0],.912,q[1],.05,.006,12,'#333')});
for(var i=0;i<4;i++)b.cyl(-.27+i*.18,.76,.63,.025,.03,10,'#222',{m:rx(Math.PI/2)});
var k=new B();k.cyl(.18,.912,.2,.055,.12,14,'#b08d57',{r2:.04});k.box(.29,.98,.2,.12,.015,.02,'#3a2618');
var w=new B();w.box(0,1.45,.2,.8,.55,.34,'#6b4a30');w.box(-.2,1.5,.375,.36,.45,.01,'#7a573a');w.box(.2,1.5,.375,.36,.45,.01,'#7a573a');
return{parts:[P(b),P(k),P(w)],kind:'floor'}};
MD.bed=function(){var b=new B();b.box(0,0,.75,1.1,.35,1.5,'#4a3220');b.box(0,.35,.75,1.04,.2,1.44,'#e7e1d2');b.box(0,.55,.2,.6,.12,.3,'#f2eee4');b.box(0,.55,.98,1.08,.06,.95,'#5a2f3a');b.box(0,0,.03,1.16,1.0,.06,'#3a2618');return{parts:[P(b)],kind:'floor'}};
MD.plant=function(){var b=new B();b.cyl(0,0,.25,.17,.34,14,'#9a4a2a',{r2:.21});b.cyl(0,.33,.25,.19,.02,14,'#2a1a10');var r=rnd(5);
for(var i=0;i<11;i++){var a=i/11*Math.PI*2,t=.4+r()*.3;b.box(0,0,0,.05,.55+r()*.35,.01,[.12+r()*.08,.35+r()*.2,.12],{m:chain(tr(0,.33,.25),ry(a),rz(t))})}return{parts:[P(b)],kind:'floor'}};
MD.clock=function(){var b=new B();b.cyl(0,0,0,.24,.05,24,'#4a3220',{m:chain(tr(0,1.75,0),rx(Math.PI/2))});var f=new B();f.cyl(0,0,0,.21,.052,24,[1,1,1],{m:chain(tr(0,1.75,0),rx(Math.PI/2))});
var h1=new B();h1.box(0,0,0,.02,.12,.004,'#111');var h2=new B();h2.box(0,0,0,.012,.17,.004,'#111');var h3=new B();h3.box(0,0,0,.004,.18,.004,'#a11');
return{parts:[P(b),P(f,'clock',{uvClock:1}),P(h1,null,{hand:'h',at:[0,1.75,.057]}),P(h2,null,{hand:'m',at:[0,1.75,.059]}),P(h3,null,{hand:'s',at:[0,1.75,.061]})],kind:'wall'}};
MD.painting=function(){var b=new B();b.box(0,1.25,.02,.8,.62,.04,'#c9a86a');var p=new B();p.wallq(0,1.3,.042,.7,.52,[1,1,1]);return{parts:[P(b),P(p,'paint1')],kind:'wall'}};
MD.box=function(){var b=new B();b.box(0,0,.35,.5,.4,.4,'#a07a4a');b.box(0,.4,.35,.52,.02,.1,'#8a6a3a');return{parts:[P(b)],kind:'floor'}};
MD.lamp=function(){var b=new B();b.cyl(0,0,.3,.16,.03,14,'#222');b.cyl(0,0,.3,.02,1.35,8,'#333');b.cyl(0,1.3,.3,.24,.3,16,'#d9c9a0',{r2:.14});return{parts:[P(b)],kind:'floor'}};
MD.window=function(){var b=new B();b.box(0,.95,.03,1.12,1.18,.1,'#4b5a64');var g=new B();g.wallq(0,1.0,.085,1.0,1.08,[1,1,1]);var m=new B();m.box(0,1.0,.09,.04,1.08,.02,'#4b5a64');m.box(0,1.52,.09,1.0,.04,.02,'#4b5a64');return{parts:[P(b),P(g,'glass',{emitT:.25}),P(m)],kind:'wall'}};

/* ---------- ديكور الأوضة ---------- */
function decor(bg){var parts=[],R=3,H=2.8;
var fl=new B();fl.plane(0,0,0,6,6,[1,1,1],{us:3,vs:3});parts.push(P(fl,'wood'));
var ce=new B();ce.quad(ident(),[-R,H,R],[R,H,R],[R,H,-R],[-R,H,-R],[0,-1,0],hex('#2a211c'));parts.push(P(ce));
var w=new B();[0,1,2,3].forEach(function(i){w.wallq(0,0,-R,6,H,[1,1,1],{m:ry(i*Math.PI/2),us:3,vs:1.4})});parts.push(P(w,'paper'));
var t=new B();[0,1,2,3].forEach(function(i){var m=ry(i*Math.PI/2);t.box(0,0,-R+.02,6,.12,.03,'#2a1c12',{m:m});t.box(0,H-.1,-R+.03,6,.1,.06,'#3a2b20',{m:m})});parts.push(P(t));
// النجفة
var l=new B();l.cyl(0,2.55,0,.01,.25,6,'#222');l.cyl(0,2.45,0,.28,.12,16,'#5a4a3a',{r2:.08});[0,1,2,3,4].forEach(function(i){var a=i/5*Math.PI*2;l.cyl(Math.cos(a)*.3,2.35,Math.sin(a)*.3,.04,.1,8,'#e9e1c8')});parts.push(P(l));
// سجادة
var r=new B();r.plane(0,.006,0,2.4,1.7,[1,1,1]);parts.push(P(r,'rug'));
// مكتبة في ركن
var bk=new B(),m1=chain(tr(2.45,0,-2.55),ry(-Math.PI/4));bk.box(0,0,0,1.0,2.0,.35,'#3a2618',{m:m1});var rr=rnd(11);
for(var s=0;s<4;s++){bk.box(0,.15+s*.48,.02,.94,.03,.33,'#2a1a10',{m:m1});for(var q=0;q<9;q++){var hh=.25+rr()*.15;bk.box(-.42+q*.1,.18+s*.48,.04,.08,hh,.25,[.2+rr()*.4,.12+rr()*.2,.1+rr()*.15],{m:m1})}}parts.push(P(bk));
// ترابيزة جنب فيها شموع (الشمعة اللي سايحة)
var st=new B(),m2=chain(tr(-2.4,0,-2.4),ry(Math.PI/4));st.box(0,0,0,.6,.06,.6,'#3a2618',{m:chain(m2,tr(0,.6,0))});st.box(0,0,0,.05,.6,.05,'#2a1a10',{m:chain(m2,tr(-.25,0,-.25))});st.box(0,0,0,.05,.6,.05,'#2a1a10',{m:chain(m2,tr(.25,0,-.25))});st.box(0,0,0,.05,.6,.05,'#2a1a10',{m:chain(m2,tr(-.25,0,.25))});st.box(0,0,0,.05,.6,.05,'#2a1a10',{m:chain(m2,tr(.25,0,.25))});
st.cyl(0,0,0,.035,.18,10,'#efe6d0',{m:chain(m2,tr(-.08,.66,0))});st.cyl(0,0,0,.03,.12,10,'#efe6d0',{m:chain(m2,tr(.1,.66,.06))});st.cyl(0,0,0,.08,.01,14,'#c9a86a',{m:chain(m2,tr(0,.66,.02))});parts.push(P(st));
var fm=new B();fm.cyl(0,0,0,.018,.05,8,[1,.75,.3],{m:chain(m2,tr(-.08,.84,0)),r2:.002});fm.cyl(0,0,0,.015,.04,8,[1,.75,.3],{m:chain(m2,tr(.1,.78,.06)),r2:.002});parts.push(P(fm,null,{flame:1}));
// كرسي فوتيه
var ch=new B(),m3=chain(tr(2.35,0,2.35),ry(Math.PI*3/4));ch.box(0,0,0,.85,.42,.8,'#5a2f2f',{m:m3});ch.box(0,0,0,.85,.55,.18,'#4a2626',{m:chain(m3,tr(0,.42,-.31))});ch.box(0,0,0,.16,.25,.8,'#4a2626',{m:chain(m3,tr(-.36,.42,0))});ch.box(0,0,0,.16,.25,.8,'#4a2626',{m:chain(m3,tr(.36,.42,0))});parts.push(P(ch));
// أباجورة طفيانة
var lp=new B(),m4=tr(-2.45,0,2.45);lp.cyl(0,0,0,.15,.03,12,'#222',{m:m4});lp.cyl(0,0,0,.018,1.4,8,'#333',{m:m4});lp.cyl(0,0,0,.25,.3,16,'#cbb88f',{m:chain(m4,tr(0,1.38,0)),r2:.15});parts.push(P(lp));
// برواز ولوحة
var pa=new B();pa.box(0,1.25,0,.62,.8,.04,'#c9a86a',{m:chain(ry(Math.PI/2),tr(0,0,-R+.02))});parts.push(P(pa));var pi=new B();pi.wallq(0,1.31,-R+.045,.52,.68,[1,1,1],{m:ry(Math.PI/2)});parts.push(P(pi,'paint2'));
return parts}

/* ---------- الشيدر ---------- */
var VS='attribute vec3 aP,aN,aC;attribute vec2 aU;uniform mat4 uVP,uM;varying vec3 vP,vN,vC;varying vec2 vU;void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=(uM*vec4(aN,0.)).xyz;vC=aC;vU=aU;gl_Position=uVP*w;}';
var FS='precision mediump float;varying vec3 vP,vN,vC;varying vec2 vU;uniform sampler2D uT;uniform vec3 uE,uLP,uSD,uMoonD,uMoonC,uPL,uPC,uCam;uniform float uSpot,uAmb,uFlash,uHi,uWet,uA;'+
'void main(){vec4 tx=texture2D(uT,vU);vec3 base=vC*tx.rgb;vec3 n=normalize(vN);vec3 L=uLP-vP;float d=length(L);L/=d;'+
'float ca=dot(-L,normalize(uSD));float cone=smoothstep(.885,.975,ca)*.85+smoothstep(.72,.9,ca)*.15;cone*=uSpot;float att=1.6/(1.+.12*d*d);'+
'float df=max(dot(n,L),0.);vec3 V=normalize(uCam-vP);vec3 Hh=normalize(L+V);float sp=pow(max(dot(n,Hh),0.),uWet>0.?60.:28.)*(uWet>0.?1.6:.18);'+
'vec3 c=base*(vec3(uAmb)+uMoonC*max(dot(n,-uMoonD),0.)+vec3(1.,.9,.72)*cone*att*df*2.2);'+
'vec3 pl=uPL-vP;float pd=length(pl);c+=base*uPC*max(dot(n,pl/pd),0.)/(1.+3.*pd*pd);'+
'c+=vec3(1.,.95,.85)*cone*att*sp;c+=uE*tx.rgb;c+=base*uFlash;c+=uHi*vec3(.35,.28,.08)*(.4+cone);'+
'float fd=length(uCam-vP);c=mix(vec3(.008,.01,.012),c,exp(-fd*.1));gl_FragColor=vec4(pow(c,vec3(.72)),tx.a*uA);}';

/* ---------- المحرك ---------- */
var E=null;
function sh(gl,t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o}
function supported(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
function texOf(gl,name,cache){if(!name)return cache.white;if(cache[name])return cache[name];var c=TEX[name](),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);cache[name]=t;return t}
function upload(gl,p){var b=p.b,n=b.p.length/3,a=new Float32Array(n*11);for(var i=0;i<n;i++){a.set(b.p.slice(i*3,i*3+3),i*11);a.set(b.n.slice(i*3,i*3+3),i*11+3);a.set(b.c.slice(i*3,i*3+3),i*11+6);a.set(b.u.slice(i*2,i*2+2),i*11+9)}var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);p.buf=buf;p.cnt=n;p.min=b.min;p.max=b.max;p.b=null}

var SLOTS=[[0,-1.45],[0,1.45],[1,-1.45],[1,1.45],[2,-1.45],[2,1.45],[3,-1.45],[3,1.45]];// [حيطة, إزاحة]
var WALLT={clock:1,painting:1,camera:1,router:1,panel:1,window:1,shelf:1};
function modelFor(it){var t=it.t;if(it.pz)return MD.door({keypad:1,col:'#4a3020'});if(t==='door')return MD.door({key:/نادية/.test(it.n),col:it.k===1?'#3e3326':'#5b3a24'});if(MD[t])return MD[t]({});return MD.box({})}
function slotM(si){var s=SLOTS[si],a=s[0]*Math.PI/2;return chain(ry(a),tr(s[1],0,-3))}

function build(ctx){var gl=E.gl,objs=[],r=rnd(ctx.seed+5),order=[0,1,2,3,4,5,6,7];for(var i=7;i>0;i--){var j=Math.floor(r()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}
// الشباك ثابت على الحيطة الشمال في النص
var win=MD.window();win.parts.forEach(function(p){upload(gl,p)});objs.push({deco:1,parts:win.parts,M:tr(0,0,-2.99)});
decor(ctx.bg).forEach(function(p){upload(gl,p);objs.push({deco:1,parts:[p],M:ident()})});
ctx.items.forEach(function(it,ix){var md=modelFor(it);md.parts.forEach(function(p){upload(gl,p)});var M=slotM(order[ix]);var mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];md.parts.forEach(function(p){for(var a=0;a<3;a++){mn[a]=Math.min(mn[a],p.min[a]);mx[a]=Math.max(mx[a],p.max[a])}});
var cen=xf(M,[(mn[0]+mx[0])/2,(mn[1]+mx[1])/2,(mn[2]+mx[2])/2],1);objs.push({it:it,parts:md.parts,M:M,min:mn,max:mx,cen:cen,top:xf(M,[(mn[0]+mx[0])/2,mx[1]+.12,(mn[2]+mx[2])/2],1),openT:0})});
// خانة فاضية: صندوق ديكور
var left=order[ctx.items.length];if(left!==undefined){var bx=MD.box();bx.parts.forEach(function(p){upload(gl,p)});objs.push({deco:1,parts:bx.parts,M:slotM(left)})}
return objs}

function init(host,ctx){
var wrap=document.createElement('div');wrap.className='s3';wrap.innerHTML='<canvas></canvas><div class="s3l"></div><div class="s3x"></div><div class="s3z"><button data-z="-1" aria-label="قرّب">+</button><button data-z="1" aria-label="بعّد">−</button></div><div class="s3tip">اسحب صباعك عشان تلف في المكان • نوّر الحاجة ودوس عليها</div>';
var cvs=wrap.querySelector('canvas'),gl=cvs.getContext('webgl',{antialias:true})||cvs.getContext('experimental-webgl');if(!gl)return null;
var pr=gl.createProgram();gl.attachShader(pr,sh(gl,gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl,gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
var U={};['uVP','uM','uT','uE','uLP','uSD','uMoonD','uMoonC','uPL','uPC','uCam','uSpot','uAmb','uFlash','uHi','uWet','uA'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
var A={p:gl.getAttribLocation(pr,'aP'),n:gl.getAttribLocation(pr,'aN'),c:gl.getAttribLocation(pr,'aC'),u:gl.getAttribLocation(pr,'aU')};
var cache={};var w1=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,w1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));cache.white=w1;
gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.frontFace(gl.CCW);
E={gl:gl,pr:pr,U:U,A:A,cache:cache,wrap:wrap,cvs:cvs,yaw:0,pitch:-.12,fov:62,tYaw:null,tPitch:null,tFov:null,ctx:ctx,key:ctx.key,dirty:true,flash:0,nextFlash:performance.now()+6000,t0:performance.now(),hi:-1,lastFrame:0,run:false};
E.objs=build(ctx);gl.disable(gl.CULL_FACE);
bindInput();loop();return E}

function camVec(){var cy=Math.cos(E.yaw),sy=Math.sin(E.yaw),cp=Math.cos(E.pitch),sp=Math.sin(E.pitch);return[-sy*cp,sp,-cy*cp]}
var EYE=[0,1.6,.4];
function pick(cx,cy){var r=E.cvs.getBoundingClientRect(),nx=(cx-r.left)/r.width*2-1,ny=1-(cy-r.top)/r.height*2,f=camVec(),rt=norm(cross(f,[0,1,0])),up=cross(rt,f),th=Math.tan(E.fov*D2R/2),as=r.width/r.height;
var d=norm([f[0]+rt[0]*nx*th*as+up[0]*ny*th,f[1]+rt[1]*nx*th*as+up[1]*ny*th,f[2]+rt[2]*nx*th*as+up[2]*ny*th]),best=null,bt=1e9;
E.objs.forEach(function(o){if(!o.it)return;// حوّل الشعاع لإحداثيات الموديل
var M=o.M,ox=EYE[0]-M[12],oy=EYE[1]-M[13],oz=EYE[2]-M[14],lo=[M[0]*ox+M[1]*oy+M[2]*oz,M[4]*ox+M[5]*oy+M[6]*oz,M[8]*ox+M[9]*oy+M[10]*oz],ld=[M[0]*d[0]+M[1]*d[1]+M[2]*d[2],M[4]*d[0]+M[5]*d[1]+M[6]*d[2],M[8]*d[0]+M[9]*d[1]+M[10]*d[2]];
var t0=-1e9,t1=1e9;for(var a=0;a<3;a++){var pad=.08;if(Math.abs(ld[a])<1e-6){if(lo[a]<o.min[a]-pad||lo[a]>o.max[a]+pad)return}else{var ta=(o.min[a]-pad-lo[a])/ld[a],tb=(o.max[a]+pad-lo[a])/ld[a];if(ta>tb){var q=ta;ta=tb;tb=q}t0=Math.max(t0,ta);t1=Math.min(t1,tb)}}if(t0<=t1&&t1>0&&t0<bt){bt=t0;best=o}});return best}
function inBeam(o){var f=camVec(),v=norm([o.cen[0]-EYE[0],o.cen[1]-EYE[1],o.cen[2]-EYE[2]]);return dot(f,v)>.955}
function faceTo(o,fov){var v=[o.cen[0]-EYE[0],o.cen[1]-EYE[1],o.cen[2]-EYE[2]],yaw=Math.atan2(-v[0],-v[2]),pit=Math.atan2(v[1],Math.hypot(v[0],v[2]));while(yaw-E.yaw>Math.PI)yaw-=2*Math.PI;while(yaw-E.yaw<-Math.PI)yaw+=2*Math.PI;E.tYaw=yaw;E.tPitch=Math.max(-.9,Math.min(.6,pit));if(fov)E.tFov=fov}

function bindInput(){var c=E.cvs,pts={},sx=0,sy=0,moved=0,pd=0,ly=0,lp=0;
c.style.touchAction='none';
c.addEventListener('pointerdown',function(e){c.setPointerCapture&&c.setPointerCapture(e.pointerId);pts[e.pointerId]=[e.clientX,e.clientY];sx=e.clientX;sy=e.clientY;moved=0;ly=E.yaw;lp=E.pitch;E.tYaw=E.tPitch=null;var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
c.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;pts[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]],nd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd){E.fov=Math.max(30,Math.min(75,E.fov*pd/nd));pd=nd}moved=99;E.dirty=true;return}
var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>6)moved=1;var r=c.getBoundingClientRect(),s=E.fov*D2R/r.height;E.yaw=ly+dx*s*1.1;E.pitch=Math.max(-.9,Math.min(.6,lp+dy*s*1.1));E.dirty=true});
function up(e){var was=pts[e.pointerId];delete pts[e.pointerId];if(!was||moved)return;var o=pick(e.clientX,e.clientY);if(!o)return;if(inBeam(o)&&E.ctx.onPick){faceTo(o,Math.min(E.fov,46));E.ctx.onPick(o.it)}else{faceTo(o);if(E.ctx.onAim)E.ctx.onAim()}}
c.addEventListener('pointerup',up);c.addEventListener('pointercancel',function(e){delete pts[e.pointerId]});
c.addEventListener('wheel',function(e){e.preventDefault();E.fov=Math.max(30,Math.min(75,E.fov+e.deltaY*.03));E.dirty=true},{passive:false});
E.wrap.querySelector('.s3z').addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(!b)return;E.tFov=Math.max(30,Math.min(75,(E.tFov||E.fov)+(+b.dataset.z)*10))});
var keys=function(e){if(!E||!document.body.contains(E.wrap))return;if(e.key==='ArrowLeft'){E.yaw+=.12;E.dirty=true}else if(e.key==='ArrowRight'){E.yaw-=.12;E.dirty=true}};document.addEventListener('keydown',keys);
if('IntersectionObserver' in window){new IntersectionObserver(function(es){E.vis=es[0].isIntersecting;if(E.vis)loop()}).observe(E.wrap)}else E.vis=true;E.vis=true}

function draw(now){var gl=E.gl,U=E.U,A=E.A,c=E.cvs,dpr=Math.min(window.devicePixelRatio||1,1.6),W=Math.round(c.clientWidth*dpr),H=Math.round(c.clientHeight*dpr);if(!W||!H)return;if(c.width!==W||c.height!==H){c.width=W;c.height=H}gl.viewport(0,0,W,H);
gl.clearColor(.008,.01,.012,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
var f=camVec(),tgt=[EYE[0]+f[0],EYE[1]+f[1],EYE[2]+f[2]],VP=mul(persp(E.fov*D2R,W/H,.05,30),lookAt(EYE,tgt,[0,1,0]));E.VP=VP;
var rt=norm(cross(f,[0,1,0])),lp=[EYE[0]+rt[0]*.22,EYE[1]-.18,EYE[2]+rt[2]*.22];
var t=(now-E.t0)/1000,flick=.75+.25*Math.sin(t*9)*Math.sin(t*5.3+1);
gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform3fv(U.uLP,lp);gl.uniform3fv(U.uSD,[tgt[0]-lp[0],tgt[1]-lp[1],tgt[2]-lp[2]]);gl.uniform3fv(U.uCam,EYE);
gl.uniform1f(U.uSpot,1);gl.uniform1f(U.uAmb,.035);gl.uniform3fv(U.uMoonD,norm([0,-.35,1]));gl.uniform3fv(U.uMoonC,[.05,.07,.12]);
gl.uniform3fv(U.uPL,[-2.15,.95,-2.15]);gl.uniform3fv(U.uPC,[.55*flick,.32*flick,.1*flick]);gl.uniform1f(U.uFlash,E.flash);gl.uniform1i(U.uT,0);
var S=4*11;function bind(p){gl.bindBuffer(gl.ARRAY_BUFFER,p.buf);gl.enableVertexAttribArray(A.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,S,0);gl.enableVertexAttribArray(A.n);gl.vertexAttribPointer(A.n,3,gl.FLOAT,false,S,12);gl.enableVertexAttribArray(A.c);gl.vertexAttribPointer(A.c,3,gl.FLOAT,false,S,24);gl.enableVertexAttribArray(A.u);gl.vertexAttribPointer(A.u,2,gl.FLOAT,false,S,36)}
var decals=[];var d=new Date(),hr=(d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,mn=(d.getMinutes()+d.getSeconds()/60)/60*Math.PI*2,sc=(d.getSeconds()+d.getMilliseconds()/1000)/60*Math.PI*2;
E.objs.forEach(function(o){o.parts.forEach(function(p){if(p.decal){decals.push([o,p]);return}var M=o.M;
if(p.pivot){var ang=-(o.openT||0)*1.1;M=chain(M,tr(p.pivot[0],p.pivot[1],p.pivot[2]),ry(ang),tr(-p.pivot[0],-p.pivot[1],-p.pivot[2]))}
if(p.hand){var a=p.hand==='h'?hr:p.hand==='m'?mn:sc,len=p.hand==='h'?.06:p.hand==='m'?.085:.09;M=chain(M,tr(p.at[0],p.at[1],p.at[2]),rz(-a))}
gl.uniformMatrix4fv(U.uM,false,M);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texOf(gl,p.tex,E.cache));
var em=[0,0,0];if(p.flame)em=[1.4*flick,.9*flick,.4*flick];if(p.emitT)em=[p.emitT,p.emitT,p.emitT*1.2];if(p.led)em=o.it&&o.it.solved?[.1,.9,.3]:[.95,.08,.05];
gl.uniform3fv(U.uE,em);gl.uniform1f(U.uHi,o.it&&o===E.hiObj?(.25+.2*Math.sin(t*5)):0);gl.uniform1f(U.uWet,0);gl.uniform1f(U.uA,1);bind(p);gl.drawArrays(gl.TRIANGLES,0,p.cnt)})});
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
decals.forEach(function(x){var o=x[0],p=x[1];gl.uniformMatrix4fv(U.uM,false,o.M);gl.bindTexture(gl.TEXTURE_2D,texOf(gl,p.tex,E.cache));gl.uniform3fv(U.uE,[0,0,0]);gl.uniform1f(U.uHi,0);gl.uniform1f(U.uWet,p.wet?1:0);gl.uniform1f(U.uA,.9);bind(p);gl.drawArrays(gl.TRIANGLES,0,p.cnt)});
gl.depthMask(true);gl.disable(gl.BLEND)}

function proj(p){var m=E.VP,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.05)return null;return[(x/w*.5+.5)*E.cvs.clientWidth,(1-(y/w*.5+.5))*E.cvs.clientHeight]}
function labels(){var h='',f=camVec(),best=null,bd=0;E.objs.forEach(function(o){if(!o.it)return;var v=norm([o.cen[0]-EYE[0],o.cen[1]-EYE[1],o.cen[2]-EYE[2]]),dd=dot(f,v);var lit=dd>.955;if(lit&&dd>bd){bd=dd;best=o}
var p=proj(o.top);if(!p||p[0]<-40||p[0]>E.cvs.clientWidth+40)return;p[1]=Math.max(lit||o.it.found?40:10,p[1]);var it=o.it;
if(lit||it.found)h+='<div class="s3n'+(lit?' lit':'')+(it.found?' done':'')+'" style="left:'+p[0].toFixed(0)+'px;top:'+p[1].toFixed(0)+'px">'+(it.num?'<i>'+it.num+'</i>':'')+(it.dec&&it.found?'<i class="x">×</i>':'')+(it.locked?'<i class="lk">قفل</i>':'')+esc3(it.n)+'</div>';
else h+='<div class="s3g" style="left:'+p[0].toFixed(0)+'px;top:'+(p[1]+18).toFixed(0)+'px"></div>'});
E.hiObj=best;var L=E.wrap.querySelector('.s3l');if(L._h!==h){L.innerHTML=h;L._h=h}
E.wrap.querySelector('.s3x').classList.toggle('on',!!best)}
function esc3(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function loop(){if(E.run)return;E.run=true;requestAnimationFrame(frame)}
function frame(now){if(!E||!document.body.contains(E.wrap)||!E.vis||document.hidden){E&&(E.run=false);return}
var k=.16;if(E.tYaw!==null){E.yaw+=(E.tYaw-E.yaw)*k;if(Math.abs(E.tYaw-E.yaw)<.002)E.tYaw=null}if(E.tPitch!==null){E.pitch+=(E.tPitch-E.pitch)*k;if(Math.abs(E.tPitch-E.pitch)<.002)E.tPitch=null}if(E.tFov!==null){E.fov+=(E.tFov-E.fov)*k;if(Math.abs(E.tFov-E.fov)<.1)E.tFov=null}
E.objs.forEach(function(o){if(o.it){var g=o.it.open?1:0;o.openT+=(g-o.openT)*.06}});
if(now>E.nextFlash){E.flash=.5;E.nextFlash=now+9000+Math.random()*9000;if(E.ctx.onThunder)setTimeout(E.ctx.onThunder,600)}E.flash*=.88;if(E.flash<.01)E.flash=0;else if(Math.random()<.08)E.flash=.35;
draw(now);labels();requestAnimationFrame(frame)}

/* ---------- الواجهة ---------- */
function mount(slot,ctx){if(!supported())return false;
if(!E||E.key!==ctx.key||!E.gl||E.gl.isContextLost()){if(E&&E.gl){try{var lx=E.gl.getExtension('WEBGL_lose_context');lx&&lx.loseContext()}catch(e){}}E=null;if(!init(slot,ctx))return false}
E.ctx=ctx;// حدّث حالة الحاجات من غير ما تعيد البنا
E.objs.forEach(function(o){if(!o.it)return;var nw=ctx.items.filter(function(x){return x.id===o.it.id})[0];if(nw)o.it=nw});
slot.replaceWith(E.wrap);E.vis=true;loop();return true}
function relax(){if(E)E.tFov=62}
function snap(){try{if(!E)return null;draw(performance.now());return E.cvs.toDataURL('image/jpeg',.8)}catch(e){return null}}
function aim(id){if(!E)return;var o=E.objs.filter(function(x){return x.it&&x.it.id===id})[0];if(o)faceTo(o)}
return{mount:mount,supported:supported,relax:relax,aim:aim,snap:snap,get:function(){return E}}})();
