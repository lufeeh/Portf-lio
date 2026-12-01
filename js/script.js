/* ============================================================
   PROJETOS — para adicionar um projeto, copie um bloco abaixo
   e preencha. Cada projeto vira uma pasta e uma janela.
   Tipos de bloco: hero, head, facts, cols, swatches, type,
   one, gal, split, fin, vals, sig, feat, duo, g2sigs, g2palette, g2type, g2story, g2pack.
   ============================================================ */
const PROJECTS = [
  {
    id:'glow-shine', title:'Glow & Shine', cat:'Identidade visual', cover:'img/01-glow-shine/glow-capa.jpg', wide:true, pos:'62% 50%', folder:'#f9b100',
    theme:{bg:'#2d3f59',fg:'#e8daca',mut:'#c9c3b8',ac:'#f9b100',title:'#e8daca',line:'#47597a',disp:"'Cormorant Garamond',serif"},
    blocks:[
      {t:'hero',src:'img/01-glow-shine/glow-capa.jpg',alt:'Mulher negra sorrindo, com o logotipo dourado Glow & Shine Beauty Studio ao centro',contain:true},
      {t:'head',title:'GLOW & SHINE',sub:'Beauty Studio · Identidade visual',p:'Identidade visual para o Glow & Shine Beauty Studio. Uma estrela une as letras G e S e dá nome ao brilho do estúdio. Azul profundo, dourado e areia sustentam um sistema elegante e acolhedor, da fachada à embalagem.'},
      {t:'g2sigs',lab:'Sistema de assinaturas',h:'Uma estrela, três assinaturas.',items:[['img/01-glow-shine/glow-sig-principal.png','Assinatura principal','Placa e cartão de visita','Assinatura principal Glow & Shine Beauty Studio'],['img/01-glow-shine/glow-sig-mono.png','Monograma','Bordado no uniforme','Monograma G e S com estrela'],['img/01-glow-shine/glow-sig-selo.png','Selo circular','Sacolas e etiquetas','Selo circular Glow & Shine']]},
      {t:'g2palette',lab:'Paleta cromática',h:'Azul, dourado e areia',items:[['#2d3f59','#e8daca','Azul profundo','#2D3F59','Fachada e uniforme'],['#f9b100','#2d3f59','Dourado','#F9B100','Luz no símbolo'],['#e8daca','#2d3f59','Areia','#E8DACA','Papelaria e textos']]},
      {t:'g2type',lab:'Tipografia',h:'A voz do estúdio'},
      {t:'g2story',lab:'Fachada',h:'A entrada',p:'A placa azul marca a porta do estúdio. Pelo vidro, já se vê a equipe em ação.',src:'img/01-glow-shine/glow-fachada.jpg',alt:'Fachada do estúdio com placa azul Glow & Shine'},
      {t:'g2story',lab:'Papelaria',h:'Na recepção',p:'O cartão de visita leva a assinatura completa. O de fidelidade reserva espaço para oito carimbos.',src:'img/01-glow-shine/glow-papelaria.jpg',alt:'Cartões de visita e de fidelidade',flip:true,extra:'img/01-glow-shine/glow-logo-cartao.png',xalt:'Assinatura dourada sobre azul'},
      {t:'g2story',lab:'Uniforme',h:'O bordado',p:'A linha dourada desenha o monograma sobre o azul. Em escala pequena, a estrela ainda se distingue no tecido.',src:'img/01-glow-shine/glow-uniforme.jpg',alt:'Uniforme azul com monograma bordado em dourado'},
      {t:'g2pack',lab:'Embalagens',h:'Do balcão ao presente',imgs:[['img/01-glow-shine/glow-sacola.jpg','Sacola kraft','Sacola kraft','Selo azul impresso em uma cor.'],['img/01-glow-shine/glow-estojo.jpg','Estojo para presente','Estojo para presente','Monograma dourado e berço para dois frascos.']]}
    ]
  },
  {
    id:'primor-buffet', title:'Primor Buffet', cat:'Identidade visual', cover:'img/02-primor-buffet/primor-capa.jpg', pos:'50% 50%', folder:'#3e4638',
    theme:{bg:'#f4f0e8',fg:'#111111',mut:'#4b4a42',ac:'#3e4638',title:'#111111',line:'#d8cfbd',disp:"'Playfair Display','Cormorant Garamond',serif"},
    blocks:[
      {t:'hero',src:'img/02-primor-buffet/primor-capa.jpg',alt:'Logotipo Primor Buffet sobre fundo verde oliva desfocado, com mesa posta, flores brancas e velas'},
      {t:'head',title:'PRIMOR BUFFET',sub:'Identidade visual · Eventos e gastronomia',p:'Identidade visual para o Primor Buffet. O monograma nasce de um gesto de servir: a bandeja atravessa a letra P e a cloche repousa sobre ela, dando forma à marca. Verde oliva, marfim e champagne compõem uma linguagem elegante e acolhedora, que acompanha cada etapa da recepção.'},
      {t:'facts',items:[['Tipo de projeto','Identidade visual'],['Segmento','Buffet · eventos e gastronomia'],['Assinaturas','Monograma, logo principal e logo horizontal'],['Aplicações','Papelaria, mesa, uniforme e embalagens']]},
      {t:'sig',lab:'A assinatura',h:'Um gesto <em>de servir.</em>',p:'A bandeja atravessa a letra P. A cloche repousa sobre ela e dá forma ao monograma da Primor.',src:'img/02-primor-buffet/primor-assinaturas.png',alt:'As três assinaturas da marca: monograma, logo principal e logo horizontal'},
      {t:'swatches',lab:'Sistema cromático',items:[['#3e4638','Verde oliva profundo · #3E4638'],['#f4f0e8','Marfim · #F4F0E8'],['#b99a69','Champagne · #B99A69'],['#111111','Preto profundo · #111111'],['#b8aa98','Taupe · #B8AA98']]},
      {t:'one',lab:'O monograma em cinco cores de fundo',src:'img/02-primor-buffet/primor-cores.jpg',alt:'Monograma Primor aplicado sobre verde oliva, marfim, champagne, preto e taupe'},
      {t:'type',lab:'Tipografia',items:[{name:'Ogg',role:'Títulos · alternativa Playfair Display',css:"'Playfair Display',serif"},{name:'Neue Haas Grotesk Display Pro',role:'Textos e legendas · alternativa Montserrat',css:"'Montserrat',sans-serif"}]},
      {t:'feat',lab:'Papelaria',h:'Cartão de visita',p:'Frente em oliva, verso em marfim.',src:'img/02-primor-buffet/primor-cartao.jpg',alt:'Cartão de visita com frente verde oliva e monograma champagne, e verso marfim com o logo'},
      {t:'duo',lab:'Papel e linho',h:'À <em>mesa</em>',p:'Do cardápio ao marcador de lugar, o monograma acompanha cada etapa da recepção.',imgs:[['img/02-primor-buffet/primor-cardapio.jpg','Cardápio em papel artesanal com o logo Primor Buffet','Cardápio',553],['img/02-primor-buffet/primor-marcador.jpg','Marcador de lugar com o nome Helena e cinta de guardanapo verde oliva com monograma dourado','Marcador de lugar e cinta de guardanapo',831]]},
      {t:'feat',lab:'Uniforme',h:'Avental',p:'Bordado champagne sobre tecido oliva.',src:'img/02-primor-buffet/primor-avental.jpg',alt:'Garçom com avental verde oliva bordado com o monograma, segurando uma bandeja de canapés',narrow:true},
      {t:'feat',lab:'Embalagens',h:'Caixa rígida e sacola',p:'Caixa em verde oliva com monograma dourado e sacola marfim com a assinatura principal.',src:'img/02-primor-buffet/primor-embalagens.jpg',alt:'Sacola marfim com alça verde e caixa rígida verde oliva com o monograma dourado'}
    ]
  },
  {
    id:'kay-pacha', title:'Kay Pacha', cat:'Editorial · 2026', cover:'img/03-kay-pacha/kay-hero.jpg', pos:'30% 50%', folder:'#c98a3d',
    theme:{bg:'#1c1510',fg:'#f3ede6',mut:'#d2c2ab',ac:'#d4a24c',title:'#f3ede6',line:'#3a2c1f',disp:"'Cinzel',serif"},
    blocks:[
      {t:'hero',src:'img/03-kay-pacha/kay-hero.jpg',alt:'Carta de vinhos em couro marrom ao lado de duas garrafas de espumante'},
      {t:'head',title:'KAY PACHA',sub:'Carta de vinhos',p:'Projeto editorial desenvolvido para o restaurante Kay Pacha, inspirado na cultura andina e em elementos naturais para criar uma experiência sofisticada de navegação e descoberta de rótulos.'},
      {t:'facts',items:[['Tipo de projeto','Editorial / Cardápio'],['Formato','14 × 30 cm (fechado)'],['Impressão','Física'],['Ano','2026'],['Software','Illustrator, Photoshop']]},
      {t:'cols',cols:[
        {h:'Desafio',p:'O restaurante precisa de uma carta de vinhos que una identidade cultural, organização editorial e experiência premium de leitura.'},
        {h:'Conceito',p:'Inspirada na cultura andina, a carta incorpora elementos artesanais, tons terrosos e detalhes dourados para comunicar ancestralidade, exclusividade e sofisticação de forma contemporânea e elegante.',tags:['Minimalista','Editorial','Ancestral','Premium']},
        {h:'Objetivos',ul:['Reforçar a identidade do restaurante','Facilitar a leitura e a navegação','Valorizar cada rótulo de vinho','Proporcionar uma experiência premium','Desenvolver um material impresso de alta qualidade']},
        {h:'Processo criativo',ul:['Pesquisa cultural: cultura andina, símbolos e texturas','Direção visual: linguagem gráfica, tipografia e paleta','Sistema editorial: hierarquia, grid e navegação']}
      ]},
      {t:'swatches',lab:'Paleta de cores',items:[['#8c5e28','#8C5E28'],['#d4a24c','#D4A24C'],['#e6d7c1','#E6D7C1'],['#f3ede6','#F3EDE6']]},
      {t:'type',lab:'Tipografia',items:[{name:'Cinzel',role:'Títulos e destaques',css:"'Cinzel',serif"},{name:'Century Gothic',role:'Textos de apoio',css:"'Century Gothic','Poppins',sans-serif"}]},
      {t:'one',lab:'Resultado final',p:'Uma carta editorial que une identidade cultural, sofisticação e clareza de leitura, fortalecendo o posicionamento premium do restaurante.',src:'img/03-kay-pacha/kay-spread.jpg',alt:'Carta de vinhos aberta com a lista de espumantes e vinhos brancos e uma garrafa sobre pedra',narrow:true}
    ]
  },
  {
    id:'carta-oriental', title:'Carta Oriental', cat:'Editorial · Carta de vinhos', cover:'img/04-carta-oriental/carta-capa.jpg', pos:'50% 50%', folder:'#c4292a',
    theme:{bg:'#e7dcc9',fg:'#1f1b18',mut:'#4d443b',ac:'#c4292a',title:'#1f1b18',line:'#cdbfa6',disp:"'Cormorant Garamond',serif"},
    blocks:[
      {t:'hero',src:'img/04-carta-oriental/carta-aberta.jpg',alt:'Capa e contracapa abertas da Carta de Vinhos, em papel kraft com sol vermelho, templo e taça de vinho',contain:true},
      {t:'head',title:'CARTA DE VINHOS',sub:'Restaurante oriental · Editorial',p:'Carta de vinhos para um restaurante de cozinha oriental. O projeto aproxima o vinho da cultura da casa por meio de colagens em preto e branco, um sol vermelho como símbolo e muito respiro no papel kraft.'},
      {t:'facts',items:[['Tipo de projeto','Editorial / Carta de vinhos'],['Linguagem','Colagem analógica e minimalismo oriental'],['Aplicação','Capa, contracapa e miolo'],['Destaque','Vinhos organizados por estilo e país']]},
      {t:'cols',cols:[
        {h:'Desafio',p:'Criar uma carta que conversasse com a identidade oriental do restaurante sem recorrer a clichês, e que ainda funcionasse como material de consulta: rápida de ler e com cada rótulo bem apresentado.'},
        {h:'Conceito',p:'Um sol vermelho sobre papel kraft guia todo o projeto. Sobre ele, fotografias em escala de cinza, galhos de cerejeira, um templo e uma taça de vinho formam colagens que unem o Oriente e o universo do vinho.',tags:['Colagem','Minimalista','Oriental','Autoral']},
        {h:'Miolo',p:'Cada abertura combina uma fotografia de garrafa em cena à esquerda e a lista à direita. Na lista, o país vem em caixa alta, o nome do vinho em vermelho, produtor, região e uvas em itálico e o preço em destaque, ao lado da miniatura do rótulo.'}
      ]},
      {t:'swatches',lab:'Paleta de cores',items:[['#c4292a','Vermelho sol'],['#dcc4aa','Kraft'],['#1f1b18','Preto nanquim'],['#8c857d','Cinza fotográfico']]},
      {t:'type',lab:'Tipografia',items:[{name:'Serifada clássica',role:'Títulos e seções, em caixa alta espaçada',css:"'Cormorant Garamond',serif"},{name:'Sans geométrica',role:'Listas, preços e avisos legais',css:"'Montserrat',sans-serif"}]},
      {t:'gal',lab:'Capa e contracapa',p:'A capa leva o título, o logotipo do restaurante e a colagem principal. A contracapa repete o sol vermelho com o templo e a cerejeira, e traz o aviso de consumo responsável.',imgs:[['img/04-carta-oriental/carta-capa.jpg','Capa da Carta de Vinhos sobre fundo marrom'],['img/04-carta-oriental/carta-detalhe.jpg','Detalhe da colagem da capa com taça de vinho, silhueta e retângulo vermelho'],['img/04-carta-oriental/carta-contra.jpg','Contracapa com templo, cerejeira e aviso de consumo responsável']]},
      {t:'one',lab:'Miolo',p:'Vinhos rosés e tintos, com a fotografia da garrafa em destaque e a lista organizada por país.',src:'img/04-carta-oriental/carta-rose.jpg',alt:'Abertura do miolo com a seção de vinhos rosés e tintos'},
      {t:'one',lab:'',src:'img/04-carta-oriental/carta-brancos.jpg',alt:'Abertura do miolo com a lista de vinhos brancos e ramo de flores na fotografia'}
    ]
  },
  {
    id:'vulcanici', title:'Rótulos Vulcanici', cat:'Label design', cover:'img/05-vulcanici/vulc-1400.jpg', folder:'#d17a3e',
    theme:{bg:'#0c0b0a',fg:'#f3ede6',mut:'#c7bcb0',ac:'#d17a3e',title:'#ffffff',line:'#2a211b',disp:"'Poppins',sans-serif"},
    blocks:[
      {t:'split',title:'1400 VULCANICI',sub:'Rótulo',p:'Rótulo desenvolvido para transmitir a força e a autenticidade da região de Manduria, na Itália. Inspirado nas origens vulcânicas da terra, o design une textura, relevo e acabamentos especiais para criar uma experiência sensorial única e memorável.',facts:[['Origem','Manduria, Itália'],['Uva','Primitivo'],['Classificação','Reserva'],['Edição','Special Edition']],src:'img/05-vulcanici/vulc-1400.jpg',alt:'Garrafa e detalhes do rótulo 1400 Vulcanici com hot stamping cobre'},
      {t:'split',flip:true,title:'ROSSI VULCANICI',sub:'Rótulo',p:'Rótulo desenvolvido para transmitir sofisticação e intensidade. O preto profundo e o cobre metalizado traduzem poder e elegância, enquanto o padrão topográfico em relevo remete ao terroir único da Puglia.',facts:[['Origem','Puglia, Itália'],['Uva','Primitivo'],['Classificação','Reserva'],['Edição','Special Edition']],src:'img/05-vulcanici/vulc-rossi.jpg',alt:'Garrafa e detalhes do rótulo Rossi Vulcanici preto com cobre'},
      {t:'fin',lab:'Acabamentos especiais',items:[['HOT STAMPING COBRE','Aplicado nos elementos em destaque para criar brilho e sofisticação.'],['VERNIZ LOCALIZADO','Realça detalhes específicos do design com brilho e contraste.'],['VERNIZ FOSCO NOS VEIOS','Aplicado nos veios do fundo para um efeito discreto e elegante.'],['RELEVO SECO','Textura em baixo relevo que valoriza o papel e o design.'],['PAPEL TEXTURIZADO PREMIUM','Papel especial com textura fina que remete à pedra vulcânica.']]}
    ]
  },
  {
    id:'disk-coletar', title:'Disk Coletar', cat:'Identidade visual', cover:'img/06-disk-coletar/disk-truck.jpg', folder:'#4f9a32',
    theme:{bg:'#eef0ee',fg:'#1e3034',mut:'#3a4a4c',ac:'#3f8a2a',title:'#1e3034',line:'#cfd6d1',disp:"'Poppins',sans-serif"},
    blocks:[
      {t:'hero',src:'img/06-disk-coletar/disk-logo.jpg',alt:'Logo Disk Coletar, coleta de entulho, com caçamba e folha dentro de um círculo',contain:true},
      {t:'head',title:'DISK COLETAR',sub:'Coleta de entulho',p:'Marca para uma empresa de coleta de entulho que precisa parecer sustentável, confiável e eficiente. O símbolo junta a caçamba e a folha, e o sistema se aplica em frota, uniforme, papelaria e fachada.'},
      {t:'swatches',lab:'Paleta de cores',items:[['#1e3034','Verde petróleo'],['#3a3e3d','Grafite'],['#6dae2f','Verde folha'],['#3f8a2a','Verde escuro'],['#e3e5e2','Cinza claro']]},
      {t:'type',lab:'Tipografia',items:[{name:'AB NeoStencil',role:'Primária, usada no logotipo',css:"'Poppins',sans-serif"},{name:'Myriad Pro',role:'Secundária, textos de apoio',css:"'Inter',sans-serif"}]},
      {t:'gal',lab:'Aplicações',imgs:[['img/06-disk-coletar/disk-truck.jpg','Caminhão poliguindaste com a marca'],['img/06-disk-coletar/disk-vest.jpg','Colete refletivo com o logo'],['img/06-disk-coletar/disk-cards.jpg','Cartões de visita'],['img/06-disk-coletar/disk-sign.jpg','Letreiro da fachada'],['img/06-disk-coletar/disk-bin.jpg','Caçamba estacionada com a marca']]},
      {t:'vals',items:[['Sustentável','Compromisso com o meio ambiente.'],['Confiança','Segurança e responsabilidade.'],['Eficiência','Agilidade na coleta e no transporte.'],['Profissionalismo','Equipe preparada e especializada.']]}
    ]
  },
  {
    id:'portfolio-web', title:'Portfólio online', cat:'Web design', cover:'img/07-portfolio-online/site-capa.jpg', pos:'30% 50%', folder:'#f26a1b',
    theme:{bg:'#0a0908',fg:'#f3ede6',mut:'#a89d92',ac:'#f26a1b',title:'#f6a566',line:'#2a2420',disp:"'Poppins',sans-serif"},
    blocks:[
      {t:'hero',src:'img/07-portfolio-online/site-capa.jpg',alt:'Página inicial do portfólio: título Design com intenção e esfera laranja em movimento sobre fundo preto'},
      {t:'head',title:'PORTFÓLIO ONLINE',sub:'Web design · Luiz Felipe Apostolo',p:'Site pensado para apresentar os meus projetos de forma clara e com identidade própria. Fundo preto, laranja em degradê na tipografia e movimento sutil ao percorrer a página.'},
      {t:'cols',cols:[
        {h:'Conceito',p:'Um portfólio que se comporta como parte do trabalho: poucos elementos, muito respiro e a identidade preta e laranja conduzindo a leitura.',tags:['Minimalista','Contraste','Movimento']},
        {h:'Navegação',ul:['Início, Sobre, Projetos e Contato','Cada projeto é um card que abre uma janela','Cada janela segue a identidade do próprio projeto']},
        {h:'Movimento',ul:['Esfera animada na abertura','Elementos que surgem ao rolar a página','Pequenos efeitos ao passar o cursor']}
      ]},
      {t:'swatches',lab:'Paleta de cores',items:[['#0a0908','#0A0908'],['#f3ede6','#F3EDE6'],['#f26a1b','#F26A1B'],['#f6a566','#F6A566']]},
      {t:'type',lab:'Tipografia',items:[{name:'Poppins',role:'Títulos e destaques',css:"'Poppins',sans-serif"},{name:'Inter',role:'Textos e apoio',css:"'Inter',sans-serif"}]},
      {t:'duo',lab:'Responsivo',h:'Computador e celular',p:'O layout se reorganiza para telas pequenas, mantendo a animação e a hierarquia da página.',imgs:[['img/07-portfolio-online/site-projetos.jpg','Seção de projetos no computador','Projetos no computador',2],['img/07-portfolio-online/site-mobile-2.jpg','Seção de projetos no celular','Projetos no celular',1]]},
      {t:'one',lab:'Janela de projeto',p:'Cada projeto abre em uma janela com cores e tipografia próprias, sem perder a navegação do site.',src:'img/07-portfolio-online/site-janela.jpg',alt:'Janela do projeto Glow & Shine aberta sobre o portfólio'}
    ]
  }
  /* ,{ id:'novo-projeto', title:'Nome', cat:'Categoria', cover:'img/arquivo.jpg', folder:'#f26a1b',
       theme:{bg:'#111',fg:'#f3ede6',mut:'#c7bcb0',ac:'#f26a1b',title:'#fff',line:'#2a2420',disp:"'Poppins',sans-serif"},
       blocks:[ {t:'hero',src:'img/arquivo.jpg',alt:'Descrição'}, {t:'head',title:'NOME',sub:'Tipo',p:'Texto do projeto.'} ] } */
];

/* ---------- renderers ---------- */
const $ = s => document.querySelector(s);
const imgTag = (src,alt,extra='') => `<img src="${src}" alt="${alt||''}" loading="lazy" ${extra}>`;
const R = {
  hero:b => `<div class="b full">${imgTag(b.src,b.alt,b.contain?'style="max-height:none;background:#fff"':'')}</div>`,
  head:b => `<div class="b"><h2 class="ttl">${b.title}</h2><p class="sub">${b.sub||''}</p><p class="txt">${b.p||''}</p></div>`,
  facts:b => `<div class="b"><div class="facts">${b.items.map(([k,v])=>`<div><b>${k}</b><span>${v}</span></div>`).join('')}</div></div>`,
  cols:b => `<div class="b"><div class="cols3">${b.cols.map(c=>`<div><h4>${c.h}</h4>${c.p?`<p>${c.p}</p>`:''}${c.ul?`<ul>${c.ul.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${c.tags?`<div class="tg">${c.tags.map(x=>`<span>${x}</span>`).join('')}</div>`:''}</div>`).join('')}</div></div>`,
  swatches:b => `<div class="b"><p class="lab">${b.lab||'Paleta'}</p><div class="sw">${b.items.map(([c,l])=>`<div><i style="background:${c}"></i>${l}</div>`).join('')}</div></div>`,
  type:b => `<div class="b"><p class="lab">${b.lab||'Tipografia'}</p><div class="tp">${b.items.map(i=>`<div><b style="font-family:${i.css}">${i.name}</b><small>${i.role}</small></div>`).join('')}</div></div>`,
  one:b => `<div class="b">${b.lab?`<p class="lab">${b.lab}</p>`:''}${b.p?`<p class="txt" style="margin:-4px 0 20px">${b.p}</p>`:''}<div class="one">${imgTag(b.src,b.alt,b.narrow?'style="max-width:760px;margin:0 auto"':'')}</div></div>`,
  gal:b => `<div class="b"><p class="lab">${b.lab||''}</p>${b.p?`<p class="txt" style="margin:-4px 0 20px">${b.p}</p>`:''}<div class="gal">${b.imgs.map(([s,a])=>imgTag(s,a)).join('')}</div></div>`,
  split:b => `<div class="b"><div class="two ${b.flip?'flip':''}"><div><p class="sub" style="margin:0 0 8px">${b.sub||''}</p><h2 class="ttl">${b.title}</h2><p class="txt">${b.p}</p>${b.facts?`<div class="facts">${b.facts.map(([k,v])=>`<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>`:''}</div><div class="im">${imgTag(b.src,b.alt)}</div></div></div>`,
  fin:b => `<div class="b"><p class="lab">${b.lab||''}</p><div class="fin">${b.items.map(([t,d])=>`<div><b>${t}</b>${d}</div>`).join('')}</div></div>`,
  sig:b => `<div class="b"><div class="fh"><div><p class="lab">${b.lab}</p><h3 class="ttl2">${b.h}</h3></div><p class="txt">${b.p}</p></div><div class="sigbox">${imgTag(b.src,b.alt)}</div></div>`,
  feat:b => `<div class="b"><div class="fh"><div><p class="lab">${b.lab}</p><h3 class="ttl2">${b.h}</h3></div><p class="txt">${b.p}</p></div><div class="one">${imgTag(b.src,b.alt,b.narrow?'style="max-width:560px;margin:0 auto"':'')}</div></div>`,
  duo:b => `<div class="b"><div class="fh"><div><p class="lab">${b.lab}</p><h3 class="ttl2">${b.h}</h3></div><p class="txt">${b.p}</p></div><div class="duo" style="grid-template-columns:${b.imgs.map(i=>i[3]+'fr').join(' ')}">${b.imgs.map(([s,a,c])=>`<figure>${imgTag(s,a)}<figcaption>${c}</figcaption></figure>`).join('')}</div></div>`,
  g2sigs:b => `<div class="b"><div class="fh"><div><p class="lab">${b.lab}</p><h3 class="ttl2">${b.h}</h3></div></div><div class="g2s">${b.items.map(([src,t,u,alt])=>`<figure><div><img src="${src}" alt="${alt}" loading="lazy"></div><b>${t}</b><span>${u}</span></figure>`).join('')}</div></div>`,
  g2palette:b => `<div class="b"><div class="fh"><div><p class="lab">${b.lab}</p><h3 class="ttl2">${b.h}</h3></div></div><div class="g2p">${b.items.map(([bg,fg,n,hex,u])=>`<div style="background:${bg};color:${fg}"><b>${n}</b><em>${hex}</em><span>${u}</span></div>`).join('')}</div></div>`,
  g2type:b => `<div class="b"><p class="lab">${b.lab}</p><h3 class="ttl2" style="margin-bottom:24px">${b.h}</h3><div class="g2t"><div class="g"><b style="font-family:'Cormorant Garamond',serif">Cormorant Garamond</b><span>As serifas dão presença aos títulos e às mensagens de acolhimento.</span><b style="font-family:'Montserrat',sans-serif;margin-top:22px">Montserrat</b><span>O peso regular conduz a leitura. O negrito organiza horários e serviços.</span></div><div class="s"><small>GLOW &amp; SHINE BEAUTY STUDIO</small><h4>Seu próximo<br>momento de cuidado</h4><small class="k">SEU AGENDAMENTO</small><p><span>Serviço</span><b>Corte e finalização</b></p><p><span>Horário</span><b>15h30</b></p></div></div></div>`,
  g2story:b => `<div class="b"><div class="two ${b.flip?'flip':''}"><div><p class="lab">${b.lab}</p><h3 class="ttl2" style="margin-bottom:14px">${b.h}</h3><p class="txt">${b.p}</p>${b.extra?`<div class="g2x"><img src="${b.extra}" alt="${b.xalt||''}" loading="lazy"></div>`:''}</div><div class="im">${imgTag(b.src,b.alt)}</div></div></div>`,
  g2pack:b => `<div class="b"><div class="fh"><div><p class="lab">${b.lab}</p><h3 class="ttl2">${b.h}</h3></div></div><div class="duo" style="grid-template-columns:1fr 1fr">${b.imgs.map(([s,a,c,d])=>`<figure>${imgTag(s,a)}<figcaption>${c}</figcaption><p class="txt" style="font-size:.9rem;margin-top:4px">${d}</p></figure>`).join('')}</div></div>`,
  vals:b => `<div class="b"><div class="vals">${b.items.map(([t,d])=>`<div><b>${t}</b>${d}</div>`).join('')}</div></div>`
};

/* ---------- folders ---------- */
const desk = $('#desk');
desk.innerHTML = PROJECTS.map((p,i)=>`
  <button class="card rv${p.wide?' wide':''}" style="--i:${i}" data-id="${p.id}" aria-label="Abrir projeto ${p.title}">
    <img src="${p.cover}" alt="" loading="lazy" style="object-position:${p.pos||'center'}">
    <span class="c-info"><span><b>${p.title}</b><small>${p.cat}</small></span><span class="c-go" aria-hidden="true">→</span></span>
  </button>`).join('') + `
`;
$('#count').textContent = String(PROJECTS.length).padStart(2,'0') + ' projetos.';

/* ---------- window ---------- */
const win = $('#win'), wb = $('#wb'), pathEl = $('#path');
let current = -1;
function openProject(id,fromHash){
  const i = PROJECTS.findIndex(p=>p.id===id); if(i<0) return;
  const p = PROJECTS[i]; current = i;
  const t = p.theme;
  const s = win.style;
  s.setProperty('--pbg',t.bg); s.setProperty('--pfg',t.fg); s.setProperty('--pmut',t.mut); s.setProperty('--pac',t.ac);
  s.setProperty('--ptitle',t.title); s.setProperty('--pline',t.line); s.setProperty('--pdisp',t.disp);
  const prev = PROJECTS[(i-1+PROJECTS.length)%PROJECTS.length], next = PROJECTS[(i+1)%PROJECTS.length];
  pathEl.innerHTML = `<b>${p.title}</b> &nbsp;·&nbsp; ${p.cat}`;
  wb.innerHTML = p.blocks.map((b,k)=>R[b.t](b).replace('class="b','style="--i:'+k+'" class="b')).join('') +
    (PROJECTS.length>1 ? `<div class="pn"><button type="button" data-go="${prev.id}">← ${prev.title}</button><button type="button" data-go="${next.id}">${next.title} →</button></div>` : '');
  wb.scrollTop = 0;
  if(!win.open){ win.showModal(); document.documentElement.style.overflow='hidden'; }
  if(!fromHash && location.hash !== '#'+id) location.hash = id;
}
function closeProject(){ if(win.open) win.close(); }
win.addEventListener('close',()=>{
  document.documentElement.style.overflow=''; current=-1;
  if(PROJECTS.some(p=>'#'+p.id===location.hash)) location.hash='projetos';
});
win.addEventListener('click',e=>{ if(e.target===win) closeProject(); });
$('#close').addEventListener('click',closeProject);
wb.addEventListener('click',e=>{ const b=e.target.closest('[data-go]'); if(b) openProject(b.dataset.go); });
desk.addEventListener('click',e=>{ const f=e.target.closest('.card[data-id]'); if(f) openProject(f.dataset.id); });
window.addEventListener('hashchange',()=>{
  const id = location.hash.slice(1);
  if(PROJECTS.some(p=>p.id===id)) openProject(id,true); else closeProject();
});
if(PROJECTS.some(p=>p.id===location.hash.slice(1))) openProject(location.hash.slice(1),true);

/* ---------- motion ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* orb: the PNG is sliced into scanlines that ripple with time, scroll speed and pointer */
const cv=$('#orb'), cx=cv.getContext('2d'), oi=new Image();
let orbReady=false, energy=0, px=0;
function sizeOrb(){ if(!orbReady) return; const dpr=Math.min(devicePixelRatio||1,2), w=cv.clientWidth; cv.width=Math.round(w*dpr); cv.height=Math.round(w*dpr*oi.height/oi.width); }
function drawOrb(t){
  if(!orbReady) return;
  const W=cv.width,H=cv.height,step=Math.max(2,Math.round(W/260)),sh=oi.height/H;
  cx.clearRect(0,0,W,H);
  const amp=W*(.004+energy*.03);
  for(let y=0;y<H;y+=step){
    const n=y/H;
    const dx=Math.sin(t*.0014+n*8)*amp + Math.sin(t*.0009+n*21)*amp*.4 + px*(.5-n)*W*.07;
    cx.drawImage(oi,0,y*sh,oi.width,step*sh+1,dx,y,W,step+1);
  }
}
oi.onload=()=>{ orbReady=true; cv.style.aspectRatio=oi.width+'/'+oi.height; sizeOrb(); drawOrb(0); };
oi.src='img/00-geral/hero-orb.png';
addEventListener('resize',sizeOrb);

const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
document.querySelectorAll('.rv,.mask').forEach(el=>io.observe(el));

if(!reduce){
  const bar=$('#bar'), pars=[...document.querySelectorAll('[data-par]')];
  const mqs=[...document.querySelectorAll('.mq div')].map(el=>{ el.innerHTML += el.innerHTML; return {el,dir:+el.dataset.dir,x:0,w:0}; });
  const measure=()=>mqs.forEach(m=>m.w=m.el.scrollWidth/2);
  measure(); addEventListener('resize',measure); if(document.fonts) document.fonts.ready.then(measure);
  let last=scrollY, vel=0;
  (function tick(){
    const y=scrollY; vel = vel*.88 + (y-last)*.12; last=y;
    const max=document.documentElement.scrollHeight-innerHeight;
    bar.style.setProperty('--p', max>0 ? (y/max).toFixed(4) : 0);
    document.documentElement.style.setProperty('--sc', y);
    for(const el of pars){
      const r=el.getBoundingClientRect();
      if(r.bottom<-200||r.top>innerHeight+200) continue;
      el.style.setProperty('--py', ((r.top+r.height/2-innerHeight/2)*parseFloat(el.dataset.par)).toFixed(1)+'px');
    }
    for(const m of mqs){
      m.x += m.dir*(.7+Math.min(Math.abs(vel),40)*.35) * (vel<0?-1:1);
      if(m.w){ m.x = ((m.x % m.w) - m.w) % m.w; }
      m.el.style.transform=`translate3d(${m.x.toFixed(1)}px,0,0)`;
    }
    energy += (Math.min(Math.abs(vel)/25,1)-energy)*.08;
    drawOrb(performance.now());
    requestAnimationFrame(tick);
  })();
  const stageEl=document.querySelector('.stage');
  addEventListener('pointermove',e=>{ const r=stageEl.getBoundingClientRect(); const d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2)); px=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(r.width*.6))); energy=Math.max(energy,Math.max(0,1-d/(r.width))*.5); });
  desk.addEventListener('pointermove',e=>{ const c=e.target.closest('.card[data-id]'); if(!c) return; const r=c.getBoundingClientRect(); c.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*7).toFixed(2)+'deg'); c.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*7).toFixed(2)+'deg'); });
  desk.addEventListener('pointerout',e=>{ const c=e.target.closest('.card[data-id]'); if(c){ c.style.setProperty('--rx','0deg'); c.style.setProperty('--ry','0deg'); } });

  if(matchMedia('(hover:hover)').matches){
    const g=$('#cglow'); let tx=0,ty=0,gx=0,gy=0,on=false;
    addEventListener('pointermove',e=>{ tx=e.clientX; ty=e.clientY; if(!on){ on=true; gx=tx; gy=ty; g.classList.add('on'); } });
    (function follow(){ gx+=(tx-gx)*.12; gy+=(ty-gy)*.12; g.style.transform=`translate3d(${gx}px,${gy}px,0)`; requestAnimationFrame(follow); })();
  }
}
