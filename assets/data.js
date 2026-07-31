/* ============================================================
   ⭐ EDITE AQUI — seu catálogo de achados
   Este é o único arquivo que você precisa mexer no dia a dia.

   Campos de cada produto:
   - nome / blurb ...... título e frase curta do card
   - preco / precoAntigo / off ... preços exibidos (texto livre)
   - loja .............. amazon | meli | shopee | magalu | kabum  (cor do selo)
   - lojaNome .......... texto exibido no selo
   - tag ............... tech | casa | estilo  (filtros da vitrine)
   - glow .............. cor do brilho atrás do produto
   - img ............... PNG com fundo transparente (troque pelos seus)
   - link .............. SEU link de afiliado (amzn.to, mercadolivre.com/sec…)
   - home: true ........ aparece na seção "garimpo de hoje" da página inicial
   ============================================================ */
window.GARIMPO = {
  porPagina: 9,
  produtos: [
    // ---------------- tech ----------------
    {
      nome: "Fone On-Ear Bluetooth", blurb: "bateria de 40h e grave honesto",
      preco: "R$ 279", precoAntigo: "R$ 349", off: "−20%",
      loja: "amazon", lojaNome: "Amazon", tag: "tech", glow: "#5fe0ff",
      img: "https://pngimg.com/uploads/headphones/headphones_PNG101920.png",
      link: "https://www.amazon.com.br/s?k=fone+bluetooth+on+ear"
    },
    {
      nome: "Fone ANC Premium", blurb: "silêncio de biblioteca, acabamento de grife",
      preco: "R$ 1.499", precoAntigo: "R$ 1.899", off: "−21%",
      loja: "amazon", lojaNome: "Amazon", tag: "tech", glow: "#ffb84d",
      img: "https://pngimg.com/uploads/headphones/headphones_PNG101926.png",
      link: "https://www.amazon.com.br/s?k=fone+anc"
    },
    {
      nome: "Apple Watch SE 40mm", blurb: "o pulso inteligente sem pagar um rim",
      preco: "R$ 1.899", precoAntigo: "R$ 2.499", off: "−24%",
      loja: "amazon", lojaNome: "Amazon", tag: "tech", glow: "#8b7bff", home: true,
      img: "https://pngimg.com/uploads/apple_watch/apple_watch_PNG1.png",
      link: "https://www.amazon.com.br/s?k=apple+watch+se"
    },
    {
      nome: "Apple Watch Series 10", blurb: "tela maior e carga rápida de verdade",
      preco: "R$ 3.999", precoAntigo: "R$ 4.599", off: "−13%",
      loja: "magalu", lojaNome: "Magalu", tag: "tech", glow: "#5fa8ff",
      img: "https://pngimg.com/uploads/apple_watch/apple_watch_PNG13.png",
      link: "https://www.magazineluiza.com.br/busca/apple+watch/"
    },
    {
      nome: "Controle Pro Sem Fio", blurb: "resposta instantânea e grip de verdade",
      preco: "R$ 499", precoAntigo: "R$ 699", off: "−29%",
      loja: "kabum", lojaNome: "KaBuM!", tag: "tech", glow: "#c8ff4d", home: true,
      img: "https://pngimg.com/uploads/gamepad/gamepad_PNG16.png",
      link: "https://www.kabum.com.br/busca/controle-sem-fio"
    },
    {
      nome: "Controle Gamer PC & Mobile", blurb: "custo-benefício pra jogar em tudo",
      preco: "R$ 199", precoAntigo: "R$ 279", off: "−29%",
      loja: "shopee", lojaNome: "Shopee", tag: "tech", glow: "#ff7a59",
      img: "https://pngimg.com/uploads/gamepad/gamepad_PNG11.png",
      link: "https://shopee.com.br/search?keyword=controle%20gamer"
    },
    {
      nome: "Caixa Bluetooth Extra Bass", blurb: "grave que sacode a laje inteira",
      preco: "R$ 549", precoAntigo: "R$ 749", off: "−27%",
      loja: "magalu", lojaNome: "Magalu", tag: "tech", glow: "#5fe0ff", home: true,
      img: "https://pngimg.com/uploads/wireless_speaker/wireless_speaker_PNG14.png",
      link: "https://www.magazineluiza.com.br/busca/caixa+de+som+bluetooth/"
    },
    {
      nome: "Caixa Acústica Vintage", blurb: "som e visual de palco na estante",
      preco: "R$ 1.299", precoAntigo: "R$ 1.649", off: "−21%",
      loja: "amazon", lojaNome: "Amazon", tag: "tech", glow: "#ffb84d",
      img: "https://pngimg.com/uploads/wireless_speaker/wireless_speaker_PNG15.png",
      link: "https://www.amazon.com.br/s?k=caixa+de+som+vintage"
    },
    {
      nome: "Speaker Portátil Mini", blurb: "cabe no bolso, toca o rolê inteiro",
      preco: "R$ 199", precoAntigo: "R$ 259", off: "−23%",
      loja: "meli", lojaNome: "Mercado Livre", tag: "tech", glow: "#8b7bff",
      img: "https://pngimg.com/uploads/wireless_speaker/wireless_speaker_PNG12.png",
      link: "https://lista.mercadolivre.com.br/caixa-som-portatil"
    },
    {
      nome: "iPhone 16 128GB", blurb: "câmera nova e bateria pro dia todo",
      preco: "R$ 4.599", precoAntigo: "R$ 5.399", off: "−15%",
      loja: "amazon", lojaNome: "Amazon", tag: "tech", glow: "#5fe0ff",
      img: "https://pngimg.com/uploads/iphone16/iphone16_PNG1.png",
      link: "https://www.amazon.com.br/s?k=iphone+16"
    },
    {
      nome: "iPhone 16 Pro 256GB", blurb: "titânio, zoom 5x e frame de cinema",
      preco: "R$ 7.399", precoAntigo: "R$ 8.299", off: "−11%",
      loja: "magalu", lojaNome: "Magalu", tag: "tech", glow: "#ffb84d",
      img: "https://pngimg.com/uploads/iphone16/iphone16_PNG11.png",
      link: "https://www.magazineluiza.com.br/busca/iphone+16+pro/"
    },
    // ---------------- casa ----------------
    {
      nome: "Cafeteira de Cápsula", blurb: "espresso de cafeteria às 6h da manhã",
      preco: "R$ 399", precoAntigo: "R$ 599", off: "−33%",
      loja: "meli", lojaNome: "Mercado Livre", tag: "casa", glow: "#ffb84d", home: true,
      img: "https://pngimg.com/uploads/coffee_machine/coffee_machine_PNG102188.png",
      link: "https://lista.mercadolivre.com.br/cafeteira-capsula"
    },
    {
      nome: "Espresso Automática", blurb: "do grão à xícara apertando um botão",
      preco: "R$ 2.799", precoAntigo: "R$ 3.499", off: "−20%",
      loja: "amazon", lojaNome: "Amazon", tag: "casa", glow: "#c9a06d",
      img: "https://pngimg.com/uploads/coffee_machine/coffee_machine_PNG102186.png",
      link: "https://www.amazon.com.br/s?k=cafeteira+espresso+automatica"
    },
    {
      nome: "Cafeteira Multibebidas", blurb: "coado, espresso e até café gelado",
      preco: "R$ 649", precoAntigo: "R$ 899", off: "−28%",
      loja: "magalu", lojaNome: "Magalu", tag: "casa", glow: "#5fe0ff",
      img: "https://pngimg.com/uploads/coffee_machine/coffee_machine_PNG102184.png",
      link: "https://www.magazineluiza.com.br/busca/cafeteira/"
    },
    // ---------------- estilo ----------------
    {
      nome: "Mochila Urbana 25L", blurb: "engole notebook, garrafa e o caos do dia",
      preco: "R$ 229", precoAntigo: "R$ 329", off: "−30%",
      loja: "shopee", lojaNome: "Shopee", tag: "estilo", glow: "#c8ff4d", home: true,
      img: "https://pngimg.com/uploads/backpack/backpack_PNG6314.png",
      link: "https://shopee.com.br/search?keyword=mochila%20urbana"
    },
    {
      nome: "Mochila Trilha 30L", blurb: "feita pra trilha, adotada pela cidade",
      preco: "R$ 349", precoAntigo: "R$ 449", off: "−22%",
      loja: "meli", lojaNome: "Mercado Livre", tag: "estilo", glow: "#5fe0ff",
      img: "https://pngimg.com/uploads/backpack/backpack_PNG6310.png",
      link: "https://lista.mercadolivre.com.br/mochila-trilha"
    },
    {
      nome: "Mochila Minimal Preta", blurb: "minimalista até no peso",
      preco: "R$ 189", precoAntigo: "R$ 249", off: "−24%",
      loja: "shopee", lojaNome: "Shopee", tag: "estilo", glow: "#8b7bff",
      img: "https://pngimg.com/uploads/backpack/backpack_PNG6313.png",
      link: "https://shopee.com.br/search?keyword=mochila%20preta"
    },
    {
      nome: "Tênis Cano Alto Amarelo", blurb: "o amarelo que segura qualquer fit",
      preco: "R$ 279", precoAntigo: "R$ 399", off: "−30%",
      loja: "meli", lojaNome: "Mercado Livre", tag: "estilo", glow: "#ffe14d", home: true,
      img: "https://pngimg.com/uploads/converse/converse_PNG10.png",
      link: "https://lista.mercadolivre.com.br/tenis-cano-alto"
    },
    {
      nome: "Tênis Cano Alto Clássico", blurb: "o clássico que nunca errou",
      preco: "R$ 249", precoAntigo: "R$ 349", off: "−29%",
      loja: "meli", lojaNome: "Mercado Livre", tag: "estilo", glow: "#8b7bff",
      img: "https://pngimg.com/uploads/converse/converse_PNG1.png",
      link: "https://lista.mercadolivre.com.br/tenis-cano-alto-preto"
    },
    {
      nome: "Tênis Skate Old School", blurb: "do skate pro date sem trocar de tênis",
      preco: "R$ 299", precoAntigo: "R$ 399", off: "−25%",
      loja: "amazon", lojaNome: "Amazon", tag: "estilo", glow: "#8b7bff",
      img: "https://pngimg.com/uploads/vans/vans_PNG13.png",
      link: "https://www.amazon.com.br/s?k=tenis+skate"
    },
    {
      nome: "Tênis Skate Navy", blurb: "o azul que combina com tudo",
      preco: "R$ 319", precoAntigo: "R$ 419", off: "−24%",
      loja: "shopee", lojaNome: "Shopee", tag: "estilo", glow: "#5fe0ff",
      img: "https://pngimg.com/uploads/vans/vans_PNG15.png",
      link: "https://shopee.com.br/search?keyword=tenis%20navy"
    },
    {
      nome: "Sapato Brogue de Couro", blurb: "couro de verdade pro dia de reunião",
      preco: "R$ 399", precoAntigo: "R$ 549", off: "−27%",
      loja: "meli", lojaNome: "Mercado Livre", tag: "estilo", glow: "#ffb84d",
      img: "https://pngimg.com/uploads/men_shoes/men_shoes_PNG7482.png",
      link: "https://lista.mercadolivre.com.br/sapato-brogue"
    },
  ],
};
