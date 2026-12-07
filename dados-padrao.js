window.DADOS_PADRAO = {
  "titulo": "Chave Dicotómica de Géneros de Videojogos",
  "versao": "1.0",
  "familias": [
    {
      "id": "acao",
      "nome": "Ação"
    },
    {
      "id": "rpg-aventura",
      "nome": "Role-playing e aventura"
    },
    {
      "id": "estrategia-simulacao",
      "nome": "Estratégia e simulação"
    },
    {
      "id": "desporto-outros",
      "nome": "Desporto, corrida e outros"
    }
  ],
  "generos": [
    {
      "id": "plataformas",
      "nome": "Plataformas",
      "familia": "acao",
      "descricao": "Jogos centrados em correr, saltar e atravessar obstáculos com precisão ao longo de níveis.",
      "caracteristicas": [
        "Saltos com controlo de distância e ritmo",
        "Níveis com armadilhas, precipícios e plataformas móveis",
        "Coordenação rápida entre movimento e reação"
      ],
      "exemplos": [
        "Super Mario Bros.",
        "Celeste",
        "Hollow Knight"
      ]
    },
    {
      "id": "tiros",
      "nome": "Tiros (FPS e TPS)",
      "familia": "acao",
      "descricao": "Jogos de ação focados em apontar e disparar armas à distância, em primeira ou terceira pessoa.",
      "caracteristicas": [
        "Mira precisa e gestão de munições",
        "Uso de cobertura e posicionamento no mapa",
        "Combate à distância em tempo real"
      ],
      "exemplos": [
        "Counter-Strike 2",
        "DOOM",
        "Uncharted"
      ]
    },
    {
      "id": "luta",
      "nome": "Luta",
      "familia": "acao",
      "descricao": "Confrontos diretos corpo a corpo entre personagens numa arena fechada, baseados em golpes, bloqueios e combos.",
      "caracteristicas": [
        "Duelos em rondas curtas com barra de vida",
        "Combinações de botões, defesa e contra-ataques",
        "Leitura dos movimentos do adversário"
      ],
      "exemplos": [
        "Street Fighter 6",
        "Tekken 8",
        "Super Smash Bros. Ultimate"
      ]
    },
    {
      "id": "sobrevivencia-terror",
      "nome": "Sobrevivência e terror",
      "familia": "acao",
      "descricao": "Experiências tensas onde o jogador tenta manter-se vivo em ambientes hostis com poucos recursos.",
      "caracteristicas": [
        "Escassez de munições, luz ou curas",
        "Ambiente opressivo e ameaças perigosas",
        "Escolha frequente entre fugir, esconder-se ou enfrentar o perigo"
      ],
      "exemplos": [
        "Resident Evil 2",
        "Silent Hill 2",
        "Outlast"
      ]
    },
    {
      "id": "rpg-acao",
      "nome": "RPG de ação",
      "familia": "rpg-aventura",
      "descricao": "Combina combate em tempo real com evolução de personagem, equipamento e exploração de mundos.",
      "caracteristicas": [
        "Ataques e desvios executados diretamente em tempo real",
        "Subida de nível, pontos de atributos e melhoria de armas",
        "Missões principais e secundárias num mundo amplo"
      ],
      "exemplos": [
        "The Witcher 3",
        "Elden Ring",
        "Diablo IV"
      ]
    },
    {
      "id": "rpg-turnos",
      "nome": "RPG por turnos",
      "familia": "rpg-aventura",
      "descricao": "Jogos de interpretação onde as batalhas decorrem à vez, permitindo planear habilidades, magias e equipa.",
      "caracteristicas": [
        "Combates organizados por ordem de turnos",
        "Menus de ataques, magias, itens e estado da equipa",
        "Progressão de níveis ligada a uma história longa"
      ],
      "exemplos": [
        "Persona 5",
        "Final Fantasy X",
        "Baldur's Gate 3"
      ]
    },
    {
      "id": "mmorpg",
      "nome": "MMORPG",
      "familia": "rpg-aventura",
      "descricao": "Jogos de interpretação num mundo online persistente partilhado simultaneamente por milhares de jogadores.",
      "caracteristicas": [
        "Servidores permanentes com economia e eventos ativos",
        "Criação de personagem, classes e evolução contínua",
        "Cooperação em guildas, masmorras e raids"
      ],
      "exemplos": [
        "World of Warcraft",
        "Final Fantasy XIV",
        "Guild Wars 2"
      ]
    },
    {
      "id": "aventura-narrativa",
      "nome": "Aventura narrativa",
      "familia": "rpg-aventura",
      "descricao": "Jogos centrados na história, investigação, diálogos e escolhas que moldam o desenrolar dos acontecimentos.",
      "caracteristicas": [
        "Foco principal em personagens, diálogo e enredo",
        "Decisões com impacto nas relações e no final",
        "Pouco ou nenhum combate tradicional"
      ],
      "exemplos": [
        "Life is Strange",
        "Firewatch",
        "Detroit: Become Human"
      ]
    },
    {
      "id": "rts",
      "nome": "Estratégia em tempo real (RTS)",
      "familia": "estrategia-simulacao",
      "descricao": "Comandar bases, recolher recursos e mover exércitos em simultâneo sem pausas por turnos.",
      "caracteristicas": [
        "Recolha contínua de recursos e construção de edifícios",
        "Controlo simultâneo de grupos de unidades no mapa",
        "Decisões rápidas de economia e tática militar"
      ],
      "exemplos": [
        "Age of Empires II",
        "StarCraft II",
        "Command & Conquer"
      ]
    },
    {
      "id": "estrategia-turnos",
      "nome": "Estratégia por turnos",
      "familia": "estrategia-simulacao",
      "descricao": "Planeamento tático ou de impérios onde cada jogador executa as suas jogadas antes de passar a vez.",
      "caracteristicas": [
        "Mapas em grelha ou hexágonos com posicionamento tático",
        "Tempo livre para pensar em cada jogada",
        "Gestão de unidades, terreno e planos a médio prazo"
      ],
      "exemplos": [
        "Civilization VI",
        "XCOM 2",
        "Fire Emblem"
      ]
    },
    {
      "id": "moba",
      "nome": "MOBA",
      "familia": "estrategia-simulacao",
      "descricao": "Batalhas competitivas em arena onde duas equipas controlam heróis individuais para destruir a base adversária.",
      "caracteristicas": [
        "Cada jogador controla apenas um herói com habilidades próprias",
        "Mapa simétrico com rotas, torres e ondas de criaturas",
        "Coordenação de equipa e evolução durante cada partida"
      ],
      "exemplos": [
        "League of Legends",
        "Dota 2",
        "Smite"
      ]
    },
    {
      "id": "simulacao-gestao",
      "nome": "Simulação e gestão",
      "familia": "estrategia-simulacao",
      "descricao": "Construir, administrar e equilibrar cidades, negócios, quintas ou sistemas do dia a dia.",
      "caracteristicas": [
        "Planeamento de orçamento, infraestruturas e bem-estar",
        "Sistemas interligados que reagem às tuas decisões",
        "Progresso contínuo sem foco em batalhas militares"
      ],
      "exemplos": [
        "Cities: Skylines",
        "The Sims 4",
        "Stardew Valley"
      ]
    },
    {
      "id": "desporto",
      "nome": "Desporto",
      "familia": "desporto-outros",
      "descricao": "Recriação de modalidades desportivas reais ou adaptadas, com regras oficiais, partidas e campeonatos.",
      "caracteristicas": [
        "Regras inspiradas em desportos como futebol, basquetebol ou ténis",
        "Controlo de atletas ou equipas em campo",
        "Modos de torneio, liga e partidas rápidas"
      ],
      "exemplos": [
        "EA Sports FC",
        "NBA 2K",
        "Rocket League"
      ]
    },
    {
      "id": "corrida",
      "nome": "Corrida",
      "familia": "desporto-outros",
      "descricao": "Competições de velocidade com veículos em circuitos, estradas ou provas contra o relógio.",
      "caracteristicas": [
        "Controlo de aceleração, travagem e trajetórias em curva",
        "Ultrapassagens, voltas cronometradas e classificações",
        "Escolha e afinação de carros, motos ou karts"
      ],
      "exemplos": [
        "Gran Turismo 7",
        "Forza Horizon 5",
        "Mario Kart 8"
      ]
    },
    {
      "id": "puzzle",
      "nome": "Puzzle",
      "familia": "desporto-outros",
      "descricao": "Desafios focados em lógica, padrões, encaixe de peças ou resolução de enigmas com regras bem definidas.",
      "caracteristicas": [
        "Problemas lógicos que pedem observação e raciocínio",
        "Regras claras com dificuldade progressiva",
        "Partidas ou níveis focados em encontrar a solução certa"
      ],
      "exemplos": [
        "Tetris",
        "Portal 2",
        "Baba Is You"
      ]
    },
    {
      "id": "sandbox",
      "nome": "Sandbox",
      "familia": "desporto-outros",
      "descricao": "Mundos abertos com ferramentas livres onde o jogador define os seus próprios objetivos, criações e experiências.",
      "caracteristicas": [
        "Grande liberdade para explorar, construir e experimentar",
        "Poucas restrições lineares ou objetivos obrigatórios",
        "Sistemas abertos que incentivam criatividade"
      ],
      "exemplos": [
        "Minecraft",
        "Terraria",
        "Garry's Mod"
      ]
    }
  ],
  "cenarios": [
    {
      "id": "c01",
      "titulo": "Cenário 1",
      "texto": "Avanças lateralmente por níveis cheios de buracos, plataformas móveis e molas. Tens de medir cada salto ao milímetro, desviar de armadilhas e alcançar a bandeira no fim do percurso.",
      "ilustracao": "assets/generos/02-shoot-em-up.jpg",
      "alt": "Ilustração de blocos suspensos e arco de salto sobre obstáculos",
      "generoCorreto": "plataformas"
    },
    {
      "id": "c02",
      "titulo": "Cenário 2",
      "texto": "Vês o corredor através da mira da tua arma. Usas caixotes para te protegeres, controlas o recuo dos disparos, recarregas entre rajadas e neutralizas adversários à distância.",
      "ilustracao": "assets/generos/01-tiro.jpg",
      "alt": "Ilustração de mira central e formas geométricas de cobertura",
      "generoCorreto": "tiros"
    },
    {
      "id": "c03",
      "titulo": "Cenário 3",
      "texto": "Dois oponentes enfrentam-se frente a frente num ringue fechado à melhor de três rondas. Cada botão executa socos, pontapés ou bloqueios, e encadear golpes no momento certo reduz rapidamente a barra de vida rival.",
      "ilustracao": "assets/generos/03-luta.jpg",
      "alt": "Ilustração de duas silhuetas frente a frente com duas barras superiores",
      "generoCorreto": "luta"
    },
    {
      "id": "c04",
      "titulo": "Cenário 4",
      "texto": "Percorres corredores escuros apenas com uma lanterna fraca e pouquíssimos mantimentos. Ouvir passos atrás de uma porta obriga-te a decidir entre poupar recursos, apagar a luz e esconder-te ou tentar escapar.",
      "ilustracao": "assets/generos/07-survival-horror.jpg",
      "alt": "Ilustração de feixe de lanterna num corredor escuro com uma porta",
      "generoCorreto": "sobrevivencia-terror"
    },
    {
      "id": "c05",
      "titulo": "Cenário 5",
      "texto": "Exploras vales e ruínas a solo enquanto enfrentas criaturas em tempo real com golpes de espada e esquivas rápidas. A cada missão concluída ganhas experiência, sobes de nível e forjas equipamento mais forte.",
      "ilustracao": "assets/generos/05-action-rpg.jpg",
      "alt": "Ilustração de espada, escudo e barras de evolução de personagem",
      "generoCorreto": "rpg-acao"
    },
    {
      "id": "c06",
      "titulo": "Cenário 6",
      "texto": "Lideras um grupo de quatro viajantes numa história longa onde evoluem de nível. Quando começa uma batalha, o tempo pára para escolheres no menu que feitiço, ataque ou poção cada membro usa antes de passar a vez aos inimigos.",
      "ilustracao": "assets/generos/06-rpg-turnos.jpg",
      "alt": "Ilustração de menu de ações por turnos com ícones de ataque e magia",
      "generoCorreto": "rpg-turnos"
    },
    {
      "id": "c07",
      "titulo": "Cenário 7",
      "texto": "Entras num servidor online permanente onde centenas de outros jogadores negociam na praça da cidade. Crias a tua classe, sobes de nível em combates em tempo real e juntas-te a uma guilda para enfrentar chefes em grupo.",
      "ilustracao": "assets/generos/04-hack-and-slash.jpg",
      "alt": "Ilustração de globo ligado em rede com vários ícones de jogadores",
      "generoCorreto": "mmorpg"
    },
    {
      "id": "c08",
      "titulo": "Cenário 8",
      "texto": "Passas a maior parte do tempo a conversar com moradores de uma vila costeira, examinar cartas e escolher respostas difíceis. Não há combate tradicional, mas cada decisão altera as relações e muda o desfecho da história.",
      "ilustracao": "assets/generos/08-aventura-narrativa.jpg",
      "alt": "Ilustração de balões de diálogo com caminhos que se dividem",
      "generoCorreto": "aventura-narrativa"
    },
    {
      "id": "c09",
      "titulo": "Cenário 9",
      "texto": "De uma vista aérea, envias trabalhadores recolher madeira e minério sem parar, constróis quartéis e movimentas dezenas de soldados em simultâneo enquanto o adversário ataca a tua base ao mesmo tempo.",
      "ilustracao": "assets/generos/12-estrategia.jpg",
      "alt": "Ilustração de mapa visto de cima com base, recursos e setas de unidades",
      "generoCorreto": "rts"
    },
    {
      "id": "c10",
      "titulo": "Cenário 10",
      "texto": "Num mapa dividido em hexágonos, analisas o terreno com calma, moves cada esquadrão para posições elevadas e confirmas a tua jogada. Só depois o adversário executa os movimentos dele.",
      "ilustracao": "assets/generos/11-card-game.jpg",
      "alt": "Ilustração de grelha hexagonal com peças táticas e seta de movimento",
      "generoCorreto": "estrategia-turnos"
    },
    {
      "id": "c11",
      "titulo": "Cenário 11",
      "texto": "Num mapa tático simétrico de três rotas, jogas em equipa de cinco contra cinco controlando apenas um herói. Avanças com ondas de criaturas em tempo real para derrubar torres e destruir a base inimiga.",
      "ilustracao": "assets/generos/15-ritmo.jpg",
      "alt": "Ilustração de arena simétrica com três rotas entre duas bases opostas",
      "generoCorreto": "moba"
    },
    {
      "id": "c12",
      "titulo": "Cenário 12",
      "texto": "Planeias estradas, ligas rede elétrica e água, defines impostos e acompanhas a satisfação dos habitantes. Não há guerras nem batalhas, mas manter o orçamento equilibrado e os serviços a funcionar é um desafio constante.",
      "ilustracao": "assets/generos/09-construcao-gestao.jpg",
      "alt": "Ilustração de quarteirões urbanos, edifícios e gráfico de equilíbrio",
      "generoCorreto": "simulacao-gestao"
    },
    {
      "id": "c13",
      "titulo": "Cenário 13",
      "texto": "Entras em campo com onze jogadores, fazes passes em profundidade, marcas faltas e disputas um campeonato completo seguindo as regras oficiais da modalidade até levantar a taça.",
      "ilustracao": "assets/generos/14-desportos.jpg",
      "alt": "Ilustração de relvado marcado com linha de meio campo e bola",
      "generoCorreto": "desporto"
    },
    {
      "id": "c14",
      "titulo": "Cenário 14",
      "texto": "Escolhes um veículo, ajustas pneus e travões e arrancas da grelha de partida. Travas antes das curvas fechadas, procuras a melhor trajetória para ultrapassar rivais e tentas bater o melhor tempo por volta.",
      "ilustracao": "assets/generos/13-corrida.jpg",
      "alt": "Ilustração de pista curva com linha de partida e cronómetro",
      "generoCorreto": "corrida"
    },
    {
      "id": "c15",
      "titulo": "Cenário 15",
      "texto": "Recebes peças geométricas e mecanismos com regras fixas numa sala fechada. Tens de testar combinações, detetar padrões e encaixar tudo na ordem exata para abrir a passagem para o nível seguinte.",
      "ilustracao": "assets/generos/16-puzzle.jpg",
      "alt": "Ilustração de peças geométricas que se encaixam numa grelha",
      "generoCorreto": "puzzle"
    },
    {
      "id": "c16",
      "titulo": "Cenário 16",
      "texto": "Apareces num mundo aberto sem regras obrigatórias, sem competição nem história fixa. Podes construir uma casa, inventar engenhocas, escavar túneis ou simplesmente explorar livremente ao teu ritmo.",
      "ilustracao": "assets/generos/10-simulacao-vida.jpg",
      "alt": "Ilustração de cubos empilhados e ferramentas de construção livre",
      "generoCorreto": "sandbox"
    }
  ],
  "arvore": {
    "raiz": "n1",
    "nos": {
      "n1": {
        "pergunta": "O jogo envolve combate ou batalhas contra adversários?",
        "perguntas": [
          "O jogo envolve combate ou batalhas contra adversários?",
          "Há lutas, ataques, armas, feitiços ou confrontos militares neste jogo?",
          "O jogador enfrenta inimigos, criaturas, chefes ou forças armadas em combate?",
          "A jogabilidade inclui derrotar inimigos ou destruir forças adversárias em batalha?",
          "O cenário descreve combates diretos, batalhas táticas ou ataques a bases inimigas?",
          "Neste jogo tens de atacar oponentes, monstros ou tropas rivais?",
          "A ação principal envolve combater adversários (com armas, golpes, magia ou soldados)?",
          "O objetivo passa por vencer lutas, batalhas ou confrontos armados?",
          "Existem inimigos para enfrentar em combate ou bases adversárias para destruir?",
          "O jogador participa em batalhas contra inimigos em vez de apenas evitar perigos ou competir sem luta?",
          "Há confronto ofensivo contra adversários, seja corpo a corpo, à distância, por magia ou com tropas?",
          "O cenário envolve lutar contra inimigos, chefes, oponentes de ringue ou exércitos?",
          "A mecânica central inclui dar golpes, disparar, lançar ataques ou comandar ataques militares?",
          "O jogador ataca e derrota inimigos ou estruturas inimigas durante o jogo?",
          "Há sistema de combate ou batalha ativo contra adversários neste cenário?",
          "O jogo tem confrontos de combate em vez de ser focado apenas em desporto, corrida, fuga, gestão ou enigmas?",
          "Os desafios resolvem-se através de lutas, disparos, feitiços de batalha ou combates entre forças?",
          "O cenário menciona combater, enfrentar inimigos, derrubar torres inimigas ou atacar um adversário?",
          "É um jogo onde se luta ou batalha contra inimigos em vez de jogar sem combate?",
          "A experiência gira em torno de combates ou batalhas contra forças adversárias?"
        ],
        "dica": "Responde Sim se o texto falar de disparos, golpes, criaturas, chefes, soldados ou derrubar torres inimigas. Responde Não se não houver combate (saltar plataformas, escapar no escuro, diálogos, gerir cidade, desporto, corrida, puzzle ou construção livre).",
        "sim": {
          "no": "n2"
        },
        "nao": {
          "no": "n5"
        }
      },
      "n2": {
        "pergunta": "As batalhas acontecem à vez por turnos?",
        "perguntas": [
          "As batalhas acontecem à vez por turnos?",
          "O tempo pára para escolheres a tua jogada antes do adversário agir?",
          "Cada lado espera pela sua vez para atacar ou mover unidades?",
          "Tens tempo para planear a jogada e confirmar antes de passar a vez ao adversário?",
          "O combate decorre em turnos alternados em vez de acontecer em tempo real?",
          "Primeiro executas as tuas ações e só depois o inimigo responde na vez dele?",
          "A batalha funciona por rondas de decisão à vez, sem pressa de reflexos em tempo real?",
          "Podes analisar com calma e confirmar as tuas ações antes de o adversário se mexer?",
          "Os ataques ou movimentos das unidades seguem uma ordem de turnos?",
          "O jogo aguarda que termines a tua jogada para então ativar as ações do inimigo?",
          "Em vez de ação contínua em tempo real, o combate é dividido por turnos?",
          "Cada participante age na sua própria vez durante as batalhas?",
          "Há uma pausa clara entre a tua jogada e a resposta do adversário?",
          "A estratégia de batalha baseia-se em decidir à vez, turno após turno?",
          "O combate não depende de reflexos imediatos porque decorre por turnos?",
          "Confirmas os teus comandos de batalha e depois vês o lado inimigo jogar a vez dele?",
          "As ações de combate acontecem alternadamente entre o teu lado e o adversário?",
          "O ritmo das batalhas é controlado por turnos em vez de ação simultânea?",
          "Tens de passar a vez ao adversário depois de escolheres os teus ataques ou movimentos?",
          "Trata-se de um combate por turnos e não de ação em tempo real?"
        ],
        "dica": "Responde Sim se o jogo parar para escolher ações em menu ou se cada jogador confirmar a jogada antes do adversário. Responde Não se tudo acontecer em tempo real.",
        "sim": {
          "no": "n2_t"
        },
        "nao": {
          "no": "n3"
        }
      },
      "n2_t": {
        "pergunta": "Lideras um grupo de heróis com feitiços e poções numa história?",
        "perguntas": [
          "Lideras um grupo de heróis com feitiços e poções numa história?",
          "Escolhes ataques, magias e itens num menu para a tua equipa?",
          "O foco está numa história longa com evolução de níveis e feitiços?",
          "Controlas um grupo de viajantes que sobe de nível e usa magia ou poções em batalha?",
          "Nas batalhas escolhes feitiços, ataques ou poções num menu para cada membro do grupo?",
          "O cenário centra-se num grupo de personagens em viagem com combates por menu?",
          "Os teus combatentes são viajantes que evoluem de nível ao longo de uma história?",
          "Usas menus de combate com habilidades, magias e itens de cura para a tua equipa?",
          "A prioridade é gerir um pequeno grupo de heróis numa narrativa em vez de mover esquadrões num mapa hexagonal?",
          "Cada personagem do teu grupo escolhe um feitiço, ataque ou poção no menu de batalha?",
          "O jogo combina uma história longa com evolução de nível de um grupo de quatro viajantes?",
          "Em vez de posicionar esquadrões num mapa em hexágonos, escolhes ações num menu de RPG?",
          "O cenário menciona magia, feitiços ou poções usadas por membros de um grupo?",
          "Acompanha-se um grupo de aventureiros que evolui de nível durante uma história?",
          "O combate pára para abrir um menu de ataques, feitiços e itens para cada membro?",
          "Foca-se num grupo fixo de personagens com progressão de RPG e menus de batalha?",
          "O objetivo em combate é combinar feitiços, ataques e poções dos membros da tua equipa?",
          "O cenário descreve viajantes numa história longa em vez de esquadrões táticos em terreno elevado?",
          "As tuas escolhas de turno são feitiços, ataques e poções num menu em vez de mover tropas numa grelha?",
          "Trata-se de um grupo de heróis com evolução de nível e menus de magia e itens?"
        ],
        "dica": "Responde Sim se o cenário falar de viajantes, feitiços, poções e menu de batalha. Responde Não se for mover esquadrões num mapa de hexágonos.",
        "sim": {
          "genero": "rpg-turnos"
        },
        "nao": {
          "genero": "estrategia-turnos"
        }
      },
      "n3": {
        "pergunta": "Jogas numa vista de mapa tático com bases, rotas ou exércitos?",
        "perguntas": [
          "Jogas numa vista de mapa tático com bases, rotas ou exércitos?",
          "O objetivo passa por destruir a base inimiga num mapa estratégico?",
          "Vês o campo de batalha de cima para gerir tropas ou avançar em rotas?",
          "A partida gira em torno de atacar e derrubar a base do adversário num mapa tático?",
          "Há bases opostas no mapa, com tropas, ondas de criaturas ou torres defensivas?",
          "O cenário decorre num mapa estratégico visto de cima com foco em destruir a base inimiga?",
          "Avanças com unidades, soldados ou ondas de criaturas contra a base rival?",
          "O campo de batalha tem vista aérea ou tática focada em bases, quartéis ou rotas?",
          "A vitória depende de derrubar defesas e destruir a base do adversário?",
          "Em vez de combater num ringue, corredor ou mundo de exploração, lutas por controlo de mapa até à base inimiga?",
          "O cenário envolve gestão de base, rotas táticas ou avanço coordenado de tropas até ao alvo inimigo?",
          "Batalhas em tempo real num mapa estratégico com foco em estruturas e base adversária?",
          "O mapa organiza o confronto em rotas, torres ou bases construídas para guerra?",
          "Há forças aliadas e inimigas a avançar num mapa tático para destruir a base contrária?",
          "A câmara acompanha o mapa tático de cima em vez de focar um duelo direto ou exploração a solo?",
          "O combate em tempo real tem como meta principal destruir a base do lado opositor?",
          "O cenário menciona quartéis, soldados em massa ou rotas com torres até à base inimiga?",
          "Joga-se num campo estratégico de batalha entre bases em vez de combate individual clássico?",
          "O progresso da partida mede-se pelo avanço no mapa até derrubar a base rival?",
          "O combate em tempo real acontece num mapa tático centrado em bases inimigas?"
        ],
        "dica": "Responde Sim se o texto mencionar vista aérea, trabalhadores, quartéis, ondas de criaturas ou três rotas até à base inimiga. Responde Não se controlares diretamente uma personagem em ação.",
        "sim": {
          "no": "n3_m"
        },
        "nao": {
          "no": "n4"
        }
      },
      "n3_m": {
        "pergunta": "Controlas apenas um herói numa equipa de cinco contra cinco?",
        "perguntas": [
          "Controlas apenas um herói numa equipa de cinco contra cinco?",
          "Avanças por três rotas em equipa para derrubar torres inimigas?",
          "Cada jogador controla um único herói numa arena simétrica?",
          "A partida opõe duas equipas de cinco jogadores num mapa simétrico de três rotas?",
          "Em vez de recolher madeira e minério com trabalhadores, controlas só um herói em equipa?",
          "O mapa tem três rotas com ondas automáticas de criaturas e torres para derrubar?",
          "Jogas em equipa cinco contra cinco controlando apenas uma personagem principal?",
          "O cenário descreve uma arena simétrica com torres defensivas ao longo de três rotas?",
          "Não constróis quartéis nem recolhes recursos de mapa, focando-te num único herói em equipa?",
          "Cooperas com quatro colegas de equipa contra cinco adversários num mapa de rotas?",
          "Acompanhas ondas de criaturas pelas rotas para destruir torres até à base inimiga?",
          "Controlas um só herói em combate de equipa em vez de comandar dezenas de soldados?",
          "O campo de batalha é uma arena simétrica dividida em três caminhos principais?",
          "Cada jogador da equipa de cinco assume o papel de um único herói?",
          "O foco está em derrubar torres numa arena de três rotas em equipa de cinco?",
          "Não envias trabalhadores recolher madeira nem constróis quartéis durante a partida?",
          "Batalhas em cinco contra cinco com um herói por jogador até destruir a base rival?",
          "O cenário fala explicitamente em três rotas, torres e ondas de criaturas?",
          "O teu controlo limita-se a um único herói dentro de uma equipa competitiva?",
          "Trata-se de uma arena de equipa cinco contra cinco em vez de comando de exércitos e trabalhadores?"
        ],
        "dica": "Responde Sim se for equipa de 5 contra 5 com um herói e três rotas. Responde Não se recolheres madeira e minério para comandar dezenas de soldados.",
        "sim": {
          "genero": "moba"
        },
        "nao": {
          "genero": "rts"
        }
      },
      "n4": {
        "pergunta": "A personagem sobe de nível e evolui equipamento ao longo do jogo?",
        "perguntas": [
          "A personagem sobe de nível e evolui equipamento ao longo do jogo?",
          "Ganhas experiência, escolhes classe ou forjas armas mais fortes?",
          "Há progressão de níveis e melhoria de equipamento?",
          "O cenário menciona subir de nível com a personagem durante a aventura?",
          "A personagem evolui ao longo do jogo ganhando níveis, experiência ou escolhendo uma classe?",
          "Além de combater em tempo real, há progressão contínua de nível da personagem?",
          "Em vez de rondas fechadas ou tiroteios diretos sem evolução, a personagem sobe de nível?",
          "O jogo inclui elementos de RPG como níveis, classes, experiência ou equipamento mais forte?",
          "A tua personagem fica mais poderosa ao subir de nível ou melhorar o equipamento?",
          "O cenário fala em criar classe, ganhar experiência ou forjar equipamento melhor?",
          "O combate em tempo real está ligado à evolução de uma personagem de RPG?",
          "Há progressão de personagem por níveis em vez de apenas confrontos diretos sem evolução?",
          "O objetivo inclui evoluir a personagem em nível para enfrentar criaturas ou chefes?",
          "Concluis missões ou combates para subir de nível e fortalecer a personagem?",
          "O sistema de jogo combina ação em tempo real com subida de nível?",
          "A personagem tem progressão de RPG (níveis, classe ou forja de equipamento)?",
          "Em vez de ser apenas pontaria com arma de fogo ou duelo de ringue, evoluis a personagem de nível?",
          "O cenário refere subida de nível durante a exploração ou combates contra criaturas e chefes?",
          "A evolução de níveis faz parte central da experiência descrita?",
          "Trata-se de um jogo com progressão de nível de personagem em vez de combate puro sem níveis?"
        ],
        "dica": "Responde Sim se o cenário mencionar experiência, subir de nível, classes ou equipamento. Responde Não se for combate direto sem progressão de RPG.",
        "sim": {
          "no": "n4_r"
        },
        "nao": {
          "no": "n4_a"
        }
      },
      "n4_r": {
        "pergunta": "Jogas num servidor online com centenas de outros jogadores?",
        "perguntas": [
          "Jogas num servidor online com centenas de outros jogadores?",
          "Partilhas a cidade com muitos jogadores e juntas-te a guildas?",
          "O mundo é online e permanente com vários jogadores ao mesmo tempo?",
          "Entras num servidor permanente onde encontras centenas de pessoas na praça da cidade?",
          "O cenário envolve jogar em grupo com uma guilda num mundo online partilhado?",
          "Outros jogadores negociam contigo na cidade dentro de um servidor online contínuo?",
          "Em vez de explorar vales e ruínas a solo, partilhas um servidor com centenas de jogadores?",
          "O jogo decorre num mundo online persistente com guildas e chefes em grupo?",
          "Escolhes a tua classe num servidor cheio de outros jogadores ativos ao mesmo tempo?",
          "A experiência inclui interação social em praças de cidade e combate a chefes em grupo?",
          "É um mundo online permanente partilhado por muitos jogadores em simultâneo?",
          "Juntas-te a uma guilda para enfrentar chefes em vez de jogares apenas a solo?",
          "Há centenas de jogadores presentes no mesmo servidor online onde jogas?",
          "O cenário menciona negociação entre jogadores na cidade e servidores permanentes?",
          "O mundo continua ativo online com muitos outros jogadores ligados ao mesmo tempo?",
          "Em vez de uma aventura a solo por vales e ruínas, jogas num grande mundo online?",
          "A cooperação em guildas dentro de um servidor permanente faz parte do cenário?",
          "Partilhas cidades e combates contra chefes com muitos outros jogadores online?",
          "O jogo exige ligação a um servidor online populado por centenas de jogadores?",
          "Trata-se de um RPG online massivo com guildas em vez de uma aventura a solo?"
        ],
        "dica": "Responde Sim se houver servidor permanente, praça cheia de jogadores e guildas. Responde Não se explorares vales e ruínas a solo.",
        "sim": {
          "genero": "mmorpg"
        },
        "nao": {
          "genero": "rpg-acao"
        }
      },
      "n4_a": {
        "pergunta": "Usas armas de fogo para disparar à distância?",
        "perguntas": [
          "Usas armas de fogo para disparar à distância?",
          "Apontas pela mira, usas cobertura e recarregas a arma?",
          "O combate baseia-se em tiros e pontaria em vez de golpes corpo a corpo?",
          "Vês o cenário através da mira de uma arma e controlas o recuo dos disparos?",
          "Proteges-te atrás de caixotes ou cobertura enquanto trocas tiros com adversários?",
          "Tens de recarregar a arma entre rajadas para neutralizar inimigos à distância?",
          "O foco do combate é apontar e disparar armas em vez de dar socos e pontapés?",
          "Enfrentas adversários à distância usando pontaria, cobertura e rajadas?",
          "O cenário descreve recuo de disparos, recarregamento e mira de arma?",
          "Em vez de um ringue fechado à melhor de três rondas, combates com tiros num corredor?",
          "A precisão da mira e o controlo de munições são a base do combate?",
          "Usas cobertura para evitar fogo inimigo e disparar de longe?",
          "O combate faz-se com armas de fogo em vez de artes marciais ou golpes diretos?",
          "Neutralizas adversários à distância com disparos controlados?",
          "O cenário menciona caixotes de cobertura, mira e recarregar a arma?",
          "Não há ringue nem combos de socos e pontapés, mas sim trocas de tiros?",
          "A habilidade principal exigida é apontar bem pela mira e gerir rajadas?",
          "Atacas adversários de longe disparando uma arma em vez de lutar frente a frente?",
          "O combate decorre com disparos e recarga num corredor com cobertura?",
          "Trata-se de um jogo de tiros à distância em vez de combate corpo a corpo num ringue?"
        ],
        "dica": "Responde Sim se houver mira, cobertura e disparos à distância. Responde Não se forem socos, pontapés e bloqueios num ringue.",
        "sim": {
          "genero": "tiros"
        },
        "nao": {
          "genero": "luta"
        }
      },
      "n5": {
        "pergunta": "É uma competição desportiva ou uma corrida de velocidade?",
        "perguntas": [
          "É uma competição desportiva ou uma corrida de velocidade?",
          "Competes em campeonatos de campo ou em provas cronometradas de pista?",
          "O foco é vencer partidas de desporto ou bater tempos numa pista?",
          "O jogo recria uma modalidade desportiva oficial ou uma corrida com veículos?",
          "Participas numa prova competitiva de relvado ou de velocidade em pista?",
          "O cenário envolve jogar em campo num campeonato ou conduzir um veículo contra rivais?",
          "Competes por uma taça desportiva ou pelo melhor tempo por volta numa pista?",
          "A jogabilidade gira em torno de desporto em campo ou corridas de velocidade?",
          "Trata-se de uma competição de desporto tradicional ou de automobilismo/velocidade?",
          "O desafio consiste em vencer um campeonato desportivo ou ultrapassar rivais numa pista?",
          "O cenário menciona um campo de jogo com regras oficiais ou uma grelha de partida de veículos?",
          "Competes em partidas desportivas ou em voltas cronometradas com carros/veículos?",
          "O objetivo é ganhar uma prova desportiva ou terminar à frente numa corrida?",
          "Envolve atletas em campo ou veículos em velocidade numa pista?",
          "É um jogo focado em desporto competitivo ou em condução rápida de pista?",
          "O cenário decorre num relvado de campeonato ou numa pista com curvas e cronómetro?",
          "A competição segue regras de uma modalidade desportiva ou de uma corrida cronometrada?",
          "Em vez de plataformas, terror, enigmas, história, gestão ou sandbox, trata-se de desporto ou corrida?",
          "O jogo coloca-te a disputar uma modalidade desportiva ou uma corrida de velocidade?",
          "Foca-se em ganhar jogos de desporto ou bater recordes de tempo em pista?"
        ],
        "dica": "Responde Sim se o texto falar de relvado, campeonato, veículos, pneus ou pista. Responde Não para todos os outros cenários sem combate.",
        "sim": {
          "no": "n5_d"
        },
        "nao": {
          "no": "n6"
        }
      },
      "n5_d": {
        "pergunta": "Conduzes um veículo numa pista para fazer o melhor tempo?",
        "perguntas": [
          "Conduzes um veículo numa pista para fazer o melhor tempo?",
          "Ajustas pneus e travões para ultrapassar rivais nas curvas?",
          "O desafio envolve carros ou veículos em velocidade?",
          "Arrancas de uma grelha de partida e travas antes das curvas fechadas?",
          "Procuras a melhor trajetória na pista para ultrapassar outros veículos?",
          "O objetivo é bater o melhor tempo por volta ao volante de um veículo?",
          "Em vez de jogar futebol em campo com onze jogadores, pilotas um veículo numa pista?",
          "O cenário menciona pneus, travões, grelha de partida e voltas cronometradas?",
          "A competição decorre num circuito de velocidade com ultrapassagens em curva?",
          "Escolhes um veículo e afinas componentes antes de acelerar na pista?",
          "O foco é controlar aceleração, travagem e trajetórias em curvas fechadas?",
          "Competes contra o relógio e contra outros pilotos numa pista de corrida?",
          "Não há bola, passes nem faltas em relvado, mas sim velocidade sobre rodas?",
          "A tua tarefa é conduzir o mais rápido possível sem falhar as curvas?",
          "O cenário descreve uma corrida de veículos desde a grelha de partida?",
          "Vences ao ultrapassar rivais na pista e registar voltas mais rápidas?",
          "Trata-se de automobilismo ou corrida de velocidade em vez de desporto em campo?",
          "Ajustas pneus e travões para tirar o máximo rendimento do veículo em pista?",
          "O jogo foca-se em corridas de pista e tempos por volta?",
          "Pilotas um veículo em competição de velocidade em vez de comandar atletas num campo?"
        ],
        "dica": "Responde Sim se houver veículos, curvas e voltas cronometradas. Responde Não se for uma partida de onze jogadores em campo.",
        "sim": {
          "genero": "corrida"
        },
        "nao": {
          "genero": "desporto"
        }
      },
      "n6": {
        "pergunta": "Tens de atravessar níveis, salas ou corredores para superar obstáculos?",
        "perguntas": [
          "Tens de atravessar níveis, salas ou corredores para superar obstáculos?",
          "O jogo divide-se em percursos, salas fechadas ou zonas de perigo para ultrapassar?",
          "Tens um obstáculo imediato para vencer (saltar, escapar ou abrir passagem)?",
          "O cenário coloca-te num percurso de obstáculos, num corredor perigoso ou numa sala fechada com passagem bloqueada?",
          "Tens de superar armadilhas, escapar de uma ameaça no escuro ou abrir a saída de uma sala?",
          "A progressão faz-se ultrapassando obstáculos concretos em níveis, salas ou corredores?",
          "Em vez de conversar numa vila, gerir uma cidade ou construir livremente, tens de vencer um percurso ou sala?",
          "O desafio imediato é atravessar um nível com saltos, escapar por corredores escuros ou abrir uma passagem fechada?",
          "Estás preso a um nível, corredor ou sala onde precisas de ultrapassar obstáculos para seguir em frente?",
          "O foco está em ultrapassar perigos físicos, armadilhas ou mecanismos de bloqueio num espaço limitado?",
          "O cenário descreve um ambiente de desafio imediato (buracos e molas, corredores escuros ou sala fechada)?",
          "Não estás a administrar uma cidade, nem a dialogar numa vila, nem a construir sem regras num mundo aberto?",
          "Tens de encontrar forma de avançar por níveis, escapar de corredores ou destrancar o nível seguinte?",
          "O jogo testa saltos em níveis, sobrevivência em corredores ou encaixe de peças numa sala fechada?",
          "O objetivo imediato é atravessar obstáculos, fugir de perigo ou resolver uma sala para avançar?",
          "A jogabilidade passa por superar níveis de plataformas, corredores escuros ou salas de mecanismos?",
          "Enfrentas obstáculos diretos para chegar à bandeira, escapar com vida ou abrir a passagem seguinte?",
          "O cenário decorre em níveis de percurso, corredores tensos ou salas com mecanismos fechados?",
          "Em vez de gestão urbana, narrativa de diálogos ou criação livre, tens um obstáculo concreto para ultrapassar?",
          "Precisas de ultrapassar um nível, fugir por corredores ou abrir caminho numa sala fechada?"
        ],
        "dica": "Responde Sim se estiveres a saltar obstáculos em níveis, escapar por corredores escuros ou encaixar peças numa sala para passar de nível. Responde Não se for conversar numa vila, gerir uma cidade ou construir livremente.",
        "sim": {
          "no": "n6_p"
        },
        "nao": {
          "no": "n7"
        }
      },
      "n6_p": {
        "pergunta": "O foco principal é resolver enigmas lógicos ou encaixar peças?",
        "perguntas": [
          "O foco principal é resolver enigmas lógicos ou encaixar peças?",
          "Tens de descobrir padrões e combinar mecanismos numa sala fechada?",
          "O desafio exige raciocínio lógico em vez de reflexos ou fuga?",
          "Recebes peças geométricas e mecanismos com regras fixas para encaixar na ordem exata?",
          "O objetivo é abrir a passagem para o nível seguinte através de lógica e padrões?",
          "Em vez de saltar buracos ou fugir no escuro, testas combinações lógicas numa sala?",
          "O cenário menciona peças geométricas, padrões e mecanismos com regras fixas?",
          "Tens de pensar e testar combinações até tudo encaixar na ordem certa?",
          "A mecânica central é resolver quebra-cabeças e enigmas sem perseguições nem saltos?",
          "O desafio passa por observar regras fixas e detetar padrões numa sala fechada?",
          "Não há armadilhas de saltos nem lanternas no escuro, apenas lógica e encaixe de peças?",
          "Progrides ao resolver um mecanismo lógico que abre a passagem para o próximo nível?",
          "O cenário exige paciência e raciocínio para combinar peças na sequência exata?",
          "Trata-se de decifrar padrões e encaixar elementos geométricos numa sala?",
          "A solução depende puramente de lógica e experimentação de combinações?",
          "O obstáculo principal é um enigma de peças e mecanismos em vez de perigos físicos?",
          "O jogo desafia-te a encontrar a ordem exata das peças para desbloquear a saída?",
          "Em vez de medir saltos ou esconder-te no escuro, resolves problemas de lógica?",
          "O foco é encaixar peças geométricas seguindo regras bem definidas?",
          "É um desafio de raciocínio lógico e padrões numa sala fechada?"
        ],
        "dica": "Responde Sim se houver peças geométricas, padrões e regras fixas. Responde Não se tiveres de saltar plataformas ou fugir no escuro.",
        "sim": {
          "genero": "puzzle"
        },
        "nao": {
          "no": "n6_a"
        }
      },
      "n6_a": {
        "pergunta": "O objetivo é medir saltos entre buracos e plataformas?",
        "perguntas": [
          "O objetivo é medir saltos entre buracos e plataformas?",
          "Avanças lateralmente a saltar molas e armadilhas até à bandeira?",
          "O desafio principal é a precisão nos saltos ao longo do percurso?",
          "O cenário descreve níveis cheios de buracos, plataformas móveis e molas?",
          "Tens de saltar no momento exato, desviar de armadilhas e chegar à bandeira final?",
          "Em vez de andar no escuro com uma lanterna fraca, saltas por plataformas em níveis?",
          "A jogabilidade consiste em avançar lateralmente superando buracos e plataformas móveis?",
          "Não há corredores escuros nem passos atrás de portas, mas sim saltos e molas?",
          "O foco está em coordenar corrida e saltos ao milímetro ao longo de um nível?",
          "Tens de atravessar plataformas suspensas e evitar cair em buracos até ao fim do percurso?",
          "O cenário menciona explicitamente buracos, molas, armadilhas e uma bandeira no fim?",
          "O desafio exige precisão acrobática em saltos em vez de fuga silenciosa no escuro?",
          "Saltas de plataforma em plataforma até alcançar o final do nível?",
          "Não precisas de poupar mantimentos nem apagar uma lanterna para te esconderes?",
          "O percurso é feito de saltos precisos sobre obstáculos e plataformas que se mexem?",
          "A meta de cada nível é chegar à bandeira saltando por cima de armadilhas?",
          "O movimento principal do jogo é correr e saltar lateralmente por níveis?",
          "Em vez de tensão e terror em corredores escuros, enfrentas desafios de saltos?",
          "Medir cada salto ao milímetro é a chave para completar o percurso?",
          "Trata-se de um jogo de saltos em plataformas em vez de sobrevivência no escuro?"
        ],
        "dica": "Responde Sim se o texto falar de saltos, buracos e plataformas móveis. Responde Não se estiveres com uma lanterna fraca em corredores escuros.",
        "sim": {
          "genero": "plataformas"
        },
        "nao": {
          "genero": "sobrevivencia-terror"
        }
      },
      "n7": {
        "pergunta": "O foco é uma história guiada por diálogos e escolhas?",
        "perguntas": [
          "O foco é uma história guiada por diálogos e escolhas?",
          "Passas o tempo a conversar com personagens e a decidir o rumo do enredo?",
          "As tuas respostas alteram as relações e o final da narrativa?",
          "O cenário decorre numa vila costeira onde conversas com moradores e examinas cartas?",
          "Escolher respostas difíceis em diálogos é a atividade principal do jogo?",
          "Em vez de gerir uma cidade ou construir casas livremente, acompanhas uma história interativa?",
          "O jogo centra-se em conversas, pistas escritas e decisões que mudam o desfecho?",
          "Não planeias estradas nem escavas túneis, mas sim dialogas e tomas decisões narrativas?",
          "Cada escolha que fazes nos diálogos influencia as relações entre personagens?",
          "O cenário menciona conversar com moradores, ler cartas e mudar o final da história?",
          "A experiência é conduzida pela narrativa e pelas tuas decisões em conversas?",
          "O principal desafio é escolher o que dizer ou fazer perante dilemas da história?",
          "Não há gestão de orçamento nem construção livre, sendo o foco totalmente na história?",
          "Passas a maior parte do tempo a explorar diálogos e consequências emocionais?",
          "As decisões que tomas moldam o caminho da narrativa até ao desfecho?",
          "O cenário descreve investigação calma de cartas e conversas numa vila?",
          "O objetivo é viver uma história ramificada onde as tuas escolhas contam?",
          "Interages sobretudo através de diálogos e decisões em vez de construir ou administrar?",
          "O desfecho muda conforme as respostas difíceis que escolhes durante as conversas?",
          "Trata-se de uma aventura focada em narrativa e diálogos em vez de gestão ou construção?"
        ],
        "dica": "Responde Sim se o texto falar de conversar com moradores, examinar cartas e escolher respostas. Responde Não se estiveres a gerir uma cidade ou a construir livremente.",
        "sim": {
          "genero": "aventura-narrativa"
        },
        "nao": {
          "no": "n7_g"
        }
      },
      "n7_g": {
        "pergunta": "Tens de gerir orçamento, impostos e serviços de uma cidade?",
        "perguntas": [
          "Tens de gerir orçamento, impostos e serviços de uma cidade?",
          "Planeias estradas, eletricidade, água e satisfação dos habitantes?",
          "O desafio é manter uma cidade ou sistema económico equilibrado?",
          "A tua função é administrar infraestruturas urbanas como rede elétrica, água e estradas?",
          "Tens de definir impostos e acompanhar se os habitantes estão satisfeitos?",
          "Em vez de construir livremente sem regras num mundo aberto, geres as contas de uma cidade?",
          "O cenário foca-se em equilibrar orçamento e manter os serviços públicos a funcionar?",
          "Há metas claras de administração urbana, com finanças e bem-estar dos cidadãos?",
          "Planeias o crescimento de uma cidade ligando energia, água e vias de acesso?",
          "O cenário menciona impostos, orçamento equilibrado e satisfação da população?",
          "Não é um mundo livre sem regras, mas sim um sistema económico e urbano para administrar?",
          "Tens de tomar decisões de gestão para evitar que a cidade fique sem recursos ou dinheiro?",
          "A jogabilidade gira em torno de serviços públicos, finanças e organização urbana?",
          "Acompanhas indicadores de orçamento e felicidade dos habitantes?",
          "O desafio constante é manter os serviços da cidade operacionais e as contas certas?",
          "Em vez de escavar túneis ou inventar engenhocas sem objetivo fixo, geres uma cidade?",
          "Administras estradas, energia e água para sustentar uma população inteira?",
          "O foco está na simulação económica e gestão de infraestruturas?",
          "Tens responsabilidades de gestor urbano como definir impostos e equilibrar despesas?",
          "Trata-se de gestão e administração de uma cidade em vez de criatividade totalmente livre sem regras?"
        ],
        "dica": "Responde Sim se o texto falar de estradas, energia, água, impostos e habitantes. Responde Não se for um mundo aberto totalmente livre para construir e explorar ao teu ritmo.",
        "sim": {
          "genero": "simulacao-gestao"
        },
        "nao": {
          "genero": "sandbox"
        }
      }
    }
  },
  "creditos": {
    "grupo": "Grupo 3",
    "alunos": [
      "Rui Pereira",
      "Tiago Silva",
      "Caio Souza",
      "Rafael Louro",
      "Tiago Cavalheiro"
    ]
  }
};
