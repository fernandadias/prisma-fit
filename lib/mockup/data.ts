export type Aluno = {
  id: string;
  nome: string;
  avatarSeed: number;
  objetivo: string;
  pacote: "treino" | "treino-nutri" | "treino-psi" | "full";
  pacoteLabel: string;
  fase: string;
  inicio: string;
  proximoCheckin: string;
  status: "em-dia" | "pendente" | "atrasado";
  peso: number;
  pesoInicial: number;
  fichaAtiva: string;
};

export const alunos: Aluno[] = [
  {
    id: "mari",
    nome: "Mariana Lopes",
    avatarSeed: 12,
    objetivo: "Cutting · primeira competição",
    pacote: "full",
    pacoteLabel: "Full (treino + nutri + psi)",
    fase: "Cutting · semana 6 de 12",
    inicio: "jan/2026",
    proximoCheckin: "dom 19/04",
    status: "em-dia",
    peso: 59.8,
    pesoInicial: 64.2,
    fichaAtiva: "Upper/Lower · 5x/sem",
  },
  {
    id: "lu",
    nome: "Luana Correia",
    avatarSeed: 47,
    objetivo: "Hipertrofia · glúteo/posterior",
    pacote: "treino-nutri",
    pacoteLabel: "Treino + Nutri",
    fase: "Bulking leve · semana 3",
    inicio: "mar/2026",
    proximoCheckin: "qua 22/04",
    status: "em-dia",
    peso: 62.4,
    pesoInicial: 61.1,
    fichaAtiva: "Push/Pull/Legs · 4x/sem",
  },
  {
    id: "pri",
    nome: "Priscila Duarte",
    avatarSeed: 31,
    objetivo: "Recomposição + força",
    pacote: "treino",
    pacoteLabel: "Treino",
    fase: "Base · semana 2",
    inicio: "abr/2026",
    proximoCheckin: "sex 17/04",
    status: "pendente",
    peso: 68.0,
    pesoInicial: 68.0,
    fichaAtiva: "Full body · 3x/sem",
  },
  {
    id: "cami",
    nome: "Camila Rocha",
    avatarSeed: 8,
    objetivo: "Peaking · pré-contest 8 sem",
    pacote: "full",
    pacoteLabel: "Full",
    fase: "Peaking · semana 2 de 4",
    inicio: "ago/2025",
    proximoCheckin: "seg 14/04",
    status: "atrasado",
    peso: 54.1,
    pesoInicial: 60.8,
    fichaAtiva: "Upper/Lower · 6x/sem",
  },
  {
    id: "rafa",
    nome: "Rafaela Moretti",
    avatarSeed: 24,
    objetivo: "Retomada pós-parto",
    pacote: "treino-psi",
    pacoteLabel: "Treino + Psi",
    fase: "Readaptação · semana 4",
    inicio: "fev/2026",
    proximoCheckin: "ter 21/04",
    status: "em-dia",
    peso: 65.2,
    pesoInicial: 69.5,
    fichaAtiva: "Full body · 3x/sem",
  },
  {
    id: "sofia",
    nome: "Sofia Almeida",
    avatarSeed: 19,
    objetivo: "Iniciante · aprender técnica",
    pacote: "treino",
    pacoteLabel: "Treino",
    fase: "Onboarding · semana 1",
    inicio: "abr/2026",
    proximoCheckin: "qua 22/04",
    status: "em-dia",
    peso: 58.6,
    pesoInicial: 58.6,
    fichaAtiva: "Full body iniciante · 3x/sem",
  },
];

export type Parceiro = {
  id: string;
  nome: string;
  especialidade: "nutri" | "psi";
  especialidadeLabel: string;
  alunos: number;
  split: number;
};

export const parceiros: Parceiro[] = [
  {
    id: "dani",
    nome: "Dra. Daniela Moura",
    especialidade: "nutri",
    especialidadeLabel: "Nutricionista esportiva",
    alunos: 12,
    split: 40,
  },
  {
    id: "ana",
    nome: "Ana Paula Ferreira",
    especialidade: "psi",
    especialidadeLabel: "Psicóloga esportiva",
    alunos: 5,
    split: 35,
  },
];

export type Lead = {
  id: string;
  nome: string;
  origem: string;
  status: "novo" | "qualificacao" | "proposta" | "fechado";
  valor: number;
  nota: string;
  dias: number;
};

export const leads: Lead[] = [
  {
    id: "l1",
    nome: "Beatriz Garcia",
    origem: "Instagram",
    status: "novo",
    valor: 650,
    nota: "Quer cutting para junho",
    dias: 1,
  },
  {
    id: "l2",
    nome: "Julia Santos",
    origem: "Indicação · Cami",
    status: "novo",
    valor: 950,
    nota: "Primeira competição em set",
    dias: 2,
  },
  {
    id: "l3",
    nome: "Fernanda Okumura",
    origem: "Site",
    status: "qualificacao",
    valor: 350,
    nota: "Só treino · retorno pós pausa",
    dias: 5,
  },
  {
    id: "l4",
    nome: "Tais Benedito",
    origem: "Instagram",
    status: "qualificacao",
    valor: 650,
    nota: "Anamnese enviada",
    dias: 3,
  },
  {
    id: "l5",
    nome: "Marina Vilela",
    origem: "Indicação · Lu",
    status: "proposta",
    valor: 950,
    nota: "Proposta Full enviada · aguardando",
    dias: 2,
  },
  {
    id: "l6",
    nome: "Helena Ruiz",
    origem: "Site",
    status: "fechado",
    valor: 650,
    nota: "Fechou Treino + Nutri",
    dias: 0,
  },
];

export type Exercicio = {
  nome: string;
  series: number;
  reps: string;
  rpe: string;
  obs?: string;
};

export type Treino = {
  id: string;
  nome: string;
  foco: string;
  duracao: string;
  exercicios: Exercicio[];
};

export const treinoHoje: Treino = {
  id: "upper-a",
  nome: "Upper A",
  foco: "Peito · tríceps · ombro",
  duracao: "~52 min",
  exercicios: [
    {
      nome: "Supino reto barra",
      series: 4,
      reps: "6–8",
      rpe: "8",
      obs: "Pausa de 90s. Aumenta 2,5kg se travar 8 reps na última.",
    },
    {
      nome: "Supino inclinado halteres",
      series: 3,
      reps: "8–10",
      rpe: "8",
    },
    {
      nome: "Crucifixo máquina",
      series: 3,
      reps: "10–12",
      rpe: "9",
      obs: "Aperto no topo · 1s.",
    },
    {
      nome: "Desenvolvimento militar",
      series: 3,
      reps: "6–8",
      rpe: "8",
    },
    {
      nome: "Elevação lateral",
      series: 4,
      reps: "12–15",
      rpe: "9",
    },
    {
      nome: "Tríceps corda",
      series: 3,
      reps: "10–12",
      rpe: "9",
      obs: "Drop-set na última série.",
    },
  ],
};

export const pacotes = [
  {
    id: "treino",
    nome: "Treino",
    preco: 350,
    ativos: 18,
    mrr: 6300,
    parceiros: [],
  },
  {
    id: "treino-nutri",
    nome: "Treino + Nutri",
    preco: 650,
    ativos: 15,
    mrr: 9750,
    parceiros: ["Dra. Daniela Moura (40%)"],
  },
  {
    id: "treino-psi",
    nome: "Treino + Psi",
    preco: 750,
    ativos: 6,
    mrr: 4500,
    parceiros: ["Ana Paula Ferreira (35%)"],
  },
  {
    id: "full",
    nome: "Full",
    preco: 950,
    ativos: 11,
    mrr: 10450,
    parceiros: [
      "Dra. Daniela Moura (30%)",
      "Ana Paula Ferreira (25%)",
    ],
  },
];

export const dashboardStats = {
  alunosAtivos: 50,
  mrr: 31000,
  checkinsEstaSemana: 14,
  leadsNovos: 6,
  retencao90d: 94,
};

export const evolucaoPeso = [
  { semana: "S1", peso: 64.2 },
  { semana: "S2", peso: 63.6 },
  { semana: "S3", peso: 63.1 },
  { semana: "S4", peso: 62.4 },
  { semana: "S5", peso: 62.0 },
  { semana: "S6", peso: 61.3 },
  { semana: "S7", peso: 60.7 },
  { semana: "S8", peso: 60.1 },
  { semana: "S9", peso: 59.8 },
];

export const evolucaoSupino = [
  { semana: "S1", carga: 45 },
  { semana: "S2", carga: 47.5 },
  { semana: "S3", carga: 50 },
  { semana: "S4", carga: 50 },
  { semana: "S5", carga: 52.5 },
  { semana: "S6", carga: 55 },
  { semana: "S7", carga: 55 },
  { semana: "S8", carga: 57.5 },
  { semana: "S9", carga: 60 },
];

export type CheckinDetalhado = {
  data: string;
  fase: string;
  status: "em-dia" | "pendente" | "atrasado";
  antropometria: {
    peso: string;
    cintura: string;
    quadril: string;
    coxa: string;
    braco: string;
  };
  bemEstar: {
    sono: number;
    estresse: number;
    energia: number;
    fome: number;
  };
  treino: {
    disposicao: number;
    dor: string;
    lesao: string;
  };
  fotos: Array<{ angulo: string; data: string }>;
  notaAluna: string;
  notaFernanda: string;
};

export const checkinDetalhado: CheckinDetalhado = {
  data: "dom 12/04",
  fase: "Cutting · S6",
  status: "em-dia",
  antropometria: {
    peso: "59,8 kg",
    cintura: "68 cm",
    quadril: "92 cm",
    coxa: "56 cm",
    braco: "29 cm",
  },
  bemEstar: {
    sono: 7,
    estresse: 4,
    energia: 8,
    fome: 6,
  },
  treino: {
    disposicao: 8,
    dor: "Leve desconforto no ombro direito em supino inclinado. Passou após aquecer.",
    lesao: "Sem lesão nova. Lombar estável.",
  },
  fotos: [
    { angulo: "Frontal", data: "dom 12/04" },
    { angulo: "Lateral", data: "dom 12/04" },
    { angulo: "Costas", data: "dom 12/04" },
  ],
  notaAluna:
    "Semana pesada no trabalho, mas consegui fechar os 5 treinos. Fome bateu mais na quinta.",
  notaFernanda:
    "Peso dentro do esperado. Segurar o déficit por mais 1 semana antes de reavaliar. Pedir pra reduzir cafeína à noite — sono caindo.",
};

export type FotoProgresso = {
  id: string;
  label: string;
  data: string;
  peso: string;
  fase: string;
};

export const fotosProgresso: FotoProgresso[] = [
  {
    id: "inicio",
    label: "Início",
    data: "jan/2026",
    peso: "64,2 kg",
    fase: "Base · S1",
  },
  {
    id: "s4",
    label: "Semana 4",
    data: "fev/2026",
    peso: "62,4 kg",
    fase: "Cutting · S4",
  },
  {
    id: "s9",
    label: "Semana 9",
    data: "abr/2026",
    peso: "59,8 kg",
    fase: "Cutting · S9",
  },
];

export const agendaParceiro = [
  { dia: "seg 14/04", hora: "09:00", aluna: "Mariana Lopes", tipo: "Ajuste de plano" },
  { dia: "seg 14/04", hora: "15:30", aluna: "Camila Rocha", tipo: "Peaking · 1ª consulta" },
  { dia: "ter 15/04", hora: "10:00", aluna: "Rafaela Moretti", tipo: "Follow-up" },
  { dia: "qua 16/04", hora: "14:00", aluna: "Luana Correia", tipo: "Revisão macros" },
  { dia: "qui 17/04", hora: "11:00", aluna: "Helena Ruiz", tipo: "1ª consulta · onboarding" },
];
