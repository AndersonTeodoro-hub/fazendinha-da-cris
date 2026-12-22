/* ---------- nível da fazenda, limites, missões do dia e animais raros ---------- */
/* tudo o que regula o ritmo está aqui: uma linha por nível da fazenda = [nível de jogadora pedido, bichos por espécie, canteiros, bichos novos por dia] */
const FAZ=[[1,2,12,1],[2,4,18,1],[4,6,24,1],[6,9,32,2],[8,12,40,2],[10,16,50,2],[13,21,60,3],[16,27,72,3],[20,33,86,3],[25,40,100,4]];
const obraDe=n=>({m:200*(n-1)*(n-1),mad:10*(n-1)}),DIA_REAL=864e5,ESTRELAS=7;
/* dia de verdade, pela hora local do aparelho; para uma espera mais curta ou mais longa, muda-se DIA_REAL (em milissegundos) */
const hojeR=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/DIA_REAL);};
let faz={nv:1,obra:null,dia:null,novos:0,mis:[],est:0,dias:0,guarda:[]},fazRel=0,fazNovas='',fazEstreia=false;
const limBicho=()=>FAZ[faz.nv-1][1],limCant=()=>FAZ[faz.nv-1][2],limNovos=()=>FAZ[faz.nv-1][3];
const quantos=t=>animais.filter(a=>a.t===t).length,cheio=t=>quantos(t)>=limBicho(),diaCheio=()=>faz.novos>=limNovos();
/* animais raros: só se ganham nas missões e dão o dobro */
const RARO={galinha:'Galinha dourada',ovelha:'Ovelha negra',porco:'Porco pintado',vaca:'Vaca premiada'};
CO.galinha.raro={w:'#ffc21a'};CO.ovelha.raro={w:'#3d3743',g:'#1f1a22'};CO.porco.raro={p:'#fdf3f0',n:'#f0a3b3',q:'#4a4048',m:'#2f2a33'};CO.vaca.raro={w:'#fff8e2',k:'#e0a01f'};
for(const t in RARO)ICO['r_'+t]=g=>{const e=9/Math.max(SP[t].w,SP[t].h*1.25)*1.1;g.save();g.translate(-.4,4.4);g.scale(e,e);SP[t].draw(g,{c:'raro'},MODELO);g.restore();};
function novoRaro(t){const a=novo(t,nomeLivre(),0,140,TOP+40);criaInicio(a);a.sx='f';a.raro=1;a.c='raro';animais.push(a);return a;}

/* missões: cada uma conta a partir do valor que o contador tinha quando chegou */
const contador=k=>k==='vitoria'?vitorias:feitos[k];
const TXT_MIS={colher:q=>'Colher '+q+' plantas',bicho:q=>'Recolher '+q+' ovos ou outros produtos dos bichos',madeira:q=>'Cortar '+q+' madeiras',peixe:q=>'Pescar '+q+' peixes',prato:q=>'Cozinhar '+q+' pratos',
  negocio:q=>'Fazer '+q+' trocas ou vendas com os vizinhos ou o mascate',pedido:q=>'Entregar '+q+' pedidos dos vizinhos',bebida:q=>q>1?'Fazer '+q+' queijos ou bebidas nas fábricas':'Fazer 1 queijo ou bebida nas fábricas',vitoria:q=>q>1?'Vencer '+q+' batalhas':'Vencer 1 batalha'};
const ICO_MIS={colher:'cenoura',bicho:'ovo',madeira:'madeira',peixe:'peixe',prato:'sopa',negocio:'presente',pedido:'sino',bebida:'queijo',vitoria:'f_galo'};
function geraMissoes(){
  const n=nivel(),sorte=l=>l[R()*l.length|0];
  const niveis=[[['colher',Math.min(60,8+2*n)],['bicho',Math.min(40,4+n)],['madeira',Math.min(30,6+n)]],[['peixe',3+(n/4|0)],['negocio',2+(n/8|0)],['prato',2+(n/5|0)]],[['pedido',3+(n/6|0)]].concat(n>=5?[['bebida',1+(n/5|0)]]:[],feras.length?[['vitoria',1+(n/12|0)]]:[])];
  return niveis.map((l,i)=>{const[k,q]=sorte(l);return{k,q,b:contador(k),m:[30+10*n,60+20*n,100+40*n][i],xp:[10+2*n,15+3*n,25+5*n][i],ok:false};});
}
const feitaM=m=>clamp(contador(m.k)-m.b,0,m.q),prontaM=m=>!m.ok&&feitaM(m)>=m.q;
/* paga uma missão; devolve o que dizer e, se for o caso, o animal raro que saiu */
function recebe(m){
  m.ok=true;moedas+=m.m;ganha(m.xp);let t='+'+m.m+' moedas e +'+m.xp+' de XP.',raro=null;
  if(faz.mis.every(x=>x.ok)){
    const caras=Object.keys(PLANTAS).filter(k=>NV_PLANTA[k]<=nivel()).sort((a,b)=>PLANTAS[b].sem-PLANTAS[a].sem),[k,q]=[['vinho',2],['queijo',3],['colar',2],['s_'+caras[0],5]][R()*4|0];
    soma(k,q);faz.est++;faz.dias++;t+=' <b>Dia completo!</b> O baú trouxe '+nomeItem(k)+' ×'+q+' e uma estrela ('+Math.min(faz.est,ESTRELAS)+' de '+ESTRELAS+').';
    if(faz.est>=ESTRELAS){faz.est=0;const ts=Object.keys(RARO),falta=ts.filter(t=>!faz.guarda.includes(t)&&!animais.some(a=>a.raro&&a.t===t)),l=falta.length?falta:ts;raro=l[R()*l.length|0];if(cheio(raro))faz.guarda.push(raro);else novoRaro(raro);}
  }
  mudou();return{t,raro};
}
const fraseRaro=t=>'Você ganhou uma raridade: <b>'+RARO[t]+'</b>, que dá o dobro!'+(faz.guarda.includes(t)?' Fica guardada até haver vaga nessa espécie.':' Já está na fazenda.');
function raroM(t,extra){abrir('<h2>Animal raro!</h2><img alt="" class="mimo" src="'+img('r_'+t)+'"><p class="premio">'+fraseRaro(t)+'</p>'+(extra?'<p>'+extra+'</p>':'')+'<button type="button" id="sairM">Continuar</button>');ligar(()=>{});}

/* uma vez por segundo: vira o dia, termina a obra, entrega o que estava à espera. As janelas esperam que não haja outra aberta. */
function fazPasso(dt){
  if(!jogadora||(fazRel-=dt)>0)return;fazRel=1;const h=hojeR(),livre=$('fundo').hidden&&!luta;
  if(faz.dia!==h){
    if(faz.mis.some(prontaM)&&!livre)return;
    let raro=null,t='';faz.mis.filter(prontaM).forEach(m=>{const r=recebe(m);t+=' '+r.t;raro=raro||r.raro;});
    const primeira=faz.dia===null;faz.dia=h;faz.novos=0;faz.mis=geraMissoes();fazNovas=primeira?'':'Há três missões novas para hoje. Toque em Nível, lá em cima.';mudou();
    if(t)return raro?raroM(raro,'Missões de ontem: '+t):(abrir('<h2>Missões de ontem</h2><p class="premio">'+t+'</p><button type="button" id="sairM">Continuar</button>'),ligar(()=>{}));
  }
  if(!livre)return;
  if(fazEstreia){fazEstreia=false;abrir('<h2>A fazenda agora tem nível</h2><img alt="" class="mimo" src="'+img('enxada')+'"><p>Pelo que '+esc(jogadora)+' já jogou, a fazenda começa no <b>nível '+faz.nv+'</b>. Nada se perde: todos os bichos e canteiros ficam.</p><p>Cabem '+limBicho()+' bichos de cada espécie e entram até '+limNovos()+' novos por dia. Onde já há mais, só entram novos quando houver vaga.</p><p>Há também três missões por dia, com prêmios. Está tudo em <b>Nível</b>, lá em cima.</p><button type="button" id="sairM">Entendi</button>');return ligar(()=>{});}
  if(faz.obra!==null&&faz.obra!==h){faz.obra=null;faz.nv=Math.min(FAZ.length,faz.nv+1);tocar('sino');mudou();
    abrir('<h2>A obra ficou pronta!</h2><img alt="" class="mimo" src="'+img('madeira')+'"><p class="premio">A fazenda subiu para o <b>nível '+faz.nv+'</b>!</p><p>Agora cabem <b>'+limBicho()+'</b> bichos de cada espécie e <b>'+limCant()+'</b> canteiros. Bichos novos por dia: '+limNovos()+'.</p><button type="button" id="sairM">Continuar</button>');return ligar(()=>{});}
  const i=faz.guarda.findIndex(t=>!cheio(t));if(i>=0){const t=faz.guarda.splice(i,1)[0];novoRaro(t);tocar('sino');mudou();return raroM(t);}
  if(!$('aviso').hidden)return;
  const m=faz.mis.find(m=>prontaM(m)&&!m.av);if(m){m.av=true;return aviso('Missão pronta! Toque em Nível, lá em cima, para receber o prêmio.');}
  if(fazNovas){aviso(fazNovas);fazNovas='';}
}

/* ---------- janelas: abas Missões e Fazenda, junto dos pedidos ---------- */
function missoesH(){
  let h='<p>Três missões por dia. Mudam à meia-noite.</p><ul>';
  faz.mis.forEach((m,i)=>{const f=m.ok?m.q:feitaM(m);h+=linha(ICO_MIS[m.k],TXT_MIS[m.k](m.q),f+' de '+m.q+' <i class="mini larga"><i style="width:'+f/m.q*100+'%"></i></i><br>'+m.m+' moedas e '+m.xp+' de XP',m.ok?'Recebida ✓':'<button type="button" data-mis="'+i+'"'+(prontaM(m)?'':' disabled')+'>Receber</button>');});
  h+='</ul><p><b>Estrelas: '+'★'.repeat(faz.est)+'☆'.repeat(ESTRELAS-faz.est)+'</b></p><p><small>As três do dia dão um baú e uma estrela. '+ESTRELAS+' estrelas dão um animal raro, que não se compra. Falhar um dia não apaga as estrelas.</small></p>';
  if(faz.guarda.length)h+='<p>À espera de vaga: <b>'+faz.guarda.map(t=>RARO[t]).join(', ')+'</b>.</p>';return h;
}
function fazendaH(){
  const n=faz.nv,p=FAZ[n],o=obraDe(n+1),conta=(nome,a,b)=>'<li><b>'+nome+':</b> '+a+' de '+b+(a>b?' ●':'')+'</li>';
  let h='<p><b>Fazenda nível '+n+' de '+FAZ.length+'</b></p><ul class="ajuda">'+conta('Bichos novos hoje',Math.min(faz.novos,limNovos()),limNovos())+conta('Canteiros',canteiros.length,limCant());
  for(const t in SP)if(quantos(t))h+=conta({cao:'Cachorros',gato:'Gatos',galinha:'Galinhas',ovelha:'Ovelhas',porco:'Porcos',vaca:'Vacas e bois',cavalo:'Cavalos',ponei:'Pôneis'}[t],quantos(t),limBicho());
  h+='</ul>';if(h.includes('●'))h+='<p><small>● Acima do limite: ficam todos, mas só entram novos quando houver vaga.</small></p>';
  if(!p)return h+'<p>A fazenda está no nível máximo.</p>';
  h+='<h3>Obra para o nível '+(n+1)+'</h3><p>Passam a caber '+p[1]+' bichos de cada espécie e '+p[2]+' canteiros. Bichos novos por dia: '+p[3]+'.</p>';
  if(faz.obra!==null)return h+'<p class="premio">Obra em andamento. Fica pronta amanhã.</p>';
  return h+'<p>Precisa de: nível de jogadora '+p[0]+' (tem '+nivel()+'), '+o.m+' moedas (tem '+moedas+') e '+o.mad+' madeiras (tem '+tem('madeira')+').</p><button type="button" id="obra"'+(nivel()>=p[0]&&moedas>=o.m&&tem('madeira')>=o.mad?'':' disabled')+'>Começar a obra: pronta amanhã</button>';
}
function fazLigar(){
  em('[data-mis]',d=>{const m=faz.mis[+d.mis];if(!m||!prontaM(m))return;tocar('moeda');const r=recebe(m);r.raro?raroM(r.raro,r.t):pedidosM('missoes',r.t);});
  if($('obra'))$('obra').onclick=()=>{const o=obraDe(faz.nv+1),p=FAZ[faz.nv];if(!p||faz.obra!==null||nivel()<p[0]||moedas<o.m||tem('madeira')<o.mad)return;moedas-=o.m;soma('madeira',-o.mad);faz.obra=hojeR();tocar('machado');mudou();pedidosM('fazenda');};
}
/* jogo gravado antes desta atualização: a fazenda começa no nível que a jogadora já permite */
function fazLe(o){
  if(!o){faz.nv=FAZ.filter(l=>l[0]<=nivel()).length;fazEstreia=true;return;}
  const n=v=>Math.max(0,v|0);
  faz={nv:clamp(o.nv|0,1,FAZ.length),obra:o.obra===null||o.obra===undefined?null:+o.obra,dia:o.dia===null||o.dia===undefined?null:+o.dia,novos:n(o.novos),est:clamp(o.est|0,0,ESTRELAS-1),dias:n(o.dias),guarda:(o.guarda||[]).filter(t=>RARO[t]),
    mis:(o.mis||[]).filter(m=>m&&TXT_MIS[m.k]).map(m=>({k:m.k,q:Math.max(1,m.q|0),b:n(m.b),m:n(m.m),xp:n(m.xp),ok:!!m.ok,av:!!m.av}))};
}
