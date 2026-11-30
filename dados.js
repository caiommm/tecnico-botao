/* ============================================================================
   TÉCNICO DE BOTÃO — dados.js
   ----------------------------------------------------------------------------
   Aqui ficam SÓ os DADOS do jogo (listas, tabelas e textos). A lógica está no app.js.
   O arquivo precisa ser carregado ANTES do app.js, no index.html:
       <script src="dados.js"></script>
       <script src="app.js"></script>
   Como adicionar conteúdo (sem mexer na lógica):
     - novo clube .............. CLUBS (Carioca), NAC (Série A), NAB (Série B) e um estádio em ST
     - novo craque ............. STARS[década][clube] = [nome, vaga]   |  jogador livre: REAL
     - jovem promessa real ..... PROSP     |  personalidade de um jogador: PERS
     - novo imprevisto ......... EV        |  manchete de escândalo: SC
     - nova pergunta da imprensa PQ + respostas em RP
     - nova seleção da Copa .... SEL       |  novo desafio: CH   |  nova conquista: ACH
     - frases da rádio ......... NP, PRE, BD, WCT
   ÍNDICE: 1 Nomes e textos | 2 Clubes e estádios | 3 Jogadores | 4 Competições | 5 Formações e regras |
           6 Acontecimentos | 7 Economia | 8 Narração da rádio | 9 Coletiva de imprensa | 10 Copa do Mundo | 11 Preleção do auxiliar
   ========================================================================== */


/* ===== 1. NOMES, TEXTOS E CENÁRIO ============================================ */
// Nomes e apelidos usados para gerar jogadores fictícios. Basta acrescentar novos itens nas listas.
const FN = ["Silvo", "Osmar", "Nilton", "Zeca", "Dino", "Mauro", "Waldir", "Jair", "Alcides", "Nelson", "Orlando", "Amaro", "Dedé", "Ivo", "Heleno", "Odair", "Tião", "Zito", "Beto", "Lauro", "Ary", "Cido", "Bento", "Nair", "Binho", "Gessica", "Pamella", "Marques", "Pericles", "Jessica", "Luis", "Lewis", "Jake Harenrral", "Tico", "João", "Jorge", "Cintia", "Tiquinho", "Gabi sem gol", "Liana", "Cabeludo", "Cailla", "Jhonny", "Ryan", "Leozinho", "FILIPE", "Vinicinho", "Zé Lucas", "David", "Maykon"];
const NK = ["Bigode", "Cabeção", "Pavão", "Gato", "Mineiro", "Baiano", "Careca", "Tatu", "Russo", "Sapo", "Neném", "Pardal", "Touro", "Fumaça", "Canhoto", "Mosca", "Tigre", "Peixe", "Pelado", "Gaúcho", "Carioca", "Sargento", "Doutor", "Cabecinha", "Amilton", "Hamilton", "Bebel", "Urso", "Junior", "Paulista", "Estrela", "Dorme sujo", "Vendedor", "Soares", "Shampoo", "Mago", "Gol", "Style"];
// Árbitros sorteados para a narração
const RF = ["Aníbal Sampaio", "Gilberto Apito", "Ernesto Carvalho", "Jaime Cartão", "Olavo Silvestre", "Daronco", "Gerente Wallison", "Caio SRN", "Sr. Furingo", "Alexandre de.", "Georg", "Selcirep"];
const WX = ["sol forte", "garoa fina", "céu nublado", "chuva forte e gramado pesado", "calor de rachar"];
// Clima possível nas partidas (o índice 3 = chuva forte, 4 = calor; têm efeitos no jogo)
const RN = [0, 1, 0, 2, 0];                                                 // chuva de cada clima: garoa fina = 1, chuva forte = 2 (usado no som e na animação)


/* ===== 2. CLUBES E ESTÁDIOS ================================================== */
// CAMPEONATO CARIOCA: [nome, cor, grupo ("A" ou "B"), força]. Sempre 10 clubes (5 por grupo).
const CLUBS = [["Flamengo", "#A32A1F", "A", 91], ["Botafogo", "#2B2118", "A", 90], ["Bangu", "#8C6B2F", "A", 79], ["Madureira", "#3F7F9A", "A", 78], ["Olaria", "#6B7F3A", "A", 81], ["Fluminense", "#7A2E3A", "B", 90], ["Vasco", "#3B4A6B", "B", 88], ["America", "#B04A4A", "B", 65], ["Bonsucesso", "#4A6B6B", "B", 60], ["São Cristóvão", "#9A6B3A", "B", 60]];
// BRASILEIRÃO / TAÇA BRASIL: 20 clubes, mesmo formato. Todos no grupo "A" (pontos corridos, tabela única).
// Para trocar/adicionar clubes, mantenha SEMPRE 20 (o calendário é montado para 20).
const NAC = [["Flamengo", "#A32A1F", "A", 91], ["Fluminense", "#7A2E3A", "A", 90], ["Botafogo", "#2B2118", "A", 90], ["Vasco", "#3B4A6B", "A", 89], ["Santos", "#8A8A7A", "A", 95], ["Palmeiras", "#2F6B3A", "A", 88], ["Corinthians", "#555", "A", 87], ["São Paulo", "#7D4E2D", "A", 85], ["Cruzeiro", "#2D5BA8", "A", 90], ["Atlético-MG", "#222", "A", 86], ["Internacional", "#C4462B", "A", 89], ["Grêmio", "#4A7FB0", "A", 84], ["Bahia", "#3F6FB0", "A", 76], ["Coritiba", "#2F7F5A", "A", 74], ["Guarani", "#4F8A3A", "A", 75], ["Portuguesa", "#A04040", "A", 72], ["Ponte Preta", "#444", "A", 70], ["Sport", "#B03030", "A", 71], ["América-MG", "#3A7A3A", "A", 78], ["Goiás", "#2E8B57", "A", 66]];
// SÉRIE B: 20 clubes (mesmo formato). Todos no grupo "A" (pontos corridos). Mantenha SEMPRE 20.
const NAB = [["Bangu", "#8C6B2F", "A", 66], ["America", "#B04A4A", "A", 64], ["Olaria", "#6B7F3A", "A", 62], ["Madureira", "#3F7F9A", "A", 60], ["Bonsucesso", "#4A6B6B", "A", 58], ["São Cristóvão", "#9A6B3A", "A", 56], ["Náutico", "#B03A3A", "A", 68], ["Santa Cruz", "#7A2E5A", "A", 66], ["Vitória", "#A02A2A", "A", 70], ["Ceará", "#333", "A", 64], ["Remo", "#2A4A8A", "A", 60], ["Paysandu", "#3A6BA8", "A", 62], ["Avaí", "#3A7FB0", "A", 63], ["Figueirense", "#444", "A", 61], ["Londrina", "#5A8A3A", "A", 58], ["Criciúma", "#C9A227", "A", 60], ["Atlético-PR", "#A32A1F", "A", 69], ["Vila Nova", "#B04A2A", "A", 57], ["CSA", "#2A5A9A", "A", 56], ["ABC", "#222", "A", 58]];
// CLUBES INTERNACIONAIS (só participam da Libertadores; não dá para assumir como técnico): [nome, cor, "I", força, país]
const INT = [["Boca Juniors", "#1E4DA1", "I", 90, "ARG"], ["River Plate", "#B31B1B", "I", 90, "ARG"], ["Independiente", "#B2232A", "I", 90, "ARG"], ["Racing", "#7DB7E0", "I", 88, "ARG"], ["Estudiantes", "#C1121F", "I", 86, "ARG"], ["Peñarol", "#E6B800", "I", 89, "URU"], ["Nacional (URU)", "#0B3D91", "I", 88, "URU"], ["Colo-Colo", "#DDDDDD", "I", 84, "CHI"], ["Olimpia", "#EEEEEE", "I", 82, "PAR"], ["Atlético Nacional", "#2E7D32", "I", 83, "COL"], ["Universitario", "#8B0000", "I", 80, "PER"], ["Barcelona (EQU)", "#F2C500", "I", 78, "ECU"]];
// ESTÁDIOS: ST[clube] = nome do estádio (o jogo diz "Direto do estádio ..."). Clube novo = linha nova aqui.
const ST = { Botafogo: "General Severiano", Flamengo: "Maracanã", Corinthians: "Parque São Jorge", Cruzeiro: "Barro Preto", Internacional: "dos Eucaliptos", Fluminense: "das Laranjeiras", Vasco: "São Januário", Santos: "Vila Belmiro", Palmeiras: "Palestra Itália", "São Paulo": "do Pacaembu", Madureira: "Conselheiro Galvão", Bangu: "Moça Bonita", Olaria: "da Rua Bariri", Bonsucesso: "Teixeirão", America: "Caio Martins", "São Cristóvão": "Figueira de Melo", "Atlético-MG": "Mineirão", Grêmio: "Olímpico", Bahia: "da Fonte Nova", Coritiba: "Couto Pereira", Guarani: "Brinco de Ouro", Portuguesa: "do Canindé", "Ponte Preta": "Moisés Lucarelli", Sport: "da Ilha do Retiro", "América-MG": "Independência", Goiás: "Serra Dourada", Náutico: "dos Aflitos", "Santa Cruz": "do Arruda", Vitória: "Barradão", Ceará: "Presidente Vargas", Remo: "Evandro Almeida", Paysandu: "da Curuzu", Avaí: "da Ressacada", Figueirense: "Orlando Scarpelli", Londrina: "do Café", Criciúma: "Heriberto Hülse", "Atlético-PR": "Joaquim Américo", "Vila Nova": "Onésio Brasileiro", CSA: "Rei Pelé", ABC: "Frasqueirão" };
// CLÁSSICOS: pares de clubes (jogo vale mais pressão e a rádio grita "É CLÁSSICO!")
Object.assign(ST, { "Boca Juniors": "La Bombonera", "River Plate": "Monumental de Núñez", Independiente: "Libertadores de América", Racing: "El Cilindro", Estudiantes: "Jorge Luis Hirschi", "Peñarol": "Centenario", "Nacional (URU)": "Gran Parque Central", "Colo-Colo": "Monumental", Olimpia: "Defensores del Chaco", "Atlético Nacional": "Atanasio Girardot", Universitario: "Monumental de Lima", "Barcelona (EQU)": "Monumental de Guayaquil" });
const CL = [["Flamengo", "Fluminense"], ["Corinthians", "Palmeiras"], ["Santos", "São Paulo"], ["Botafogo", "Vasco"], ["Flamengo", "Vasco"], ["Fluminense", "Botafogo"], ["America", "Bangu"], ["Atlético-MG", "Cruzeiro"], ["Grêmio", "Internacional"], ["Náutico", "Santa Cruz"], ["Remo", "Paysandu"], ["Bahia", "Vitória"], ["Avaí", "Figueirense"], ["Coritiba", "Atlético-PR"]];


/* ===== 3. JOGADORES (craques, jovens promessas, personalidades) ============== */
// CRAQUES: STARS[década][clube] = [nome do craque, posição dele no elenco].
// Posições (índices da lista PS abaixo): 0 goleiro | 1-4 defesa | 5-7 meio | 8-10 ataque | 11 goleiro reserva | 12 zagueiro reserva | 13 meia reserva | 14-15 atacantes reservas.
// Clube sem craque listado ganha automaticamente um craque fictício (todo clube sempre tem pelo menos um).
const STARS = {
    1950: { Flamengo: ["Dida", 9], Fluminense: ["Didi", 6], Botafogo: ["Garrincha", 7], Vasco: ["Ademir", 9], Bangu: ["Zózimo", 2], Santos: ["Pelé", 10], Corinthians: ["Luizinho", 9], Palmeiras: ["Julinho", 10], "São Paulo": ["Canhoteiro", 10], Internacional: ["Larry", 9] },
    1960: { Flamengo: ["Gérson", 6], Fluminense: ["Castilho", 0], Botafogo: ["Jairzinho", 10], Vasco: ["Bellini", 2], America: ["Edu", 10], Santos: ["Pelé", 10], Palmeiras: ["Ademir da Guia", 6], Corinthians: ["Rivelino", 6], Cruzeiro: ["Tostão", 8], Grêmio: ["Alcindo", 9], Bahia: ["Marito", 9], Portuguesa: ["Enéas", 9] },
    1970: { Flamengo: ["Zico", 10], Fluminense: ["Rivelino", 6], Botafogo: ["Jairzinho", 10], Vasco: ["Roberto Dinamite", 9], Santos: ["Pelé", 10], Palmeiras: ["Leivinha", 8], "São Paulo": ["Pedro Rocha", 8], Cruzeiro: ["Dirceu Lopes", 6], "Atlético-MG": ["Dadá Maravilha", 9], Internacional: ["Falcão", 5], Grêmio: ["Tarciso", 10], Guarani: ["Careca", 9], Portuguesa: ["Enéas", 9] },
    1980: { Flamengo: ["Zico", 10], Fluminense: ["Romerito", 8], Vasco: ["Roberto Dinamite", 9], Bangu: ["Marinho", 10], Santos: ["Serginho Chulapa", 9], Corinthians: ["Sócrates", 6], "São Paulo": ["Careca", 9], "Atlético-MG": ["Reinaldo", 9], Grêmio: ["Tarciso", 10], Bahia: ["Bobô", 9], Guarani: ["Zenon", 6], "Ponte Preta": ["Dicá", 9] },
    1990: { Flamengo: ["Sávio", 8], Fluminense: ["Renato Gaúcho", 9], Botafogo: ["Túlio Maravilha", 9], Vasco: ["Edmundo", 9], Santos: ["Giovanni", 7], Corinthians: ["Marcelinho Carioca", 6], Palmeiras: ["Evair", 9], "São Paulo": ["Raí", 6], Grêmio: ["Paulo Nunes", 9], Portuguesa: ["Zé Roberto", 6], Guarani: ["Amoroso", 9] }
};
STARS[1960]["Peñarol"] = ["Spencer", 9]; STARS[1970]["Independiente"] = ["Bochini", 6]; STARS[1980]["Boca Juniors"] = ["Maradona", 9]; STARS[1990]["Boca Juniors"] = ["Maradona", 9]; STARS[1990]["River Plate"] = ["Francescoli", 9];   // craques de clubes internacionais
// JOGADORES REAIS DISPONÍVEIS NO MERCADO (sem clube): REAL[década] = [[nome, posição G/D/M/A, força], ...]
const REAL = {
    1950: [["Zizinho", "M", 86], ["Jair da Rosa Pinto", "M", 84], ["Danilo", "M", 82], ["Barbosa", "G", 84], ["Nilton Santos", "D", 90], ["Castilho", "G", 82], ["Zagallo", "A", 97]],
    1960: [["Zagallo", "A", 95], ["Nilton Santos", "D", 90], ["Amarildo", "A", 85], ["Quarentinha", "A", 84], ["Manga", "G", 88], ["Didi", "M", 88], ["Garrincha", "A", 90], ["Gérson", "M", 88]],
    1970: [["Paulo César Caju", "M", 88], ["Carlos Alberto Torres", "D", 89], ["Marinho Chagas", "D", 82], ["Gérson", "M", 86], ["Doval", "A", 89], ["Edinho", "D", 86], ["Dirceu", "M", 84], ["Jairzinho", "A", 91]],
    1980: [["Júnior", "D", 91], ["Leandro", "D", 90], ["Adílio", "M", 92], ["Nunes", "A", 96], ["Andrade", "M", 89], ["Tita", "A", 82], ["Assis", "A", 88], ["Washington", "A", 82], ["Branco", "D", 94], ["Ricardo Gomes", "D", 82], ["Geovani", "M", 84], ["Mauricio", "A", 80]],
    1990: [["Zinho", "M", 85], ["Müller", "A", 87], ["Taffarel", "G", 90], ["Mauro Silva", "M", 85], ["Leonardo", "D", 89], ["Aldair", "D", 88], ["Branco", "D", 86], ["Mazinho", "M", 84], ["Dunga", "M", 86], ["Romário", "A", 96], ["Bebeto", "A", 93], ["Careca", "A", 88], ["Júnior Baiano", "D", 84], ["Paulo Sérgio", "A", 85]]
};
// JOVENS PROMESSAS REAIS: [ano em que surge, nome, posição, clube, força inicial, idade, força máxima]
// Surgem no clube certo (se ele estiver na competição) ou ficam à venda no mercado. Os anos são aproximados: ajuste à vontade!
const PROSP = [[1952, "Zito", "M", "Santos", 66, 19, 88], [1954, "Pepe", "A", "Santos", 64, 19, 87], [1966, "Clodoaldo", "M", "Santos", 66, 16, 88], [1973, "Reinaldo", "A", "Atlético-MG", 68, 18, 92], [1974, "Cerezo", "M", "Atlético-MG", 66, 19, 91], [1982, "Renato Gaúcho", "A", "Grêmio", 68, 20, 93], [1983, "Bebeto", "A", "Vitória", 66, 19, 93], [1984, "Aldair", "D", "Flamengo", 66, 19, 90], [1985, "Romário", "A", "Vasco", 70, 19, 98], [1986, "Taffarel", "G", "Internacional", 66, 20, 92], [1987, "Leonardo", "D", "Flamengo", 66, 18, 90], [1990, "Cafu", "D", "São Paulo", 68, 20, 91], [1993, "Ronaldo", "A", "Cruzeiro", 72, 17, 99], [1993, "Rogério Ceni", "G", "São Paulo", 64, 20, 90], [1993, "Rivaldo", "A", "Palmeiras", 70, 21, 96], [1993, "Juninho Paulista", "M", "São Paulo", 66, 18, 92], [1998, "Ronaldinho Gaúcho", "A", "Grêmio", 70, 18, 98]];
// Cria um jogador. n=nome, k=apelido, q=posição, r=força, ag=idade
// Campos: e=energia, y=amarelos, inj=lesão/suspensão, ag=idade, mo=moral(0-100), ct=anos de contrato restantes
// PERSONALIDADE (campo "pe"): mid = midiático (valoriza e rende torcida, mas gera polêmica), ind = indisciplinado (mais cartões, desvaloriza),
// lid = líder (ajuda o vestiário), pq = pé-quente (mais chance de gol). Jogadores reais famosos têm personalidade fixa aqui; os outros sorteiam.
const PERS = { "Romário": "mid", "Renato Gaúcho": "mid", "Edmundo": "ind", "Túlio Maravilha": "mid", "Garrincha": "ind", "Maradona": "mid", "Sócrates": "mid", "Rivelino": "mid", "Dadá Maravilha": "mid", "Marcelinho Carioca": "mid", "Zico": "lid", "Pelé": "lid", "Dunga": "lid", "Roberto Dinamite": "lid", "Falcão": "lid", "Zagallo": "lid", "Didi": "lid", "Raí": "lid", "Bellini": "lid", "Carlos Alberto Torres": "lid", "Tostão": "lid", "Bebeto": "pq", "Careca": "pq", "Evair": "pq", "Reinaldo": "ind", "Ronaldo": "pq" };
const PEL = { mid: "🎤", ind: "💥", lid: "🎖️", pq: "🍀" };                      // ícone de cada personalidade
// Posição de cada vaga do elenco (16 jogadores). G=goleiro D=defesa M=meio A=ataque
const PS = ["G", "D", "D", "D", "D", "M", "M", "M", "A", "A", "A", "G", "D", "M", "A", "A"];


/* ===== 4. COMPETIÇÕES (calendário das copas) ================================= */
// CALENDÁRIO DAS COPAS: números = rodada do Brasileirão ANTES da qual o jogo acontece (a "quarta-feira")
const LIBG = [2, 6, 10, 14, 18, 22];                                            // Libertadores: 6 rodadas da fase de grupos
const LIBK = [[26, 28], [30, 32], [34, 36]];                                    // Libertadores: quartas, semi e final ([ida, volta])
const CDBK = [[1, 3], [5, 9], [13, 17], [21, 25], [29, 33]];                    // Copa do Brasil: 1ª fase, oitavas, quartas, semi e final
const CUPN = { lib: "Libertadores", cdb: "Copa do Brasil" };
const STG = { lib: ["Quartas de final", "Semifinais", "Final"], cdb: ["1ª fase", "Oitavas de final", "Quartas de final", "Semifinais", "Final"] };


/* ===== 5. FORMAÇÕES E REGRAS DE JOGO ========================================= */
// Formações: r = posição de cada um dos 11 titulares, p = posição [x%,y%] no campo
const FM = {
    "4-3-3": { r: "GDDDDMMMAAA", p: [[50, 93], [14, 80], [38, 82], [62, 82], [86, 80], [24, 68], [50, 66], [76, 68], [22, 56], [50, 54], [78, 56]] },
    "4-4-2": { r: "GDDDDMMMMAA", p: [[50, 93], [14, 80], [38, 82], [62, 82], [86, 80], [14, 68], [38, 66], [62, 66], [86, 68], [36, 55], [64, 55]] },
    "3-5-2": { r: "GDDDMMMMMAA", p: [[50, 93], [22, 81], [50, 83], [78, 81], [10, 68], [32, 66], [50, 70], [68, 66], [90, 68], [36, 55], [64, 55]] },
    "5-3-2": { r: "GDDDDDMMMAA", p: [[50, 93], [8, 76], [28, 81], [50, 83], [72, 81], [92, 76], [26, 66], [50, 64], [74, 66], [36, 55], [64, 55]] },
    "WM": { r: "GDDDMMMMAAA", p: [[50, 93], [22, 82], [50, 84], [78, 82], [34, 72], [66, 72], [30, 62], [70, 62], [16, 54], [50, 52], [84, 54]] }
};
// Bônus [ataque, defesa] de cada formação na chance de gol
const FMV = { "4-3-3": [.02, -.01], "4-4-2": [0, 0], "3-5-2": [.01, .01], "5-3-2": [-.02, .03], "WM": [.01, 0] };
const PC = { G: "#C9A227", D: "#2D5BA8", M: "#5C8A3F", A: "#A32A1F" }; // cor de cada posição na prancheta
// CONVERSA DE VESTIÁRIO (intervalo). Cada opção: [botão, texto, função(situação) -> efeitos]
// situação d: 0 = perdendo, 1 = empatando, 2 = vencendo | efeitos: tb = ânimo no 2º tempo, v = vestiário, m = moral dos titulares, tac = muda tática
const VT = [
    ["Pedir calma e manter o plano", "Você pede serenidade e confiança no que foi treinado.", d => ({ tb: d == 2 ? 2 : 1, v: 2, m: 1 })],
    ["Dar uma bronca", "Você bate na prancheta e cobra o grupo.", d => { const ok = Math.random() < (G.b.v > 50 ? .65 : .4); return { tb: ok ? (d == 0 ? 4 : 2) : -3, v: ok ? -2 : -6, m: ok ? 1 : -4, fx: ok ? "O grupo reage com raça!" : "A bronca azedou o vestiário." } }],
    ["Elogiar o primeiro tempo", "Você elogia a entrega do time.", d => ({ tb: d == 0 ? -1 : 2, v: 3, m: 3 })],
    ["Pedir pressão total (Ataque)", "Você manda o time para cima.", d => ({ tb: d == 0 ? 2 : 0, v: 0, m: 0, tac: 1, fx: "Tática alterada para Ataque." })],
    ["Fechar a casa (Retranca)", "Você pede cautela e bola segura.", d => ({ tb: d == 2 ? 3 : 0, v: 0, m: 0, tac: -1, fx: "Tática alterada para Retranca." })]
];


/* ===== 6. ACONTECIMENTOS (imprevistos, escândalos, conquistas, desafios) ===== */
// IMPREVISTOS: [texto, [opção A, efeitos, reação, manchete], [opção B, efeitos, reação, manchete], tipo opcional]
// efeitos: t torcida, d diretoria, v vestiário, c caixa (em milhões x inflação), m moral de todos, e energia de todos, y ganha um garoto, sm moral do craque, rv rival vira clássico
const EV = [
    ["Os jogadores cobram o bicho atrasado e ameaçam parar de treinar.", ["Pagar tudo agora", { c: -1.2, v: 8, d: 2 }, "Os jogadores receberam o bicho, aplaudiram o técnico e voltaram a treinar com vontade.", "BICHO EM DIA: ELENCO DO {t} VOLTA A TREINAR E O CLIMA MELHORA"], ["Pedir paciência", { v: -10, d: -3, m: -6 }, "Os jogadores ficaram furiosos, bateram boca no vestiário e um grupo ameaçou fazer greve.", "ELENCO DO {t} AMEAÇA GREVE POR CAUSA DO BICHO ATRASADO"]],
    ["Um volante chega bêbado ao treino da manhã.", ["Multar e punir", { v: -2, d: 3, m: -4 }, "O jogador baixou a cabeça e aceitou a multa, mas o vestiário achou a punição pesada. A diretoria aprovou o rigor.", "TÉCNICO DO {t} MULTA JOGADOR QUE CHEGOU BÊBADO AO TREINO"], ["Perdoar", { v: 4, d: -4, m: 2 }, "O jogador agradeceu e prometeu se emendar, mas os cartolas torceram o nariz e anotaram o nome do técnico.", "TÉCNICO PERDOA JOGADOR QUE CHEGOU BÊBADO AO TREINO E A DIRETORIA REPROVA"]],
    ["Uma fábrica de bolas da região oferece patrocínio.", ["Aceitar o dinheiro", { c: 1.5, t: -3 }, "O cheque caiu na conta, mas parte da torcida vaiou a marca no estádio.", "FÁBRICA DE BOLAS INJETA DINHEIRO NO {t}, MAS A TORCIDA FRANZE O NARIZ"], ["Recusar", { t: 3, d: -2 }, "A torcida aplaudiu a recusa, mas a diretoria lamentou o dinheiro perdido.", "{t} RECUSA PATROCÍNIO E A TORCIDA APLAUDE A POSTURA DO TÉCNICO"]],
    ["A torcida organizada pede uma reunião no clube.", ["Receber a torcida", { t: 6, d: -2 }, "A torcida organizada saiu da reunião cantando o nome do professor, e o presidente reclamou de ter sido atropelado.", "TÉCNICO RECEBE TORCIDA ORGANIZADA E A ARQUIBANCADA CANTA O SEU NOME"], ["Ignorar o pedido", { t: -6, d: 2 }, "A torcida organizada jurou vingança nas faixas do estádio, mas a diretoria gostou da firmeza.", "TORCIDA ORGANIZADA É IGNORADA E PROMETE FAIXAS CONTRA O TÉCNICO DO {t}"]],
    ["Um empresário oferece um garoto promissor para jogar de graça por um ano.", ["Aceitar o garoto", { y: 1 }, "O garoto chegou ao clube com a mala e muita vontade, e o empresário já fala em renovação.", "{t} RECEBE JOVEM PROMESSA SEM CUSTO: APOSTA OU ARMADILHA?"], ["Recusar", {}, "O empresário foi bater em outra porta e o garoto vai treinar num rival.", "EMPRESÁRIO LEVA PROMESSA PARA OUTRA PORTA DEPOIS DE UM NÃO DO {t}"]],
    ["Convite para uma excursão de amistosos pelo interior, com cachê gordo.", ["Aceitar a excursão", { c: 2.5, e: -15, v: -2 }, "O caixa engordou com o cachê, mas o elenco voltou moído e reclamou da maratona.", "{t} FATURA ALTO EM EXCURSÃO PELO INTERIOR, MAS O ELENCO VOLTA MOÍDO"], ["Recusar", { v: 2, d: -1 }, "O elenco agradeceu o descanso e o presidente reclamou do dinheiro perdido.", "TÉCNICO DO {t} RECUSA EXCURSÃO E POUPA O ELENCO"]],
    ["Um ídolo do clube critica o técnico na rádio.", ["Responder à imprensa", { t: 3, d: -4, v: -2 }, "A resposta rendeu manchete, o ídolo rebateu na rádio e a diretoria pediu moderação.", "TÉCNICO RESPONDE ÍDOLO E A POLÊMICA TOMA CONTA DO {t}"], ["Engolir em silêncio", { t: -3, d: 3 }, "O silêncio foi lido pela torcida como fraqueza, mas a diretoria elogiou a classe.", "TÉCNICO DO {t} CALA DIANTE DE CRÍTICA DE ÍDOLO E É CRITICADO POR FRAQUEZA"]],
    ["O gramado alaga e o treino é cancelado.", ["Pagar o reparo", { c: -.8, v: 2 }, "O gramado ficou novo em folha e o elenco voltou a treinar normalmente.", "{t} GASTA PARA RECUPERAR GRAMADO ALAGADO E OS TREINOS VOLTAM"], ["Treinar na praia", { v: 3, e: -10, d: -2 }, "O elenco se divertiu na areia, mas voltou cansado e a diretoria reprovou a brincadeira.", "TÉCNICO LEVA O ELENCO PARA A PRAIA APÓS ALAGAMENTO E A DIRETORIA REPROVA"]],
    ["O craque pede aumento e ameaça procurar outro clube.", ["Dar o aumento (luvas)", { c: -1, sm: 20 }, "O craque agradeceu o aumento, abraçou o técnico e prometeu entregar em campo.", "CRAQUE DO {t} GANHA AUMENTO E RENOVA O SORRISO"], ["Recusar", { sm: -25, v: -3 }, "O craque ficou emburrado, treinou sem vontade e a rádio já fala em saída.", "CRAQUE DO {t} FICA EMBURRADO APÓS NEGATIVA DO TÉCNICO"]],
    // 4º item do evento = tipo: "riv" = provocação de outro clube ({r}), "mid" / "ind" = jogador midiático / indisciplinado ({p}).
    // Cada opção: [botão, efeitos, REAÇÃO (aparece na tela de repercussão), MANCHETE (vai para o Jornal da Semana)]. {t} = seu clube.
    // Efeito rv: o próximo jogo contra o {r} vira clássico e o rival chega motivado.
    ["O técnico do {r} provoca você na imprensa: \"Esse time não me assusta\".", ["Responder à altura", { t: 7, d: -6, v: 3, rv: 1 }, "O técnico do {r} rebateu no dia seguinte: \"Quero ver no campo\". O presidente do {t} não gostou de ver o nome do clube numa briga.", "{t} E {r} TROCAM FARPAS: TÉCNICO RESPONDE PROVOCAÇÃO E ESQUENTA O DUELO"], ["Ignorar a provocação", { t: -3, d: 4 }, "O técnico do {r} se sentiu vitorioso na imprensa, mas a diretoria elogiou a postura e a classe do professor.", "TÉCNICO DO {t} IGNORA PROVOCAÇÃO DO {r} E GANHA ELOGIO DA DIRETORIA"], "riv"],
    ["O presidente do {r} diz que o seu time é freguês deles.", ["Rebater no jornal", { t: 6, d: -5, rv: 1 }, "A torcida adorou a rebatida, o presidente do {r} respondeu irritado e os cartolas pediram que o técnico fale menos.", "{t} E {r} TROCAM FARPAS: PRESIDENTE DO RIVAL RESPONDE AO TÉCNICO"], ["Deixar o campo responder", { v: 3, d: 3 }, "O elenco guardou a raiva para o campo e a diretoria aprovou a serenidade.", "{t} DEIXA A BOLA FALAR CONTRA O {r}"], "riv"],
    ["O {r} faz sondagem pelo seu craque, e a notícia vaza na rádio.", ["Blindar o craque", { sm: 10, d: -2, t: 2 }, "O craque gostou do carinho do técnico, mas o presidente do {r} acusou o {t} de arrogância.", "{t} BLINDA CRAQUE E MANDA RECADO AO {r}: NÃO SAI"], ["Deixar rolar", { sm: -10, t: -2 }, "O craque ficou com a cabeça em outro lugar e a torcida começou a desconfiar.", "{r} SONDA CRAQUE DO {t} E A NOVELA COMEÇA"], "riv"],
    ["O técnico do {r} diz que vai espionar o seu treino.", ["Fechar os treinos", { c: -.3, v: 1 }, "Os portões ficaram fechados, a imprensa reclamou e o técnico do {r} fez piada.", "TÉCNICO DO {t} FECHA TREINOS E A IMPRENSA RECLAMA"], ["Debochar e deixar aberto", { t: 4, v: 2, d: -1, rv: 1 }, "A provocação rendeu risadas e o técnico do {r} prometeu uma resposta em campo.", "TÉCNICO DO {t} DEBOCHA DE ESPIÃO DO {r} E ABRE OS PORTÕES"], "riv"],
    ["{p} dá uma entrevista explosiva criticando a diretoria.", ["Apoiar o jogador", { t: 6, d: -7, v: 5 }, "A torcida aplaudiu o jogador e o vestiário gostou, mas os cartolas ficaram furiosos.", "{p} CRITICA A DIRETORIA E O TÉCNICO O APOIA: CLIMA PESADO NO {t}"], ["Chamar para uma conversa dura", { d: 2, v: -1, m: -2 }, "O jogador baixou a cabeça, mas saiu da conversa ressentido.", "{p} É CHAMADO À CONVERSA DEPOIS DE CRITICAR A DIRETORIA DO {t}"], "mid"],
    ["{p} aparece em todos os jornais por causa de uma campanha publicitária.", ["Aproveitar a fama do jogador", { c: 1, t: 4, v: -2 }, "O clube lucrou com a imagem do craque, e o resto do elenco reclamou de ciúme.", "{p} ESTRELA CAMPANHA E RENDE DINHEIRO AO {t}"], ["Pedir foco nos treinos", { v: 2, t: -2 }, "O foco voltou aos treinos, mas a torcida queria mais festa.", "TÉCNICO DO {t} PEDE FOCO A {p} APÓS ONDA DE PROPAGANDAS"], "mid"],
    ["{p} é visto numa festa na véspera do treino.", ["Multar e afastar", { d: 3, v: -2, m: -2 }, "A diretoria aprovou o rigor, mas o jogador ficou revoltado e o grupo se dividiu.", "{p} É MULTADO E AFASTADO APÓS FESTA NA VÉSPERA DO TREINO"], ["Fazer vista grossa", { v: 3, d: -8 }, "O elenco gostou da tolerância, mas a diretoria anotou o seu nome.", "TÉCNICO DO {t} FAZ VISTA GROSSA PARA FESTA DE {p} E A DIRETORIA ANOTA"], "ind"],
    ["{p} bate boca com o auxiliar no meio do treino.", ["Dar bronca pública", { d: 2, v: -3 }, "A bronca restabeleceu a ordem, mas o clima ficou tenso entre os dois.", "{p} BATE BOCA COM O AUXILIAR E LEVA BRONCA PÚBLICA NO {t}"], ["Resolver na conversa", { v: 2, d: -1 }, "Os dois se abraçaram e o vestiário respirou, mas a diretoria achou o técnico mole.", "{p} E O AUXILIAR SE ABRAÇAM DEPOIS DE DISCUSSÃO NO TREINO DO {t}"], "ind"]
];
// ESCÂNDALOS NO JORNAL: [manchete, subtítulo]. Todos fictícios. A diretoria perde SCD pontos (quase tudo!).
const SC = [
    ["TÉCNICO É FLAGRADO EM FESTA NA MADRUGADA APÓS DERROTA", "Fotos circulam pela cidade e o presidente exige explicações."],
    ["BICHO SUMIU? DIRETORIA ABRE SINDICÂNCIA CONTRA O TÉCNICO", "Cartolas dizem que o dinheiro do elenco não bate com as contas."],
    ["TÉCNICO XINGA O ÁRBITRO NO TÚNEL E É FILMADO", "As imagens passaram no jornal da noite e a federação promete punição."],
    ["REUNIÃO SECRETA COM RIVAL VAZA NA IMPRENSA", "O técnico teria negociado com a concorrência pelas costas do clube."],
    ["ESCALAÇÃO VENDIDA? DENÚNCIA ABALA O CLUBE", "Um ex-diretor diz que o técnico escala quem paga mais. Tudo sem provas."],
    ["TÉCNICO BRIGA COM TORCEDOR NA SAÍDA DO ESTÁDIO", "Vídeo tremido mostra o professor aos gritos. A diretoria está furiosa."]
];
const SCD = 50;                                                                 // quanto o escândalo derruba a diretoria (de 0 a 100)
// ===== CONQUISTAS (ficam salvas no navegador, valem para todas as carreiras) =====
const ACH = [
    ["t1", "🏆 Primeira taça", "Seja campeão pela primeira vez."], ["t3", "🏆 Tricampeão", "Conquiste 3 títulos em uma carreira."], ["t5", "👑 Papa-títulos", "Conquiste 5 títulos em uma carreira."],
    ["peq", "🐜 Davi contra Golias", "Seja campeão com um clube de poder abaixo de 70."], ["sob", "🆙 Elevador", "Conquiste um acesso à Série A."], ["b", "🥇 Rei da Série B", "Seja campeão da Série B."],
    ["p99", "💎 Potência", "Leve o poder do clube a 99."], ["joia", "💠 Joia lapidada", "Tenha um jogador criado na sua base com força 85 ou mais."], ["prom", "🔭 Olheiro de ouro", "Tenha uma promessa real (Romário, Ronaldo...) no elenco."],
    ["gole", "⚽ Goleada", "Vença uma partida por 5 gols de diferença."], ["vira", "🔥 Virada histórica", "Vença depois de estar perdendo por 2 gols ou mais."], ["pen", "🎯 Frio nos pênaltis", "Vença uma decisão por pênaltis."],
    ["esc", "📰 Sobrevivente", "Sobreviva a um escândalo e termine a temporada no cargo."], ["est5", "🏟️ Casa cheia", "Leve o estádio ao nível máximo."], ["lib", "🌎 Libertador", "Seja campeão da Libertadores."], ["cdb", "🥊 Rei da Copa", "Seja campeão da Copa do Brasil."],
    ["des1", "🎯 Desafiante", "Cumpra um desafio."], ["des3", "🧗 Mestre dos desafios", "Cumpra 3 desafios."], ["fim", "📜 Era de ouro", "Chegue ao último ano do jogo."],
    ["wc1", "🌍 Celeiro de craques", "Tenha 3 jogadores do seu clube convocados na mesma Copa do Mundo."], ["wc2", "🌎 Campeão do mundo", "Veja o Brasil ser campeão do mundo com um jogador seu."]
];
// ===== DESAFIOS: começam num clube e numa época específicos, com meta e prazo =====
// tipo: acesso (subir da Série B) | naocair (não ser rebaixado até o prazo) | top (terminar entre os "top" primeiros em "qtd" temporadas) | titulo (ser campeão "qtd" vezes)
const CH = [
    { id: "fig", n: "Tire o Figueirense da Série B", d: "Comece na Série B em 1980 e conquiste o acesso em até 8 temporadas. Invista em obras e contratações!", mode: "nac", dec: 1980, club: "Figueirense", div: "B", tipo: "acesso", prazo: 8 },
    { id: "ame", n: "America de volta à elite", d: "Comece na Série B em 1970 e suba para a Série A em até 6 temporadas.", mode: "nac", dec: 1970, club: "America", div: "B", tipo: "acesso", prazo: 6 },
    { id: "por", n: "Não deixe a Portuguesa cair", d: "Comece na Série A em 1980 e passe 4 temporadas sem ser rebaixado.", mode: "nac", dec: 1980, club: "Portuguesa", div: "A", tipo: "naocair", prazo: 4 },
    { id: "gua", n: "Guarani entre os 10 primeiros", d: "Termine entre os 10 primeiros do Brasileirão em 3 de 4 temporadas.", mode: "nac", dec: 1980, club: "Guarani", div: "A", tipo: "top", top: 10, qtd: 3, prazo: 4 },
    { id: "gre", n: "Grêmio na Libertadores", d: "Termine entre os 4 primeiros em 2 de 5 temporadas e dispute a Libertadores.", mode: "nac", dec: 1970, club: "Grêmio", div: "A", tipo: "top", top: 4, qtd: 2, prazo: 5 },
    { id: "cor", n: "Corinthians: quebre o jejum", d: "Seja campeão brasileiro em até 8 temporadas, começando em 1960.", mode: "nac", dec: 1960, club: "Corinthians", div: "A", tipo: "titulo", qtd: 1, prazo: 8 },
    { id: "ola", n: "Olaria campeão carioca", d: "Comece em 1950 com um time pequeno e seja campeão carioca em até 8 temporadas.", mode: "est", dec: 1950, club: "Olaria", div: "A", tipo: "titulo", qtd: 1, prazo: 8 },
    { id: "ban", n: "Bangu bicampeão", d: "Seja bicampeão carioca em até 10 temporadas, começando em 1980.", mode: "est", dec: 1980, club: "Bangu", div: "A", tipo: "titulo", qtd: 2, prazo: 10 }
];


/* ===== 7. ECONOMIA (estádio e instalações) =================================== */
const CAPS = [15000, 25000, 40000, 60000, 90000];                               // capacidade do estádio por nível
const CAPM = [.85, 1, 1.2, 1.45, 1.75];                                         // multiplicador da bilheteria por nível
const UPC = [4e6, 9e6, 18e6, 35e6];                                             // custo de subir de nível (x inflação)
// INSTALAÇÕES: [chave, nome, descrição, efeito de cada nível]
const FAC = [
    ["est", "Estádio", "Mais lugares, mais bilheteria.", i => CAPS[i].toLocaleString("pt-BR") + " lugares"],
    ["cat", "Categorias de base", "Garotos melhores chegam ao elenco todo ano.", i => ["1 garoto por ano", "1 garoto por ano, melhor", "2 garotos por ano", "2 garotos e chance de joia", "3 garotos e boa chance de joia"][i]],
    ["ct", "Centro de treinamento", "Jogadores evoluem mais e recuperam mais energia.", i => "evolução +" + i * 10 + "% e energia +" + i * 3],
    ["med", "Departamento médico", "Menos lesões e recuperação mais rápida.", i => ["lesões normais", "-2,5% de chance de lesão", "-5% de lesão e cura mais rápida", "-7,5% de lesão e cura mais rápida", "-10% de lesão e cura mais rápida"][i]]
];


/* ===== 8. NARRAÇÃO DA RÁDIO ================================================== */
const BD = ["Aqui é a GS Bebel, a rádio que vibra com você!", "GS Bebel, onde o futebol não para!", "Você está com a GS Bebel, a voz do esporte!"];
// Frases de narração por tipo de lance: g gol, d defesa, t trave, o chute pra fora. {a}=atacante {gk}=goleiro {df}=zagueiro {tn}=time
const NP = {
    g: ["GOOOL! GOLAÇO AÇO AÇO {a} manda pra rede! É do {tn}!", "Pancada de {a}! O goleiro {gk} só olhou! Vai ter pesadelos!", "É gol, é gol, é gol! {a} não perdoa!", "Que beleza de lance! {a} estufa a rede!", "Balançou o véu da noiva! Gol de {a}, meus amigos!", "{a} passa por {df} e bate firme! Gooool do {tn}!", "Entrou! Lá ele, {a} faz a torcida explodir!", "Que golaço, minha gente! {a} coloca onde {gk} não alcança!"],
    d: ["{a} chuta forte... {gk} Como um gato! Que defesa!", "Pancada de {a}! {gk} se estica todo e salva!", "Defesaça de {gk}! Tirou lá da gaveta!", "Bomba de {a}... mas lá está {gk}, o paredão!", "{a} cabeceia, {gk} voa e desvia pra escanteio!", "{gk} encaixa firme, sem susto!"],
    t: ["Na trave! {a} quase abre o placar, a bola beija o poste!", "Trave! O coração do {tn} parou por um instante!", "Bate {a}... poste! Que azar, minha gente!", "A bola explode no travessão! Sorte de {gk}! Que parece ter se borrado"],
    o: ["{a} finaliza... pra fora, tirando tinta do travessão.", "Chutou mal {a}! A bola vai pra arquibancada. Precisa calibrar a chuteira", "{a} pegou de primeira... foi longe, muito longe! Parece até a Gessica chutando, que desastre.", "A bola sobe demais! {a} desperdiça a chance."]
};
const PRE = ["{a} recebe e parte pra cima da zaga...", "Bola rolando no ataque do {tn}... {a} invade a área!", "Cruzamento na área! {a} está no lugar certo...", "{a} ajeita o corpo e prepara o chute!", "Olha o perigo! {a} arranca pela ponta!", "Lançamento longo... {a} domina na entrada da área!"];


/* ===== 9. COLETIVA DE IMPRENSA, 10. COPA DO MUNDO ============================ */
// ============ COLETIVA DE IMPRENSA ============
// Repórteres que aparecem na sala de imprensa (um é sorteado a cada coletiva).
const REP = ["Taylor A mais mais, do Jornal Esporte Carioca", "Dona Nice, da Rádio GS Bebel", "Seu Hélio, do Diário da Bola", "Tino, da TV Pioneira", "Alex, do Jornal Que Alex?"];
// RESPOSTAS: id -> [texto do botão, [efeito na torcida, diretoria, vestiário], manchete].
// Nos textos: {o} = adversário | {t} = seu clube | {p} = jogador citado. Cada pergunta (PQ) escolhe as respostas que combinam com ela.
const RP = {
    assume: ["Assumir a responsabilidade", [-3, 6, 2], "Técnico assume a culpa e conquista a diretoria"],
    paciencia: ["Pedir paciência à torcida", [-4, 3, 2], "Técnico pede calma e a arquibancada responde com vaias"],
    adversario: ["Elogiar o adversário", [-5, 3, 4], "Técnico respeita o {o} e agrada os cartolas"],
    arbitro: ["Culpar o árbitro", [8, -7, 4], "Técnico xinga o apito e a diretoria fecha a cara"],
    reforcos: ["Cobrar reforços", [3, -8, 3], "Técnico cobra reforços e irrita a diretoria"],
    reacao: ["Prometer reação no próximo jogo", [3, 2, -1], "Técnico promete reação e a torcida dá um voto de confiança"],
    sorte: ["Dizer que faltou sorte", [-2, -3, 1], "Técnico culpa a má sorte e a imprensa debocha"],
    goleiro: ["Elogiar o goleiro do {o}", [0, 2, 3], "Técnico reconhece a noite inspirada do goleiro do {o}"],
    chance: ["Dizer que o time criou chances e o gol vem", [2, 1, 3], "Técnico confia no ataque e o elenco agradece"],
    mando: ["Reconhecer a força do {o} jogando em casa", [-1, 3, 1], "Técnico reconhece o caldeirão do {o}"],
    campo: ["Reclamar do gramado e da viagem", [3, -3, 2], "Técnico reclama das condições e o {o} responde"],
    foco: ["Pedir foco no próximo jogo", [1, 3, 2], "Técnico pede foco e vira a página"],
    elogio_elenco: ["Elogiar o elenco", [3, 0, 6], "Técnico blinda o elenco e o vestiário agradece"],
    silencio: ["Nada a dizer", [0, -5, -3], "Técnico fica em silêncio e provoca a diretoria"],
    defende: ["Defender {p}", [0, -2, 7], "Técnico defende {p} com unhas e dentes"],
    critica: ["Criticar a atitude de {p}", [-1, 4, -6], "Técnico detona {p} e o vestiário racha"],
    disciplina: ["Cobrar disciplina do grupo", [0, 4, -2], "Técnico exige disciplina em campo"],
    rodizio: ["Admitir que vai poupar jogadores", [-1, 3, 3], "Técnico admite o rodízio para evitar lesões"],
    calendario: ["Reclamar do calendário", [4, -3, 2], "Técnico reclama do calendário e a federação fecha a cara"],
    fisico: ["Garantir que o físico está em dia", [1, 2, -2], "Técnico garante que o físico não é problema"],
    apoio: ["Dizer que tem total apoio da diretoria", [1, 3, 1], "Técnico diz que tem apoio total e os cartolas ouvem"],
    cobra_dir: ["Cobrar a diretoria publicamente", [4, -9, 2], "Técnico cobra a diretoria em público e o clima azeda"],
    tempo: ["Pedir tempo para trabalhar", [-3, 2, 2], "Técnico pede tempo e a torcida se divide"],
    revanche: ["Prometer revanche", [6, 1, 0], "Técnico promete revanche e a torcida já conta os dias"],
    humildade: ["Pedir humildade e pés no chão", [-1, 4, 3], "Técnico pede os pés no chão e agrada a diretoria"],
    dedica: ["Dedicar o resultado à torcida", [7, 1, 1], "Técnico dedica o resultado à torcida e a arquibancada vai à loucura"],
    prom_titulo: ["Prometer o título", [8, 3, -6], "Técnico promete título e a pressão aumenta, será que consegue?"],
    provoca: ["Provocar o {o}", [9, -4, -5], "Técnico provoca o {o}: Eu sou o melhor, sou pago para isso"],
    respeita: ["Respeitar o {o} e seguir o trabalho", [1, 4, 2], "Técnico respeita o rival e agrada os cartolas"],
    coletivo: ["Elogiar o coletivo", [2, 2, 5], "Técnico diz que o time é mais importante que qualquer craque"],
    craque: ["Elogiar {p}", [3, 0, 3], "Técnico enche {p} de elogios e o craque sorri"],
    protege: ["Pedir que protejam {p} da imprensa", [1, 1, 4], "Técnico blinda {p} e pede respeito"],
    sorteio: ["Dizer que pênalti é loteria", [-1, 0, 2], "Técnico diz que pênalti é loteria e a torcida concorda"],
    treino_pen: ["Revelar que treinaram muito as cobranças", [2, 3, 3], "Técnico revela os treinos de pênalti e ganha pontos"],
    virada_vest: ["Revelar o que disse no vestiário", [3, 2, 3], "Técnico revela a conversa do vestiário que mudou o jogo"],
    carater: ["Elogiar o caráter do grupo", [3, 1, 6], "Técnico elogia o caráter do grupo na virada"],
    acredita: ["Dizer que dá para virar na volta", [3, 2, 2], "Técnico acredita na virada e a torcida embarca"],
    sofrido: ["Dizer que sofrer faz parte do futebol", [1, 1, 2], "Técnico diz que a vitória sofrida vale tanto quanto"],
    planejamento: ["Reconhecer erros de planejamento", [-2, 5, 0], "Técnico reconhece falhas e a diretoria respeita a franqueza"],
    orgulho: ["Dizer que sai de cabeça erguida", [2, 1, 4], "Técnico sai de cabeça erguida e o elenco aplaude"],
    desculpas: ["Pedir desculpas à torcida", [4, 3, 1], "Técnico pede desculpas à torcida e é aplaudido"],
    naovenda: ["Garantir que o craque fica", [4, 2, 2], "Técnico garante: o craque não sai"],
    mercado: ["Dizer que o mercado é com a diretoria", [-1, 3, -2], "Técnico joga a bola para a diretoria no caso do craque"],
    rebaixa_calma: ["Dizer que o time não vai cair", [2, 3, 1], "Técnico garante que o time não cai"],
    um_jogo: ["Dizer que é um jogo de cada vez", [1, 4, 2], "Técnico diz que é um jogo de cada vez e agrada os cartolas"],
    confio: ["Dizer que confia nos titulares", [1, 1, 3], "Técnico confia nos titulares e o banco fica de cara fechada"],
    mexe: ["Admitir que demorou a mexer no time", [-1, 4, 1], "Técnico admite que demorou a mexer no time"],
    apoio_torcida: ["Pedir o apoio da torcida", [4, 0, 1], "Técnico pede apoio e a arquibancada responde"]
};
// PERGUNTAS: cenário -> { q: [textos possíveis], a: [respostas (ids de RP) que combinam com a pergunta] }.
// Nos textos: {t} seu clube | {o} adversário | {p} jogador | {s} placar (seu time primeiro) | {n} gols | {c} competição.
// O código escolhe o cenário certo (derrota em casa, goleada, clássico, expulsão, pênaltis...) e mostra 3 respostas dessa lista.
const PQ = {
    final_w: { q: ["Campeão! O que significa essa conquista para o senhor?", "O {t} é campeão! Qual foi o segredo?"], a: ["elogio_elenco", "dedica", "humildade", "coletivo"] },
    final_l: { q: ["Vice-campeão. Como o senhor explica a derrota na final?", "Perder a final dói demais. O que faltou?"], a: ["assume", "orgulho", "adversario", "arbitro"] },
    semi_w: { q: ["Está na final! O {t} vai até o fim?", "Classificado para a decisão! Qual o recado para o adversário?"], a: ["humildade", "elogio_elenco", "dedica", "prom_titulo"] },
    semi_l: { q: ["Eliminado na semifinal. Foi um erro de planejamento?", "A semifinal escapou. O que o senhor diz à torcida?"], a: ["assume", "planejamento", "arbitro", "adversario"] },
    pens_w: { q: ["Vitória nos pênaltis! Foi sorte ou treino?", "Nos pênaltis o {t} sobreviveu! Como foi viver esse sufoco?"], a: ["treino_pen", "elogio_elenco", "humildade", "sorteio"] },
    pens_l: { q: ["Perder nos pênaltis é cruel. O time treinou as cobranças?", "Eliminado nos pênaltis. O senhor se arrepende de alguma escolha?"], a: ["sorteio", "assume", "elogio_elenco", "orgulho", "silencio"] },
    cup_adv: { q: ["Classificado na {c}! Até onde o time pode ir?", "Passou de fase na {c}. O {t} sonha com o título?"], a: ["humildade", "elogio_elenco", "dedica", "prom_titulo"] },
    cup_out: { q: ["Eliminado da {c}. O que deu errado?", "Adeus à {c}. O calendário pesou?"], a: ["assume", "planejamento", "calendario", "adversario"] },
    cup_l1_w: { q: ["Vitória na ida da {c}. Dá para relaxar na volta?", "Saiu na frente na {c}. O que o senhor espera da volta?"], a: ["humildade", "elogio_elenco", "foco", "coletivo"] },
    cup_l1_l: { q: ["Perdeu a ida da {c}. A classificação ficou complicada?", "Derrota na ida da {c}. Dá para virar?"], a: ["acredita", "assume", "arbitro", "foco"] },
    cup_l1_d: { q: ["Empate na ida da {c}. O que o senhor espera da volta?", "Tudo aberto na {c}. Como o time se prepara para a volta?"], a: ["foco", "acredita", "mando", "humildade"] },
    red: { q: ["A expulsão de {p} mudou o jogo? O que o senhor tem a dizer?", "Com um a menos por causa de {p}, ficou difícil. De quem foi a culpa?"], a: ["defende", "critica", "arbitro", "disciplina"] },
    goleada_l: { q: ["Uma goleada: {s}. O senhor ainda tem condições de seguir no cargo?", "Tomar {n} gols em casa ou fora é demais, professor. Como explicar?"], a: ["assume", "desculpas", "reacao", "reforcos"] },
    goleada_w: { q: ["Goleada! {s} sobre o {o}. É o melhor time do campeonato?", "O {t} fez {n} gols! Já dá para sonhar alto?"], a: ["humildade", "coletivo", "prom_titulo", "provoca"] },
    virada: { q: ["Que virada! O que o senhor disse no vestiário?", "Estava perdendo e virou! De onde veio essa força?"], a: ["virada_vest", "carater", "elogio_elenco", "humildade"] },
    classic_w: { q: ["Venceu o clássico contra o {o}! Algum recado para o rival?", "Clássico ganho! A torcida merece essa alegria?"], a: ["respeita", "provoca", "dedica", "humildade"] },
    classic_l: { q: ["Perder o clássico para o {o} dói mais. Como a torcida deve encarar?", "Derrota no clássico. A rivalidade pesou?"], a: ["revanche", "adversario", "paciencia", "assume"] },
    classic_d: { q: ["Empate no clássico com o {o}. Ficou a sensação de que dava para ganhar?", "Ninguém venceu o clássico. O senhor ficou satisfeito?"], a: ["chance", "respeita", "revanche", "arbitro"] },
    star2: { q: ["{p} marcou {n} gols hoje. É o melhor jogador do campeonato?", "{p} decidiu de novo! Dá para segurar esse craque?"], a: ["craque", "coletivo", "protege", "humildade"] },
    pontaria_l: { q: ["O time criou chances, mas perdeu. Falta um centroavante?", "Tanta finalização e nada de gol. O que está faltando?"], a: ["goleiro", "reforcos", "chance", "sorte"] },
    pontaria_d: { q: ["O time finalizou muito e só empatou. Faltou pontaria?", "Foram muitas chances e um ponto só. O que o senhor achou?"], a: ["goleiro", "chance", "sorte", "foco"] },
    cansaco: { q: ["O elenco parecia cansado. O calendário está pesado?", "Faltou fôlego no fim. O senhor errou na escalação?"], a: ["rodizio", "calendario", "fisico", "elogio_elenco"] },
    loss_home: { q: ["Perder em casa para o {o}, professor... A torcida está revoltada. Como o senhor explica?", "Derrota em casa diante da torcida, {s}. O senhor tem desculpa?"], a: ["assume", "paciencia", "adversario", "arbitro", "reacao", "reforcos"] },
    loss_away: { q: ["Perder fora de casa contra o {o} é ruim, mas acontece. O que faltou?", "Derrota fora de casa por {s}. O time sentiu o peso da viagem?"], a: ["mando", "campo", "assume", "arbitro", "foco", "reforcos"] },
    draw_home: { q: ["Empate em casa com o {o}: dois pontos perdidos ou um ponto ganho?", "Só um ponto em casa contra o {o}. A torcida esperava mais, não?"], a: ["foco", "respeita", "arbitro", "chance"] },
    draw_away: { q: ["Um ponto fora de casa contra o {o}. Está satisfeito?", "Empate na casa do {o}. Foi um bom resultado?"], a: ["respeita", "foco", "chance", "humildade"] },
    draw_0: { q: ["Zero a zero com o {o}. O jogo foi truncado?", "Ninguém balançou a rede hoje. O que faltou?"], a: ["chance", "goleiro", "foco", "respeita"] },
    win_home: { q: ["Grande vitória diante da torcida! O que mudou hoje?", "Vitória em casa por {s}. O elenco merece um prêmio, professor?"], a: ["elogio_elenco", "dedica", "humildade", "prom_titulo"] },
    win_away: { q: ["Vitória fora de casa contra o {o}, que não é fácil. O time amadureceu?", "Ganhou na casa do {o}! Qual foi o segredo?"], a: ["elogio_elenco", "humildade", "coletivo", "respeita"] },
    win_narrow: { q: ["Venceu por {s}. O time sofreu mais do que devia?", "Vitória magra. O senhor ficou preocupado no fim?"], a: ["sofrido", "humildade", "elogio_elenco", "foco"] },
    seq_ruim: { q: ["O time está há três jogos sem vencer e a diretoria já fala em mudança. O senhor está seguro no cargo?", "A fase é ruim, professor. O senhor ainda tem o apoio do grupo?"], a: ["apoio", "tempo", "cobra_dir", "assume"] },
    seq_boa: { q: ["O time vem numa boa sequência. Já dá para sonhar alto?", "Três vitórias seguidas! O senhor está feliz?"], a: ["humildade", "um_jogo", "prom_titulo", "coletivo"] },
    diretoria: { q: ["Há rumores de que a diretoria procura outro técnico. O que o senhor responde?", "A diretoria está insatisfeita com o seu trabalho. O senhor ouviu?"], a: ["apoio", "tempo", "cobra_dir", "assume"] },
    rebaixa: { q: ["O time flerta com o rebaixamento. Dá para escapar?", "A zona de rebaixamento está perto. O senhor está preocupado?"], a: ["rebaixa_calma", "assume", "reforcos", "foco"] },
    titulo: { q: ["O time está brigando lá em cima. Dá para falar em título?", "A liderança está ao alcance. O senhor sonha com a taça?"], a: ["um_jogo", "humildade", "prom_titulo", "coletivo"] },
    lesao: { q: ["Perdeu {p} por lesão durante o jogo. É grave?", "{p} saiu machucado. Isso muda os planos?"], a: ["foco", "rodizio", "reforcos", "elogio_elenco"] },
    mercado: { q: ["Há sondagens pelo seu craque. Ele fica?", "O mercado está agitado e o seu craque é o alvo. O que o senhor diz?"], a: ["naovenda", "mercado", "cobra_dir", "humildade"] },
    semtroca: { q: ["O senhor não fez nenhuma substituição. Por quê?", "Ninguém saiu do time hoje. O banco não serve, professor?"], a: ["confio", "mexe", "elogio_elenco", "foco"] },
    torcida: { q: ["A torcida anda distante do clube. O que o senhor diz aos torcedores?", "As arquibancadas estão vazias. Falta empolgação?"], a: ["desculpas", "paciencia", "reacao", "apoio_torcida"] },
    proximo: { q: ["Qual é a mensagem para o próximo jogo?", "O que o senhor espera do próximo compromisso?"], a: ["foco", "humildade", "reacao", "coletivo"] }
};

// ============ COPA DO MUNDO ============
// Anos de Copa dentro do jogo e países-sede. A rádio GS Bebel transmite os jogos do Brasil (a seleção usa os melhores jogadores do campeonato!).
const WCY = { 1950: "Brasil", 1954: "Suíça", 1958: "Suécia", 1962: "Chile", 1966: "Inglaterra", 1970: "México", 1974: "Alemanha", 1978: "Argentina", 1982: "Espanha", 1986: "México", 1990: "Itália", 1994: "Estados Unidos", 1998: "França" };
// SELEÇÕES adversárias: [nome, cor, [força em 1950, 1960, 1970, 1980, 1990]]. Em cada Copa, 15 são sorteadas. Acrescente seleções à vontade.
const SEL = [
    ["Argentina", "#7DB7E0", [84, 86, 86, 89, 90]], ["Uruguai", "#4A7FB0", [90, 84, 82, 80, 78]], ["Itália", "#2D5BA8", [86, 88, 88, 91, 90]], ["Alemanha", "#DDDDDD", [88, 89, 91, 90, 91]],
    ["Inglaterra", "#F0F0F0", [84, 87, 86, 84, 84]], ["França", "#1E3A8A", [78, 80, 80, 86, 90]], ["Holanda", "#F28C28", [70, 72, 92, 86, 88]], ["Espanha", "#B31B1B", [80, 80, 80, 84, 86]],
    ["Hungria", "#B03A3A", [94, 86, 78, 74, 70]], ["Suécia", "#F2C500", [84, 82, 80, 76, 78]], ["Tchecoslováquia", "#3A6BA8", [82, 86, 78, 78, 76]], ["Iugoslávia", "#2D5BA8", [82, 86, 84, 84, 84]],
    ["Polônia", "#E0E0E0", [66, 70, 86, 84, 80]], ["Escócia", "#0B3D91", [78, 80, 82, 80, 76]], ["Chile", "#B31B1B", [74, 80, 76, 76, 74]], ["México", "#2E7D32", [68, 70, 76, 76, 78]],
    ["Paraguai", "#9B2D20", [72, 72, 72, 74, 78]], ["Peru", "#EEEEEE", [64, 70, 80, 76, 74]], ["Colômbia", "#F2C500", [60, 68, 70, 76, 86]], ["Bélgica", "#B31B1B", [72, 72, 74, 82, 82]],
    ["Dinamarca", "#C1121F", [66, 66, 70, 84, 82]], ["Áustria", "#C1121F", [84, 74, 70, 72, 72]], ["Suíça", "#B31B1B", [76, 74, 72, 70, 72]]
];
// Frases da transmissão. {y} = ano | {h} = sede
const WCT = {
    abre: ["📻 Boa tarde, amigos do esporte! A GS Bebel está no ar, direto da Copa do Mundo de {y}, na {h}!", "📻 É Copa do Mundo, minha gente! {y}, na {h}, e o Brasil vai entrar em campo!", "📻 Atenção, Brasil inteiro! É Copa de {y}, e quem transmite é a rádio que vibra com você!"],
    prorroga: ["Empatado! O árbitro manda o jogo para a prorrogação!", "Vai ter prorrogação, amigos! Haja coração!"],
    penaltis: ["Ninguém desempata! A vaga vai ser decidida nos pênaltis!", "É nos pênaltis que o destino será decidido!"],
    ganha: ["É do Brasil! A torcida explode no rádio e nas ruas!", "Vitória brasileira! Que festa, meus amigos!"],
    perde: ["Que tristeza, amigos... o Brasil não conseguiu hoje.", "Fim de jogo, e o silêncio toma conta das rádios do país."]
};

// ============ PRELEÇÃO DO AUXILIAR (observação do adversário) ============
// Frases da preleção. {o} = adversário | {p} = craque do adversário. O código escolhe pelo estilo do rival e pelo mando de campo.
const PRL = {
    ofensivo: ["O {o} joga no ataque e {p} é a grande arma. Dá para sufocar, mas cuidado com os contra-ataques.", "O {o} gosta de atacar e deixa espaços atrás. {p} é o perigo: marcação forte nele."],
    defensivo: ["O {o} se fecha e joga no contra-ataque. Paciência e bola pelos lados: {p} é a saída deles.", "O {o} joga fechadinho. Vai ser jogo de paciência, e {p} merece atenção."],
    equilibrado: ["O {o} é um time equilibrado, sem pontos fracos claros. {p} costuma decidir os jogos deles.", "Jogo de detalhes contra o {o}. Quem errar menos vence, e {p} merece atenção."],
    forte: ["O {o} é mais forte no papel. Respeito, concentração e aproveitar as chances que surgirem.", "Vai ser duro: o {o} tem elenco superior. Sem inventar demais."],
    fraco: ["O {o} é mais fraco, mas jogo de favorito pede cuidado. Não dá para relaxar.", "Somos favoritos contra o {o}. Faça o gol cedo e o jogo se resolve."],
    casa: ["Jogamos em casa: a torcida empurra, use isso.", "Em casa o time cresce. Vamos impor o ritmo."],
    fora: ["Fora de casa, o time precisa de cabeça fria e boa marcação.", "Jogo fora de casa: sem pressa e sem se expor no começo."]
};
