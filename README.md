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

## Aprovações

Cada aprovação finalizada vira um documento na coleção `aprovacoes` do Firestore
(console do Firebase > Firestore Database > Dados), com cliente, mês, nome de quem aprovou,
horário do servidor, contagens, cada post com status e texto do ajuste, e o resumo em texto.
As regras (`firestore.rules`) só permitem criar: ninguém edita nem apaga pela página.

## Publicação

Cada alteração na branch `main` é publicada automaticamente no Firebase Hosting
pelo GitHub Actions (`.github/workflows/`).
