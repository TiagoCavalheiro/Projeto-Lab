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
        "pergunta": "É um jogo de ação (saltar, disparar, lutar, terror) ou de RPG e história?",
        "dica": "Responde Sim se o texto falar de saltar obstáculos, disparar, lutar, sobreviver no escuro, subir de nível ou seguir uma história com escolhas. Responde Não se for estratégia em mapa, gerir uma cidade, desporto, corrida, puzzle ou construção livre.",
        "sim": {
          "no": "n2"
        },
        "nao": {
          "no": "n3"
        }
      },
      "n2": {
        "pergunta": "A personagem sobe de nível ou a história muda com diálogos e escolhas?",
        "dica": "Responde Sim se houver evolução de níveis, habilidades, classes, feitiços ou decisões de diálogo. Responde Não se for ação direta de reflexos, tiros, ringue ou terror.",
        "sim": {
          "no": "n5"
        },
        "nao": {
          "no": "n4"
        }
      },
      "n3": {
        "pergunta": "É um jogo de estratégia em mapa (bases, exércitos, torres) ou de gestão de cidade?",
        "dica": "Responde Sim se tiveres de gerir recursos, comandar tropas, derrubar torres numa arena 5v5 ou administrar uma cidade. Responde Não se for desporto, corrida, puzzle lógico ou mundo aberto livre.",
        "sim": {
          "no": "n6"
        },
        "nao": {
          "no": "n7"
        }
      },
      "n4": {
        "pergunta": "Enfrentas adversários diretamente com tiros ou golpes?",
        "dica": "Responde Sim se o objetivo for disparar armas ou lutar corpo a corpo num ringue. Responde Não se o foco for saltar plataformas ou fugir e esconder-te no escuro.",
        "sim": {
          "no": "n8"
        },
        "nao": {
          "no": "n9"
        }
      },
      "n5": {
        "pergunta": "O combate acontece em tempo real (sem esperar por turnos)?",
        "dica": "Responde Sim se atacares e desviares em tempo real. Responde Não se o tempo parar para escolher ações por turnos ou se nem houver combate.",
        "sim": {
          "no": "n10"
        },
        "nao": {
          "no": "n11"
        }
      },
      "n6": {
        "pergunta": "Há batalhas a decorrer em tempo real (tudo ao mesmo tempo)?",
        "dica": "Responde Sim se as batalhas e ataques acontecerem em simultâneo sem pausas. Responde Não se jogares à vez por turnos ou se for gestão de cidade sem guerras.",
        "sim": {
          "no": "n12"
        },
        "nao": {
          "no": "n13"
        }
      },
      "n7": {
        "pergunta": "É uma competição de desporto ou uma corrida de veículos?",
        "dica": "Responde Sim se houver campo, bola, campeonato, carros ou pista de velocidade. Responde Não se for resolver puzzles ou construir livremente.",
        "sim": {
          "no": "n14"
        },
        "nao": {
          "no": "n15"
        }
      },
      "n8": {
        "pergunta": "Usas armas de fogo para disparar à distância?",
        "dica": "Responde Sim se usares mira, cobertura e disparos à distância. Responde Não se forem socos e pontapés frente a frente num ringue.",
        "sim": {
          "genero": "tiros"
        },
        "nao": {
          "genero": "luta"
        }
      },
      "n9": {
        "pergunta": "O objetivo é saltar entre buracos e plataformas?",
        "dica": "Responde Sim se tiveres de medir saltos e desviar de armadilhas. Responde Não se estiveres num corredor escuro com lanterna a tentar sobreviver.",
        "sim": {
          "genero": "plataformas"
        },
        "nao": {
          "genero": "sobrevivencia-terror"
        }
      },
      "n10": {
        "pergunta": "Jogas num servidor online com centenas de outros jogadores?",
        "dica": "Responde Sim se houver servidores permanentes, guildas e muitos jogadores na cidade. Responde Não se for uma aventura a solo.",
        "sim": {
          "genero": "mmorpg"
        },
        "nao": {
          "genero": "rpg-acao"
        }
      },
      "n11": {
        "pergunta": "Há batalhas por turnos com ataques, feitiços ou poções?",
        "dica": "Responde Sim se o tempo parar para escolher ações em menu. Responde Não se o foco for apenas conversar, investigar e decidir o rumo da história.",
        "sim": {
          "genero": "rpg-turnos"
        },
        "nao": {
          "genero": "aventura-narrativa"
        }
      },
      "n12": {
        "pergunta": "Controlas apenas um herói numa equipa de cinco contra cinco?",
        "dica": "Responde Sim se jogares em equipa de 5 contra 5 a derrubar torres em três rotas. Responde Não se comandares trabalhadores, quartéis e exércitos inteiros.",
        "sim": {
          "genero": "moba"
        },
        "nao": {
          "genero": "rts"
        }
      },
      "n13": {
        "pergunta": "Moves unidades militares à vez num mapa tático?",
        "dica": "Responde Sim se o mapa tiver hexágonos onde cada jogador move no seu turno. Responde Não se estiveres a gerir estradas, energia e impostos de uma cidade.",
        "sim": {
          "genero": "estrategia-turnos"
        },
        "nao": {
          "genero": "simulacao-gestao"
        }
      },
      "n14": {
        "pergunta": "Conduzes veículos numa pista para fazer o melhor tempo?",
        "dica": "Responde Sim se ajustares pneus, travões e fizeres curvas numa pista. Responde Não se jogares com bola em campo seguindo regras de um desporto.",
        "sim": {
          "genero": "corrida"
        },
        "nao": {
          "genero": "desporto"
        }
      },
      "n15": {
        "pergunta": "Resolves enigmas lógicos ou encaixas peças para passar de nível?",
        "dica": "Responde Sim se tiveres de descobrir padrões e encaixar peças com regras fixas. Responde Não se puderes construir e explorar livremente sem regras obrigatórias.",
        "sim": {
          "genero": "puzzle"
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
