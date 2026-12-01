// Conteúdo das páginas do Guia de escolha e da aba Currículo Lattes. Edite os textos aqui.
// Use **negrito** dentro dos textos. Cada tema vira uma página própria (?aba=guia&tema=<slug>).

export type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "lista"; itens: string[] }
  | { tipo: "passos"; itens: { titulo: string; texto: string }[] }
  | { tipo: "aviso"; titulo: string; texto: string; estilo?: "atencao" | "dica" }
  | { tipo: "tabela"; cabecalho: string[]; linhas: string[][] };

export type Secao = { id: string; titulo: string; blocos: Bloco[] };
export type Fonte = { rotulo: string; url: string };
export type Cta = { rotulo: string; nivel?: "E" | "B" | "M" | "D"; destino?: "programas" | "lattes" };
export type Tema = {
  slug: string;
  titulo: string;
  chamada: string;
  resumo: string;
  atualizado: string; // AAAA-MM-DD
  secoes: Secao[];
  ctas?: Cta[];
  relacionados: string[];
  fontes: Fonte[];
};

const p = (texto: string): Bloco => ({ tipo: "p", texto });
const lista = (...itens: string[]): Bloco => ({ tipo: "lista", itens });
const passos = (...itens: [string, string][]): Bloco => ({ tipo: "passos", itens: itens.map(([titulo, texto]) => ({ titulo, texto })) });
const aviso = (titulo: string, texto: string, estilo: "atencao" | "dica" = "atencao"): Bloco => ({ tipo: "aviso", titulo, texto, estilo });
const tabela = (cabecalho: string[], ...linhas: string[][]): Bloco => ({ tipo: "tabela", cabecalho, linhas });

const REVISADO = "2026-11-30";

const F = {
  resolucao: { rotulo: "Resolução CNE/CES nº 1/2018 (texto, hospedado pela UFPA)", url: "https://propesp.ufpa.br/arquivos/documentos/resolu%C3%A7%C3%A3o%20ces001_18.pdf" },
  gazeta: { rotulo: "Gazeta do Povo, 27/11/2026: artigo de especialista sobre o Parecer CNE/CES 464/2026", url: "https://www.gazetadopovo.com.br/opiniao/artigos/novas-regras-para-a-pos-graduacao-o-que-mudou-para-as-instituicoes-de-ensino-superior/" },
  emec: { rotulo: "e-MEC: consulta de instituições e cursos", url: "https://emec.mec.gov.br/" },
  sucupira: { rotulo: "Plataforma Sucupira (CAPES): programas reconhecidos", url: "https://sucupira.capes.gov.br/programas" },
};

const avisoLato = aviso(
  "Regras em mudança",
  "Em 2026, o Conselho Nacional de Educação aprovou o Parecer 464/2026, com regras mais rígidas para as especializações: por exemplo, exigir que pelo menos metade dos professores tenha vínculo direto com a instituição e proibir que uma instituição apenas “empreste” o certificado a cursos administrados por terceiros. O texto ainda depende de homologação do Ministério da Educação e de publicação no Diário Oficial. Até lá, vale a Resolução de 2018. Se for aprovado, haverá prazo de adaptação e as turmas já iniciadas poderão ser concluídas pelas regras antigas.",
);

export const TEMAS: Tema[] = [
  {
    slug: "especializacao",
    titulo: "Especialização",
    chamada: "Pós-graduação lato sensu",
    resumo: "Curso de aprofundamento com no mínimo 360 horas e certificado. Mais curto e voltado à prática profissional.",
    atualizado: REVISADO,
    secoes: [
      {
        id: "o-que-e",
        titulo: "O que é uma especialização",
        blocos: [
          p("A especialização é uma pós-graduação **lato sensu**: um curso de aprofundamento em uma área ou profissão, pensado para quem já tem graduação e quer se atualizar, mudar de área ou se qualificar para o mercado."),
          p("Ela termina com um **certificado de especialista**, e não com um diploma acadêmico. Por isso, não substitui o mestrado nem o doutorado para quem quer seguir carreira de pesquisa ou de docência em programas de pós-graduação."),
          p("Em concursos e planos de carreira, a especialização pode render pontos ou adicional salarial. Isso depende do edital ou do plano da sua carreira, então confira antes de se matricular."),
        ],
      },
      {
        id: "regras",
        titulo: "O que as regras exigem hoje",
        blocos: [
          p("As especializações seguem a Resolução CNE/CES nº 1/2018. Os pontos principais:"),
          lista(
            "**Carga horária mínima de 360 horas.**",
            "**Pelo menos 30% do corpo docente** com mestrado ou doutorado.",
            "Oferta por **instituição de ensino superior credenciada** pelo MEC.",
            "**Frequência mínima de 75%** da carga horária.",
            "**Trabalho de conclusão de curso (TCC)**, quando o projeto pedagógico do curso prevê: monografia, produto técnico ou projeto aplicado.",
            "**Sem autorização individual e sem avaliação da CAPES:** a especialização não passa pelo reconhecimento que o mestrado e o doutorado têm.",
          ),
          avisoLato,
        ],
      },
      {
        id: "rotina",
        titulo: "Como é a rotina e quanto dura",
        blocos: [
          p("A duração varia, mas a maioria das especializações leva de um a dois anos, com aulas à noite, aos fins de semana ou a distância. Em geral são cursos pagos, e algumas instituições oferecem bolsas ou descontos."),
          p("Antes de decidir, confira no site do curso: a carga horária total, o formato (presencial, EAD ou híbrido), se há TCC, o valor total, o número de parcelas e o calendário de aulas."),
        ],
      },
      {
        id: "escolher",
        titulo: "Como escolher com segurança",
        blocos: [
          passos(
            ["Confirme o credenciamento", "Busque a instituição no e-MEC. Para cursos a distância, confira se ela está credenciada para essa modalidade."],
            ["Veja quem dá as aulas", "O corpo docente deve ser divulgado, com titulação e experiência. Desconfie de curso sem professores identificados."],
            ["Descubra quem responde pelo certificado", "O certificado é emitido pela instituição credenciada. Cuidado com cursos vendidos por intermediários, em que a instituição só aparece para emitir o documento."],
            ["Desconfie de preço e prazo irreais", "Valores muito abaixo do mercado e promessas de certificado rápido são sinais de alerta."],
            ["Confira se serve ao seu objetivo", "Se a ideia é pontuar em concurso ou na carreira, leia o edital do concurso ou o plano de carreira e veja o que ele aceita."],
          ),
        ],
      },
      {
        id: "para-quem",
        titulo: "Quando faz sentido",
        blocos: [
          lista(
            "Você quer se aprofundar em uma área com rapidez, sem passar por seleção de pesquisa.",
            "Quer mudar de área ou se atualizar para o mercado.",
            "Precisa do certificado para um concurso ou plano de carreira.",
            "Está avaliando o mestrado e quer um primeiro contato com a pós: veja também a página sobre aluno especial.",
          ),
        ],
      },
    ],
    ctas: [{ rotulo: "Ver especializações", nivel: "E" }],
    relacionados: ["mba", "mestrado", "aluno-especial"],
    fontes: [F.resolucao, F.gazeta, F.emec],
  },
  {
    slug: "mba",
    titulo: "MBA",
    chamada: "Pós-graduação lato sensu em gestão",
    resumo: "Curso de gestão e negócios que, no Brasil, segue as regras da especialização. Não é um mestrado.",
    atualizado: REVISADO,
    secoes: [
      {
        id: "o-que-e",
        titulo: "O que é um MBA no Brasil",
        blocos: [
          p("O **MBA** (Master of Business Administration) é um curso de pós-graduação **lato sensu** voltado a gestão e negócios: liderança, finanças, estratégia, marketing, operações e áreas afins. No Brasil, ele segue as mesmas regras da especialização."),
          p("Apesar do nome “master”, o MBA **não é um mestrado**: não dá grau acadêmico, não passa pela avaliação da CAPES e termina com **certificado**."),
          p("Há MBAs em várias áreas, como finanças, tecnologia, saúde e marketing. O nome, por si só, não garante qualidade: o que conta é a instituição, o corpo docente e o conteúdo."),
        ],
      },
      {
        id: "comparacao",
        titulo: "MBA, especialização e mestrado profissional",
        blocos: [
          tabela(
            ["", "Especialização", "MBA", "Mestrado profissional"],
            ["Categoria", "Lato sensu", "Lato sensu (um tipo de especialização)", "Stricto sensu"],
            ["Foco", "Aprofundamento em uma área", "Gestão e negócios", "Aplicar conhecimento científico à prática profissional"],
            ["Duração", "Mínimo de 360 h; em geral 1 a 2 anos", "Mínimo de 360 h; em geral 1 a 2 anos", "Até 24 meses"],
            ["Trabalho final", "TCC, quando previsto", "TCC ou projeto aplicado, quando previsto", "Dissertação ou produto técnico"],
            ["Documento", "Certificado", "Certificado", "Diploma"],
            ["Reconhecimento", "Instituição credenciada no MEC", "Instituição credenciada no MEC", "Programa reconhecido pela CAPES"],
          ),
        ],
      },
      {
        id: "escolher",
        titulo: "Como escolher um MBA",
        blocos: [
          lista(
            "**Reputação e resultados:** pesquise a escola, converse com ex-alunos e veja onde eles trabalham hoje.",
            "**Professores:** procure equilíbrio entre titulação acadêmica e experiência de mercado.",
            "**Grade e projeto final:** veja se o conteúdo atende ao que você precisa e se há projeto aplicado.",
            "**Rede de contatos:** o networking é parte importante do valor de um MBA.",
            "**Formato e rotina:** presencial, EAD ou híbrido, horários e viagens.",
            "**Custo e retorno:** some mensalidades e outros gastos, compare com o ganho esperado e pesquise bolsas e financiamento.",
            "**Selos internacionais:** acreditações como AMBA, EQUIS e AACSB são diferenciais de algumas escolas, mas não são obrigatórias.",
          ),
        ],
      },
      {
        id: "vale-a-pena",
        titulo: "Vale a pena?",
        blocos: [
          p("Depende do seu momento. O MBA costuma fazer mais sentido para quem já tem experiência profissional e quer assumir posições de gestão, mudar de setor ou ampliar a rede de contatos. Para quem está começando, uma especialização mais focada ou o mestrado profissional podem render mais."),
          aviso("Compare antes de decidir", "Pergunte-se: que cargo ou resultado eu busco com esse curso? Procure vagas e pessoas que chegaram lá e veja se exigem MBA, especialização ou experiência.", "dica"),
        ],
      },
      {
        id: "cuidados",
        titulo: "Cuidados e regras",
        blocos: [
          lista(
            "Confirme no e-MEC se a instituição é credenciada (e, para EAD, habilitada para essa modalidade).",
            "Confirme quem emite o certificado e quem são os professores.",
            "Leia o contrato: carga horária, valor total, reajustes, cancelamento e o que acontece se você trancar.",
          ),
          avisoLato,
        ],
      },
    ],
    ctas: [{ rotulo: "Ver MBAs", nivel: "B" }],
    relacionados: ["especializacao", "mestrado"],
    fontes: [F.resolucao, F.gazeta, F.emec],
  },
  {
    slug: "mestrado",
    titulo: "Mestrado",
    chamada: "Pós-graduação stricto sensu",
    resumo: "Primeiro passo da carreira acadêmica e qualificação para a prática profissional. Tem diploma e dissertação.",
    atualizado: REVISADO,
    secoes: [
      {
        id: "o-que-e",
        titulo: "O que é o mestrado",
        blocos: [
          p("O **mestrado** é uma pós-graduação **stricto sensu**: é avaliado e reconhecido pela CAPES, termina com uma **dissertação** (ou um produto técnico, no mestrado profissional) e confere **diploma**."),
          p("É o primeiro passo da carreira acadêmica: a pós-graduação stricto sensu é a preparação prioritária para a docência no ensino superior e abre caminho para o doutorado. Também é valorizado em áreas que pedem aprofundamento técnico."),
        ],
      },
      {
        id: "tipos",
        titulo: "Acadêmico ou profissional",
        blocos: [
          tabela(
            ["", "Mestrado acadêmico", "Mestrado profissional"],
            ["Foco", "Formação para a pesquisa e a docência", "Aplicar o conhecimento a problemas da prática profissional"],
            ["Trabalho final", "Dissertação", "Dissertação ou produto técnico (relatório, projeto, protótipo, entre outros)"],
            ["Para quem", "Quem quer pesquisar, lecionar ou fazer doutorado", "Profissionais que querem qualificar a própria atuação"],
            ["Duração", "Prazo-padrão de até 24 meses", "Prazo-padrão de até 24 meses"],
            ["Diploma", "Validade nacional", "Validade nacional, se o programa é reconhecido pela CAPES"],
          ),
        ],
      },
      {
        id: "selecao",
        titulo: "Como entrar",
        blocos: [
          passos(
            ["Escolha a linha de pesquisa e o orientador", "Leia as linhas de pesquisa do programa e as publicações dos professores. O encaixe do seu tema com a linha é decisivo."],
            ["Leia o edital com atenção", "Datas, número de vagas, documentos, etapas, critérios de nota e vagas de ações afirmativas estão no edital."],
            ["Prepare o projeto de pesquisa", "Em geral inclui tema, justificativa, objetivos, metodologia e referências. Siga o modelo do edital."],
            ["Organize o currículo Lattes e os comprovantes", "Muitos programas pontuam o Lattes. Veja as dicas na aba Currículo Lattes."],
            ["Prepare-se para as etapas", "Comuns: prova escrita, análise do projeto e do currículo, entrevista e prova de proficiência em língua estrangeira (em muitos programas, inglês)."],
          ),
        ],
      },
      {
        id: "durante",
        titulo: "Como é o curso",
        blocos: [
          lista(
            "**Disciplinas** obrigatórias e optativas, medidas em créditos (veja a página sobre aluno especial e créditos).",
            "**Orientação** individual e participação em grupo de pesquisa.",
            "**Exame de qualificação**, em muitos programas.",
            "**Estágio de docência**, em alguns programas.",
            "**Dissertação** e defesa pública diante de uma banca.",
            "**Prazo-padrão de 24 meses**, com possibilidade de prorrogação conforme o regimento do programa.",
          ),
        ],
      },
      {
        id: "bolsas",
        titulo: "Custos, bolsas e cotas",
        blocos: [
          p("Os mestrados de instituições públicas são gratuitos, e os de instituições privadas costumam ter mensalidade. As **bolsas** (CAPES, CNPq e fundações estaduais de apoio à pesquisa) são limitadas, distribuídas pelo programa, em geral por classificação, e muitos programas pedem dedicação exclusiva a quem recebe bolsa."),
          aviso("Ações afirmativas", "Muitos programas reservam vagas para ações afirmativas (por exemplo, pessoas negras, indígenas e com deficiência). As regras e os documentos exigidos estão no edital de cada programa.", "dica"),
        ],
      },
      {
        id: "escolher",
        titulo: "Como escolher o programa",
        blocos: [
          lista(
            "**Nota CAPES:** veja a nota e a situação do programa na aba Programas CAPES. A nota 3 é o mínimo para o reconhecimento; 4 e 5 indicam bom desempenho.",
            "**Linhas de pesquisa e orientadores:** confira no site do programa e no Sucupira.",
            "**Modalidade:** acadêmico ou profissional, conforme o seu objetivo.",
            "**Rotina:** dedicação exigida, horários, local e possibilidade de conciliar com trabalho.",
            "**Resultados:** onde os egressos estão trabalhando e quantos concluem no prazo.",
          ),
        ],
      },
    ],
    ctas: [{ rotulo: "Ver mestrados", nivel: "M" }, { rotulo: "Ver programas com nota CAPES", destino: "programas" }, { rotulo: "Montar o currículo Lattes", destino: "lattes" }],
    relacionados: ["doutorado", "aluno-especial", "mba"],
    fontes: [F.sucupira],
  },
  {
    slug: "doutorado",
    titulo: "Doutorado",
    chamada: "Pós-graduação stricto sensu",
    resumo: "Mais alto grau acadêmico: formação de pesquisadores com tese original e diploma.",
    atualizado: REVISADO,
    secoes: [
      {
        id: "o-que-e",
        titulo: "O que é o doutorado",
        blocos: [
          p("O **doutorado** é o mais alto grau acadêmico. É **stricto sensu**: forma pesquisadores capazes de produzir conhecimento original, termina com uma **tese** defendida diante de uma banca e confere **diploma**."),
          p("O prazo-padrão é de até **48 meses** (quatro anos). Alguns programas oferecem também o **doutorado profissional**, voltado à prática."),
        ],
      },
      {
        id: "requisitos",
        titulo: "Requisitos para entrar",
        blocos: [
          lista(
            "Em geral, **mestrado concluído** na área ou em área afim.",
            "Alguns programas aceitam o **doutorado direto**: candidatos sem mestrado, com trajetória de pesquisa destacada (por exemplo, iniciação científica e publicações).",
            "**Projeto de pesquisa** mais elaborado que o do mestrado, com contribuição original.",
            "**Currículo Lattes** mais robusto: alguns editais só pontuam o que foi produzido nos últimos anos.",
            "**Proficiência em língua estrangeira**, em muitos programas (em alguns, em mais de uma língua).",
          ),
          p("As regras variam de programa para programa. Leia o edital e o regimento antes de se candidatar."),
        ],
      },
      {
        id: "durante",
        titulo: "Como é o curso",
        blocos: [
          lista(
            "**Seleção** com projeto, currículo, entrevista ou prova.",
            "**Disciplinas e créditos**, conforme o regimento do programa.",
            "**Exame de qualificação**, em muitos programas.",
            "**Tese** com contribuição original para a área, e **defesa pública**.",
            "Alguns programas esperam ou exigem **artigos publicados ou submetidos** a periódicos científicos durante o curso.",
          ),
        ],
      },
      {
        id: "bolsas",
        titulo: "Bolsas e internacionalização",
        blocos: [
          p("As bolsas de doutorado (CAPES, CNPq e fundações estaduais) são concedidas pelos programas, geralmente por classificação, e costumam exigir dedicação exclusiva. Existem ainda oportunidades de **doutorado-sanduíche** no exterior, como o PDSE da CAPES, quando há edital, e de cotutela com universidades estrangeiras."),
        ],
      },
      {
        id: "carreira",
        titulo: "Carreira depois do doutorado",
        blocos: [
          lista(
            "Docência e pesquisa em universidades e institutos de pesquisa.",
            "Pesquisa e desenvolvimento em empresas.",
            "Setor público, consultoria e análise de políticas.",
          ),
          aviso("Converse com quem já fez", "O caminho é longo e competitivo. Fale com egressos do programa e com possíveis orientadores para entender prazos, rotina e perspectivas.", "dica"),
        ],
      },
      {
        id: "preparar",
        titulo: "Como se preparar",
        blocos: [
          passos(
            ["Defina o tema e procure o orientador", "Estude as linhas de pesquisa e entre em contato com professores cujo trabalho se aproxima do seu."],
            ["Escreva o projeto", "Mostre a lacuna, a contribuição original, a metodologia e o cronograma."],
            ["Fortaleça o currículo", "Publique, apresente trabalhos e mantenha o Lattes em dia, com comprovantes."],
            ["Cuide do idioma", "Verifique quais proficiências o programa aceita e os prazos para realizá-las."],
          ),
        ],
      },
    ],
    ctas: [{ rotulo: "Ver doutorados", nivel: "D" }, { rotulo: "Ver programas com nota CAPES", destino: "programas" }, { rotulo: "Montar o currículo Lattes", destino: "lattes" }],
    relacionados: ["mestrado", "aluno-especial"],
    fontes: [F.sucupira],
  },
  {
    slug: "aluno-especial",
    titulo: "Aluno especial e créditos",
    chamada: "Mestrado e doutorado",
    resumo: "Como cursar disciplinas isoladas de um programa de pós antes de entrar, o que são créditos e como aproveitá-los.",
    atualizado: REVISADO,
    secoes: [
      {
        id: "o-que-e",
        titulo: "O que é aluno especial",
        blocos: [
          p("**Aluno especial** é quem cursa **disciplinas isoladas** de um programa de mestrado ou doutorado sem estar matriculado como aluno regular, ou seja, sem ter passado pela seleção do programa."),
          p("É uma forma de conhecer o programa, os professores e o ritmo da pós, de reforçar o currículo e, em muitos casos, de adiantar créditos que poderão ser aproveitados depois."),
          aviso("Não é a mesma coisa que ouvinte", "O **ouvinte** acompanha as aulas sem exigência de frequência e avaliação e, em geral, não recebe declaração de conclusão da disciplina nem pode pedir aproveitamento de créditos. Confira as regras do programa.", "atencao"),
        ],
      },
      {
        id: "como-entrar",
        titulo: "Como entrar como aluno especial",
        blocos: [
          passos(
            ["Escolha o programa e as disciplinas", "Os programas divulgam as disciplinas oferecidas a cada semestre em seus sites."],
            ["Acompanhe o edital de alunos especiais", "Ele costuma sair a cada semestre, com datas, vagas e documentos próprios."],
            ["Reúna os documentos", "Em geral: diploma de graduação ou comprovante de conclusão, histórico, documento de identidade e, às vezes, carta de justificativa."],
            ["Inscreva-se nas disciplinas", "Muitos programas limitam a poucas disciplinas por semestre (por exemplo, duas)."],
            ["Aguarde o resultado", "A vaga depende do número de lugares e da aceitação do professor da disciplina."],
            ["Cursar e guardar os documentos", "Guarde histórico, ementa, plano de ensino e carga horária: você vai precisar deles para pedir o aproveitamento."],
          ),
          p("Em instituições públicas, costuma não haver mensalidade (pode haver taxa de inscrição). Em instituições privadas, em geral há cobrança. Confira no edital."),
        ],
      },
      {
        id: "limites",
        titulo: "O que você ganha e o que não é garantido",
        blocos: [
          lista(
            "**Ganha:** contato com professores e linhas de pesquisa, conteúdo de pós-graduação, certificado ou histórico da disciplina e, se ingressar depois, a chance de aproveitar créditos.",
            "**Não garante:** vaga como aluno regular. Você ainda precisa passar na seleção.",
            "**Não garante:** bolsa de estudos.",
            "**Atenção ao prazo:** o tempo como aluno especial, em geral, não conta no prazo do curso regular.",
            "**Aproveitamento sujeito a regras:** os créditos só valem se o programa aceitar, dentro dos limites do regimento.",
          ),
        ],
      },
      {
        id: "creditos",
        titulo: "O que são créditos",
        blocos: [
          p("**Crédito** é a unidade que mede a carga das disciplinas e atividades de um curso. O valor varia: em vários programas, **1 crédito equivale a 15 horas** de aula ou atividade, como no PPGCAmb da UFPel. Cada programa define quantos créditos o aluno precisa cumprir e quais são obrigatórios. Veja o regimento e a matriz curricular."),
          p("Exemplos reais de regras de aproveitamento (cada programa tem as suas):"),
          tabela(
            ["Programa", "Regra de aproveitamento"],
            ["PPGEE da UFMG (engenharia elétrica)", "Disciplinas isoladas cursadas no próprio programa: até 16 créditos, nos últimos 36 meses, com conceito A ou B. Disciplinas de outros programas credenciados pela CAPES: nos últimos 24 meses, com conceito A ou B e conteúdo equivalente. Exige anuência do orientador e do colegiado."],
            ["PPGCAmb da UFPel (ciências ambientais)", "Disciplinas isoladas de outros programas stricto sensu reconhecidos pela CAPES, em área afim: no máximo um terço do total de créditos em disciplinas e obtidas há até 5 anos. Exige requerimento justificado pelo orientador e aprovação do colegiado."],
          ),
        ],
      },
      {
        id: "aproveitar",
        titulo: "Como aproveitar os créditos",
        blocos: [
          passos(
            ["Ingresse como aluno regular", "Em geral, o pedido só é feito depois da matrícula e com orientador definido."],
            ["Peça o aproveitamento dentro do prazo do programa", "O pedido costuma ser feito por formulário, com a anuência do orientador."],
            ["Anexe os documentos", "Histórico ou certificado da disciplina e a ementa com a carga horária."],
            ["Aguarde a decisão do colegiado", "O colegiado analisa equivalência de conteúdo, nota e prazo de validade."],
          ),
        ],
      },
      {
        id: "para-quem",
        titulo: "Quando faz sentido",
        blocos: [
          lista(
            "Você quer testar a pós-graduação antes de se comprometer.",
            "Quer reforçar o currículo para a seleção, principalmente se tem pouca produção.",
            "Quer conhecer professores e possíveis orientadores.",
            "Mudou de área e precisa de base para o projeto.",
          ),
          aviso("Antes de se inscrever", "Use sempre o edital oficial do programa e pergunte à coordenação como funciona o aproveitamento. Não confunda disciplina isolada de pós stricto sensu com curso de extensão ou especialização.", "dica"),
        ],
      },
    ],
    ctas: [{ rotulo: "Ver programas de mestrado e doutorado", destino: "programas" }],
    relacionados: ["mestrado", "doutorado"],
    fontes: [
      { rotulo: "UFMG, PPGEE: aproveitamento de créditos (PDF)", url: "https://www.ppgee.ufmg.br/docs/APROVEITAMENTO_DE_CReDITOS.pdf" },
      { rotulo: "UFPel, PPGCAmb: aproveitamento de disciplinas", url: "https://wp.ufpel.edu.br/ppgcamb/aproveitamento-de-disciplinas/" },
      { rotulo: "UECE, PPGPP: edital de seleção de alunos especiais (exemplo)", url: "https://www.uece.br/ppgpp/wp-content/uploads/sites/109/2025/07/EDITAL_DE_SELECAO_PARA_ALUNOS_ESPECIAIS_assinado.pdf" },
      { rotulo: "Unitau: seleção de aluno especial (exemplo)", url: "https://unitau.br/arquivos-downloads/selecao-de-aluno-especial-nos-programas-stricto-sensu-da-universidade-de-taubate_2025.pdf" },
    ],
  },
];

export const LATTES: Tema = {
  slug: "lattes",
  titulo: "Currículo Lattes",
  chamada: "Dicas para a seleção",
  resumo: "Como preencher, organizar e comprovar o seu currículo para processos seletivos, bolsas e concursos.",
  atualizado: REVISADO,
  secoes: [
    {
      id: "o-que-e",
      titulo: "O que é e por que importa",
      blocos: [
        p("O **Currículo Lattes** é a plataforma de currículos do CNPq e o padrão para registrar a trajetória acadêmica e profissional no Brasil. Processos seletivos de mestrado e doutorado, pedidos de bolsa e muitos concursos pedem o Lattes, e alguns programas atribuem nota a ele."),
        p("Cada currículo tem um **ID Lattes** de 16 dígitos e um endereço público (lattes.cnpq.br/ID). Você pode atualizá-lo sempre que quiser."),
        aviso("Comece cedo", "Preencher o Lattes e reunir os comprovantes leva tempo. Não deixe para a semana da inscrição.", "dica"),
      ],
    },
    {
      id: "edital",
      titulo: "Antes de preencher: leia o edital",
      blocos: [
        lista(
          "**Período avaliado:** alguns editais só pontuam o que foi produzido nos últimos anos.",
          "**Data de atualização:** alguns exigem que o currículo tenha sido atualizado dentro de um prazo definido.",
          "**Formato:** em geral, o PDF gerado pela plataforma, às vezes junto com os comprovantes numerados.",
          "**Barema:** tabela de pontuação por item (artigos, iniciação científica, monitoria, eventos). Use o barema como roteiro do que registrar.",
          "**Comprovantes:** o que não tem comprovante costuma não pontuar.",
        ),
      ],
    },
    {
      id: "passo-a-passo",
      titulo: "Passo a passo do preenchimento",
      blocos: [
        passos(
          ["Cadastro e dados pessoais", "Crie o cadastro na Plataforma Lattes e preencha a identificação e o **nome em citações bibliográficas**. Use sempre a mesma forma, como SOBRENOME, N."],
          ["Formação acadêmica", "Graduação, especialização, mestrado e cursos de curta duração: instituição, datas, título do trabalho de conclusão, orientador e palavras-chave."],
          ["Atuação profissional", "Vínculos e atividades (ensino, pesquisa, extensão, estágios, monitorias) com datas de início e fim e uma descrição objetiva."],
          ["Projetos", "Iniciação científica, pesquisa e extensão: título, período, seu papel, financiadora e integrantes."],
          ["Produções", "Artigos, trabalhos em eventos, capítulos, livros e produção técnica. Escolha o tipo correto e informe título completo, veículo, ano, DOI ou ISSN e coautores."],
          ["Eventos e orientações", "Participação e apresentação de trabalhos em eventos; orientações e coorientações concluídas ou em andamento."],
          ["Idiomas, áreas e resumo", "Informe idiomas e proficiência, áreas de atuação e escreva o **resumo** do currículo: trajetória e interesses de pesquisa, em poucas linhas."],
          ["ORCID", "Alguns editais pedem o ORCID, um identificador internacional de pesquisador. Crie o seu em orcid.org e informe no Lattes."],
        ),
      ],
    },
    {
      id: "dicas",
      titulo: "Dicas para um currículo forte",
      blocos: [
        lista(
          "**Coloque cada item no campo certo.** Um artigo lançado como resumo de evento pode valer menos, ou nada, no barema.",
          "**Seja específico e objetivo.** Descreva o que você fez e os resultados, sem textos longos e genéricos.",
          "**Mantenha a coerência.** Datas, instituições e nomes devem bater com os comprovantes e com o histórico escolar.",
          "**Cadastre tudo o que é relevante:** monitoria, iniciação científica, extensão, estágios, voluntariado, eventos e cursos.",
          "**Evite duplicidades.** O mesmo trabalho em dois campos pode ser descontado e prejudica a credibilidade.",
          "**Dê destaque ao que é da área do programa**, principalmente à linha de pesquisa escolhida.",
          "**Veja bons exemplos:** consulte o Lattes de professores e de alunos do programa para entender o padrão.",
        ),
      ],
    },
    {
      id: "pouca-experiencia",
      titulo: "Pouca experiência? Por onde começar",
      blocos: [
        p("Quem acaba de se formar costuma ter pouca produção, e isso é normal. Construa o currículo com o que existe e, se houver tempo, acrescente:"),
        lista(
          "Iniciação científica ou tecnológica e monitoria.",
          "Projetos de extensão e participação em grupos de pesquisa.",
          "Trabalhos apresentados em eventos, inclusive os da graduação.",
          "Cursos e minicursos na área.",
          "Estágio e experiência profissional ligada ao tema.",
          "Disciplinas cursadas como aluno especial em programas de pós-graduação.",
        ),
        p("Se ainda não há publicações, planeje: transformar o TCC ou um trabalho de disciplina em um resumo para evento ou em um artigo é um bom primeiro passo."),
      ],
    },
    {
      id: "comprovantes",
      titulo: "Comprovantes: como organizar",
      blocos: [
        passos(
          ["Reúna os documentos", "Certificados, declarações, artigos e o que mais comprovar cada item que você quer pontuar."],
          ["Salve em PDF e nomeie com número", "Por exemplo: 01-historico-graduacao.pdf, 02-certificado-iniciacao-cientifica.pdf."],
          ["Siga a ordem do currículo e do barema", "Numere os documentos na mesma sequência em que aparecem no Lattes ou na tabela do edital."],
          ["Junte em um único PDF, se o edital pedir", "Respeite o limite de tamanho e a forma de envio."],
          ["Confira item por item", "Os dados do comprovante precisam bater com o que está registrado no Lattes."],
        ),
      ],
    },
    {
      id: "erros",
      titulo: "Erros comuns",
      blocos: [
        lista(
          "Esquecer de atualizar o currículo ou de conferir a data da última atualização, que aparece no topo.",
          "Deixar para o último dia: as alterações podem levar algumas horas para aparecer na versão pública.",
          "Itens sem comprovante ou comprovantes fora de ordem.",
          "Dados diferentes entre o Lattes, o histórico escolar e os comprovantes.",
          "Texto copiado de outro currículo.",
          "Nome em citações diferente em cada produção.",
        ),
      ],
    },
  ],
  relacionados: ["mestrado", "doutorado", "aluno-especial"],
  fontes: [
    { rotulo: "Plataforma Lattes (CNPq)", url: "https://lattes.cnpq.br/" },
    { rotulo: "Manual do Currículo Lattes (CNPq, PDF)", url: "https://www.gov.br/cnpq/pt-br/teste-nova-capa-2024/manuais-de-uso-das-plataformas-do-cnpq/FINAL_Manual_Lattes.pdf" },
    { rotulo: "ORCID", url: "https://orcid.org/" },
    { rotulo: "Exemplo de edital que pede Lattes e comprovantes: PPG em Bioenergia (UEL)", url: "https://www.uel.br/pos/bioenergia/portal/pages/arquivos/edital10_2024.pdf" },
  ],
};

/** Checklist da aba Currículo Lattes (marcações ficam salvas no navegador). */
export const LATTES_CHECKLIST: { grupo: string; itens: { id: string; texto: string }[] }[] = [
  {
    grupo: "Cadastro e identificação",
    itens: [
      { id: "cad", texto: "Cadastro criado e ID Lattes anotado" },
      { id: "nome", texto: "Nome em citações bibliográficas padronizado" },
      { id: "resumo", texto: "Resumo do currículo escrito" },
      { id: "orcid", texto: "ORCID criado e informado (se o edital pedir)" },
    ],
  },
  {
    grupo: "Conteúdo do currículo",
    itens: [
      { id: "form", texto: "Formação acadêmica completa, com título do TCC e orientador" },
      { id: "atua", texto: "Atuação profissional e atividades com datas" },
      { id: "proj", texto: "Projetos de pesquisa, extensão e iniciação científica" },
      { id: "prod", texto: "Produções cadastradas no tipo correto (com DOI ou ISSN)" },
      { id: "event", texto: "Eventos e orientações" },
      { id: "idi", texto: "Idiomas, áreas de atuação e palavras-chave" },
    ],
  },
  {
    grupo: "Comprovantes e entrega",
    itens: [
      { id: "comp", texto: "Comprovantes reunidos em PDF, numerados na ordem do currículo" },
      { id: "bar", texto: "Barema do edital preenchido e conferido item a item" },
      { id: "dados", texto: "Dados do Lattes conferidos com histórico e comprovantes" },
      { id: "atual", texto: "Currículo atualizado dentro do prazo do edital" },
      { id: "pdf", texto: "PDF do currículo baixado e conferido" },
    ],
  },
];
