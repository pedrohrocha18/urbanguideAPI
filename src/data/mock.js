const dados = {
  cidades: [
    {
      nome: "Paris",
      pontos_turisticos: [
        {
          nome: "Torre Eiffel",
          historia:
            "Construída para a Exposição Universal de 1889, tornou-se o símbolo mais icônico da França.",
        },
        {
          nome: "Museu do Louvre",
          historia:
            "Originalmente um palácio real, foi transformado em museu em 1793 e abriga obras como a Mona Lisa.",
        },
        {
          nome: "Catedral de Notre-Dame",
          historia:
            "Iniciada no século XII, é um dos maiores exemplos da arquitetura gótica francesa.",
        },
        {
          nome: "Arco do Triunfo",
          historia:
            "Encomendado por Napoleão em 1806 para celebrar suas vitórias militares.",
        },
        {
          nome: "Palácio de Versalhes",
          historia:
            "Antiga residência real, símbolo do absolutismo de Luís XIV e palco de eventos históricos.",
        },
      ],
    },
    {
      nome: "Roma",
      pontos_turisticos: [
        {
          nome: "Coliseu",
          historia:
            "Inaugurado em 80 d.C., foi palco de batalhas de gladiadores e espetáculos públicos.",
        },
        {
          nome: "Panteão",
          historia:
            "Construído há quase 2.000 anos, é conhecido por sua cúpula perfeita e dedicação aos deuses romanos.",
        },
        {
          nome: "Fontana di Trevi",
          historia:
            "Barroca, do século XVIII, tornou-se famosa por visitantes jogarem moedas para realizar desejos.",
        },
        {
          nome: "Fórum Romano",
          historia: "Centro da vida política e comercial da Roma Antiga.",
        },
        {
          nome: "Basílica de São Pedro",
          historia:
            "Localizada no Vaticano, é uma das maiores igrejas do mundo e marco da fé católica.",
        },
      ],
    },
    {
      nome: "Tóquio",
      pontos_turisticos: [
        {
          nome: "Templo Senso-ji",
          historia:
            "Templo budista mais antigo de Tóquio, datado do século VII.",
        },
        {
          nome: "Shibuya Crossing",
          historia:
            "O cruzamento mais movimentado do mundo, símbolo da modernidade japonesa.",
        },
        {
          nome: "Palácio Imperial",
          historia:
            "Residência da família imperial, construído sobre o antigo castelo de Edo.",
        },
        {
          nome: "Torre de Tóquio",
          historia:
            "Inspirada na Torre Eiffel, foi concluída em 1958 como símbolo da reconstrução pós-guerra.",
        },
        {
          nome: "Mercado de Tsukiji",
          historia:
            "Famoso pelo comércio de peixes e pelos tradicionais leilões de atum.",
        },
      ],
    },
    {
      nome: "Rio de Janeiro",
      pontos_turisticos: [
        {
          nome: "Cristo Redentor",
          historia:
            "Inaugurado em 1931, é um dos maiores símbolos do Brasil e do cristianismo.",
        },
        {
          nome: "Pão de Açúcar",
          historia:
            "Famoso teleférico inaugurado em 1912, oferece vista panorâmica da cidade.",
        },
        {
          nome: "Copacabana",
          historia:
            "Praia icônica que se tornou cartão-postal carioca e palco de grandes eventos.",
        },
        {
          nome: "Maracanã",
          historia:
            "Construído para a Copa de 1950, é um dos estádios mais famosos do mundo.",
        },
        {
          nome: "Jardim Botânico",
          historia:
            "Fundado em 1808 por D. João VI, preserva espécies raras da flora brasileira.",
        },
      ],
    },
    {
      nome: "Nova York",
      pontos_turisticos: [
        {
          nome: "Estátua da Liberdade",
          historia:
            "Presente da França em 1886, tornou-se símbolo da liberdade e da imigração.",
        },
        {
          nome: "Central Park",
          historia:
            "Um dos maiores parques urbanos do mundo, inaugurado em 1858.",
        },
        {
          nome: "Times Square",
          historia:
            "Famosa por seus letreiros luminosos e como centro do entretenimento.",
        },
        {
          nome: "Empire State Building",
          historia:
            "Arranha-céu icônico concluído em 1931, símbolo da engenharia americana.",
        },
        {
          nome: "Museu de História Natural",
          historia:
            "Fundado em 1869, é referência mundial em ciências naturais e antropologia.",
        },
      ],
    },
    {
      nome: "Londres",
      pontos_turisticos: [
        {
          nome: "Big Ben",
          historia:
            "Torre do relógio concluída em 1859, tornou-se símbolo da monarquia britânica.",
        },
        {
          nome: "London Eye",
          historia:
            "Inaugurada no ano 2000, a roda-gigante oferece vistas panorâmicas do Tâmisa.",
        },
        {
          nome: "Tower Bridge",
          historia:
            "Ponte basculante concluída em 1894, famosa por sua arquitetura vitoriana.",
        },
        {
          nome: "Palácio de Buckingham",
          historia: "Residência oficial da monarquia desde 1837.",
        },
        {
          nome: "Museu Britânico",
          historia:
            "Fundado em 1753, abriga milhões de peças históricas de diversas civilizações.",
        },
      ],
    },
    {
      nome: "Barcelona",
      pontos_turisticos: [
        {
          nome: "Sagrada Família",
          historia:
            "Basílica projetada por Antoni Gaudí em 1882, ainda em construção.",
        },
        {
          nome: "Parque Güell",
          historia:
            "Parque modernista criado por Gaudí no início do século XX.",
        },
        {
          nome: "Casa Batlló",
          historia:
            "Edifício reformado por Gaudí em 1904, famoso por suas formas orgânicas.",
        },
        {
          nome: "La Rambla",
          historia:
            "Avenida histórica que liga o centro ao porto, cheia de cultura e comércio.",
        },
        {
          nome: "Camp Nou",
          historia: "Estádio inaugurado em 1957, sede do FC Barcelona.",
        },
      ],
    },
    {
      nome: "Sydney",
      pontos_turisticos: [
        {
          nome: "Ópera de Sydney",
          historia:
            "Inaugurada em 1973, célebre por sua arquitetura inspirada em velas.",
        },
        {
          nome: "Harbour Bridge",
          historia:
            "Ponte concluída em 1932 que conecta o centro à costa norte.",
        },
        {
          nome: "Bondi Beach",
          historia:
            "Praia icônica da Austrália, famosa desde o início do século XX.",
        },
        {
          nome: "Taronga Zoo",
          historia:
            "Aberto em 1916, é um dos zoológicos mais importantes do país.",
        },
        {
          nome: "The Rocks",
          historia:
            "Bairro histórico que foi o primeiro assentamento europeu em Sydney.",
        },
      ],
    },
    {
      nome: "Berlim",
      pontos_turisticos: [
        {
          nome: "Portão de Brandemburgo",
          historia: "Construído em 1791, símbolo da unificação alemã.",
        },
        {
          nome: "Muro de Berlim",
          historia:
            "Erguido em 1961 e derrubado em 1989, dividiu a cidade por quase três décadas.",
        },
        {
          nome: "Reichstag",
          historia:
            "Prédio do parlamento alemão, reconstruído após 1990 com cúpula de vidro.",
        },
        {
          nome: "Ilha dos Museus",
          historia:
            "Conjunto de museus iniciado no século XIX, patrimônio da humanidade.",
        },
        {
          nome: "Alexanderplatz",
          historia: "Praça famosa modernizada no período da Alemanha Oriental.",
        },
      ],
    },
    {
      nome: "Cairo",
      pontos_turisticos: [
        {
          nome: "Pirâmide de Quéops",
          historia:
            "Construída há mais de 4.500 anos, é a maior das pirâmides de Gizé.",
        },
        {
          nome: "Esfinge de Gizé",
          historia:
            "Monólito esculpido datado de cerca de 2500 a.C., guardião da necrópole.",
        },
        {
          nome: "Museu Egípcio",
          historia: "Fundado em 1902, abriga milhares de artefatos faraônicos.",
        },
        {
          nome: "Mesquita de Muhammad Ali",
          historia: "Construída no século XIX, domina a cidadela do Cairo.",
        },
        {
          nome: "Khan el-Khalili",
          historia:
            "Mercado tradicional do século XIV, famoso por especiarias e artesanato.",
        },
      ],
    },
  ],
};
export default dados;