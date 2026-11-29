const MODULES = [
  {
    "n": 1,
    "title": "Introdução à Biologia",
    "period": "fundamentos",
    "topics": [
      "O que é Biologia e o que estuda?",
      "Características gerais dos seres vivos",
      "Níveis de organização biológica",
      "Ramos e áreas de estudo da Biologia",
      "Método científico e investigação biológica",
      "Hipóteses, experimentos, evidências e teorias científicas"
    ]
  },
  {
    "n": 2,
    "title": "Origem e história da vida",
    "period": "fundamentos",
    "topics": [
      "Hipóteses sobre a origem do Universo e da Terra",
      "Condições da Terra primitiva",
      "Abiogênese e biogênese: contexto histórico",
      "Experimentos de Redi, Spallanzani e Pasteur",
      "Evolução química e hipóteses sobre a origem da vida",
      "Experimento de Miller e Urey e limites de sua interpretação"
    ]
  },
  {
    "n": 3,
    "title": "Química da vida",
    "period": "fundamentos",
    "topics": [
      "Átomos, elementos químicos e ligações",
      "Água: estrutura e propriedades biológicas",
      "Sais minerais e suas funções",
      "Carboidratos",
      "Lipídios",
      "Proteínas, enzimas e ácidos nucleicos"
    ]
  },
  {
    "n": 4,
    "title": "Citologia: estrutura celular",
    "period": "celular",
    "topics": [
      "Teoria celular e história da descoberta das células",
      "Células procariontes e eucariontes",
      "Célula animal e célula vegetal",
      "Membrana plasmática e permeabilidade seletiva",
      "Citoplasma, núcleo e material genético",
      "Organelas celulares e suas funções"
    ]
  },
  {
    "n": 5,
    "title": "Fisiologia celular e metabolismo",
    "period": "celular",
    "topics": [
      "Transporte passivo e ativo",
      "Osmose, difusão e bomba de sódio e potássio",
      "Endocitose e exocitose",
      "ATP e metabolismo energético",
      "Respiração celular aeróbia e anaeróbia",
      "Fermentação e balanço energético"
    ]
  },
  {
    "n": 6,
    "title": "Fotossíntese e obtenção de energia",
    "period": "celular",
    "topics": [
      "Fotossíntese: conceito e importância",
      "Cloroplastos, clorofila e pigmentos",
      "Fase fotoquímica",
      "Ciclo de Calvin",
      "Quimiossíntese",
      "Relação entre fotossíntese, respiração e ciclos da matéria"
    ]
  },
  {
    "n": 7,
    "title": "Divisão celular",
    "period": "genetica",
    "topics": [
      "Ciclo celular",
      "Mitose e suas etapas",
      "Meiose e suas etapas",
      "Crossing-over e variabilidade genética",
      "Alterações cromossômicas",
      "Controle do ciclo celular e diferenciação"
    ]
  },
  {
    "n": 8,
    "title": "Genética clássica",
    "period": "genetica",
    "topics": [
      "Conceitos fundamentais da Genética",
      "Experimentos de Gregor Mendel",
      "Primeira Lei de Mendel",
      "Segunda Lei de Mendel",
      "Heredogramas e probabilidades genéticas",
      "Dominância incompleta, codominância e alelos múltiplos"
    ]
  },
  {
    "n": 9,
    "title": "Genética molecular",
    "period": "genetica",
    "topics": [
      "DNA: estrutura e função",
      "RNA e seus tipos",
      "Replicação do DNA",
      "Transcrição e tradução",
      "Código genético e síntese proteica",
      "Mutações gênicas e regulação da expressão gênica"
    ]
  },
  {
    "n": 10,
    "title": "Genética humana e hereditariedade",
    "period": "genetica",
    "topics": [
      "Cromossomos humanos e cariótipo",
      "Herança autossômica dominante e recessiva",
      "Herança ligada ao sexo",
      "Sistema ABO e fator Rh",
      "Doenças e condições genéticas hereditárias",
      "Aconselhamento genético e limites dos testes genéticos"
    ]
  },
  {
    "n": 11,
    "title": "Biotecnologia e engenharia genética",
    "period": "genetica",
    "topics": [
      "DNA recombinante",
      "Organismos geneticamente modificados",
      "Transgênicos e aplicações agrícolas",
      "Clonagem e células-tronco",
      "Edição genética e CRISPR",
      "Bioética, riscos e aplicações da biotecnologia"
    ]
  },
  {
    "n": 12,
    "title": "Reprodução e desenvolvimento",
    "period": "genetica",
    "topics": [
      "Reprodução sexuada e assexuada",
      "Sistemas reprodutores e formação dos gametas",
      "Gametogênese e fecundação",
      "Desenvolvimento embrionário inicial",
      "Folhetos embrionários e organogênese",
      "Reprodução, desenvolvimento e ciclos de vida"
    ]
  },
  {
    "n": 13,
    "title": "Evolução biológica",
    "period": "evolucao",
    "topics": [
      "Ideias históricas sobre a evolução",
      "Lamarckismo e darwinismo",
      "Seleção natural e seleção sexual",
      "Neodarwinismo e teoria sintética da evolução",
      "Evidências evolutivas e ancestralidade comum",
      "Especiação, isolamento reprodutivo e macroevolução"
    ]
  },
  {
    "n": 14,
    "title": "Origem e diversidade dos seres vivos",
    "period": "evolucao",
    "topics": [
      "Classificação biológica e taxonomia",
      "Nomenclatura binomial e categorias taxonômicas",
      "Sistemática e cladística",
      "Árvores filogenéticas e parentesco evolutivo",
      "Domínios e grandes grupos de organismos",
      "Biodiversidade, extinção e conservação"
    ]
  },
  {
    "n": 15,
    "title": "Vírus, bactérias e arqueas",
    "period": "diversidade",
    "topics": [
      "Características gerais dos vírus",
      "Estrutura viral e ciclos de reprodução",
      "Bactérias: estrutura e metabolismo",
      "Arqueas e sua diversidade",
      "Importância ecológica e econômica dos microrganismos",
      "Vírus, bactérias, doenças e prevenção"
    ]
  },
  {
    "n": 16,
    "title": "Protistas e fungos",
    "period": "diversidade",
    "topics": [
      "Características gerais dos protistas",
      "Protozoários e suas classificações",
      "Algas e sua importância ecológica",
      "Fungos: estrutura e reprodução",
      "Relações ecológicas dos fungos",
      "Importância econômica, ambiental e médica"
    ]
  },
  {
    "n": 17,
    "title": "Botânica: diversidade vegetal",
    "period": "botanica",
    "topics": [
      "Origem e evolução das plantas",
      "Briófitas",
      "Pteridófitas",
      "Gimnospermas",
      "Angiospermas",
      "Comparação dos grupos vegetais e ciclos reprodutivos"
    ]
  },
  {
    "n": 18,
    "title": "Botânica: anatomia e fisiologia",
    "period": "botanica",
    "topics": [
      "Raiz, caule e folha",
      "Tecidos vegetais",
      "Transporte de seiva bruta e elaborada",
      "Transpiração e estômatos",
      "Hormônios vegetais e crescimento",
      "Fotoperiodismo, tropismos e movimentos vegetais"
    ]
  },
  {
    "n": 19,
    "title": "Zoologia: diversidade animal",
    "period": "zoologia",
    "topics": [
      "Origem e características gerais dos animais",
      "Poríferos e cnidários",
      "Platelmintos, nematódeos e anelídeos",
      "Moluscos e artrópodes",
      "Equinodermos",
      "Cordados e características dos vertebrados"
    ]
  },
  {
    "n": 20,
    "title": "Zoologia: anatomia comparada",
    "period": "zoologia",
    "topics": [
      "Sistemas de sustentação e locomoção",
      "Sistemas digestórios e estratégias alimentares",
      "Respiração e trocas gasosas",
      "Circulação e transporte de substâncias",
      "Excreção e osmorregulação",
      "Reprodução, desenvolvimento e adaptações animais"
    ]
  },
  {
    "n": 21,
    "title": "Anatomia e fisiologia humana I",
    "period": "fisiologia",
    "topics": [
      "Organização do corpo humano e tecidos",
      "Sistema digestório e nutrição",
      "Sistema respiratório",
      "Sistema cardiovascular",
      "Sangue e sistema linfático",
      "Sistema urinário e equilíbrio interno"
    ]
  },
  {
    "n": 22,
    "title": "Anatomia e fisiologia humana II",
    "period": "fisiologia",
    "topics": [
      "Sistema nervoso e impulsos nervosos",
      "Órgãos dos sentidos",
      "Sistema endócrino e hormônios",
      "Sistema locomotor: ossos e músculos",
      "Sistema imunológico e defesas do organismo",
      "Sistema reprodutor e regulação hormonal"
    ]
  },
  {
    "n": 23,
    "title": "Ecologia e dinâmica dos ecossistemas",
    "period": "ecologia",
    "topics": [
      "Conceitos fundamentais de Ecologia",
      "Cadeias, teias alimentares e níveis tróficos",
      "Fluxo de energia e produtividade ecológica",
      "Relações ecológicas intraespecíficas e interespecíficas",
      "Ciclos biogeoquímicos: água, carbono, nitrogênio, oxigênio e fósforo",
      "Dinâmica de populações, comunidades e sucessão ecológica"
    ]
  },
  {
    "n": 24,
    "title": "Biomas, ambiente e saúde",
    "period": "ecologia",
    "topics": [
      "Biomas brasileiros e suas características",
      "Biomas mundiais e distribuição da biodiversidade",
      "Impactos ambientais, poluição e mudanças climáticas",
      "Conservação, sustentabilidade e restauração ecológica",
      "Saúde coletiva, saneamento, epidemiologia e doenças infecciosas",
      "Bioética, biologia aplicada e desafios científicos contemporâneos"
    ]
  }
];
