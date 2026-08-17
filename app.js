// ==========================================================================
// MOCK DATA DATABASE
// ==========================================================================

const DATABASE = {
    players: [
        { id: 1, name: "Vinicius Junior", value: "€ 180.00M", club: "Real Madrid", age: 26, nation: "Brasil", flag: "https://flagcdn.com/br.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/ejuxsh1750271859.png", trend: "up", change: "+€20M" },
        { id: 2, name: "Erling Haaland", value: "€ 180.00M", club: "Manchester City", age: 26, nation: "Noruega", flag: "https://flagcdn.com/no.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/un3jr11769182465.png", trend: "stable", change: "0" },
        { id: 3, name: "Jude Bellingham", value: "€ 180.00M", club: "Real Madrid", age: 23, nation: "Inglaterra", flag: "https://flagcdn.com/gb-eng.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/trk5271750271712.png", trend: "up", change: "+€30M" },
        { id: 4, name: "Kylian Mbappé", value: "€ 180.00M", club: "Real Madrid", age: 27, nation: "França", flag: "https://flagcdn.com/fr.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/h9u9vz1733653583.png", trend: "stable", change: "0" },
        { id: 5, name: "Lamine Yamal", value: "€ 150.00M", club: "FC Barcelona", age: 19, nation: "Espanha", flag: "https://flagcdn.com/es.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/m9n4ja1761512633.png", trend: "up", change: "+€50M" },
        { id: 6, name: "Phil Foden", value: "€ 150.00M", club: "Manchester City", age: 26, nation: "Inglaterra", flag: "https://flagcdn.com/gb-eng.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/lbn4sx1769182620.png", trend: "up", change: "+€20M" },
        { id: 7, name: "Bukayo Saka", value: "€ 140.00M", club: "Arsenal FC", age: 24, nation: "Inglaterra", flag: "https://flagcdn.com/gb-eng.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/xfwok41769331816.png", trend: "up", change: "+€10M" },
        { id: 8, name: "Florian Wirtz", value: "€ 130.00M", club: "Bayer Leverkusen", age: 23, nation: "Alemanha", flag: "https://flagcdn.com/de.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/8t6bzo1757088899.png", trend: "up", change: "+€15M" },
        { id: 9, name: "Jamal Musiala", value: "€ 130.00M", club: "Bayern de Munique", age: 23, nation: "Alemanha", flag: "https://flagcdn.com/de.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/vbkv611756416067.png", trend: "up", change: "+€10M" },
        { id: 10, name: "Rodri", value: "€ 130.00M", club: "Manchester City", age: 30, nation: "Espanha", flag: "https://flagcdn.com/es.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/0ml2zi1761148957.png", trend: "stable", change: "0" },
        { id: 11, name: "Declan Rice", value: "€ 120.00M", club: "Arsenal FC", age: 27, nation: "Inglaterra", flag: "https://flagcdn.com/gb-eng.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/do2pew1694204464.png", trend: "up", change: "+€10M" },
        { id: 12, name: "Estêvão", value: "€ 40.00M", club: "Palmeiras / Chelsea", age: 19, nation: "Brasil", flag: "https://flagcdn.com/br.svg", photo: "https://r2.thesportsdb.com/images/media/player/cutout/cdcih71757001906.png", trend: "up", change: "+€25M" }
    ],
    clubs: [
        { id: 1, name: "Real Madrid", league: "La Liga", nation: "Espanha", logo: "https://r2.thesportsdb.com/images/media/team/badge/vwvwrw1473502969.png", value: "€ 1.34B" },
        { id: 2, name: "Manchester City", league: "Premier League", nation: "Inglaterra", logo: "https://r2.thesportsdb.com/images/media/team/badge/vwpvry1467462651.png", value: "€ 1.26B" },
        { id: 3, name: "FC Barcelona", league: "La Liga", nation: "Espanha", logo: "https://r2.thesportsdb.com/images/media/team/badge/wq9sir1639406443.png", value: "€ 948.00M" },
        { id: 4, name: "Arsenal FC", league: "Premier League", nation: "Inglaterra", logo: "https://r2.thesportsdb.com/images/media/team/badge/uyhbfe1612467038.png", value: "€ 1.16B" },
        { id: 5, name: "Bayern de Munique", league: "Bundesliga", nation: "Alemanha", logo: "https://r2.thesportsdb.com/images/media/team/badge/01ogkh1716960412.png", value: "€ 943.00M" },
        { id: 6, name: "Palmeiras", league: "Série A", nation: "Brasil", logo: "https://r2.thesportsdb.com/images/media/team/badge/vsqwqp1473538105.png", value: "€ 210.00M" },
        { id: 7, name: "Flamengo", league: "Série A", nation: "Brasil", logo: "https://r2.thesportsdb.com/images/media/team/badge/syptwx1473538074.png", value: "€ 195.00M" },
        { id: 8, name: "Botafogo", league: "Série A", nation: "Brasil", logo: "https://r2.thesportsdb.com/images/media/team/badge/bs5mbw1733004596.png", value: "€ 136.00M" },
        { id: 9, name: "Cruzeiro", league: "Série A", nation: "Brasil", logo: "https://r2.thesportsdb.com/images/media/team/badge/xupyyq1420743380.png", value: "€ 98.00M" },
        { id: 10, name: "São Paulo", league: "Série A", nation: "Brasil", logo: "https://r2.thesportsdb.com/images/media/team/badge/yryxur1420743477.png", value: "€ 105.00M" },
        { id: 11, name: "Corinthians", league: "Série A", nation: "Brasil", logo: "https://r2.thesportsdb.com/images/media/team/badge/yqsvtt1420743365.png", value: "€ 112.00M" },
        { id: 12, name: "Atlético Mineiro", league: "Série A", nation: "Brasil", logo: "https://r2.thesportsdb.com/images/media/team/badge/vxxuup142074343.png", value: "€ 108.00M" }
    ],
    rumors: [
        {
                "id": 1,
                "playerName": "Florian Wirtz",
                "playerPhoto": "https://r2.thesportsdb.com/images/media/player/cutout/8t6bzo1757088899.png",
                "position": "Meia Atacante",
                "age": 23,
                "originClub": "Bayer Leverkusen",
                "originLogo": "https://media.api-sports.io/football/teams/168.png",
                "destinyClub": "Real Madrid",
                "destinyLogo": "https://r2.thesportsdb.com/images/media/team/badge/vwvwrw1473502969.png",
                "type": "Transferência",
                "probability": 78
        },
        {
                "id": 2,
                "playerName": "Neymar Jr",
                "playerPhoto": "https://media.api-sports.io/football/players/276.png",
                "position": "Ponta Esquerda",
                "age": 34,
                "originClub": "Al-Hilal",
                "originLogo": "https://media.api-sports.io/football/teams/2857.png",
                "destinyClub": "Santos FC",
                "destinyLogo": "https://r2.thesportsdb.com/images/media/team/badge/j8xk9g1679447486.png",
                "type": "Fim de Contrato",
                "probability": 85
        },
        {
                "id": 3,
                "playerName": "Viktor Gyökeres",
                "playerPhoto": "https://media.api-sports.io/football/players/18884.png",
                "position": "Centroavante",
                "age": 28,
                "originClub": "Sporting CP",
                "originLogo": "https://media.api-sports.io/football/teams/228.png",
                "destinyClub": "Arsenal FC",
                "destinyLogo": "https://r2.thesportsdb.com/images/media/team/badge/uyhbfe1612467038.png",
                "type": "Transferência",
                "probability": 62
        },
        {
                "id": 4,
                "playerName": "Antony",
                "playerPhoto": "https://media.api-sports.io/football/players/9971.png",
                "position": "Ponta Direita",
                "age": 26,
                "originClub": "Manchester United",
                "originLogo": "https://r2.thesportsdb.com/images/media/team/badge/xzqdr11517660252.png",
                "destinyClub": "Flamengo",
                "destinyLogo": "https://r2.thesportsdb.com/images/media/team/badge/syptwx1473538074.png",
                "type": "Empréstimo",
                "probability": 45
        }
],
    liveTicker: [
        { text: "OFFICIAL: Lamine Yamal renova com Barcelona até 2030 com multa de €1 Bilhão", type: "official" },
        { text: "RUMOR: Juventus demonstra interesse em Douglas Luiz por empréstimo", type: "rumor" },
        { text: "OFFICIAL: Estêvão junta-se ao Chelsea após mundial de clubes", type: "official" },
        { text: "RUMOR: Bayern de Munique entra na disputa por Florian Wirtz", type: "rumor" },
        { text: "OFFICIAL: Julian Alvarez assina com Atlético de Madrid por €95M", type: "official" },
        { text: "RUMOR: Alexander-Arnold recusa nova proposta do Liverpool visando Real Madrid", type: "rumor" }
    ],
    randomEvents: [
        { title: "NEGÓCIO FECHADO! ✍️", text: "Al-Hilal vende Michael para o Cruzeiro por €8.5M.", type: "official" },
        { title: "RUMOR QUENTE 🔥", text: "Santos faz proposta formal de contrato para retorno de Neymar Jr.", type: "rumor" },
        { title: "MERCADO AQUECIDO ⚡", text: "PSG prepara oferta de €120M por Marcus Rashford do Man United.", type: "rumor" },
        { title: "OFICIAL! 🤝", text: "Bayer Leverkusen anuncia contratação de joia argentina por €18M.", type: "official" },
        { title: "EXCLUSIVO 🚨", text: "Vitor Roque deve ser emprestado ao Real Betis por mais uma temporada.", type: "rumor" }
    ],
    matches: [
        {
            id: 101,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "29/07, 20:00",
            homeTeam: "Atlético Mineiro",
            homeLogo: "",
            awayTeam: "Bragantino",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Arena MRV, Belo Horizonte",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-3-3",
                homePlayers: [
                    { num: 22, name: "Everson", pos: "GK" },
                    { num: 2, name: "Saravia", pos: "DEF" },
                    { num: 3, name: "Fuchs", pos: "DEF" },
                    { num: 4, name: "Junior Alonso", pos: "DEF" },
                    { num: 6, name: "Arana", pos: "DEF" },
                    { num: 5, name: "Otávio", pos: "MID" },
                    { num: 8, name: "Battaglia", pos: "MID" },
                    { num: 10, name: "Gustavo Scarpa", pos: "MID" },
                    { num: 7, name: "Hulk", pos: "FWD" },
                    { num: 9, name: "Deyverson", pos: "FWD" },
                    { num: 11, name: "Paulinho", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 1, name: "Cleiton", pos: "GK" },
                    { num: 2, name: "Andres Hurtado", pos: "DEF" },
                    { num: 3, name: "Pedro Henrique", pos: "DEF" },
                    { num: 4, name: "Eduardo Santos", pos: "DEF" },
                    { num: 6, name: "Luan Cândido", pos: "DEF" },
                    { num: 5, name: "Jadsom", pos: "MID" },
                    { num: 8, name: "Lucas Evangelista", pos: "MID" },
                    { num: 10, name: "Lincoln", pos: "MID" },
                    { num: 7, name: "Helinho", pos: "FWD" },
                    { num: 9, name: "Eduardo Sasha", pos: "FWD" },
                    { num: 11, name: "Henry Mosquera", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 106,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "02/08, 16:00",
            homeTeam: "Flamengo",
            homeLogo: "",
            awayTeam: "Palmeiras",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Maracanã, Rio de Janeiro",
            lineups: {
                homeFormation: "4-2-3-1",
                awayFormation: "4-3-3",
                homePlayers: [
                    { num: 1, name: "Rossi", pos: "GK" },
                    { num: 2, name: "Varela", pos: "DEF" },
                    { num: 3, name: "Léo Ortiz", pos: "DEF" },
                    { num: 4, name: "Léo Pereira", pos: "DEF" },
                    { num: 6, name: "Ayrton Lucas", pos: "DEF" },
                    { num: 8, name: "Gerson", pos: "MID" },
                    { num: 5, name: "Pulgar", pos: "MID" },
                    { num: 7, name: "De La Cruz", pos: "MID" },
                    { num: 14, name: "Arrascaeta", pos: "MID" },
                    { num: 11, name: "Cebolinha", pos: "FWD" },
                    { num: 9, name: "Pedro", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 21, name: "Weverton", pos: "GK" },
                    { num: 2, name: "Rocha", pos: "DEF" },
                    { num: 15, name: "Gómez", pos: "DEF" },
                    { num: 26, name: "Murilo", pos: "DEF" },
                    { num: 22, name: "Piquerez", pos: "DEF" },
                    { num: 5, name: "Aníbal Moreno", pos: "MID" },
                    { num: 8, name: "Zé Rafael", pos: "MID" },
                    { num: 23, name: "Veiga", pos: "MID" },
                    { num: 41, name: "Estêvão", pos: "FWD" },
                    { num: 10, name: "Rony", pos: "FWD" },
                    { num: 7, name: "Felipe Anderson", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 107,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "02/08, 18:30",
            homeTeam: "São Paulo",
            homeLogo: "",
            awayTeam: "Corinthians",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "MorumBIS, São Paulo",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-3-1-2",
                homePlayers: [
                    { num: 23, name: "Rafael", pos: "GK" },
                    { num: 13, name: "Rafinha", pos: "DEF" },
                    { num: 5, name: "Arboleda", pos: "DEF" },
                    { num: 4, name: "Alan Franco", pos: "DEF" },
                    { num: 6, name: "Welington", pos: "DEF" },
                    { num: 25, name: "Alisson", pos: "MID" },
                    { num: 29, name: "Pablo Maia", pos: "MID" },
                    { num: 7, name: "Lucas Moura", pos: "MID" },
                    { num: 10, name: "Luciano", pos: "MID" },
                    { num: 47, name: "Ferreira", pos: "FWD" },
                    { num: 9, name: "Calleri", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 1, name: "Hugo Souza", pos: "GK" },
                    { num: 2, name: "Fagner", pos: "DEF" },
                    { num: 3, name: "Felix Torres", pos: "DEF" },
                    { num: 4, name: "Cacá", pos: "DEF" },
                    { num: 6, name: "Hugo", pos: "DEF" },
                    { num: 5, name: "Raniele", pos: "MID" },
                    { num: 8, name: "Alex Santana", pos: "MID" },
                    { num: 10, name: "Garro", pos: "MID" },
                    { num: 77, name: "Igor Coronado", pos: "MID" },
                    { num: 9, name: "Yuri Alberto", pos: "FWD" },
                    { num: 11, name: "Romero", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 108,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "03/08, 16:00",
            homeTeam: "Fluminense",
            homeLogo: "",
            awayTeam: "Vasco da Gama",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Maracanã, Rio de Janeiro",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-3-3",
                homePlayers: [
                    { num: 1, name: "Fábio", pos: "GK" },
                    { num: 2, name: "Samuel Xavier", pos: "DEF" },
                    { num: 3, name: "Thiago Silva", pos: "DEF" },
                    { num: 4, name: "Thiago Santos", pos: "DEF" },
                    { num: 6, name: "Diogo Barbosa", pos: "DEF" },
                    { num: 8, name: "Martinelli", pos: "MID" },
                    { num: 10, name: "Ganso", pos: "MID" },
                    { num: 20, name: "Nonato", pos: "MID" },
                    { num: 7, name: "Arias", pos: "FWD" },
                    { num: 14, name: "Germán Cano", pos: "FWD" },
                    { num: 11, name: "Keno", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 1, name: "Léo Jardim", pos: "GK" },
                    { num: 2, name: "Paulo Henrique", pos: "DEF" },
                    { num: 3, name: "Léo", pos: "DEF" },
                    { num: 4, name: "Maicon", pos: "DEF" },
                    { num: 6, name: "Lucas Piton", pos: "DEF" },
                    { num: 5, name: "Hugo Moura", pos: "MID" },
                    { num: 8, name: "Mateus Carvalho", pos: "MID" },
                    { num: 10, name: "Payet", pos: "MID" },
                    { num: 7, name: "Adson", pos: "FWD" },
                    { num: 99, name: "Vegetti", pos: "FWD" },
                    { num: 11, name: "David", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 105,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "03/08, 18:30",
            homeTeam: "Grêmio",
            homeLogo: "",
            awayTeam: "Internacional",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Arena do Grêmio, Porto Alegre",
            lineups: {
                homeFormation: "4-2-3-1",
                awayFormation: "4-3-1-2",
                homePlayers: [
                    { num: 1, name: "Marchesín", pos: "GK" },
                    { num: 2, name: "João Pedro", pos: "DEF" },
                    { num: 3, name: "Kannemann", pos: "DEF" },
                    { num: 4, name: "Jemerson", pos: "DEF" },
                    { num: 6, name: "Reinaldo", pos: "DEF" },
                    { num: 5, name: "Villasanti", pos: "MID" },
                    { num: 8, name: "Dodi", pos: "MID" },
                    { num: 10, name: "Cristaldo", pos: "MID" },
                    { num: 7, name: "Soteldo", pos: "FWD" },
                    { num: 9, name: "Braithwaite", pos: "FWD" },
                    { num: 11, name: "Pavón", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 1, name: "Rochet", pos: "GK" },
                    { num: 2, name: "Bustos", pos: "DEF" },
                    { num: 3, name: "Mercado", pos: "DEF" },
                    { num: 4, name: "Vitão", pos: "DEF" },
                    { num: 6, name: "Bernabei", pos: "DEF" },
                    { num: 5, name: "Fernando", pos: "MID" },
                    { num: 8, name: "Bruno Henrique", pos: "MID" },
                    { num: 10, name: "Alan Patrick", pos: "MID" },
                    { num: 27, name: "Maurício", pos: "MID" },
                    { num: 13, name: "Valencia", pos: "FWD" },
                    { num: 19, name: "Borré", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 109,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "04/08, 16:00",
            homeTeam: "Botafogo",
            homeLogo: "",
            awayTeam: "Cruzeiro",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Estádio Nilton Santos, Rio de Janeiro",
            lineups: {
                homeFormation: "4-2-3-1",
                awayFormation: "4-3-3",
                homePlayers: [
                    { num: 12, name: "John", pos: "GK" },
                    { num: 2, name: "Mateo Ponte", pos: "DEF" },
                    { num: 3, name: "Bastos", pos: "DEF" },
                    { num: 4, name: "Barboza", pos: "DEF" },
                    { num: 6, name: "Cuiabano", pos: "DEF" },
                    { num: 5, name: "Gregore", pos: "MID" },
                    { num: 8, name: "Marlon Freitas", pos: "MID" },
                    { num: 10, name: "Savarino", pos: "MID" },
                    { num: 7, name: "Luiz Henrique", pos: "FWD" },
                    { num: 9, name: "Igor Jesus", pos: "FWD" },
                    { num: 11, name: "Thiago Almada", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 1, name: "Cássio", pos: "GK" },
                    { num: 2, name: "William", pos: "DEF" },
                    { num: 3, name: "Zé Ivaldo", pos: "DEF" },
                    { num: 4, name: "Villalba", pos: "DEF" },
                    { num: 6, name: "Marlon", pos: "DEF" },
                    { num: 5, name: "Lucas Romero", pos: "MID" },
                    { num: 8, name: "Matheus Henrique", pos: "MID" },
                    { num: 10, name: "Matheus Pereira", pos: "MID" },
                    { num: 7, name: "Barreal", pos: "FWD" },
                    { num: 9, name: "Kaio Jorge", pos: "FWD" },
                    { num: 11, name: "Arthur Gomes", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 110,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "04/08, 18:30",
            homeTeam: "Bahia",
            homeLogo: "",
            awayTeam: "Santos FC",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Arena Fonte Nova, Salvador",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-3-3",
                homePlayers: [
                    { num: 1, name: "Marcos Felipe", pos: "GK" },
                    { num: 2, name: "Arias", pos: "DEF" },
                    { num: 3, name: "Gabriel Xavier", pos: "DEF" },
                    { num: 4, name: "Kanu", pos: "DEF" },
                    { num: 6, name: "Luciano Juba", pos: "DEF" },
                    { num: 5, name: "Caio Alexandre", pos: "MID" },
                    { num: 8, name: "Jean Lucas", pos: "MID" },
                    { num: 10, name: "Everton Ribeiro", pos: "MID" },
                    { num: 7, name: "Ademir", pos: "FWD" },
                    { num: 9, name: "Everaldo", pos: "FWD" },
                    { num: 11, name: "Thaciano", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 1, name: "Brazão", pos: "GK" },
                    { num: 2, name: "JP Chermont", pos: "DEF" },
                    { num: 3, name: "Gil", pos: "DEF" },
                    { num: 4, name: "Jair", pos: "DEF" },
                    { num: 6, name: "Escobar", pos: "DEF" },
                    { num: 5, name: "João Schmidt", pos: "MID" },
                    { num: 8, name: "Diego Pituca", pos: "MID" },
                    { num: 10, name: "Giuliano", pos: "MID" },
                    { num: 7, name: "Pedrinho", pos: "FWD" },
                    { num: 9, name: "Furch", pos: "FWD" },
                    { num: 11, name: "Guilherme", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 111,
            league: "brasileirao",
            leagueName: "Brasileirão Série A",
            status: "scheduled",
            minute: "05/08, 20:00",
            homeTeam: "Fortaleza",
            homeLogo: "",
            awayTeam: "Athletico Paranaense",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Arena Castelão, Fortaleza",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-2-3-1",
                homePlayers: [
                    { num: 1, name: "João Ricardo", pos: "GK" },
                    { num: 2, name: "Tinga", pos: "DEF" },
                    { num: 3, name: "Brítez", pos: "DEF" },
                    { num: 4, name: "Titi", pos: "DEF" },
                    { num: 6, name: "Bruno Pacheco", pos: "DEF" },
                    { num: 5, name: "Lucas Sasha", pos: "MID" },
                    { num: 8, name: "Hércules", pos: "MID" },
                    { num: 10, name: "Pochettino", pos: "MID" },
                    { num: 7, name: "Yago Pikachu", pos: "FWD" },
                    { num: 9, name: "Lucero", pos: "FWD" },
                    { num: 11, name: "Moisés", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 1, name: "Léo Linck", pos: "GK" },
                    { num: 2, name: "Erick", pos: "DEF" },
                    { num: 3, name: "Kaique Rocha", pos: "DEF" },
                    { num: 4, name: "Thiago Heleno", pos: "DEF" },
                    { num: 6, name: "Esquivel", pos: "DEF" },
                    { num: 5, name: "Fernandinho", pos: "MID" },
                    { num: 8, name: "Gabriel", pos: "MID" },
                    { num: 10, name: "Zapelli", pos: "MID" },
                    { num: 7, name: "Cuello", pos: "FWD" },
                    { num: 9, name: "Mastriani", pos: "FWD" },
                    { num: 11, name: "Canobbio", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 102,
            league: "champions",
            leagueName: "Champions League",
            status: "scheduled",
            minute: "18/08, 21:00",
            homeTeam: "Real Madrid",
            homeLogo: "",
            awayTeam: "Manchester City",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Santiago Bernabéu, Madrid",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-1-4-1",
                homePlayers: [
                    { num: 1, name: "Courtois", pos: "GK" },
                    { num: 2, name: "Carvajal", pos: "DEF" },
                    { num: 3, name: "Militão", pos: "DEF" },
                    { num: 22, name: "Rüdiger", pos: "DEF" },
                    { num: 23, name: "Mendy", pos: "DEF" },
                    { num: 8, name: "Valverde", pos: "MID" },
                    { num: 14, name: "Tchouaméni", pos: "MID" },
                    { num: 5, name: "Bellingham", pos: "MID" },
                    { num: 11, name: "Rodrygo", pos: "FWD" },
                    { num: 9, name: "Mbappé", pos: "FWD" },
                    { num: 7, name: "Vinicius Jr", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 31, name: "Ederson", pos: "GK" },
                    { num: 82, name: "Lewis", pos: "DEF" },
                    { num: 3, name: "Dias", pos: "DEF" },
                    { num: 25, name: "Akanji", pos: "DEF" },
                    { num: 24, name: "Gvardiol", pos: "DEF" },
                    { num: 16, name: "Rodri", pos: "MID" },
                    { num: 20, name: "Bernardo Silva", pos: "MID" },
                    { num: 17, name: "De Bruyne", pos: "MID" },
                    { num: 47, name: "Foden", pos: "MID" },
                    { num: 11, name: "Doku", pos: "MID" },
                    { num: 9, name: "Haaland", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 103,
            league: "premier",
            leagueName: "Premier League",
            status: "scheduled",
            minute: "10/08, 12:30",
            homeTeam: "Arsenal FC",
            homeLogo: "",
            awayTeam: "Manchester City",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Emirates Stadium, London",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-3-3",
                homePlayers: [
                    { num: 22, name: "Raya", pos: "GK" },
                    { num: 4, name: "White", pos: "DEF" },
                    { num: 2, name: "Saliba", pos: "DEF" },
                    { num: 6, name: "Gabriel", pos: "DEF" },
                    { num: 17, name: "Zinchenko", pos: "DEF" },
                    { num: 41, name: "Rice", pos: "MID" },
                    { num: 8, name: "Odegaard", pos: "MID" },
                    { num: 29, name: "Havertz", pos: "MID" },
                    { num: 7, name: "Saka", pos: "FWD" },
                    { num: 9, name: "Gyökeres", pos: "FWD" },
                    { num: 11, name: "Martinelli", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 31, name: "Ederson", pos: "GK" },
                    { num: 82, name: "Lewis", pos: "DEF" },
                    { num: 3, name: "Dias", pos: "DEF" },
                    { num: 25, name: "Akanji", pos: "DEF" },
                    { num: 24, name: "Gvardiol", pos: "DEF" },
                    { num: 16, name: "Rodri", pos: "MID" },
                    { num: 20, name: "Bernardo Silva", pos: "MID" },
                    { num: 17, name: "De Bruyne", pos: "MID" },
                    { num: 47, name: "Foden", pos: "MID" },
                    { num: 11, name: "Doku", pos: "MID" },
                    { num: 9, name: "Haaland", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        },
        {
            id: 104,
            league: "laliga",
            leagueName: "La Liga",
            status: "scheduled",
            minute: "15/08, 21:00",
            homeTeam: "FC Barcelona",
            homeLogo: "",
            awayTeam: "Atlético de Madrid",
            awayLogo: "",
            score: "vs",
            homeGoals: 0,
            awayGoals: 0,
            venue: "Camp Nou, Barcelona",
            lineups: {
                homeFormation: "4-3-3",
                awayFormation: "4-4-2",
                homePlayers: [
                    { num: 1, name: "Ter Stegen", pos: "GK" },
                    { num: 23, name: "Koundé", pos: "DEF" },
                    { num: 4, name: "Araújo", pos: "DEF" },
                    { num: 2, name: "Cubarsí", pos: "DEF" },
                    { num: 3, name: "Balde", pos: "DEF" },
                    { num: 8, name: "Pedri", pos: "MID" },
                    { num: 21, name: "De Jong", pos: "MID" },
                    { num: 6, name: "Gavi", pos: "MID" },
                    { num: 19, name: "Lamine Yamal", pos: "FWD" },
                    { num: 9, name: "Lewandowski", pos: "FWD" },
                    { num: 11, name: "Raphinha", pos: "FWD" }
                ],
                awayPlayers: [
                    { num: 13, name: "Oblak", pos: "GK" },
                    { num: 16, name: "Molina", pos: "DEF" },
                    { num: 2, name: "Giménez", pos: "DEF" },
                    { num: 20, name: "Witsel", pos: "DEF" },
                    { num: 22, name: "Hermoso", pos: "DEF" },
                    { num: 14, name: "Llorente", pos: "MID" },
                    { num: 5, name: "De Paul", pos: "MID" },
                    { num: 6, name: "Koke", pos: "MID" },
                    { num: 17, name: "Riquelme", pos: "MID" },
                    { num: 7, name: "Griezmann", pos: "FWD" },
                    { num: 19, name: "Julián Álvarez", pos: "FWD" }
                ]
            },
            stats: { possession: [50, 50], shots: [0, 0], shotsOnGoal: [0, 0], corners: [0, 0], fouls: [0, 0], offsides: [0, 0] },
            events: []
        }
    ],
    standings: {
        brasileirao: [
            { pos: 1, team: "Palmeiras", logo: "https://r2.thesportsdb.com/images/media/team/badge/s4rtrv1611760447.png", p: 20, w: 13, d: 5, l: 2, diff: "+18", gls: "34:16", form: ['d','w','w','w','l'], pts: 44, zone: "libertadores" },
            { pos: 2, team: "Flamengo", logo: "https://r2.thesportsdb.com/images/media/team/badge/yutqvw1473504107.png", p: 19, w: 11, d: 5, l: 3, diff: "+19", gls: "36:17", form: ['d','l','w','w','d'], pts: 38, zone: "libertadores" },
            { pos: 3, team: "Athletico Paranaense", logo: "https://r2.thesportsdb.com/images/media/team/badge/s2r4rr1611760334.png", p: 20, w: 11, d: 3, l: 6, diff: "+9", gls: "28:19", form: ['d','w','w','w','w'], pts: 36, zone: "libertadores" },
            { pos: 4, team: "Fluminense", logo: "https://r2.thesportsdb.com/images/media/team/badge/yupyrw1420743400.png", p: 20, w: 9, d: 6, l: 5, diff: "+5", gls: "30:25", form: ['w','l','d','d','d'], pts: 33, zone: "libertadores" },
            { pos: 5, team: "Red Bull Bragantino", logo: "https://r2.thesportsdb.com/images/media/team/badge/25hskp1680193139.png", p: 20, w: 9, d: 4, l: 7, diff: "+6", gls: "26:20", form: ['w','w','w','d','d'], pts: 31, zone: "lib-qual" },
            { pos: 6, team: "Bahia", logo: "https://r2.thesportsdb.com/images/media/team/badge/1kldv61633519890.png", p: 20, w: 8, d: 7, l: 5, diff: "+4", gls: "29:25", form: ['l','w','w','d','d'], pts: 31, zone: "sulamericana" },
            { pos: 7, team: "Botafogo", logo: "https://r2.thesportsdb.com/images/media/team/badge/7b831f1722880005.png", p: 20, w: 8, d: 5, l: 7, diff: "+2", gls: "34:32", form: ['d','l','w','d','w'], pts: 29, zone: "sulamericana" },
            { pos: 8, team: "Atlético Mineiro", logo: "https://r2.thesportsdb.com/images/media/team/badge/vxxuup1420743343.png", p: 20, w: 8, d: 4, l: 8, diff: "0", gls: "25:25", form: ['w','l','w','d','w'], pts: 28, zone: "sulamericana" },
            { pos: 9, team: "Corinthians", logo: "https://r2.thesportsdb.com/images/media/team/badge/yqsvtt1420743365.png", p: 20, w: 7, d: 7, l: 6, diff: "+2", gls: "22:20", form: ['l','w','w','w','d'], pts: 28, zone: "sulamericana" },
            { pos: 10, team: "Coritiba", logo: "https://r2.thesportsdb.com/images/media/team/badge/xqqsxs1420743368.png", p: 20, w: 7, d: 6, l: 7, diff: "-2", gls: "25:27", form: ['w','w','l','l','d'], pts: 27, zone: "sulamericana" },
            { pos: 11, team: "Cruzeiro", logo: "https://r2.thesportsdb.com/images/media/team/badge/xupyyq1420743380.png", p: 20, w: 7, d: 6, l: 7, diff: "-4", gls: "26:30", form: ['d','w','d','w','l'], pts: 27, zone: "sulamericana" },
            { pos: 12, team: "São Paulo", logo: "https://r2.thesportsdb.com/images/media/team/badge/yryxur1420743477.png", p: 20, w: 7, d: 5, l: 8, diff: "+2", gls: "25:23", form: ['l','d','l','l','d'], pts: 26, zone: "sulamericana" },
            { pos: 13, team: "Vitória", logo: "https://r2.thesportsdb.com/images/media/team/badge/vtsttx1420743534.png", p: 20, w: 7, d: 5, l: 8, diff: "-5", gls: "22:27", form: ['w','l','w','d','l'], pts: 26, zone: "neutral" },
            { pos: 14, team: "Santos FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/rrusut1420743452.png", p: 20, w: 5, d: 7, l: 8, diff: "-4", gls: "29:33", form: ['l','l','w','l','d'], pts: 22, zone: "neutral" },
            { pos: 15, team: "Grêmio", logo: "https://r2.thesportsdb.com/images/media/team/badge/yvryvw1420743410.png", p: 20, w: 5, d: 7, l: 8, diff: "-4", gls: "22:26", form: ['d','w','l','l','d'], pts: 22, zone: "neutral" },
            { pos: 16, team: "Internacional", logo: "https://r2.thesportsdb.com/images/media/team/badge/tsxyur1420743419.png", p: 20, w: 5, d: 6, l: 9, diff: "-4", gls: "22:26", form: ['w','l','l','l','l'], pts: 21, zone: "neutral" },
            { pos: 17, team: "Vasco da Gama", logo: "https://r2.thesportsdb.com/images/media/team/badge/wtrvqp1420743527.png", p: 20, w: 5, d: 6, l: 9, diff: "-8", gls: "23:31", form: ['l','l','l','l','d'], pts: 21, zone: "relegation" },
            { pos: 18, team: "Juventude", logo: "https://r2.thesportsdb.com/images/media/team/badge/2g41b71611760416.png", p: 20, w: 5, d: 6, l: 9, diff: "-9", gls: "23:32", form: ['w','l','w','l','w'], pts: 21, zone: "relegation" },
            { pos: 19, team: "Criciúma", logo: "https://r2.thesportsdb.com/images/media/team/badge/41f87s1611760361.png", p: 19, w: 5, d: 5, l: 9, diff: "-5", gls: "21:26", form: ['l','w','l','w','d'], pts: 20, zone: "relegation" },
            { pos: 20, team: "Cuiabá", logo: "https://r2.thesportsdb.com/images/media/team/badge/7a2q431611760368.png", p: 20, w: 1, d: 7, l: 12, diff: "-22", gls: "19:41", form: ['l','l','l','l','d'], pts: 10, zone: "relegation" }
        ],
        premier: [
            { pos: 1, team: "Manchester City", logo: "https://r2.thesportsdb.com/images/media/team/badge/vwpvry1467462651.png", p: 20, w: 15, d: 3, l: 2, diff: "+32", gls: "51:19", form: ['w','w','w','d','w'], pts: 48, zone: "champions" },
            { pos: 2, team: "Arsenal FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/uywrrp1473872190.png", p: 20, w: 14, d: 4, l: 2, diff: "+28", gls: "45:17", form: ['w','w','d','w','w'], pts: 46, zone: "champions" },
            { pos: 3, team: "Liverpool FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/57y2n21689255280.png", p: 20, w: 13, d: 5, l: 2, diff: "+24", gls: "43:19", form: ['w','d','w','w','l'], pts: 44, zone: "champions" },
            { pos: 4, team: "Aston Villa", logo: "https://r2.thesportsdb.com/images/media/team/badge/g9069n1689255263.png", p: 20, w: 12, d: 4, l: 4, diff: "+15", gls: "38:23", form: ['w','l','w','w','d'], pts: 40, zone: "champions" },
            { pos: 5, team: "Tottenham Hotspur", logo: "https://r2.thesportsdb.com/images/media/team/badge/19ad8j1534887714.png", p: 20, w: 11, d: 3, l: 6, diff: "+14", gls: "42:28", form: ['l','w','w','l','w'], pts: 36, zone: "europa" },
            { pos: 6, team: "Chelsea FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/yvwvru1448813201.png", p: 20, w: 10, d: 5, l: 5, diff: "+11", gls: "37:26", form: ['w','d','l','w','w'], pts: 35, zone: "conference" },
            { pos: 7, team: "Newcastle United", logo: "https://r2.thesportsdb.com/images/media/team/badge/xxyvvt1420743431.png", p: 20, w: 10, d: 4, l: 6, diff: "+10", gls: "35:25", form: ['w','w','l','d','l'], pts: 34, zone: "neutral" },
            { pos: 8, team: "Manchester United", logo: "https://r2.thesportsdb.com/images/media/team/badge/03ex8j1534887556.png", p: 20, w: 9, d: 4, l: 7, diff: "+2", gls: "29:27", form: ['l','w','d','w','l'], pts: 31, zone: "neutral" },
            { pos: 9, team: "Brighton & Hove Albion", logo: "https://r2.thesportsdb.com/images/media/team/badge/u2q73u1689255288.png", p: 20, w: 8, d: 6, l: 6, diff: "+4", gls: "32:28", form: ['d','w','d','l','w'], pts: 30, zone: "neutral" },
            { pos: 10, team: "West Ham United", logo: "https://r2.thesportsdb.com/images/media/team/badge/tyvwtr1420743542.png", p: 20, w: 8, d: 5, l: 7, diff: "-1", gls: "28:29", form: ['w','l','d','w','d'], pts: 29, zone: "neutral" },
            { pos: 11, team: "AFC Bournemouth", logo: "https://r2.thesportsdb.com/images/media/team/badge/edq5s51689255273.png", p: 20, w: 7, d: 6, l: 7, diff: "-2", gls: "27:29", form: ['w','w','d','l','d'], pts: 27, zone: "neutral" },
            { pos: 12, team: "Fulham FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/25hskp1680193139.png", p: 20, w: 7, d: 5, l: 8, diff: "-3", gls: "26:29", form: ['l','d','w','l','w'], pts: 26, zone: "neutral" },
            { pos: 13, team: "Wolverhampton", logo: "https://r2.thesportsdb.com/images/media/team/badge/vqwsry1420743549.png", p: 20, w: 7, d: 4, l: 9, diff: "-5", gls: "25:30", form: ['l','w','l','w','d'], pts: 25, zone: "neutral" },
            { pos: 14, team: "Crystal Palace", logo: "https://r2.thesportsdb.com/images/media/team/badge/12832n1689255294.png", p: 20, w: 6, d: 6, l: 8, diff: "-6", gls: "23:29", form: ['d','l','w','d','l'], pts: 24, zone: "neutral" },
            { pos: 15, team: "Brentford FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/7a2q431611760368.png", p: 20, w: 6, d: 5, l: 9, diff: "-7", gls: "24:31", form: ['l','l','d','w','l'], pts: 23, zone: "neutral" },
            { pos: 16, team: "Everton FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/q2u0ty1689255301.png", p: 20, w: 5, d: 6, l: 9, diff: "-9", gls: "20:29", form: ['d','d','l','l','w'], pts: 21, zone: "neutral" },
            { pos: 17, team: "Nottingham Forest", logo: "https://r2.thesportsdb.com/images/media/team/badge/03ex8j1534887556.png", p: 20, w: 5, d: 5, l: 10, diff: "-12", gls: "21:33", form: ['w','l','l','d','l'], pts: 20, zone: "neutral" },
            { pos: 18, team: "Leicester City", logo: "https://r2.thesportsdb.com/images/media/team/badge/yutqvw1473504107.png", p: 20, w: 4, d: 5, l: 11, diff: "-16", gls: "19:35", form: ['l','l','d','l','l'], pts: 17, zone: "relegation" },
            { pos: 19, team: "Ipswich Town", logo: "https://r2.thesportsdb.com/images/media/team/badge/rrusut1420743452.png", p: 20, w: 3, d: 6, l: 11, diff: "-18", gls: "18:36", form: ['l','d','l','l','d'], pts: 15, zone: "relegation" },
            { pos: 20, team: "Southampton FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/vtsttx1420743534.png", p: 20, w: 2, d: 4, l: 14, diff: "-24", gls: "15:39", form: ['l','l','l','d','l'], pts: 10, zone: "relegation" }
        ],
        laliga: [
            { pos: 1, team: "Real Madrid", logo: "https://r2.thesportsdb.com/images/media/team/badge/7o99e01726059298.png", p: 20, w: 16, d: 3, l: 1, diff: "+33", gls: "48:15", form: ['w','w','w','d','w'], pts: 51, zone: "champions" },
            { pos: 2, team: "FC Barcelona", logo: "https://r2.thesportsdb.com/images/media/team/badge/xqwqrr1473872452.png", p: 20, w: 15, d: 3, l: 2, diff: "+30", gls: "52:22", form: ['w','w','d','w','w'], pts: 48, zone: "champions" },
            { pos: 3, team: "Atlético de Madrid", logo: "https://r2.thesportsdb.com/images/media/team/badge/7b831f1722880005.png", p: 20, w: 13, d: 5, l: 2, diff: "+21", gls: "38:17", form: ['w','d','w','w','w'], pts: 44, zone: "champions" },
            { pos: 4, team: "Athletic Bilbao", logo: "https://r2.thesportsdb.com/images/media/team/badge/xpyttw1420743329.png", p: 20, w: 11, d: 5, l: 4, diff: "+14", gls: "33:19", form: ['d','w','w','d','w'], pts: 38, zone: "champions" },
            { pos: 5, team: "Villarreal CF", logo: "https://r2.thesportsdb.com/images/media/team/badge/vxxvut1420743513.png", p: 20, w: 10, d: 5, l: 5, diff: "+9", gls: "36:27", form: ['w','l','w','w','d'], pts: 35, zone: "europa" },
            { pos: 6, team: "Real Sociedad", logo: "https://r2.thesportsdb.com/images/media/team/badge/vrvsyv1420743441.png", p: 20, w: 9, d: 5, l: 6, diff: "+6", gls: "27:21", form: ['w','d','l','w','d'], pts: 32, zone: "conference" },
            { pos: 7, team: "Real Betis", logo: "https://r2.thesportsdb.com/images/media/team/badge/xruuvy1420743437.png", p: 20, w: 8, d: 7, l: 5, diff: "+4", gls: "26:22", form: ['d','w','d','d','w'], pts: 31, zone: "neutral" },
            { pos: 8, team: "Girona FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/25hskp1680193139.png", p: 20, w: 8, d: 5, l: 7, diff: "+3", gls: "30:27", form: ['l','w','l','w','w'], pts: 29, zone: "neutral" },
            { pos: 9, team: "CA Osasuna", logo: "https://r2.thesportsdb.com/images/media/team/badge/yqsvtt1420743365.png", p: 20, w: 7, d: 7, l: 6, diff: "0", gls: "25:25", form: ['d','l','w','d','d'], pts: 28, zone: "neutral" },
            { pos: 10, team: "Celta de Vigo", logo: "https://r2.thesportsdb.com/images/media/team/badge/vvwyry1420743354.png", p: 20, w: 7, d: 5, l: 8, diff: "-1", gls: "29:30", form: ['w','l','d','w','l'], pts: 26, zone: "neutral" },
            { pos: 11, team: "Rayo Vallecano", logo: "https://r2.thesportsdb.com/images/media/team/badge/uuvsut1420743435.png", p: 20, w: 6, d: 7, l: 7, diff: "-2", gls: "22:24", form: ['d','d','w','l','d'], pts: 25, zone: "neutral" },
            { pos: 12, team: "Sevilla FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/s4rtrv1611760447.png", p: 20, w: 6, d: 6, l: 8, diff: "-4", gls: "23:27", form: ['l','w','l','d','w'], pts: 24, zone: "neutral" },
            { pos: 13, team: "RCD Mallorca", logo: "https://r2.thesportsdb.com/images/media/team/badge/vtsttx1420743534.png", p: 20, w: 6, d: 5, l: 9, diff: "-5", gls: "20:25", form: ['w','l','l','d','l'], pts: 23, zone: "neutral" },
            { pos: 14, team: "Getafe CF", logo: "https://r2.thesportsdb.com/images/media/team/badge/yvryvw1420743410.png", p: 20, w: 5, d: 7, l: 8, diff: "-6", gls: "18:24", form: ['d','d','w','l','d'], pts: 22, zone: "neutral" },
            { pos: 15, team: "RCD Espanyol", logo: "https://r2.thesportsdb.com/images/media/team/badge/xupyyq1420743380.png", p: 20, w: 5, d: 5, l: 10, diff: "-8", gls: "21:29", form: ['l','w','l','d','l'], pts: 20, zone: "neutral" },
            { pos: 16, team: "Deportivo Alavés", logo: "https://r2.thesportsdb.com/images/media/team/badge/rrusut1420743452.png", p: 20, w: 5, d: 4, l: 11, diff: "-10", gls: "20:30", form: ['l','l','d','w','l'], pts: 19, zone: "neutral" },
            { pos: 17, team: "UD Las Palmas", logo: "https://r2.thesportsdb.com/images/media/team/badge/7a2q431611760368.png", p: 20, w: 4, d: 6, l: 10, diff: "-12", gls: "19:31", form: ['d','l','l','d','w'], pts: 18, zone: "neutral" },
            { pos: 18, team: "CD Leganés", logo: "https://r2.thesportsdb.com/images/media/team/badge/41f87s1611760361.png", p: 20, w: 4, d: 5, l: 11, diff: "-14", gls: "17:31", form: ['l','l','d','l','d'], pts: 17, zone: "relegation" },
            { pos: 19, team: "Valencia CF", logo: "https://r2.thesportsdb.com/images/media/team/badge/yutqvw1473504107.png", p: 20, w: 3, d: 6, l: 11, diff: "-16", gls: "16:32", form: ['l','d','l','l','d'], pts: 15, zone: "relegation" },
            { pos: 20, team: "Real Valladolid", logo: "https://r2.thesportsdb.com/images/media/team/badge/tsxyur1420743419.png", p: 20, w: 2, d: 5, l: 13, diff: "-22", gls: "14:36", form: ['l','l','l','d','l'], pts: 11, zone: "relegation" }
        ],
        bundesliga: [
            { pos: 1, team: "Bayern de Munique", logo: "https://r2.thesportsdb.com/images/media/team/badge/1570531580191959.png", p: 18, w: 14, d: 3, l: 1, diff: "+34", gls: "49:15", form: ['w','w','w','d','w'], pts: 45, zone: "champions" },
            { pos: 2, team: "Bayer Leverkusen", logo: "https://r2.thesportsdb.com/images/media/team/badge/sutqur1420743126.png", p: 18, w: 13, d: 4, l: 1, diff: "+26", gls: "44:18", form: ['w','w','d','w','w'], pts: 43, zone: "champions" },
            { pos: 3, team: "RB Leipzig", logo: "https://r2.thesportsdb.com/images/media/team/badge/25hskp1680193139.png", p: 18, w: 11, d: 4, l: 3, diff: "+18", gls: "36:18", form: ['w','d','w','w','l'], pts: 37, zone: "champions" },
            { pos: 4, team: "Eintracht Frankfurt", logo: "https://r2.thesportsdb.com/images/media/team/badge/03ex8j1534887556.png", p: 18, w: 10, d: 4, l: 4, diff: "+12", gls: "35:23", form: ['w','l','w','d','w'], pts: 34, zone: "champions" },
            { pos: 5, team: "Borussia Dortmund", logo: "https://r2.thesportsdb.com/images/media/team/badge/yvwvru1448813201.png", p: 18, w: 9, d: 5, l: 4, diff: "+10", gls: "33:23", form: ['d','w','l','w','d'], pts: 32, zone: "europa" },
            { pos: 6, team: "VfB Stuttgart", logo: "https://r2.thesportsdb.com/images/media/team/badge/57y2n21689255280.png", p: 18, w: 9, d: 4, l: 5, diff: "+8", gls: "31:23", form: ['w','d','w','l','w'], pts: 31, zone: "conference" },
            { pos: 7, team: "SC Freiburg", logo: "https://r2.thesportsdb.com/images/media/team/badge/xpyttw1420743329.png", p: 18, w: 8, d: 4, l: 6, diff: "+3", gls: "26:23", form: ['w','l','d','w','d'], pts: 28, zone: "neutral" },
            { pos: 8, team: "Werder Bremen", logo: "https://r2.thesportsdb.com/images/media/team/badge/vxxvut1420743513.png", p: 18, w: 7, d: 5, l: 6, diff: "+1", gls: "27:26", form: ['d','w','w','l','d'], pts: 26, zone: "neutral" },
            { pos: 9, team: "Borussia M'gladbach", logo: "https://r2.thesportsdb.com/images/media/team/badge/uuvsut1420743435.png", p: 18, w: 7, d: 3, l: 8, diff: "-1", gls: "25:26", form: ['w','l','d','w','l'], pts: 24, zone: "neutral" },
            { pos: 10, team: "1. FSV Mainz 05", logo: "https://r2.thesportsdb.com/images/media/team/badge/yryxur1420743477.png", p: 18, w: 6, d: 5, l: 7, diff: "-2", gls: "23:25", form: ['l','w','d','d','w'], pts: 23, zone: "neutral" },
            { pos: 11, team: "FC Augsburg", logo: "https://r2.thesportsdb.com/images/media/team/badge/rrusut1420743452.png", p: 18, w: 6, d: 4, l: 8, diff: "-4", gls: "22:26", form: ['w','l','l','d','w'], pts: 22, zone: "neutral" },
            { pos: 12, team: "VfL Wolfsburg", logo: "https://r2.thesportsdb.com/images/media/team/badge/xqqsxs1420743368.png", p: 18, w: 6, d: 3, l: 9, diff: "-5", gls: "24:29", form: ['l','d','w','l','l'], pts: 21, zone: "neutral" },
            { pos: 13, team: "1. FC Heidenheim", logo: "https://r2.thesportsdb.com/images/media/team/badge/1kldv61633519890.png", p: 18, w: 5, d: 4, l: 9, diff: "-6", gls: "21:27", form: ['d','l','l','w','d'], pts: 19, zone: "neutral" },
            { pos: 14, team: "TSG 1899 Hoffenheim", logo: "https://r2.thesportsdb.com/images/media/team/badge/vrvsyv1420743441.png", p: 18, w: 4, d: 6, l: 8, diff: "-8", gls: "22:30", form: ['l','d','d','l','w'], pts: 18, zone: "neutral" },
            { pos: 15, team: "1. FC Union Berlin", logo: "https://r2.thesportsdb.com/images/media/team/badge/xupyyq1420743380.png", p: 18, w: 4, d: 5, l: 9, diff: "-10", gls: "18:28", form: ['d','l','l','d','l'], pts: 17, zone: "neutral" },
            { pos: 16, team: "VfL Bochum", logo: "https://r2.thesportsdb.com/images/media/team/badge/7a2q431611760368.png", p: 18, w: 3, d: 4, l: 11, diff: "-15", gls: "16:31", form: ['l','w','l','l','d'], pts: 13, zone: "relegation" },
            { pos: 17, team: "FC St. Pauli", logo: "https://r2.thesportsdb.com/images/media/team/badge/41f87s1611760361.png", p: 18, w: 3, d: 3, l: 12, diff: "-17", gls: "14:31", form: ['l','l','d','l','d'], pts: 12, zone: "relegation" },
            { pos: 18, team: "Holstein Kiel", logo: "https://r2.thesportsdb.com/images/media/team/badge/vtsttx1420743534.png", p: 18, w: 2, d: 4, l: 12, diff: "-21", gls: "15:36", form: ['l','l','l','d','l'], pts: 10, zone: "relegation" }
        ],
        champions: [
            { pos: 1, team: "Liverpool FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/57y2n21689255280.png", p: 8, w: 7, d: 1, l: 0, diff: "+14", gls: "18:4", form: ['w','w','w','w','d'], pts: 22, zone: "champions" },
            { pos: 2, team: "Inter de Milão", logo: "https://r2.thesportsdb.com/images/media/team/badge/l5hbfd1618330752.png", p: 8, w: 6, d: 2, l: 0, diff: "+11", gls: "14:3", form: ['w','w','d','w','w'], pts: 20, zone: "champions" },
            { pos: 3, team: "FC Barcelona", logo: "https://r2.thesportsdb.com/images/media/team/badge/xqwqrr1473872452.png", p: 8, w: 6, d: 1, l: 1, diff: "+15", gls: "22:7", form: ['w','w','w','l','w'], pts: 19, zone: "champions" },
            { pos: 4, team: "Arsenal FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/uywrrp1473872190.png", p: 8, w: 6, d: 1, l: 1, diff: "+12", gls: "17:5", form: ['w','w','d','w','w'], pts: 19, zone: "champions" },
            { pos: 5, team: "Real Madrid", logo: "https://r2.thesportsdb.com/images/media/team/badge/7o99e01726059298.png", p: 8, w: 6, d: 0, l: 2, diff: "+10", gls: "19:9", form: ['w','w','l','w','w'], pts: 18, zone: "champions" },
            { pos: 6, team: "Bayer Leverkusen", logo: "https://r2.thesportsdb.com/images/media/team/badge/sutqur1420743126.png", p: 8, w: 5, d: 2, l: 1, diff: "+8", gls: "15:7", form: ['w','d','w','w','l'], pts: 17, zone: "champions" },
            { pos: 7, team: "Bayern de Munique", logo: "https://r2.thesportsdb.com/images/media/team/badge/1570531580191959.png", p: 8, w: 5, d: 1, l: 2, diff: "+9", gls: "18:9", form: ['w','w','l','w','d'], pts: 16, zone: "champions" },
            { pos: 8, team: "Atlético de Madrid", logo: "https://r2.thesportsdb.com/images/media/team/badge/7b831f1722880005.png", p: 8, w: 5, d: 1, l: 2, diff: "+6", gls: "14:8", form: ['w','d','w','w','l'], pts: 16, zone: "champions" },
            { pos: 9, team: "Manchester City", logo: "https://r2.thesportsdb.com/images/media/team/badge/vwpvry1467462651.png", p: 8, w: 4, d: 2, l: 2, diff: "+7", gls: "16:9", form: ['d','w','l','w','w'], pts: 14, zone: "lib-qual" },
            { pos: 10, team: "Atalanta BC", logo: "https://r2.thesportsdb.com/images/media/team/badge/25hskp1680193139.png", p: 8, w: 4, d: 2, l: 2, diff: "+5", gls: "13:8", form: ['w','d','w','l','d'], pts: 14, zone: "lib-qual" },
            { pos: 11, team: "Borussia Dortmund", logo: "https://r2.thesportsdb.com/images/media/team/badge/yvwvru1448813201.png", p: 8, w: 4, d: 1, l: 3, diff: "+4", gls: "15:11", form: ['w','l','w','d','l'], pts: 13, zone: "lib-qual" },
            { pos: 12, team: "Juventus FC", logo: "https://r2.thesportsdb.com/images/media/team/badge/9y0p5q1534887309.png", p: 8, w: 3, d: 4, l: 1, diff: "+3", gls: "11:8", form: ['d','w','d','d','w'], pts: 13, zone: "lib-qual" }
        ]
    }
};

// ==========================================================================
// COMPONENT RENDERERS
// ==========================================================================



// 2. Trending Players list (Sidebar)
function renderTrendingPlayers() {
    const list = document.getElementById('trendingList');
    if (!list) return;
    
    list.innerHTML = '';
    
    // Render all players to allow smooth internal scrolling
    const trending = DATABASE.players;
    
    trending.forEach((player, idx) => {
        const isUp = player.trend === 'up';
        const isStable = player.trend === 'stable';
        
        let trendIcon = '<i data-lucide="minus"></i>';
        let trendClass = 'trend-stable';
        if (isUp) {
            trendIcon = '<i data-lucide="trending-up"></i>';
            trendClass = 'trend-up';
        } else if (player.trend === 'down') {
            trendIcon = '<i data-lucide="trending-down"></i>';
            trendClass = 'trend-down';
        }
        
        const item = document.createElement('article');
        item.className = 'trending-item';
        item.innerHTML = `
            <div class="player-rank">#${idx + 1}</div>
            <img class="player-pic" src="${player.photo}" alt="Foto de ${player.name}, jogador do ${player.club}" loading="lazy" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'avatar')">
            <div class="player-details">
                <div class="player-name-wrapper">
                    <span class="player-name">${player.name}</span>
                    <img class="flag-icon" src="${player.flag}" alt="Bandeira do país ${player.nation}" loading="lazy" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'flag')">
                </div>
                <div class="player-club">${player.club}</div>
            </div>
            <div class="player-value-area">
                <div class="player-value">${player.value}</div>
                <div class="trend-indicator ${trendClass}">
                    ${trendIcon}
                    <span>${player.change !== '0' ? player.change : ''}</span>
                </div>
            </div>
        `;
        list.appendChild(item);
    });
}

// 3. Rumor Mill
function renderRumors() {
    const container = document.getElementById('rumorsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    DATABASE.rumors.forEach(rumor => {
        let barColor = 'var(--accent-red)';
        if (rumor.probability >= 75) {
            barColor = 'var(--accent-green)';
        } else if (rumor.probability >= 50) {
            barColor = 'var(--accent-orange)';
        }
        
        const card = document.createElement('article');
        card.className = 'rumor-card';
        card.innerHTML = `
            <div class="rumor-player-info">
                <img class="rumor-player-photo" src="${rumor.playerPhoto}" alt="Foto de ${rumor.playerName}, atleta em especulação no mercado" loading="lazy" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'avatar')">
                <div class="rumor-player-meta">
                    <div class="rumor-player-name">${rumor.playerName}</div>
                    <div class="rumor-details-sub">
                        <span>${rumor.position}</span>
                        <span>•</span>
                        <span>${rumor.age} anos</span>
                    </div>
                </div>
            </div>
            
            <div class="rumor-deal-flow">
                <div class="club-node origin">
                    <span class="club-name-sm">${rumor.originClub}</span>
                    <img class="club-logo-sm" src="${rumor.originLogo}" alt="Escudo oficial do ${rumor.originClub}" loading="lazy" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'club')">
                </div>
                
                <div class="deal-arrow">
                    <i data-lucide="arrow-right-left"></i>
                    <span class="deal-type-badge">${rumor.type}</span>
                </div>
                
                <div class="club-node destiny">
                    <img class="club-logo-sm" src="${rumor.destinyLogo}" alt="Escudo oficial do ${rumor.destinyClub}" loading="lazy" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'club')">
                    <span class="club-name-sm">${rumor.destinyClub}</span>
                </div>
            </div>
            
            <div class="probability-area">
                <div class="probability-label">
                    <span>Chance da negociação</span>
                    <span class="prob-val" style="color: ${barColor}">${rumor.probability}%</span>
                </div>
                <div class="probability-bar-bg">
                    <div class="probability-bar-fill" data-width="${rumor.probability}%" style="background-color: ${barColor}"></div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// 4. Maiores Valores & Mais Procurados
function renderMarketLeaders() {
    const container = document.getElementById('leadersContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    const leaders = DATABASE.players.slice(0, 10);
    
    leaders.forEach((player, idx) => {
        const isUp = player.trend === 'up';
        
        let trendIcon = '<i data-lucide="minus"></i>';
        let trendClass = 'trend-stable';
        if (isUp) {
            trendIcon = '<i data-lucide="trending-up"></i>';
            trendClass = 'trend-up';
        } else if (player.trend === 'down') {
            trendIcon = '<i data-lucide="trending-down"></i>';
            trendClass = 'trend-down';
        }

        const row = document.createElement('article');
        row.className = 'leader-row';
        row.innerHTML = `
            <span class="leader-rank">${idx + 1}</span>
            <img class="leader-pic" src="${player.photo}" alt="Foto de ${player.name}, jogador do ${player.club}" loading="lazy" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'avatar')">
            <div class="leader-name-info">
                <div style="display: flex; align-items: center; gap: 0.35rem;">
                    <span class="leader-name">${player.name}</span>
                    <img class="flag-icon" src="${player.flag}" alt="Bandeira da nacionalidade ${player.nation}" loading="lazy" style="width: 1rem; height: 0.75rem; border-radius: 2px;" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'flag')">
                </div>
                <span class="leader-meta">${player.club} | ${player.age} anos</span>
            </div>
            <div class="leader-value-info" style="display: flex; flex-direction: column; align-items: flex-end; gap: 0.15rem;">
                <div class="leader-value">${player.value}</div>
                <div class="trend-indicator ${trendClass}" style="display: flex; align-items: center; gap: 0.2rem; font-size: 0.72rem; font-weight: 600;">
                    ${trendIcon}
                    <span>${player.change !== '0' ? player.change : ''}</span>
                </div>
            </div>
        `;
        container.appendChild(row);
    });
}

// ==========================================================================
// HERO SLIDER / CAROUSEL INTERACTION
// ==========================================================================

function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!slides.length) return;
    
    let currentSlide = 0;
    let autoSlideInterval;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        const activeDot = document.querySelector(`.dot[data-index="${currentSlide}"]`);
        if (activeDot) activeDot.classList.add('active');
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Auto Scroll Setup
    function startAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextSlide, 6000);
    }
    
    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            startAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            startAutoSlide();
        });
    }
    
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            showSlide(index);
            startAutoSlide();
        });
    });
    
    startAutoSlide();
}

// Fetch live football news from RSS feed (Google News Brazil Football Transfers)
async function fetchLiveFootballNews() {
    const REAL_STADIUM_IMAGES = [
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=80"
    ];

    try {
        const rssUrl = encodeURIComponent("https://news.google.com/rss/search?q=mercado+da+bola+futebol+transferencias&hl=pt-BR&gl=BR&ceid=BR:pt-419");
        const resp = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
        if (resp.ok) {
            const data = await resp.json();
            if (data && data.items && data.items.length > 0) {
                const slides = document.querySelectorAll('.carousel-slide');
                data.items.slice(0, slides.length).forEach((item, idx) => {
                    const slide = slides[idx];
                    if (!slide) return;

                    const titleEl = slide.querySelector('.slide-title');
                    const descEl = slide.querySelector('.slide-description');
                    const linkEl = slide.querySelector('.slide-cta-btn');
                    const timeBadge = slide.querySelector('.badge-time');

                    if (titleEl && item.title) {
                        const cleanTitle = item.title.split(' - ')[0];
                        titleEl.innerText = cleanTitle;
                    }
                    if (descEl && item.description) {
                        const cleanDesc = item.description.replace(/<[^>]*>?/gm, '').trim();
                        descEl.innerText = cleanDesc.length > 160 ? cleanDesc.substring(0, 160) + '...' : cleanDesc;
                    }
                    if (linkEl && item.link) {
                        linkEl.href = item.link;
                        linkEl.target = '_blank';
                        linkEl.rel = 'noopener noreferrer';
                    }
                    if (timeBadge && item.pubDate) {
                        const pub = new Date(item.pubDate);
                        if (!isNaN(pub)) {
                            timeBadge.innerText = `Hoje, ${String(pub.getHours()).padStart(2, '0')}:${String(pub.getMinutes()).padStart(2, '0')}`;
                        }
                    }

                    const bgImg = item.thumbnail || item.enclosure?.link || REAL_STADIUM_IMAGES[idx % REAL_STADIUM_IMAGES.length];
                    slide.style.backgroundImage = `linear-gradient(180deg, rgba(11, 15, 25, 0.35) 0%, rgba(11, 15, 25, 0.95) 100%), url('${bgImg}')`;
                });
            }
        }
    } catch (e) {
        console.warn("[News API] Não foi possível carregar notícias RSS ao vivo:", e);
    }
}

// ==========================================================================
// INSTANT AUTOCOMPLETE SEARCH SYSTEM
// ==========================================================================

function initSearchSystem() {
    const searchInput = document.getElementById('searchInput');
    const searchWrapper = document.getElementById('searchWrapper');
    const resultsPopup = document.getElementById('searchResultsPopup');
    const resultsContent = document.getElementById('resultsContent');
    const clearBtn = document.getElementById('clearSearchBtn');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    if (!searchInput || !resultsPopup) return;
    
    let currentTab = 'all'; // 'all', 'players', 'clubs'
    
    // Handle Input change
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        
        if (query.length > 0) {
            clearBtn.classList.add('show');
            resultsPopup.classList.add('show');
            performSearch(query);
        } else {
            clearBtn.classList.remove('show');
            resultsPopup.classList.remove('show');
        }
    });
    
    // Handle clear button
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.classList.remove('show');
        resultsPopup.classList.remove('show');
        searchInput.focus();
    });
    
    // Close popup on click outside
    document.addEventListener('click', (e) => {
        if (!searchWrapper.contains(e.target)) {
            resultsPopup.classList.remove('show');
        }
    });
    
    const searchInputBox = searchInput.closest('.search-input-box');
    
    function checkSearchExpanded() {
        if (searchInputBox) {
            if (document.activeElement === searchInput || searchInput.value.trim().length > 0) {
                searchInputBox.classList.add('expanded');
            } else {
                searchInputBox.classList.remove('expanded');
            }
        }
    }

    // Handle focus to show popup if content exists
    searchInput.addEventListener('focus', () => {
        checkSearchExpanded();
        if (searchInput.value.trim().length > 0) {
            resultsPopup.classList.add('show');
        } else {
            showDefaultSearches();
            resultsPopup.classList.add('show');
        }
    });

    searchInput.addEventListener('input', checkSearchExpanded);
    searchInput.addEventListener('blur', () => {
        setTimeout(checkSearchExpanded, 150);
    });

    // Global Cmd+K / Ctrl+K shortcut listener
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (searchInputBox) searchInputBox.classList.add('expanded');
            searchInput.focus();
            if (searchInput.value) searchInput.select();
        }
    });
    
    // Handle Tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTab = btn.dataset.tab;
            performSearch(searchInput.value.trim().toLowerCase());
        });
    });
    
    function showDefaultSearches() {
        resultsContent.innerHTML = '<div style="padding: 0.5rem 1rem; font-size: 0.75rem; font-weight: 700; color: var(--accent-blue); text-transform: uppercase;">Jogadores Populares</div>';
        
        // Show first 3 players
        DATABASE.players.slice(0, 3).forEach(player => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `
                <img class="result-avatar" src="${player.photo}" alt="Foto do jogador ${player.name}" loading="lazy">
                <div class="result-info">
                    <span class="result-name">${player.name}</span>
                    <div class="result-meta">
                        <img class="flag-icon" src="${player.flag}" alt="Bandeira do país ${player.nation}" loading="lazy">
                        <span>${player.club}</span>
                    </div>
                </div>
                <div class="result-value">${player.value}</div>
            `;
            resultsContent.appendChild(item);
        });
        
        handleImageFallback();
    }
    
    function performSearch(query) {
        resultsContent.innerHTML = '';
        
        if (!query) {
            showDefaultSearches();
            return;
        }
        
        let filteredPlayers = [];
        let filteredClubs = [];
        
        if (currentTab === 'all' || currentTab === 'players') {
            filteredPlayers = DATABASE.players.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.club.toLowerCase().includes(query) || 
                p.nation.toLowerCase().includes(query)
            );
        }
        
        if (currentTab === 'all' || currentTab === 'clubs') {
            filteredClubs = DATABASE.clubs.filter(c => 
                c.name.toLowerCase().includes(query) || 
                c.league.toLowerCase().includes(query) || 
                c.nation.toLowerCase().includes(query)
            );
        }
        
        const totalMatches = filteredPlayers.length + filteredClubs.length;
        
        if (totalMatches === 0) {
            resultsContent.innerHTML = `
                <div class="no-results">
                    <i data-lucide="search-code" style="width: 2rem; height: 2rem; color: var(--text-muted)"></i>
                    <span>Nenhum resultado encontrado para "${query}"</span>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        // Render Club Matches
        if (filteredClubs.length > 0) {
            const groupHeader = document.createElement('div');
            groupHeader.style = 'padding: 0.5rem 1rem 0.2rem 1rem; font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;';
            groupHeader.innerText = 'Clubes';
            resultsContent.appendChild(groupHeader);
            
            filteredClubs.slice(0, 3).forEach(club => {
                const item = document.createElement('div');
                item.className = 'search-result-item';
                item.innerHTML = `
                    <img class="result-avatar" src="${club.logo}" alt="${club.name}" style="object-fit: contain; padding: 2px;">
                    <div class="result-info">
                        <span class="result-name">${club.name}</span>
                        <div class="result-meta">
                            <span>${club.league} (${club.nation})</span>
                        </div>
                    </div>
                    <div class="result-value">${club.value}</div>
                `;
                resultsContent.appendChild(item);
            });
        }
        
        // Render Player Matches
        if (filteredPlayers.length > 0) {
            const groupHeader = document.createElement('div');
            groupHeader.style = 'padding: 0.5rem 1rem 0.2rem 1rem; font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;';
            groupHeader.innerText = 'Jogadores';
            resultsContent.appendChild(groupHeader);
            
            filteredPlayers.slice(0, 5).forEach(player => {
                const item = document.createElement('div');
                item.className = 'search-result-item';
                item.innerHTML = `
                    <img class="result-avatar" src="${player.photo}" alt="${player.name}">
                    <div class="result-info">
                        <span class="result-name">${player.name}</span>
                        <div class="result-meta">
                            <img class="flag-icon" src="${player.flag}" alt="${player.nation}">
                            <span>${player.club} | ${player.age} anos</span>
                        </div>
                    </div>
                    <div class="result-value">${player.value}</div>
                `;
                resultsContent.appendChild(item);
            });
        }
        
        handleImageFallback();
    }
}

// ==========================================================================
// RUMORS THERMOMETER ANIMATION
// ==========================================================================

function animateRumorBars() {
    // We run this with a small timeout so that layout triggers and CSS transition occurs
    setTimeout(() => {
        const fills = document.querySelectorAll('.probability-bar-fill');
        fills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-width');
            fill.style.width = targetWidth;
        });
    }, 150);
}

// ==========================================================================
// PLANTÃO DO MERCADO (SIDEBAR NEWS FEED)
// ==========================================================================

function renderMarketNews() {
    const newsList = document.getElementById('sidebarNewsList');
    if (!newsList) return;
    
    newsList.innerHTML = '';
    
    const newsItems = DATABASE.randomEvents;
    
    newsItems.forEach((item, index) => {
        const isOfficial = item.type === 'official';
        const badgeClass = isOfficial ? 'official' : 'rumor';
        const badgeLabel = isOfficial ? 'OFICIAL' : 'RUMOR';
        
        // Mock relative time for realism
        const times = ['Há 2 min', 'Há 12 min', 'Há 25 min', 'Há 1 hora', 'Há 2 horas'];
        const timeText = times[index % times.length];
        
        const newsEl = document.createElement('div');
        newsEl.className = 'news-item';
        newsEl.innerHTML = `
            <div class="news-item-header">
                <span class="news-item-badge ${badgeClass}">${badgeLabel}</span>
                <span class="news-item-time">${timeText}</span>
            </div>
            <div class="news-item-title">${item.title}</div>
            <div class="news-item-text">${item.text}</div>
        `;
        newsList.appendChild(newsEl);
    });
}

// ==========================================================================
// MOBILE DRAWER MENU CONTROL
// ==========================================================================

function initMobileMenu() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('closeDrawerBtn');
    const drawer = document.getElementById('mobileDrawer');
    
    if (!mobileBtn || !drawer) return;
    
    mobileBtn.addEventListener('click', () => {
        drawer.classList.add('open');
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            drawer.classList.remove('open');
        });
    }
    
    // Close drawer when clicking outside content
    document.addEventListener('click', (e) => {
        if (!drawer.contains(e.target) && !mobileBtn.contains(e.target) && drawer.classList.contains('open')) {
            drawer.classList.remove('open');
        }
    });
}

// ==========================================================================
// GLASSMORPHISM SCROLL EFFECT
// ==========================================================================
function initScrollNavbarEffect() {
    const navbar = document.querySelector('.navbar-wrapper');
    if (!navbar) return;
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // 1. Add background blur enhancement when away from top
        if (currentScrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // 2. Smart Hide on Scroll Down / Reveal on Scroll Up
        const searchInput = document.getElementById('searchInput');
        const isSearchActive = searchInput && document.activeElement === searchInput;
        const isDropdownOpen = document.querySelector('.nav-dropdown-content.show') || document.querySelector('.search-results-popup.show');
        
        // Only trigger hide animation if user isn't interacting with search/menu
        if (!isSearchActive && !isDropdownOpen) {
            if (currentScrollY > lastScrollY && currentScrollY > 90) {
                // Scrolling down -> Hide navbar smooth
                navbar.classList.add('nav-hidden');
            } else if (currentScrollY < lastScrollY || currentScrollY <= 40) {
                // Scrolling up or near top -> Reveal navbar
                navbar.classList.remove('nav-hidden');
            }
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });
}

// 1. Live Ticker Scroll Initialization
function renderTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;
    
    // Add live matches ticker items
    const matchTickerItems = (DATABASE.matches || []).filter(m => m.status === 'live').map(m => ({
        text: `${m.homeTeam.toUpperCase()} ${m.score} ${m.awayTeam.toUpperCase()} (${m.minute})`,
        type: 'live'
    }));

    const fullList = [...matchTickerItems, ...DATABASE.liveTicker, ...matchTickerItems, ...DATABASE.liveTicker];
    track.innerHTML = '';
    
    fullList.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'ticker-item';
        
        const isLive = item.type === 'live';
        const isOfficial = item.type === 'official';
        
        let bulletColor = 'var(--accent-orange)';
        let labelText = 'RUMOR';
        if (isLive) {
            bulletColor = 'var(--accent-red)';
            labelText = 'AO VIVO ⚽';
        } else if (isOfficial) {
            bulletColor = 'var(--accent-green)';
            labelText = 'OFICIAL';
        }
        
        itemEl.innerHTML = `
            <span class="club-tag" style="border-color: ${bulletColor}; color: ${bulletColor}">${labelText}</span>
            <span class="p-name">${item.text}</span>
        `;
        track.appendChild(itemEl);
    });
}

// ==========================================================================
// LIVE MATCH CENTER (JOGOS DO DIA)
// ==========================================================================

function renderMatchesGrid(leagueFilter = 'all') {
    const grid = document.getElementById('matchesGrid');
    if (!grid) return;

    grid.innerHTML = '';

    let matches = DATABASE.matches || [];
    if (leagueFilter !== 'all') {
        matches = matches.filter(m => m.league === leagueFilter);
    }

    matches.forEach(match => {
        let statusBadgeClass = 'scheduled';
        let statusBadgeText = match.minute;

        if (match.status === 'live') {
            statusBadgeClass = 'live';
            statusBadgeText = `🔴 AO VIVO (${match.minute})`;
        } else if (match.status === 'finished') {
            statusBadgeClass = 'finished';
            statusBadgeText = 'ENCERRADO';
        }

        const homeLogo = fetchClubLogoSync(match.homeTeam);
        const awayLogo = fetchClubLogoSync(match.awayTeam);
        const leagueLogo = fetchLeagueLogoSync(match.league);

        const card = document.createElement('div');
        card.className = 'match-card';
        card.onclick = () => openMatchModal(match.id);
        card.innerHTML = `
            <div class="match-card-header">
                <span class="match-league-name">
                    <img class="match-league-icon" src="${leagueLogo}" alt="${match.leagueName}" onerror="this.style.display='none'">
                    <span>${match.leagueName}</span>
                </span>
                <span class="match-status-badge ${statusBadgeClass}">${statusBadgeText}</span>
            </div>
            
            <div class="match-teams-row">
                <div class="pitch-lines-overlay">
                    <div class="pitch-half-line"></div>
                    <div class="pitch-center-circle"></div>
                    <div class="pitch-center-dot"></div>
                    <div class="pitch-box-left"></div>
                    <div class="pitch-box-right"></div>
                    <div class="pitch-corner tl"></div>
                    <div class="pitch-corner tr"></div>
                    <div class="pitch-corner bl"></div>
                    <div class="pitch-corner br"></div>
                </div>

                <div class="team-info">
                    <img class="team-logo-md" src="${homeLogo}" alt="${match.homeTeam}" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'club')">
                    <span class="team-name-md">${match.homeTeam}</span>
                </div>
                
                <div class="match-score-center">
                    <span class="score-display">${match.score}</span>
                </div>
                
                <div class="team-info">
                    <img class="team-logo-md" src="${awayLogo}" alt="${match.awayTeam}" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'club')">
                    <span class="team-name-md">${match.awayTeam}</span>
                </div>
            </div>

            <div class="match-cta-hint">
                <i data-lucide="shield-ellipsis"></i> Ver Escalações & Estatísticas <i data-lucide="chevron-right"></i>
            </div>
        `;
        grid.appendChild(card);
    });

    handleImageFallback();
    if (window.lucide) lucide.createIcons();
    initMatchesCarousel();
}

function initMatchesCarousel() {
    const grid = document.getElementById('matchesGrid');
    const prevBtn = document.getElementById('matchesPrevBtn');
    const nextBtn = document.getElementById('matchesNextBtn');

    if (!grid || !prevBtn || !nextBtn) return;

    function updateNavButtons() {
        const maxScrollLeft = grid.scrollWidth - grid.clientWidth;
        if (maxScrollLeft <= 5) {
            prevBtn.classList.add('disabled');
            nextBtn.classList.add('disabled');
            return;
        }

        if (grid.scrollLeft <= 10) {
            prevBtn.classList.add('disabled');
        } else {
            prevBtn.classList.remove('disabled');
        }

        if (grid.scrollLeft >= maxScrollLeft - 15) {
            nextBtn.classList.add('disabled');
        } else {
            nextBtn.classList.remove('disabled');
        }
    }

    prevBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const maxScrollLeft = grid.scrollWidth - grid.clientWidth;
        const cardWidth = grid.querySelector('.match-card')?.offsetWidth || 280;
        const scrollAmount = cardWidth + 20;

        if (grid.scrollLeft <= 10) {
            grid.scrollTo({ left: maxScrollLeft, behavior: 'smooth' });
        } else {
            grid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
    };

    nextBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const maxScrollLeft = grid.scrollWidth - grid.clientWidth;
        const cardWidth = grid.querySelector('.match-card')?.offsetWidth || 280;
        const scrollAmount = cardWidth + 20;

        if (grid.scrollLeft >= maxScrollLeft - 15 || maxScrollLeft <= 5) {
            grid.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            grid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    grid.onscroll = updateNavButtons;
    window.onresize = updateNavButtons;
    setTimeout(updateNavButtons, 200);
    setTimeout(updateNavButtons, 600);
}

function initMatchTabs() {
    const tabs = document.querySelectorAll('#matchLeagueTabs .league-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMatchesGrid(tab.dataset.league);
        });
    });
}

// ==========================================================================
// OPENFOOTBALL API INTEGRATION & STANDINGS ENGINE
// ==========================================================================

const OPENFOOTBALL_ENDPOINTS = {
    premier: "https://raw.githubusercontent.com/openfootball/football.json/master/2024-25/en.1.json",
    laliga: "https://raw.githubusercontent.com/openfootball/football.json/master/2024-25/es.1.json",
    bundesliga: "https://raw.githubusercontent.com/openfootball/football.json/master/2024-25/de.1.json"
};

const OPENFOOTBALL_CACHE_KEY = "openfootball_standings_cache_v2";
const OPENFOOTBALL_CACHE_TTL = 1000 * 60 * 60 * 6; // 6 horas cache

async function loadOpenFootballData() {
    const syncBadge = document.getElementById('openfootballSyncBadge');
    if (syncBadge) syncBadge.classList.remove('loading');
    // Standing data is zeroed as requested by user
    try {
        localStorage.removeItem(OPENFOOTBALL_CACHE_KEY);
    } catch (e) {}
}

async function fetchOpenFootballFreshData() {
    const syncBadge = document.getElementById('openfootballSyncBadge');
    const computedStandings = {};

    for (const [leagueKey, url] of Object.entries(OPENFOOTBALL_ENDPOINTS)) {
        try {
            const resp = await fetch(url);
            if (!resp.ok) continue;
            const data = await resp.json();
            if (data && data.matches && Array.isArray(data.matches)) {
                const standings = calculateStandingsFromMatches(data.matches);
                if (standings && standings.length > 0) {
                    computedStandings[leagueKey] = standings;
                }
            }
        } catch (e) {
            console.error(`[OpenFootball API] Erro no download da liga ${leagueKey}:`, e);
        }
    }

    if (Object.keys(computedStandings).length > 0) {
        Object.assign(DATABASE.standings, computedStandings);
        
        // Salvar no localStorage para requisições diárias rápidas
        try {
            localStorage.setItem(OPENFOOTBALL_CACHE_KEY, JSON.stringify({
                timestamp: Date.now(),
                standings: computedStandings
            }));
        } catch (e) {}
    }

    if (syncBadge) syncBadge.classList.remove('loading');
    renderStandingsTable(getActiveStandingsLeague());
}

function getActiveStandingsLeague() {
    const activeTab = document.querySelector('#standingsLeagueTabs .league-tab.active');
    return activeTab ? activeTab.dataset.league : 'brasileirao';
}

function calculateStandingsFromMatches(matches) {
    const teams = {};

    matches.forEach(m => {
        if (!m.score || !m.score.ft || !Array.isArray(m.score.ft) || m.score.ft.length < 2) return;

        const g1 = m.score.ft[0];
        const g2 = m.score.ft[1];
        if (typeof g1 !== 'number' || typeof g2 !== 'number') return;

        const rawTeam1 = cleanTeamName(m.team1);
        const rawTeam2 = cleanTeamName(m.team2);

        if (!teams[rawTeam1]) teams[rawTeam1] = initTeamStats(rawTeam1);
        if (!teams[rawTeam2]) teams[rawTeam2] = initTeamStats(rawTeam2);

        const t1 = teams[rawTeam1];
        const t2 = teams[rawTeam2];

        t1.j++;
        t2.j++;

        t1.gp += g1;
        t1.gc += g2;
        t2.gp += g2;
        t2.gc += g1;

        if (g1 > g2) {
            t1.v++;
            t1.p += 3;
            t1.history.push('w');
            t2.d++;
            t2.history.push('l');
        } else if (g2 > g1) {
            t2.v++;
            t2.p += 3;
            t2.history.push('w');
            t1.d++;
            t1.history.push('l');
        } else {
            t1.e++;
            t1.p += 1;
            t1.history.push('d');
            t2.e++;
            t2.p += 1;
            t2.history.push('d');
        }
    });

    const teamList = Object.values(teams);
    teamList.forEach(t => {
        t.sg = t.gp - t.gc;
        t.form = t.history.slice(-5);
    });

    // Ordenação Oficial: Pontos -> Saldo de Gols -> Gols Pró -> Nome
    teamList.sort((a, b) => {
        if (b.p !== a.p) return b.p - a.p;
        if (b.sg !== a.sg) return b.sg - a.sg;
        if (b.gp !== a.gp) return b.gp - a.gp;
        return a.team.localeCompare(b.team);
    });

    return teamList.map((t, idx) => ({
        pos: idx + 1,
        team: t.team,
        logo: CLUB_LOGO_CACHE[t.team.toLowerCase()] || getFallbackClubLogo(t.team),
        p: t.j,
        w: t.v,
        d: t.e,
        l: t.d,
        diff: t.sg >= 0 ? '+' + t.sg : `${t.sg}`,
        gls: `${t.gp}:${t.gc}`,
        form: t.form.length > 0 ? t.form : ['d', 'd', 'd', 'd', 'd'],
        pts: t.p,
        zone: idx < 4 ? 'champions' : (idx < 6 ? 'europa' : (idx >= teamList.length - 3 ? 'relegation' : 'neutral'))
    }));
}

function initTeamStats(teamName) {
    return {
        team: teamName,
        p: 0,
        j: 0,
        v: 0,
        e: 0,
        d: 0,
        gp: 0,
        gc: 0,
        sg: 0,
        history: []
    };
}

function cleanTeamName(name) {
    if (!name) return "";
    return name
        .replace(/\s+FC$/i, '')
        .replace(/^FC\s+/i, '')
        .replace(/\s+CF$/i, '')
        .replace(/^CF\s+/i, '')
        .replace(/\s+UD$/i, '')
        .replace(/\s+SD$/i, '')
        .replace(/\s+CD$/i, '')
        .replace(/\s+BSC$/i, '')
        .replace(/\s+VfB$/i, '')
        .replace(/^VfB\s+/i, '')
        .replace(/^VfL\s+/i, '')
        .replace(/\s+VfL$/i, '')
        .trim();
}

// ==========================================================================
// STANDINGS TABLE WIDGET (SOFASCORE / FLASHSCORE STYLE)
// ==========================================================================

function renderStandingsTable(league = 'brasileirao') {
    const container = document.getElementById('standingsTableContainer');
    if (!container) return;

    const data = DATABASE.standings[league] || DATABASE.standings.brasileirao;

    // Define Zone Legends per League
    let zoneLegendsHtml = '';
    if (league === 'brasileirao') {
        zoneLegendsHtml = `
            <div class="table-legend-bar">
                <span class="legend-item"><span class="legend-indicator zone-libertadores"></span> Taça Libertadores (1-4)</span>
                <span class="legend-item"><span class="legend-indicator zone-lib-qual"></span> Qualificação Libertadores (5)</span>
                <span class="legend-item"><span class="legend-indicator zone-sulamericana"></span> Taça Sul-Americana (6-12)</span>
                <span class="legend-item"><span class="legend-indicator zone-relegation"></span> Rebaixamento (17-20)</span>
            </div>
        `;
    } else if (league === 'champions') {
        zoneLegendsHtml = `
            <div class="table-legend-bar">
                <span class="legend-item"><span class="legend-indicator zone-libertadores"></span> Oitavas de Final Diretas (1-8)</span>
                <span class="legend-item"><span class="legend-indicator zone-lib-qual"></span> Playoffs de Qualificação (9-16)</span>
            </div>
        `;
    } else {
        zoneLegendsHtml = `
            <div class="table-legend-bar">
                <span class="legend-item"><span class="legend-indicator zone-libertadores"></span> UEFA Champions League (1-4)</span>
                <span class="legend-item"><span class="legend-indicator zone-europa"></span> UEFA Europa League (5)</span>
                <span class="legend-item"><span class="legend-indicator zone-conference"></span> UEFA Conference League (6)</span>
                <span class="legend-item"><span class="legend-indicator zone-relegation"></span> Rebaixamento</span>
            </div>
        `;
    }

    let html = `
        <div class="standings-table-card">
            <table class="standings-table">
                <thead>
                    <tr>
                        <th class="th-pos">POS</th>
                        <th class="th-team">CLUBE</th>
                        <th class="th-stat">P</th>
                        <th class="th-stat">W</th>
                        <th class="th-stat">D</th>
                        <th class="th-stat">L</th>
                        <th class="th-stat">DIFF</th>
                        <th class="th-stat">GLS</th>
                        <th class="th-form">ÚLTIMOS 5</th>
                        <th class="th-pts">PTS</th>
                    </tr>
                </thead>
                <tbody>
    `;

    data.forEach(row => {
        let zoneClass = 'zone-none';
        if (row.zone === 'libertadores' || row.zone === 'champions') zoneClass = 'zone-libertadores';
        else if (row.zone === 'lib-qual') zoneClass = 'zone-lib-qual';
        else if (row.zone === 'sulamericana') zoneClass = 'zone-sulamericana';
        else if (row.zone === 'europa') zoneClass = 'zone-europa';
        else if (row.zone === 'conference') zoneClass = 'zone-conference';
        else if (row.zone === 'relegation') zoneClass = 'zone-relegation';

        const formPills = (row.form && row.form.length > 0) 
            ? row.form.map(f => {
                const letter = f.toUpperCase();
                let pillClass = 'pill-w';
                if (letter === 'D') pillClass = 'pill-d';
                else if (letter === 'L') pillClass = 'pill-l';
                return `<span class="form-pill ${pillClass}">${letter}</span>`;
              }).join('') 
            : '<span style="color: var(--text-muted); font-size: 0.75rem;">-</span>';

        const logoUrl = fetchClubLogoSync(row.team);

        const gamesPlayed = row.p !== undefined ? row.p : (row.j || 20);
        const wins = row.w !== undefined ? row.w : (row.v || 0);
        const draws = row.d !== undefined ? row.d : (row.e || 0);
        const losses = row.l !== undefined ? row.l : 0;
        const diffVal = row.diff || (row.gp !== undefined ? (row.gp - row.gc >= 0 ? '+' + (row.gp - row.gc) : (row.gp - row.gc)) : '0');
        const glsVal = row.gls || (row.gp !== undefined ? `${row.gp}:${row.gc}` : '0:0');
        const ptsVal = row.pts !== undefined ? row.pts : (wins * 3 + draws);

        html += `
            <tr class="table-row">
                <td class="pos-cell-wrap">
                    <div class="pos-accent-line ${zoneClass}"></div>
                    <span class="pos-num">${row.pos}</span>
                </td>
                <td class="team-cell">
                    <img class="team-logo-sm" src="${logoUrl}" alt="${row.team}" referrerpolicy="no-referrer" onerror="handleImgErr(this, 'club')">
                    <span class="team-name-text">${row.team}</span>
                </td>
                <td class="stat-cell">${gamesPlayed}</td>
                <td class="stat-cell">${wins}</td>
                <td class="stat-cell">${draws}</td>
                <td class="stat-cell">${losses}</td>
                <td class="stat-cell diff-cell">${diffVal}</td>
                <td class="stat-cell gls-cell">${glsVal}</td>
                <td class="form-cell"><div class="form-pills-wrap">${formPills}</div></td>
                <td class="pts-cell">${ptsVal}</td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
            ${zoneLegendsHtml}
        </div>
    `;

    container.innerHTML = html;
    handleImageFallback();
}

function initStandingsTabs() {
    const tabs = document.querySelectorAll('#standingsLeagueTabs .league-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderStandingsTable(tab.dataset.league);
        });
    });
}

// ==========================================================================
// MATCH DETAILS MODAL (TACTICAL LINEUPS, STATS, EVENTS)
// ==========================================================================

let currentMatchModalData = null;

function openMatchModal(matchId) {
    const overlay = document.getElementById('matchModalOverlay');
    const headerBox = document.getElementById('modalScoreboard');
    if (!overlay || !headerBox) return;

    const match = DATABASE.matches.find(m => m.id === matchId) || DATABASE.matches[0];
    currentMatchModalData = match;

    headerBox.innerHTML = `
        <div class="modal-scoreboard">
            <div class="modal-team">
                <img class="modal-team-logo" src="${match.homeLogo}" alt="${match.homeTeam}">
                <span class="modal-team-name">${match.homeTeam}</span>
            </div>
            
            <div class="modal-score-box">
                <span class="modal-score-num">${match.score}</span>
                <span class="modal-match-status">${match.leagueName || 'Brasileirão Série A'} • ${match.minute} | ${match.venue}</span>
            </div>
            
            <div class="modal-team">
                <img class="modal-team-logo" src="${match.awayLogo}" alt="${match.awayTeam}">
                <span class="modal-team-name">${match.awayTeam}</span>
            </div>
        </div>
    `;

    renderModalTabContent('lineups');
    overlay.classList.add('open');
    handleImageFallback();
    if (window.lucide) lucide.createIcons();
}

function renderModalTabContent(tabName) {
    const bodyContent = document.getElementById('modalBodyContent');
    if (!bodyContent || !currentMatchModalData) return;

    const match = currentMatchModalData;

    if (tabName === 'lineups') {
        const homeFormation = match.lineups.homeFormation;
        const awayFormation = match.lineups.awayFormation;

        let homePlayersHtml = match.lineups.homePlayers.map(p => `
            <div class="pitch-player">
                <div class="player-jersey-num">${p.num}</div>
                <span class="player-pitch-name">${p.name}</span>
            </div>
        `).join('');

        let awayPlayersHtml = match.lineups.awayPlayers.map(p => `
            <div class="pitch-player away">
                <div class="player-jersey-num">${p.num}</div>
                <span class="player-pitch-name">${p.name}</span>
            </div>
        `).join('');

        bodyContent.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; font-size: 0.85rem; font-weight: 700;">
                <span style="color: var(--accent-blue)">${match.homeTeam} (${homeFormation})</span>
                <span style="color: var(--accent-orange)">${match.awayTeam} (${awayFormation})</span>
            </div>
            <div class="tactical-pitch">
                <div class="pitch-team-zone">
                    <div class="pitch-row">${homePlayersHtml}</div>
                </div>
                <div class="pitch-team-zone">
                    <div class="pitch-row">${awayPlayersHtml}</div>
                </div>
            </div>
        `;
    } else if (tabName === 'stats') {
        const s = match.stats;
        const statsConfig = [
            { label: 'Posse de Bola', home: s.possession[0] + '%', away: s.possession[1] + '%', homeVal: s.possession[0], awayVal: s.possession[1] },
            { label: 'Chutes Totais', home: s.shots[0], away: s.shots[1], homeVal: s.shots[0], awayVal: s.shots[1] },
            { label: 'Chutes no Gol', home: s.shotsOnGoal[0], away: s.shotsOnGoal[1], homeVal: s.shotsOnGoal[0], awayVal: s.shotsOnGoal[1] },
            { label: 'Escanteios', home: s.corners[0], away: s.corners[1], homeVal: s.corners[0], awayVal: s.corners[1] },
            { label: 'Faltas Cometidas', home: s.fouls[0], away: s.fouls[1], homeVal: s.fouls[0], awayVal: s.fouls[1] }
        ];

        let statsHtml = statsConfig.map(st => {
            const total = (st.homeVal + st.awayVal) || 1;
            const homePct = Math.round((st.homeVal / total) * 100);
            const awayPct = 100 - homePct;

            return `
                <div class="stat-item">
                    <div class="stat-header-row">
                        <span style="color: var(--accent-blue)">${st.home}</span>
                        <span style="color: var(--text-muted);">${st.label}</span>
                        <span style="color: var(--accent-orange)">${st.away}</span>
                    </div>
                    <div class="stat-bar-track">
                        <div class="stat-fill-home" style="width: ${homePct}%"></div>
                        <div class="stat-fill-away" style="width: ${awayPct}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        bodyContent.innerHTML = `<div class="stats-container">${statsHtml}</div>`;
    } else if (tabName === 'timeline') {
        if (!match.events || match.events.length === 0) {
            bodyContent.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 2rem;">Partida ainda não iniciada.</div>`;
            return;
        }

        let eventsHtml = match.events.map(e => `
            <div class="event-card">
                <span class="event-time-badge">${e.time}</span>
                <span class="event-detail">${e.detail}</span>
            </div>
        `).join('');

        bodyContent.innerHTML = `<div class="events-timeline">${eventsHtml}</div>`;
    }
}

function initMatchModalEvents() {
    const overlay = document.getElementById('matchModalOverlay');
    const closeBtn = document.getElementById('closeMatchModal');
    const tabs = document.querySelectorAll('.modal-tab-btn');

    if (closeBtn && overlay) {
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('open');
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('open');
            }
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderModalTabContent(tab.dataset.tab);
        });
    });
}

// ==========================================================================
// SPORTSDB API, PLAYER & CLUB IMAGE SERVICE
// ==========================================================================

const PLAYER_PHOTO_CACHE = {};
const CLUB_LOGO_CACHE = {};

const CLUB_DOMAIN_MAP = {
    "flamengo": "flamengo.com.br",
    "palmeiras": "palmeiras.com.br",
    "cruzeiro": "cruzeiro.com.br",
    "botafogo": "botafogo.com.br",
    "são paulo": "saopaulofc.net",
    "sao paulo": "saopaulofc.net",
    "bahia": "esporteclubebahia.com.br",
    "internacional": "internacional.com.br",
    "fluminense": "fluminense.com.br",
    "vasco da gama": "vasco.com.br",
    "vasco": "vasco.com.br",
    "corinthians": "corinthians.com.br",
    "grêmio": "gremio.net",
    "gremio": "gremio.net",
    "atlético mineiro": "atletico.com.br",
    "atletico mineiro": "atletico.com.br",
    "athletico paranaense": "athletico.com.br",
    "athletico-pr": "athletico.com.br",
    "fortaleza": "fortaleza1918.com.br",
    "red bull bragantino": "redbullbragantino.com.br",
    "bragantino": "redbullbragantino.com.br",
    "vitória": "ecvitoria.com.br",
    "vitoria": "ecvitoria.com.br",
    "juventude": "juventude.com.br",
    "criciúma": "criciuma.com.br",
    "criciuma": "criciuma.com.br",
    "cuiabá": "cuiabaesporteclube.com.br",
    "cuiaba": "cuiabaesporteclube.com.br",
    "real madrid": "realmadrid.com",
    "manchester city": "mancity.com",
    "fc barcelona": "fcbarcelona.com",
    "barcelona": "fcbarcelona.com",
    "arsenal fc": "arsenal.com",
    "arsenal": "arsenal.com",
    "bayern de munique": "fcbayern.com",
    "bayern munich": "fcbayern.com",
    "inter de milão": "inter.it",
    "inter milan": "inter.it",
    "liverpool fc": "liverpoolfc.com",
    "liverpool": "liverpoolfc.com",
    "chelsea fc": "chelseafc.com",
    "chelsea": "chelseafc.com",
    "aston villa": "avfc.co.uk",
    "atlético de madrid": "atleticodemadrid.com",
    "atletico de madrid": "atleticodemadrid.com",
    "villarreal cf": "villarrealcf.es",
    "villarreal": "villarrealcf.es",
    "athletic bilbao": "athletic-club.eus",
    "santos fc": "santosfc.com.br",
    "santos": "santosfc.com.br",
    "al-hilal": "alhilal.com",
    "sporting cp": "sporting.pt",
    "bayer leverkusen": "bayer04.de",
    "manchester united": "manutd.com"
};

function getFallbackAvatar(name) {
    const rawName = (name || 'Player').normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const words = rawName.split(/\s+/).filter(Boolean);
    let initials = 'P';
    if (words.length === 1) {
        initials = words[0].substring(0, 2).toUpperCase();
    } else if (words.length > 1) {
        initials = (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }
    const cleanInitials = initials.replace(/[^A-Z0-9]/gi, '') || 'P';
    const uniqueId = 'av_' + cleanInitials + '_' + Math.floor(Math.random() * 10000);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
            <linearGradient id="${uniqueId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#334155"/>
                <stop offset="100%" stop-color="#1e293b"/>
            </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill="url(#${uniqueId})" stroke="#10b981" stroke-width="3"/>
        <text x="50" y="58" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="800" fill="#f8fafc" text-anchor="middle">${cleanInitials}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function getFallbackClubLogo(name) {
    const rawName = (name || 'FC').normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const words = rawName.split(/\s+/).filter(Boolean);
    let initials = 'FC';
    if (words.length === 1) {
        initials = words[0].substring(0, 3).toUpperCase();
    } else {
        initials = words.map(w => w[0]).join('').substring(0, 3).toUpperCase();
    }
    const cleanInitials = initials.replace(/[^A-Z0-9]/gi, '') || 'FC';
    const uniqueId = 'bg_' + cleanInitials + '_' + Math.floor(Math.random() * 10000);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
            <linearGradient id="${uniqueId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1e293b"/>
                <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
        </defs>
        <path d="M50 8 L85 22 V50 C85 70 50 92 50 92 C50 92 15 70 15 50 V22 Z" fill="url(#${uniqueId})" stroke="#10b981" stroke-width="4"/>
        <text x="50" y="57" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="900" fill="#f8fafc" text-anchor="middle">${cleanInitials}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Fetch player photo dynamically from TheSportsDB API
async function fetchPlayerPhoto(playerName) {
    if (!playerName) return getFallbackAvatar('Player');
    
    const key = playerName.trim().toLowerCase();
    if (PLAYER_PHOTO_CACHE[key]) {
        return PLAYER_PHOTO_CACHE[key];
    }
    
    try {
        const query = encodeURIComponent(playerName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "_"));
        const response = await fetch(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${query}`);
        if (response.ok) {
            const data = await response.json();
            if (data && data.player && data.player.length > 0) {
                const p = data.player.find(item => item.strThumb || item.strCutout || item.strRender) || data.player[0];
                const photo = p.strCutout || p.strThumb || p.strRender;
                if (photo) {
PLAYER_PHOTO_CACHE[key] = photo;
                    return photo;
                }
            }
        }
    } catch (e) {
        console.warn(`[TheSportsDB API] Não foi possível carregar foto de ${playerName}:`, e);
    }
    
    const fallback = getFallbackAvatar(playerName);
    PLAYER_PHOTO_CACHE[key] = fallback;
    return fallback;
}

// High-Availability Static Club Logo Map (Instant 0ms resolution to eliminate rate-limiting & disappearing badges)
const STATIC_CLUB_BADGES = {
    "palmeiras": "https://r2.thesportsdb.com/images/media/team/badge/vsqwqp1473538105.png",
    "flamengo": "https://r2.thesportsdb.com/images/media/team/badge/syptwx1473538074.png",
    "botafogo": "https://r2.thesportsdb.com/images/media/team/badge/bs5mbw1733004596.png",
    "fortaleza": "https://r2.thesportsdb.com/images/media/team/badge/tosmdr1532853458.png",
    "internacional": "https://r2.thesportsdb.com/images/media/team/badge/yprvxx1473538097.png",
    "são paulo": "https://r2.thesportsdb.com/images/media/team/badge/sxpupx1473538135.png",
    "sao paulo": "https://r2.thesportsdb.com/images/media/team/badge/sxpupx1473538135.png",
    "bahia": "https://r2.thesportsdb.com/images/media/team/badge/xuvtsv1473539308.png",
    "cruzeiro": "https://r2.thesportsdb.com/images/media/team/badge/upsvvu1473538059.png",
    "vasco da gama": "https://r2.thesportsdb.com/images/media/team/badge/ynqlxo1630521109.png",
    "vasco": "https://r2.thesportsdb.com/images/media/team/badge/ynqlxo1630521109.png",
    "atlético mineiro": "https://r2.thesportsdb.com/images/media/team/badge/x5lixs1743742872.png",
    "atletico mineiro": "https://r2.thesportsdb.com/images/media/team/badge/x5lixs1743742872.png",
    "corinthians": "https://r2.thesportsdb.com/images/media/team/badge/vvuvps1473538042.png",
    "fluminense": "https://r2.thesportsdb.com/images/media/team/badge/stvvwp1473538082.png",
    "grêmio": "https://r2.thesportsdb.com/images/media/team/badge/uvpwyt1473538089.png",
    "gremio": "https://r2.thesportsdb.com/images/media/team/badge/uvpwyt1473538089.png",
    "red bull bragantino": "https://r2.thesportsdb.com/images/media/team/badge/2p7tl41701423595.png",
    "bragantino": "https://r2.thesportsdb.com/images/media/team/badge/2p7tl41701423595.png",
    "juventude": "https://r2.thesportsdb.com/images/media/team/badge/1ntter1766506778.png",
    "criciúma": "https://r2.thesportsdb.com/images/media/team/badge/r11mld1766506200.png",
    "criciuma": "https://r2.thesportsdb.com/images/media/team/badge/r11mld1766506200.png",
    "cuiabá": "https://r2.thesportsdb.com/images/media/team/badge/ykbxfa1766506334.png",
    "cuiaba": "https://r2.thesportsdb.com/images/media/team/badge/ykbxfa1766506334.png",
    "athletico paranaense": "https://r2.thesportsdb.com/images/media/team/badge/irzu1u1554237406.png",
    "athletico-pr": "https://r2.thesportsdb.com/images/media/team/badge/irzu1u1554237406.png",
    "vitória": "https://r2.thesportsdb.com/images/media/team/badge/tysrrx1473538156.png",
    "vitoria": "https://r2.thesportsdb.com/images/media/team/badge/tysrrx1473538156.png",
    "santos fc": "https://r2.thesportsdb.com/images/media/team/badge/j8xk9g1679447486.png",
    "santos": "https://r2.thesportsdb.com/images/media/team/badge/j8xk9g1679447486.png",
    "coritiba": "https://r2.thesportsdb.com/images/media/team/badge/ywwsyu1473538050.png",
    "manchester city": "https://r2.thesportsdb.com/images/media/team/badge/vwpvry1467462651.png",
    "arsenal fc": "https://r2.thesportsdb.com/images/media/team/badge/uyhbfe1612467038.png",
    "arsenal": "https://r2.thesportsdb.com/images/media/team/badge/uyhbfe1612467038.png",
    "liverpool fc": "https://r2.thesportsdb.com/images/media/team/badge/kfaher1737969724.png",
    "liverpool": "https://r2.thesportsdb.com/images/media/team/badge/kfaher1737969724.png",
    "aston villa": "https://media.api-sports.io/football/teams/66.png",
    "tottenham hotspur": "https://r2.thesportsdb.com/images/media/team/badge/3dhd0j1605371995.png",
    "tottenham": "https://r2.thesportsdb.com/images/media/team/badge/3dhd0j1605371995.png",
    "chelsea fc": "https://media.api-sports.io/football/teams/49.png",
    "chelsea": "https://media.api-sports.io/football/teams/49.png",
    "newcastle united": "https://r2.thesportsdb.com/images/media/team/badge/5jevk91653487832.png",
    "newcastle": "https://r2.thesportsdb.com/images/media/team/badge/5jevk91653487832.png",
    "manchester united": "https://r2.thesportsdb.com/images/media/team/badge/xzqdr11517660252.png",
    "brighton & hove albion": "https://r2.thesportsdb.com/images/media/team/badge/zn0x7h1605371909.png",
    "brighton": "https://r2.thesportsdb.com/images/media/team/badge/zn0x7h1605371909.png",
    "west ham united": "https://r2.thesportsdb.com/images/media/team/badge/hfum4l1599931799.png",
    "west ham": "https://r2.thesportsdb.com/images/media/team/badge/hfum4l1599931799.png",
    "afc bournemouth": "https://r2.thesportsdb.com/images/media/team/badge/y08nak1534071116.png",
    "bournemouth": "https://r2.thesportsdb.com/images/media/team/badge/y08nak1534071116.png",
    "fulham fc": "https://media.api-sports.io/football/teams/36.png",
    "fulham": "https://media.api-sports.io/football/teams/36.png",
    "wolverhampton": "https://media.api-sports.io/football/teams/39.png",
    "wolves": "https://media.api-sports.io/football/teams/39.png",
    "crystal palace": "https://media.api-sports.io/football/teams/52.png",
    "brentford fc": "https://media.api-sports.io/football/teams/55.png",
    "brentford": "https://media.api-sports.io/football/teams/55.png",
    "everton fc": "https://media.api-sports.io/football/teams/45.png",
    "everton": "https://media.api-sports.io/football/teams/45.png",
    "nottingham forest": "https://media.api-sports.io/football/teams/65.png",
    "leicester city": "https://media.api-sports.io/football/teams/46.png",
    "ipswich town": "https://media.api-sports.io/football/teams/57.png",
    "southampton fc": "https://media.api-sports.io/football/teams/41.png",
    "real madrid": "https://r2.thesportsdb.com/images/media/team/badge/vwvwrw1473502969.png",
    "fc barcelona": "https://r2.thesportsdb.com/images/media/team/badge/wq9sir1639406443.png",
    "barcelona": "https://r2.thesportsdb.com/images/media/team/badge/wq9sir1639406443.png",
    "atlético de madrid": "https://media.api-sports.io/football/teams/530.png",
    "atletico de madrid": "https://media.api-sports.io/football/teams/530.png",
    "athletic bilbao": "https://media.api-sports.io/football/teams/531.png",
    "villarreal cf": "https://media.api-sports.io/football/teams/533.png",
    "villarreal": "https://media.api-sports.io/football/teams/533.png",
    "real sociedad": "https://media.api-sports.io/football/teams/548.png",
    "real betis": "https://media.api-sports.io/football/teams/543.png",
    "girona fc": "https://media.api-sports.io/football/teams/547.png",
    "ca osasuna": "https://media.api-sports.io/football/teams/727.png",
    "celta de vigo": "https://media.api-sports.io/football/teams/538.png",
    "rayo vallecano": "https://media.api-sports.io/football/teams/728.png",
    "sevilla fc": "https://media.api-sports.io/football/teams/536.png",
    "rcd mallorca": "https://media.api-sports.io/football/teams/798.png",
    "getafe cf": "https://media.api-sports.io/football/teams/546.png",
    "rcd espanyol": "https://media.api-sports.io/football/teams/540.png",
    "deportivo alavés": "https://media.api-sports.io/football/teams/542.png",
    "ud las palmas": "https://media.api-sports.io/football/teams/534.png",
    "cd leganés": "https://media.api-sports.io/football/teams/537.png",
    "valencia cf": "https://media.api-sports.io/football/teams/532.png",
    "real valladolid": "https://media.api-sports.io/football/teams/720.png",
    "bayern de munique": "https://r2.thesportsdb.com/images/media/team/badge/01ogkh1716960412.png",
    "bayern munique": "https://r2.thesportsdb.com/images/media/team/badge/01ogkh1716960412.png",
    "bayer leverkusen": "https://media.api-sports.io/football/teams/168.png",
    "rb leipzig": "https://media.api-sports.io/football/teams/173.png",
    "eintracht frankfurt": "https://media.api-sports.io/football/teams/169.png",
    "borussia dortmund": "https://media.api-sports.io/football/teams/165.png",
    "vfb stuttgart": "https://media.api-sports.io/football/teams/172.png",
    "sc freiburg": "https://media.api-sports.io/football/teams/160.png",
    "werder bremen": "https://media.api-sports.io/football/teams/162.png",
    "borussia m'gladbach": "https://media.api-sports.io/football/teams/163.png",
    "1. fsv mainz 05": "https://media.api-sports.io/football/teams/164.png",
    "fc augsburg": "https://media.api-sports.io/football/teams/170.png",
    "vfl wolfsburg": "https://media.api-sports.io/football/teams/161.png",
    "1. fc heidenheim": "https://media.api-sports.io/football/teams/180.png",
    "tsg 1899 hoffenheim": "https://media.api-sports.io/football/teams/167.png",
    "1. fc union berlin": "https://media.api-sports.io/football/teams/182.png",
    "vfl bochum": "https://media.api-sports.io/football/teams/176.png",
    "fc st. pauli": "https://media.api-sports.io/football/teams/186.png",
    "holstein kiel": "https://media.api-sports.io/football/teams/191.png",
    "inter de milão": "https://media.api-sports.io/football/teams/505.png",
    "inter de milao": "https://media.api-sports.io/football/teams/505.png",
    "inter milan": "https://media.api-sports.io/football/teams/505.png",
    "atalanta bc": "https://media.api-sports.io/football/teams/499.png",
    "juventus fc": "https://media.api-sports.io/football/teams/496.png",
    "juventus": "https://media.api-sports.io/football/teams/496.png",
    "al-hilal": "https://media.api-sports.io/football/teams/2857.png",
    "sporting cp": "https://media.api-sports.io/football/teams/228.png"
};

const STATIC_LEAGUE_BADGES = {
    "brasileirao": "./brasileirao-logo.png",
    "champions": "./champions-logo.png",
    "premier": "./premier-logo.png",
    "laliga": "./laliga-logo.png"
};

function fetchLeagueLogoSync(leagueKey) {
    if (!leagueKey) return STATIC_LEAGUE_BADGES["brasileirao"];
    const key = leagueKey.trim().toLowerCase();
    return STATIC_LEAGUE_BADGES[key] || STATIC_LEAGUE_BADGES["brasileirao"];
}

// Fetch team/club logo synchronously and instantly from static map (with fallback)
function fetchClubLogoSync(clubName) {
    if (!clubName) return getFallbackClubLogo('Club');
    
    const key = clubName.trim().toLowerCase();
    if (STATIC_CLUB_BADGES[key]) {
        CLUB_LOGO_CACHE[key] = STATIC_CLUB_BADGES[key];
        return STATIC_CLUB_BADGES[key];
    }
    
    // Check partial match
    const matchedKey = Object.keys(STATIC_CLUB_BADGES).find(k => key.includes(k) || k.includes(key));
    if (matchedKey) {
        CLUB_LOGO_CACHE[key] = STATIC_CLUB_BADGES[matchedKey];
        return STATIC_CLUB_BADGES[matchedKey];
    }
    
    if (CLUB_LOGO_CACHE[key]) {
        return CLUB_LOGO_CACHE[key];
    }

    const fallback = getFallbackClubLogo(clubName);
    CLUB_LOGO_CACHE[key] = fallback;
    return fallback;
}

// Async wrapper kept for compatibility (resolves immediately without network delay)
async function fetchClubLogo(clubName) {
    return fetchClubLogoSync(clubName);
}

// Fast synchronous loader for real club logos (eliminates network delay & rate limits)
function loadDynamicClubLogos() {
    // 1. Assign for DATABASE.clubs
    for (let club of DATABASE.clubs) {
        club.logo = fetchClubLogoSync(club.name);
    }
    
    // 2. Assign for DATABASE.rumors
    for (let rumor of DATABASE.rumors) {
        rumor.originLogo = fetchClubLogoSync(rumor.originClub);
        rumor.destinyLogo = fetchClubLogoSync(rumor.destinyClub);
    }
    
    // 3. Assign for DATABASE.matches
    for (let match of DATABASE.matches) {
        match.homeLogo = fetchClubLogoSync(match.homeTeam);
        match.awayLogo = fetchClubLogoSync(match.awayTeam);
    }

    // 4. Assign for DATABASE.standings across all leagues
    for (let leagueKey in DATABASE.standings) {
        for (let row of DATABASE.standings[leagueKey]) {
            row.logo = fetchClubLogoSync(row.team);
        }
    }
    
    renderRumors();
    renderMatchesGrid('all');
    renderStandingsTable(getActiveStandingsLeague());
    handleImageFallback();

    // 5. Query live real match fixtures from API if available
    if (typeof fetchRealMatchesFromAPI === 'function') {
        fetchRealMatchesFromAPI();
    }
}

window.handleImgErr = function(el, type, alt) {
    if (!el) return;
    el.onerror = null;
    const name = alt || el.alt || 'FootBase';
    if (type === 'flag') {
        el.style.display = 'none';
    } else if (type === 'club') {
        el.src = getFallbackClubLogo(name);
    } else {
        el.src = getFallbackAvatar(name);
    }
};

function handleImageFallback() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.dataset.fallbackBound) {
            img.dataset.fallbackBound = "true";
            img.onerror = function() {
                const altText = this.alt || 'FootBase';
                const cls = (this.className || '').toLowerCase();
                const src = (this.src || '').toLowerCase();

                if (cls.includes('flag') || cls.includes('league')) {
                    this.style.display = 'none';
                } else if (cls.includes('logo') || cls.includes('club') || src.includes('team') || src.includes('badge')) {
                    window.handleImgErr(this, 'club', altText);
                } else {
                    window.handleImgErr(this, 'avatar', altText);
                }
            };
        }
    });
}

async function loadDynamicPlayerPhotos() {
    try {
        for (let player of DATABASE.players) {
            if (player && player.name && (!player.photo || player.photo.includes('lxf1he1771264845') || player.photo.includes('www.thesportsdb.com') || player.photo.includes('data:image/svg'))) {
                const photo = await fetchPlayerPhoto(player.name);
                if (photo && !photo.includes('data:image/svg')) {
                    player.photo = photo;
                }
            }
        }
        renderTrendingPlayers();
        renderMarketLeaders();
        handleImageFallback();
    } catch (e) {
        console.warn('[Player Photos] Error updating player photos:', e);
    }
}

// ==========================================================================
// INITIALIZATION
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const safeExec = (fn, name) => {
        try {
            if (typeof fn === 'function') fn();
        } catch (e) {
            console.error(`[Init Error] Error in ${name}:`, e);
        }
    };

    // 1. Populate club badges synchronously first
    safeExec(loadDynamicClubLogos, 'loadDynamicClubLogos');

    // 2. Render all dynamic elements
    safeExec(renderTicker, 'renderTicker');
    safeExec(renderTrendingPlayers, 'renderTrendingPlayers');
    safeExec(renderMarketNews, 'renderMarketNews');
    safeExec(renderRumors, 'renderRumors');
    safeExec(renderMarketLeaders, 'renderMarketLeaders');
    
    // 3. Render API Football features
    safeExec(() => renderMatchesGrid('all'), 'renderMatchesGrid');
    safeExec(initMatchTabs, 'initMatchTabs');
    safeExec(() => renderStandingsTable('brasileirao'), 'renderStandingsTable');
    safeExec(initStandingsTabs, 'initStandingsTabs');
    safeExec(initMatchModalEvents, 'initMatchModalEvents');
    safeExec(loadOpenFootballData, 'loadOpenFootballData');
    
    // 4. Initialize modules
    safeExec(initCarousel, 'initCarousel');
    safeExec(fetchLiveFootballNews, 'fetchLiveFootballNews');
    safeExec(initSearchSystem, 'initSearchSystem');
    safeExec(initMobileMenu, 'initMobileMenu');
    safeExec(initScrollNavbarEffect, 'initScrollNavbarEffect');
    
    // 5. Load real player photos dynamically
    safeExec(loadDynamicPlayerPhotos, 'loadDynamicPlayerPhotos');
    
    // 6. Fallback check for dynamic imagery
    safeExec(handleImageFallback, 'handleImageFallback');
    
    // 7. Probabilities animation
    safeExec(animateRumorBars, 'animateRumorBars');
    
    // 8. Initialize Rich Navigation Menu (Shadcn Navigation Menu 06)
    safeExec(initRichNavigationMenu, 'initRichNavigationMenu');
    safeExec(initThemeToggle, 'initThemeToggle');

    // 9. Fire Lucide icons creation safely
    safeExec(() => { if (window.lucide) lucide.createIcons(); }, 'lucide.createIcons');
});

function initThemeToggle() {
    const themeCheckbox = document.getElementById('themeToggleCheckbox');
    if (!themeCheckbox) return;

    const savedTheme = localStorage.getItem('footbase_theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeCheckbox.checked = false;
    } else {
        document.body.classList.remove('light-theme');
        themeCheckbox.checked = true;
    }

    themeCheckbox.addEventListener('change', () => {
        if (themeCheckbox.checked) {
            document.body.classList.remove('light-theme');
            localStorage.setItem('footbase_theme', 'dark');
        } else {
            document.body.classList.add('light-theme');
            localStorage.setItem('footbase_theme', 'light');
        }
    });
}

function initRichNavigationMenu() {
    const navItems = document.querySelectorAll('.nav-menu-item');

    navItems.forEach(item => {
        const trigger = item.querySelector('.nav-trigger');
        const dropdown = item.querySelector('.nav-dropdown-content');
        if (!trigger || !dropdown) return;

        // Toggle on click
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = dropdown.classList.contains('show');

            // Close all other dropdowns
            document.querySelectorAll('.nav-dropdown-content').forEach(d => d.classList.remove('show', 'active'));
            document.querySelectorAll('.nav-trigger').forEach(t => t.setAttribute('aria-expanded', 'false'));
            document.querySelectorAll('.nav-menu-item').forEach(m => m.classList.remove('active-menu'));

            if (!isOpen) {
                dropdown.classList.add('show');
                trigger.setAttribute('aria-expanded', 'true');
                item.classList.add('active-menu');
            }
        });

        // Hover handlers
        item.addEventListener('mouseenter', () => {
            trigger.setAttribute('aria-expanded', 'true');
            item.classList.add('active-menu');
        });

        item.addEventListener('mouseleave', () => {
            if (!dropdown.classList.contains('show')) {
                trigger.setAttribute('aria-expanded', 'false');
                item.classList.remove('active-menu');
            }
        });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-menu-item')) {
            document.querySelectorAll('.nav-dropdown-content').forEach(d => d.classList.remove('show', 'active'));
            document.querySelectorAll('.nav-trigger').forEach(t => t.setAttribute('aria-expanded', 'false'));
            document.querySelectorAll('.nav-menu-item').forEach(m => m.classList.remove('active-menu'));
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.nav-dropdown-content').forEach(d => d.classList.remove('show', 'active'));
            document.querySelectorAll('.nav-trigger').forEach(t => t.setAttribute('aria-expanded', 'false'));
            document.querySelectorAll('.nav-menu-item').forEach(m => m.classList.remove('active-menu'));
        }
    });
}

