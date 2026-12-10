# acohub-entregas

Páginas de entrega de conteúdo para aprovação dos clientes do AcoHub.

## Estrutura

```
public/
  _base/                 página comum a todas as entregas (não editar por mês)
    entrega.js, entrega.css, cliente.js, cliente.css, jspdf, ds/ (fontes e logo)
  <cliente>/
    index.html           lista os meses do cliente
    meses.js             acrescentar um item a cada mês novo
    <AAAA-MM>/
      index.html         sempre igual (copiar de um mês anterior)
      dados.js           posts, datas, rótulos e legendas do mês
      assets/            artes do mês (post01_1.jpg, ...)
```

Link de cada entrega: `https://acohub-entregas.web.app/<cliente>/<AAAA-MM>/`
Link do cliente (todos os meses): `https://acohub-entregas.web.app/<cliente>/`

## Marca de outra agência

Por padrão a página usa a marca do AcoHub. Um cliente pode usar outra (ex.: Hok com a DeSanches):
no `dados.js` e no `meses.js`, acrescente `marca: { logo, alt, nome, rodape, elemento: false }`,
e carregue o CSS da marca depois do CSS base (ver `public/hok/marca/desanches.css`).

## Post ainda em produção

Um post com `emProducao: true` ganha o aviso de revisão, o roteiro e a opção "ainda em produção",
que conta como resposta para finalizar a aprovação.

## Rodadas, travas e estados (sistema ah-aprovacao)

O link do cliente é sempre o mesmo no mês. A cada rodada, atualize o `dados.js` e publique de novo.

No `dados.js` da entrega:
- `envio: "AAAA-MM-DD"`: data de envio da rodada. O topo mostra "enviado em" e "responda até" (envio + 5 dias; para outro prazo, use `prazo: "AAAA-MM-DD"`).

Em cada post:
- `estado`: `"novo"` (padrão, selo "aguardando você"), `"ajustado"`, `"aprovado"` ou `"publicado"`.
  Aprovado e publicado ficam travados: sem botões e fora da contagem de pendentes.
  Publicado só quando o time avisar que o post entrou no ar, e só depois de aprovado.
- `rodada`: número da rodada do post (padrão 1). A resposta do cliente vale só para a rodada atual.
  Da rodada 4 em diante, o resumo interno marca "fora do incluso" (o cliente não vê).
- `historico`: versões anteriores, a mais recente por último, ex.:
  `historico: [{ rodada: 1, data: "2026-12-01", legenda: `...`, midia: ["assets/post02_1_r1.jpg"] }]`.
  Post ajustado com histórico mostra "ver versão anterior".
- Reel: `capa` (imagem) e `video` (mp4 leve). Sem vídeo: `emProducao: true`, com `capa` ou só `capaTexto` (capa provisória).

Na página, o cliente também pode anexar até 10 imagens por aprovação e marcar cada uma como
"referência" ou "trocar a foto". As imagens ficam no aparelho dele e vão pelo botão "enviar imagens"
(compartilhar ou baixar, com o nome `cliente_mes-aaaa_postNN_tipo_n.jpg`). No Firestore vai só o nome de cada uma.
Ao finalizar, a página mostra "copiar resposta" e "enviar pelo whatsapp" com o resumo.

## Aprovações

Cada aprovação finalizada vira um documento na coleção `aprovacoes` do Firestore
(console do Firebase > Firestore Database > Dados), com cliente, mês, nome de quem aprovou,
horário do servidor, contagens, cada post com status e texto do ajuste, e o resumo em texto.
As regras (`firestore.rules`) só permitem criar: ninguém edita nem apaga pela página.

## Publicação

Cada alteração na branch `main` é publicada automaticamente no Firebase Hosting
pelo GitHub Actions (`.github/workflows/`).
