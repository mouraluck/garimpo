/* ============================================================
   ⭐ EDITE AQUI — seu catálogo de achados (ofertas reais Shopee)
   Este é o único arquivo que você precisa mexer no dia a dia.

   Campos de cada produto:
   - nome / blurb ...... título curto e frase do card
   - preco ............. preço exibido (texto livre)
   - precoAntigo ....... opcional; mostra riscado quando existir
   - vendas ............ opcional; vira o selo do card ("10mil+ vendidos")
   - loja / lojaNome ... selo da loja (amazon | meli | shopee | magalu | kabum)
   - tag ............... categoria do filtro (os chips são gerados daqui)
   - glow .............. cor do brilho atrás da foto
   - img ............... foto do produto (CDN oficial da Shopee)
   - link .............. SEU link de afiliado (s.shopee.com.br/…)
   - home: true ........ aparece na seção "garimpo de hoje" da página inicial
   ============================================================ */
window.GARIMPO = {
  porPagina: 9,
  produtos: [
    // ---------------- beleza ----------------
    {
      nome: "Kit Eudora Siàge Pro Cronology", blurb: "4 itens pra reconstruir o fio em casa",
      preco: "R$ 69,99",
      loja: "shopee", lojaNome: "Shopee", tag: "beleza", glow: "#c77bd6",
      img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lz3gfi7o3llx14",
      link: "https://s.shopee.com.br/7KvoyucAVe"
    },
    {
      nome: "Kit Lola Morte Súbita (4 itens)", blurb: "hidratação pesada pro cabelo sofrido",
      preco: "R$ 117,83", vendas: "10mil+ vendidos", home: true,
      loja: "shopee", lojaNome: "Shopee", tag: "beleza", glow: "#8b7bff",
      img: "https://down-br.img.susercontent.com/file/6386e717a7ecc0fdd4c3ce6079160f78",
      link: "https://s.shopee.com.br/7VFFBDbXAh"
    },
    {
      nome: "Secador Taiff Style Pro 2000W", blurb: "potência de salão na sua tomada",
      preco: "R$ 261,48", vendas: "9mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "beleza", glow: "#5fd6f0",
      img: "https://down-br.img.susercontent.com/file/sg-11134201-7rd3o-lvdht9gv21o2fc",
      link: "https://s.shopee.com.br/70IyaIdRBc"
    },
    // ---------------- moda ----------------
    {
      nome: "Conjunto Cropped Malibu + Saia", blurb: "top bata e saia franzida, look pronto",
      preco: "R$ 42,99", vendas: "5mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#ff8ab3",
      img: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf4lfbrgsef9f9",
      link: "https://s.shopee.com.br/7AcOmbcnqf"
    },
    {
      nome: "Short Fitness Atletyca com Bolso", blurb: "cabe o celular no treino e na corrida",
      preco: "R$ 39,90", vendas: "10mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#c8ff4d",
      img: "https://down-br.img.susercontent.com/file/sg-11134201-8227c-mhkz4fsnot1d47",
      link: "https://s.shopee.com.br/6fg8Bgehra"
    },
    {
      nome: "Conjunto Lanzinha Cropped + Saia Midi", blurb: "lãzinha de inverno com fenda lateral",
      preco: "R$ 60,79", vendas: "2mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#8b7bff",
      img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m8xp48uerebdef",
      link: "https://s.shopee.com.br/6pzYNze4Wd"
    },
    {
      nome: "Óculos Esportivo Pace UV400", blurb: "pro pedal, pra corrida e pro verão",
      preco: "R$ 59,99",
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#ff9f2e",
      img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mbpry0ui1difd6",
      link: "https://s.shopee.com.br/6L3Hn4fyXY"
    },
    {
      nome: "Escapulário São Bento Prata 925", blurb: "banho de prata, fé no detalhe",
      preco: "R$ 32,90", vendas: "4mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#5fd6f0",
      img: "https://down-br.img.susercontent.com/file/cfa5857f1055c9c8d40ff626979b75ad",
      link: "https://s.shopee.com.br/6VMhzNfLCb"
    },
    {
      nome: "Óculos Dubai Redondo Retrô UV400", blurb: "redondinho clássico, cara de blogueira",
      preco: "R$ 54,99",
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#ff9f2e",
      img: "https://down-br.img.susercontent.com/file/12ffc022c89f9478ca8e84ea0f8c7ae7",
      link: "https://s.shopee.com.br/60QROShFDW"
    },
    {
      nome: "Conjunto Suplex Top + Short", blurb: "cintura alta que segura o treino pesado",
      preco: "R$ 72,00",
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#8b7bff",
      img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lyxp73wu58ap4b",
      link: "https://s.shopee.com.br/5VUAnXj9EV"
    },
    {
      nome: "Regata Poliamida com Bojo", blurb: "alça fina premium, do treino ao casual",
      preco: "R$ 39,96", vendas: "30mil+ vendidos", home: true,
      loja: "shopee", lojaNome: "Shopee", tag: "moda", glow: "#5fd6f0",
      img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-ly3q2rbkwljr76",
      link: "https://s.shopee.com.br/AUsqkjQ75V"
    },
    // ---------------- bebê ----------------
    {
      nome: "Kit Tricô Bebê: Touca, Luva e Sapatinho", blurb: "enxoval quentinho pro recém-nascido",
      preco: "R$ 54,99", vendas: "2mil+ vendidos", home: true,
      loja: "shopee", lojaNome: "Shopee", tag: "bebê", glow: "#7fe0c3",
      img: "https://down-br.img.susercontent.com/file/346b160c28149382e563c5c57129f1c0",
      link: "https://s.shopee.com.br/6AjralgbsZ"
    },
    {
      nome: "Macacão Bebê Ursinho Bear", blurb: "marrom ursinho pro mesversário",
      preco: "R$ 21,90", vendas: "3mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "bebê", glow: "#c9a06d",
      img: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf19fgz09m2v15",
      link: "https://s.shopee.com.br/5fnazqiVtU"
    },
    // ---------------- casa ----------------
    {
      nome: "Jogo de Lençol 400 Fios", blurb: "extra macio, do berço ao king",
      preco: "R$ 12,60", vendas: "900mil+ vendidos", home: true,
      loja: "shopee", lojaNome: "Shopee", tag: "casa", glow: "#ff8ab3",
      img: "https://down-br.img.susercontent.com/file/br-11134201-23010-9kp03brg4xmv68",
      link: "https://s.shopee.com.br/5q71C9hsYX"
    },
    {
      nome: "Jogo de Panelas Antiaderente 8 Peças", blurb: "kit teflon completo pra cozinha inteira",
      preco: "R$ 129,99", vendas: "1mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "casa", glow: "#ff9f2e",
      img: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mg2a2bbp9wxzc3",
      link: "https://s.shopee.com.br/9zwa9oS16Q"
    },
    {
      nome: "Lixeira Inox 5L + Escova Sanitária", blurb: "banheiro com cara de hotel",
      preco: "R$ 29,90",
      loja: "shopee", lojaNome: "Shopee", tag: "casa", glow: "#5fd6f0",
      img: "https://down-br.img.susercontent.com/file/sg-11134201-82598-mg2bpdr4bgg8ee",
      link: "https://s.shopee.com.br/AAG0M7RNlT"
    },
    {
      nome: "Maleta de Ferramentas 108 Peças", blurb: "soquete, catraca e chave pra tudo",
      preco: "R$ 79,99", vendas: "3mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "casa", glow: "#ff9f2e",
      img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-maon2sjftq7tf7",
      link: "https://s.shopee.com.br/9fJjlCTHmO"
    },
    {
      nome: "Jogo de Toalhas Dohler 4 Peças", blurb: "algodão felpudo que seca de verdade",
      preco: "R$ 139,89", vendas: "1mil+ vendidos",
      loja: "shopee", lojaNome: "Shopee", tag: "casa", glow: "#8b7bff",
      img: "https://down-br.img.susercontent.com/file/sg-11134201-82615-mjphye1hy60w1c",
      link: "https://s.shopee.com.br/9pd9xVSeRR"
    },
    {
      nome: "Mop Spray com Reservatório", blurb: "borrifa e passa — limpeza num gesto",
      preco: "R$ 76,50",
      loja: "shopee", lojaNome: "Shopee", tag: "casa", glow: "#7fe0c3",
      img: "https://down-br.img.susercontent.com/file/sg-11134201-7ra3y-m4ksm5ojyxvo38",
      link: "https://s.shopee.com.br/9KgtMaUYSM"
    },
    // ---------------- pet ----------------
    {
      nome: "Escova a Vapor Pet 3 em 1", blurb: "tira pelo de gato e cão sem drama",
      preco: "R$ 9,89", vendas: "20mil+ vendidos", home: true,
      loja: "shopee", lojaNome: "Shopee", tag: "pet", glow: "#c8ff4d",
      img: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mftollqr9kp096",
      link: "https://s.shopee.com.br/5LAkbEjmZS"
    },
    // ---------------- tech ----------------
    {
      nome: "Fone Bluetooth J760 ANC", blurb: "sem fio, com cancelamento de ruído",
      preco: "R$ 40,26", vendas: "3mil+ vendidos", home: true,
      loja: "shopee", lojaNome: "Shopee", tag: "tech", glow: "#8b7bff",
      img: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m213f34s5i3o3f",
      link: "https://s.shopee.com.br/AKZQYQQkQS"
    },
  ],
};
