// Copia embutida de dados.json para funcionar tambem quando aberto via file://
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
          "Há lutas, armas, inimigos ou ataques a bases neste jogo?",
          "O jogador enfrenta inimigos ou adversários em combate?"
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
          "Cada lado espera pela sua vez para atacar ou mover unidades?"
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
          "O foco está numa história longa com evolução de níveis e feitiços?"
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
          "Vês o campo de batalha de cima para gerir tropas ou avançar em rotas?"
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
          "Cada jogador controla um único herói numa arena simétrica?"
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
          "Há progressão de níveis e melhoria de equipamento?"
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
          "O mundo é online e permanente com vários jogadores ao mesmo tempo?"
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
          "O combate baseia-se em tiros e pontaria em vez de golpes corpo a corpo?"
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
          "O foco é vencer partidas de desporto ou bater tempos numa pista?"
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
          "O desafio envolve carros ou veículos em velocidade?"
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
          "Tens um obstáculo imediato para vencer (saltar, escapar ou abrir passagem)?"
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
          "O desafio exige raciocínio lógico em vez de reflexos ou fuga?"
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
          "O desafio principal é a precisão nos saltos ao longo do percurso?"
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
          "As tuas respostas alteram as relações e o final da narrativa?"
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
          "O desafio é manter uma cidade ou sistema económico equilibrado?"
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
  "creditos": [
    {
      "recurso": "Imagens dos 16 géneros (assets/generos/)",
      "autoria": "Grupo 3 (GameLens)",
      "licenca": "Acervo do projeto"
    },
    {
      "recurso": "Textos dos cenários e árvore de decisão",
      "autoria": "Grupo 3 (ESTGA-UA)",
      "licenca": "Original"
    }
  ]
};
