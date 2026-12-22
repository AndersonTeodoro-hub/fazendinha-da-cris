/* ---------- batalhas: feras com nível, força e vida; invasão automática à fazenda de um vizinho ---------- */
/* corpo musculado de quatro patas: L comprimento, h1 garupa, h2 cernelha, ch fundo do peito, hc fundo do ventre, w grossura da pata */
function pata(g,x,y,len,w,ang,cor,garra,tras){g.save();g.translate(x,y);g.rotate(ang);const p=w*.58,j=tras?-1.5:.5;
  forma(g,luz(g,cor,-w,len,.1),g=>{g.moveTo(-w*.62,-w*.5);g.quadraticCurveTo(-w*.6+j,len*.45,-p*.5+j*.7,len*.62);g.lineTo(-p*.55,len-1);g.quadraticCurveTo(-p*.6,len,0,len);g.lineTo(p*1.15,len);g.quadraticCurveTo(p*1.5,len-1.9,p*.55,len-2.4);g.lineTo(p*.5+j*.5,len*.6);g.quadraticCurveTo(w*.7,len*.35,w*.6,-w*.5);});
  if(garra)for(let i=0;i<3;i++)forma(g,garra,g=>{const q=p*.35+i*p*.42;g.moveTo(q-.45,len-.7);g.lineTo(q+.45,len-.8);g.lineTo(q+.6,len+.35);});g.restore();}
function fortao(g,m,o){
  const{L,h1,h2,ch,hc,w,cor}=o,d=m.dorme,longe=o.longe,sw=m.sw,l1=h1-hc*.62,l2=h2-ch*.72;g.save();if(d)g.translate(0,Math.min(h1-hc,h2-ch)-1);else g.translate(0,0);
  if(!d){pata(g,-L*.55+2.2,-l1,l1,w*1.15,-sw,longe,o.garra,1);pata(g,L*.55+2.2,-l2,l2,w,sw,longe,o.garra);}
  g.save();g.translate(-L*.95,-h1+1.6);o.tail(g,m);g.restore();const r=d?0:m.resp*1.4,cp=g=>{g.moveTo(-L,-h1+2);g.bezierCurveTo(-L*.8,-h1-2,-L*.25,-h1-.4,L*.3,-h2-r);g.bezierCurveTo(L*.8,-h2-1-r,L*1.12,-h2+ch*.3,L*.98,-h2+ch*.72);g.quadraticCurveTo(L*.75,-h2+ch*1.1,L*.3,-h2+ch);g.quadraticCurveTo(-L*.15,-h1+hc*.92,-L*.5,-h1+hc);g.quadraticCurveTo(-L*1.15,-h1+hc*.85,-L,-h1+2);};
  g.beginPath();cp(g);g.closePath();g.fillStyle=luz(g,cor,-h2,-h2+ch,.2);g.fill();
  g.save();g.clip();if(o.det)o.det(g);g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.ellipse(L*.35,-h2+ch*.24,L*.34,ch*.17,.2,0,TAU);g.ellipse(-L*.6,-h1+hc*.3,L*.24,hc*.16,-.3,0,TAU);g.fill();g.restore();
  g.beginPath();cp(g);g.closePath();g.stroke();
  if(!d){pata(g,-L*.62-1,-l1,l1,w*1.3,sw,cor,o.garra,1);pata(g,L*.52-1,-l2,l2,w*1.08,-sw,cor,o.garra);
    /* coxa e ombro por cima da pata, para o músculo ligar ao corpo */
    g.fillStyle=cor;g.beginPath();g.ellipse(-L*.6-1,-l1-1.2,w*.86,w*.8,0,0,TAU);g.fill();g.beginPath();g.ellipse(L*.5-1,-l2-1.4,w*.76,w*.86,0,0,TAU);g.fill();
    g.save();g.strokeStyle='rgba(30,15,15,.42)';g.lineWidth=.55;g.beginPath();g.arc(-L*.6-1,-l1-1.6,w*.92,-1.1,1.1);g.moveTo(L*.5-1-w*.8,-l2+.4);g.quadraticCurveTo(L*.5-1-w*1.1,-l2-w,L*.5-w*.3,-l2-w*1.35);g.stroke();g.restore();}
  else for(const x of[-L*.45,L*.75])el(g,x,-(Math.max(h1-hc,h2-ch)>9?h1-hc:Math.min(h1-hc,h2-ch))+.4,w*1.2,w*.45,cor);
  if(o.pos)o.pos(g,m);
  g.save();g.translate(o.hx,-o.hy+(d?5:m.resp*2)+(m.bravo?1:0));g.rotate(d?.25:m.bravo?.08:0);g.scale(o.he||1,o.he||1);o.head(g,m);g.restore();g.restore();
}
/* olhar feroz: íris clara, pupila fina e pálpebra pesada */
function fera(g,x,y,r,iris,m,pele){
  if(m.dorme||m.pisca||m.contente||m.triste)return olho(g,x,y,r,Object.assign({},m,{triste:false}));
  el(g,x,y,r*1.25,r,iris);el(g,x+r*.25,y,r*.4,r*.85,'#17121a',0,0);el(g,x+r*.5,y-r*.4,r*.28,r*.28,'#fff',0,0);
  g.beginPath();g.moveTo(x-r*2,y-r*(m.bravo?2:1.7));g.lineTo(x+r*1.9,y-r*(m.bravo?.35:.75));g.lineTo(x+r*1.6,y-r*1.6);g.quadraticCurveTo(x,y-r*2.8,x-r*2,y-r*2);g.closePath();g.fillStyle=pele;g.fill();
  g.save();g.lineWidth=.85;g.beginPath();g.moveTo(x-r*1.9,y-r*(m.bravo?1.7:1.4));g.lineTo(x+r*1.8,y-r*(m.bravo?.2:.55));g.stroke();g.restore();}
const presas=(g,l,s)=>{g.fillStyle='#fffdf2';g.save();g.lineWidth=.3;for(const[x,y,e]of l){g.beginPath();g.moveTo(x-.55*e,y);g.lineTo(x+.55*e,y);g.lineTo(x+.1,y+s*2*e);g.closePath();g.fill();g.stroke();}g.restore();};
/* tufos de pelo em leque ao longo de uma linha */
const pelo=(g,cor,pts,s)=>forma(g,cor,g=>{pts.forEach(([x,y],i)=>{if(!i)return g.moveTo(x,y);const[a,b]=pts[i-1];g.quadraticCurveTo((a+x)/2+(s||0),(b+y)/2+(s||0),x,y);});});
const riscos=(g,cor,n,f)=>{g.save();g.strokeStyle=cor;g.lineWidth=.42;g.beginPath();for(let i=0;i<n;i++){const[x,y,a,b]=f(i);g.moveTo(x,y);g.quadraticCurveTo(x+a*.3,y+b*.8,x+a,y+b);}g.stroke();g.restore();};

function guardaD(g,a,m){const b='#3a3036',f='#b8713a';fortao(g,m,{L:12,h1:17.4,h2:19,ch:10,hc:8,w:4,cor:b,longe:'#241c21',garra:'#e9dfc8',hx:13.4,hy:21.4,he:1.12,
  tail(g,m){g.rotate(Math.sin(m.t*6)*.12);tubo(g,b,1.7,g=>{g.moveTo(1,0);g.quadraticCurveTo(-3,-1,-4.6,-4.6);});},
  det(g){el(g,9,-10.4,4,2.2,f,-.3,0);},
  pos(g){forma(g,luz(g,b,-24,-10,.16),g=>{g.moveTo(3,-18.6);g.quadraticCurveTo(8,-25,13,-25);g.lineTo(16.6,-17);g.quadraticCurveTo(13,-10,8,-10.6);g.quadraticCurveTo(6,-15,3,-18.6);});el(g,11.6,-12.6,2.2,2,f,-.4,0);
    tubo(g,'#8a2430',2.1,g=>{g.moveTo(8,-21.4);g.quadraticCurveTo(11,-15,16.4,-15.4);});for(const[x,y,r]of[[8.1,-19.6,2.6],[9.8,-17.2,2.2],[12.2,-15.6,1.9],[14.8,-15,1.6]]){g.save();g.translate(x,y);g.rotate(r);forma(g,'#dfe5ec',g=>{g.moveTo(0,-.8);g.lineTo(2.5,0);g.lineTo(0,.8);});g.restore();}},
  head(g,m){
    el(g,0,0,5,4.7,luz(g,b,-4.7,4.7,.2));
    if(m.bravo){forma(g,'#7a1f2c',g=>{g.moveTo(2.4,2.2);g.lineTo(7.8,1.8);g.lineTo(6.8,5.4);g.lineTo(2.6,5);});forma(g,b,g=>{g.moveTo(1.6,3.6);g.quadraticCurveTo(4,5,7,4.8);g.quadraticCurveTo(6.6,6.8,4,6.6);g.quadraticCurveTo(1.6,6,1.6,3.6);});presas(g,[[6.6,5,1],[4.6,5.1,.7]],-1);}
    forma(g,luz(g,f,-1.6,3.6,.16),g=>{g.moveTo(1.4,-1);g.quadraticCurveTo(5,-1.6,8,-.6);g.quadraticCurveTo(9.2,1.4,8.2,2.8);g.quadraticCurveTo(5.4,4.6,2.6,3.6);g.quadraticCurveTo(.6,1.6,1.4,-1);});
    if(m.bravo)presas(g,[[7.2,2.8,1.05],[5.2,3.4,.7],[3.8,3.5,.6]],1);else{g.beginPath();g.moveTo(8.2,1.8);g.quadraticCurveTo(6,3.6,3.2,2.8);g.stroke();}
    el(g,8,-.4,1.5,1.15,'#17121a',0,0);el(g,7.7,-.8,.45,.26,'rgba(255,255,255,.7)',0,0);
    el(g,2.4,-3.3,.9,.6,f,-.2,0);fera(g,2.2,-1.5,.85,'#e8a33a',m,b);
    forma(g,tom(b,-.25),g=>{g.moveTo(-3.6,-3.6);g.lineTo(-2.2,-6.6);g.lineTo(1.2,-4);g.quadraticCurveTo(-.6,-1.6,-1.6,.6);});
  }});}
function loboD(g,a,m){const b='#79818f',d='#474e5c',w='#e6eaf0';fortao(g,m,{L:12.6,h1:19.4,h2:20.4,ch:9.4,hc:6.6,w:3.5,cor:b,longe:'#575d68',garra:'#d9d2c2',hx:15,hy:23.6,he:1.18,
  tail(g,m){g.rotate(-.1+Math.sin(m.t*3)*.1);forma(g,luz(g,d,0,13,.16),g=>{g.moveTo(2,-1.6);g.quadraticCurveTo(-5,-2,-8,4);g.lineTo(-7,4.4);g.lineTo(-9.6,8.4);g.lineTo(-8.4,8.6);g.lineTo(-9.4,13.4);g.lineTo(-6,11.4);g.quadraticCurveTo(-1.4,8,2,2.4);});forma(g,w,g=>{g.moveTo(-9,10);g.lineTo(-9.5,13.6);g.lineTo(-5.4,11);g.lineTo(-6.8,10.6);g.lineTo(-7,9);});},
  det(g){forma(g,d,g=>{g.moveTo(-14,-22);g.lineTo(14,-23);g.lineTo(10,-16.6);for(let i=0;i<11;i++){g.lineTo(9-i*2,-15.8+(i%2)*2);}g.lineTo(-14,-16);});el(g,2,-10.6,10,2,w,-.06,0);riscos(g,'rgba(40,44,56,.55)',16,i=>[-10+i%8*2.4,-14.6+(i>>3)*2,-1.6,1.4]);},
  pos(g,m){pelo(g,luz(g,b,-28,-8,.2),[[1,-20.6],[4,-24],[8,-26.4],[14,-26],[18,-19],[17.4,-15],[15.4,-15.6],[14.8,-11.4],[12.4,-13],[11,-8.6],[9,-12],[6.6,-9.4],[6,-13.4],[3.4,-12.4],[4,-16],[1.4,-16.6]],.2);
    pelo(g,w,[[13,-20],[17.4,-18],[16.6,-14.4],[15,-15.4],[14,-11],[12.2,-13.6],[10.8,-10.4],[10.6,-15]],.2);riscos(g,'rgba(40,44,56,.5)',9,i=>[4+i%3*2.6,-22+(i/3|0)*3.4,-1.8,2.2]);},
  head(g,m){
    forma(g,d,g=>{g.moveTo(-4.4,-2.4);g.lineTo(-3.8,-9.6);g.lineTo(.2,-4);});
    forma(g,luz(g,b,-5,5,.2),g=>{g.moveTo(-5,-1);g.quadraticCurveTo(-4,-5,.4,-4.8);g.quadraticCurveTo(3.4,-4.4,4.4,-1.8);g.lineTo(4,3.4);g.lineTo(1.2,5.8);g.lineTo(0,4.2);g.lineTo(-2.6,6.4);g.lineTo(-3.2,3.6);g.lineTo(-5.8,3.6);});
    forma(g,d,g=>{g.moveTo(-3,-3.4);g.quadraticCurveTo(0,-6,4.2,-2);g.lineTo(1.4,-2.2);g.lineTo(0,-.6);});
    forma(g,d,g=>{g.moveTo(-1.6,-4);g.lineTo(.8,-10.4);g.lineTo(3.2,-3.2);});forma(g,'#b98f96',g=>{g.moveTo(-.2,-4.4);g.lineTo(.9,-8.2);g.lineTo(2,-4);});
    if(m.bravo){forma(g,'#7a1f2c',g=>{g.moveTo(2,2);g.lineTo(9,1.4);g.lineTo(7.6,5.4);g.lineTo(2.4,4.8);});forma(g,w,g=>{g.moveTo(1.4,3.8);g.quadraticCurveTo(5,5.2,8,4.6);g.quadraticCurveTo(7.4,6.4,5,6.4);g.quadraticCurveTo(2,6.2,1.4,3.8);});el(g,5.4,4.3,1.8,.6,'#e8788c',0,0);presas(g,[[7.4,4.9,1],[5.8,5.1,.6]],-1);}
    forma(g,luz(g,w,-2.4,3.4,.12),g=>{g.moveTo(1.6,-1.2);g.quadraticCurveTo(6,-2,10.2,-.6);g.quadraticCurveTo(11,1,9.8,2);g.quadraticCurveTo(6,3.2,2.2,3.4);g.quadraticCurveTo(-.6,2,1.6,-1.2);});forma(g,d,g=>{g.moveTo(3,-1.6);g.quadraticCurveTo(7,-1.8,9.4,-.9);g.lineTo(8,-.2);g.quadraticCurveTo(5,-.6,3,-1.6);});
    if(m.bravo){presas(g,[[8.8,2.1,1.1],[7,2.6,.6],[5.8,2.8,.7],[4.4,3,.6]],1);riscos(g,'rgba(40,30,40,.6)',3,i=>[4.4+i*1.2,-.8,.4,1.6]);}else{g.beginPath();g.moveTo(9.8,1.4);g.quadraticCurveTo(6.6,2.6,3.6,2.2);g.stroke();}
    el(g,9.9,-.4,1.25,1,'#17121a',0,0);el(g,9.6,-.8,.4,.25,'#fff',0,0);fera(g,2.4,-1.7,.9,'#ffd23a',m,d);
  }});}
function javaliD(g,a,m){const b='#6a4836',d='#33221b';fortao(g,m,{L:13,h1:14.4,h2:18.6,ch:13,hc:9.4,w:3.7,cor:b,longe:'#4a3226',garra:'#1f1714',hx:13.6,hy:12.4,he:1.2,
  tail(g,m){g.rotate(Math.sin(m.t*5)*.3);tubo(g,b,.8,g=>{g.moveTo(1,0);g.quadraticCurveTo(-2.6,.6,-3,5);});el(g,-3,5.8,.9,1.5,d);},
  det(g){el(g,2,-6.4,11,2.4,'#8f6b52',0,0);riscos(g,'rgba(30,16,10,.6)',34,i=>[-11+i%12*2+(i/12|0),-15+(i/12|0)*3.2,-1.8,1.4]);},
  pos(g){forma(g,luz(g,d,-25,-14,.2),g=>{g.moveTo(-9,-14.6);for(let i=0;i<11;i++){const x=-8.4+i*2,y=-15.6-Math.sin(i/10*2.7)*3.6;g.lineTo(x-1.8,y-3.4);g.lineTo(x+.5,y);}g.lineTo(13.6,-15);g.quadraticCurveTo(4,-17.6,-9,-14.6);});pelo(g,b,[[5,-17],[12,-18],[16,-12],[13,-6.4],[10.4,-8],[8.6,-5.6],[7,-8.6],[4.6,-7.4],[5,-11]],.2);},
  head(g,m){
    forma(g,d,g=>{g.moveTo(-3.4,-3);g.lineTo(-4.2,-9);g.lineTo(.6,-4.6);});
    if(m.bravo)forma(g,'#7a1f2c',g=>{g.moveTo(3,3);g.lineTo(9,2.4);g.lineTo(7.4,6.2);g.lineTo(3,5.6);});
    forma(g,luz(g,b,-5,6,.2),g=>{g.moveTo(-5.4,-3.8);g.quadraticCurveTo(0,-7,4,-2.6);g.lineTo(10,.2);g.quadraticCurveTo(11.2,2.6,9.6,3.8);g.lineTo(3.4,3.8);g.quadraticCurveTo(3,6.4,-1,6.6);g.quadraticCurveTo(-5.6,6,-6.2,1);});
    forma(g,b,g=>{g.moveTo(-1.6,-4.6);g.lineTo(0,-10);g.lineTo(3,-3.2);});forma(g,'#a8766a',g=>{g.moveTo(-.4,-4.8);g.lineTo(.3,-8);g.lineTo(1.8,-4);});
    el(g,9.8,1.8,1.5,2.4,'#b67d6c',-.25);el(g,9.7,1,.35,.6,'#3a201c',0,0);el(g,10,2.6,.35,.6,'#3a201c',0,0);riscos(g,'rgba(30,16,10,.55)',5,i=>[4+i,-.6+i*.35,.3,1.3]);riscos(g,'rgba(30,16,10,.5)',6,i=>[-4+i%3*1.8,1+(i/3|0)*2,-1.2,1.4]);
    for(const[x,e]of[[4.4,1],[7,1.45]])forma(g,luz(g,'#fff6dc',-4,4,.12),g=>{g.moveTo(x-.9,4);g.quadraticCurveTo(x+1.4,3.4*e*.6,x+.9*e,-2.6*e);g.quadraticCurveTo(x+2.6*e,2,x+.7,4.4);});
    fera(g,1.8,-1.9,.8,'#ff8a3a',m,d);
  }});}
function ursoD(g,a,m){const b='#754a2e',d='#4a2c1b',w='#c99b6c';fortao(g,m,{L:15.6,h1:22,h2:25,ch:17,hc:14,w:6.4,cor:b,longe:'#523320',garra:'#f3e8cc',hx:16.4,hy:24.6,he:1.22,
  tail(g){el(g,-.4,1,2,1.9,b);},
  det(g){el(g,0,-8.2,14,3,d,0,0);riscos(g,'rgba(40,20,10,.5)',40,i=>[-13+i%12*2.4+(i/12|0)*.8,-20+(i/12|0)*3.6,-1.6,1.8]);},
  pos(g){pelo(g,luz(g,b,-31,-8,.2),[[-1,-24.4],[4,-28.4],[10,-30],[17,-29],[21,-21],[19.6,-15],[17.4,-16],[16,-10.8],[13.6,-13],[11,-8.6],[9,-12.4],[6,-10],[5.4,-15],[2.6,-15],[2.4,-20]],.2);riscos(g,'rgba(40,20,10,.5)',12,i=>[4+i%4*3,-25+(i/4|0)*4,-1.8,2.4]);el(g,16.4,-15.4,2.6,1.4,'#e3c49a',-.6,0);},
  head(g,m){
    for(const x of[-4.6,2])  {el(g,x,-4.8,2.3,2.3,b);el(g,x+.2,-4.5,1.2,1.2,d,0,0);}
    forma(g,luz(g,b,-6,6,.2),g=>{g.moveTo(-6.4,0);g.quadraticCurveTo(-6,-5.8,0,-5.8);g.quadraticCurveTo(4.6,-5.4,5.2,-1.6);g.lineTo(5.4,4);g.lineTo(2,6.4);g.lineTo(.4,5);g.lineTo(-2.4,7);g.lineTo(-3.4,4.6);g.lineTo(-6,4.4);});
    if(m.bravo){forma(g,'#7a1f2c',g=>{g.moveTo(2.6,2);g.lineTo(9,1.4);g.lineTo(8,6.8);g.lineTo(3,6.4);});forma(g,w,g=>{g.moveTo(2,5);g.quadraticCurveTo(5,6.6,8.4,6);g.quadraticCurveTo(7.8,8.4,5,8.2);g.quadraticCurveTo(2.2,7.6,2,5);});el(g,5.6,5.5,2,.7,'#e8788c',0,0);presas(g,[[7.6,6.4,1.1],[4.2,6.5,.8]],-1);}
    forma(g,luz(g,w,-2,4,.14),g=>{g.moveTo(2.4,-1.4);g.quadraticCurveTo(6,-2.4,9,-1.2);g.quadraticCurveTo(10.2,.8,9,2.6);g.quadraticCurveTo(6,4.2,3,3.6);g.quadraticCurveTo(.6,2,2.4,-1.4);});
    if(m.bravo)presas(g,[[8.2,2.8,1.25],[6.4,3.4,.7],[4.6,3.6,.9]],1);else{g.beginPath();g.moveTo(9.2,1.8);g.quadraticCurveTo(6.8,3.4,4.2,2.6);g.stroke();}
    el(g,9,-1,1.8,1.35,'#17121a',0,0);el(g,8.6,-1.5,.5,.3,'#fff',0,0);fera(g,2.3,-2,.85,'#e8a33a',m,d);
  }});}
function leaoD(g,a,m){const b='#dca04a',j='#6b3215',j2='#a2531d',j3='#c9772c';fortao(g,m,{L:14,h1:20.6,h2:22.4,ch:11.6,hc:8.6,w:4.4,cor:b,longe:'#a87632',garra:'#fbf3dc',hx:16.4,hy:25,he:1.2,
  tail(g,m){g.rotate(Math.sin(m.t*2.4)*.22);tubo(g,b,1.3,g=>{g.moveTo(1,0);g.bezierCurveTo(-6,0,-9,5,-7.4,10);});forma(g,j,g=>{g.moveTo(-8.4,9);g.quadraticCurveTo(-10.4,13,-7,15.6);g.quadraticCurveTo(-5,12,-6.4,9);});},
  det(g){el(g,0,-10.6,11,2.2,'#f3d79a',0,0);el(g,-3,-21,10,2,tom(b,-.18),0,0);},
  pos(g,m){const v=Math.sin(m.t*2)*.4;pelo(g,luz(g,j,-38,-4,.2),[[1,-22],[2.6,-29],[7,-36],[14,-39.4],[21,-37.6],[25.4,-31],[26,-23],[23.4,-16],[21.6,-17],[20.6,-10.6],[18,-13],[15.8+v,-6],[13.2,-11],[10+v,-5.6],[8.6,-11.6],[5,-8.4],[4.8,-14.4],[1.4,-13.4],[3,-18]],-.3);
    pelo(g,luz(g,j2,-34,-10,.2),[[5,-23],[6.4,-30],[11,-35],[17,-35.4],[22.4,-30],[22.6,-20],[20,-14],[17.6,-17],[15.6,-11],[13,-15.6],[10,-11.4],[9.4,-17],[6,-16]],-.3);riscos(g,'rgba(50,18,6,.5)',10,i=>[7+i%5*3,-17+(i/5|0)*4-Math.abs(i%5-2),-1,3.2]);},
  head(g,m){
    pelo(g,j3,[[-6.4,2],[-7.4,-3],[-4.6,-7.6],[-1,-9.6],[4,-8.4],[5.6,-4],[3,-2],[-2,-1],[-3.4,6.4]],-.2);
    for(const x of[-3.8,2]){el(g,x,-5,1.9,1.9,b);el(g,x+.1,-4.7,1,1,j,0,0);}
    forma(g,luz(g,b,-5.4,6,.2),g=>{g.moveTo(-4.8,-1);g.quadraticCurveTo(-4,-5.6,.6,-5.4);g.quadraticCurveTo(4.6,-5,5.4,-1.6);g.lineTo(5,4.4);g.quadraticCurveTo(1,7.6,-3,5);g.quadraticCurveTo(-5,3,-4.8,-1);});
    if(m.bravo){forma(g,'#7a1f2c',g=>{g.moveTo(1.8,2.2);g.lineTo(8,1.8);g.lineTo(7.4,7.4);g.lineTo(2.2,7);});forma(g,'#f6e3b8',g=>{g.moveTo(1.4,5.8);g.quadraticCurveTo(4.6,7.4,7.8,6.6);g.quadraticCurveTo(7.4,9.4,4.6,9.2);g.quadraticCurveTo(1.8,8.8,1.4,5.8);});el(g,4.8,6.2,1.9,.7,'#e8788c',0,0);presas(g,[[7,7,1.1],[3.2,7.1,.9]],-1);}
    forma(g,'#eab763',g=>{g.moveTo(2.6,-3.6);g.lineTo(5.6,-2.8);g.lineTo(8.4,0);g.lineTo(4,1);});
    forma(g,'#f6e3b8',g=>{g.moveTo(3,.4);g.quadraticCurveTo(7,-.8,8.8,.8);g.quadraticCurveTo(9.2,3,7.6,3.6);g.quadraticCurveTo(4.6,4.6,2.4,3.6);g.quadraticCurveTo(1.4,1.8,3,.4);});
    if(m.bravo)presas(g,[[7.4,3.6,1.35],[5.6,4,.7],[3.8,4,1.1]],1);else{g.beginPath();g.moveTo(8.4,2.6);g.quadraticCurveTo(6,4,3.8,3);g.stroke();}
    g.fillStyle='#7a5a2a';for(const[x,y]of[[4.4,1.8],[5.6,2.3],[5,2.9]]){g.beginPath();g.arc(x,y,.25,0,TAU);g.fill();}
    forma(g,'#5a2a26',g=>{g.moveTo(6.4,-.9);g.lineTo(9.2,-.4);g.lineTo(8.4,1.2);});fera(g,2.6,-1.6,.9,'#ffc93a',m,b);
  }});}
function galoD(g,a,m){const v='#12594f',o='#e8962a',r='#a8302a',d=m.dorme,sw=m.sw,by=d?-8:-15+m.resp;
  /* cauda em foice */
  [[-20,-15,'#0e3f45'],[-21,-9,v],[-19,-3,'#1a7a5e'],[-22,-19,v],[-16,1,'#0e3f45']].forEach(([x,y,c],i)=>{const q=Math.sin(m.t*2+i)*.6;forma(g,luz(g,c,by-20,by,.25),g=>{g.moveTo(-5,by-2+i*.6);g.bezierCurveTo(-9,by-16+i*2,x+3,by+y-3,x,by+y+7+q);g.bezierCurveTo(x+5,by+y+1,-9,by-6+i,-4,by+2);});});
  if(!d)for(const s of[-1,1]){const x=s*1.8,k=sw*s*6;tubo(g,'#e9b13a',1.3,g=>{g.moveTo(x,by+5);g.lineTo(x+1+k*.4,by+10);g.lineTo(x+k,-.6);});tubo(g,'#e9b13a',.8,g=>{g.moveTo(x+k-2.4,-.3);g.lineTo(x+k+3.6,-.3);g.moveTo(x+k,-.6);g.lineTo(x+k+2.8,-1.4);});forma(g,'#fbf3dc',g=>{g.moveTo(x+k*.7,-4.4);g.lineTo(x+k*.7-4,-5.6);g.lineTo(x+k*.7,-3);});}
  forma(g,luz(g,r,by-7,by+8,.2),g=>{g.moveTo(-8,by-3);g.quadraticCurveTo(-2,by-7,5,by-6);g.quadraticCurveTo(10,by-2,8,by+4);g.quadraticCurveTo(4,by+9,-2,by+7);g.quadraticCurveTo(-8,by+4,-8,by-3);});forma(g,'#231a2a',g=>{g.moveTo(8.6,by-2);g.quadraticCurveTo(9,by+5,3,by+8);g.quadraticCurveTo(-2,by+8,-3,by+6);g.quadraticCurveTo(4,by+4,8.6,by-2);});
  g.save();g.translate(1,by-3);g.rotate(m.bravo?-.5+Math.sin(m.t*22)*.35:0);forma(g,luz(g,'#c4552a',-3,7,.2),g=>{g.moveTo(1.6,-1);g.quadraticCurveTo(-4,-3,-8.6,1);g.lineTo(-11,5);g.lineTo(-7,4.4);g.lineTo(-8,7.4);g.lineTo(-4,6);g.lineTo(-3.4,8);g.quadraticCurveTo(2,6,1.6,-1);});forma(g,v,g=>{g.moveTo(-1,3);g.lineTo(-8,4.6);g.lineTo(-6.6,6.6);g.lineTo(-1,5.4);});g.restore();
  pelo(g,luz(g,o,by-18,by+2,.24),[[3,by-15.4],[8,by-15],[9.6,by-9],[11,by-2],[8.4,by-3],[7.4,by+1],[5,by-2],[2.6,by+.6],[1,by-3.4],[-2.4,by-2.4],[.6,by-8]],.3);riscos(g,'rgba(110,40,10,.6)',8,i=>[2.4+i%4*1.7,by-11+(i>>2)*4,-1,3.4]);
  g.save();g.translate(6.4,by-17+(d?6:0));
  forma(g,luz(g,'#d8263a',-8,0,.16),g=>{g.moveTo(-3.8,-1.6);g.lineTo(-5.4,-5);g.lineTo(-3,-4.4);g.lineTo(-2.6,-7.8);g.lineTo(-.6,-5.2);g.lineTo(.8,-8);g.lineTo(2,-5);g.lineTo(4,-6);g.lineTo(3.4,-1.6);});
  forma(g,'#d8263a',g=>{g.moveTo(1.6,1.4);g.quadraticCurveTo(4.4,3,3.4,7);g.quadraticCurveTo(.8,6.6,.6,2);});el(g,0,0,3.7,3.5,luz(g,o,-3.5,3.5,.16));el(g,1.4,.2,2.4,2.3,'#e0475a',0,0);
  forma(g,'#f2c14a',g=>{g.moveTo(3,-1.4);g.quadraticCurveTo(6,-1.6,7.6,1.2);g.lineTo(3.2,.8);});forma(g,'#d99a2a',g=>{g.moveTo(3.2,m.bravo?1.8:.9);g.lineTo(6,m.bravo?3:1.4);g.lineTo(3,m.bravo?2.8:1.9);});fera(g,1.3,-.5,.8,'#ffd23a',m,'#d8263a');g.restore();}
function dragaoD(g,a,m){const b='#a3202c',d='#5c0f22',o='#f0a93a',asa=m.bravo||m.contente?Math.sin(m.t*7)*.28:Math.sin(m.t*1.8)*.08,fecha=m.dorme;
  const wing=(x,y,e,cor,mem)=>{g.save();g.translate(x,y);g.rotate(asa+(fecha?-.9:0));g.scale(e,e*(fecha?.6:1));
    forma(g,luz(g,mem,-34,6,.24),g=>{g.moveTo(2,2);g.lineTo(-5,-20);g.lineTo(-9,-32);g.quadraticCurveTo(-20,-28,-31,-16);g.quadraticCurveTo(-25,-17,-22.6,-11);g.quadraticCurveTo(-18.6,-13,-15.6,-6.4);g.quadraticCurveTo(-11,-8.6,-8,-1);g.quadraticCurveTo(-3,-3,2,2);});
    for(const[ax,ay]of[[-31,-16],[-22.6,-11],[-15.6,-6.4]])tubo(g,cor,.8,g=>{g.moveTo(-8.6,-31);g.quadraticCurveTo((ax-9)/2-2,(ay-30)/2-3,ax,ay);});tubo(g,cor,2,g=>{g.moveTo(1,2);g.quadraticCurveTo(-1,-12,-5,-19);g.lineTo(-9,-32);});forma(g,'#f3e8cc',g=>{g.moveTo(-10,-31);g.lineTo(-8.4,-37);g.lineTo(-7.4,-31);});g.restore();};
  wing(6,-24,.9,d,'#7a1a28');
  fortao(g,m,{L:15.4,h1:21,h2:24.4,ch:14.6,hc:11,w:5.4,cor:b,longe:'#74141f',garra:'#f3e8cc',hx:23,hy:39.4,he:1.25,
  tail(g,m){const q=Math.sin(m.t*1.8)*2;forma(g,luz(g,b,-2,16,.2),g=>{g.moveTo(3,-2);g.bezierCurveTo(-10,-2,-11,14+q,-24,8+q);g.bezierCurveTo(-13,22+q,-5,12,4,8);});forma(g,o,g=>{g.moveTo(-22,9.4+q);g.lineTo(-25,3+q);g.lineTo(-32,5+q);g.lineTo(-27.4,8+q);g.lineTo(-30,13+q);});for(const[x,y]of[[-3,-1.2],[-7,1.4],[-10.4,5],[-14,8.4]])forma(g,o,g=>{g.moveTo(x+1.4,y);g.lineTo(x-2,y-3.6);g.lineTo(x-1.6,y+1.2);});},
  det(g){for(let i=0;i<9;i++)el(g,11.6-i*2.8,-9.4-Math.abs(i-4)*.1,2,3.4,luz(g,o,-13,-6,.16),0);g.save();g.strokeStyle='rgba(60,5,20,.5)';g.lineWidth=.45;for(let r=0;r<3;r++)for(let i=0;i<10;i++){g.beginPath();g.arc(-13+i*2.8+(r%2)*1.4,-20.6+r*2.8,1.5,.2,2.9);g.stroke();}g.restore();},
  pos(g){forma(g,luz(g,b,-44,-12,.22),g=>{g.moveTo(1,-23);g.bezierCurveTo(9,-27,9,-40,18,-44);g.lineTo(25.6,-37);g.bezierCurveTo(19,-34,22,-22,14.6,-11.4);g.quadraticCurveTo(7,-12,1,-23);});forma(g,luz(g,o,-38,-12,.18),g=>{g.moveTo(24,-36.4);g.bezierCurveTo(17.4,-33,20.6,-21,14.4,-11.6);g.quadraticCurveTo(10.6,-12,10,-15);g.bezierCurveTo(16,-22,14,-33,20.4,-38);});riscos(g,'rgba(120,60,10,.65)',7,i=>[[18,16.8,16.2,15.8,15,13.6,11.4][i],-35.6+i*3.1,4.4-i*.1,.8]);
    for(const[x,y,q]of[[14.6,-43,1],[10.6,-38,1],[8.6,-32.6,1],[6,-27.4,1],[1,-24.4,.9],[-4,-22.6,.8],[-9,-21.6,.7]])forma(g,o,g=>{g.moveTo(x+2*q,y-.4);g.lineTo(x-3.4*q,y-4.6*q);g.lineTo(x-1.4*q,y+2.6*q);});},
  head(g,m){
    for(const[x,y]of[[-1.4,-3.4],[1.6,-3.8]])forma(g,luz(g,'#f3e8cc',-13,-2,.2),g=>{g.moveTo(x-1.6,y+1);g.quadraticCurveTo(x-4,y-5,x-10,y-7);g.quadraticCurveTo(x-3,y-8.6,x+1.6,y-.4);});
    forma(g,d,g=>{g.moveTo(-3,1);g.lineTo(-8.6,.4);g.lineTo(-5,3);g.lineTo(-7.6,5.6);g.lineTo(-2,5);});
    if(m.bravo){forma(g,'#7a1f2c',g=>{g.moveTo(1,2);g.lineTo(11,1.6);g.lineTo(9.4,6.4);g.lineTo(1,6);});forma(g,b,g=>{g.moveTo(-1,4);g.quadraticCurveTo(5,6.6,10,5.8);g.quadraticCurveTo(9.4,8.4,5,8);g.quadraticCurveTo(0,7.6,-1,4);});el(g,6,5.8,2.6,.6,'#ff9a3a',0,0);presas(g,[[9,6,1],[7,6.4,.7],[4.6,6.4,.7]],-1);}
    forma(g,luz(g,b,-5,4.6,.22),g=>{g.moveTo(-4.4,1);g.quadraticCurveTo(-3.6,-5,1.4,-4.8);g.quadraticCurveTo(5,-4.4,6.4,-2);g.quadraticCurveTo(10,-3.4,12.4,-1.4);g.quadraticCurveTo(13.4,1.4,11.6,2.6);g.quadraticCurveTo(5,4.2,1,5);g.quadraticCurveTo(-4,5.4,-4.4,1);});
    if(m.bravo)presas(g,[[11,2.7,1.15],[9,3.1,.7],[7.2,3.4,.8],[5.2,3.8,.7]],1);else{g.beginPath();g.moveTo(12.4,1.4);g.quadraticCurveTo(7,3.4,2.6,2.8);g.stroke();presas(g,[[10.6,2,.6]],1);}
    el(g,11.2,-1.3,.7,.45,'#17121a',-.4,0);forma(g,o,g=>{g.moveTo(8.6,-2.6);g.lineTo(9.4,-5.2);g.lineTo(10.6,-2.4);});fera(g,3,-1.6,1.05,'#ffe03a',m,d);
    if(a&&a.salto>.15){const s=a.salto;for(const[e,c]of[[1,'#ff6a2a'],[.7,'#ffb03a'],[.4,'#fff2a8']]){g.globalAlpha=.92;g.beginPath();g.moveTo(11,3.6);g.quadraticCurveTo(18*s,-3*e,(14+20*s)*(.6+e*.4),6+Math.sin(m.t*40)*1.4);g.quadraticCurveTo(18*s,12*e,11,4.6);g.fillStyle=c;g.fill();}g.globalAlpha=1;}
  }});
  wing(0,-23,1.05,b,'#c93a3a');}
/* força e vida são as do nível 1; cada nível soma 12%. O mais rápido ataca primeiro. */
const FERA={
  galo:{nome:'Galo de briga',preco:50,nv:1,f:10,v:48,vel:7,w:26,h:34,som:'galo',draw:galoD},
  guarda:{nome:'Cão de guarda',preco:80,nv:2,f:11,v:60,vel:4,w:32,h:29,som:'latido',draw:guardaD},
  lobo:{nome:'Lobo',preco:200,nv:3,f:14,v:70,vel:6,w:36,h:35,som:'rosnado',draw:loboD},
  javali:{nome:'Javali',preco:300,nv:5,f:12,v:95,vel:3,w:36,h:26,som:'javali',draw:javaliD},
  urso:{nome:'Urso',preco:600,nv:7,f:19,v:130,vel:2,w:46,h:33,som:'urso',draw:ursoD},
  leao:{nome:'Leão',preco:1000,nv:9,f:23,v:115,vel:5,w:42,h:40,som:'leao',draw:leaoD},
  /* o dragão é o fim da jornada: os requisitos estão em REQ_DRAGAO */
  dragao:{nome:'Dragão',preco:10000,nv:25,f:38,v:210,vel:6,w:58,h:58,som:'dragao',draw:dragaoD}
};
for(const k in FERA)ICO['f_'+k]=g=>{const e=(k==='lobo'||k==='dragao'?7.9:8.8)/Math.max(FERA[k].h,FERA[k].w);g.save();g.translate(k==='dragao'?.4:k==='galo'?0:-1,4.7);g.scale(e,e);FERA[k].draw(g,{c:0},MODELO);g.restore();};
const batalhaInicio=()=>Object.assign(SOM,{
  rosnado(v){osc(95,.8,{tipo:'sawtooth',f2:135,r:.4,f3:80,trem:26,lp:700,v:v*1.1});chiado(.7,{bp:420,q:1.4,v:v*.6});},
  rugido(v){osc(85,1.3,{tipo:'sawtooth',f2:150,r:.25,f3:55,trem:19,lp:520,v:v*1.4});chiado(1.2,{bp:300,q:.8,v:v*.9});},
  golpe(v){chiado(.12,{bp:900,v:v*1.2});osc(150,.16,{f2:50,v:v*1.1});}
},{urso:v=>SOM.rugido(v),leao:v=>SOM.rugido(v),dragao:v=>SOM.rugido(v),javali:v=>SOM.oinc(v)});
const NVMAX=30,GUARDAS=[['guarda','Sultão',1],['javali','Trovão',2],['urso','Pandora',4],['leao','Rei',6]],PLACA={x:322,y:334},LUGAR={galo:[262,374],guarda:[322,378],lobo:[394,372],javali:[384,450],leao:[506,384],urso:[596,384]};
let feras=[],vitorias=0,guardas=GUARDAS.map(g=>({nv:g[2],dia:-1})),luta=null;
const cresce=n=>1+.12*(n-1),forcaDe=a=>Math.round(FERA[a.t].f*cresce(a.nv)),vidaDe=a=>Math.round(FERA[a.t].v*cresce(a.nv)),xpFera=n=>40*n;
const guardaDe=i=>({t:GUARDAS[i][0],n:GUARDAS[i][1],nv:guardas[i].nv});
const hojeD=()=>Math.floor(relogio/DIA);
function batalhaSalva(){return{w:vitorias,l:feras.map(a=>({t:a.t,n:a.n,nv:a.nv,xp:a.xp,vida:Math.round(a.vida)})),g:guardas};}
function batalhaLe(o){if(!o)return;vitorias=Math.max(0,o.w|0);
  feras=(o.l||[]).filter(a=>a&&FERA[a.t]).map(a=>{const b={t:a.t,n:String(a.n).slice(0,14),nv:clamp(a.nv|0,1,NVMAX),xp:Math.max(0,a.xp|0)};b.vida=clamp(+a.vida||0,0,vidaDe(b));return b;});
  (o.g||[]).forEach((s,i)=>{if(guardas[i]&&s)guardas[i]={nv:clamp(s.nv|0,GUARDAS[i][2],NVMAX),dia:s.dia===undefined?-1:s.dia|0};});}
/* um golpe: a força do bicho com 20% de sorte para cima ou para baixo; um em cada dez é forte */
const golpe=f=>{const g=R()<.1;return{g,d:Math.max(1,Math.round(f*(.8+R()*.4)*(g?1.6:1)))};};
const comeca=(a,b)=>FERA[a.t].vel>=FERA[b.t].vel;
function chance(a,b){let n=0;const fa=forcaDe(a),fb=forcaDe(b);for(let i=0;i<300;i++){let x=a.vida,y=vidaDe(b),v=comeca(a,b);while(x>0&&y>0){if(v)y-=golpe(fa).d;else x-=golpe(fb).d;v=!v;}if(x>0)n++;}return n/300;}
const palpite=c=>c>.85?'vitória quase certa':c>.6?'favorito':c>.4?'luta equilibrada':c>.15?'luta difícil':'quase impossível';
function treina(a,q){let s=0;if(a.nv<NVMAX){a.xp+=q;while(a.nv<NVMAX&&a.xp>=xpFera(a.nv)){a.xp-=xpFera(a.nv);a.nv++;s++;}if(a.nv>=NVMAX)a.xp=0;}return s;}

/* ---------- janelas ---------- */
const fichaF=a=>'Força <b>'+forcaDe(a)+'</b> · Vida <b>'+(a.vida===undefined?'':Math.floor(a.vida)+' de ')+vidaDe(a)+'</b>';
/* o que é preciso para conquistar o dragão: [texto, quanto já tem, quanto pede]. Para pedir mais coisas, basta juntar uma linha. */
const REQ_DRAGAO=[
  ['Nível de jogadora',()=>nivel(),FERA.dragao.nv],
  ['Nível da fazenda',()=>faz.nv,FAZ.length],
  ['Dias com as três missões feitas',()=>faz.dias,7],
  ['Batalhas vencidas',()=>vitorias,30],
  ['Pedidos dos vizinhos entregues',()=>feitos.pedido,50],
  ['Outros animais de batalha',()=>feras.filter(a=>a.t!=='dragao').length,6],
  ['Moedas',()=>moedas,FERA.dragao.preco]
];
const podeDragao=()=>REQ_DRAGAO.every(([,tem,q])=>tem()>=q);
function novaFera(t){const a={t,n:nomeLivre(),nv:1,xp:0};while(feras.some(b=>b.n===a.n))a.n=nomeLivre();a.vida=vidaDe(a);moedas-=FERA[t].preco;feras.push(a);tocar('moeda');tocar(FERA[t].som);mudou();return a;}
function dragaoM(){
  const meu=feras.find(a=>a.t==='dragao');if(meu)return feraM(meu);
  let h='<h2>O dragão do celeiro</h2><img alt="" class="mimo" src="'+img('f_dragao')+'"><p>O animal mais raro e mais forte de todos. Só fica com quem mostrar que merece:</p><ul class="ajuda">';
  REQ_DRAGAO.forEach(([nome,tem,q])=>{const v=tem(),ok=v>=q;h+='<li><b>'+(ok?'✓ ':'')+nome+':</b> '+Math.min(v,q)+' de '+q+' <i class="mini larga"><i style="width:'+Math.min(100,v/q*100)+'%"></i></i></li>';});
  abrir(h+'</ul><button type="button" id="querDr"'+(podeDragao()?'':' disabled')+'>'+(podeDragao()?'Conquistar por '+FERA.dragao.preco+' moedas':'Ainda falta')+'</button><button type="button" id="sairM">Fechar</button>');ligar(dragaoM);
  $('querDr').onclick=()=>{if(!podeDragao())return;const a=novaFera('dragao');ganha(50);abrir('<h2>O dragão é seu!</h2><img alt="" class="mimo" src="'+img('f_dragao')+'"><p class="premio"><b>'+esc(a.n)+'</b>, o dragão, entrou para a fazenda!</p><button type="button" id="sairM">Continuar</button>');ligar(()=>{});};
}
function ferasM(){
  let h='<h2>Animais de batalha</h2><p>Moedas: <b>'+moedas+'</b> · Ração: <b>'+tem('racao')+'</b></p><p>Para lutar, toque em Batalha e escreva o número da fazenda a atacar. Cada luta dá experiência e o animal sobe de nível: mais força e mais vida.</p><ul>';
  for(const t in FERA){const f=FERA[t],a=feras.find(x=>x.t===t);
    if(t==='dragao'&&!a){h+=linha('f_dragao','Dragão',fichaF({t,nv:1})+' no nível 1<br>Raro: só para quem jogou muito.','<button type="button" id="verDr">Ver o que falta</button>');continue;}
    if(a)h+=linha('f_'+t,esc(a.n)+' · '+f.nome+' nível '+a.nv,fichaF(a)+'<br>Vida <i class="mini larga'+(a.vida<vidaDe(a)*.3?' baixo':'')+'"><i style="width:'+a.vida/vidaDe(a)*100+'%"></i></i><br>'+(a.nv<NVMAX?'Experiência '+a.xp+' de '+xpFera(a.nv):'Nível máximo'),'<button type="button" data-lutar="'+t+'">Batalha</button>'+(a.vida<vidaDe(a)?'<button type="button" data-cura="'+t+'"'+(tem('racao')?'':' disabled')+'>Dar 1 ração</button>':''));
    else h+=linha('f_'+t,f.nome,fichaF({t,nv:1})+' no nível 1',nivel()<f.nv?'<button type="button" disabled>Nível '+f.nv+'</button>':'<button type="button" data-fera="'+t+'"'+(moedas<f.preco?' disabled':'')+'>'+f.preco+' moedas</button>');}
  abrir(h+'</ul><p><small>Um de cada espécie. A vida volta sozinha em poucos minutos; cada ração recupera um terço. Nenhum animal morre.</small></p><button type="button" id="sairM">Fechar</button>');ligar(ferasM);
  if($('verDr'))$('verDr').onclick=dragaoM;
  em('[data-fera]',d=>{const f=FERA[d.fera];if(moedas<f.preco||nivel()<f.nv||feras.some(a=>a.t===d.fera))return;novaFera(d.fera);ferasM();});
  em('[data-lutar]',d=>feraM(feras.find(a=>a.t===d.lutar)));em('[data-cura]',d=>{cura(feras.find(a=>a.t===d.cura));ferasM();});
}
function cura(a){if(!a||!tem('racao')||a.vida>=vidaDe(a))return;soma('racao',-1);a.vida=Math.min(vidaDe(a),a.vida+vidaDe(a)/3);tocar('comer');}
const machucado=a=>a.vida<vidaDe(a)*.3;
/* ficha do animal: escreve-se o número da fazenda e ele parte para a batalha */
function feraM(a,num,erro){
  num=num||'';const mal=machucado(a);
  let h='<h2>'+esc(a.n)+' · '+FERA[a.t].nome+' nível '+a.nv+'</h2>'+(erro?'<p class="premio">'+erro+'</p>':'')+'<img alt="" class="mimo" src="'+img('f_'+a.t)+'"><p>'+fichaF(a)+' · '+(a.nv<NVMAX?'Experiência '+a.xp+' de '+xpFera(a.nv):'Nível máximo')+'</p>'+
    (a.vida<vidaDe(a)?'<button type="button" id="curaF"'+(tem('racao')?'':' disabled')+'>Dar 1 ração (tem '+tem('racao')+')</button>':'')+
    '<label for="numF">Número da fazenda a atacar</label><input id="numF" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="1 a '+VZS.length+'"><button type="button" id="vaiF"'+(mal?' disabled':'')+'>'+(mal?'Machucado: precisa descansar ou comer':'Batalha!')+'</button><ul>';
  VZS.forEach((v,i)=>{const g=guardaDe(i),venc=guardas[i].dia===hojeD();h+=linha('f_'+g.t,'Nº '+(i+1)+' · '+v.nome,FERA[g.t].nome+' nível '+g.nv+' · '+fichaF(g)+'<br>'+(venc?'Já perdeu hoje. Amanhã volta mais forte.':'Palpite: '+palpite(chance(a,g))+'. Prêmio: '+qtd(saque(i).q,v.k)+' e '+saque(i).m+' moedas.'),'<button type="button" data-num="'+(i+1)+'"'+(venc?' disabled':'')+'>Nº '+(i+1)+'</button>');});
  abrir(h+'</ul><p><small>Se perder, volta machucado e sem prêmio.</small></p><button type="button" id="sairM">Fechar</button>');ligar(()=>feraM(a));$('numF').value=num;
  em('[data-num]',d=>{$('numF').value=d.num;$('vaiF').scrollIntoView({block:'center'});});
  if($('curaF'))$('curaF').onclick=()=>{const n=$('numF').value;cura(a);feraM(a,n);};
  $('vaiF').onclick=()=>{const t=$('numF').value.trim(),i=+t-1;if(!/^\d+$/.test(t)||!VZS[i])return feraM(a,t,'Não existe fazenda com esse número. Escreva de 1 a '+VZS.length+'.');
    if(guardas[i].dia===hojeD())return feraM(a,t,'A fazenda de '+VZS[i].nome+' já perdeu hoje. Escolha outra ou espere até amanhã.');fechar();comecaLuta(i,a);};
}
function linhaGuarda(i){const g=guardaDe(i),venc=guardas[i].dia===hojeD();
  return'<ul>'+linha('f_'+g.t,'Quem guarda: '+g.n+', '+FERA[g.t].nome.toLowerCase()+' nível '+g.nv,venc?'Já perdeu hoje. Amanhã volta mais forte.':fichaF(g),'<button type="button" id="invade"'+(venc?' disabled':'')+'>Invadir</button>')+'</ul>';}
function invadirM(i){
  const v=VZS[i],g=guardaDe(i);let h='<h2>Invadir a fazenda de '+v.nome+'</h2><p>Quem guarda é <b>'+g.n+'</b>, '+FERA[g.t].nome.toLowerCase()+' nível <b>'+g.nv+'</b>. '+fichaF(g)+'.</p><p>Se vencer, toma '+qtd(saque(i).q,v.k)+' e '+saque(i).m+' moedas. Se perder, o seu animal volta machucado e sem prêmio.</p><ul>';
  if(!feras.length)h+='<li class="vazio">Ainda não tem animais de batalha.</li>';
  feras.forEach((a,j)=>{const fraco=a.vida<vidaDe(a)*.3;h+=linha('f_'+a.t,esc(a.n)+' · '+FERA[a.t].nome+' nível '+a.nv,fichaF(a)+'<br>'+(fraco?'Machucado: precisa descansar ou comer':'Palpite: '+palpite(chance(a,g))),'<button type="button" data-atq="'+j+'"'+(fraco?' disabled':'')+'>Enviar</button>');});
  abrir(h+'</ul><button type="button" id="verF">'+(feras.length?'Tratar dos meus animais':'Comprar animais de batalha')+'</button><button type="button" id="sairM">Desistir</button>');ligar(()=>invadirM(i));
  $('verF').onclick=ferasM;em('[data-atq]',d=>{fechar();comecaLuta(i,feras[+d.atq]);});
}
const saque=i=>{const n=guardas[i].nv;return{q:Math.max(1,Math.round((30+15*n)/VENDA[VZS[i].k])),m:10+6*n};};

/* ---------- a luta: o animal sai da fazenda, corre pela estrada e luta à entrada do portão do vizinho ---------- */
const posto=v=>({x:v.gx+44,y:v.n?150:447}),arena=v=>({x:v.gx,y:v.n?CERCA+34:SULY-56});
function comecaLuta(i,f){
  if(luta||!f||guardas[i].dia===hojeD())return;
  if(P.carro)picapeBotao();if(P.nada)saiLagoa();if(P.mont)desmonta();const v=VZS[i],c=arena(v),g=guardaDe(i),q=posto(v),daq=cena==='fazenda',l=f.t==='dragao'?[62,96]:LUGAR[f.t];v.chama=false;baixo=false;sel=null;decor=null;
  P.rota=[];P.meta=null;P.tx=P.x;P.ty=P.y;if(cena==='cidade'&&Math.abs(P.x-v.gx)<70){P.tx=v.gx-74;P.ty=v.n?CERCA+12:SULY-12;}
  const a={t:f.t,n:f.n,nv:f.nv,vida:f.vida,max:vidaDe(f),forca:forcaDe(f),x:daq?l[0]:MEU+80,y:daq?l[1]+4:ry(MEU+80)+4,dir:1,ph:0,bravo:true,corre:true};
  luta={i,v,f,c,foco:a,volta:cena,la:(FERA[f.t].w+FERA[g.t].w)*ESC*.26+6,fase:daq?'sai':'estrada',t:0,zoom:F3.zoom,late:.9,a,
    d:{t:g.t,n:g.n,nv:g.nv,vida:vidaDe(g),max:vidaDe(g),forca:forcaDe(g),x:q.x,y:q.y,dir:-1,ph:0}};
  if(!daq)cena='cidade';F3.zoom=.8;if(F3.salta)F3.salta();const e=$('luta');e.style.paddingTop=$('palco').offsetTop+6+'px';
  e.innerHTML=[luta.a,luta.d].map((b,j)=>'<div class="lado"><img alt="" src="'+img('f_'+b.t)+'"><div><b>'+esc(b.n)+'</b><small>'+(j?'Nº '+(i+1)+' · '+v.nome:'Seu animal')+'</small><small>'+FERA[b.t].nome+' nível '+b.nv+' · força '+b.forca+'</small><div class="vida"><i id="lv'+j+'"></i><span id="ln'+j+'"></span></div></div></div>').join('');
  e.hidden=false;$('aviso').hidden=$('zoom').hidden=true;vidaLuta();tocar(FERA[f.t].som);dizer(a.x,a.y-40,'Ataca, '+f.n+'!');
}
const foco=()=>luta?luta.foco:P;
function vidaLuta(){[luta.a,luta.d].forEach((b,j)=>{const k=Math.max(0,b.vida)/b.max;$('lv'+j).style.width=k*100+'%';$('lv'+j).className=k<.3?'baixo':'';$('ln'+j).textContent=Math.ceil(Math.max(0,b.vida))+' / '+b.max;});}
function batalhaPasso(dt){
  feras.forEach(a=>{if(!luta||luta.f!==a)a.vida=Math.min(vidaDe(a),a.vida+vidaDe(a)*dt/240);});
  if(cena==='fazenda'&&foraJaulas(P,P.tx,P.ty)&&feras.some(f=>LUGAR[f.t]&&Math.hypot((P.tx-LUGAR[f.t][0])/36,(P.ty-LUGAR[f.t][1])/19)<1)){P.tx=P.x;P.ty=P.y;}
  animais.forEach(a=>{if(a.st!=='mont'&&foraJaulas(a,a.tx,a.ty)&&a.st==='walk'&&(a.preso=(a.preso||0)+dt)>2){a.st='idle';a.wait=0;a.preso=0;}});GENTE.forEach(g=>{if(g!==P&&!g.dentro)foraJaulas(g,g.tx,g.ty);});
  const l=luta;if(!l)return;const{a,d,c,v}=l;l.t+=dt;a.mov=d.mov=false;a.treme=Math.max(0,(a.treme||0)-dt);d.treme=Math.max(0,(d.treme||0)-dt);
  if(l.fase==='sai'||l.fase==='estrada'){
    if((l.late-=dt)<=0){l.late=1.5;tocar(FERA[a.t].som);}
    if(l.fase==='sai'){if(l.t>.5&&ir(a,PORTAO.x-6,PORTAO.y,170,dt,2)){cena='cidade';l.fase='estrada';a.x=MEU+80;a.y=ry(a.x)+4;if(F3.salta)F3.salta();tocar('porta');}return;}
    /* pela estrada fora; quem mora longe não fica à espera: a corrida leva sempre uns 4 segundos */
    const x0=c.x-l.la,falta=x0-a.x,vel=Math.max(150,(x0-MEU-80)/4);
    if(falta>104)ir(a,Math.min(x0,a.x+40),ry(Math.min(x0,a.x+40)),vel,dt,1);
    else if(!l.viu){l.viu=true;l.t=0;d.bravo=true;tocar(FERA[d.t].som);dizer(d.x,d.y-FERA[d.t].h*ESC-8,'!');dizer(v.gx,v.n?CERCA-4:SULY-50,'Invasor no portão!');l.foco={x:c.x-8,y:c.y};}
    if(!l.viu)return;
    /* o guarda percebe, salta e corre para a entrada do portão */
    const p=falta<=104&&ir(a,x0,c.y,l.t<.8?60:120,dt,1);d.festa=l.t<.6;let k=false;if(l.t>.6){if(!l.saiu)l.saiu=ir(d,v.gx,v.n?CERCA:SULY,95,dt,2);else k=ir(d,c.x+l.la,c.y,95,dt,1);}
    if(p&&k){l.foco=c;a.dir=1;d.dir=-1;a.corre=false;l.fase='encara';l.t=0;tocar(FERA[a.t].som);dizer(c.x,c.y-50,'Grrrr!');}
  }else if(l.fase==='encara'){if(l.t>1.1){l.vez=comeca(a,d);l.fase='golpe';l.t=0;l.deu=false;}}
  else if(l.fase==='golpe'){
    const q=l.vez?a:d,o=l.vez?d:a;q.salto=Math.sin(Math.min(1,l.t/.62)*Math.PI);
    if(!l.deu&&l.t>.31){l.deu=true;const g=golpe(q.forca);o.vida-=g.d;o.treme=.35;l.pof={x:(q.x+o.x*2)/3,y:o.y,t:T,g:g.g};dizer(o.x,o.y-34,(g.g?'Golpe forte! ':'')+'-'+g.d);tocar('golpe');vidaLuta();}
    if(l.t>.95){q.salto=0;l.t=0;l.deu=false;if(o.vida<=0){l.fase='fim';l.ganhou=l.vez;o.foge=true;o.bravo=false;q.festa=true;q.bravo=false;tocar(FERA[q.t].som);dizer(o.x,o.y-34,'Caim, caim!');dizer(c.x,c.y-52,l.vez?'Vitória!':'Derrota...');}else l.vez=!l.vez;}
  }else{
    if(d.foge){if(!l.dentro)l.dentro=ir(d,v.gx,v.n?CERCA:SULY,100,dt,2);else ir(d,v.gx+90,v.n?148:450,100,dt,1);}if(a.foge)ir(a,c.x-260,ry(c.x-260),105,dt,1);
    if(l.t>2.3)fimLuta();
  }
}
function fimLuta(){
  const l=luta,{v,i,f}=l,s=saque(i),nvD=l.d.nv,antes=[forcaDe(f),vidaDe(f)];
  $('luta').hidden=true;$('zoom').hidden=false;F3.zoom=l.zoom;f.vida=Math.max(0,l.a.vida);
  const q=l.ganhou?25+12*nvD:8+4*nvD,sobe=treina(f,q);luta=null;cena=l.volta;if(F3.salta)F3.salta();$('aviso').hidden=true;
  if(l.ganhou){soma(v.k,s.q);moedas+=s.m;vitorias++;guardas[i].dia=hojeD();guardas[i].nv=Math.min(NVMAX,nvD+1);}
  ganha(l.ganhou?12:4);const extra=$('aviso').hidden?'':$('aviso').textContent;$('aviso').hidden=true;tocar(l.ganhou?'sino':'cair');mudou();
  abrir('<h2>'+(l.ganhou?'Vitória!':'Derrota')+'</h2><img alt="" class="mimo" src="'+img('f_'+f.t)+'">'+
    (l.ganhou?'<p class="premio">Tomou de '+v.nome+': <b>'+qtd(s.q,v.k)+'</b> e <b>'+s.m+' moedas</b></p>':'<p>'+esc(f.n)+' perdeu para '+l.d.n+' e voltou para casa machucado. Dê ração ou espere que descanse, e tente de novo.</p>')+
    '<p>'+esc(f.n)+' ganhou '+(sobe||f.nv<NVMAX?q:0)+' de experiência.'+(sobe?' <b>Subiu para o nível '+f.nv+'!</b> Força '+antes[0]+' → '+forcaDe(f)+', vida '+antes[1]+' → '+vidaDe(f)+'.':'')+'</p>'+(l.ganhou?'<p><small>A guarda de '+v.nome+' treinou: amanhã está no nível '+guardas[i].nv+'.</small></p>':'')+(extra?'<p class="premio">'+extra+'</p>':'')+
    '<button type="button" id="verF">Tratar dos meus animais</button><button type="button" id="sairM">Continuar</button>');ligar(()=>{});$('verF').onclick=ferasM;
}

/* ---------- desenho ---------- */
/* poeira atrás de quem corre */
function poeira(H,b){if(b.corre&&b.mov)for(let i=0;i<5;i++){const q=(T*2.6+i/5)%1;H.up(b.x-b.dir*(14+q*26),b.y+1,()=>el(cx,0,-2-q*7,2.5+q*5,2+q*3.6,'rgba(222,196,150,'+(.75-q*.75)+')',0,0));}}
function feraDes(H,b,x,y,m,k){const e=ESC*(k||1);const f=FERA[b.t],p=b.festa?Math.abs(Math.sin(T*7))*6:0,dx=(b.salto||0)*20*b.dir+(b.treme>0?Math.sin(T*70)*1.6:0),alt=p+(b.salto||0)*(b.t==='galo'?16:7);
  H.somb(x+dx,y,f.w*(k||1));H.up(x+dx,y,()=>{cx.translate(0,-alt/e);if(b.salto)cx.rotate(-.18*b.salto);if(b.treme>0)cx.rotate(-.16);f.draw(cx,b,m);},b.dir*e,e);}
const estadoF=b=>({t:T+(b.nv||0),sw:b.mov?Math.sin(b.ph*(b.corre?2.4:1.6))*(b.corre?.85:.6):0,dorme:false,come:false,contente:!!b.festa,pisca:T%3.7<.13,bravo:!!b.bravo,triste:!!b.foge,f:80,hop:false,resp:Math.sin(T*2.4+(b.nv||0))*.2});
function etiqueta(H,x,y,h,s){H.up(x,y,()=>H.txt(s,0,-h,'#fff',5));}
function batalhaCidade(L,H){
  VZS.forEach((v,i)=>{if(luta&&luta.v===v)return;const g=guardaDe(i),q=posto(v),m=estadoF(g);if(guardas[i].dia===hojeD())m.dorme=true;
    L.push([q.y,()=>{feraDes(H,Object.assign(g,{dir:-1}),q.x,q.y,m);etiqueta(H,q.x,q.y,FERA[g.t].h*ESC+7,FERA[g.t].nome+' nível '+g.nv);}]);});
  const l=luta;if(!l)return;for(const b of[l.a,l.d])L.push([b.y+(b.salto?1:0),()=>{poeira(H,b);feraDes(H,b,b.x,b.y,estadoF(b));}]);
  const p=l.pof;if(p&&T-p.t<.35)L.push([p.y+2,()=>H.up(p.x,p.y,()=>{const k=(T-p.t)/.35,r=(p.g?15:10)*(.6+k*.6);cx.translate(0,-15);cx.globalAlpha=1-k;cx.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,q=i%2?r*.5:r;cx.lineTo(Math.cos(a)*q,Math.sin(a)*q);}cx.closePath();cx.fillStyle=p.g?'#ff8a3c':'#f6c945';cx.fill();cx.stroke();cx.globalAlpha=1;})]);
}
/* os bichos e as pessoas contornam as gaiolas e não passam ao alcance das correntes */
function foraJaulas(e,tx,ty){for(const f of feras){const l=LUGAR[f.t];if(!l)continue;const dx=(e.x-l[0])/36,dy=(e.y-l[1])/19,d=Math.hypot(dx,dy)||.01;if(d>=1)continue;
  const s=((tx-e.x)*-dy*36+(ty-e.y)*dx*19)>=0?1:-1;e.x=l[0]+dx/d*36-dy/d*s*1.2;e.y=l[1]+dy/d*19+dx/d*s*.8;return true;}return false;}
/* casa de cada um: viveiro para o galo, coleira e corrente para cão e lobo, gaiola para javali, urso e leão */
const ferro=(x0,x1,h,cor,passo)=>{cx.save();cx.lineWidth=.35;for(let x=x0;x<=x1+.1;x+=passo){cx.beginPath();cx.roundRect(x-.65,-h,1.3,h,.6);cx.fillStyle=cor;cx.fill();cx.stroke();}cx.restore();};
function gaiola(L,H,t,x,y){const f=FERA[t],w=f.w*.55+5,h=f.h*.98+9,viv=t==='galo',{up}=H,viga=(yy,a,cor)=>{cx.beginPath();cx.roundRect(-w-2,yy,w*2+4,a,1);cx.fillStyle=luz(cx,cor,yy,yy+a,.16);cx.fill();cx.stroke();};
  H.fl(x,y,()=>{cx.beginPath();cx.roundRect(-w-2,-15,w*2+4,24,2);cx.fillStyle=viv?'#d9c08a':'#8f7a5e';cx.fill();cx.stroke();cx.fillStyle='rgba(240,205,110,.7)';for(let i=0;i<26;i++)cx.fillRect(-w+(i*17)%(w*2-4),-13+(i*7)%19,4,.7);});
  L.push([y-9,()=>up(x,y-12,()=>{ferro(-w,w,h,viv?'#c9a877':'#59606c',w/(viv?6:4));viga(-h-1.5,3,viv?'#a8744a':'#3f4550');})],
    [y+8,()=>up(x,y+8,()=>{viga(-2.6,3.6,viv?'#a8744a':'#3f4550');ferro(-w,w,h,viv?'#d9b98a':'#7d8593',w/(viv?4:3.5));
      if(viv){cx.save();cx.strokeStyle='rgba(90,60,30,.5)';cx.lineWidth=.35;cx.beginPath();for(let i=-6;i<12;i++){cx.moveTo(-w+i*4,0);cx.lineTo(Math.min(w,-w+i*4+h*.6),-h);}cx.stroke();cx.restore();forma(cx,luz(cx,'#c4552a',-h-12,-h,.2),g=>{g.moveTo(-w-4,-h);g.lineTo(-w+4,-h-11);g.lineTo(w-4,-h-11);g.lineTo(w+4,-h);});}
      else{viga(-h-2,4,'#4a505c');cx.beginPath();cx.roundRect(-3,-h*.5,6,6.5,1.2);cx.fillStyle='#f6c945';cx.fill();cx.stroke();el(cx,0,-h*.5+2.8,.9,.9,'#3b2a2a',0,0);}})]);}
function corrente(L,H,t,x,y,dx,dir){H.fl(x,y,()=>{el(cx,0,0,27,14,'rgba(201,171,120,.95)',0,0);cx.setLineDash([2,2]);cx.strokeStyle='rgba(90,60,30,.5)';cx.lineWidth=.6;cx.beginPath();cx.ellipse(0,0,23,13,0,0,TAU);cx.stroke();cx.setLineDash([]);});
  L.push([y-7,()=>H.up(x-16,y-6,()=>{cx.beginPath();cx.roundRect(-2,-17,4,17,1);cx.fillStyle=luz(cx,'#a8744a',-17,0,.16);cx.fill();cx.stroke();el(cx,0,-13,2.7,1.2,'#8d95a3');})]);
  if(dx===null)return;
  L.push([y+.3,()=>H.up(x,y,()=>{const h=t==='lobo'?21:19,nx=dx+dir*11.5,ny=-h,px=-16,py=-20;cx.save();for(let i=0;i<=11;i++){const q=i/11,X=px+(nx-px)*q,Y=py+(ny-py)*q+Math.sin(q*Math.PI)*9;cx.lineWidth=.4;el(cx,X,Y,1.35,.85,i%2?'#aab2bf':'#dfe5ec',i%2?.8:-.2);}cx.restore();})]);}
function batalhaFazenda(L,H){
  const{up}=H,mx=PLACA.x,my=PLACA.y;
  L.push([my,()=>up(mx,my,()=>{for(const x of[-17,17]){cx.beginPath();cx.roundRect(x-1.4,-24,2.8,24,1);cx.fillStyle='#a8744a';cx.fill();cx.stroke();}cx.beginPath();cx.roundRect(-26,-31,52,14,2.4);cx.fillStyle='#c4303f';cx.fill();cx.stroke();cx.font='600 8px Fredoka,"Trebuchet MS",sans-serif';cx.textAlign='center';cx.fillStyle='#fff';cx.fillText('Batalha',0,-21.4,46);})]);
  feras.forEach((a,i)=>{if(a.t==='dragao')return;const[x,y]=LUGAR[a.t],fora=luta&&luta.f===a,presa=a.t==='lobo'||a.t==='guarda',m=estadoF(a),k=Math.sin(T*.5+i*2),dir=Math.cos(T*.5+i*2)>0?1:-1;m.dorme=noite||machucado(a);m.bravo=!m.dorme&&Math.sin(T*.7+i*1.7)>.55;
    const dx=presa&&!m.dorme?k*5+3:0;if(presa&&!m.dorme)m.sw=Math.sin(T*5)*.3;
    presa?corrente(L,H,a.t,x,y,fora?null:dx,m.dorme?1:dir):gaiola(L,H,a.t,x,y);
    if(!fora)L.push([y,()=>feraDes(H,{t:a.t,dir:m.dorme?1:dir},x+dx,y,m,.8)]);
    L.push([y+9,()=>etiqueta(H,x,y+9,-7,a.n+' · '+a.nv)]);});
  if(luta){const b=luta.a;L.push([b.y,()=>{poeira(H,b);feraDes(H,b,b.x,b.y,estadoF(b));}]);}
  /* o dragão vive no telhado do celeiro, à vista de todos, conquistado ou não */
  const dr=feras.find(a=>a.t==='dragao'),m=estadoF({nv:3});m.dorme=noite;
  if(!(luta&&luta.f.t==='dragao'))L.push([TELHA.y,()=>up(TELHA.x,TELHA.y,()=>{cx.translate(0,-TELHA.h);cx.save();cx.scale(.95,.95);dragaoD(cx,null,m);cx.restore();H.txt(dr?dr.n+' · '+dr.nv:'Dragão',0,-62,dr?'#fff':'#f6c945',7);})]);
}
const TELHA={x:35,y:42,h:42};
function batalhaToque(x,y){
  if(bate(TELHA,64,TELHA.h+66,x,y)&&!bate(TELHA,64,TELHA.h-2,x,y)){dragaoM();return true;}
  const f=feras.find(a=>LUGAR[a.t]&&bate({x:LUGAR[a.t][0],y:LUGAR[a.t][1]+8},FERA[a.t].w+8,FERA[a.t].h+16,x,y));if(f){feraM(f);return true;}
  if(bate(PLACA,56,34,x,y)){ferasM();return true;}return false;
}
