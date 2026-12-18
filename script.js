
var WA = "5542999999999";
function $(s){return document.querySelector(s)}
function $$(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
var toastTimer;
function toast(msg){var t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},3400)}

/* header + menu */
var header=$("#header");
addEventListener("scroll",function(){header.classList.toggle("scrolled",scrollY>30)},{passive:true});
var menu=$("#menu"),burger=$("#burger");
burger.addEventListener("click",function(){var open=menu.classList.toggle("open");burger.textContent=open?"✕":"☰"});
$$("#menu a").forEach(function(a){a.addEventListener("click",function(){menu.classList.remove("open");burger.textContent="☰"})});

/* strip */
var words=["escuta","presença","sigilo","ritmo próprio","acolhimento","recomeço","autoconhecimento","delicadeza"];
var stripHTML=words.concat(words).map(function(w){return "<span>"+w+" ·</span>"}).join("");
$("#strip").innerHTML=stripHTML+stripHTML;

/* frases interativas */
var frases=[
 {t:"Sinto que me perdi de mim",r:"Quando a gente se perde de si, geralmente foi se adaptando demais aos outros. Na terapia, vamos refazendo esse caminho de volta — reconhecendo o que é seu e o que foi só sobrevivência."},
 {t:"Minha mente nunca desacelera",r:"Uma mente que não para costuma estar tentando te proteger de algo. Juntas, aprendemos a escutar esse barulho sem ser comandadas por ele, e a criar pausas reais."},
 {t:"Repito relações que me machucam",r:"Repetir não é fraqueza: é um padrão aprendido, muitas vezes cedo demais. Compreender de onde ele vem é o primeiro passo para escolher diferente."},
 {t:"Tenho medo de decepcionar",r:"Viver com medo de decepcionar cansa e apaga. Aqui, você pode experimentar dizer o que sente sem precisar se desculpar por existir."},
 {t:"Acordo cansada, mesmo dormindo",r:"Esse cansaço que o sono não resolve geralmente é emocional. Vamos olhar para o que você tem carregado — e para o que pode, enfim, ser pousado."},
 {t:"Não sei dizer não",r:"Dizer não é uma habilidade que se constrói, não um traço de personalidade. Na terapia, você pratica limites com segurança, no seu tempo."},
 {t:"Choro sem saber por quê",r:"O choro sem nome costuma guardar histórias que ainda não tiveram espaço. Aqui, elas têm — sem pressa de explicar tudo de uma vez."},
 {t:"Parece que todo mundo dá conta, menos eu",r:"Comparar o seu bastidor com o palco dos outros é injusto com você. Vamos olhar para a sua história com a gentileza que ela merece."}
];
var selected=[];
var chipsBox=$("#chips");
frases.forEach(function(f,i){
  var b=document.createElement("button");b.type="button";b.className="chip";b.textContent="“"+f.t+"”";
  b.addEventListener("click",function(){
    var pos=selected.indexOf(i);
    if(pos>-1){selected.splice(pos,1);b.classList.remove("on")}else{selected.push(i);b.classList.add("on")}
    updateResp();
  });
  chipsBox.appendChild(b);
});
function updateResp(){
  var n=selected.length;
  $("#respCount").textContent=n===0?"Nenhuma frase marcada":n===1?"1 frase marcada":n+" frases marcadas";
  if(n===0){
    $("#respTitle").textContent="“Estou aqui para escutar.”";
    $("#respText").textContent="Marque uma ou mais frases ao lado e eu te mostro, com calma, por onde a terapia pode começar a cuidar disso.";
  }else{
    var last=frases[selected[selected.length-1]];
    $("#respTitle").textContent="“"+last.t+"”";
    $("#respText").textContent=last.r+(n>1?" E tudo o que você marcou se conversa — não precisamos resolver uma coisa de cada vez, nem tudo de uma vez.":"");
  }
}
$("#respCta").addEventListener("click",function(){
  if(selected.length){
    var temas=selected.map(function(i){return frases[i].t}).join("; ");
    $("#tema").value=temas.length>90?temas.slice(0,90)+"…":temas;
    toast("Levei suas frases para o agendamento. É só completar seu nome.");
  }
  document.getElementById("agendar").scrollIntoView({behavior:"smooth"});
});

/* serviços */
var servicos=[
 {n:"01",t:"Psicoterapia individual",d:"Um espaço semanal só seu, para compreender padrões, elaborar dores antigas e construir uma relação mais gentil consigo mesma.",meta:"50 min · semanal",preco:"R$ 180 / sessão"},
 {n:"02",t:"Acolhimento em momentos de crise",d:"Para fases em que tudo parece demais: luto, rupturas, sobrecarga. Escuta imediata e um plano de cuidado para atravessar o momento.",meta:"50 min · pontual ou contínuo",preco:"R$ 200 / sessão"},
 {n:"03",t:"Transições de vida e carreira",d:"Mudanças de cidade, de trabalho, de fase da vida. Um acompanhamento para decidir com clareza e atravessar o novo sem se perder de si.",meta:"50 min · quinzenal ou semanal",preco:"R$ 180 / sessão"}
];
$("#servGrid").innerHTML=servicos.map(function(s){
  return '<article class="serv-card reveal"><div class="num">'+s.n+'</div><h3>'+s.t+'</h3><p>'+s.d+'</p>'+
  '<div class="serv-meta"><span>'+s.meta+'</span><b>'+s.preco+'</b></div>'+
  '<button class="btn ghost" type="button" data-servico="'+s.t+'">Quero esse cuidado</button></article>';
}).join("");
$$("[data-servico]").forEach(function(b){
  b.addEventListener("click",function(){
    var sel=$("#servico");
    for(var i=0;i<sel.options.length;i++){if(sel.options[i].text.indexOf(b.dataset.servico.split(" ")[0])>-1||b.dataset.servico.indexOf(sel.options[i].text.split(" ")[0])>-1){sel.selectedIndex=i;break}}
    /* mapeamento direto */
    var map={"Psicoterapia individual":0,"Acolhimento em momentos de crise":1,"Transições de vida e carreira":2};
    if(map[b.dataset.servico]!==undefined)sel.selectedIndex=map[b.dataset.servico];
    document.getElementById("agendar").scrollIntoView({behavior:"smooth"});
    toast("Serviço selecionado: "+b.dataset.servico);
  });
});

/* áreas */
var areas=["Ansiedade","Autoestima","Luto e perdas","Relacionamentos","Burnout e trabalho","Maternidade","Autoconhecimento","Limites e o dizer não","Solidão","Mudanças de vida"];
$("#areaChips").innerHTML=areas.map(function(a){return '<button type="button" data-area="'+a+'">'+a+'</button>'}).join("");
$$("[data-area]").forEach(function(b){
  b.addEventListener("click",function(){
    $$("[data-area]").forEach(function(x){x.classList.remove("on")});
    b.classList.add("on");$("#tema").value=b.dataset.area;
    toast("Tema registrado: "+b.dataset.area+". Agora é só agendar quando quiser.");
  });
});

/* contadores */
var counted=false;
function runCounters(){
  if(counted)return;counted=true;
  $$("[data-count]").forEach(function(el){
    var target=+el.dataset.count,start=null;
    function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1400,1);
      el.textContent=Math.round(target*p)+(p===1&&target>=100?"+":"");
      if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  });
}

/* reveal + parallax */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){e.target.classList.add("in");
    if(e.target.querySelector&&e.target.querySelector("[data-count]"))runCounters();
    io.unobserve(e.target)}
})},{threshold:.12});
$$(".reveal").forEach(function(el){io.observe(el)});
var qImg=$("#quoteImg");
addEventListener("scroll",function(){
  var r=qImg.parentElement.getBoundingClientRect();
  if(r.bottom>0&&r.top<innerHeight){
    var p=(innerHeight-r.top)/(innerHeight+r.height);
    qImg.style.transform="translateY("+((p-.5)*70)+"px)";
  }
},{passive:true});

/* tabs modalidades */
$$(".tabs button").forEach(function(b){
  b.addEventListener("click",function(){
    $$(".tabs button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
    $$(".modo-panel").forEach(function(p){p.classList.remove("on")});
    $("#panel-"+b.dataset.tab).classList.add("on");
  });
});

/* modo pills + botões de modalidade */
var modo="Presencial";
function setModo(v){
  modo=v;
  $$("#modoPills button").forEach(function(x){x.classList.toggle("on",x.dataset.v===v)});
}
$$("#modoPills button").forEach(function(b){b.addEventListener("click",function(){setModo(b.dataset.v)})});
$$("[data-modo]").forEach(function(b){
  b.addEventListener("click",function(){
    setModo(b.dataset.modo);
    document.getElementById("agendar").scrollIntoView({behavior:"smooth"});
    toast("Modalidade selecionada: "+b.dataset.modo);
  });
});

/* respiração 4-4-6 */
var breathing=false,breathTimers=[];
function clearBreath(){breathTimers.forEach(clearTimeout);breathTimers=[]}
function breathCycle(){
  if(!breathing)return;
  var c=$("#circle"),t=$("#circleText");
  t.textContent="inspire…";c.style.transitionDuration="4s";c.style.transform="scale(1.22)";
  breathTimers.push(setTimeout(function(){if(!breathing)return;t.textContent="segure…"},4000));
  breathTimers.push(setTimeout(function(){if(!breathing)return;t.textContent="solte devagar…";c.style.transitionDuration="6s";c.style.transform="scale(1)"},8000));
  breathTimers.push(setTimeout(breathCycle,14000));
}
$("#breathBtn").addEventListener("click",function(){
  breathing=true;this.hidden=true;$("#breathStop").hidden=false;
  $("#breathInfo").textContent="Respirando juntas. Fique o tempo que precisar — um minuto já ajuda.";
  breathCycle();
});
$("#breathStop").addEventListener("click",function(){
  breathing=false;clearBreath();this.hidden=true;$("#breathBtn").hidden=false;
  var c=$("#circle");c.style.transitionDuration="1s";c.style.transform="scale(1)";
  $("#circleText").textContent="quando estiver pronta";
  $("#breathInfo").textContent="Ritmo 4 · 4 · 6 — inspirar, segurar, soltar.";
});

/* depoimentos */
var depos=[
 {t:"“Cheguei sem saber nem por onde começar a falar. A Alessandra nunca teve pressa comigo — e foi assim, devagar, que eu voltei a me escutar.”",w:"M. · 34 anos · presencial"},
 {t:"“Eu repetia os mesmos relacionamentos e me culpava por isso. Hoje entendo meus padrões e, pela primeira vez, consigo escolher diferente.”",w:"R. · 29 anos · online"},
 {t:"“Numa fase de luto, o consultório dela foi o único lugar onde eu não precisava fingir que estava bem. Isso mudou tudo.”",w:"A. · 47 anos · presencial"},
 {t:"“Minha mente vivia a mil. Aprendi a pausar, a dizer não e a descansar sem culpa. Parece simples, mas foi transformador.”",w:"C. · 38 anos · online"}
];
var depoIdx=0,depoTimer;
$("#depoDots").innerHTML=depos.map(function(_,i){return '<button type="button" aria-label="Depoimento '+(i+1)+'"><i></i></button>'}).join("");
function showDepo(i){
  depoIdx=i;$("#depoText").textContent=depos[i].t;$("#depoWho").textContent=depos[i].w;
  $$("#depoDots button").forEach(function(d,j){d.classList.toggle("on",j===i)});
}
function depoAuto(){clearInterval(depoTimer);depoTimer=setInterval(function(){showDepo((depoIdx+1)%depos.length)},6000)}
$$("#depoDots button").forEach(function(d,i){d.addEventListener("click",function(){showDepo(i);depoAuto()})});
showDepo(0);depoAuto();

/* faq */
var faqs=[
 ["Preciso saber o que falar na primeira sessão?","Não. Muita gente chega exatamente assim: sem palavras organizadas. A primeira conversa é justamente para irmos, juntas, encontrando um começo — no seu ritmo, sem roteiro."],
 ["Qual a diferença entre presencial e online?","O cuidado, a duração e o sigilo são os mesmos. O presencial acontece no consultório em Ponta Grossa; o online, por videochamada segura, de onde você estiver. Você pode alternar conforme sua rotina."],
 ["Quanto tempo dura o processo?","Depende da sua história e dos seus objetivos. Algumas pessoas buscam um acolhimento pontual; outras, um processo mais longo de autoconhecimento. Revisamos o caminho juntas, periodicamente, sem compromisso de permanência."],
 ["Tudo o que eu falar fica em sigilo?","Sim. O sigilo é um dever ético da psicologia, previsto no Código de Ética Profissional. Nada do que você compartilhar em sessão é revelado a terceiros."],
 ["E se eu precisar remarcar?","Imprevistos acontecem. Remarcações feitas com pelo menos 24 horas de antecedência não têm custo — é só me chamar no WhatsApp."],
 ["Você atende por convênio?","O atendimento é particular, com recibo para você solicitar reembolso ao seu plano, se ele oferecer essa possibilidade. Valores e formas de pagamento são combinados na primeira conversa."]
];
$("#faq").innerHTML=faqs.map(function(f){
  return "<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>";
}).join("");
$$("#faq details").forEach(function(d){
  d.addEventListener("toggle",function(){
    if(d.open)$$("#faq details").forEach(function(o){if(o!==d)o.open=false});
  });
});

/* formulário */
function resumo(){
  var nome=$("#nome").value.trim(),tel=$("#tel").value.trim();
  var linhas=[
    "Olá, Alessandra! Vim pelo site e gostaria de agendar uma conversa.",
    "",
    "Nome: "+(nome||"—"),
    "Meu WhatsApp: "+(tel||"—"),
    "Procuro: "+$("#servico").value,
    "Modalidade: "+modo,
    "Melhor momento: "+$("#dia").value
  ];
  if($("#tema").value.trim())linhas.push("Tema que mais pesa hoje: "+$("#tema").value.trim());
  if($("#mensagem").value.trim())linhas.push("","Mensagem: "+$("#mensagem").value.trim());
  return linhas.join("\n");
}
function validate(){
  var ok=true;
  var nomeOk=$("#nome").value.trim().length>=2;
  $("#f-nome").classList.toggle("err",!nomeOk);if(!nomeOk)ok=false;
  var digits=$("#tel").value.replace(/\D/g,"");
  var telOk=digits.length>=10&&digits.length<=13;
  $("#f-tel").classList.toggle("err",!telOk);if(!telOk)ok=false;
  return ok;
}
$("#tel").addEventListener("input",function(){
  var d=this.value.replace(/\D/g,"").slice(0,11);
  if(d.length>6)this.value="("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7);
  else if(d.length>2)this.value="("+d.slice(0,2)+") "+d.slice(2);
  else if(d.length>0)this.value="("+d;
});
$("#form").addEventListener("submit",function(e){
  e.preventDefault();
  if(!validate()){toast("Só faltam seu nome e um WhatsApp válido para eu te responder.");return}
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(resumo()),"_blank");
  toast("Abrindo seu WhatsApp com a mensagem pronta. Até já!");
});
$("#copyBtn").addEventListener("click",function(){
  if(!validate()){toast("Preencha nome e WhatsApp para copiar o resumo.");return}
  var txt=resumo();
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(function(){toast("Resumo copiado. É só colar onde quiser.")},
      function(){toast("Não consegui copiar automaticamente.")});
  }else{toast("Copiar não está disponível neste navegador.")}
});
