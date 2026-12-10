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
  <symbol id="i-cadeado" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></symbol>
  <symbol id="i-clipe" viewBox="0 0 24 24"><path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/></symbol>
  <symbol id="i-copiar" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12"/><path d="M4 16V4h12"/></symbol>
  <symbol id="i-msg" viewBox="0 0 24 24"><path d="M4 20l1.5-4A8 8 0 1 1 9 19.5z"/></symbol>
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
      <p class="prazo" id="prazo" hidden></p>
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
      <div class="filtro" id="filtro" role="group" aria-label="filtrar posts" hidden></div>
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
          <button class="ver-ant" id="verAnt" hidden></button>
        </div>
        <button class="fechar" id="fechar" aria-label="fechar"><svg class="ico"><use href="#i-x"/></svg></button>
      </div>
      <div class="legenda"><p class="aviso-versao" id="mAvisoVer" hidden></p><p class="aviso-prod" id="mAvisoProd" hidden>este vídeo ainda está em produção, mas precisa da sua revisão. confira a capa, o roteiro e a legenda e responda abaixo, mesmo que o vídeo não esteja pronto.</p><div class="roteiro" id="mRotBox" hidden><h4>roteiro</h4><p id="mRoteiro"></p></div><h4>legenda</h4><p id="mLeg"></p>
      </div>
      <div class="aprov travado" id="travado" hidden>
        <h4><svg class="ico"><use href="#i-cadeado"/></svg>post aprovado</h4>
        <p class="sub" id="travadoTxt"></p>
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
        <div class="anexos">
          <label class="anexar"><svg class="ico"><use href="#i-clipe"/></svg><span>anexar imagens (opcional)</span><input type="file" id="anexoIn" accept="image/*" multiple></label>
          <div class="anexo-lista" id="anexoLista"></div>
        </div>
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
const numTxt = p => typeof p.n === "number" ? pad(p.n) : String(p.n == null ? "S" : p.n);
const dataBR = iso => { const [a,m,d] = String(iso).split("-").map(Number); return a && m && d ? new Date(a, m-1, d) : null; };
const ddmm = d => d ? String(d.getDate()).padStart(2,"0") + "/" + String(d.getMonth()+1).padStart(2,"0") : "";

/* estados de cada post (definidos pelo time no dados.js): novo, aprovado (travado), ajustado */
const estadoDe = p => p.estado || "novo";
const rodadaDe = p => Number(p.rodada) || 1;
const publicado = p => estadoDe(p) === "publicado";
const travado = p => estadoDe(p) === "aprovado" || publicado(p);
const anteriorDe = p => (p.historico && p.historico.length) ? p.historico[p.historico.length - 1] : null;

/* capa dos reels: imagem enviada pelo time ou capa provisória em CSS */
const capaHTML = (p, extra) => `<div class="capa"><h3>${esc(p.capaTexto || p.rotulo || "")}</h3><small>${extra || "capa provisória"}</small></div>`;
const capaReel = (p, extra) => p.capa ? `<img src="${esc(p.capa)}" alt="" loading="lazy">` : capaHTML(p, extra);
const semArte = p => !(p.midia && p.midia.length);
const rotuloProd = p => p.tipo === "stories" ? "stories em produção" : p.tipo === "reel" ? "capa provisória" : "arte em produção";
const thumb = p => p.tipo === "reel" ? capaReel(p) : semArte(p) ? capaHTML(p, rotuloProd(p)) : `<img src="${esc(p.midia[0])}" alt="" loading="lazy">`;
/* tags de projeto (ex.: máquina comercial), com a cor de cada um definida em "tags" no dados.js */
const TAGS = entrega.tags || {};
const tagHTML = (p, cls) => p.tag ? `<span class="pill tag-proj ${cls || ""}" style="--tag:${esc((TAGS[p.tag] || {}).cor || "#000")};--tag-txt:${esc((TAGS[p.tag] || {}).texto || "#fff")}">${esc(p.tag)}</span>` : "";
const foraTxt = p => p.fora ? `<span class="pill fora-p">${esc(p.fora)}</span>` : "";

const posts = entrega.posts;
const feed = posts.filter(p => p.tipo !== "stories" && !p.fora);
const fora = posts.filter(p => p.fora);
const nPosts = feed.length;
const temAjustado = posts.some(p => estadoDe(p) === "ajustado");
const rodadaAtual = Math.max(1, ...posts.filter(p => !travado(p)).map(rodadaDe));

$("#cliente").textContent = entrega.cliente;
$("#mesTag").textContent = entrega.mes;
$("#arroba").textContent = entrega.perfil;
$("#secao").textContent = "feed de " + entrega.mes.split(" ")[0];
const conta = t => posts.filter(p => p.tipo === t).length;
$("#contagem").innerHTML = [[nPosts,"posts"],[conta("carrossel"),"carrosséis"],[conta("reel"),"reels"],[conta("imagem"),"artes únicas"],[conta("stories"),"stories"]]
  .filter(([v]) => v).map(([v,l]) => `<span><b>${v}</b>${l}</span>`).join("");

/* data de envio e prazo de resposta (envio + 5 dias, ou "prazo" no dados.js) */
const envio = dataBR(entrega.envio);
if (envio){
  const prazo = dataBR(entrega.prazo) || new Date(envio.getFullYear(), envio.getMonth(), envio.getDate() + 5);
  $("#prazo").innerHTML = `${rodadaAtual > 1 ? "ajustes · " : ""}enviado em ${ddmm(envio)} · <b>responda até ${ddmm(prazo)}</b>`;
  $("#prazo").hidden = false;
}

/* selo de cada post na grade e na lista */
const seloTxt = p => publicado(p) ? "publicado" : travado(p) ? "aprovado" : estadoDe(p) === "ajustado" ? `ajustado · rodada ${rodadaDe(p)}` : "aguardando você";

$("#lista").innerHTML = posts.map((p,i) => `<li data-li="${i}"><button class="item" data-i="${i}" aria-label="${esc((p.tipo!=="stories"?"post "+p.n:"stories")+", "+p.data+", "+p.rotulo+", "+seloTxt(p))}">
  <span class="mini">${thumb(p)}</span>
  <span class="meta"><span class="linha1"><span class="num">${esc(p.n)}</span>${ico(p.tipo)}${esc(p.data)}</span><span class="rot">${esc(p.rotulo)}</span>${tagHTML(p, "mini-tag")}${foraTxt(p)}${p.emProducao ? `<span class="pill prod">em produção</span>` : ""}${travado(p) ? `<span class="pill selo trav">${ico("cadeado")}${seloTxt(p)}</span>` : estadoDe(p) === "ajustado" ? `<span class="pill selo">ajustado · rodada ${rodadaDe(p)}</span>` : ""}</span>
  <span class="st" data-st="${p.id}" aria-hidden="true"></span>
</button></li>`).join("");

const stories = posts.filter(p => p.tipo === "stories" && !p.fora);
$("#destaques").innerHTML = stories.map(p => `<button class="bolinha" data-i="${posts.indexOf(p)}" aria-label="abrir stories ${esc(p.data)}"><span class="anel"${p.tag ? ` style="border-color:${esc((TAGS[p.tag] || {}).cor || "")}"` : ""}>${semArte(p) ? `<span class="anel-txt">${esc(p.rotulo)}</span>` : `<img src="${esc(p.midia[0])}" alt="">`}</span>stories ${esc(p.data)}</button>`).join("");

const celHTML = p => `<button class="cel" data-i="${posts.indexOf(p)}" aria-label="post ${esc(p.n)}, ${esc(p.data)}, ${esc(p.rotulo)}, ${esc(seloTxt(p))}">
  ${p.tipo === "reel" ? capaReel(p) : semArte(p) ? capaHTML(p, rotuloProd(p)) : `<img src="${esc(p.midia[0])}" alt="${esc(p.rotulo)}" loading="lazy">`}
  <span class="cel-tags"><span class="pill tag-n">${esc(p.data)}</span>${tagHTML(p)}${p.emProducao ? `<span class="pill prod">em produção</span>` : ""}</span><span class="tipo">${ico(p.tipo)}</span><span class="st-cel" data-stc="${p.id}" hidden></span><span class="ver">ver</span>
</button>`;
$("#grade").innerHTML = feed.map(celHTML).join("");
/* peças fora do feed do Instagram (LinkedIn, anúncio) */
if (fora.length){
  $("#grade").insertAdjacentHTML("afterend", `<section class="fora-sec"><h2 class="secao-p">fora do feed</h2><p class="respiro">linkedin e anúncios. não aparecem no perfil do instagram.</p><div class="grade fora-grade">${fora.map(p => celHTML(p).replace('<span class="tipo">', `<span class="pill fora-p cel-fora">${esc(p.fora)}</span><span class="tipo">`)).join("")}</div></section>`);
}

/* filtro "só o que mudou" (a partir da segunda rodada) */
let filtro = "todos";
const nomesTag = [...new Set(posts.map(p => p.tag).filter(Boolean))];
const opcoesFiltro = [["todos","todos"]].concat(temAjustado ? [["mudou","só o que mudou"]] : [], nomesTag.map(t => ["tag:" + t, t]));
$("#filtro").innerHTML = opcoesFiltro.map(([v,l]) => `<button data-f="${esc(v)}" aria-pressed="${v === "todos"}"${v.startsWith("tag:") ? ` class="f-tag" style="--tag:${esc((TAGS[l] || {}).cor || "#000")};--tag-txt:${esc((TAGS[l] || {}).texto || "#fff")}"` : ""}>${esc(l)}</button>`).join("");
$("#filtro").hidden = opcoesFiltro.length < 2;
const passaFiltro = p => filtro === "todos" ? true : filtro === "mudou" ? estadoDe(p) === "ajustado" : filtro.startsWith("tag:") ? p.tag === filtro.slice(4) : true;
function aplicaFiltro(){
  posts.forEach((p,i) => {
    const some = !passaFiltro(p);
    document.querySelectorAll(`.cel[data-i="${i}"], .bolinha[data-i="${i}"], li[data-li="${i}"]`).forEach(el => el.hidden = some);
  });
  document.querySelectorAll("#filtro button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === filtro));
  const sec = document.querySelector(".fora-sec");
  if (sec) sec.hidden = !fora.some(passaFiltro);
}
$("#filtro").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b){ filtro = b.dataset.f; aplicaFiltro(); } });
const visiveis = () => posts.map((p,i) => i).filter(i => passaFiltro(posts[i]));

/* visualizador */
const modal = $("#modal"), trilho = $("#trilho"), janela = $("#janela");
let atual = -1, slide = 0, total = 1, origem = null, verAnt = false;

/* versão mostrada: a atual ou a anterior guardada no historico */
const vista = p => verAnt && anteriorDe(p) ? Object.assign({}, p, anteriorDe(p)) : p;

function slideReel(v){
  if (v.video) return `<div class="slide reel-v">${v.capa ? `<img src="${esc(v.capa)}" alt="${esc(v.rotulo)}, capa" draggable="false">` : capaHTML(v, "capa provisória")}<button class="play" data-play aria-label="tocar o vídeo">${ico("play")}</button></div>`;
  if (v.capa) return `<div class="slide"><img src="${esc(v.capa)}" alt="${esc(v.rotulo)}, capa" draggable="false">${v.emProducao ? `<span class="pill prod prod-v">vídeo em produção</span>` : ""}</div>`;
  return `<div class="slide">${capaHTML(v, v.emProducao ? "capa provisória · vídeo em produção" : "capa provisória")}</div>`;
}
function paraVideo(){ trilho.querySelectorAll("video").forEach(x => { try { x.pause(); } catch(e){} }); }

function render(){
  const p = posts[atual], v = vista(p), ant = anteriorDe(p);
  paraVideo();
  janela.className = "janela " + (p.tipo === "reel" || p.tipo === "stories" ? "r916" : "r45");
  if (p.tipo === "reel") trilho.innerHTML = slideReel(v);
  else if (semArte(v)) trilho.innerHTML = `<div class="slide">${capaHTML(v, rotuloProd(v))}</div>`;
  else trilho.innerHTML = v.midia.map((src,k) => `<div class="slide"><img src="${esc(src)}" alt="${esc(p.rotulo)}, ${k+1} de ${v.midia.length}" draggable="false"></div>`).join("");
  total = p.tipo === "reel" || semArte(v) ? 1 : v.midia.length;
  slide = 0;
  $("#pontos").innerHTML = total > 1 ? Array.from({length:total},()=>"<i></i>").join("") : "";
  $("#mNum").textContent = numTxt(p);
  $("#mRot").textContent = p.rotulo;
  $("#mChips").innerHTML = `<span class="pill">${ico(p.tipo)}${nome[p.tipo]}</span><span class="pill">${esc(p.data)}</span>${tagHTML(p)}${foraTxt(p)}`
    + (travado(p) ? `<span class="pill selo trav">${ico("cadeado")}${seloTxt(p)}</span>` : estadoDe(p) === "ajustado" ? `<span class="pill selo">ajustado · rodada ${rodadaDe(p)}</span>` : "");
  $("#verAnt").hidden = !(ant && estadoDe(p) === "ajustado");
  $("#verAnt").textContent = verAnt ? "voltar para a versão nova" : "ver versão anterior";
  $("#mAvisoVer").hidden = !verAnt;
  $("#mAvisoVer").textContent = verAnt && ant ? `você está vendo a versão anterior${ant.rodada ? " (rodada " + ant.rodada + ")" : ""}${ant.data ? ", de " + ddmm(dataBR(ant.data)) : ""}. responda sobre a versão nova.` : "";
  $("#mLeg").innerHTML = v.legenda ? destaca(v.legenda) : `<span class="vazio">${p.tipo === "stories" ? "stories não leva legenda." : "legenda em produção."}</span>`;
  $("#mAvisoProd").hidden = !(p.emProducao && !v.video);
  $("#mAvisoProd").textContent = p.tipo === "reel" ? "este vídeo ainda está em produção, mas precisa da sua revisão. confira a capa, o roteiro e a legenda e responda abaixo, mesmo que o vídeo não esteja pronto." : "esta peça ainda está em produção, mas precisa da sua revisão. confira a ideia e o texto e responda abaixo, mesmo que a arte não esteja pronta.";
  $("#mRotBox h4").textContent = v.roteiroTitulo || "roteiro";
  $("#mRotBox").hidden = !(v.roteiro || p.emProducao);
  $("#mRoteiro").textContent = v.roteiro || (p.emProducao ? "roteiro em produção." : "");
  pintaAprov();
  const vis = visiveis(), pos = vis.indexOf(atual);
  $("#postAnt").disabled = pos <= 0;
  $("#postProx").disabled = pos === -1 || pos >= vis.length - 1;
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
  if (i !== atual) verAnt = false;
  atual = i; render();
  modal.classList.add("aberto");
  document.body.style.overflow = "hidden";
  try { history.replaceState(null, "", "#" + posts[i].id); } catch(e) {}
  $("#fechar").focus({preventScroll:true});
  fecharMenu();
}
function fechar(){
  if (atual === -1) return;
  paraVideo();
  modal.classList.remove("aberto");
  document.body.style.overflow = "";
  document.querySelectorAll(".item").forEach(b => b.classList.remove("ativo"));
  atual = -1; verAnt = false;
  try { history.replaceState(null, "", location.pathname + location.search); } catch(e) {}
  if (origem && origem.focus) origem.focus();
}
const ir = d => { const n = slide + d; if (n >= 0 && n < total){ slide = n; move(); } };

document.addEventListener("click", e => {
  const b = e.target.closest("[data-i]");
  if (b && !b.closest("#dlg")) abrir(+b.dataset.i, b);
});
trilho.addEventListener("click", e => {
  if (!e.target.closest("[data-play]") || atual === -1) return;
  const v = vista(posts[atual]), box = trilho.querySelector(".reel-v");
  box.innerHTML = `<video src="${esc(v.video)}" ${v.capa ? `poster="${esc(v.capa)}"` : ""} controls playsinline autoplay></video>`;
  const vid = box.querySelector("video"); vid.focus(); const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {});
});
$("#verAnt").onclick = () => { verAnt = !verAnt; render(); $("#verAnt").focus(); };
$("#ant").onclick = () => ir(-1);
$("#prox").onclick = () => ir(1);
$("#fechar").onclick = fechar;
const passo = d => { const vis = visiveis(), pos = vis.indexOf(atual), n = vis[pos + d]; if (n !== undefined) abrir(n); };
$("#postAnt").onclick = () => passo(-1);
$("#postProx").onclick = () => passo(1);
modal.addEventListener("click", e => { if (e.target === modal) fechar(); });

document.addEventListener("keydown", e => {
  if ($("#dlg").classList.contains("aberto")){ if (e.key === "Escape") fechaDlg(); return; }
  if (atual === -1) return;
  if ((e.target.tagName === "TEXTAREA" || e.target.tagName === "VIDEO") && e.key !== "Escape" && e.key !== "Tab") return;
  if (e.key === "Escape") fechar();
  else if (e.key === "ArrowLeft") ir(-1);
  else if (e.key === "ArrowRight") ir(1);
  else if (e.key === "Tab"){
    const f = [...modal.querySelectorAll("button:not([disabled]):not([hidden]),textarea,input,video")].filter(x => x.offsetParent);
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

/* aprovação: rascunho no navegador, finalização gravada no Firestore, comprovante em PDF.
   Cada resposta guarda a rodada do post: quando o time devolve um ajuste (rodada nova), a resposta antiga deixa de valer. */
const CHAVE = "acohub-aprovacao-" + entrega.cliente.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-") + "-" + entrega.mes.replace(/\s+/g,"-");
const ler = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch(e){ return null; } };
const guardar = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const resp = ler(CHAVE) || {};
let rodadas = ler(CHAVE + "-finalizadas") || [];
let nomeSalvo = ler("acohub-aprovacao-nome") || "";
const fmtData = iso => { const d = new Date(iso); return d.toLocaleDateString("pt-BR") + " às " + d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}); };
const statusNome = {aprovado:"aprovado", alteracao:"alteração", producao:"ainda em produção"};
const marcaNome = {referencia:"referência", trocar:"trocar a foto"};
const salvaResp = () => guardar(CHAVE, resp);
const pendentes = posts.filter(p => !travado(p));
/* resposta válida só se for da rodada atual do post */
const respDe = p => { const r = resp[p.id]; return r && (Number(r.rodada) || 1) === rodadaDe(p) ? r : null; };
const statusDe = p => { const r = respDe(p); return r && r.status || ""; };
const garante = p => { if (!respDe(p)) resp[p.id] = {rodada: rodadaDe(p)}; return resp[p.id]; };

/* imagens que o cliente anexa: comprimidas e guardadas no aparelho (IndexedDB) até ele enviar */
const memoria = {};
const banco = (() => { let dbp = null; const abre = () => dbp || (dbp = new Promise((ok, no) => { const q = indexedDB.open("acohub-entregas", 1); q.onupgradeneeded = () => q.result.createObjectStore("imagens"); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }));
  const tx = async (modo, fn) => { const db = await abre(); return new Promise((ok, no) => { const t = db.transaction("imagens", modo), q = fn(t.objectStore("imagens")); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); };
  return { put: (k,v) => tx("readwrite", s => s.put(v,k)), get: k => tx("readonly", s => s.get(k)), del: k => tx("readwrite", s => s.delete(k)) }; })();
const chaveImg = id => CHAVE + "|" + id;
const pegaImg = async id => { if (memoria[id]) return memoria[id]; try { const b = await banco.get(chaveImg(id)); if (b) memoria[id] = b; return b || null; } catch(e){ return null; } };
const urls = {};
const urlImg = async id => { if (urls[id]) return urls[id]; const b = await pegaImg(id); return b ? (urls[id] = URL.createObjectURL(b)) : ""; };
async function comprime(file){
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise(ok => c.toBlob(b => ok(b || file), "image/jpeg", .85));
  } catch(e){ return file; }
}
const imgsDe = p => (respDe(p) && respDe(p).imagens) || [];
const MESES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const mesArq = (() => { const [a,m] = String(entrega.mesId || "").split("-").map(Number); return a && m ? MESES[m-1] + "-" + a : String(entrega.mes).replace(/\s+/g,"-"); })();
const anexoNome = (p, img, k) => `post${numTxt(p)}_${img.marca === "trocar" ? "trocar-a-foto" : "referencia"}_${k+1}`;
const nomeArqImg = (p, img, k) => `${entrega.slug || "cliente"}_${mesArq}_${anexoNome(p, img, k)}.jpg`;
const LIMITE_IMG = 10;
const totalImgs = () => pendentes.reduce((s,p) => s + imgsDe(p).length, 0);

async function pintaAnexos(){
  if (atual === -1) return;
  const p = posts[atual], lista = imgsDe(p), alvo = atual;
  const html = await Promise.all(lista.map(async (img, k) => `<div class="anexo">
    <img src="${esc(await urlImg(img.id))}" alt="imagem ${k+1} anexada">
    <div class="anexo-m">${["referencia","trocar"].map(m => `<button data-marca="${m}" data-img="${esc(img.id)}" aria-pressed="${img.marca === m}">${marcaNome[m]}</button>`).join("")}</div>
    <button class="anexo-x" data-tira="${esc(img.id)}" aria-label="remover imagem ${k+1}">${ico("x")}</button></div>`));
  if (alvo === atual){ $("#anexoLista").innerHTML = html.join(""); $(".info").classList.toggle("com-anexo", lista.length > 0); }
}
$("#anexoIn").addEventListener("change", async e => {
  if (atual === -1) return;
  const p = posts[atual], todos = [...e.target.files].filter(f => f.type.startsWith("image/"));
  e.target.value = "";
  const cabe = Math.max(0, LIMITE_IMG - totalImgs()), arqs = todos.slice(0, cabe);
  if (todos.length > cabe){ $("#aprovAviso").hidden = false; $("#aprovAviso").textContent = `Dá para anexar até ${LIMITE_IMG} imagens por aprovação. Mande as outras no grupo do WhatsApp, citando o número do post (${numTxt(p)}).`; }
  if (!arqs.length) return;
  $("#salvo").textContent = "guardando as imagens…";
  const r = garante(p); r.imagens = r.imagens || [];
  for (const f of arqs){
    const blob = await comprime(f), id = p.id + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    memoria[id] = blob;
    try { await banco.put(chaveImg(id), blob); } catch(err){}
    r.imagens.push({id, nome: f.name, marca: "referencia"});
  }
  salvaResp(); pintaAnexos(); pintaStatus();
  $("#salvo").textContent = "imagens guardadas neste aparelho";
});
$("#anexoLista").addEventListener("click", async e => {
  if (atual === -1) return;
  const p = posts[atual], r = respDe(p); if (!r || !r.imagens) return;
  const m = e.target.closest("[data-marca]"), x = e.target.closest("[data-tira]");
  if (m){ const img = r.imagens.find(i => i.id === m.dataset.img); if (img){ img.marca = m.dataset.marca; salvaResp(); pintaAnexos(); } }
  if (x){ const id = x.dataset.tira; r.imagens = r.imagens.filter(i => i.id !== id); salvaResp(); try { await banco.del(chaveImg(id)); } catch(err){} delete memoria[id]; pintaAnexos(); }
});

function pintaStatus(){
  posts.forEach((p,i) => {
    const st = travado(p) ? "aprovado" : statusDe(p);
    const a = document.querySelector(`[data-st="${p.id}"]`);
    if (a){ a.className = "st" + (st ? " " + st : "") + (travado(p) ? " trav" : ""); a.innerHTML = travado(p) ? ico("cadeado") : st === "aprovado" ? ico("ok") : st === "alteracao" ? ico("lapis") : st === "producao" ? ico("relogio") : ""; }
    const c = document.querySelector(`[data-stc="${p.id}"]`);
    if (c){
      c.hidden = false;
      c.className = "st-cel" + (travado(p) ? " aprovado trav" : st ? " " + st : " espera");
      c.innerHTML = travado(p) ? ico("cadeado") + seloTxt(p) : st ? statusNome[st] : esc(seloTxt(p));
    }
    document.querySelectorAll(`.cel[data-i="${i}"], .item[data-i="${i}"] .mini`).forEach(el => { el.classList.toggle("s-aprovado", st === "aprovado"); el.classList.toggle("s-alteracao", st === "alteracao"); el.classList.toggle("s-producao", st === "producao"); });
  });
  const nP = pendentes.length, feitos = pendentes.filter(p => statusDe(p)).length;
  const tudo = feitos === nP, nada = nP === 0;
  $("#progTxt").textContent = nada ? "tudo aprovado" : `${feitos} de ${nP} revisados`;
  $("#progNum").textContent = `${feitos} de ${nP}`;
  $("#progBar").style.width = (nada ? 100 : feitos / nP * 100) + "%";
  $("#chamadaN").textContent = nada ? "" : `${feitos}/${nP}`;
  $("#chamada").classList.toggle("feito", tudo);
  const primeiro = entrega.cliente.split(" ")[0];
  $("#chamadaT").textContent = nada ? "tudo aprovado!" : tudo ? "tudo revisado!" : rodadaAtual > 1 ? `${primeiro}, os ajustes voltaram` : `${primeiro}, sua aprovação`;
  $("#chamadaP").textContent = nada ? "Todos os posts deste mês já foram aprovados. Obrigado!"
    : tudo ? "Agora toque em finalizar para registrar a aprovação."
    : rodadaAtual > 1 ? `Os posts já aprovados ficaram travados. ${nP > 1 ? "Faltam " + nP + " posts" : "Falta 1 post"} para você revisar e, no fim, toque em finalizar.`
    : "Abra cada post e marque aprovado ou alteração. No fim, toque em finalizar.";
  $("#comecar").textContent = feitos ? "continuar aprovando" : rodadaAtual > 1 ? "ver os ajustes" : "começar a aprovar";
  $("#comecar").hidden = tudo || nada;
  document.querySelectorAll("[data-fin]").forEach(b => { b.disabled = nada; b.hidden = nada && b.closest(".chamada") !== null; });
}

function pintaAprov(){
  if (atual === -1) return;
  const p = posts[atual], r = respDe(p) || {};
  $(".info").classList.remove("com-anexo");
  $("#travado").hidden = !travado(p);
  $("#aprov").hidden = travado(p);
  if (travado(p)){
    $("#travado h4").lastChild.textContent = publicado(p) ? "post publicado" : "post aprovado";
    $("#travadoTxt").textContent = publicado(p) ? "Este post já está no ar. Ele fica aqui só para consulta." : `Você já aprovou este post${rodadaDe(p) > 1 ? " na rodada " + rodadaDe(p) : ""}. Ele está travado e segue para a programação.`;
    return;
  }
  $("#aprov").classList.toggle("s-aprovado", r.status === "aprovado");
  document.querySelectorAll(".opc").forEach(b => { b.setAttribute("aria-pressed", r.status === b.dataset.s); b.disabled = false; });
  $('.opc[data-s="producao"]').hidden = !p.emProducao;
  $("#ajusteBox").hidden = !(r.status === "alteracao" || r.status === "producao");
  $("#ajusteT").textContent = r.status === "producao" ? "quer ajustar algo neste post? (opcional)" : "o que precisa mudar?";
  const ta = $("#ajuste"); if (document.activeElement !== ta) ta.value = r.texto || "";
  ta.disabled = false;
  $("#salvo").textContent = "";
  $("#aprovAviso").hidden = true;
  pintaAnexos();
}

document.querySelectorAll(".opc").forEach(b => b.addEventListener("click", () => {
  if (atual === -1) return;
  const p = posts[atual];
  const r = Object.assign(garante(p), {status: b.dataset.s, em: new Date().toISOString()});
  if (r.status === "aprovado") r.texto = "";
  salvaResp(); pintaStatus(); pintaAprov();
  if (r.status === "alteracao") setTimeout(() => $("#ajuste").focus(), 30);
}));
$("#comecar").addEventListener("click", e => {
  const i = posts.findIndex(p => !travado(p) && !statusDe(p));
  abrir(i > -1 ? i : Math.max(0, posts.findIndex(p => !travado(p))), e.currentTarget);
});
let tempo = null;
$("#ajuste").addEventListener("input", () => {
  if (atual === -1) return;
  garante(posts[atual]).texto = $("#ajuste").value;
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
  const pdf = e.target.closest("[data-pdf]"); if (pdf) baixa(pdf.dataset.pdf);
  const cp = e.target.closest("[data-copia]"); if (cp) copia(cp.dataset.copia, cp);
  const imgs = e.target.closest("[data-imgs]"); if (imgs) mandaImagens(imgs.dataset.imgs, imgs);
});

document.querySelectorAll("[data-fin]").forEach(b => b.addEventListener("click", () => {
  const falta = pendentes.filter(p => !statusDe(p));
  const semTexto = pendentes.filter(p => statusDe(p) === "alteracao" && !(respDe(p).texto || "").trim());
  if (falta.length || semTexto.length){
    const li = (arr, motivo) => arr.map(p => `<li><button data-ir="${posts.indexOf(p)}">${esc(numTxt(p) + " · " + p.data + " · " + p.rotulo)}</button> ${motivo}</li>`).join("");
    abreDlg(`<h2 id="dlgT">quase lá</h2><p>Antes de finalizar, falta:</p><ul>${li(falta,"sem resposta")}${li(semTexto,"marcado como alteração, sem o texto do ajuste")}</ul><div class="dlg-botoes"><button class="botao claro" data-fecha>voltar</button></div>`);
    return;
  }
  const alt = pendentes.filter(p => statusDe(p) === "alteracao").length, prod = pendentes.filter(p => statusDe(p) === "producao").length;
  const nImg = pendentes.reduce((s,p) => s + imgsDe(p).length, 0);
  abreDlg(`<h2 id="dlgT">finalizar aprovação?</h2><p>${pendentes.length - alt - prod} aprovados e ${alt} com alteração${prod ? ` · ${prod} ainda em produção` : ""}${nImg ? ` · ${nImg} ${nImg > 1 ? "imagens anexadas" : "imagem anexada"}` : ""}.</p>
    <label class="ajuste"><span>seu nome</span><input id="nomeFin" type="text" autocomplete="name" value="${esc(nomeSalvo)}" placeholder="Seu nome completo"></label>
    <p class="aviso" id="nomeAviso" hidden>Escreva o seu nome para registrar a aprovação.</p>
    <p>A aprovação é enviada para a Joana com data e hora, e você baixa o comprovante. Se depois precisar mudar algo, é só finalizar de novo.</p>
    <div class="dlg-botoes"><button class="botao" data-confirma>finalizar</button><button class="botao claro" data-fecha>voltar</button></div>`);
}));

const prodN = r => (r.itens || []).filter(i => i.status === "producao" && !i.travado).length;
const linhaItem = (i, interno) => {
  const st = i.travado ? (i.estado === "publicado" ? "publicado" : "aprovado (já travado)") : i.status === "aprovado" ? "aprovado" : i.status === "producao" ? "AINDA EM PRODUÇÃO" : "ALTERAÇÃO";
  const ext = [];
  if (!i.travado && i.rodada > 1) ext.push(`rodada ${i.rodada}`);
  if (interno && !i.travado && i.rodada >= 4) ext.push("rodada " + i.rodada + ": fora do incluso");
  let t = `${typeof i.n === "number" ? String(i.n).padStart(2,"0") : i.n} · ${i.data} · ${i.rotulo}${i.tag ? " [" + i.tag + "]" : ""}: ${st}${ext.length ? " (" + ext.join(" · ") + ")" : ""}`;
  if (i.texto) t += "\n   " + i.texto;
  if (i.imagens && i.imagens.length) i.imagens.forEach((m,k) => { t += `\n   ${marcaNome[m.marca] || m.marca}: anexo ${m.anexo || "imagem " + (k+1)}`; });
  return t;
};
const resumoTexto = (r, interno) => [
  `Aprovação ${r.cliente} · ${r.mes}` + (r.rodada > 1 ? ` · rodada ${r.rodada}` : ""),
  `Finalizado em ${fmtData(r.em)} por ${r.nome}`,
  `${r.aprovados} aprovados · ${r.alteracoes} com alteração` + (prodN(r) ? ` · ${prodN(r)} ainda em produção` : "")
    + (r.itens.some(i => i.travado) ? ` · ${r.itens.filter(i => i.travado).length} já travados de rodadas anteriores` : ""), "",
].concat(r.itens.map(i => linhaItem(i, interno)))
 .concat(r.itens.some(i => i.imagens && i.imagens.length) ? ["", "As imagens anexadas seguem à parte, com o número do post no nome do arquivo."] : [])
 .join("\n");

async function finaliza(){
  const nomeEl = $("#nomeFin"), nm = (nomeEl && nomeEl.value || "").trim();
  if (!nm){ $("#nomeAviso").hidden = false; nomeEl.focus(); return; }
  nomeSalvo = nm; guardar("acohub-aprovacao-nome", nm);
  const btn = $("#dlgCaixa [data-confirma]"); btn.disabled = true; btn.textContent = "enviando…";
  const itens = posts.map(p => {
    if (travado(p)) return {id: p.id, n: p.n, data: p.data, tipo: p.tipo, rotulo: p.rotulo, status: "aprovado", texto: "", travado: true, rodada: rodadaDe(p), estado: estadoDe(p)};
    const r = respDe(p);
    return {id: p.id, n: p.n, data: p.data, tipo: p.tipo, rotulo: p.rotulo, tag: p.tag || "", fora: p.fora || "", status: r.status, texto: r.texto || "", travado: false, rodada: rodadaDe(p), estado: estadoDe(p),
      imagens: (r.imagens || []).map((m,k) => ({id: m.id, marca: m.marca, anexo: anexoNome(p, m, k), arquivo: nomeArqImg(p, m, k)}))};
  });
  const r = {id: "r" + Date.now(), em: new Date().toISOString(), nome: nm, cliente: entrega.cliente, mes: entrega.mes, rodada: rodadaAtual,
    aprovados: itens.filter(i => i.status === "aprovado").length, alteracoes: itens.filter(i => i.status === "alteracao").length, itens};
  let ok = false;
  try {
    const V = "10.12.2";
    const {initializeApp, getApps} = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const {getFirestore, collection, addDoc, serverTimestamp} = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const app = getApps()[0] || initializeApp(FIREBASE);
    await addDoc(collection(getFirestore(app), "aprovacoes"), {
      cliente: r.cliente, slug: entrega.slug, mes: r.mes, mesId: entrega.mesId, nome: r.nome,
      aprovados: r.aprovados, alteracoes: r.alteracoes, itens: r.itens, resumo: resumoTexto(r, true),
      registro: r.id, finalizadoLocal: r.em, criadoEm: serverTimestamp()
    });
    ok = true;
  } catch(e){ console.error(e); }
  if (ok && AVISO_EMAIL){
    try {
      const dadosAviso = JSON.stringify({cliente: r.cliente, mes: r.mes, nome: r.nome, aprovados: r.aprovados, alteracoes: r.alteracoes, resumo: resumoTexto(r, true).slice(0, 5000), link: location.href});
      fetch(AVISO_EMAIL + "?d=" + encodeURIComponent(dadosAviso), {method: "GET", mode: "no-cors", cache: "no-store"});
    } catch(e){}
  }
  if (!ok){
    btn.disabled = false; btn.textContent = "tentar de novo";
    $("#nomeAviso").hidden = false; $("#nomeAviso").textContent = "Não conseguimos enviar agora. Confira a internet e tente de novo. Suas respostas continuam salvas.";
    return;
  }
  rodadas.unshift(r); guardar(CHAVE + "-finalizadas", rodadas); pintaHistorico();
  const nImg = itens.reduce((s,i) => s + (i.imagens ? i.imagens.length : 0), 0);
  abreDlg(`<h2 id="dlgT">prontinho!</h2><p>Sua aprovação foi enviada em ${esc(fmtData(r.em))}.</p>
    ${nImg ? `<p class="destaque-aviso">Você anexou ${nImg} ${nImg > 1 ? "imagens" : "imagem"}. Toque em "enviar imagens" e mande no grupo do WhatsApp. O nome de cada arquivo já diz o número do post.</p>` : `<p class="destaque-aviso">Agora avisa a Joana que você finalizou a aprovação.</p>`}
    <div class="dlg-botoes">${botoesResumo(r.id, nImg)}<button class="botao claro" data-fecha>fechar</button></div>`);
}

const waLink = rid => { const r = rodadas.find(x => x.id === rid); return r ? "https://wa.me/?text=" + encodeURIComponent(resumoTexto(r, false)) : "#"; };
const botoesResumo = (rid, nImg) => `<button class="botao" data-pdf="${esc(rid)}">${ico("baixar")}baixar comprovante</button>`
  + `<button class="botao claro" data-copia="${esc(rid)}">${ico("copiar")}copiar resposta</button>`
  + `<a class="botao claro" href="${esc(waLink(rid))}" target="_blank" rel="noopener">${ico("msg")}enviar pelo whatsapp</a>`
  + (nImg ? `<button class="botao claro" data-imgs="${esc(rid)}">${ico("clipe")}enviar imagens</button>` : "");

async function copia(rid, btn){
  const r = rodadas.find(x => x.id === rid); if (!r) return;
  const txt = resumoTexto(r, false);
  let ok = false;
  try { await navigator.clipboard.writeText(txt); ok = true; } catch(e){
    const t = document.createElement("textarea"); t.value = txt; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select();
    try { ok = document.execCommand("copy"); } catch(err){} t.remove();
  }
  const antes = btn.innerHTML; btn.innerHTML = ok ? ico("ok") + "copiado" : "não deu para copiar"; setTimeout(() => btn.innerHTML = antes, 1800);
}

async function mandaImagens(rid, btn){
  const r = rodadas.find(x => x.id === rid); if (!r) return;
  const lista = r.itens.flatMap(i => (i.imagens || []).map(m => m));
  const arqs = [];
  for (const m of lista){ const b = await pegaImg(m.id); if (b) arqs.push(new File([b], m.arquivo, {type: b.type || "image/jpeg"})); }
  if (!arqs.length){ btn.textContent = "imagens não encontradas neste aparelho"; return; }
  try {
    if (navigator.canShare && navigator.canShare({files: arqs})){ await navigator.share({files: arqs, title: `imagens da aprovação · ${r.cliente}`}); return; }
  } catch(e){ if (e && e.name === "AbortError") return; }
  arqs.forEach((f,k) => setTimeout(() => { const u = URL.createObjectURL(f), a = document.createElement("a"); a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }, k * 350));
}

function pintaHistorico(){
  const ul = $("#historico");
  if (!rodadas.length){ ul.innerHTML = `<li><span class="vazio">Nenhuma aprovação finalizada neste aparelho ainda.</span></li>`; return; }
  ul.innerHTML = rodadas.map(r => {
    const nImg = (r.itens || []).reduce((s,i) => s + (i.imagens ? i.imagens.length : 0), 0);
    return `<li><div><div class="q">${esc(fmtData(r.em))} · ${esc(r.nome)}${r.rodada > 1 ? " · rodada " + Number(r.rodada) : ""}</div><div class="d">${Number(r.aprovados)||0} aprovados · ${Number(r.alteracoes)||0} com alteração</div></div><div class="hist-botoes">${botoesResumo(r.id, nImg)}</div></li>`;
  }).join("");
}
$("#historico").addEventListener("click", e => {
  const b = e.target.closest("[data-pdf]"); if (b) baixa(b.dataset.pdf);
  const cp = e.target.closest("[data-copia]"); if (cp) copia(cp.dataset.copia, cp);
  const im = e.target.closest("[data-imgs]"); if (im) mandaImagens(im.dataset.imgs, im);
});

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
    linha(`${r.cliente} · ${r.mes}${r.rodada > 1 ? " · rodada " + r.rodada : ""}`, 20, "bold"); y += 2;
    linha(`Finalizado em ${fmtData(r.em)}`, 11);
    linha(`Por ${r.nome}`, 11);
    linha(`${r.aprovados} aprovados · ${r.alteracoes} com alteração` + (prodN(r) ? ` · ${prodN(r)} ainda em produção` : ""), 11); y += 4;
    doc.setDrawColor(0); doc.line(M, y, M + W, y); y += 8;
    r.itens.forEach(i => {
      if (y > 262){ doc.addPage(); y = 22; }
      linha(`${typeof i.n === "number" ? String(i.n).padStart(2,"0") : i.n} · ${i.data} · ${nome[i.tipo] || i.tipo} · ${i.rotulo}`, 12, "bold");
      linha(i.travado ? (i.estado === "publicado" ? "Publicado" : "Aprovado em rodada anterior (travado)") : (i.status === "aprovado" ? "Aprovado" : i.status === "producao" ? "Ainda em produção" : "Alteração solicitada") + (i.rodada > 1 ? ` · rodada ${i.rodada}` : ""), 11, "normal", i.status === "aprovado" ? [30,127,70] : i.status === "producao" ? [80,86,105] : [200,40,20]);
      if (i.texto) linha(i.texto, 11, "normal", [40,40,40]);
      if (i.imagens && i.imagens.length) linha("Imagens anexadas: " + i.imagens.map(m => `${m.arquivo} (${marcaNome[m.marca] || m.marca})`).join(", "), 10, "normal", [92,90,86]);
      y += 4;
    });
    y += 4; linha(`Registro ${r.id}. Uma cópia desta aprovação foi registrada no sistema do ${MARCA.nome} no momento da finalização.`, 9, "normal", [92,90,86]);
    blob = doc.output("blob"); nomeArq = base + ".pdf";
  } else { blob = new Blob([resumoTexto(r, false)], {type:"text/plain;charset=utf-8"}); nomeArq = base + ".txt"; }
  const url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url; a.download = nomeArq; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

pintaStatus(); pintaHistorico(); aplicaFiltro();

/* deep link */
const porHash = () => { const i = posts.findIndex(p => "#" + p.id === location.hash); if (i > -1) abrir(i); };
window.addEventListener("hashchange", porHash);
porHash();

}
