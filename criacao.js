/* ---------- criação: machos e fêmeas, filhotes, engorda e frigorífico; e o celeiro como armazém ---------- */
const FRIG={vaca:260,porco:170,ovelha:120,galinha:40},GEST=260,CRESCE=420;
const FILHOTE={vaca:'bezerro',porco:'leitão',ovelha:'cordeiro',galinha:'pintinho',cao:'cachorrinho',gato:'gatinho'},MACHO={vaca:'Boi',galinha:'Galo',ovelha:'Carneiro',porco:'Porco',cao:'Cachorro',gato:'Gato'};
function criaInicio(a){if(a.sx===undefined){a.sx='f';a.peso=45;a.cria=0;a.prenha=0;a.cio=90+R()*240;}}
const tamB=a=>(a.cria>0?.55+.45*(1-a.cria/CRESCE):1)*(1+((a.peso||50)-50)*.0016);
const produz=a=>!a.cria&&a.t!=='cavalo'&&a.t!=='ponei'&&!(a.sx==='m'&&(a.t==='galinha'||a.t==='vaca'));
/* bicho magro vale menos do que custa na loja: só compensa vender depois de engordar */
const valorFrig=a=>Math.round(FRIG[a.t]*Math.max(.1,1.55*a.peso/100-.25));
const nomeB=a=>{const f=FILHOTE[a.t];return(a.cria>0?f[0].toUpperCase()+f.slice(1):a.raro?RARO[a.t]:a.sx==='m'?MACHO[a.t]:SP[a.t].nome)+(a.sx==='m'?' ♂':' ♀');};
function criaPasso(a,dt){
  criaInicio(a);cavaloPasso(a,dt);
  if(a.cria>0){a.cria=Math.max(0,a.cria-dt);if(!a.cria){dizer(a.x,a.y-SP[a.t].h-6,'Cresci!');a.hop=.3;}}
  a.peso=clamp(a.peso+dt*(a.comida>50?(a.sx==='m'?.11:.07):-.05),5,100);
  if(a.sx!=='f'||a.cria>0)return;
  if(a.prenha>0){if((a.prenha-=dt)<=0){if(cheio(a.t)||diaCheio()){a.prenha=.5;a.espera=true;}else{a.espera=false;a.prenha=0;a.cio=500+R()*300;faz.novos++;const b=novo(a.t,nomeLivre(),R()*9|0,a.x+8,a.y+4);b.sx=R()<.5?'m':'f';b.peso=12;b.cria=CRESCE;b.prenha=0;b.cio=300+R()*200;animais.push(b);
      mimoA(a);voz(a);tocar('sino');ganha(8);aviso('Nasceu um '+FILHOTE[a.t]+' na fazenda! '+a.n+' é a mãe de '+b.n+'.');mudou();}}return;}
  if((a.cio-=dt)>0)return;a.cio=40;
  if(feliz(a)<60||cheio(a.t))return;
  const m=animais.find(b=>b.t===a.t&&b.sx==='m'&&!b.cria&&feliz(b)>=50);if(!m)return;
  a.prenha=GEST;mimoA(a);mimoA(m);dizer(a.x,a.y-SP[a.t].h-8,'Vem filhote aí!');
}
function fichaCria(a){
  criaInicio(a);$('fTipo').textContent=nomeB(a);$('fInfo').textContent='Peso '+Math.round(a.peso)+'%'+(a.prenha>0?(a.espera?(cheio(a.t)?' · o filhote espera por uma vaga':' · o filhote nasce amanhã'):' · esperando filhote'):a.cria>0?' · ainda é filhote':'');
  fichaCavalo(a);
  const b=$('bFrig'),ok=FRIG[a.t]&&!a.cria&&!a.raro;b.parentNode.hidden=!ok;if(ok){const t='Frigorífico: +'+valorFrig(a);if(b.textContent!==t)b.textContent=t;}
}
function frigM(a){
  if(!FRIG[a.t]||a.cria>0||a.raro)return;if(a.prenha>0&&!cheio(a.t))return aviso(a.n+' está esperando filhote e não pode ser vendida agora.');const v=valorFrig(a);
  abrir('<h2>Vender ao frigorífico</h2><p>O caminhão do frigorífico leva <b>'+esc(a.n)+'</b> ('+nomeB(a)+', peso '+Math.round(a.peso)+'%) e paga <b>'+v+' moedas</b>.'+(a.prenha>0?' <b>Está esperando filhote.</b>':'')+'</p><p>'+esc(a.n)+' vai embora de vez. Bicho mais gordo vale mais: com a ração em dia o peso sobe, e os machos engordam mais depressa.</p><button type="button" id="simF">Vender por '+v+' moedas</button><button type="button" id="sairM">Ficar com '+esc(a.n)+'</button>');ligar(()=>frigM(a));
  $('simF').onclick=()=>{const i=animais.indexOf(a);if(i<0)return fechar();moedas+=v;animais.splice(i,1);if(sel===a)sel=null;tocar('moeda');ganha(6);conta('criacao',1);mudou();fechar();aviso('O caminhão do frigorífico levou '+a.n+': +'+v+' moedas.');};
}

/* ---------- celeiro ---------- */
let cel={};
const SECOES=[['Câmara fria','m_geladeira',k=>k==='ovo'||k==='leite'||k==='peixe'||!!RECEITAS[k]],['Caixas da colheita','abobora',k=>!!PLANTAS[k]],['Ração e sementes','racao',k=>k==='racao'||k.startsWith('s_')],['Madeira, lã e outros','madeira',()=>true]];
const noCel=k=>!k.startsWith('m_'),producao=k=>noCel(k)&&k!=='racao'&&!k.startsWith('s_');
function celLe(o){cel={};for(const k in o||{}){try{if(o[k]>0&&noCel(k)&&nomeItem(k))cel[k]=o[k]|0;}catch(e){}}}
function guarda(k,n){n=Math.min(n,tem(k));if(n>0){soma(k,-n);cel[k]=(cel[k]|0)+n;}}
function pega(k,n){n=Math.min(n,cel[k]|0);if(n>0){cel[k]-=n;if(!cel[k])delete cel[k];soma(k,n);}}
let celFig=null;
function celImg(){return celFig||(celFig=retrato(640,236,2,0,0,g=>{
  g.fillStyle='#b98a5a';g.fillRect(0,0,320,118);g.strokeStyle='rgba(90,58,34,.35)';g.lineWidth=.6;for(let x=0;x<320;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,92);g.stroke();}
  g.fillStyle='#8a6a45';g.fillRect(0,92,320,26);g.fillStyle='rgba(255,235,190,.25)';for(let i=0;i<40;i++)g.fillRect((i*53)%320,94+(i*7)%22,6,.8);pronto(g);
  g.beginPath();g.roundRect(14,22,44,74,5);g.fillStyle='#f4f7fa';g.fill();g.stroke();g.beginPath();g.moveTo(14,48);g.lineTo(58,48);g.stroke();for(const y of[34,66]){g.beginPath();g.roundRect(50,y,3,10,1.5);g.fillStyle='#8fa0b0';g.fill();g.stroke();}
  for(const y of[34,64]){g.beginPath();g.rect(72,y,150,4);g.fillStyle='#6b4a2a';g.fill();g.stroke();}
  const cores=['#e0475a','#f6a23a','#58b368','#f6c945','#8e6bbf','#f08ca0'];
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=76+i*29,y=[12,42,74][r];g.beginPath();g.rect(x,y+8,24,r<2?14:18);g.fillStyle='#d9ab7e';g.fill();g.stroke();for(let j=0;j<4;j++)el(g,x+4+j*5.4,y+7,3,2.8,cores[(i+r*2+j)%6]);}
  for(let i=0;i<3;i++){const x=236+i*26;forma(g,'#e8dcc0',g=>{g.moveTo(x,96);g.quadraticCurveTo(x-3,70,x+3,62);g.lineTo(x+19,62);g.quadraticCurveTo(x+25,70,x+22,96);});el(g,x+11,80,5,5,'#c4453a');}
  g.fillStyle='#e9c46a';for(let i=0;i<60;i++)g.fillRect(232+(i*37)%84,100+(i*5)%14,5,.9);
}));}
function celeiroM(){
  const ks=[...new Set(Object.keys(cel).concat(Object.keys(inv)))].filter(noCel),tot=Object.values(cel).reduce((s,v)=>s+v,0),prod=Object.keys(inv).filter(producao);
  let h='<h2>Celeiro</h2><img alt="" class="cena" src="'+celImg()+'"><p>Guardadas no celeiro: <b>'+tot+'</b>. O que fica aqui não entra no "vender tudo" da loja nem nas refeições da vovó. Para vender, entregar pedidos ou cozinhar, pegue de volta para a mochila.</p>'+
    '<button type="button" id="gTudo"'+(prod.length?'':' disabled')+'>Guardar toda a produção da mochila</button>';
  let resto=ks;
  SECOES.forEach(([nome,ico,f])=>{const l=resto.filter(f);resto=resto.filter(k=>!l.includes(k));if(!l.length)return;h+='<h3><img alt="" src="'+img(ico)+'">'+nome+'</h3><ul>';
    l.forEach(k=>{h+=linha(k,nomeItem(k),'No celeiro: '+(cel[k]|0)+' · Na mochila: '+tem(k),'<button type="button" data-g="'+k+'"'+(tem(k)?'':' disabled')+'>Guardar</button><button type="button" data-p="'+k+'"'+(cel[k]?'':' disabled')+'>Pegar</button>');});h+='</ul>';});
  if(!ks.length)h+='<p>O celeiro e a mochila estão vazios.</p>';
  abrir(h+'<button type="button" id="sairM">Sair do celeiro</button>');ligar(celeiroM);
  $('gTudo').onclick=()=>{prod.forEach(k=>guarda(k,tem(k)));tocar('colher');mudou();celeiroM();};
  em('[data-g]',d=>{guarda(d.g,tem(d.g));tocar('pop');mudou();celeiroM();});em('[data-p]',d=>{pega(d.p,cel[d.p]|0);tocar('pop');mudou();celeiroM();});
}

/* ---------- vinícola, cervejaria e alambique; bebidas dão energia e deixam os adultos tontos ---------- */
const FAB={vinho:{nome:'Vinícola',x:290,y:534,ing:['uva',3],t:150,teto:'#7a3a5a',faz:'vinho',verbo:'Engarrafar'},cerveja:{nome:'Cervejaria',x:350,y:534,ing:['racao',4],t:110,teto:'#c98a2a',faz:'cerveja',verbo:'Encher a caneca'},cachaca:{nome:'Alambique',x:410,y:534,ing:['cana',3],t:130,teto:'#3f7a4a',faz:'cachaça',verbo:'Engarrafar'}};
const BEB={vinho:300,cerveja:150,cachaca:220};let tanques={vinho:[0,0,0],cerveja:[0,0,0],cachaca:[0,0,0]};
DES.uva=(g,f)=>{tubo(g,'#8a5a34',.8,g=>{g.moveTo(0,0);g.lineTo(0,-9);});el(g,-2.6,-7,2.8,2,'#4c9a4a',-.4);el(g,2.6,-6,2.8,2,'#58b368',.4);el(g,0,-9.4,2.6,1.9,'#4c9a4a');if(f>=.7)for(const[x,y]of[[-1.2,-5],[1.2,-5],[0,-3.4],[-.9,-3.6],[.9,-3.6],[0,-2]])el(g,x,y,1.15,1.15,'#7a3fa0');};
DES.cana=(g,f)=>{for(const x of[-2.4,0,2.4]){tubo(g,'#9bc24a',.9,g=>{g.moveTo(x,0);g.lineTo(x+x*.12,-11);});for(const y of[-3.5,-7])el(g,x+x*.06,y,.75,.22,'#6f9a2f',0,0);el(g,x-1.6+x*.12,-11.6,2.4,.7,'#58b368',-.7);el(g,x+1.6+x*.12,-11.6,2.4,.7,'#4c9a4a',.7);}};
ICO.uva=g=>{tubo(g,'#8a5a34',.6,g=>{g.moveTo(0,-4.6);g.lineTo(.6,-3);});el(g,2,-3.8,2,1.2,'#58b368',.4);for(const[x,y]of[[-1.6,-1.6],[0,-2],[1.6,-1.6],[-.8,0],[.8,0],[0,1.6],[0,3]])el(g,x,y,1.25,1.25,'#7a3fa0');el(g,-1.9,-2,.35,.35,'#fff',0,0);};
ICO.cana=g=>{g.save();g.rotate(.25);for(const x of[-1.6,0,1.6]){g.beginPath();g.roundRect(x-.6,-4.6,1.2,9,.5);g.fillStyle='#9bc24a';g.fill();g.stroke();for(const y of[-2,1])el(g,x,y,.6,.2,'#6f9a2f',0,0);}g.restore();};
const garrafa=(g,c,r)=>{g.beginPath();g.roundRect(-1.8,-2.2,3.6,7,.9);g.fillStyle=c;g.fill();g.stroke();g.beginPath();g.roundRect(-.7,-5.2,1.4,3.2,.4);g.fill();g.stroke();g.beginPath();g.rect(-1.8,.2,3.6,2.4);g.fillStyle=r;g.fill();g.stroke();};
ICO.vinho=g=>garrafa(g,'#5a1f3a','#f3ead8');ICO.cachaca=g=>garrafa(g,'#dff0e8','#3f7a4a');
ICO.cerveja=g=>{g.beginPath();g.roundRect(-2.6,-2.6,4.6,7,.8);g.fillStyle='#f6b83a';g.fill();g.stroke();g.beginPath();g.roundRect(2,-1.4,2.2,3.6,1);g.fillStyle='rgba(0,0,0,0)';g.stroke();for(const x of[-2,-.3,1.4])el(g,x,-3,1.3,1.2,'#fff');};
function fabricas3D(S,k){const{malha,lam}=k;for(const id in FAB){const f=FAB[id];malha(new THREE.BoxGeometry(44,24,26),lam('#efe2c6'),f.x,12,f.y-16);
  const tri=new THREE.Shape();tri.moveTo(-17,0);tri.lineTo(0,13);tri.lineTo(17,0);tri.lineTo(-17,0);const t=malha(new THREE.ExtrudeGeometry(tri,{depth:50,bevelEnabled:false}),lam(f.teto),f.x-25,23,f.y-16);t.rotation.y=Math.PI/2;}}
function fabricasPasso(dt){gadoPasso();for(const id in tanques)tanques[id]=tanques[id].map(t=>t>0?(t-dt<=0?-1:t-dt):t);GENTE.forEach(g=>{g.tonto=Math.max(0,(g.tonto||0)-dt);});
  if(P.tonto>0&&R()<dt*.25)dizer(P.x,P.y-40*P.e,['Hic!','Ui, o chão mexe...','Hic! Saúde!'][R()*3|0]);}
function fabricasDesenho(L,H){const{up,somb}=H;cavaloDesenho(L,H);curraisDesenho(L,H);for(const id in FAB){const f=FAB[id],pronto1=tanques[id].some(t=>t<0),a=tanques[id].some(t=>t>0);
  L.push([f.y-2.5,()=>up(f.x,f.y-3,()=>{cx.beginPath();cx.roundRect(-5,-15,10,15,[5,5,0,0]);cx.fillStyle='#6b4a2a';cx.fill();cx.stroke();cx.beginPath();cx.roundRect(-19,-25,38,7,2);cx.fillStyle=f.teto;cx.fill();cx.stroke();placa(f.nome,-19.8,4.6,36);cx.fillStyle='#fff';cx.fillText(f.nome,0,-19.8,36);
    for(const x of[-15,14]){el(cx,x,-5,4.6,5,'#a8744a');for(const y of[-7.5,-2.5]){cx.beginPath();cx.moveTo(x-4.2,y);cx.lineTo(x+4.2,y);cx.stroke();}}
    if(id==='cachaca'){el(cx,14,-13,3.4,3.4,'#c98a2a');if(a)for(let i=0;i<3;i++){const q=(T*.5+i/3)%1;el(cx,14+Math.sin(T*2+i)*2*q,-17-q*14,1.5+q*3,1.5+q*2.4,'rgba(240,240,240,'+(.5-q*.5)+')',0,0);}}})]);
  if(id==='vinho')animais.forEach(a=>{if(a.leite>0)L.push([a.y+.2,()=>up(a.x,a.y,()=>{cx.translate(0,-SP[a.t].h-9-Math.abs(Math.sin(T*3+a.seed))*1.5);cx.beginPath();cx.roundRect(-6,-6.5,12,12,4);cx.fillStyle='#fff';cx.fill();cx.stroke();cx.scale(.8,.8);ICO.leite(cx);})]);});
  if(pronto1)L.push([f.y,()=>up(f.x,f.y,()=>{cx.translate(0,-46-Math.abs(Math.sin(T*3))*2);cx.beginPath();cx.roundRect(-6,-6.5,12,12,4);cx.fillStyle='#fff';cx.fill();cx.stroke();ICO[id](cx);})]);}}
function fabricaToque(x,y){for(const id in FAB){const f=FAB[id];if(bate({x:f.x,y:f.y},48,44,x,y)){P.rota=[];P.tx=f.x;P.ty=Math.min(WH-6,f.y+8);P.meta='fab:'+id;return true;}}return false;}
function fabricaM(id){
  const f=FAB[id],[k,q]=f.ing,nm=nomeItem(id);
  let h='<h2>'+f.nome+'</h2><img alt="" class="cena" src="'+fabImg(id)+'"><p>Cada '+(id==='queijo'?'forma':'barril')+' leva '+qtd(q,k)+' e fica pronto em '+tempo(f.t)+'. Na mochila: <b>'+tem(k)+'</b> de '+nomeItem(k).toLowerCase()+' · <b>'+tem(id)+'</b> de '+nm.toLowerCase()+'.</p><p><small>'+(BEB[id]?nm+' dá '+BEB[id]+' de energia a quem bebe e deixa tonto por um tempo. Só os adultos bebem.':'Queijo dá 250 de energia a quem come, e vende bem.')+'</small></p><ul>';
  tanques[id].forEach((t,i)=>{h+=linha(id,(id==='queijo'?'Forma ':'Barril ')+(i+1),t<0?'Pronto!':t>0?'Falta '+tempo(t):'Vazio',t<0?'<button type="button" data-tira="'+i+'">'+f.verbo+'</button>':t>0?'':'<button type="button" data-enche="'+i+'"'+(tem(k)>=q?'':' disabled')+'>Encher: '+qtd(q,k)+'</button>');});
  abrir(h+'</ul><button type="button" id="sairM">Fechar</button>');ligar(()=>fabricaM(id));
  em('[data-enche]',d=>{if(tem(k)<q)return;soma(k,-q);tanques[id][+d.enche]=f.t;tocar('agua');mudou();fabricaM(id);});
  em('[data-tira]',d=>{if(tanques[id][+d.tira]>=0)return;tanques[id][+d.tira]=0;soma(id,1);tocar('colher');ganha(8);conta('bebida',1);mudou();fabricaM(id);});
}
function beber(k){
  const n=esc(nomeDe(P));if(P.id==='filha')return n+' é criança: bebida é só para os adultos. Troque de pessoa no nome lá em cima.';if(!tem(k))return '';
  if(P.energia>=EMAX)return 'A energia de '+n+' já está cheia ('+EMAX+'). Guarde a bebida para quando precisar.';
  const a=Math.round(P.energia);soma(k,-1);P.energia=Math.min(EMAX,P.energia+BEB[k]);P.tonto=Math.min(90,(P.tonto||0)+30);tocar('beber');if(cena!=='casa')dizer(P.x,P.y-40*P.e,'Hic!');
  return n+' bebeu '+NOME[k].toLowerCase()+': energia <b>'+a+' → '+Math.round(P.energia)+'</b>. Deu uma tonturinha.';
}
function fabLe(o){for(const id in tanques)if(o&&Array.isArray(o[id]))tanques[id]=[0,1,2].map(i=>+o[id][i]||0);}

/* ---------- queijaria, ordenha, verduras e fruteiras novas, interiores das fábricas ---------- */
FAB.queijo={nome:'Queijaria',x:470,y:534,ing:['leite',3],t:140,teto:'#d99a2a',faz:'queijo',verbo:'Tirar da forma'};tanques.queijo=[0,0,0];
DES.alface=(g,f)=>{for(const[x,y,r,c]of[[-2.6,-2,2.6,'#8fd46a'],[2.6,-2,2.6,'#7cc85a'],[0,-3.6,3,'#a6e07c'],[0,-1.6,2.2,'#c4ee9a']])el(g,x,y,r,r*.8,c);};
DES.milho=(g,f)=>{tubo(g,'#6fae3f',.9,g=>{g.moveTo(0,0);g.lineTo(0,-12);});for(const[y,s]of[[-4,1],[-7,-1],[-10,1]])el(g,s*2.6,y,3,.8,'#58b368',s*-.5);if(f>=.7){el(g,1.6,-6.4,1.3,2.6,'#f6c945',.3);el(g,-1.6,-9,1.2,2.3,'#f6c945',-.3);}};
DES.manga=(g,f)=>arvoreta(g,f,'#3f8f47','#f6a23a','#9fcf5a',1);DES.limao=(g,f)=>arvoreta(g,f,'#4fa357','#f2e24a','#b9dc6a');
ICO.alface=g=>{for(const[x,y,r,c]of[[-2,.6,3,'#7cc85a'],[2,.6,3,'#8fd46a'],[0,-1.4,3.4,'#a6e07c'],[0,1,2.2,'#c4ee9a']])el(g,x,y,r,r*.85,c);};
ICO.milho=g=>{g.save();g.rotate(.5);el(g,0,0,2.2,4.4,luz(g,'#f6c945',-4,4,.16));g.strokeStyle='rgba(180,120,20,.5)';g.lineWidth=.3;for(const x of[-.9,0,.9]){g.beginPath();g.moveTo(x,-3.6);g.lineTo(x,3.6);g.stroke();}pronto(g);el(g,-2,2.6,1.4,3,'#58b368',-.5);el(g,2,2.6,1.4,3,'#4c9a4a',.5);g.restore();};
ICO.manga=g=>{g.save();g.rotate(-.4);el(g,0,.4,3,3.9,luz(g,'#f6a23a',-3.4,4.2,.18));el(g,-.6,-1.6,1.6,1.4,'rgba(224,71,90,.55)',0,0);g.restore();el(g,1.6,-3.6,1.5,.7,'#58b368',-.5);};
ICO.limao=g=>{el(g,0,0,3.6,2.9,luz(g,'#f2e24a',-2.6,3,.16));el(g,3.5,0,.7,.6,'#e6d43a');el(g,-1.2,-.9,.9,.5,'rgba(255,255,255,.6)',-.4,0);el(g,-1.4,-3,1.4,.7,'#58b368',.5);};
ICO.queijo=g=>{forma(g,luz(g,'#f6c945',-3,3,.14),g=>{g.moveTo(-4.4,2.6);g.lineTo(4.4,2.6);g.lineTo(4.4,-.6);g.lineTo(-4.4,-2.8);});for(const[x,y,r]of[[-2,1,.8],[1.4,.6,.9],[3,1.6,.5],[-.6,-.6,.5]])el(g,x,y,r,r*.8,'#e0a52a');};
function ordenha(a,p){const n=a.leite|0;if(!n)return false;a.leite=0;soma('leite',n);dizer(a.x,a.y-SP[a.t].h-8,'+'+n+' Leite');tocar('agua',a.x,a.y);ganha(2*n);conta('bicho',n);a.dir=p.x>a.x?1:-1;a.amor=Math.min(100,a.amor+4);return true;}
function fabImg(id){const f=FAB[id],n=Math.min(tem(id)+(cel[id]|0),14);return retrato(640,220,2,0,0,g=>{
  g.fillStyle=id==='queijo'?'#efe6cf':'#b9a58a';g.fillRect(0,0,320,110);g.strokeStyle='rgba(90,58,34,.25)';g.lineWidth=.6;for(let y=14;y<86;y+=14){g.beginPath();g.moveTo(0,y);g.lineTo(320,y);g.stroke();}
  g.fillStyle='#8a6a45';g.fillRect(0,86,320,24);pronto(g);
  tanques[id].forEach((t,i)=>{const x=40+i*56,cheio=t!==0;
    if(id==='queijo'){g.beginPath();g.roundRect(x-20,52,40,36,4);g.fillStyle='#cfd6dd';g.fill();g.stroke();el(g,x,54,18,5,cheio?'#fff6d0':'#aab4bd');}
    else if(id==='cachaca'){el(g,x,66,17,20,'#c98a2a');g.beginPath();g.roundRect(x-5,34,10,14,3);g.fillStyle='#c98a2a';g.fill();g.stroke();tubo(g,'#c98a2a',1.6,g=>{g.moveTo(x+4,38);g.quadraticCurveTo(x+22,34,x+22,56);});}
    else{el(g,x,64,19,23,'#a8744a');for(const y of[50,64,78]){g.beginPath();g.moveTo(x-17,y);g.lineTo(x+17,y);g.stroke();}el(g,x,64,5,5,cheio?(id==='vinho'?'#7a1f3a':'#f6b83a'):'#6b4a2a');}
    if(t<0){g.fillStyle='#f6c945';g.beginPath();g.arc(x+15,44,6,0,TAU);g.fill();g.stroke();g.fillStyle='#3b2a2a';g.font='700 9px sans-serif';g.textAlign='center';g.fillText('!',x+15,47);}
    else if(t>0){g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.roundRect(x-15,92,30,5,2);g.fill();g.stroke();g.fillStyle='#58b368';g.fillRect(x-14,93,28*(1-t/f.t),3);}});
  for(const y of[40,66]){g.beginPath();g.rect(200,y,108,3.4);g.fillStyle='#6b4a2a';g.fill();g.stroke();}
  for(let i=0;i<n;i++){const x=208+(i%7)*14.6,y=i<7?40:66;g.save();g.translate(x,y-8);g.scale(1.7,1.7);ICO[id](g);g.restore();}
  if(!n){g.fillStyle='rgba(59,42,42,.55)';g.font='600 8px sans-serif';g.textAlign='center';g.fillText('prateleiras vazias',254,58);}
});}

/* ---------- cavalos e pôneis: montar, charrete, tocar o gado para o pasto ---------- */
CO.cavalo=[{w:'#a8672e',k:'#4a2f1a'},{w:'#f3ead8',k:'#b9a58a'},{w:'#4a3f48',k:'#1f1a22'},{w:'#d9a45a',k:'#f6efdc'}];CO.ponei=[{w:'#c98a4b',k:'#f6efdc'},{w:'#f3ead8',k:'#c9955f'},{w:'#6a5d68',k:'#2a222a'}];
function cavaloD(g,a,m,c,e){g.save();g.scale(e,e);quad(g,m,{rx:13,ry:6.4,leg:9.5,lw:2.5,cor:c.w,casco:'#3a2f33',hx:1.02,hy:-10.5,
  tail(g,m){g.rotate(Math.sin(m.t*2)*.2);for(const x of[-.8,0,.8])tubo(g,c.k,1,g=>{g.moveTo(.8,0);g.quadraticCurveTo(-4+x,4,-3+x,11);});},
  head(g,m){
    forma(g,luz(g,c.w,-2,10,.1),g=>{g.moveTo(-6.6,9.6);g.quadraticCurveTo(-5.6,2,-2.6,-3.6);g.lineTo(2.8,-1);g.quadraticCurveTo(1,5,1.6,10.6);});
    for(let i=0;i<5;i++)el(g,-5.6+i*.75,6.6-i*2.5,1.5,2.3,c.k,.5,0);
    forma(g,c.w,g=>{g.moveTo(-2.6,-5.6);g.lineTo(-2,-9.2);g.lineTo(-.4,-6);});forma(g,c.w,g=>{g.moveTo(.6,-6);g.lineTo(1.8,-9.2);g.lineTo(2.6,-5.6);});
    g.beginPath();g.roundRect(-3.4,-6.4,7.4,8,3.4);g.fillStyle=luz(g,c.w,-6.4,2,.08);g.fill();g.stroke();
    forma(g,luz(g,c.w,-2,6,.1),g=>{g.moveTo(-.6,-1.6);g.quadraticCurveTo(1,2.4,3,4.6);g.quadraticCurveTo(6.8,5.4,7,2.6);g.quadraticCurveTo(6.4,-.6,3.6,-3.2);});
    el(g,5.4,3.3,1.9,1.5,tom(c.w,-.22),0,0);el(g,6,2.9,.4,.5,'#3a2f33',0,0);el(g,-1.4,-6.6,1.9,1.5,c.k,-.3,0);
    olho(g,1.3,-2.4,.9,m);
  }});g.restore();}
SP.cavalo={nome:'Cavalo',preco:300,vel:40,som:'Hiiin!',prod:'presente',val:0,w:36,h:28,sfx:'relincho',desc:'Para os adultos montarem, puxar a charrete e tocar o gado.',draw(g,a,m){cavaloD(g,a,m,CO.cavalo[a.c],1);}};
SP.ponei={nome:'Pônei',preco:180,vel:34,som:'Hiin!',prod:'presente',val:0,w:27,h:21,sfx:'relincho',desc:'Para a filha montar.',draw(g,a,m){cavaloD(g,a,m,CO.ponei[a.c],.74);}};
FILHOTE.cavalo='potro';FILHOTE.ponei='potrinho';MACHO.cavalo='Cavalo';MACHO.ponei='Pônei';
const montaria=t=>t==='cavalo'||t==='ponei',PASTO={x:650,y:306,r:74};let gado=false,pastoDia=-1;
function desmonta(p){p=p||P;const h=p.mont;if(!h)return;p.mont=null;p.char=false;h.st='idle';h.wait=2;h.x=p.x+12;h.y=p.y+2;if(gado){gado=false;animais.forEach(a=>{if(a.t==='vaca')a.vem=0;});}}
function monta(h,char){
  if(cena!=='fazenda')return;if(h.cria>0)return aviso(h.n+' ainda é filhote.');
  if(h.t==='ponei'&&P.id!=='filha')return aviso('O pônei é pequeno: só a filha pode montar. Troque de pessoa no nome lá em cima.');
  if(h.t==='cavalo'&&P.id==='filha')return aviso('O cavalo é grande demais para a filha: ela monta o pônei.');
  if(animais.some(a=>a.st==='mont'&&a===h))return;desmonta();P.mont=h;P.char=!!char;h.st='mont';acordar(h);P.rota=[];P.x=P.tx=h.x;P.y=P.ty=h.y;voz(h);dizer(P.x,P.y-50,char?'Eia, charrete!':'Upa, '+h.n+'!');
}
function tocaGado(){
  if(!P.mont)return;gado=!gado;const n=animais.filter(a=>a.t==='vaca'&&!a.cria).length;if(gado&&!n){gado=false;return aviso('Não há vacas nem bois adultos para tocar.');}
  if(!gado)animais.forEach(a=>{if(a.t==='vaca')a.vem=0;});tocar('sino');aviso(gado?'Eia, boiada! As vacas e os bois seguem o cavalo. Leve-os ao pasto, à direita da fazenda, ou de volta ao curral.':'Boiada solta: ficam por aqui.');
}
function cavaloPasso(a,dt){
  if(P.mont===a&&a.st!=='mont'){P.mont=null;P.char=false;gado=false;}
  if(a.st==='mont'){const d=P.char?17:0;a.x=P.x+P.dir*d;a.y=P.y+.3;a.dir=P.dir;a.mov=P.mov;if(P.mov)a.ph+=dt*11;if(P.mont!==a||cena!=='fazenda'){a.st='idle';a.wait=1;}}
  if(gado&&a.t==='vaca'&&!a.cria&&a.st!=='sleep')a.vem=1;
  if(!noite&&Math.hypot(a.x-PASTO.x,a.y-PASTO.y)<PASTO.r&&(a.t==='vaca'||a.t==='ovelha'||montaria(a.t)))a.comida=Math.min(100,a.comida+dt*1.3);
}
function gadoPasso(){
  if(cena!=='fazenda'&&P.mont)desmonta();if(!gado||!P.mont)return;const d=Math.floor(relogio/DIA);
  if(pastoDia!==d&&Math.hypot(P.x-PASTO.x,P.y-PASTO.y)<PASTO.r&&animais.some(a=>a.t==='vaca'&&Math.hypot(a.x-PASTO.x,a.y-PASTO.y)<PASTO.r)){pastoDia=d;ganha(10);mimo(P.x,P.y-50);aviso('A boiada chegou ao pasto! No pasto o gado come capim sozinho durante o dia. Toque em "Soltar a boiada" para os deixar aqui.');}
}
function fichaCavalo(a){
  const ok=montaria(a.t)&&!a.cria&&cena==='fazenda',m=P.mont===a;$('bMont').parentNode.hidden=!ok;$('bGado').parentNode.hidden=!(ok&&m);if(!ok)return;
  const t=m?'Desmontar':'Montar';if($('bMont').textContent!==t)$('bMont').textContent=t;$('bChar').hidden=m||a.t==='ponei';
  const g=gado?'Soltar a boiada':'Tocar o gado';if($('bGado').textContent!==g)$('bGado').textContent=g;
}
function cavaloDesenho(L,H){const{up,fl,txt}=H;
  fl(PASTO.x,PASTO.y,()=>{cx.setLineDash([3,3]);cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=.8;cx.beginPath();cx.ellipse(0,0,PASTO.r,PASTO.r*.62,0,0,TAU);cx.stroke();cx.setLineDash([]);pronto(cx);});
  L.push([PASTO.y-40,()=>up(PASTO.x,PASTO.y-40,()=>{cx.beginPath();cx.roundRect(-1.3,-13,2.6,13,1);cx.fillStyle='#a8744a';cx.fill();cx.stroke();cx.beginPath();cx.roundRect(-13,-22,26,10,2);cx.fillStyle='#9fd46a';cx.fill();cx.stroke();placa('Pasto',-14.6,5.4,24);})]);
  if(P.mont&&P.char&&cena==='fazenda')L.push([P.y+.1,()=>up(P.x,P.y,()=>{const w=T*(P.mov?9:0);tubo(cx,'#8a5a34',1,g=>{g.moveTo(6,-9);g.lineTo(20,-12);});cx.beginPath();cx.roundRect(-12,-14,20,7,2);cx.fillStyle='#c4453a';cx.fill();cx.stroke();cx.beginPath();cx.roundRect(-13,-20,4,8,1);cx.fillStyle='#a8362e';cx.fill();cx.stroke();
    cx.save();cx.translate(-2,-5.4);cx.rotate(w);el(cx,0,0,5.4,5.4,'#e8cfa2');for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(-5.4*Math.cos(i*.785),-5.4*Math.sin(i*.785));cx.lineTo(5.4*Math.cos(i*.785),5.4*Math.sin(i*.785));cx.stroke();}cx.restore();el(cx,-2,-5.4,1.2,1.2,'#6b4a2a');},P.dir*1.2,1.2)]);
}

/* ---------- presentes dos bichos: revelação na hora ---------- */
ICO.perfume=g=>{g.beginPath();g.roundRect(-2.8,-1.4,5.6,6,1.4);g.fillStyle=luz(g,'#f08ca0',-1.4,4.6,.16);g.fill();g.stroke();g.beginPath();g.rect(-1,-3.4,2,2);g.fillStyle='#f6c945';g.fill();g.stroke();el(g,0,-4.4,1.6,1.1,'#f6c945');el(g,-1,1,.6,1.4,'rgba(255,255,255,.6)',0,0);for(const[x,y]of[[3.6,-4.6],[4.6,-3.2],[4.2,-5.6]])el(g,x,y,.35,.35,'#f08ca0',0,0);};
ICO.vestido=g=>{forma(g,luz(g,'#b58cf0',-5,5,.16),g=>{g.moveTo(-1.6,-4.8);g.lineTo(-3,-2.4);g.lineTo(-1.6,-1);g.lineTo(-4.4,4.8);g.lineTo(4.4,4.8);g.lineTo(1.6,-1);g.lineTo(3,-2.4);g.lineTo(1.6,-4.8);g.quadraticCurveTo(0,-3.4,-1.6,-4.8);});g.beginPath();g.rect(-1.7,-1.5,3.4,1);g.fillStyle='#f6c945';g.fill();g.stroke();};
ICO.chapeu=g=>{el(g,0,1.6,5.2,1.8,'#e9c46a');g.beginPath();g.roundRect(-2.8,-3.2,5.6,5,[2.6,2.6,.4,.4]);g.fillStyle=luz(g,'#f0d58a',-3.2,1.8,.14);g.fill();g.stroke();g.beginPath();g.rect(-2.8,.2,5.6,1.2);g.fillStyle='#e0475a';g.fill();g.stroke();};
ICO.colar=g=>{g.beginPath();g.arc(0,-2.6,3.8,.25,Math.PI-.25);g.stroke();for(let i=0;i<7;i++){const a=.35+i*(Math.PI-.7)/6;el(g,Math.cos(a)*3.8,-2.6+Math.sin(a)*3.8,.7,.7,'#fbf6ea');}forma(g,'#49a9e4',g=>{g.moveTo(0,1.6);g.lineTo(1.6,3.2);g.lineTo(0,5);g.lineTo(-1.6,3.2);});};
ICO.ferrnova=g=>{g.save();g.translate(-1.2,0);g.scale(.8,.8);ICO.enxada(g);g.restore();g.save();g.translate(2,.6);g.scale(.7,.7);ICO.machado(g);g.restore();};
const MIMOS={perfume:'um perfume cheiroso',vestido:'um vestido novo',chapeu:'um chapéu de palha novo',colar:'um colar de pérolas',ferrnova:'um jogo de ferramentas novas'};
function sorteiaPresente(){
  const n=nivel(),r=R();let k,q=1,t;
  if(r<.2){q=8+(R()*(6+n*2)|0);moedas+=q;return{k:'presente',t:q+' moedas',d:'Direto para o seu bolso.'};}
  if(r<.36){const ks=Object.keys(PLANTAS).filter(k=>NV_PLANTA[k]<=n+1);k='s_'+ks[R()*ks.length|0];q=3;}
  else if(r<.46){k='racao';q=3;}else if(r<.53){k='madeira';q=4;}else if(r<.58)k='trufa';
  else k=['perfume','perfume','vestido','vestido','chapeu','chapeu','ferrnova','colar'][R()*8|0];
  soma(k,q);return{k,t:MIMOS[k]||qtd(q,k),d:MIMOS[k]?'Vale '+VENDA[k]+' moedas na loja e mais ainda na feira, ou fica de recordação na mochila.':'Já está na mochila.'};
}
function revelaM(p,resto){
  tocar('sino');mudou();
  abrir('<h2>Presente dos seus bichos!</h2><img alt="" class="mimo" src="'+img(p.k)+'"><p class="premio">Você ganhou <b>'+p.t+'</b>!</p><p>'+p.d+'</p>'+(tem('presente')?'<button type="button" id="outro">Abrir outro presente ('+tem('presente')+')</button>':'')+'<button type="button" id="sairM">Guardar e continuar</button>');ligar(()=>{});
  if($('outro'))$('outro').onclick=()=>{soma('presente',-1);revelaM(sorteiaPresente());};
}

/* ---------- currais por espécie: recolher ou soltar ---------- */
const presos={vaca:false,galinha:false,ovelha:false,porco:false,cavalo:false,ponei:false,cao:false,gato:false};
const ESPECIE={vaca:['Vacas e bois','curral'],galinha:['Galinhas','galinheiro'],ovelha:['Ovelhas','cercado das ovelhas'],porco:['Porcos','chiqueiro'],cavalo:['Cavalos','estábulo'],ponei:['Pôneis','estábulo'],cao:['Cachorros','casinhas'],gato:['Gatos','porta de casa']};
const zonaDe=t=>t==='vaca'?[CURRAL.x+6,CURRAL.y+10,CURRAL.w-12,CURRAL.h-16]:t==='galinha'?[224,130,66,34]:t==='ovelha'?[300,190,96,56]:t==='porco'?[410,190,96,56]:montaria(t)?[520,194,110,56]:t==='cao'?[446,106,62,28]:[392,TOP+8,44,18];
const CERCADOS=[['galinha','Galinhas'],['ovelha','Ovelhas'],['porco','Porcos'],['cavalo','Cavalos']];
const zona=a=>presos[a.t]?zonaDe(a.t):null;
function larCercado(a){const z=zonaDe(a.t),j=animais.filter(b=>b.t===a.t||(montaria(a.t)&&montaria(b.t))).indexOf(a);return{x:z[0]+10+(j%7)*((z[2]-20)/6),y:z[1]+14+(j/7|0)%5*9};}
function prende(t,v){presos[t]=v;animais.forEach(a=>{if(a.t===t&&(a.st==='idle'||a.st==='walk')){a.st='idle';a.wait=0;a.th=0;}});}
function curraisM(){
  let h='<h2>Currais e cercados</h2><p>Recolhidos, os bichos ficam no seu lugar e só saem para comer, beber ou quando forem chamados. Soltos, andam pela fazenda toda.</p><div class="abas"><button type="button" id="prT">Recolher todos</button><button type="button" id="soT">Soltar todos</button></div><ul>';
  for(const t in ESPECIE){const n=animais.filter(a=>a.t===t).length;if(!n)continue;h+=linha(t,ESPECIE[t][0]+' · '+n+' de '+limBicho(),presos[t]?'Recolhidos: '+ESPECIE[t][1]:'Soltos pela fazenda','<button type="button" data-pr="'+t+'">'+(presos[t]?'Soltar':'Recolher')+'</button>');}
  abrir(h+'</ul><button type="button" id="sairM">Fechar</button>');ligar(curraisM);
  em('[data-pr]',d=>{prende(d.pr,!presos[d.pr]);tocar('clique');gravar();curraisM();});
  $('prT').onclick=()=>{for(const t in presos)prende(t,true);tocar('sino');gravar();curraisM();};$('soT').onclick=()=>{for(const t in presos)prende(t,false);tocar('sino');gravar();curraisM();};
}
function curralToque(x,y){
  if(bate({x:CURRAL.x+CURRAL.w/2,y:CURRAL.y+CURRAL.h+4},34,22,x,y)){curraisM();return true;}
  for(const[t]of CERCADOS){const z=zonaDe(t);if(bate({x:z[0]+z[2]/2,y:z[1]+z[3]+2},34,24,x,y)){curraisM();return true;}}return false;
}
function curraisDesenho(L,H){const{up}=H,tab=()=>{for(const y of[-12.5,-7]){cx.beginPath();cx.roundRect(-8.3,y,16.6,2.2,1);cx.fillStyle='#e8cfa2';cx.fill();cx.stroke();}cx.beginPath();cx.roundRect(-1.5,-16,3,16,[1.4,1.4,.3,.3]);cx.fillStyle=luz(cx,'#f0d9ae',-16,0,.16);cx.fill();cx.stroke();},
    pst=()=>{cx.beginPath();cx.roundRect(-1.5,-16,3,16,[1.4,1.4,.3,.3]);cx.fillStyle=luz(cx,'#f0d9ae',-16,0,.16);cx.fill();cx.stroke();},
    sinal=(x,y,s,p)=>L.push([y+.4,()=>up(x,y,()=>{cx.beginPath();cx.roundRect(-17,-27,34,10,2);cx.fillStyle=p?'#f6c945':'#fbefd2';cx.fill();cx.stroke();placa(s,-19.6,5.2,31);})]);
  sinal(CURRAL.x+CURRAL.w/2,CURRAL.y+CURRAL.h+4,'Vacas',presos.vaca);
  for(const[t,nome]of CERCADOS){const z=zonaDe(t),x0=z[0]-4,x1=z[0]+z[2]+4,y0=z[1]-4,y1=z[1]+z[3]+2,mx=(x0+x1)/2;
    for(let x=x0+8;x<x1;x+=16)for(const y of[y0,y1]){if(y===y1&&Math.abs(x-mx)<12)continue;L.push([y,()=>up(x,y,tab)]);}
    for(let y=y0+14;y<y1-3;y+=14)for(const x of[x0,x1])L.push([y,()=>up(x,y,pst)]);
    sinal(mx,y1,nome,presos[t]||(t==='cavalo'&&presos.ponei));}
}
