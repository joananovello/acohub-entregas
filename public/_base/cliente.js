{
const c = window.CLIENTE;
const esc = s => String(s).replace(/[&<>"']/g, x => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const meses = c.meses.slice().sort((a,b) => b.id.localeCompare(a.id));
document.body.innerHTML = `<main>
  <img class="logo" src="${esc(c.marca && c.marca.logo || "/_base/ds/acohub-preto.svg")}" alt="${esc(c.marca && c.marca.alt || "acohub")}">
  <p class="arroba">${esc(c.perfil)}</p>
  <h1>${esc(c.nome)}</h1>
  <p class="sub">${meses.length > 1 ? "Escolha o mês para ver e aprovar o conteúdo." : "Toque no mês para ver e aprovar o conteúdo."}</p>
  <ul>${meses.map(m => `<li><a href="${esc(m.id)}/">${esc(m.nome)}<span>ver e aprovar</span></a></li>`).join("")}</ul>
  <footer>${esc(c.marca && c.marca.rodape || "acohub · creativity and connection")}</footer>
</main>`;
}
