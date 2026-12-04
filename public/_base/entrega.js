/* página de entrega AcoHub: comum a todos os clientes e meses.
   O conteúdo de cada entrega vem do dados.js da pasta do mês. */
{
const FIREBASE = {
  apiKey: "AIzaSyDCHj--98XrqUiuajsE8COTJ38Kbk64dvk",
  authDomain: "acohub-entregas.firebaseapp.com",
  projectId: "acohub-entregas",
  storageBucket: "acohub-entregas.firebasestorage.app",
  messagingSenderId: "694864618930",
  appId: "1:694864618930:web:213a50f306a509e9fbf0ab"
};
/* aviso por e-mail (Google Apps Script na conta da Joana) */
const AVISO_EMAIL = "https://script.google.com/macros/s/AKfycbxgSDMGgm6pqK0cVm34e47tdZDumQdSSVH2aS1k8Zv1QNV_7qLf2vTiE0AAsbOo-H4EIg/exec";
/* marca da página: AcoHub por padrão; um cliente pode trocar com "marca" no dados.js (ex.: Hok com a DeSanches) */
const MARCA = Object.assign({logo:"/_base/ds/acohub-preto.svg", alt:"acohub", nome:"AcoHub", rodape:"acohub · creativity and connection", elemento:true}, (window.ENTREGA || {}).marca || {});
document.body.insertAdjacentHTML("afterbegin", `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-carrossel" viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="15"/><path d="M7 3h14v15"/></symbol>
  <symbol id="i-reel" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="M10 11.5v6l5-3z"/></symbol>
  <symbol id="i-imagem" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18"/><circle cx="9" cy="9" r="2"/><path d="M3 18l6-6 4 4 3-3 5 5"/></symbol>
  <symbol id="i-stories" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20"/><path d="M10 5h4"/></symbol>
  <symbol id="i-esq" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></symbol>
  <symbol id="i-dir" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
  <symbol id="i-ok" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></symbol>
  <symbol id="i-lapis" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z M13 7l4 4"/></symbol>
  <symbol id="i-baixar" viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></symbol>
  <symbol id="i-relogio" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
</svg>

<header class="barra">
  <img src="${MARCA.logo}" alt="${MARCA.alt}">
  <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="side"><svg class="ico"><use href="#i-menu"/></svg>posts</button>
</header>

<aside class="side" id="side" aria-label="posts do mês">
  <div class="side-top">
    <img class="logo" src="${MARCA.logo}" alt="${MARCA.alt}">
    <div><span class="pill entrega">entrega de conteúdo</span></div>
    <h1 class="cliente" id="cliente"></h1>
    <span class="pill" id="mesTag"></span>
  </div>
  <ul class="lista" id="lista"></ul>
  <div class="side-pe">
    <div class="prog"><span id="progTxt"></span><div class="barra-p"><i id="progBar"></i></div></div>
    <button class="botao" id="finalizar1" data-fin disabled>finalizar aprovação</button>
  </div>
</aside>

<main>
  <section class="perfil">
    <div>
      <p class="arroba" id="arroba"></p>
    </div>
    <div class="contagem" id="contagem"></div>
  </section>
  <div class="chamada" id="chamada">
    <div>
      <h2 id="chamadaT">sua aprovação</h2>
      <p id="chamadaP">Abra cada post e marque aprovado ou alteração. No fim, toque em finalizar.</p>
    </div>
    <div class="acoes"><span class="n" id="chamadaN"></span><button class="botao" id="comecar">começar a aprovar</button><button class="botao claro" data-fin disabled>finalizar</button></div>
  </div>
  <div class="abertura">
    <div>
      <h2 class="secao" id="secao"></h2>
      <p class="respiro">os posts na ordem de publicação. toque em cada um para ver tudo.</p>
    </div>
    ${MARCA.elemento ? `<img class="espiral" src="/_base/ds/espiral.svg" alt="">` : ""}
  </div>
  <div class="destaques" id="destaques"></div>
  <div class="grade" id="grade"></div>
  <section class="arquivo" id="aprovacao">
    <h2 class="secao-p">aprovação</h2>
    <p class="respiro" id="aprovIntro">Abra cada post e marque aprovado ou alteração. Suas respostas ficam salvas neste aparelho até você finalizar.</p>
    <div class="fim">
      <div><b id="progNum">0 de 0</b><br><span>posts revisados</span></div>
      <button class="botao" id="finalizar2" data-fin disabled>finalizar aprovação</button>
    </div>
    <h3>aprovações finalizadas neste aparelho</h3>
    <ul class="historico" id="historico"></ul>
  </section>
  <footer>${MARCA.rodape}</footer>
</main>

<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mRot">
  <div class="caixa" id="caixa">
    <div class="palco">
      <div class="janela" id="janela">
        <div class="trilho" id="trilho"></div>
        <button class="seta esq" id="ant" aria-label="slide anterior"><svg class="ico"><use href="#i-esq"/></svg></button>
        <button class="seta dir" id="prox" aria-label="próximo slide"><svg class="ico"><use href="#i-dir"/></svg></button>
        <span class="contador" id="contador"></span>
        <div class="pontos" id="pontos"></div>
      </div>
    </div>
    <div class="info">
      <div class="info-topo">
        <div>
          <div class="grande-n" id="mNum"></div>
          <div class="rot" id="mRot"></div>
          <div class="chips" id="mChips"></div>
        </div>
        <button class="fechar" id="fechar" aria-label="fechar"><svg class="ico"><use href="#i-x"/></svg></button>
      </div>
      <div class="legenda"><p class="aviso-prod" id="mAvisoProd" hidden>este vídeo ainda está em produção, mas precisa da sua revisão. confira a capa, o roteiro e a legenda e responda abaixo, mesmo que o vídeo não esteja pronto.</p><div class="roteiro" id="mRotBox" hidden><h4>roteiro</h4><p id="mRoteiro"></p></div><h4>legenda</h4><p id="mLeg"></p>
      </div>
      <div class="aprov" id="aprov">
        <h4>aprove este post</h4>
        <p class="sub">Marque uma opção. Se precisar mudar algo, escreva o ajuste.</p>
        <div class="escolha">
          <button class="opc" data-s="aprovado" aria-pressed="false"><svg class="ico"><use href="#i-ok"/></svg>aprovado</button>
          <button class="opc" data-s="alteracao" aria-pressed="false"><svg class="ico"><use href="#i-lapis"/></svg>alteração</button>
          <button class="opc" data-s="producao" aria-pressed="false" hidden><svg class="ico"><use href="#i-relogio"/></svg>ainda em produção</button>
        </div>
        <label class="ajuste" id="ajusteBox" hidden><span id="ajusteT">o que precisa mudar?</span>
          <textarea id="ajuste" placeholder="Escreva aqui o ajuste. Ex.: no slide 3, trocar a palavra..."></textarea>
          <small class="salvo" id="salvo"></small></label>
        <p class="aviso" id="aprovAviso" hidden></p>
      </div>
      <div class="nav-posts">
        <button id="postAnt"><svg class="ico"><use href="#i-esq"/></svg>post anterior</button>
        <button id="postProx">próximo post<svg class="ico"><use href="#i-dir"/></svg></button>
      </div>
    </div>
  </div>
</div>

<div class="dlg" id="dlg" role="dialog" aria-modal="true" aria-labelledby="dlgT"><div class="dlg-caixa" id="dlgCaixa"></div></div>
`);
const entrega = window.ENTREGA;
document.title = `entrega · ${entrega.cliente} · ${entrega.mes}`;

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const destaca = s => esc(s).replace(/(^|[\s(])([#@][\p{L}\p{N}_]+(?:\.[\p{L}\p{N}_]+)*)/gu, '$1<span class="hl">$2</span>');
const nome = {carrossel:"carrossel", reel:"reels", imagem:"imagem", stories:"stories"};
const ico = t => `<svg class="ico" aria-hidden="true"><use href="#i-${t}"/></svg>`;
const pad = n => typeof n === "number" ? String(n).padStart(2,"0") : n;
const capaHTML = p => `<div class="capa"><h3>${esc(p.capaTexto)}</h3><small>capa provisória</small></div>`;
const thumb = p => p.tipo === "reel" ? capaHTML(p) : `<img src="${esc(p.midia[0])}" alt="" loading="lazy">`;

const posts = entrega.posts;
const feed = posts.filter(p => p.tipo !== "stories");
const nPosts = feed.length;

$("#cliente").textContent = entrega.cliente;
$("#mesTag").textContent = entrega.mes;
$("#arroba").textContent = entrega.perfil;
$("#secao").textContent = "feed de " + entrega.mes.split(" ")[0];
const conta = t => posts.filter(p => p.tipo === t).length;
$("#contagem").innerHTML = [[nPosts,"posts"],[conta("carrossel"),"carrosséis"],[conta("reel"),"reels"],[conta("imagem"),"artes únicas"],[conta("stories"),"stories"]]
  .filter(([v]) => v).map(([v,l]) => `<span><b>${v}</b>${l}</span>`).join("");

$("#lista").innerHTML = posts.map((p,i) => `<li><button class="item" data-i="${i}" aria-label="${esc((typeof p.n==="number"?"post "+p.n:"stories")+", "+p.data+", "+p.rotulo)}">
  <span class="mini">${thumb(p)}</span>
  <span class="meta"><span class="linha1"><span class="num">${p.n}</span>${ico(p.tipo)}${esc(p.data)}</span><span class="rot">${esc(p.rotulo)}</span>${p.emProducao ? `<span class="pill prod">em produção</span>` : ""}</span>
  <span class="st" data-st="${p.id}" aria-hidden="true"></span>
</button></li>`).join("");

const stories = posts.filter(p => p.tipo === "stories");
$("#destaques").innerHTML = stories.map(p => `<button class="bolinha" data-i="${posts.indexOf(p)}" aria-label="abrir stories ${esc(p.data)}"><span class="anel"><img src="${esc(p.midia[0])}" alt=""></span>stories ${esc(p.data)}</button>`).join("");

$("#grade").innerHTML = feed.map(p => `<button class="cel" data-i="${posts.indexOf(p)}" aria-label="post ${p.n}, ${esc(p.data)}, ${esc(p.rotulo)}">
  ${p.tipo === "reel" ? capaHTML(p) : `<img src="${esc(p.midia[0])}" alt="${esc(p.rotulo)}" loading="lazy">`}
  <span class="pill tag-n">${esc(p.data)}</span><span class="tipo">${ico(p.tipo)}</span>${p.emProducao ? `<span class="pill prod cel-prod">em produção</span>` : ""}<span class="st-cel" data-stc="${p.id}" hidden></span><span class="ver">ver</span>
</button>`).join("");

/* visualizador */
const modal = $("#modal"), trilho = $("#trilho"), janela = $("#janela");
let atual = -1, slide = 0, total = 1, origem = null;

function render(){
  const p = posts[atual];
  janela.className = "janela " + (p.tipo === "reel" || p.tipo === "stories" ? "r916" : "r45");
  if (p.tipo === "reel") trilho.innerHTML = `<div class="slide">${capaHTML(p).replace("capa provisória","capa provisória · vídeo em produção")}</div>`;
  else trilho.innerHTML = p.midia.map((src,k) => `<div class="slide"><img src="${esc(src)}" alt="${esc(p.rotulo)}, ${k+1} de ${p.midia.length}" draggable="false"></div>`).join("");
  total = p.tipo === "reel" ? 1 : p.midia.length;
  slide = 0;
  $("#pontos").innerHTML = total > 1 ? Array.from({length:total},()=>"<i></i>").join("") : "";
  $("#mNum").textContent = typeof p.n === "number" ? pad(p.n) : "S";
  $("#mRot").textContent = p.rotulo;
  $("#mChips").innerHTML = `<span class="pill">${ico(p.tipo)}${nome[p.tipo]}</span><span class="pill">${esc(p.data)}</span>`;
  $("#mLeg").innerHTML = p.legenda ? destaca(p.legenda) : `<span class="vazio">${p.tipo === "stories" ? "stories não leva legenda." : "legenda em produção."}</span>`;
  $("#mAvisoProd").hidden = !p.emProducao;
  $("#mRotBox").hidden = !(p.roteiro || p.emProducao);
  $("#mRoteiro").textContent = p.roteiro || (p.emProducao ? "roteiro em produção." : "");
  pintaAprov();
  $("#postAnt").disabled = atual === 0;
  $("#postProx").disabled = atual === posts.length - 1;
  document.querySelectorAll(".item").forEach(b => b.classList.toggle("ativo", +b.dataset.i === atual));
  const ativo = document.querySelector(`.item[data-i="${atual}"]`);
  if (ativo) ativo.scrollIntoView({block:"nearest"});
  move();
}
function move(){
  trilho.style.transform = `translateX(${-slide*100}%)`;
  $("#ant").hidden = slide === 0 || total < 2;
  $("#prox").hidden = slide >= total - 1 || total < 2;
  $("#contador").hidden = total < 2;
  $("#contador").textContent = `${slide+1}/${total}`;
  document.querySelectorAll("#pontos i").forEach((d,k) => d.classList.toggle("on", k === slide));
}
function abrir(i, deQuem){
  if (atual === -1) origem = deQuem || document.activeElement;
  atual = i; render();
  modal.classList.add("aberto");
  document.body.style.overflow = "hidden";
  try { history.replaceState(null, "", "#" + posts[i].id); } catch(e) {}
  $("#fechar").focus({preventScroll:true});
  fecharMenu();
}
function fechar(){
  if (atual === -1) return;
  modal.classList.remove("aberto");
  document.body.style.overflow = "";
  document.querySelectorAll(".item").forEach(b => b.classList.remove("ativo"));
  atual = -1;
  try { history.replaceState(null, "", location.pathname + location.search); } catch(e) {}
  if (origem && origem.focus) origem.focus();
}
const ir = d => { const n = slide + d; if (n >= 0 && n < total){ slide = n; move(); } };

document.addEventListener("click", e => {
  const b = e.target.closest("[data-i]");
  if (b && !b.closest("#dlg")) abrir(+b.dataset.i, b);
});
$("#ant").onclick = () => ir(-1);
$("#prox").onclick = () => ir(1);
$("#fechar").onclick = fechar;
$("#postAnt").onclick = () => atual > 0 && abrir(atual - 1);
$("#postProx").onclick = () => atual < posts.length - 1 && abrir(atual + 1);
modal.addEventListener("click", e => { if (e.target === modal) fechar(); });

document.addEventListener("keydown", e => {
  if ($("#dlg").classList.contains("aberto")){ if (e.key === "Escape") fechaDlg(); return; }
  if (atual === -1) return;
  if (e.target.tagName === "TEXTAREA" && e.key !== "Escape" && e.key !== "Tab") return;
  if (e.key === "Escape") fechar();
  else if (e.key === "ArrowLeft") ir(-1);
  else if (e.key === "ArrowRight") ir(1);
  else if (e.key === "Tab"){
    const f = [...modal.querySelectorAll("button:not([disabled]):not([hidden]),textarea")].filter(x => x.offsetParent);
    if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0){ e.preventDefault(); f[f.length-1].focus(); }
    else if (!e.shiftKey && i === f.length-1){ e.preventDefault(); f[0].focus(); }
  }
});

/* arrasto: a imagem acompanha o dedo */
let x0 = 0, t0 = 0, dx = 0, arrastando = false;
janela.addEventListener("pointerdown", e => {
  if (total < 2 || e.target.closest("button")) return;
  arrastando = true; x0 = e.clientX; t0 = performance.now(); dx = 0;
  trilho.classList.add("arrasto"); janela.setPointerCapture(e.pointerId);
});
janela.addEventListener("pointermove", e => {
  if (!arrastando) return;
  dx = e.clientX - x0;
  const w = janela.clientWidth;
  let d = dx;
  if ((slide === 0 && d > 0) || (slide === total-1 && d < 0)) d *= .3;
  trilho.style.transform = `translateX(calc(${-slide*100}% + ${d}px))`;
});
const solta = () => {
  if (!arrastando) return;
  arrastando = false; trilho.classList.remove("arrasto");
  const w = janela.clientWidth, v = Math.abs(dx) / Math.max(1, performance.now() - t0);
  if (Math.abs(dx) > w * .2 || (v > .5 && Math.abs(dx) > 20)) ir(dx < 0 ? 1 : -1); else move();
};
janela.addEventListener("pointerup", solta);
janela.addEventListener("pointercancel", solta);

/* menu mobile */
const side = $("#side"), menuBtn = $("#menuBtn");
function fecharMenu(){ side.classList.remove("aberta"); menuBtn.setAttribute("aria-expanded","false"); }
menuBtn.onclick = e => { e.stopPropagation(); const a = side.classList.toggle("aberta"); menuBtn.setAttribute("aria-expanded", a); };
document.addEventListener("click", e => { if (side.classList.contains("aberta") && !side.contains(e.target) && e.target !== menuBtn) fecharMenu(); });

/* aprovação (Netlify): rascunho no navegador, finalização enviada pelo Netlify Forms, comprovante em PDF */
const CHAVE = "acohub-aprovacao-" + entrega.cliente.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-") + "-" + entrega.mes.replace(/\s+/g,"-");
const ler = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch(e){ return null; } };
const guardar = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const resp = ler(CHAVE) || {};
let rodadas = ler(CHAVE + "-finalizadas") || [];
let nomeSalvo = ler("acohub-aprovacao-nome") || "";
const fmtData = iso => { const d = new Date(iso); return d.toLocaleDateString("pt-BR") + " às " + d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}); };
const statusNome = {aprovado:"aprovado", alteracao:"alteração", producao:"ainda em produção"};
const salvaResp = () => guardar(CHAVE, resp);

function pintaStatus(){
  posts.forEach((p,i) => {
    const st = resp[p.id] && resp[p.id].status;
    const a = document.querySelector(`[data-st="${p.id}"]`);
    if (a){ a.className = "st" + (st ? " " + st : ""); a.innerHTML = st === "aprovado" ? ico("ok") : st === "alteracao" ? ico("lapis") : st === "producao" ? ico("relogio") : ""; }
    const c = document.querySelector(`[data-stc="${p.id}"]`);
    if (c){ c.hidden = !st; c.className = "st-cel" + (st ? " " + st : ""); c.textContent = st ? statusNome[st] : ""; }
    document.querySelectorAll(`.cel[data-i="${i}"], .item[data-i="${i}"] .mini`).forEach(el => { el.classList.toggle("s-aprovado", st === "aprovado"); el.classList.toggle("s-alteracao", st === "alteracao"); el.classList.toggle("s-producao", st === "producao"); });
  });
  const feitos = posts.filter(p => resp[p.id] && resp[p.id].status).length;
  const tudo = feitos === posts.length;
  $("#progTxt").textContent = `${feitos} de ${posts.length} revisados`;
  $("#progNum").textContent = `${feitos} de ${posts.length}`;
  $("#progBar").style.width = (feitos / posts.length * 100) + "%";
  $("#chamadaN").textContent = `${feitos}/${posts.length}`;
  $("#chamada").classList.toggle("feito", tudo);
  $("#chamadaT").textContent = tudo ? "tudo revisado!" : `${entrega.cliente.split(" ")[0]}, sua aprovação`;
  $("#chamadaP").textContent = tudo ? "Agora toque em finalizar para registrar a aprovação." : "Abra cada post e marque aprovado ou alteração. No fim, toque em finalizar.";
  $("#comecar").textContent = feitos ? "continuar aprovando" : "começar a aprovar";
  $("#comecar").hidden = tudo;
  document.querySelectorAll("[data-fin]").forEach(b => b.disabled = false);
}

function pintaAprov(){
  if (atual === -1) return;
  const p = posts[atual], r = resp[p.id] || {};
  $("#aprov").classList.toggle("s-aprovado", r.status === "aprovado");
  document.querySelectorAll(".opc").forEach(b => { b.setAttribute("aria-pressed", r.status === b.dataset.s); b.disabled = false; });
  $('.opc[data-s="producao"]').hidden = !p.emProducao;
  $("#ajusteBox").hidden = !(r.status === "alteracao" || r.status === "producao");
  $("#ajusteT").textContent = r.status === "producao" ? "quer ajustar algo neste post? (opcional)" : "o que precisa mudar?";
  const ta = $("#ajuste"); if (document.activeElement !== ta) ta.value = r.texto || "";
  ta.disabled = false;
  $("#salvo").textContent = "";
  $("#aprovAviso").hidden = true;
}

document.querySelectorAll(".opc").forEach(b => b.addEventListener("click", () => {
  if (atual === -1) return;
  const id = posts[atual].id;
  const r = resp[id] = Object.assign({}, resp[id], {status: b.dataset.s, em: new Date().toISOString()});
  if (r.status === "aprovado") r.texto = "";
  salvaResp(); pintaStatus(); pintaAprov();
  if (r.status === "alteracao") setTimeout(() => $("#ajuste").focus(), 30);
}));
$("#comecar").addEventListener("click", e => {
  const i = posts.findIndex(p => !resp[p.id] || !resp[p.id].status);
  abrir(i > -1 ? i : 0, e.currentTarget);
});
let tempo = null;
$("#ajuste").addEventListener("input", () => {
  if (atual === -1) return;
  const id = posts[atual].id;
  resp[id] = Object.assign({}, resp[id], {texto: $("#ajuste").value});
  $("#salvo").textContent = "salvando…";
  clearTimeout(tempo);
  tempo = setTimeout(() => { salvaResp(); $("#salvo").textContent = "salvo neste aparelho"; }, 500);
});

/* diálogo */
let focoAntes = null;
function abreDlg(html){
  focoAntes = document.activeElement;
  $("#dlgCaixa").innerHTML = html;
  $("#dlg").classList.add("aberto");
  const f = $("#dlgCaixa").querySelector("input,button"); if (f) f.focus();
}
function fechaDlg(){ $("#dlg").classList.remove("aberto"); if (focoAntes && focoAntes.focus) focoAntes.focus(); }
$("#dlg").addEventListener("click", e => {
  if (e.target.id === "dlg" || e.target.closest("[data-fecha]")) fechaDlg();
  const ir = e.target.closest("[data-ir]");
  if (ir){ fechaDlg(); fechar(); abrir(+ir.dataset.ir); }
  if (e.target.closest("[data-confirma]")) finaliza();
  const pdf = e.target.closest("[data-pdf]");
  if (pdf) baixa(pdf.dataset.pdf);
});

document.querySelectorAll("[data-fin]").forEach(b => b.addEventListener("click", () => {
  const falta = posts.filter(p => !resp[p.id] || !resp[p.id].status);
  const semTexto = posts.filter(p => resp[p.id] && resp[p.id].status === "alteracao" && !(resp[p.id].texto || "").trim());
  if (falta.length || semTexto.length){
    const li = (arr, motivo) => arr.map(p => `<li><button data-ir="${posts.indexOf(p)}">${esc((typeof p.n === "number" ? pad(p.n) : "S") + " · " + p.data + " · " + p.rotulo)}</button> ${motivo}</li>`).join("");
    abreDlg(`<h2 id="dlgT">quase lá</h2><p>Antes de finalizar, falta:</p><ul>${li(falta,"sem resposta")}${li(semTexto,"marcado como alteração, sem o texto do ajuste")}</ul><div class="dlg-botoes"><button class="botao claro" data-fecha>voltar</button></div>`);
    return;
  }
  const alt = posts.filter(p => resp[p.id].status === "alteracao").length, prod = posts.filter(p => resp[p.id].status === "producao").length;
  abreDlg(`<h2 id="dlgT">finalizar aprovação?</h2><p>${posts.length - alt - prod} aprovados e ${alt} com alteração${prod ? ` · ${prod} ainda em produção` : ""}.</p>
    <label class="ajuste"><span>seu nome</span><input id="nomeFin" type="text" autocomplete="name" value="${esc(nomeSalvo)}" placeholder="Seu nome completo"></label>
    <p class="aviso" id="nomeAviso" hidden>Escreva o seu nome para registrar a aprovação.</p>
    <p>A aprovação é enviada para a Joana com data e hora, e você baixa o comprovante. Se depois precisar mudar algo, é só finalizar de novo.</p>
    <div class="dlg-botoes"><button class="botao" data-confirma>finalizar</button><button class="botao claro" data-fecha>voltar</button></div>`);
}));

const prodN = r => (r.itens || []).filter(i => i.status === "producao").length;
const resumoTexto = r => [
  `Aprovação ${r.cliente} · ${r.mes}`,
  `Finalizado em ${fmtData(r.em)} por ${r.nome}`,
  `${r.aprovados} aprovados · ${r.alteracoes} com alteração` + (prodN(r) ? ` · ${prodN(r)} ainda em produção` : ""), ""
].concat(r.itens.map(i => `${typeof i.n === "number" ? String(i.n).padStart(2,"0") : "S"} · ${i.data} · ${i.rotulo}: ${i.status === "aprovado" ? "aprovado" : i.status === "producao" ? "AINDA EM PRODUÇÃO" : "ALTERAÇÃO"}${i.texto ? "\n   " + i.texto : ""}`)).join("\n");

async function finaliza(){
  const nomeEl = $("#nomeFin"), nm = (nomeEl && nomeEl.value || "").trim();
  if (!nm){ $("#nomeAviso").hidden = false; nomeEl.focus(); return; }
  nomeSalvo = nm; guardar("acohub-aprovacao-nome", nm);
  const btn = $("#dlgCaixa [data-confirma]"); btn.disabled = true; btn.textContent = "enviando…";
  const itens = posts.map(p => ({n: p.n, data: p.data, tipo: p.tipo, rotulo: p.rotulo, status: resp[p.id].status, texto: resp[p.id].texto || ""}));
  const r = {id: "r" + Date.now(), em: new Date().toISOString(), nome: nm, cliente: entrega.cliente, mes: entrega.mes,
    aprovados: itens.filter(i => i.status === "aprovado").length, alteracoes: itens.filter(i => i.status === "alteracao").length, itens};
  let ok = false;
  try {
    const V = "10.12.2";
    const {initializeApp, getApps} = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const {getFirestore, collection, addDoc, serverTimestamp} = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const app = getApps()[0] || initializeApp(FIREBASE);
    await addDoc(collection(getFirestore(app), "aprovacoes"), {
      cliente: r.cliente, slug: entrega.slug, mes: r.mes, mesId: entrega.mesId, nome: r.nome,
      aprovados: r.aprovados, alteracoes: r.alteracoes, itens: r.itens, resumo: resumoTexto(r),
      registro: r.id, finalizadoLocal: r.em, criadoEm: serverTimestamp()
    });
    ok = true;
  } catch(e){ console.error(e); }
  if (ok && AVISO_EMAIL){
    try {
      const dadosAviso = JSON.stringify({cliente: r.cliente, mes: r.mes, nome: r.nome, aprovados: r.aprovados, alteracoes: r.alteracoes, resumo: resumoTexto(r).slice(0, 5000), link: location.href});
      fetch(AVISO_EMAIL + "?d=" + encodeURIComponent(dadosAviso), {method: "GET", mode: "no-cors", cache: "no-store"});
    } catch(e){}
  }
  if (!ok){
    btn.disabled = false; btn.textContent = "tentar de novo";
    $("#nomeAviso").hidden = false; $("#nomeAviso").textContent = "Não conseguimos enviar agora. Confira a internet e tente de novo. Suas respostas continuam salvas.";
    return;
  }
  rodadas.unshift(r); guardar(CHAVE + "-finalizadas", rodadas); pintaHistorico();
  abreDlg(`<h2 id="dlgT">prontinho!</h2><p>Sua aprovação foi enviada em ${esc(fmtData(r.em))}.</p><p class="destaque-aviso">Agora avisa a Joana que você finalizou as alterações.</p><div class="dlg-botoes"><button class="botao" data-pdf="${r.id}">${ico("baixar")}baixar comprovante</button><button class="botao claro" data-fecha>fechar</button></div>`);
}

function pintaHistorico(){
  const ul = $("#historico");
  if (!rodadas.length){ ul.innerHTML = `<li><span class="vazio">Nenhuma aprovação finalizada neste aparelho ainda.</span></li>`; return; }
  ul.innerHTML = rodadas.map(r => `<li><div><div class="q">${esc(fmtData(r.em))} · ${esc(r.nome)}</div><div class="d">${Number(r.aprovados)||0} aprovados · ${Number(r.alteracoes)||0} com alteração</div></div><button class="botao claro" data-pdf="${esc(r.id)}">${ico("baixar")}baixar comprovante</button></li>`).join("");
}
$("#historico").addEventListener("click", e => { const b = e.target.closest("[data-pdf]"); if (b) baixa(b.dataset.pdf); });

function baixa(rid){
  const r = rodadas.find(x => x.id === rid); if (!r) return;
  const d = new Date(r.em), stamp = d.toISOString().slice(0,10) + "_" + d.toTimeString().slice(0,5).replace(":","");
  const base = `aprovacao_${r.cliente.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-")}_${r.mes.replace(/\s+/g,"-")}_${stamp}`;
  let blob, nomeArq;
  if (window.jspdf && window.jspdf.jsPDF){
    const doc = new window.jspdf.jsPDF({unit:"mm", format:"a4"});
    const M = 20, W = 170; let y = 22;
    const linha = (t, tam, peso, cor) => { doc.setFont("helvetica", peso || "normal"); doc.setFontSize(tam); doc.setTextColor(...(cor || [0,0,0]));
      doc.splitTextToSize(String(t), W).forEach(l => { if (y > 280){ doc.addPage(); y = 22; } doc.text(l, M, y); y += tam * .45; }); };
    linha(`${MARCA.alt} · comprovante de aprovação`, 9, "normal", [92,90,86]); y += 3;
    linha(`${r.cliente} · ${r.mes}`, 20, "bold"); y += 2;
    linha(`Finalizado em ${fmtData(r.em)}`, 11);
    linha(`Por ${r.nome}`, 11);
    linha(`${r.aprovados} aprovados · ${r.alteracoes} com alteração` + (prodN(r) ? ` · ${prodN(r)} ainda em produção` : ""), 11); y += 4;
    doc.setDrawColor(0); doc.line(M, y, M + W, y); y += 8;
    r.itens.forEach(i => {
      if (y > 262){ doc.addPage(); y = 22; }
      linha(`${typeof i.n === "number" ? String(i.n).padStart(2,"0") : "S"} · ${i.data} · ${nome[i.tipo] || i.tipo} · ${i.rotulo}`, 12, "bold");
      linha(i.status === "aprovado" ? "Aprovado" : i.status === "producao" ? "Ainda em produção" : "Alteração solicitada", 11, "normal", i.status === "aprovado" ? [30,127,70] : i.status === "producao" ? [80,86,105] : [200,40,20]);
      if (i.texto) linha(i.texto, 11, "normal", [40,40,40]);
      y += 4;
    });
    y += 4; linha(`Registro ${r.id}. Uma cópia desta aprovação foi registrada no sistema do ${MARCA.nome} no momento da finalização.`, 9, "normal", [92,90,86]);
    blob = doc.output("blob"); nomeArq = base + ".pdf";
  } else { blob = new Blob([resumoTexto(r)], {type:"text/plain;charset=utf-8"}); nomeArq = base + ".txt"; }
  const url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url; a.download = nomeArq; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

pintaStatus(); pintaHistorico();

/* deep link */
const porHash = () => { const i = posts.findIndex(p => "#" + p.id === location.hash); if (i > -1) abrir(i); };
window.addEventListener("hashchange", porHash);
porHash();

}
