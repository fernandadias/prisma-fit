export type CasoStatus = "implementado" | "parcial" | "em-breve";

export type Caso = {
  codigo: string;
  titulo: string;
  resumo: string;
  rota: string;
  status: CasoStatus;
};

export type Persona = {
  id: string;
  titulo: string;
  descricao: string;
  casos: Caso[];
};

export const personas: Persona[] = [
  {
    id: "aluno",
    titulo: "Aluno",
    descricao:
      "Webapp mobile-first (PWA). Quem treina abre pelo celular, executa o dia e registra o que aconteceu.",
    casos: [
      {
        codigo: "A1",
        titulo: "Ver treino do dia",
        resumo: "Home do aluno com o treino pronto para iniciar.",
        rota: "/mockup/aluno",
        status: "implementado",
      },
      {
        codigo: "A2",
        titulo: "Iniciar treino e registrar séries",
        resumo: "Cronômetro, exercícios com carga/reps/RPE e observação por série.",
        rota: "/mockup/aluno/treino",
        status: "implementado",
      },
      {
        codigo: "A3",
        titulo: "Fazer check-in quinzenal",
        resumo: "Antropometria, sono, energia, fome, treino, fotos e nota livre.",
        rota: "/mockup/aluno/checkin",
        status: "implementado",
      },
      {
        codigo: "A4",
        titulo: "Ver evolução (peso, força, marcos)",
        resumo: "Gráficos por peso/carga e timeline de marcos importantes.",
        rota: "/mockup/aluno/evolucao",
        status: "implementado",
      },
      {
        codigo: "A5",
        titulo: "Comparar fotos de progresso",
        resumo: "Grade antes × hoje em três ângulos, com seleção do snapshot.",
        rota: "/mockup/aluno/evolucao",
        status: "implementado",
      },
      {
        codigo: "A6",
        titulo: "Consultar minha anamnese",
        resumo: "Visualizar tudo que foi respondido no onboarding.",
        rota: "/mockup/aluno/anamnese",
        status: "implementado",
      },
      {
        codigo: "A7",
        titulo: "Onboarding inicial",
        resumo: "Fluxo de anamnese em passos — hoje com 2 passos dos 4 previstos.",
        rota: "/mockup/aluno/onboarding",
        status: "parcial",
      },
      {
        codigo: "A8",
        titulo: "Conversar pelo app",
        resumo: "Mensagens diretas com a treinadora e parceiros.",
        rota: "#",
        status: "em-breve",
      },
    ],
  },
  {
    id: "crm",
    titulo: "Treinadora · CRM",
    descricao:
      "Painel web que a Fernanda abre no desktop. Visão de todas as alunas, leads, pacotes e agenda.",
    casos: [
      {
        codigo: "C1",
        titulo: "Ver dashboard",
        resumo: "KPIs, check-ins da semana, leads novos e atividade recente.",
        rota: "/mockup/crm",
        status: "implementado",
      },
      {
        codigo: "C2",
        titulo: "Listar e filtrar alunas",
        resumo: "Tabela com status, pacote, próxima ação e atalho para perfil.",
        rota: "/mockup/crm/alunos",
        status: "implementado",
      },
      {
        codigo: "C3",
        titulo: "Abrir perfil da aluna",
        resumo: "Visão 360 por aluna — métricas centrais, abas e financeiro.",
        rota: "/mockup/crm/alunos/mari",
        status: "implementado",
      },
      {
        codigo: "C4",
        titulo: "Ver métricas universais",
        resumo:
          "Peso · Cintura · Adesão · Fase com barra de progresso — serve para qualquer objetivo.",
        rota: "/mockup/crm/alunos/mari",
        status: "implementado",
      },
      {
        codigo: "C5",
        titulo: "Ver detalhe de um check-in",
        resumo:
          "Dialog com antropometria, sono/energia, treino, fotos e notas da aluna e da Fernanda.",
        rota: "/mockup/crm/alunos/mari",
        status: "implementado",
      },
      {
        codigo: "C6",
        titulo: "Montar ficha de treino",
        resumo: "Editor com biblioteca de exercícios e tabs por dia.",
        rota: "/mockup/crm/ficha",
        status: "implementado",
      },
      {
        codigo: "C7",
        titulo: "Gerenciar pipeline de leads",
        resumo: "Kanban com 4 estágios do lead ao fechamento.",
        rota: "/mockup/crm/pipeline",
        status: "implementado",
      },
      {
        codigo: "C8",
        titulo: "Listar pacotes e MRR",
        resumo: "Cards por pacote com preço, ativos, MRR e split dos parceiros.",
        rota: "/mockup/crm/pacotes",
        status: "implementado",
      },
      {
        codigo: "C9",
        titulo: "Criar/editar/excluir pacote",
        resumo: "Dialog com nome, preço, descrição e checkbox de parceiros + split.",
        rota: "/mockup/crm/pacotes",
        status: "implementado",
      },
      {
        codigo: "C10",
        titulo: "Cadastrar/editar/excluir parceiro",
        resumo: "Dialog com especialidade, registro, email, split padrão e status.",
        rota: "/mockup/crm/pacotes",
        status: "implementado",
      },
      {
        codigo: "C11",
        titulo: "Editor de ficha por aluno",
        resumo: "Hoje é template genérico — versão personalizada por aluno fica pra Fase 1.",
        rota: "/mockup/crm/ficha",
        status: "em-breve",
      },
      {
        codigo: "C12",
        titulo: "Drill-down do lead",
        resumo: "Abrir lead no kanban para ver histórico e converter em proposta.",
        rota: "/mockup/crm/pipeline",
        status: "em-breve",
      },
    ],
  },
  {
    id: "parceiro",
    titulo: "Parceiro (nutri/psi)",
    descricao:
      "Área separada para os profissionais parceiros. Só veem alunos vinculados a eles.",
    casos: [
      {
        codigo: "P1",
        titulo: "Ver alunas vinculadas",
        resumo: "Lista filtrada com split por aluna e total do mês.",
        rota: "/mockup/parceiro",
        status: "implementado",
      },
      {
        codigo: "P2",
        titulo: "Ver agenda semanal",
        resumo: "Consultas e follow-ups agrupados por dia.",
        rota: "/mockup/parceiro/agenda",
        status: "implementado",
      },
      {
        codigo: "P3",
        titulo: "Ver repasses",
        resumo: "Histórico de comissões e pagamentos da Asaas.",
        rota: "#",
        status: "em-breve",
      },
    ],
  },
  {
    id: "publico",
    titulo: "Público (landing)",
    descricao:
      "Quem chega via Instagram, indicação ou busca. Precisa entender o método e virar lead.",
    casos: [
      {
        codigo: "L1",
        titulo: "Entender o método e o público",
        resumo:
          "Treino como núcleo, nutri e mente opcionais, foco em rotina real e resultado individual.",
        rota: "/",
        status: "implementado",
      },
      {
        codigo: "L2",
        titulo: "Ver pacotes e escolher um",
        resumo: "Treino · Treino + Nutri · Full, com preço e o que inclui.",
        rota: "/#pacotes",
        status: "implementado",
      },
      {
        codigo: "L3",
        titulo: "Deixar lead (email)",
        resumo: "Form simples com confirmação por toast e prazo de resposta.",
        rota: "/#cta",
        status: "implementado",
      },
    ],
  },
];

export const statusLabels: Record<CasoStatus, string> = {
  implementado: "Implementado",
  parcial: "Parcial",
  "em-breve": "Em breve",
};
