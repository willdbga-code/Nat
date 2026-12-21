window.FITLAB_DATA = {
  client: {
    name: "Natalia Newton",
    experience: "2+ anos de treino regular",
    level: "Intermediária / Avançada",
    goal: "Hipertrofia volumosa de glúteos com ênfase no ventre alto do glúteo máximo e glúteo mínimo",
    frequency: "3x / semana (Seg · Qua · Sex)",
    recoveryWindow: "48h a 72h entre sessões"
  },

  phases: [
    {
      id: "base",
      label: "Sem. 1–3 · Base",
      title: "Fase 1 — Acumulação Base (Semanas 1 a 3)",
      desc: "3 séries cirúrgicas por exercício (34 séries/sem). Máxima tensão mecânica por série, conexão mente-músculo no ventre alto e controle pélvico.",
      rirCompound: "RIR 2",
      rirIsolation: "RIR 1",
      bonusSets: {}
    },
    {
      id: "overload",
      label: "Sem. 4–6 · Sobrecarga",
      title: "Fase 2 — Sobrecarga Progressiva (Semanas 4 a 6)",
      desc: "Adição seletiva de +1 série (4 séries) apenas em A1 (Hip Thrust), B1 (Stiff Unilateral) e B3 (Abdução Pura no Cabo) — 37 séries/sem.",
      rirCompound: "RIR 1",
      rirIsolation: "RIR 0–1",
      bonusSets: { A1: 1, B1: 1, B3: 1 }
    },
    {
      id: "peak",
      label: "Sem. 7–9 · Pico Volumoso",
      title: "Fase 3 — Pico de Volume Controlado (Semanas 7 a 9)",
      desc: "Pico para aluna avançada (>2 anos): +1 série também em A3 (Diagonal Cabo), C1 (Hip Thrust) e C4 (Abdutora Neutra) — 40 séries/sem.",
      rirCompound: "RIR 0–1",
      rirIsolation: "RIR 0",
      bonusSets: { A1: 1, B1: 1, B3: 1, A3: 1, C1: 1, C4: 1 }
    },
    {
      id: "deload",
      label: "Sem. 10 · Deload",
      title: "Fase 4 — Deload & Supercompensação (Semana 10)",
      desc: "Redução de ~40–50% do volume mantendo a mesma carga com RIR 3–4 para dissipar fadiga neural e consolidar ganhos volumosos.",
      rirCompound: "RIR 3–4",
      rirIsolation: "RIR 3",
      deloadFactor: 0.65,
      bonusSets: {}
    }
  ],

  exercises: {
    hip_thrust_band: {
      id: "hip_thrust_band",
      name: "Elevação Pélvica com Barra + Mini-Band",
      en: "Barbell Hip Thrust with Isometric Abduction (~30°)",
      img: "assets/imagens/01_elevacao_pelvica_barra.jpg",
      tags: [
        { label: "Volume Global GMax", type: "brand" },
        { label: "Ventre Alto", type: "bronze" },
        { label: "Pico em Encurtamento", type: "" }
      ],
      cue: "Empurre os joelhos levemente contra a mini-band (~30° de abdução), queixo recolhido e pausa isométrica forte de 1s no topo sem arquear a lombar.",
      setup: "Apoie a borda inferior das escápulas em banco firme (35–45 cm). Pés ligeiramente mais abertos que os ombros, pontas rodadas ~15° para fora. Mini-band firme logo acima ou abaixo dos joelhos.",
      execution: [
        "Posicione a barra acolchoada sobre a dobra do quadril e estabilize o core.",
        "Empurre o chão pelos calcanhares e meio do pé até coxas e tronco ficarem paralelos ao solo (canelas verticais a 90°).",
        "Realize leve retroversão pélvica no topo mantendo o olhar fixo à frente (queixo recolhido).",
        "Segure 1 segundo em contração máxima empurrando os joelhos contra a faixa e desça controlado em 2 segundos."
      ],
      mistakes: [
        "Hiperextender a lombar jogando a cabeça para trás.",
        "Pés muito afastados (rouba para isquiotibiais) ou muito próximos (rouba para quadríceps)."
      ],
      science: "Kassiano et al. (2024) comprovaram +9,3% vs +6,0% na espessura do glúteo máximo ao adicionar Hip Thrust. Kang et al. (2016) e Choi et al. (2014) demonstraram que abdução isométrica (~30° / mini-band) aumenta ativação de GMax e reduz compensação lombar."
    },

    bulgarian_split: {
      id: "bulgarian_split",
      name: "Agachamento Búlgaro com Tronco Inclinado",
      en: "Glute-Biased Bulgarian Split Squat (RFESS)",
      img: "assets/imagens/02_agachamento_bulgaro_gluteo.jpg",
      tags: [
        { label: "GMax Alongado", type: "brand" },
        { label: "Glúteo Mínimo Post.", type: "teal" },
        { label: "Tier 1 Força", type: "" }
      ],
      cue: "Tronco inclinado ~30° à frente, canela da frente quase vertical no fundo e descida controlada de 3s levando o quadril para trás e para baixo.",
      setup: "Apoie o peito do pé traseiro no banco e dê um passo à frente amplo o suficiente para manter a canela frontal quase vertical na base do movimento. Segure halteres (ou 1 haltere pesado contralateral com apoio de mão).",
      execution: [
        "Incline o tronco ~30° à frente preservando a coluna neutra.",
        "Desça em 3 segundos projetando o quadril diagonalmente para trás e para baixo até sentir alongamento profundo no glúteo.",
        "Mantenha o joelho da frente rigorosamente alinhado com a ponta do pé (sem valgo).",
        "Suba empurrando o chão pelo pé inteiro sem travar totalmente o joelho no topo."
      ],
      mistakes: [
        "Manter o tronco vertical demais (desloca o estímulo para o quadríceps).",
        "Deixar o joelho frontal colapsar para dentro na subida."
      ],
      science: "Collings et al. (2023) ranquearam o Split Squat carregado como Tier 1 em força real de GMax (495–688 N). McCurdy et al. (2021) mostraram que o pico de recrutamento ocorre no fundo (posição alongada), complementando perfeitamente o Hip Thrust."
    },

    single_leg_rdl: {
      id: "single_leg_rdl",
      name: "Stiff Unilateral com Haltere Contralateral",
      en: "Contralateral Loaded Single-Leg Romanian Deadlift (Supported)",
      img: "assets/imagens/03_stiff_unilateral_contralateral.jpg",
      tags: [
        { label: "#1 Glúteo Mínimo", type: "teal" },
        { label: "GMax Alongado", type: "brand" },
        { label: "267–389 N Tier 1", type: "bronze" }
      ],
      cue: "Segure o haltere na MÃO CONTRALATERAL (oposta à perna de apoio) e toque levemente um pilar com a outra mão para carregar peso real sem perder o nível da pelve.",
      setup: "Fique apoiada na perna de trabalho com leve flexão fixa do joelho (~15–20°). Segure o haltere pesado na mão oposta à perna de apoio e encoste levemente a mão do mesmo lado da perna em um rack/parede para estabilidade.",
      execution: [
        "Inicie projetando o quadril para trás (hip hinge) por 3 segundos com a coluna neutra.",
        "Desça o haltere rente à canela da perna de apoio enquanto a perna livre estende atrás em linha com o tronco.",
        "Mantenha as duas cristas ilíacas rigorosamente paralelas ao chão (não abra o quadril lateralmente!).",
        "Pause 1s no alongamento máximo e suba contraindo o glúteo para trazer o quadril à frente."
      ],
      mistakes: [
        "Abrir/rodar o quadril do lado sem apoio para cima (elimina o torque sobre o glúteo mínimo).",
        "Tentar equilibrar sem apoio leve de mão e acabar usando carga leve demais para hipertrofia."
      ],
      science: "Collings et al. (2023, MSSE) demonstraram via modelagem neuromusculoesquelética que o Single-Leg RDL carregado é Tier 1 tanto para Glúteo Mínimo (267–389 N) quanto para Glúteo Máximo (500–655 N), com pico de força em comprimento máximo de fibra."
    },

    cable_diagonal: {
      id: "cable_diagonal",
      name: "Abdução-Extensão Diagonal no Cabo (30°–45°)",
      en: "Standing Cable Diagonal Kickback (Abduction + External Rotation)",
      img: "assets/imagens/04_abducao_extensao_diagonal_cabo.jpg",
      tags: [
        { label: "Campeão Ventre Alto", type: "brand" },
        { label: "Mínimo Anterior", type: "teal" },
        { label: "+10% CSA Proximal", type: "bronze" }
      ],
      cue: "Chute na diagonal a 30°–45° para trás e para fora com a ponta do pé levemente rodada para fora — alinhado exatamente às fibras superiores do glúteo máximo.",
      setup: "Polia baixa com tornozeleira na perna de trabalho. Fique de frente para a torre segurando a estrutura com as duas mãos, tronco inclinado ~25–30° à frente e abdômen firme.",
      execution: [
        "Inicie com o pé levemente à frente e cruzado próximo à linha média para pré-alongar o ventre alto.",
        "Estenda e abduza a perna simultaneamente em um ângulo diagonal de 30° a 45° para trás e para fora, com leve rotação externa do pé.",
        "Segure 1 segundo no pico de contração sentindo o quadrante superior externo do glúteo.",
        "Retorne em 2 segundos controlados sem deixar as placas baterem."
      ],
      mistakes: [
        "Arquear a lombar tentando subir a perna alto demais (a extensão pura do quadril é curta: ~20–30°).",
        "Chutar reto para trás sem o componente diagonal de abdução."
      ],
      science: "Attarieh & Nunes (2026, JSCR) provaram via RM que a abdução no cabo gera hipertrofia proximal-dominante (+10% CSA no ventre alto do GMax). Semciw et al. (EMG fine-wire) mostraram que abdução-extensão resistida é o exercício líder para fibras anteriores do Glúteo Mínimo (>50% MVIC)."
    },

    abductor_machine: {
      id: "abductor_machine",
      name: "Cadeira Abdutora (Inclinada no Dia A / Neutra no Dia C)",
      en: "Seated Hip Abduction Machine — Forward Hinge & Upright",
      img: "assets/imagens/05_cadeira_abdutora_inclinada.jpg",
      tags: [
        { label: "Ventre Alto GMax", type: "brand" },
        { label: "Glúteo Mínimo/Médio", type: "teal" },
        { label: "Melhor Razão : TFL", type: "bronze" }
      ],
      cue: "Apoios sempre na face externa das coxas. No Dia A incline o tronco ~30–40° à frente (ventre alto); no Dia C mantenha costas apoiadas (mínimo/médio).",
      setup: "Ajuste a amplitude inicial fechada com os apoios posicionados firmemente na face externa das coxas/joelhos. No Dia A incline o tronco reto à frente segurando a estrutura; no Dia C mantenha o tronco ereto no encosto.",
      execution: [
        "Empurre os apoios para fora até a abertura máxima sem tirar o quadril do assento.",
        "Segure 1 segundo completo no pico de abertura esmagando a região superior lateral dos glúteos.",
        "Retorne lentamente por 2 segundos até sentir alongar, sem deixar a carga descansar.",
        "Na última série do Dia A, após a falha completa, execute 5 parciais curtas na metade mais aberta."
      ],
      mistakes: [
        "Balançar o tronco para frente e para trás usando impulso.",
        "Arredondar a lombar ao inclinar à frente (a inclinação vem do quadril, mantendo a coluna reta)."
      ],
      science: "de Almeida Paz et al. (2022) comprovaram que a Cadeira Abdutora possui a melhor razão de ativação Glúteo : TFL, minimizando o tensor da fáscia lata. A flexão de quadril (tronco inclinado) aumenta o braço de momento abdutor das fibras superiores do glúteo máximo."
    },

    back_ext_45: {
      id: "back_ext_45",
      name: "Extensão de Quadril no Banco 45° (Foco Glúteo)",
      en: "45° Glute-Biased Roman Chair Hip Extension",
      img: "assets/imagens/06_banco_45_foco_gluteo.jpg",
      tags: [
        { label: "Volume Global GMax", type: "brand" },
        { label: "Ventre Alto", type: "bronze" },
        { label: "Tensão Contínua", type: "" }
      ],
      cue: "Apoio baixo abaixo da dobra do quadril, pés abertos 30°–45° e parte superior das costas levemente arredondada (queixo no peito) para desligar a lombar.",
      setup: "Regule o apoio de coxa abaixo da dobra do quadril. Gire as pontas dos pés 30°–45° para fora (rotação externa). Abrace uma anilha contra o peito ou segure halteres.",
      execution: [
        "Arredonde levemente a coluna torácica (queixo próximo ao peito) e mantenha essa postura durante toda a série.",
        "Desça flexionando apenas o quadril até o alongamento completo.",
        "Suba contraindo fortemente os glúteos (pense em empurrar a pelve contra o apoio) até o corpo formar uma linha reta.",
        "Segure 1 segundo no topo sem hiperextender a lombar e desça controlado em 2 segundos."
      ],
      mistakes: [
        "Estufar o peito e arquear as costas na subida (transforma o exercício em treino de eretores da espinha).",
        "Deixar o apoio alto demais sobre a barriga/crista ilíaca, bloqueando a flexão do quadril."
      ],
      science: "Andersen et al. (2021, JSSM) demonstraram que o Banco 45° gera altíssima ativação do glúteo máximo, especialmente na fase superior da extensão, sendo superior à extensão sentada em máquina."
    },

    cable_abduction: {
      id: "cable_abduction",
      name: "Abdução Pura no Cabo (Cruzando a Linha Média)",
      en: "Standing Pure Cable Hip Abduction — Cross-Midline Stretch",
      img: "assets/imagens/07_abducao_pura_cabo.jpg",
      tags: [
        { label: "Glúteo Mínimo", type: "teal" },
        { label: "Ventre Alto GMax", type: "brand" },
        { label: "Alongamento Lateral", type: "" }
      ],
      cue: "De lado para a polia, cruze a perna levemente à frente da linha média no início (alongamento) e abduza até ~35°–40° com pé neutro/leve rotação interna e tronco imóvel.",
      setup: "Fique lateralmente à polia baixa com o pé de apoio (interno) sobre um step baixo. Prenda a tornozeleira no pé externo e segure a estrutura da polia mantendo o tronco 100% ereto.",
      execution: [
        "Permita que o cabo puxe a perna de trabalho suavemente à frente cruzando a linha média (adução controlada = estiramento máximo do glúteo mínimo e ventre alto).",
        "Abduza a perna estendida lateralmente até cerca de 35°–40° mantendo o pé neutro ou em levíssima rotação interna.",
        "Segure 1 segundo no topo com o tronco completamente parado (zero inclinação lateral).",
        "Retorne em 2 segundos e pause 1s no alongamento antes da próxima repetição."
      ],
      mistakes: [
        "Inclinar o tronco para o lado oposto para levantar a perna mais alto.",
        "Girar a ponta do pé fortemente para fora (aumenta ativação indesejada do TFL)."
      ],
      science: "Attarieh & Nunes (2026) mostraram +10% CSA proximal no GMax e +4% em GMed+GMin com abdução no cabo. Lee et al. (2013) demonstraram que a posição neutra / rotação interna leve maximiza a razão Glúteo : TFL na abdução frontal."
    },

    single_leg_bridge: {
      id: "single_leg_bridge",
      name: "Elevação Pélvica Unilateral (Joelho 120°–135°)",
      en: "Single-Leg Glute Bridge / Hip Thrust (120–135° Knee Flexion)",
      img: "assets/imagens/08_elevacao_pelvica_unilateral.jpg",
      tags: [
        { label: "Mínimo Posterior ~49%", type: "teal" },
        { label: "Tier 1 GMax", type: "brand" },
        { label: "Zero Câimbra Posterior", type: "" }
      ],
      cue: "Aproxime o pé de apoio do glúteo (~120°–135° de flexão de joelho) e mantenha as duas cristas ilíacas rigorosamente niveladas na subida.",
      setup: "Costas apoiadas em banco baixo ou colchonete firme. Puxe o pé de apoio para mais perto do glúteo (flexão de joelho entre 120° e 135°). Apoie um haltere sobre o quadril da perna de trabalho e mantenha a outra perna flexionada no ar.",
      execution: [
        "Empurre o chão pelo pé de apoio elevando o quadril até extensão completa.",
        "Impeça que o lado sem apoio caia ou gire para baixo — essa estabilização dispara o glúteo mínimo posterior.",
        "Segure 1 segundo contraindo forte no topo e desça controlado em 2 segundos."
      ],
      mistakes: [
        "Deixar o quadril cair de lado (sinal de Trendelenburg).",
        "Posicionar o pé longe demais (~90° ou menos), o que transfere a carga para os isquiotibiais."
      ],
      science: "Lehecka et al. (2017) provaram que flexionar o joelho a 135° derruba o recrutamento dos isquiotibiais de 75% para 23% MVIC mantendo alta ativação glútea. Semciw et al. (fine-wire) registraram ~49% MVIC nas fibras posteriores do Glúteo Mínimo, e Collings (2023) ranqueou como Tier 1 de GMax (505–640 N)."
    }
  },

  workouts: {
    A: {
      id: "A",
      name: "Treino A · Segunda",
      short: "Encurtamento + Ventre Alto",
      subtitle: "Foco em sobrecarga pesada em extensão total (encurtamento) + ataque direto ao ventre alto do glúteo máximo.",
      duration: "50 min",
      items: [
        { code: "A1", exId: "hip_thrust_band", baseSets: 3, reps: "6–10", rir: "1–2", tempo: "1-1-2-0", rest: "2m30–3m", restSec: 150, note: "Com Mini-Band firme (~30° abdução isométrica)" },
        { code: "A2", exId: "bulgarian_split", baseSets: 3, reps: "8–10/lado", rir: "1–2", tempo: "3-0-1-0", rest: "2m–2m30", restSec: 120, note: "Tronco inclinado ~30° + canela frontal vertical" },
        { code: "A3", exId: "cable_diagonal", baseSets: 3, reps: "12–15/lado", rir: "0–1", tempo: "1-1-2-0", rest: "1m–1m30", restSec: 75, note: "Ângulo diagonal 30°–45° + leve rotação externa" },
        { code: "A4", exId: "abductor_machine", baseSets: 3, reps: "12–15 (+5p)", rir: "0", tempo: "1-1-2-0", rest: "1m–1m30", restSec: 75, note: "Tronco inclinado à frente ~35° + 5 parciais na última série" }
      ]
    },
    B: {
      id: "B",
      name: "Treino B · Quarta",
      short: "Alongamento + Glúteo Mínimo",
      subtitle: "Foco em tensão mecânica em comprimento máximo da fibra e recrutamento profundo das fibras anteriores e posteriores do glúteo mínimo.",
      duration: "45–50 min",
      items: [
        { code: "B1", exId: "single_leg_rdl", baseSets: 3, reps: "8–10/lado", rir: "1–2", tempo: "3-1-1-0", rest: "2m", restSec: 120, note: "Haltere na mão CONTRALATERAL + apoio leve de mão" },
        { code: "B2", exId: "back_ext_45", baseSets: 3, reps: "10–12", rir: "1", tempo: "1-1-2-0", rest: "2m", restSec: 120, note: "Pés abertos 45° + torácica levemente arredondada" },
        { code: "B3", exId: "cable_abduction", baseSets: 3, reps: "12–15/lado", rir: "0–1", tempo: "1-1-2-1", rest: "1m–1m30", restSec: 75, note: "Cruzar linha média no início + pé neutro/leve rot. interna" },
        { code: "B4", exId: "single_leg_bridge", baseSets: 2, reps: "10–12/lado", rir: "0–1", tempo: "1-1-2-0", rest: "1m30", restSec: 90, note: "Joelho flexionado ~120°–135° + pelve nivelada" }
      ]
    },
    C: {
      id: "C",
      name: "Treino C · Sexta",
      short: "Volume 3D + Projeção",
      subtitle: "Consolidação de volume semanal em faixas hipertróficas (10–20 reps) com foco em projeção superior e densidade lateral.",
      duration: "45–50 min",
      items: [
        { code: "C1", exId: "hip_thrust_band", baseSets: 3, reps: "10–12", rir: "1", tempo: "1-1-2-0", rest: "2m30", restSec: 150, note: "Sem mini-band (foco em progressão pura de carga)" },
        { code: "C2", exId: "bulgarian_split", baseSets: 2, reps: "10–12/lado", rir: "1–2", tempo: "3-0-1-0", rest: "2m", restSec: 120, note: "Controle excêntrico rigoroso + amplitude total" },
        { code: "C3", exId: "cable_diagonal", baseSets: 3, reps: "12–15/lado", rir: "0–1", tempo: "1-1-2-0", rest: "1m–1m30", restSec: 75, note: "Pausa de 1s no pico do ventre alto" },
        { code: "C4", exId: "abductor_machine", baseSets: 3, reps: "15–20", rir: "0", tempo: "1-1-2-0", rest: "1m–1m30", restSec: 75, note: "Tronco ERETO/NEUTRO no encosto (foco Glúteo Mínimo/Médio)" }
      ]
    }
  },

  evidence: [
    { study: "Attarieh, Nunes et al. (2026, JSCR)", origin: "Estudos CSV", finding: "RM 10 sem: Extensão de quadril = +9% GMax distal-dominante (distal +14%, proximal +5%) e apenas +2% GMed+GMin. Abdução no cabo = +10% proximal (ventre alto!) e +4% GMed+GMin.", role: "Base do duplo vetor: extensão pesada + abdução no cabo." },
    { study: "Kassiano et al. (2024, IJSC)", origin: "Estudos PDF", finding: "Adicionar Hip Thrust a Leg Press 45° + Stiff elevou hipertrofia do GMax de +6,0% para +9,3% (+55% ganho relativo).", role: "Combinação obrigatória de pico em alongamento + encurtamento." },
    { study: "Plotkin et al. (2023, Front. Physiol.)", origin: "Estudos PDF", finding: "Agachamento e Hip Thrust geram hipertrofia similar no GMax, mas Hip Thrust é mais glúteo-específico. Nenhum dos dois cresceu GMed+GMin.", role: "Prova necessidade de trabalho direto para glúteo mínimo." },
    { study: "Collings et al. (2023, MSSE)", origin: "Estudos CSV", finding: "Força muscular real (Newtons): Single-Leg RDL carregado é Tier 1 para Glúteo Mínimo (267–389 N) e GMax (500–655 N).", role: "Pilar B1: Stiff Unilateral Contralateral com carga progressiva." },
    { study: "Semciw & Ganderton (EMG Fine-Wire)", origin: "Pesquisa", finding: "Glúteo mínimo tem 2 segmentos independentes: anterior (>50% MVIC em abdução-extensão) e posterior (~49% MVIC na ponte unilateral).", role: "Cobertura completa: Cabo Diagonal + Ponte Unilateral + Hip Hitch." },
    { study: "de Almeida Paz et al. (2022) & Lee et al. (2013)", origin: "Estudos CSV", finding: "Cadeira Abdutora tem melhor razão Glúteo:TFL; rotação neutra/interna leve na abdução frontal reduz compensação de TFL.", role: "Seleção de A4/C4 e ajuste de pé em B3." },
    { study: "McCurdy et al. (2021) & Lehecka et al. (2017)", origin: "Estudos CSV", finding: "Búlgaro tem pico na base (alongado) e Hip Thrust no topo (encurtado). Joelho a 135° na ponte unilateral reduz isquiotibiais de 75% para 23%.", role: "Sinergia A1+A2 e ajuste técnico do B4." },
    { study: "Park et al. (2026, Medicina) & Williams (2021)", origin: "Estudos PDF", finding: "Agachamento tradicional modula mais quadríceps/eretores do que GMax; Hip Thrust gera ativação superior de GMax em cargas altas.", role: "Prioridade para movimentos dominantes de quadril e unilaterais." }
  ],

  faqs: [
    {
      q: "Por que começar com 3 séries por exercício em vez de 4 se a Natalia já treina há mais de 2 anos?",
      a: "Porque o estímulo hipertrófico segue uma curva de retornos decrescentes por sessão, enquanto a fadiga local e o dano muscular crescem de forma acelerada. Em uma frequência de 3x/semana (4 exercícios/dia), 3 séries já entregam 34 séries semanais de altíssima qualidade mecânica (19 de extensão + 15 de ventre alto/mínimo) com recuperação plena em 48h. Fazer 4 séries fixas em tudo saltaria para 48 séries/semana (16 por sessão), gerando 'junk volume', queda de carga nas últimas séries e piora na progressão. Para o nível da Natalia (>2 anos), a 4ª série é usada estrategicamente apenas em exercícios prioritários nas Semanas 4–9 (37 a 40 séries/semana), antes do deload."
    },
    {
      q: "Como a Natalia deve progredir carga ao longo das 10 semanas?",
      a: "Pela regra de Dupla Progressão: quando completar o teto da faixa de repetições em todas as séries válidas dentro do RIR-alvo (por exemplo, 3x10 no Hip Thrust com RIR 1–2, ou 3x15 no Cabo Diagonal com RIR 0–1), aumente a carga em +2,5% a +5% (ou +1 placa no cabo/máquina) na sessão seguinte e volte ao piso da faixa."
    },
    {
      q: "Por que o Stiff Unilateral precisa ser feito com o haltere na mão contralateral e apoio leve?",
      a: "Segurar a carga na mão oposta à perna de apoio cria um braço de momento frontal que tenta derrubar a pelve para o lado livre. Para manter as cristas ilíacas niveladas, o glúteo mínimo e o médio precisam gerar altíssima força (267–389 N segundo Collings et al., 2023). O apoio leve da mão livre em um rack elimina o fator 'desequilíbrio' e permite que a Natalia coloque carga pesada real de hipertrofia."
    },
    {
      q: "Qual a diferença entre a Cadeira Abdutora no Dia A (inclinada) e no Dia C (ereta)?",
      a: "Ao inclinar o tronco reto à frente (~30°–40° de flexão de quadril), o braço de momento abdutor das fibras superiores/proximais do glúteo máximo aumenta, direcionando o estímulo para o ventre alto. Já com o tronco ereto/neutro no encosto (Dia C), a linha de tração favorece mais diretamente o glúteo mínimo e o glúteo médio, mantendo baixíssima ativação do TFL."
    },
    {
      q: "Posso encaixar treinos de superiores, quadríceps e posteriores nesta rotina?",
      a: "Sim! Como cada sessão glútea tem apenas 11 a 12 séries enxutas (45–50 min), a Natalia pode treinar superiores na Terça e Quinta (ou Sábado) e adicionar 2 exercícios de quadríceps/posteriores com volume moderado (ex.: Cadeira Extensora + Mesa Flexora) no final de dois dias sem prejudicar a recuperação dos glúteos."
    }
  ]
};
