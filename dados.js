/* ============================================================
   MALDIÇÃO DE STRAHD — Mesa do Mestre
   Conteúdo: Casa da Morte (Apêndice B) e Vila de Baróvia (Cap. 3)
   Resumos próprios para mesa. Os textos de leitura em voz alta
   ficam referenciados pela página do PDF, não copiados.
   ============================================================ */

const MAPAS = {
  vila:        { nome:'Vila de Baróvia',                 img:'maps/vila.jpg',            w:1300, h:1817, cols:24, escala:'1 quadrado = 12 m (40 pés)', pag:43 },
  igrejaT:     { nome:'Igreja — térreo (E5a–E5f)',       img:'maps/igreja-terreo.jpg',   w:800,  h:1155, cols:18, escala:'1 quadrado = 1,5 m', pag:47 },
  igrejaG:     { nome:'Igreja — galeria subterrânea',    img:'maps/igreja-galeria.jpg',  w:800,  h:1155, cols:18, escala:'1 quadrado = 1,5 m', pag:47 },
  dh1:         { nome:'Casa da Morte — 1º andar',        img:'maps/andar1.jpg',          w:760,  h:1323, cols:16, escala:'1 quadrado = 1,5 m', pag:217 },
  dh2:         { nome:'Casa da Morte — 2º andar',        img:'maps/andar2.jpg',          w:760,  h:1359, cols:16, escala:'1 quadrado = 1,5 m', pag:217 },
  dh3:         { nome:'Casa da Morte — 3º andar',        img:'maps/andar3.jpg',          w:760,  h:1330, cols:16, escala:'1 quadrado = 1,5 m', pag:217 },
  dhSotao:     { nome:'Casa da Morte — sótão',           img:'maps/sotao.jpg',           w:760,  h:1365, cols:16, escala:'1 quadrado = 1,5 m', pag:217 },
  dhMasmorra:  { nome:'Casa da Morte — masmorra',        img:'maps/masmorra.jpg',        w:900,  h:2828, cols:18, escala:'1 quadrado = 1,5 m', pag:217 }
};

/* --------- Criaturas usadas nestes dois capítulos ---------- */
const BESTIARIO = {
  'armadura-animada':  { nome:'Armadura animada',        nd:'1',   pv:33,  ca:18, ref:'Manual dos Monstros' },
  'vassoura-animada':  { nome:'Vassoura animada de ataque', nd:'1/4', pv:17, ca:15, ref:'Apêndice D, p. 229' },
  'espectro':          { nome:'Espectro',                 nd:'1',   pv:22,  ca:12, ref:'Manual dos Monstros' },
  'fantasma-crianca':  { nome:'Fantasma (Rose ou Thorn)', nd:'3',   pv:35,  ca:11, ref:'MM, modificado: Pequeno, LB, 35 PV, sem Aspecto Horripilante' },
  'enxame-insetos':    { nome:'Enxame de insetos (centopeias)', nd:'1/2', pv:22, ca:12, ref:'Manual dos Monstros' },
  'grick':             { nome:'Grick',                    nd:'2',   pv:27,  ca:14, ref:'Manual dos Monstros' },
  'carnical':          { nome:'Carniçal',                 nd:'1',   pv:22,  ca:12, ref:'Manual dos Monstros' },
  'sombra':            { nome:'Sombra',                   nd:'1/2', pv:16,  ca:12, ref:'Manual dos Monstros' },
  'mimico':            { nome:'Mímico',                   nd:'2',   pv:58,  ca:12, ref:'Manual dos Monstros' },
  'livido':            { nome:'Lívido (ghast)',           nd:'2',   pv:36,  ca:13, ref:'Manual dos Monstros' },
  'arbusto-errante':   { nome:'Arbusto errante (Lorghoth, o Decadente)', nd:'5', pv:85, ca:15, ref:'Manual dos Monstros' },
  'enxame-ratos':      { nome:'Enxame de ratos',          nd:'1/4', pv:24,  ca:10, ref:'Manual dos Monstros' },
  'cria-vampirica':    { nome:'Cria vampírica (Doru)',    nd:'5',   pv:82,  ca:15, ref:'Manual dos Monstros' },
  'zumbi-strahd':      { nome:'Zumbi de Strahd',          nd:'1/4', pv:30,  ca:8,  ref:'Apêndice D, p. 242' },
  'plebeu':            { nome:'Plebeu',                   nd:'0',   pv:4,   ca:10, ref:'Manual dos Monstros' },
  'veterano':          { nome:'Veterano (Ismark)',        nd:'3',   pv:58,  ca:17, ref:'Manual dos Monstros' },
  'nobre':             { nome:'Nobre (Ireena, 14 PV)',    nd:'1/8', pv:14,  ca:15, ref:'Manual dos Monstros' },
  'acolito':           { nome:'Acólito (Donavich)',       nd:'1/4', pv:9,   ca:10, ref:'Manual dos Monstros' },
  'gladiador':         { nome:'Gladiador (Parriwimple)',  nd:'5',   pv:112, ca:14, ref:'MM, INT 6, sem escudo' },
  'bruxa-noite':       { nome:'Bruxa da noite (Morgantha)', nd:'5', pv:67,  ca:17, ref:'Manual dos Monstros' }
};

/* ------------------------- PdMs ---------------------------- */
const NPCS = [
  { id:'rose-thorn', nome:'Rose e Thorn Durst', cap:'casa-morte', tag:'Crianças / fantasmas', bloco:'fantasma-crianca',
    resumo:'Rosavalda (10) e Thornboldt (7). Fora da casa são <b>ilusões</b> criadas pela casa para atrair o grupo — somem se forem atacadas ou forçadas a entrar. No sótão (área 20) são os <b>fantasmas</b> de verdade, e esses sabem que estão mortos.',
    quer:'As ilusões querem que alguém tire o "monstro" do porão. Os fantasmas não querem que mexam nos brinquedos deles e temem ser abandonados.',
    sabe:['Acham que há um monstro no porão (eram os gritos das vítimas do culto).','Acham que há um bebê, Walter, no berçário do 3º andar — é mentira.','Os pais são Gustav e Elisabeth Durst.','Os fantasmas contam que morreram de fome trancados no sótão e que há uma porta secreta lá.'],
    dica:'Só descansam em paz se os ossinhos deles (área 20) forem postos nos caixões das criptas 23E e 23F. Quem fizer isso ganha <b>inspiração</b>.' },

  { id:'durst', nome:'Gustav e Elisabeth Durst', cap:'casa-morte', tag:'Líderes do culto / lívidos', bloco:'livido',
    resumo:'Donos da casa e líderes do culto. Hoje são dois <b>lívidos</b> escondidos em cavidades atrás das paredes de terra da área 34 (marcados com X no mapa). Usam vestes negras esfarrapadas.',
    quer:'Atacam se alguém tirar qualquer item do baú da área 34.',
    sabe:[], dica:'Trancaram os próprios filhos no sótão e os esqueceram lá. Gustav teve um caso com a babá, que gerou Walter, natimorto; o culto matou a babá.' },

  { id:'ismark', nome:'Ismark Kolyanovich', cap:'vila', tag:'Aliado — "o Menor"', bloco:'veterano',
    resumo:'Filho do burgomestre morto. Está sozinho bebendo na taverna (E2). Não é melancólico como os outros barovianos: convida o grupo para sentar e paga o vinho.',
    quer:'Que escoltem a irmã adotiva <b>Ireena</b> até Vallaki, longe da vista do castelo. Sabe que é um risco, mas ouviu que Vallaki é bem defendida.',
    sabe:['Tudo o que qualquer baroviano sabe.','Que Strahd é atraído por Ireena, sem saber o motivo.','Reconhece a letra do pai — se mostrarem a carta do gancho "Pedido de Ajuda", confirma que não foi o pai quem escreveu.'],
    dica:'Passou a vida treinando para enfrentar Strahd. Aceita viajar com o grupo <b>depois</b> que Ireena estiver segura. Conta como membro do grupo para dividir XP, mas não ganha XP.' },

  { id:'ireena', nome:'Ireena Kolyana', cap:'vila', tag:'Peça central da trama', bloco:'nobre',
    resumo:'Jovem de cabelos castanho-avermelhados, filha adotiva do burgomestre. Já foi mordida <b>duas vezes</b> por Strahd. Os moradores a temem e a evitam. Vontade firme, ajuda o grupo do jeito que puder.',
    quer:'Proteção. Só aceita sair da vila depois que o pai for enterrado como manda o costume.',
    sabe:['Não lembra o próprio passado nem como chegou a Baróvia.','Dos encontros com Strahd só lembra a fome nos olhos dele — o resto é névoa do encanto vampírico.','Lobos e coisas piores atacaram a casa noite após noite durante semanas; o coração do burgomestre não aguentou e ele morreu há três dias.','Desde a morte do pai, a casa parou de ser atacada.'],
    dica:'Só abre a porta da mansão se Ismark estiver junto, com boa interpretação, ou com Carisma (Enganação ou Persuasão) CD 15. Carrega a alma de Tatyana — Strahd quer transformá-la e trancá-la nas criptas.' },

  { id:'donavich', nome:'Donavich', cap:'vila', tag:'Sacerdote da igreja (E5)', bloco:'acolito',
    resumo:'Sacerdote da vila, com a voz rouca de tanto rezar. Está insano. Prendeu o próprio filho, Doru, na galeria subterrânea e reza dia e noite esperando que os deuses digam como poupá-lo.',
    quer:'Salvar Doru sem destruí-lo. Se o grupo parecer decidido a matar o filho, ele tenta impedir. Se Doru morrer, desaba em desespero.',
    sabe:['Ireena não é filha natural de Kolyan: ele a achou menina, à margem dos Bosques de Svalich, perto do Pilar de Ravenloft, sem lembrança do passado.','Toda meia-noite os espíritos de aventureiros mortos saem do cemitério em procissão rumo ao castelo.','Perdeu a chave do cadeado do alçapão (E5d).'],
    dica:'Se levarem o corpo de Kolyan, ele pede ajuda para enterrá-lo ao amanhecer (E6) e reza ao Senhor da Alvorada. Depois sugere levar Ireena para a Abadia de Santa Markóvia em Krezk ou, na falta, para Vallaki — <b>ele não sabe que a Abadia virou um covil do mal</b>.' },

  { id:'doru', nome:'Doru', cap:'vila', tag:'Cria vampírica (E5g)', bloco:'cria-vampirica',
    resumo:'Filho de Donavich. Há pouco mais de um ano, aos vinte, invadiu o Castelo Ravenloft em revolta junto com outros moradores, atraídos por um mago de vestes negras vindo de longe. O mago morreu pelas mãos de Strahd; Doru voltou como cria vampírica.',
    quer:'Sangue. Não se alimenta desde que foi preso e chama pelo pai o tempo todo.',
    sabe:['O que aconteceu na revolta e no castelo — conta se for contido e prometerem sangue, se for ameaçado de destruição, ou se for morto e revivido.'],
    dica:'Ataca um personagem sozinho; com o grupo junto, evita o confronto e tenta fugir. Se impedirem a fuga, parte para cima. <b>Se o Tarokka indicar um tesouro aqui</b>, ele está num baú mofado no canto sudoeste, destrancado e sem armadilha.' },

  { id:'mary', nome:'Mary Maluca', cap:'vila', tag:'Moradora (E3)', bloco:'plebeu',
    resumo:'Está no centro de um quarto do segundo andar, segurando uma boneca deformada, perdida na própria tristeza. Mal reconhece quem entra.',
    quer:'A filha de volta. Não fala com quem chega com raiva, mas responde, hesitante, a quem for gentil.',
    sabe:['Escondeu a filha Gertruda dentro de casa a vida inteira.','Gertruda, hoje adolescente, saiu de casa há uma semana e sumiu.'],
    dica:'O destino de Gertruda está na área K42 do castelo. A boneca é um Blinsky: tem uma etiqueta na bainha com "Não é Divertido, Não é Blinsky!".' },

  { id:'bildrath', nome:'Bildrath Cantemir', cap:'vila', tag:'Comerciante (E1)', bloco:'plebeu',
    resumo:'Dono da única loja aberta da vila. Vende itens da tabela de Equipamento de Aventura com preço abaixo de 25 po — e cobra <b>dez vezes</b> o valor de tabela.',
    quer:'Lucro. Nunca pechincha: "se você precisa mesmo, vai pagar por isso". Não oferece abrigo a ninguém.',
    sabe:['Negocia com os Vistani quando eles passam.'],
    dica:'Se apertarem Bildrath, ele chama o sobrinho <b>Parriwimple</b> (gladiador, INT 6, sem escudo, CA 14). Parriwimple é simplório e dedicado ao tio; só segue o grupo se Bildrath mandar.' },

  { id:'arik', nome:'Arik Lorensk', cap:'vila', tag:'Taverneiro (E2)', bloco:'plebeu',
    resumo:'Homem pequeno e gorducho. Limpa copos sem parar; quando acaba, recomeça. Anota pedidos numa voz monótona e volta a limpar.',
    quer:'Nada. Ignora qualquer tentativa de interrogatório.',
    sabe:[], dica:'Copo pequeno de vinho: 1 pc. Jarro: 1 pp.' },

  { id:'vistanis-taverna', nome:'Alenka, Mirabel e Sorvia', cap:'vila', tag:'Donas da taverna / espiãs', bloco:'plebeu',
    resumo:'Três espiãs Vistani sentadas à mesa perto da porta da frente. São as donas da taverna e só se importam que as contas sejam pagas.',
    quer:'Que paguem a conta. Fora isso, demonstram pouco interesse.',
    sabe:['Sugerem procurar Madame Eva (Cap. 2, área G) para a leitura da sorte — mas só se o grupo chegar acompanhado de outro Vistani.'],
    dica:'São <b>espiãs de Strahd</b>. O que acontecer na taverna chega a ele.' },

  { id:'morgantha', nome:'Morgantha', cap:'vila', tag:'Bruxa da noite disfarçada', bloco:'bruxa-noite',
    resumo:'Chega do Velho Moedor de Ossos disfarçada de velhinha empurrando um carrinho, vendendo <b>pastéis dos sonhos</b> a 1 po cada. Vai de porta em porta.',
    quer:'Crianças. Se observarem um tempo, ela recebe como pagamento o menino Lucian Jarov, de sete anos, arranca-o dos pais chorando, enfia num saco e volta tranquila para o moinho.',
    sabe:['Strahd domina a terra e o tempo, e os Vistani estão entre os espiões dele.','Há acampamento Vistani no Lago Tser (Cap. 2, área G) e outro na periferia de Vallaki (Cap. 5, área N9).','Os cavaleiros caídos da Ordem do Dragão de Prata são inimigos mortos-vivos de Strahd, numa mansão em ruínas a oeste de Vallaki (Cap. 7).','O segredo mais bem guardado de Strahd é o Templo Âmbar, nas montanhas, alcançável pela Passagem Tsolenka (Caps. 9 e 13).'],
    dica:'Evita o grupo e só luta em legítima defesa. Se exigirem o menino, ela entrega a contragosto — sabe que pode voltar depois. Entrega as informações acima em troca da vida.' }
];

/* ---------------------- Capítulos --------------------------- */
const CAPITULOS = [
  {
    id:'casa-morte',
    titulo:'Casa da Morte',
    sub:'Apêndice B · níveis 1 → 3 · pp. 211–221',
    mapas:['dh1','dh2','dh3','dhSotao','dhMasmorra'],
    intro:'Mini-aventura de abertura, na casa assombrada da área E7 da vila. Vale por si só: a casa é consciente, quer continuar o trabalho do culto e atrai visitantes para a ruína. Enquanto ela durar, as brumas bloqueiam qualquer tentativa de explorar outro lugar do domínio.',
    blocos:[
      { t:'Como começar', c:'Use o gancho "Nevoeiro Rastejante" (Cap. 1) — é o que menos distrai. As brumas puxam o grupo pela estrada (área A) até a vila (área E). Na rua, Rose e Thorn choram apontando para a casa. Quem ficar do lado de fora vê a névoa engolindo o resto da vila: sobra pouca escolha além de entrar. A névoa para na porta da casa, mas engole qualquer um lá fora.' },
      { t:'Marcos de nível', c:'<b>2º nível:</b> ao conseguir acesso à escada secreta do sótão (área 21).<br><b>3º nível:</b> ao escapar da casa (ver Conclusão). Nesta mini-aventura o nível sobe por marco, não por matar monstros.' },
      { t:'Características da casa', c:'A casa percebe tudo e todos lá dentro. Quatro andares, incluindo o sótão, com duas varandas no 3º. Pisos de madeira; janelas com dobradiças que arqueiam para fora.<br><br>1º e 2º andares: sem poeira, madeira lubrificada, cortinas e papel de parede intactos, móveis parecendo novos. 3º andar e sótão: tudo velho, empoeirado e coberto de teia.<br><br>Pé-direito: 3 m no 1º, 3 m no 2º, 2 m no 3º, 3 m no sótão. Nenhum cômodo está aceso na chegada.<br><br>Dá para incendiar a casa, mas a destruição é temporária: em alguns dias ela se reconstrói sozinha (2d6 horas para completar). Itens levados embora não voltam, mortos-vivos destruídos não voltam, e a masmorra não se repara.' },
      { t:'Características da masmorra', c:'Escavada em terra, argila e rocha. Túneis de 1,2 m de largura por 2,1 m de altura, com vigas a cada 1,5 m. Salas com 2,4 m de altura e postes de madeira — menos a área 38, com teto de 4,8 m sobre pilares de pedra. É escuro: quem não tem visão no escuro precisa de luz própria.<br><br>Pegadas humanas de séculos atrás levam a todos os caminhos.' },
      { t:'Canto fantasmagórico', c:'Desde a chegada à masmorra ouve-se um canto incessante. Só dá para apontar a direção nas áreas 26 ou 29, e só dá para entender as palavras na área 35: <i>"Ele é o Ancestral. Ele é a Terra."</i>' },
      { t:'História (só para o mestre)', c:'A família rica que construiu a casa praticava artes sombrias e expandiu um pequeno culto. Saqueavam visitantes, sacrificavam gente em rituais e faziam banquetes sobre os cadáveres.<br><br>Quando Strahd chegou, os cultistas o trataram como um messias enviado pelos Poderes das Trevas. Ele os julgou indignos e os rejeitou. Pior: o culto capturou um bando de aventureiros que Strahd havia atraído para o domínio como brinquedos dele — e Strahd matou todos os cultistas por terem matado seus brinquedos.' }
    ],
    areas:[
      { id:'1', nome:'Entrada', local:'1º andar', mapa:'dh1', pag:213,
        res:'Portão de ferro forjado destrancado, de dobradiças rangentes, no arco de um pórtico de pedra (1A). Lamparinas de óleo penduradas por correntes ladeiam portas de carvalho que abrem para a sala de espera (1B).',
        det:['Na parede sul da sala de espera: um escudo com o brasão da família — um moinho de vento dourado estilizado em campo vermelho — ladeado por retratos de aristocratas de rosto impassível (os Durst mortos).','Portas duplas de mogno com painéis de vitral levam ao salão principal (2A).'],
        nota:'Rose e Thorn podem ser convencidos a esperar no pórtico (1A) enquanto o grupo examina a casa.' },

      { id:'2', nome:'Salão Principal', local:'1º andar', mapa:'dh1', pag:213,
        res:'Salão (2A) atravessando a largura da casa, com lareira de mármore negro numa ponta e escadaria de mármore vermelho na outra. Acima da lareira, uma espada longa não mágica com um camafeu de moinho de vento no punho.',
        testes:[{t:'Sabedoria (Percepção) CD 12',r:'Nos painéis esculpidos com videiras, flores, ninfas e sátiros, percebe serpentes e crânios discretamente tecidos nos desenhos.'}],
        det:['O vestiário (2B) tem vários mantos pretos em ganchos e um chapéu alto numa prateleira alta.','O painel decorativo acompanha a escada subindo para o 2º andar.'] },

      { id:'3', nome:'Canil de Lobos', local:'1º andar', mapa:'dh1', pag:213,
        res:'Sala de painéis de carvalho com cara de recanto de caçador: cabeça de veado sobre a lareira, três lobos empalhados pelos cantos, poltronas cobertas de pele, barril de vinho e lustre.',
        det:['Armário leste trancado — Destreza CD 15 com ferramentas de ladrão. Dentro: besta pesada, besta leve, besta de mão e 20 virotes para cada.','Armário norte destrancado: caixinha com baralho de cartas e taças de vinho.'],
        segredo:'<b>Alçapão</b> escondido no canto sudoeste do chão. Não pode ser detectado nem aberto até que alguém chegue pelo lado de baixo (área 32) — até lá a casa o esconde sobrenaturalmente.' },

      { id:'4', nome:'Cozinha e despensa', local:'1º andar', mapa:'dh1', pag:214,
        res:'Cozinha arrumada (4A) com louça e utensílios nas prateleiras, mesa de trabalho e forno de pedra abobadado. Atrás do fogão, uma porta fina leva à despensa bem abastecida (4B).',
        det:['A comida da despensa parece fresca e tem gosto agradável.'],
        segredo:'<b>Aparador (criado-mudo):</b> eixo de pedra de 70 cm atrás de uma portinha no canto sudoeste, com caixa de elevador e mecanismo manual de corda e polia. Liga 4A ↔ 7A (quartos dos empregados) ↔ 12A (quarto principal). Um sino de bronze na parede é acionado por botões nas outras áreas. Personagem Pequeno cabe na caixa com Destreza (Acrobacia) CD 10; o mecanismo aguenta até 70 kg.' },

      { id:'5', nome:'Sala de Jantar', local:'1º andar', mapa:'dh1', pag:214,
        res:'Mesa de mogno esculpida com oito cadeiras altas, lustre de cristal, prataria e cristais polidos. Sobre a lareira de mármore, uma pintura de um vale alpino.',
        testes:[{t:'Sabedoria (Percepção) CD 12',r:'Nos painéis de cervos entre árvores, vê rostos retorcidos nos troncos e lobos espreitando na folhagem.'}],
        nota:'A prata embaça, o cristal quebra, o retrato desbota e a tapeçaria apodrece se forem tirados da casa.' },

      { id:'6', nome:'Salão Superior', local:'2º andar', mapa:'dh2', pag:214,
        res:'Salão elegante com lamparinas nas paredes. Sobre a lareira, o retrato da família Durst: Gustav e Elisabeth com Rose e Thorn sorridentes. No colo do pai, um bebê enrolado — que a mãe olha com um toque de desprezo.',
        testes:[{t:'Sabedoria (Percepção) CD 12',r:'Nas portas esculpidas com jovens "dançando", vê que na verdade eles lutam contra enxames de morcegos.'}],
        det:['Armaduras em pé ladeiam as portas leste e oeste, cada uma com lança e elmo de viseira em cabeça de lobo.','A escadaria de mármore vermelho segue subindo para a área 11. Dá para sentir uma corrente de ar frio descendo os degraus.'] },

      { id:'7', nome:'Quarto dos Empregados', local:'2º andar', mapa:'dh2', pag:214,
        res:'Quarto sem decoração (7A) com duas camas de colchão de palha e armários de calçado vazios. No armário ao lado (7B), uniformes de empregados bem limpos.',
        segredo:'Criado-mudo no canto da parede oeste, com botão que toca o sininho da cozinha (4A).' },

      { id:'8', nome:'Biblioteca', local:'2º andar', mapa:'dh2', pag:214,
        res:'Escrivaninha de mogno e cadeira de encosto alto diante da lareira, com um quadro de um moinho de vento sobre um penhasco. Estantes do chão ao teto na parede sul e escada de madeira com rodinhas. O dono da casa passava horas aqui antes de enlouquecer.',
        det:['Na mesa: lamparina, tinta, pena, um barrilzinho de pólvora e um kit de carta com vela de lacre vermelha, quatro folhas de pergaminho e um selo de madeira com o moinho de vento dos Durst.','Gaveta da mesa: uma <b>chave de ferro</b>, que destranca a porta da área 20.','Centenas de volumes de história, guerra e alquimia, além de primeiras edições de poesia e ficção. Apodrecem se saírem da casa.'],
        testes:[{t:'Sabedoria (Percepção) CD 13',r:'Identifica o livro falso de capa vermelha e lombada branca que serve de interruptor da porta secreta.'}],
        segredo:'<b>Porta secreta</b> atrás de uma prateleira, abre puxando o livro falso. Se não for travada aberta, molas nas dobradiças a fecham sozinha. Dá para a área 9.' },

      { id:'9', nome:'Sala Secreta', local:'2º andar', mapa:'dh2', pag:215,
        res:'Estantes com tomos sobre rituais de invocação de diabos e rituais necromânticos de um culto chamado Os Sacerdotes de Osybus. Um baú pesado de madeira com pés de ferro encostado na parede sul, tampa meio fechada, com um esqueleto de armadura de couro saindo de dentro.',
        testes:[{t:'Inteligência (Arcana) CD 12',r:'Depois de 1 hora estudando: os rituais são falsos.'}],
        det:['O esqueleto é de um aventureiro que disparou uma armadilha de dardo envenenado — três dardos continuam cravados na armadura e na caixa torácica. O mecanismo não funciona mais.','Na mão esquerda do esqueleto, <b>a carta de Strahd</b> (ver Folhetos, p. 254): ele nega ser um messias, chama os cultistas de vermes que se contorcem na terra dele, lembra que o dono da casa abandonou o amor pela loucura, teve um caso e gerou um filho natimorto — e recusa salvá-lo da miséria.'],
        tesouro:'Três livros em branco de capa de couro preto (25 po cada), três pergaminhos de magia (<i>bênção</i>, <i>proteção contra veneno</i> e <i>arma espiritual</i>), a escritura da casa, a escritura de um moinho de vento (o Velho Moedor de Ossos, Cap. 6) e um testamento assinado por Gustav e Elisabeth deixando tudo para Rose e Thorn. Envelhecem muito se saírem da casa, mas permanecem íntegros.',
        gatilho:'Achar a carta de Strahd é uma das <b>duas formas</b> de a casa revelar a escada secreta (área 21).' },

      { id:'10', nome:'Conservatório', local:'2º andar', mapa:'dh2', pag:215,
        res:'Salão decorado com lustre de bronze, cadeiras estofadas e tapeçarias de vitral com gente bonita cantando e tocando. Um cravo com banco no canto noroeste e uma harpa grande perto da lareira.',
        det:['As estatuetas de alabastro de dançarinos sobre a lareira: várias são esculturas de esqueletos bem vestidos.'] },

      { id:'11', nome:'Varanda (topo da escadaria)', local:'3º andar', mapa:'dh3', pag:215,
        res:'Quem sobe a escadaria de mármore vermelho até o fim chega a uma varanda empoeirada com uma <b>armadura de placas negra</b> encostada na parede, envolta em teias.',
        criaturas:[{k:'armadura-animada', q:1, nota:'Ataca assim que sofrer dano ou alguém chegar a 1,5 m. Luta até ser destruída.'}],
        testes:[{t:'Sabedoria (Percepção) CD 12',r:'Nos painéis de árvores e folhas caindo, nota cadáveres minúsculos pendurados e vermes saindo do chão.'},{t:'Sabedoria (Percepção) CD 15',r:'Acha a porta secreta da parede oeste.'}],
        segredo:'<b>Porta secreta</b> na parede oeste: abre fácil e revela uma escada de madeira cheia de teia que sobe até o sótão.' },

      { id:'12', nome:'Suíte principal', local:'3º andar', mapa:'dh3', pag:215,
        res:'Portas duplas com vitral de moinhos de vento. Quarto empoeirado e cheio de teia (12A): cama de dossel, dois guarda-roupas vazios, penteadeira com espelho e caixa de joias, tapete de pele de tigre apodrecendo e, sobre a lareira, o retrato de Gustav e Elisabeth.',
        det:['Uma porta de frente para o pé da cama tem espelho de corpo inteiro e abre para um armário vazio (12B).','Uma porta do salão leva à varanda externa (12C).','Criado-mudo no canto oeste, com botão que toca o sino da área 4A.'],
        tesouro:'Caixa de joias de prata com filigrana de ouro (75 po), contendo três anéis de ouro (25 po cada) e um colar de platina fina com pingente de topázio (<b>750 po</b>).' },

      { id:'13', nome:'Banheiro', local:'3º andar', mapa:'dh3', pag:216,
        res:'Banheira de madeira com pés de garra, fogãozinho de ferro com chaleira e um barril sob uma torneira na parede leste. O encanamento vinha de uma cisterna no telhado e não funciona mais.' },

      { id:'14', nome:'Depósito', local:'3º andar', mapa:'dh3', pag:216,
        res:'Prateleiras empoeiradas com lençóis e cobertores dobrados e barras velhas de sabão.',
        criaturas:[{k:'vassoura-animada', q:1, nota:'Encostada na parede mais distante da entrada, coberta de teia. Ataca qualquer criatura que chegue a 1,5 m.'}] },

      { id:'15', nome:'Suíte da babá', local:'3º andar', mapa:'dh3', pag:216,
        res:'Quarto elegante tomado de poeira e teia (15A), com porta para o berçário (15B) e portas duplas de vitral para uma varanda com vista para a frente da casa (15C).',
        det:['O quarto era da babá. O dono da casa teve um caso com ela, o que gerou um bebê natimorto chamado <b>Walter</b>. O culto matou a babá pouco depois.','O berçário tem um berço coberto por uma mortalha negra. Sob ela, um pacote firmemente embrulhado do tamanho de um bebê — quem desembrulha não acha nada dentro.'],
        criaturas:[{k:'espectro', q:1, nota:'O espírito da babá. Manifesta-se e ataca quando alguém abre a porta do berçário — a não ser que já tenha sido derrotado na área 18. Parece uma jovem esquelética e aterrorizada; não fala e não pode ser interpelada.'}],
        testes:[{t:'Sabedoria (Percepção) CD 12',r:'No espelho de moldura de hera e bagas, nota globos oculares entre as bagas.'},{t:'Sabedoria (Percepção) CD 15',r:'Acha a porta secreta atrás do espelho.'}],
        segredo:'<b>Porta secreta</b> atrás do espelho: escada de madeira coberta de teia subindo para o sótão.' },

      { id:'16', nome:'Sótão de pedra', local:'Sótão', mapa:'dhSotao', pag:216,
        res:'Salão vazio, cheio de poeira e teia.',
        segredo:'<b>Porta bloqueada:</b> a porta da área 20 está fechada com cadeado. A chave está na biblioteca (área 8), mas dá para abrir com ferramentas de ladrão e Destreza CD 15.' },

      { id:'17', nome:'Quarto de repouso', local:'Sótão', mapa:'dhSotao', pag:216,
        res:'Cama delgada, criado-mudo, fogãozinho de ferro, escrivaninha com tamborete, guarda-roupa vazio e cadeira de balanço. No parapeito da janela norte, uma boneca sorridente de vestido amarelo, coberta de teia como um véu de casamento.' },

      { id:'18', nome:'Depósito do sótão', local:'Sótão', mapa:'dhSotao', pag:216,
        res:'Câmara empoeirada cheia de móveis antigos — cadeiras, casacos, espelhos de corpo, manequins — todos cobertos por lençóis brancos. Perto de um fogão de ferro, sob um dos lençóis, um baú de madeira destrancado com os <b>restos mortais da babá</b> envoltos num lençol manchado de sangue seco.',
        testes:[{t:'Sabedoria (Medicina) CD 14',r:'A mulher foi esfaqueada até a morte, com múltiplas facadas.'}],
        criaturas:[{k:'espectro', q:1, nota:'Se mexerem nos restos, o espectro da babá aparece e ataca — a não ser que já tenha sido derrotado na área 15.'}],
        segredo:'<b>Porta secreta</b> na parede leste: só aparece quando certas condições forem atendidas (ver área 21).' },

      { id:'19', nome:'Quarto de repouso', local:'Sótão', mapa:'dhSotao', pag:216,
        res:'Sala tomada de teia com cama pequena, mesa de cabeceira, cadeira de balanço, guarda-roupa vazio e um fogãozinho de ferro.' },

      { id:'20', nome:'Quarto das crianças', local:'Sótão', mapa:'dhSotao', pag:216, destaque:true,
        res:'Janela fechada com tijolos entre duas camas de criança. Perto da porta, uma caixa de brinquedos com moinhos de vento pintados e uma <b>casa de bonecas que é réplica perfeita da casa</b>. No meio do chão, dois esqueletinhos com roupas esfarrapadas que o grupo reconhece — e a boneca de pelúcia do menino. A porta está trancada por fora (ver área 16).',
        det:['Rose e Thorn foram negligenciados e trancados aqui até morrerem de fome.','Os pais inventaram o "monstro no porão" para manter as crianças longe da masmorra. Os uivos terríveis eram, na verdade, os gritos das vítimas do culto.'],
        testes:[{t:'Sabedoria (Percepção) CD 15',r:'Procurando na casa de bonecas: acha <b>todas</b> as portas secretas da casa, incluindo a do sótão que leva à escada em espiral (réplica em miniatura da área 21).'}],
        criaturas:[{k:'fantasma-crianca', q:2, nota:'Rose e Thorn aparecem se mexerem na casa de bonecas ou no baú. Só lutam em legítima defesa.'}],
        nota:'<b>Possessão:</b> as crianças temem o abandono. Se alguém tentar sair, tentam possuir. O jogador mantém o controle, mas ganha uma fraqueza — Rose: "gosto de estar no comando e fico com raiva quando me dizem o que fazer"; Thorn: "tenho medo de tudo, até da minha sombra, e choro quando as coisas não saem como quero". Possuído não sai da casa nem desce para a masmorra. Carisma (Intimidação) CD 11, com uma ação, expulsa o fantasma.<br><br>Fantasma reduzido a 0 PV volta ao amanhecer. O único jeito de dar descanso é pôr os restos nos caixões das criptas <b>23E</b> e <b>23F</b> — e eles não sabem disso.',
        tesouro:'A caixa de brinquedos tem bichos de pelúcia e brinquedos variados.',
        gatilho:'Achar a réplica da porta secreta na casa de bonecas é a <b>segunda forma</b> de a casa revelar a escada (área 21). Quem procurar portas secretas na casa de bonecas tem vantagem nos testes.' },

      { id:'21', nome:'Escada secreta', local:'Sótão → masmorra', mapa:'dhSotao', pag:218, destaque:true,
        res:'Escada em espiral estreita, de madeira frágil, dentro de um poço de pedra argamassada de 1,5 m de largura. Começa no sótão e desce 15 m até a masmorra, passando pelos andares de baixo. Teias grossas enchem o poço e reduzem a visibilidade na escada para 1,5 m.',
        gatilho:'A porta e o poço <b>não existem</b> até a casa revelá-los, o que acontece de uma de duas formas: achar a carta de Strahd na sala secreta (área 9), ou achar a réplica da porta secreta na casa de bonecas (área 20). Depois disso, basta procurar na parede — sem teste. Desce direto para a área 22.',
        nota:'🏅 <b>Marco:</b> conseguir acesso a esta escada leva o grupo ao <b>2º nível</b>.' },

      { id:'22', nome:'Acesso ao nível de masmorra', local:'Masmorra', mapa:'dhMasmorra', pag:218,
        res:'A escada de madeira do sótão termina aqui. Um túnel estreito segue para o sul antes de se ramificar para leste e oeste.',
        nota:'A partir daqui começa o canto fantasmagórico, ecoando por toda parte.' },

      { id:'23', nome:'Criptas da família', local:'Masmorra', mapa:'dhMasmorra', pag:218, destaque:true,
        res:'Várias criptas escavadas na terra, cada uma selada por uma laje de pedra. Tirar uma laje exige Força (Atletismo) CD 15 — com pé de cabra ou similar, com vantagem.',
        det:['<b>23A</b> — Cripta vazia; a laje em branco está encostada na parede.','<b>23B</b> — "Walter Durst" gravado na laje, que está encostada na parede. A cripta está vazia.','<b>23C</b> — "Gustav Durst". Caixão vazio sobre um esquife de pedra.','<b>23D</b> — "Elisabeth Durst". Caixão vazio sobre esquife. Um enxame de insetos irrompe da parede traseira se o caixão for mexido.','<b>23E</b> — "Rosavalda Durst". Caixão vazio sobre esquife.','<b>23F</b> — "Thornboldt Durst". Caixão vazio sobre esquife.'],
        criaturas:[{k:'enxame-insetos', q:1, nota:'Só em 23D, se o caixão for perturbado.'}],
        nota:'Pôr os restos de Rose em 23E e os de Thorn em 23F dá paz a cada fantasma, que some para sempre. Quem estiver possuído deixa de estar. <b>O grupo que faz isso ganha inspiração.</b>' },

      { id:'24', nome:'Quarto dos iniciados no culto', local:'Masmorra', mapa:'dhMasmorra', pag:218,
        res:'Mesa de madeira e quatro cadeiras na ponta leste. A oeste, quatro alcovas com paletes de palha mofada.' },

      { id:'25', nome:'Poço e quartos dos cultistas', local:'Masmorra', mapa:'dhMasmorra', pag:219,
        res:'Poço de 1,2 m de diâmetro com borda de pedra de 1 m, descendo 9 m até uma cisterna cheia de água, com balde e mecanismo de corda e polia. Cinco quartos laterais serviam aos cultistas veteranos: cada um com cama de palha mofada e um baú.',
        det:['Cada baú tem cadeado de ferro enferrujado: ferramentas de ladrão e Destreza CD 15.'],
        tesouro:'<b>25A</b> 11 po e 60 pp numa bolsa de pele humana · <b>25B</b> três ágatas musgo (10 po cada) num pano preto dobrado · <b>25C</b> tapa-olho de couro preto com uma carmelita costurada (50 po) · <b>25D</b> escova de marfim com cerdas de prata (25 po) · <b>25E</b> espada prateada (110 po).' },

      { id:'26', nome:'Poço de espinhos oculto', local:'Masmorra', mapa:'dhMasmorra', pag:219,
        res:'Indo para oeste por este túnel, o canto fica mais alto e mais perceptível.',
        testes:[{t:'Sabedoria (Percepção) CD 15',r:'Percebe a ausência de pegadas no chão.'}],
        nota:'⚠️ <b>Armadilha:</b> quem procurar armadilhas no chão acha um poço de 1,5 m de comprimento e 3 m de profundidade, escondido sob tábuas apodrecidas e uma fina camada de terra, com espinhos de madeira afiados no fundo. O primeiro a pisar cai, fica caído e sofre 3 (1d6) de concussão da queda mais 11 (2d10) perfurante dos espinhos.' },

      { id:'27', nome:'Salão de jantar', local:'Masmorra', mapa:'dhMasmorra', pag:219,
        res:'Mesa simples de madeira ladeada por bancos compridos. Ossos humanoides mofados espalhados pelo chão de terra — o que sobrou dos banquetes do culto.',
        nota:'No meio da parede sul há uma alcova escurecida (área 28). Chegar a 1,5 m dela provoca a criatura que está lá.' },

      { id:'28', nome:'Despensa', local:'Masmorra', mapa:'dhMasmorra', pag:219,
        res:'Alcova vazia que abriga um grick.',
        criaturas:[{k:'grick', q:1, nota:'Desliza para atacar o primeiro a entrar no alcance de 1,5 m. Quem tiver Percepção passiva abaixo de 12 é surpreendido.'}] },

      { id:'29', nome:'Encontrando carniçais', local:'Masmorra', mapa:'dhMasmorra', pag:219,
        res:'O canto é bem mais alto para o norte.',
        criaturas:[{k:'carnical', q:4, nota:'Ex-cultistas. Levantam do chão nos espaços marcados com X no mapa quando alguém chega ao meio do cruzamento de quatro vias. Lutam até serem destruídos.'}] },

      { id:'30', nome:'Escadas para baixo', local:'Masmorra', mapa:'dhMasmorra', pag:219,
        res:'Escada de 6 m. De cima já é óbvio que o canto vem de algum lugar lá embaixo. Quem desce e segue o corredor chega à área 35.' },

      { id:'31', nome:'Santuário do Senhor Negro', local:'Masmorra', mapa:'dhMasmorra', pag:219, destaque:true,
        res:'Sala decorada com esqueletos mofados pendurados em grilhões enferrujados (decoração inofensiva). Numa alcova grande na parede sul, uma <b>estátua de madeira pintada de Strahd</b>: homem magro de rosto pálido, capa preta volumosa, mão esquerda na cabeça de um lobo, mão direita segurando uma esfera de cristal cinza esfumaçado.',
        det:['Os cultistas faziam sacrifícios à estátua na esperança vã de que Strahd lhes revelasse segredos.','Saídas nas paredes oeste e norte. O canto vem do oeste.'],
        criaturas:[{k:'sombra', q:5, nota:'Espíritos dos antigos cultistas. Formam-se ao redor da estátua e atacam se alguém tocar nela ou pegar a esfera. Perseguem quem fugir para fora da sala.'}],
        testes:[{t:'Sabedoria (Percepção) CD 10',r:'Acha a porta escondida no meio da parede leste — porta de madeira comum, apodrecida, sob uma camada de argila. Puxa e abre para uma escadaria de pedra que sobe 3 m até a área 32.'}],
        tesouro:'A esfera de cristal vale 25 po e serve de foco arcano, mas não é mágica.' },

      { id:'32', nome:'Alçapão oculto', local:'Masmorra', mapa:'dhMasmorra', pag:220,
        res:'A escada termina num espaço de teto baixo (1,8 m) com um alçapão de madeira, aparafusado deste lado. Empurrando, abre para o canil de lobos (área 3).',
        nota:'Depois de achado e aberto, vira rota permanente de entrada e saída da masmorra.' },

      { id:'33', nome:'Covil dos líderes do culto', local:'Masmorra', mapa:'dhMasmorra', pag:220,
        res:'Candelabro sobre uma mesa no meio da sala, duas cadeiras de encosto alto, um jarro de barro vazio e duas garrafas. Castiçais de ferro em dois cantos, com velas há muito derretidas.',
        criaturas:[{k:'mimico', q:1, nota:'A porta do canto sudoeste é o mímico. Quem tocar nela é agarrado e atacado. Também ataca se sofrer dano.'}] },

      { id:'34', nome:'Quarto dos líderes do culto', local:'Masmorra', mapa:'dhMasmorra', pag:220, destaque:true,
        res:'Cama grande de colchão de pena, guarda-roupa com vestes antigas, castiçais de ferro, uma caixa aberta com trinta tochas e um saco de couro com quinze velas. Aos pés da cama, um baú destrancado.',
        criaturas:[{k:'livido', q:2, nota:'Gustav e Elisabeth Durst, escondidos nas cavidades atrás das paredes de terra (X no mapa). Explodem e atacam se alguém tirar qualquer item do baú.'}],
        tesouro:'No baú: um <b>manto da proteção</b> dobrado e um cofrinho de madeira destrancado com <b>quatro poções de cura</b>, cota de malha, kit de refeição, frasco de fogo alquímico, lanterna de foco, ferramentas de ladrão e um <b>livro de magias</b> de capa de couro amarelo — 1º: armadura arcana, disfarçar, identificação, mísseis mágicos, proteção contra o bem e o mal; 2º: arma mágica, imobilizar pessoa, invisibilidade, visão no escuro.<br><br>Tudo isso foi tirado de aventureiros atraídos para Baróvia, capturados e mortos pelo culto.' },

      { id:'35', nome:'Relicário', local:'Masmorra', mapa:'dhMasmorra', pag:220,
        res:'Aqui o canto vindo da área 38 preenche a sala e dá para entender as palavras: uma dúzia de vozes repetindo <i>"Ele é o Ancestral. Ele é a Terra."</i> Treze nichos nas paredes guardam as "relíquias" sem valor que o culto usava nos rituais.',
        det:['Mão mumificada e amarela de goblin, com garras, num laço de corda · faca esculpida em osso humano · punhal com crânio de rato no pomo · orbe envernizado de 20 cm feito de olho de nótico · aspersório esculpido em osso · capa dobrada de pele de carniçal costurada · sapo dissecado amarrado a uma vara (fácil confundir com varinha de metamorfose) · saco de guano de morcego · dedo cortado de uma bruxa · estatueta de madeira de 15 cm de uma múmia · pingente de ferro com rosto de diabo · cabeça murcha de halfling · cofrinho com a língua seca de um lobo atroz.'],
        nota:'O túnel mais ao sul desce num ângulo de 20 graus pela água escura e termina na ponte levadiça (área 37).' },

      { id:'36', nome:'Prisão', local:'Masmorra', mapa:'dhMasmorra', pag:220,
        res:'Alcovas onde os cultistas acorrentavam prisioneiros. Os prisioneiros já se foram — os ossos deles estão espalhados na área 27 —, mas os grilhões enferrujados continuam ali.',
        testes:[{t:'Sabedoria (Percepção) CD 15',r:'Acha a porta secreta da parede sul, que puxa e abre para a área 38.'}],
        tesouro:'Na parede do fundo da cela marcada com X, um esqueleto humano de manto preto esfarrapado — um cultista que questionou a devoção cega do grupo a Strahd. Tem um <b>anel de ouro (25 po)</b> num dos dedos.' },

      { id:'37', nome:'Ponte levadiça', local:'Masmorra', mapa:'dhMasmorra', pag:220,
        res:'Túnel bloqueado por uma ponte levadiça de ferro enferrujado. Dá para forçar com Força (Atletismo) CD 20, ou levantar e baixar girando uma roda de madeira embutida na parede leste da área 38 — fora do alcance de quem está a leste da ponte. O chão em volta está sob 60 cm de água turva.' },

      { id:'38', nome:'Câmara do ritual', local:'Masmorra', mapa:'dhMasmorra', pag:221, destaque:true,
        res:'Sala submersa de doze metros quadrados onde o culto fazia os rituais. O canto cessa misteriosamente quando o grupo chega. Pilares de pedra, água turva cobrindo o chão, bordas secas de pedra junto às paredes e, no meio, um estrado octogonal. Correntes enferrujadas com grilhões pendem do teto bem acima de um altar de pedra manchado de sangue seco, esculpido com carniçais agarrando.',
        det:['Água com 60 cm de profundidade. Bordas e estrado a 1,5 m de altura (90 cm acima da água). Teto a 4,8 m (3,3 m acima do estrado). As correntes têm 2,4 m.','Os cultistas amarravam prisioneiros nas correntes, penduravam-nos sobre o altar, abriam-nos com facas e deixavam o altar se banhar em sangue.','Roda de madeira meio embutida na parede leste: uma ação para girar e levantar ou baixar a ponte levadiça (área 37).','O buraco na parede oeste leva a uma alcova natural. A pilha semi-submersa de lixo que a enche é um arbusto errante dormindo — Inteligência (Natureza) CD 15 para perceber.'],
        criaturas:[{k:'arbusto-errante', q:1, nota:'Lorghoth, o Decadente. Acorda se for atacado, ou se o grupo convocar os cultistas e recusar o sacrifício.'}],
        nota:'<b>"Um deve morrer!"</b> — se alguém subir no estrado, treze aparições de túnica preta surgem nas bordas, cada uma com uma tocha de fogo negro que puxa a luz para dentro de si, sem rosto, cantando "Um deve morrer!". São inofensivas e não podem ser feridas, expulsas nem dissipadas.<br><br>Inteligência (Religião) ou Sabedoria (Intuição) CD 11 revela o que precisa ser feito: uma criatura tem de <b>morrer sobre o altar</b>. As aparições não ligam para que tipo de criatura é, e não caem em ilusões.<br><br>• <b>Com o sacrifício:</b> os cultistas somem e volta o canto "Ele é o Ancestral. Ele é a Terra". Strahd fica sabendo, e a casa para de atrapalhar.<br>• <b>Sem o sacrifício:</b> o canto muda para "Lorghoth, o Decadente, nós o despertamos, levanta-te!" e o arbusto errante ataca. Ele persegue para fora da sala, mas não deixa a masmorra, e se espreme pelos túneis. No primeiro turno dele o canto muda de novo: "O fim vem! Oh, Morte, seja louvado!". Se o arbusto morrer, o canto para e as aparições somem para sempre.' },

      { id:'conclusao', nome:'Conclusão: a fuga', local:'Final', mapa:'dh1', pag:221, destaque:true,
        res:'As brumas cercam a casa até o grupo subir no estrado e <b>apaziguar ou enfrentar</b> os cultistas. Strahd fica satisfeito das duas formas e manda a névoa recuar.',
        nota:'<b>Culto apaziguado:</b> a casa não guarda rancor de quem sacrificou uma vida. O grupo sai livre e sobe para o 3º nível.<br><br><b>Culto negado:</b> se recusarem o sacrifício e destruírem ou escaparem do arbusto, a casa ataca na saída. <b>Role iniciativa</b> ao voltar para cima:<br>• Todas as janelas viram tijolo. Janelas tampadas e paredes externas são imunes a ataques de arma e magias de dano do grupo.<br>• Todas as portas somem, trocadas por lâminas de foice. Destreza (Acrobacia) CD 15 para passar ileso; 1 minuto estudando as lâminas permite um teste de Inteligência CD 15 para aproveitar uma brecha. Falhou em qualquer um: 2d10 de dano cortante, mas passa. Quem for empurrado por uma porta faz Destreza CD 15 ou sofre o dano. Não dá para desarmar as foices.<br>• Todo cômodo com lareira, forno ou fogão se enche de fumaça preta venenosa: área fortemente obscurecida; quem começa o turno nela faz Constituição CD 10 ou sofre 1d10 de veneno.<br>• As paredes internas apodrecem: cada seção de 1,5 m tem CA 5 e 5 PV, ou Força (Atletismo) CD 10 para destruir. Cada seção destruída faz surgir um <b>enxame de ratos</b>, que não sai da casa.<br><br>🏅 <b>Marco:</b> escapar da casa leva o grupo ao <b>3º nível</b>. Depois disso a casa não faz mais nada contra eles.' }
    ]
  },

  {
    id:'vila',
    titulo:'A Vila de Baróvia',
    sub:'Capítulo 3 · área E · pp. 42–49',
    mapas:['vila','igrejaT','igrejaG'],
    intro:'O lugar mais triste da região. Os moradores têm tanto medo de Strahd que quase não saem de casa. A vila fica à sombra do Castelo Ravenloft, enterrada sob as brumas e ainda assim incapaz de se esconder do vampiro. Até pouco tempo atrás Strahd vinha fazendo visitas noturnas a Ireena Kolyana — ele quer transformá-la em noiva e trancá-la nas criptas do castelo para sempre.',
    blocos:[
      { t:'Chegando à vila', c:'Leitura em voz alta na <b>p. 42</b>. Formas altas saindo da névoa, chão lamacento virando rua de pedra lisa, janelas como poços de escuridão e, ao longe, um choro triste ecoando pelas ruas.<br><br>O choro vem da Moradia de Mary Maluca (E3). Fora de E1 e E2, todas as lojas estão fechadas em definitivo e as vazias já foram saqueadas. Marcas de garra cobrem a maior parte das paredes. Quando a névoa abre, o Castelo Ravenloft aparece sobre a vila como uma lança perfurando o céu.' },
      { t:'Ocupantes das casas (d20)', c:'Para qualquer residência que não seja E3 ou E4:<br><br><b>1–3</b> nada · <b>4–8</b> 2d4 enxames de ratos · <b>9–16</b> aldeões barovianos · <b>17–20</b> 2d4 zumbis de Strahd<br><br><b>Aldeões:</b> 1d4 adultos (plebeus) e 1d8−1 crianças (não combatentes). Quem escuta pela porta ouve sussurros abafados. Não querem falar com estranhos, nunca atacam primeiro e fogem sempre que dá. À noite se encolhem perto de velas, com símbolos sagrados improvisados à mão.<br><b>Ratos:</b> a casa parece abandonada. São servos de Strahd e atacam se o grupo entrar.<br><b>Zumbis:</b> ao abrir porta ou janela, vem o cheiro de morte. Se entrarem, os zumbis convergem.' }
    ],
    areas:[
      { id:'E1', nome:'Bildrath Mercadorias', mapa:'vila', pag:44,
        res:'Luz escapando por cortinas grossas e gastas; placa de dobradiças frouxas sobre a porta. Construção de 21 × 12 m. A única loja aberta da vila — e sem concorrência.',
        det:['Vende itens da tabela de Equipamento de Aventura do Livro do Jogador com preço de tabela abaixo de 25 po, cobrando <b>dez vezes</b> o valor.'],
        npcs:['bildrath'] },

      { id:'E2', nome:'Taverna Sangue da Videira', mapa:'vila', pag:44, destaque:true,
        res:'Um único facho de luz atravessa a praça principal como um pilar sólido na névoa. Placa torta sobre a entrada. Prédio de uns 18 m². Já foi finamente decorada. Fogo na lareira esquentando mal as poucas almas lá dentro.',
        det:['Inspecionar a placa revela que o nome original era "Sangue <b>da</b> Videira" — riscaram o "d" e puseram "n".','Dentro: o barman Arik, três Vistani sentadas juntas e Ismark Kolyanovich, o filho do burgomestre.'],
        npcs:['ismark','arik','vistanis-taverna'],
        nota:'É aqui que a aventura normalmente engata: Ismark pede ajuda para proteger a irmã e leva o grupo à mansão (E4).' },

      { id:'E3', nome:'Moradia de Mary Maluca', mapa:'vila', pag:45,
        res:'Gemidos e soluços atravessando as ruas cinzentas, vindos de uma moradia escura de dois andares. A casa tem uns 12 m² e está selada e bloqueada por dentro.',
        npcs:['mary'],
        nota:'Pista de longo prazo: Gertruda sumiu há uma semana. O desfecho dela está na área K42, no Castelo Ravenloft.' },

      { id:'E4', nome:'A Mansão do Burgomestre', mapa:'vila', pag:45, destaque:true,
        res:'Mansão atrás de uma cerca de ferro enferrujada, com os portões torcidos e despedaçados — um caído no chão, o outro balançando ao vento com um rangido repetitivo. Ervas daninhas tomando o jardim, marcas pesadas de garra descascando as paredes, manchas negras de incêndios antigos e todas as janelas barradas com tábuas marcadas com sinais de mau agouro.',
        testes:[{t:'Sabedoria (Percepção) CD 11',r:'As ervas ao redor foram pisoteadas por dezenas de pegadas de lobo e de humano — zumbis e carniçais sob controle de Strahd.'},{t:'Carisma (Enganação ou Persuasão) CD 15',r:'Convence Ireena a abrir a porta barrada. Desnecessário se Ismark estiver junto ou com boa interpretação.'}],
        det:['Interior bem decorado, mas com as luminárias bastante gastas. Janelas com tábuas e símbolos sagrados em cada quarto.','O burgomestre está numa sala de estar lateral, num caixão simples de madeira que Ismark e Ireena fizeram, cercado de flores murchas e um leve cheiro de decomposição.'],
        npcs:['ireena'],
        nota:'Ireena pede que ajudem Ismark a levar o corpo do pai até Donavich (E5) para um enterro decente. Ela <b>se recusa</b> a ir para Vallaki ou qualquer outro lugar enquanto o burgomestre estiver insepulto.' },

      { id:'E5', nome:'Igreja', mapa:'igrejaT', pag:46, destaque:true,
        res:'No topo de uma elevação, contra as raízes do pilar de pedra que sustenta o Castelo Ravenloft: um prédio cinzento e instável de pedra e madeira, desgastado e deformado, com torre de sino nos fundos e luz bruxuleante saindo por buracos no telhado. As portas pesadas de madeira estão cobertas de marcas de garra e queimaduras.',
        det:['Os outros barovianos evitam a igreja — o motivo fica claro rápido.'],
        npcs:['donavich','doru'],
        sub:[
          { id:'E5a', nome:'Salão', t:'Corredor de 3 × 6 m levando a uma capela iluminada, apagado e com cheiro de mofo. Quatro portas, duas de cada lado. Ouve-se uma voz suave rezando — e de repente um grito desumano vindo de debaixo do assoalho (vem da galeria, E5g; a reza é de Donavich, em E5f).' },
          { id:'E5b', nome:'Quarto de Doru', t:'Quarto sujo e sem luz, com cama de madeira e colchão de palha e um símbolo sagrado de madeira sobre a cabeceira. Era do filho de Donavich. Sem uso há mais de um ano e sem nada de valor.' },
          { id:'E5c', nome:'Quarto de Donavich', t:'Cama de madeira com colchão de palha, mesinha com lamparina acesa e um símbolo sagrado em forma de sol sobre a cabeceira. Nada de valor.' },
          { id:'E5d', nome:'Alçapão', t:'Sala mofada com buracos no teto, telhas quebradas e poças no chão. Num canto, um alçapão pesado fechado com corrente e cadeado, de onde vêm os gritos. Donavich perdeu a chave. Tirando a corrente, os gritos cessam. O alçapão está inchado e preso: <b>Força CD 12</b> para abrir. Abaixo, uma escada de madeira desce 4,5 m até E5g.' },
          { id:'E5e', nome:'Escritório', t:'Mesa velha e cadeiras na parede sul, com um símbolo sagrado de sol radiante. Barra de ferro de 3 m na parede norte, sem a tapeçaria que ficava ali. Armário de madeira com quatro portas altas contendo um barril de pólvora, caixas de velas e dois livros em bom estado: <i>Hinos ao Amanhecer</i>, cânticos ao Senhor da Alvorada, e <i>A Lâmina da Verdade</i>, que mistura exercícios de lógica com descrições chocantes de cultos demoníacos. Gavetas com pergaminho em branco, penas e tinta seca.' },
          { id:'E5f', nome:'Capela', t:'Bancos virados e quebrados pelo chão empoeirado. Dezenas de velas tentando tirar as sombras de cada canto. No fundo, um altar cheio de marcas de garra, com Donavich ajoelhado em vestes sujas, e uma corda grossa subindo até o sino. De baixo do assoalho, a voz de um jovem grita pelo pai dizendo que está morrendo de fome.' },
          { id:'E5g', nome:'Galeria subterrânea', t:'Paredes rústicas, chão de barro e terra úmida, pilares de madeira apodrecidos. A luz das velas da capela entra pelas fendas e mostra uma forma magra no canto mais distante: <b>Doru</b>. Se o Tarokka indicar um tesouro aqui, ele está num baú mofado no canto sudoeste, destrancado e sem armadilha. <i>(Mapa: Igreja — galeria subterrânea.)</i>' }
        ] },

      { id:'E6', nome:'Cemitério', mapa:'vila', pag:49,
        res:'Cerca de ferro forjado com portão enferrujado cercando um terreno retangular atrás da igreja em ruínas. Lápides bem juntas, envoltas em bruma, com nomes de almas de muito tempo atrás. Durante o dia é um lugar quieto e tranquilo.',
        nota:'Toda meia-noite acontece a procissão fantasmagórica — ver o evento "A Marcha dos Mortos". É aqui que Kolyan Indirovich é enterrado, ao amanhecer, com Donavich rezando ao Senhor da Alvorada pela libertação dele de Baróvia.' },

      { id:'E7', nome:'Casa Assombrada', mapa:'vila', pag:49, destaque:true,
        res:'A casa assombrada da vila. É a <b>Casa da Morte</b> — todo o conteúdo está no capítulo próprio.',
        nota:'Os moradores dão muito espaço ao prédio, com medo de contrariar os espíritos que acreditam assombrá-lo. A casa já queimou até o chão várias vezes e sempre voltou das cinzas.' }
    ],
    eventos:[
      { id:'marcha', nome:'A Marcha dos Mortos', quando:'Toda meia-noite', pag:49,
        c:'Uma centena de espíritos sobe do cemitério (E6) e marcha pela Antiga Estrada Svalich até o Castelo Ravenloft. Uma luz verde sinistra toma o cemitério e de dentro dela sai a procissão: mulheres com espadas bastardas, homens com arcos esbeltos, anões com machados brilhantes, magos barbudos vestidos à moda antiga — todos em silêncio, e cada vez mais numerosos.<br><br>Não são os mortos enterrados ali, e sim <b>aventureiros que morreram tentando destruir Strahd</b>. Toda noite tentam terminar a missão e toda noite falham. Não têm interesse nos vivos, não podem ser atingidos, feridos ou impedidos, e não se comunicam.<br><br>Chegando ao castelo, marcham direto para a capela (K15), para a escada da torre (K18) e para o topo da torre (K59) — e de lá se atiram no abismo em direção às criptas (K84), onde desaparecem.' },
      { id:'morgantha', nome:'A visita de Morgantha', quando:'Enquanto o grupo anda pela vila', pag:49,
        c:'Ouve-se o som de rodinhas de madeira nas pedras úmidas. A figura encurvada empacotada em trapos empurrando o carrinho pela névoa é <b>Morgantha</b>, uma bruxa da noite disfarçada de velhinha, vendendo pastéis dos sonhos a 1 po.<br><br>Se o grupo observar um pouco, ela recebe como pagamento o menino <b>Lucian Jarov</b>, de sete anos. Os pais imploram, mas ela arranca a criança chorando, enfia num saco, amarra na carroça e volta tranquila para o Velho Moedor de Ossos. Ver a ficha de Morgantha para o que ela entrega em troca da vida.' },
      { id:'funeral', nome:'Funeral do burgomestre', quando:'Ao amanhecer, depois de levarem o corpo', pag:48,
        c:'Levando o corpo de Kolyan Indirovich à igreja, Donavich pressiona o grupo a ajudar a enterrá-lo no cemitério (E6) ao amanhecer, oferecendo orações ao Senhor da Alvorada pela libertação dele de Baróvia.<br><br>Enterrado o pai, Ireena deixa de ter motivo para ficar — e Donavich sugere levá-la para a Abadia de Santa Markóvia, em Krezk, ou para Vallaki. Ele não faz ideia de que a Abadia virou um covil do mal.' }
    ]
  }
];

/* ------------ Marcos de nível e objetivos iniciais ---------- */
const MARCOS_PADRAO = [
  { t:'Acesso à escada secreta do sótão (área 21) → 2º nível', f:false },
  { t:'Escapar da Casa da Morte → 3º nível', f:false },
  { t:'Pôr os restos de Rose na cripta 23E', f:false },
  { t:'Pôr os restos de Thorn na cripta 23F', f:false },
  { t:'Falar com Ismark na taverna (E2)', f:false },
  { t:'Convencer Ireena a abrir a porta (E4)', f:false },
  { t:'Enterrar Kolyan Indirovich no cemitério (E6)', f:false },
  { t:'Decidir o destino de Doru (E5g)', f:false },
  { t:'Levar Ireena para fora da vila', f:false }
];

const STRAHD_PADRAO = [
  { t:'As três Vistani da taverna (Alenka, Mirabel, Sorvia) são espiãs — tudo que acontece em E2 chega a Strahd.', f:true },
  { t:'Lobos, morcegos e corvos da vila são olhos dele.', f:false },
  { t:'O sacrifício na câmara do ritual (área 38), se acontecer.', f:false }
];
