(() => {
  'use strict';
  const link = (title, url) => ({title, url});
  const sources = {
    usp: link('USP Ribeirão Preto · Graduação em Terapia Ocupacional', 'https://cg.fmrp.usp.br/pb/cursos/terapia-ocupacional/'),
    perfil: link('AOTA · Avaliação e perfil ocupacional (em inglês)', 'https://www.aota.org/practice/domain-and-process/evaluation-and-assessment'),
    analise: link('Revista de Terapia Ocupacional da USP · A análise de atividade e a construção do olhar', 'https://revistas.usp.br/rto/pt_BR/article/view/13938'),
    cif: link('OMS · Classificação Internacional de Funcionalidade, Incapacidade e Saúde', 'https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health'),
    lbi: link('Lei Brasileira de Inclusão · Lei nº 13.146/2015', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm'),
    ta: link('Univesp · Tecnologia assistiva', 'https://apps.univesp.br/tecnologia-assistiva/'),
    social: link('METUIA/UFSCar · Terapia Ocupacional Social', 'https://www.metuia.ufscar.br/pt-br/terapia-ocupacional-social'),
    pts: link('Ministério da Saúde · Clínica ampliada, equipe de referência e projeto terapêutico singular', 'https://bvsms.saude.gov.br/bvs/publicacoes/clinica_ampliada_equipe_projeto_2ed.pdf'),
    caps: link('Ministério da Saúde · Centros de Atenção Psicossocial', 'https://www.gov.br/saude/pt-br/composicao/saes/desmad/raps/caps'),
    etica: link('COFFITO · Código de Ética da Terapia Ocupacional', 'https://www.coffito.gov.br/nsite/?p=1882'),
    registro: link('COFFITO · Resolução nº 415/2012, registro em prontuário', 'https://www.coffito.gov.br/nsite/?p=3178'),
    pico: link('UFCSPA · Saúde baseada em evidências e pergunta PICO', 'https://repositorio.ufcspa.edu.br/items/d576f8de-3cbc-4bd5-aafc-7d3f2177df9d'),
    revisao: link('Ministério da Saúde · Diretrizes para revisão sistemática e meta-análise', 'https://rebrats.saude.gov.br/phocadownload/diretrizes/20210622_Diretriz_Revisao_Sistematica_2021.pdf'),
    grade: link('Ministério da Saúde · Sistema GRADE e certeza da evidência', 'https://bvsms.saude.gov.br/bvs/publicacoes/diretrizes_metodologicas_sistema_grade.pdf')
  };
  const youtube = (title, id) => link(title, 'https://www.youtube.com/watch?v=' + id);
  const videos = {
    ufmg: youtube('Conheça a Terapia Ocupacional na UFMG', 'AsSp-lCF8EQ'),
    analise: youtube('Análise da atividade e da ocupação · Edu-TO', 'iNzrEHw1WHw'),
    contexto: youtube('Análise da ocupação, significado e contexto · Edu-TO', '6eb2twz66Y4'),
    raciocinio: youtube('Raciocínio clínico na TO, da avaliação à intervenção', 'j4KxhFzVLZA'),
    cif: youtube('Como usar a CIF no raciocínio clínico', 'Alpnar2t6TI'),
    ta: youtube('Acessibilidade e inclusão · O que é tecnologia assistiva?', 'UFoTJ4e2vdo'),
    brincar: youtube('Avaliação e intervenção da TO no brincar · Luzia Iara Pfeifer', 'hO_F5t6RUH0'),
    social: youtube('Simpósio Nacional de Terapia Ocupacional na Assistência Social · Palestra', '4nYx60wX_Y0'),
    caps: youtube('Rede de Atenção Psicossocial e o cuidado em saúde mental', 'GW_vdaxrgKQ'),
    pts: youtube('Como construir um PTS · Priscilla Cordeiro', 'wsJEbnHMLLM'),
    bioetica: youtube('Bioética na área da saúde', 'XssmDpackx4'),
    sigilo: youtube('Ética em saúde · Sigilo profissional', 'N0_glRyVPL8'),
    registro: youtube('Como fazer prontuário terapêutico ocupacional', 'V9s_pw_H2XE'),
    pico: youtube('Pergunta PICO e delineamento de pesquisa', 'h3D-E-vpLaI'),
    revisao: youtube('Como ler uma revisão sistemática Cochrane', 'xVOnyX0mUzM')
  };
  const levels = ['Básico', 'Intermediário', 'Avançado'];
  const lesson = (id, title, stage, minutes, summary, sections, example, task, answer, video, source) => ({
    id, title, level: levels[stage], minutes, summary,
    sections: sections.map(([title, text]) => ({title, text})),
    example, task, answer, video: videos[video], source: sources[source]
  });
  const subject = (id, name, short, icon, color, lessons) => ({id, name, short, icon, color, lessons});
  const subjects = [
    subject('fundamentos', 'Fundamentos da Terapia Ocupacional', 'Fundamentos', 'book-open', '#4a8068', [
      lesson('to-ocupacao', 'O que torna uma atividade uma ocupação?', 0, 12,
        'Reconheça como os afazeres cotidianos ganham sentido na história de cada pessoa.',
        [
          ['Um olhar para o cotidiano', 'Na Terapia Ocupacional, ocupação abrange experiências como descansar, preparar comida, estudar, cuidar de alguém, brincar e conviver. A finalidade e as condições do fazer importam. Uma pessoa pode desempenhar uma tarefa para ganhar renda, pertencer a um grupo ou manter uma tradição. A categoria “trabalho” sozinha revela pouco sobre aquela experiência.'],
          ['Perguntas que abrem a conversa', 'Escolha uma atividade e pergunte quem costuma fazê-la, com quem, onde, quando e o que mudaria se ela deixasse de acontecer. Escute os termos usados pela própria pessoa. Para analisar o significado de uma atividade, considere também as condições concretas para realizá-la, como tempo, transporte e recursos.']
        ],
        'Marta prepara café aos domingos para receber a irmã. O café comprado pronto resolveria a bebida. O preparo compartilhado sustenta o encontro que Marta deseja preservar.',
        'Duas pessoas costuram na mesma oficina. Formule uma pergunta que revele por que cada uma frequenta o espaço.',
        '“O que você vem buscar quando participa da oficina?” Uma pessoa pode destacar o conserto de roupas para vender. Outra pode contar que vem para conversar com vizinhos. A resposta muda o que observar.',
        'ufmg', 'usp'),
      lesson('to-perfil', 'Construindo um perfil ocupacional', 1, 16,
        'Organize uma entrevista sobre história, papéis, apoios e prioridades de participação.',
        [
          ['Reconstruir uma situação real', 'Convide a pessoa a narrar um dia recente. Localize atividades que funcionaram, momentos difíceis e mudanças em relação ao cotidiano que ela deseja. Pergunte quanto apoio houve e como ela se sentiu. Um perfil reúne essa narrativa e explicita quais ocupações têm prioridade para a pessoa.'],
          ['Confirmar a interpretação', 'Devolva o que entendeu com palavras concretas e peça confirmação. Registre separadamente o que a pessoa disse, o que outra fonte relatou e o que você observou. Divergências podem apontar horários, ambientes ou expectativas diferentes e orientar novas perguntas.']
        ],
        'Um filho relata que a mãe “não sai de casa”. Ela conta que conversa no portão diariamente e gostaria de voltar a uma roda de leitura. O perfil preserva o contato existente e a prioridade que ela escolheu.',
        'Uma estudante diz “meu dia se perdeu depois que mudei de bairro”. Proponha duas perguntas para iniciar o perfil.',
        '“Como era um dia de aula antes da mudança?” e “Qual parte do dia você mais gostaria de retomar?” As respostas permitem identificar diferenças no trajeto, apoio, tempo e prioridades.',
        'contexto', 'perfil'),
      lesson('to-meta', 'Das prioridades a uma meta verificável', 2, 20,
        'Transforme uma prioridade em um resultado observável que faça sentido para a pessoa.',
        [
          ['Definir o ponto de partida', 'Especifique a ocupação, o cenário e o apoio disponível hoje. Pergunte qual mudança faria diferença. A linha de base serve de comparação. A meta pactuada pode valorizar participação, satisfação, escolha ou uma etapa do fazer e admitir apoio acordado.'],
          ['Reavaliar com critérios claros', 'Combine um prazo e uma maneira de conferir o resultado. O número de sessões informa quantas vezes o serviço se reuniu. O efeito na vida cotidiana exige outro indicador. Na revisão, compare condições semelhantes e escute se o resultado continua relevante.']
        ],
        'Caio escolheu voltar ao clube do livro. Hoje acompanha por mensagens. Ele propõe participar de um encontro presencial no próximo mês, com a companhia que escolher, e depois relatar como foi.',
        'Reescreva “melhorar a independência” para alguém que quer escolher e comprar frutas na feira com apoio da irmã.',
        'Uma possibilidade pactuada seria “Nas próximas quatro semanas, fazer uma compra de frutas na feira do bairro, escolher os itens e combinar com a irmã em qual etapa quer ajuda”. Na revisão, perguntar sobre escolha e satisfação.',
        'raciocinio', 'perfil')
    ]),
    subject('analise', 'Análise de atividades', 'Análise de atividades', 'layers', '#b67342', [
      lesson('to-etapas', 'Mapeando etapas, objetos e exigências', 0, 12,
        'Decomponha uma tarefa para identificar em que ponto o desempenho muda.',
        [
          ['Descrever antes de interpretar', 'Escolha uma tarefa familiar. Defina onde começa e termina, liste os objetos e descreva os passos com verbos observáveis. Anote espaço, tempo, regras e interação com outras pessoas. Essa descrição permite localizar obstáculos que uma afirmação genérica como “tem dificuldade” esconderia.'],
          ['Examinar as exigências', 'Para cada passo, identifique o que a situação exige em termos de percepção, organização, movimento e comunicação. Depois observe uma pessoa real, com os apoios e recursos que ela costuma usar. A sequência planejada pode mudar conforme hábitos, experiência e equipamento disponível.']
        ],
        'Para escolher uma linha no terminal, a pessoa localiza o painel, procura o destino, relaciona número e plataforma e se desloca. Se o painel apaga antes da leitura, a duração da mensagem é um dado relevante.',
        'Divida “pegar um livro emprestado” em três passos e identifique uma exigência de comunicação.',
        'Localizar o catálogo, encontrar o exemplar e registrar o empréstimo. Entender as instruções de cadastro é uma exigência de comunicação. Outro usuário pode preferir pedir informações diretamente à equipe.',
        'analise', 'analise'),
      lesson('to-adaptar', 'Graduar uma tarefa e adaptar o ambiente', 1, 16,
        'Distinga mudanças na exigência de uma tarefa e mudanças que tornam o ambiente utilizável.',
        [
          ['Preservar o propósito', 'Graduação é a variação planejada de uma exigência, como número de etapas, tempo de execução ou complexidade da escolha. Uma adaptação muda aspectos da tarefa, do objeto ou do ambiente para viabilizar a participação. As duas estratégias podem coexistir. O propósito definido pela pessoa orienta a escolha.'],
          ['Experimentar e comparar', 'Em um caso didático, descubra qual obstáculo será investigado, proponha uma mudança e observe as consequências. Registre se ela ajudou, se criou outra dificuldade e se a pessoa a considera adequada. Alterar muitas condições de uma só vez dificulta descobrir o que contribuiu para o resultado.']
        ],
        'Em um grupo de jogos, comparar rodadas com duas e depois quatro possibilidades gradua a exigência de decisão. Oferecer cartas com contraste melhor pode permitir que a pessoa visualize suas opções em todas as rodadas.',
        'Em uma oficina de colagem, diferencie reduzir a quantidade de etapas e reorganizar a mesa para alcançar o material.',
        'Reduzir etapas gradua a demanda de organização. Trazer os materiais para uma área alcançável adapta o ambiente. A pessoa pode comentar se a mudança preserva sua liberdade de criar.',
        'analise', 'analise'),
      lesson('to-brincar', 'Analisar o brincar em situação', 2, 19,
        'Investigue escolha, parceria e oportunidade de brincar em uma cena escolar.',
        [
          ['Observar o enredo', 'No brincar, observe quem propõe, como as crianças negociam regras, como os objetos são usados e se há oportunidade real de escolha. A mesma ação pode ter sentidos diferentes. Uma criança que empilha caixas pode estar criando uma cidade, construindo uma ponte ou esperando outra entrar na brincadeira.'],
          ['Construir uma hipótese verificável', 'Uma criança à margem da roda pode preferir observar, não entender um convite ou não conseguir chegar ao espaço. Escute sua perspectiva e compare situações. Registre a condição que mudou e o que a criança passou a escolher ou fazer. Evite explicar toda a cena com base em um rótulo.']
        ],
        'Lia observa jogos no pátio e inicia brincadeiras quando um colega combina as regras com imagens. Essa diferença sugere investigar o modo de explicar as regras e a relação com os colegas.',
        'Que informação falta antes de concluir que uma criança sozinha no recreio deseja entrar em um jogo?',
        'É preciso saber o que ela quer fazer e como costuma expressar essa escolha. Pergunte de modo acessível, observe outros recreios e considere se houve convite e condições de acesso.',
        'brincar', 'analise')
    ]),
    subject('participacao', 'Participação e acessibilidade', 'Participação', 'accessibility', '#6179a1', [
      lesson('to-cif', 'Atividade e participação na CIF', 0, 14,
        'Relacione tarefas, envolvimento na vida social e condições do ambiente.',
        [
          ['Descrever a situação', 'A CIF oferece uma linguagem para descrever funcionalidade. Atividade se refere à execução de uma tarefa ou ação. Participação diz respeito ao envolvimento em situações da vida. Funções e estruturas corporais e fatores ambientais completam a leitura. O mesmo acontecimento pode ser examinado pela execução da tarefa e pelo papel que ela viabiliza.'],
          ['Reconhecer o contexto', 'Uma barreira dificulta o fazer ou o envolvimento. Um facilitador cria condições para eles. Esses efeitos dependem da pessoa e do cenário. Compare o que é possível em um ambiente de referência com o desempenho no ambiente em que a vida transcorre. A diferença ajuda a formular perguntas sobre apoio e acesso.']
        ],
        'Em sala silenciosa, João lê um bilhete. Na assembleia barulhenta, o aviso é apenas oral e ele perde a votação. Ler um item é uma atividade. O envolvimento na assembleia é a participação em questão.',
        'Uma pessoa percorre um corredor plano, mas não chega ao ensaio do coral que acontece em um mezanino sem acesso adequado. Que aspecto deve ser investigado?',
        'O trajeto até o mezanino atua como possível barreira ambiental à participação. Registre as condições do deslocamento e pergunte como a pessoa deseja participar do coral.',
        'cif', 'cif'),
      lesson('to-acesso', 'Barreiras, desenho universal e apoios', 1, 15,
        'Use situações de estudo e lazer para distinguir barreiras físicas, comunicacionais e atitudinais.',
        [
          ['Seguir o percurso completo', 'Mapeie como alguém fica sabendo do evento, faz a inscrição, entra, acompanha a atividade e manifesta sua opinião. Uma entrada acessível pode coexistir com uma inscrição que só aceita imagem com texto ilegível ao leitor de tela. O percurso aponta em qual etapa o acesso se perde.'],
          ['Planejar acesso desde o início', 'O desenho universal orienta a concepção de produtos e ambientes utilizáveis por uma diversidade de pessoas. Recursos individuais e adaptações específicas podem complementar esse planejamento. Inclua usuários com experiências diferentes e observe também barreiras atitudinais, como presumir incapacidade e decidir pela pessoa.']
        ],
        'Uma biblioteca divulga um debate por cartaz de imagem. Publicar os dados também em texto legível permite acesso por diferentes meios. Durante o evento, a equipe consulta diretamente quem solicitou apoio.',
        'Em uma palestra com rampas e elevador, os organizadores dizem que todo acompanhante deve responder pela pessoa com deficiência. Identifique uma barreira e proponha uma mudança.',
        'A exigência cria uma barreira atitudinal. Dirigir as perguntas à própria pessoa e oferecer a forma de comunicação escolhida por ela amplia a participação nas decisões.',
        'ta', 'lbi'),
      lesson('to-assistiva', 'Tecnologia assistiva em uso real', 2, 20,
        'Analise a adequação de um recurso a partir da finalidade, das preferências e do ambiente.',
        [
          ['Começar pelo que se quer fazer', 'Tecnologia assistiva pode envolver produtos, estratégias, serviços e práticas que favorecem funcionalidade e participação. Descreva a atividade escolhida, em quais contextos ocorre e quais recursos já funcionam. Preço e sofisticação técnica, por si sós, não indicam se uma solução será utilizável.'],
          ['Acompanhar a adoção', 'Compare alternativas com a pessoa e considere aprendizagem, manutenção, disponibilidade, conforto, privacidade e possibilidade de uso nos locais importantes. Depois da experiência, pergunte o que facilitou, o que atrapalhou e como o recurso entrou na rotina. A preferência pode mudar com o uso.']
        ],
        'Uma estudante prefere uma prancha de comunicação leve para o recreio e usa um aplicativo conectado em casa. A escolha varia conforme o parceiro, o ruído, o acesso à energia e a liberdade para circular.',
        'Um equipamento foi entregue, mas fica no armário. Proponha duas hipóteses que possam ser examinadas antes de atribuir o fato a “desinteresse”.',
        'Ele pode exigir carregamento indisponível no local ou não ajudar na atividade valorizada. Pergunte sobre uma tentativa concreta de uso e ouça qual alternativa a pessoa considera viável.',
        'ta', 'ta')
    ]),
    subject('redes', 'Território e redes de cuidado', 'Território e redes', 'users', '#868258', [
      lesson('to-territorio', 'O território vivido e as redes de apoio', 0, 13,
        'Mapeie lugares, vínculos e oportunidades que sustentam a participação comunitária.',
        [
          ['O que aparece no mapa', 'Território inclui trajetos, relações, conflitos e recursos que ganham sentido para pessoas e coletivos. Liste os espaços frequentados, quem está neles e como se chega até ali. Uma associação próxima pode ser desconhecida ou ter horário incompatível com o trabalho. O acesso precisa ser investigado com quem utiliza o lugar.'],
          ['Construir com os participantes', 'Em uma cartografia participativa, as próprias pessoas ajudam a decidir o que merece aparecer. Identifique apoios formais, como serviços, e informais, como vizinhos e redes culturais. Registre também os recursos que o grupo produz e o que deseja transformar.']
        ],
        'No mapa oficial há uma quadra a duas ruas da escola. No mapa dos jovens, o local de encontro é um ponto de ônibus coberto, pois a quadra fecha cedo. Os dois dados respondem a perguntas diferentes.',
        'Um jovem gostaria de apresentar suas músicas e o mapa só contém UBS, escola e assistência social. O que acrescentar?',
        'Perguntar quais coletivos culturais, praças, centros de juventude e pessoas de referência ele conhece e deseja procurar. Verificar horários, acolhimento e condições de deslocamento.',
        'social', 'social'),
      lesson('to-caps', 'Atenção psicossocial e vida comunitária', 1, 17,
        'Reconheça o papel dos CAPS e a ligação entre projetos de vida e cuidado no território.',
        [
          ['Um serviço em rede', 'Os Centros de Atenção Psicossocial são serviços comunitários do SUS que integram a Rede de Atenção Psicossocial. O cuidado pode envolver encontros individuais, atividades coletivas, articulações com outros serviços e com pessoas importantes para o usuário. Conhecer as atividades feitas fora do serviço amplia a compreensão das necessidades.'],
          ['Ler o sentido de uma oficina', 'Uma oficina pode favorecer convivência, expressão, autoria ou circulação pelo bairro. Pergunte qual dessas dimensões interessa ao participante e que oportunidades existem depois da oficina. Compare os registros de presença com o que as pessoas relatam ter conquistado em seus projetos.']
        ],
        'Em uma oficina de fotografia, uma participante deseja voltar a circular no bairro para registrar as feiras. A equipe combina com ela como acompanhar esse objetivo e dialoga com o coletivo local que ela escolheu.',
        'Por que contar apenas quantas fotografias foram produzidas pode deixar de fora o resultado prioritário desse caso?',
        'A quantidade retrata a produção da oficina. A prioridade da participante envolve circular no território. Seria preciso ouvir sua experiência e saber se conseguiu fazer os trajetos desejados.',
        'caps', 'caps'),
      lesson('to-pts', 'Articulação de equipe e projeto singular', 2, 21,
        'Examine prioridades compartilhadas, responsabilidades e revisão em um PTS.',
        [
          ['Transformar conversa em plano', 'O Projeto Terapêutico Singular reúne a compreensão de uma situação, metas negociadas, distribuição de responsabilidades e reavaliação. O usuário participa das decisões. A equipe dialoga com a rede e inclui familiares ou outras pessoas segundo as necessidades e os acordos pertinentes.'],
          ['Coordenar e revisar', 'Explicite quem fará cada contato, em qual prazo, como circularão as informações necessárias e quando haverá retorno. Se uma ação não acontece, investigue barreiras e reveja o plano junto com a pessoa. Serviços com funções diferentes podem compartilhar um objetivo e manter responsabilidades próprias.']
        ],
        'Uma jovem escolhe retomar estudos noturnos. Com sua participação, a equipe pactua verificar o transporte e conversar com a escola sobre matrícula. Ela decide que informações aceita compartilhar. O retorno fica marcado para a semana seguinte.',
        'No plano aparece apenas “encaminhar para a escola”. Acrescente dois elementos que permitam acompanhar o acordo.',
        'Definir quem consultará a escola e até qual data. Combinar como a jovem participará dessa conversa e quando avaliarão juntos se o contato ampliou suas possibilidades de estudo.',
        'pts', 'pts')
    ]),
    subject('etica', 'Ética e documentação', 'Ética', 'shield', '#95768e', [
      lesson('to-autonomia', 'Autonomia e consentimento', 0, 13,
        'Pratique a escuta de objetivos e o respeito às escolhas da pessoa atendida.',
        [
          ['Informação compreensível', 'Para participar de uma decisão, a pessoa precisa compreender a proposta, sua finalidade e as opções pertinentes. Prefira termos acessíveis e pergunte como ela entendeu a conversa. Reserve espaço para expressar dúvidas, concordar, recusar ou pedir tempo. A comunicação pode precisar de outros formatos.'],
          ['Reconhecer a decisão da pessoa', 'Apoio para se comunicar ou realizar tarefas é compatível com autonomia. Em uma situação didática com adulto capaz de decidir, dirija a conversa a ele, pergunte quem deseja envolver e registre as preferências relevantes. Uma diferença de opinião na família pede escuta e negociação.']
        ],
        'Um adulto prefere que a irmã organize os horários, mas quer escolher pessoalmente as atividades que têm sentido para ele. Essa forma de dividir tarefas expressa uma decisão própria.',
        'Uma pessoa diz que prefere pensar antes de participar de uma atividade em grupo. Como conduzir o diálogo?',
        'Verificar se ela recebeu informação suficiente, acolher seu tempo e combinar, se quiser, quando retomar a conversa. É possível perguntar o que tornaria a proposta mais compreensível ou pertinente.',
        'bioetica', 'etica'),
      lesson('to-registro', 'Registro descritivo e continuidade', 1, 17,
        'Diferencie observação, relato e interpretação ao escrever uma evolução.',
        [
          ['Registrar o que sustenta a decisão', 'O registro organiza as informações necessárias à assistência e à continuidade do acompanhamento. Descreva a situação, o que foi proposto, a participação observada, a resposta da pessoa e o próximo acordo. Siga as exigências profissionais de identificação e registro. Informações pessoais alheias à finalidade não acrescentam precisão.'],
          ['Identificar a fonte', 'Use formulações como “relatou”, “foi observado” e “a equipe considera a hipótese de” para distinguir evidências. Substitua adjetivos vagos ou moralizantes por acontecimentos verificáveis. Outra pessoa deve conseguir entender a base da interpretação e o que ainda precisa ser confirmado.']
        ],
        'No lugar de “pouco colaborativa”, um registro descreve que a participante preferiu acompanhar a primeira rodada, pediu a explicação por escrito e escolheu jogar na segunda.',
        'Reescreva “foi muito bem na oficina” com dados que permitam comparar o próximo encontro.',
        '“Na oficina de organização de compras, selecionou quatro itens da lista, pediu ajuda para comparar preços e disse que deseja repetir a tarefa na feira.” O registro combina desempenho observado e preferência relatada.',
        'registro', 'registro'),
      lesson('to-sigilo', 'Confidencialidade em discussão de casos', 2, 19,
        'Avalie finalidade, necessidade e possibilidade de identificação antes de compartilhar informações.',
        [
          ['Reconhecer dados identificáveis', 'Nome e foto são exemplos evidentes. Em uma comunidade pequena, a combinação de cargo, bairro, evento e data pode revelar quem participou. A discussão acadêmica pode usar um caso ficcional composto para preservar o problema de aprendizagem e reduzir a exposição de pessoas reais.'],
          ['Delimitar a comunicação', 'A troca de informações para uma finalidade assistencial tem destinatários e contexto próprios. Para uma apresentação, aula ou publicação, é necessário examinar a finalidade, a autorização aplicável e os deveres éticos, de proteção de dados e institucionais. Um relato a colegas também exige cuidado com ambientes, canais e acesso.']
        ],
        'Em uma reunião aberta, mencionar “o único motorista da ambulância do distrito” pode identificar o usuário sem citar o nome. Num exercício de raciocínio, a profissão pode sequer ser necessária.',
        'Um estudante quer projetar a captura de tela de uma conversa real para ilustrar uma dúvida comum. Que alternativa preserva o objetivo pedagógico?',
        'Construir um diálogo inteiramente ficcional que mantenha a dúvida estudada e elimine identificadores. Se houver motivo para utilizar material real, discutir previamente com a supervisão os requisitos éticos aplicáveis.',
        'sigilo', 'etica')
    ]),
    subject('evidencia', 'Prática baseada em evidências', 'Evidências', 'search', '#567f8d', [
      lesson('to-pico', 'Formular uma pergunta com PICO', 0, 14,
        'Construa uma pergunta pesquisável sobre uma intervenção e um resultado importante.',
        [
          ['Quatro elementos', 'Para uma pergunta comparativa de intervenção, P representa população ou problema, I a intervenção, C o comparador e O o desfecho. Desfecho é aquilo que será observado para julgar a mudança. Escolha um resultado importante para as pessoas, explicite uma alternativa realista e evite encaixar à força perguntas qualitativas nesse formato.'],
          ['Da frase à busca', 'Comece por dois ou três conceitos essenciais e liste seus sinônimos. Em muitas bases, OR reúne alternativas do mesmo conceito, e AND exige a presença de grupos distintos. Incluir todos os elementos de uma vez pode restringir excessivamente a pesquisa. Leia títulos e resumos e refine a estratégia.']
        ],
        'Entre universitários com dificuldades para organizar a rotina de estudos (P), um planejamento semanal construído em grupo (I), comparado ao material escrito habitual (C), muda a participação em atividades acadêmicas escolhidas (O)?',
        'Em “para estudantes, agenda visual comparada à agenda habitual melhora a entrega de atividades?”, identifique comparador e desfecho.',
        'O comparador é a agenda habitual. O desfecho é a entrega de atividades, que pode ser operacionalizada como a proporção entregue no prazo durante um período definido.',
        'pico', 'pico'),
      lesson('to-vies', 'Ler métodos, resultados e incerteza', 1, 19,
        'Avalie como a seleção, as perdas e a comparação influenciam um resultado de pesquisa.',
        [
          ['Comparar com o que teria acontecido', 'Uma melhora entre o começo e o fim de um projeto pode envolver a intervenção, passagem do tempo ou mudanças simultâneas. Ao ler um estudo, veja quem entrou, que comparação foi feita, como os grupos foram formados e quem saiu antes do fim. Perdas relacionadas ao resultado podem alterar a estimativa.'],
          ['Separar precisão e viés', 'Um intervalo de confiança expressa a incerteza estatística em torno de uma estimativa sob as condições da análise. Um intervalo largo pode ser compatível com efeitos diferentes. Um intervalo estreito não corrige um método enviesado. Considere tamanho do efeito, relevância e limitações antes de resumir o achado.']
        ],
        'Em um grupo de 20 estudantes, dez abandonam uma oficina por conflito de horários. Os dez que terminam avaliam positivamente a experiência. Esse dado descreve os respondentes e deixa incerteza sobre o conjunto inicialmente inscrito.',
        'Um relatório mostra um grande ganho após um programa sem grupo comparador. Formule uma conclusão compatível com o desenho.',
        '“Os participantes avaliados tiveram melhora após o programa. Sem comparação adequada, o estudo não permite isolar o efeito do programa de outras mudanças durante o período.”',
        'revisao', 'revisao'),
      lesson('to-transferir', 'Aplicar evidências a outro contexto', 2, 22,
        'Pondere certeza, aplicabilidade, recursos e valores em uma decisão compartilhada.',
        [
          ['Examinar a distância entre os cenários', 'Compare a população estudada, a intervenção que de fato foi entregue, os recursos exigidos e os desfechos avaliados com a situação em discussão. Uma síntese com resultados favoráveis ainda pode oferecer informação indireta quando a população ou a ocupação de interesse difere substancialmente.'],
          ['Tornar a decisão revisável', 'Apresente benefício esperado, custos, dificuldades e incertezas em linguagem acessível. Pergunte quais resultados a pessoa ou o coletivo prioriza. Se uma alternativa for escolhida, defina o que acompanhar e quando rever a decisão. A direção do efeito médio de um estudo não determina a experiência individual.']
        ],
        'Um programa universitário utilizou encontros diurnos semanais e internet contínua. Em um curso noturno com estudantes trabalhadores, transporte, tempo e conectividade mudam a viabilidade. A equipe investiga essas diferenças com os estudantes.',
        'Uma revisão encontra pequena melhora em um teste de velocidade, mas a prioridade local é participar das aulas. O que falta para apoiar a decisão?',
        'Verificar se o teste representa o desfecho valorizado, se houve medidas diretas de participação, quão certos são os resultados e que custos e adaptações seriam necessários no contexto local.',
        'revisao', 'grade')
    ])
  ];
  // Each row contains the answer, followed by three alternatives and feedback.
  const questionGroups = {
    'to-ocupacao': [
      ['Duas pessoas passam a tarde no mesmo ateliê. Qual informação melhor explica o sentido ocupacional dessa experiência para cada uma?', 'O que cada pessoa busca ali e como a atividade se encaixa em sua vida.', 'O número de materiais disponíveis no armário.', 'A quantidade de horas de abertura do ateliê.', 'A ordem em que a instrutora distribui os materiais.', 'O sentido aparece na história, nos vínculos e nos objetivos de quem participa. Os outros dados caracterizam o ambiente, mas não esclarecem por que a atividade importa.'],
      ['Uma pessoa aposentada relata cuidar da horta e encontrar vizinhos na praça. Como interpretar essas atividades?', 'São ocupações cotidianas que podem sustentar papéis e vínculos.', 'São ocupações apenas se gerarem renda.', 'Só podem ser analisadas se ocorrerem em serviço de saúde.', 'Indicam, por si, que todas as suas prioridades já foram atendidas.', 'Ocupações abrangem afazeres com diferentes finalidades. Renda e local de realização não definem sozinhos seu valor para a pessoa.'],
      ['Uma jovem deseja voltar a cozinhar com a avó. Qual pergunta permite compreender o que ela quer recuperar?', '“Qual parte desse momento com sua avó faz mais falta?”', '“Quanto custaria comprar pronta a mesma refeição?”', '“Qual utensílio é o mais caro da cozinha?”', '“Quantos passos tem a receita segundo o livro?”', 'A primeira pergunta abre espaço para falar do vínculo, da autoria e de outras experiências que podem orientar a meta.']
    ],
    'to-perfil': [
      ['Qual anotação contém uma prioridade expressa pela própria pessoa?', '“Gostaria de voltar a escolher meus livros na biblioteca do bairro.”', '“O familiar considera que o principal é aumentar a rapidez.”', '“A equipe pretende preencher uma escala na próxima visita.”', '“A recepção marcou retorno para daqui a duas semanas.”', 'A frase da pessoa identifica a ocupação desejada e seu contexto. As demais expressam expectativas de terceiros ou organização do serviço.'],
      ['Uma mulher relata usar o ônibus sozinha aos sábados. Uma vizinha diz que ela sempre pede companhia durante a semana. Como aprofundar a entrevista?', 'Explorar horários, trajetos, apoios e preferências em cada situação.', 'Adotar a descrição da vizinha por abranger mais dias.', 'Tratar o relato da mulher como um erro de memória já confirmado.', 'Registrar uma média dos relatos e encerrar a investigação.', 'As duas descrições podem ser verdadeiras em condições distintas. Investigar o contexto esclarece a aparente divergência.'],
      ['Qual é a melhor forma de encerrar a primeira entrevista de perfil ocupacional?', 'Resumir as prioridades ouvidas e perguntar se a pessoa deseja corrigir ou acrescentar algo.', 'Assumir que o primeiro problema mencionado será a prioridade final.', 'Excluir fatores de apoio para manter o foco nas dificuldades.', 'Converter os interesses em metas sem confirmar se são relevantes.', 'A devolutiva permite validar a interpretação e incluir elementos que a narrativa inicial deixou de fora.']
    ],
    'to-meta': [
      ['Qual indicador se aproxima mais da meta “voltar a participar da roda de leitura do bairro”?', 'Participação no encontro escolhido e percepção da experiência pela pessoa.', 'Quantidade de folhetos entregues na unidade.', 'Total de reuniões preparatórias feitas pela equipe.', 'Número de itens em um teste de vocabulário isolado.', 'O indicador verifica a ocupação priorizada em seu contexto e inclui o ponto de vista de quem participa.'],
      ['Uma estudante quer iniciar trabalhos em grupo sem que a irmã faça os convites. Qual informação define a linha de base?', 'Como os grupos são formados hoje e que apoio a estudante usa nessa etapa.', 'Quantas sessões a escola planeja oferecer no próximo semestre.', 'Qual meta foi usada com outro estudante no ano anterior.', 'Qual aplicativo de mensagens está disponível na região.', 'A linha de base descreve o desempenho atual em condições conhecidas. Assim é possível compará-lo com o que ocorrerá depois.'],
      ['Um jovem atingiu a meta acordada, mas relata que o resultado perdeu importância. Qual conduta expressa planejamento centrado nele?', 'Revisitar suas prioridades e negociar a continuidade ou uma nova meta.', 'Manter a meta até cessarem todas as atividades do serviço.', 'Considerar que esse relato invalida todas as medidas anteriores.', 'Substituir automaticamente a meta pela preferência da equipe.', 'Prioridades podem mudar. O resultado alcançado continua registrável e o planejamento seguinte precisa acolher o que agora importa ao jovem.']
    ],
    'to-etapas': [
      ['Qual registro descreve um passo observável na tarefa de usar o catálogo de uma biblioteca?', 'Depois de localizar o título, copiou o código de localização do exemplar.', 'Teve uma atitude inadequada diante do catálogo.', 'Provavelmente não se interessa mais por leitura.', 'Mostrou uma personalidade dependente de tecnologia.', 'Copiar o código é uma ação verificável. As demais alternativas atribuem intenções ou características sem evidências suficientes.'],
      ['Uma pessoa sabe escolher os produtos, mas a máquina de autoatendimento encerra a tela antes que confirme a compra. Qual exigência merece análise imediata?', 'O tempo permitido para ler e confirmar cada tela.', 'A quantidade de armários no estoque da loja.', 'A preferência musical durante o deslocamento.', 'A formação acadêmica de quem instalou o terminal.', 'O relato localiza o obstáculo na transição entre leitura e confirmação. O tempo de exibição é uma condição que pode ser observada.'],
      ['Ao comparar duas maneiras de preparar a mesa, as sequências diferem e ambas funcionam. Qual interpretação é mais adequada?', 'Os hábitos e os objetos disponíveis podem produzir sequências eficazes diferentes.', 'Uma das sequências deve ser considerada falha por divergir da lista original.', 'A etapa final deixa de importar se os utensílios forem iguais.', 'As preferências só têm valor se todos seguirem a mesma sequência.', 'Uma análise descreve o que a tarefa exige e como acontece em contexto. Uma lista convencional não esgota as estratégias possíveis.']
    ],
    'to-adaptar': [
      ['Uma oficina mantém o mesmo jogo e passa de duas opções de escolha para quatro. O que foi graduado?', 'A demanda de decisão entre alternativas.', 'A altura do mobiliário utilizado.', 'A autorização da pessoa para participar.', 'A iluminação disponível no espaço.', 'Variar a quantidade de opções altera uma exigência da tarefa e permite observar como a pessoa responde a ela.'],
      ['Uma pessoa quer continuar assinando os cartões que produz, mas o material fica fora do seu alcance. Qual mudança preserva melhor autoria e propósito?', 'Reorganizar a posição do material com ela e observar se consegue assinar como deseja.', 'Solicitar que alguém assine todos os cartões por ela sem consultar sua preferência.', 'Trocar a produção de cartões por uma atividade sem escrita.', 'Contar os cartões prontos como único critério de sucesso.', 'A mudança ambiental proposta atua na barreira relatada e mantém a ação que a pessoa escolheu realizar.'],
      ['Na mesma tentativa, a equipe troca as ferramentas, reduz as etapas e muda o parceiro. O resultado melhora. O que se pode concluir?', 'Houve melhora nessa combinação e a contribuição isolada de cada mudança permanece incerta.', 'A ferramenta nova foi a única causa possível.', 'A redução de etapas deve produzir o mesmo resultado com todas as pessoas.', 'O parceiro não pode ter influenciado a experiência.', 'Variar várias condições simultaneamente impede atribuir a melhora a um único componente com a observação disponível.']
    ],
    'to-brincar': [
      ['Uma criança permanece perto da roda sem entrar. Qual dado ajuda mais a distinguir escolha de barreira à participação?', 'Como expressa sua vontade e o que acontece quando recebe um convite compreensível.', 'O número de brinquedos guardados no armário da diretoria.', 'A média de idade da equipe de limpeza.', 'A cor escolhida pelo adulto para marcar o chão.', 'A observação da oportunidade oferecida, somada à perspectiva da criança, permite compreender a situação sem presumir intenção.'],
      ['Ao descrever uma brincadeira de faz de conta, qual registro identifica participação na construção do enredo?', 'A criança sugeriu que a caixa fosse um ônibus e os colegas negociaram os papéis.', 'A criança segurou a mesma caixa por dois minutos.', 'A caixa media quarenta centímetros de largura.', 'O adulto comprou a caixa em uma loja próxima.', 'Sugerir um significado e negociar papéis mostra agência e envolvimento com os pares, além do manuseio do objeto.'],
      ['Qual comparação ajuda a investigar se a explicação oral das regras está dificultando o brincar?', 'Observar o mesmo jogo em condições semelhantes, com e sem apoio visual compreensível.', 'Comparar jogos diferentes conduzidos por pessoas diferentes em cidades diferentes.', 'Contar somente quantas crianças estão matriculadas na escola.', 'Presumir a origem da dificuldade pelo nome de um diagnóstico.', 'A comparação focaliza o modo de apresentar a regra e permite relacionar mudanças ao que a criança faz e comunica.']
    ],
    'to-cif': [
      ['Um corredor de referência é percorrido com facilidade, mas a calçada habitual está bloqueada. Que diferença a CIF ajuda a descrever?', 'O que se realiza em condição de referência e o desempenho no ambiente habitual.', 'Uma alteração obrigatória da estrutura corporal entre os dois locais.', 'Apenas a distância geográfica entre residência e serviço.', 'A classificação econômica da pessoa pela velocidade de marcha.', 'A diferença entre condições aponta para a influência do ambiente. O bloqueio pode restringir o que acontece na vida cotidiana.'],
      ['Em um caso sobre participar da eleição do grêmio, qual descrição focaliza o envolvimento em uma situação de vida?', 'A estudante participou da assembleia e apresentou sua proposta à turma.', 'O papel usado para votação pesava cinco gramas.', 'A urna foi colocada a dois metros da mesa.', 'A cédula tinha três linhas impressas.', 'Apresentar uma proposta e participar da assembleia descreve envolvimento social em uma situação concreta.'],
      ['Em um evento, legendas permitem a uma participante acompanhar as falas. Como analisar as legendas nessa situação?', 'Como um facilitador ambiental para o acesso à comunicação.', 'Como uma mudança na estrutura corporal da participante.', 'Como o diagnóstico que determina todas as suas atividades.', 'Como evidência suficiente de que todo o prédio é acessível.', 'O recurso modifica o acesso à informação naquele contexto. Outras dimensões da acessibilidade precisam de avaliação própria.']
    ],
    'to-acesso': [
      ['O local de uma palestra tem entrada acessível, mas o único convite é uma imagem ilegível por leitor de tela. Qual etapa do percurso apresenta a barreira descrita?', 'Acesso à informação sobre o evento.', 'Deslocamento no interior do auditório.', 'Distribuição física das cadeiras da primeira fila.', 'Tempo de saída pela porta principal.', 'A pessoa pode perder a oportunidade de participar antes mesmo de chegar. A barreira indicada está na divulgação.'],
      ['Qual decisão se aproxima de planejar segundo o desenho universal?', 'Projetar desde o início um formulário utilizável por teclado e com rótulos compreensíveis.', 'Criar primeiro um formulário incompatível e aguardar reclamações.', 'Exigir atendimento por outra pessoa para quem usa tecnologia assistiva.', 'Oferecer a mesma interface sem observar como públicos diferentes a utilizam.', 'Antecipar diferentes formas de interação incorpora diversidade ao projeto e pode reduzir a necessidade de correções posteriores.'],
      ['Em um conselho de bairro, os demais membros falam sempre com o acompanhante de Ana. Que mudança aborda a barreira atitudinal?', 'Dirigir a fala a Ana e perguntar como prefere se comunicar e participar.', 'Solicitar que o acompanhante vote todas as vezes.', 'Instalar uma placa nova e conservar a mesma prática de diálogo.', 'Dispensar Ana das decisões para reduzir a duração da reunião.', 'A barreira está em presumir que outra pessoa deve decidir por ela. Oferecer a forma de comunicação preferida favorece o exercício da escolha.']
    ],
    'to-assistiva': [
      ['Ao comparar dois recursos de comunicação, qual critério deve orientar a escolha no caso de uma estudante?', 'Adequação à comunicação que ela deseja realizar nos lugares em que participa.', 'Maior quantidade de funções anunciadas pelo fabricante.', 'Preferência da equipe pelo modelo lançado mais recentemente.', 'Preço mais elevado como indicador de participação futura.', 'O teste precisa considerar usos reais, ambiente e preferência da estudante. Características técnicas têm valor em relação a essa finalidade.'],
      ['Um recurso foi usado no laboratório, mas deixou de ser utilizado em casa. Qual pergunta investiga melhor sua adoção?', '“Conte como foi a última tentativa de usá-lo em casa e o que dificultou ou facilitou.”', '“Você aceita que o laboratório já comprovou a adequação em casa?”', '“Podemos concluir que a família esqueceu de colaborar?”', '“Qual modelo mais caro devemos escolher sem testá-lo?”', 'A narrativa de uso ajuda a identificar barreiras de rotina, manutenção, aprendizado e preferência que não apareciam no laboratório.'],
      ['Que indicador avalia melhor o efeito de um recurso para participar das decisões de uma associação?', 'Frequência e satisfação com a expressão das próprias opiniões nas reuniões escolhidas.', 'Quantidade de baterias vendidas pelo fornecedor.', 'Número de unidades guardadas no depósito do serviço.', 'Tempo que a equipe levou para abrir a embalagem.', 'O desfecho acompanha a finalidade acordada e inclui a experiência da pessoa no contexto em que o recurso deveria ajudar.']
    ],
    'to-territorio': [
      ['O mapa da equipe inclui todos os serviços públicos, mas a principal rede de convivência dos jovens está ausente. Qual passo amplia o mapa?', 'Convidá-los a indicar pessoas, lugares e percursos que têm importância em seu cotidiano.', 'Adicionar apenas os endereços com cadastro administrativo.', 'Usar distância em linha reta como medida única de acesso.', 'Remover os lugares frequentados fora do horário comercial.', 'A cartografia participativa incorpora o território vivido, que inclui relações e usos do espaço pouco visíveis nos cadastros.'],
      ['Uma vizinha acompanha alguém semanalmente à feira por escolha de ambos. Como esse vínculo pode aparecer no mapa?', 'Como apoio informal que pode ter relevância no cotidiano.', 'Como serviço público obrigatório do município.', 'Como fator sem interesse porque ocorre fora da unidade.', 'Como garantia de disponibilidade em qualquer horário.', 'Redes informais também sustentam a participação. Sua disponibilidade e o interesse de quem está envolvido devem ser verificados.'],
      ['Uma praça próxima permanece vazia durante as atividades de um coletivo. Qual hipótese merece investigação com os moradores?', 'Horários de abertura, regras de uso e acesso podem não corresponder às necessidades do grupo.', 'A proximidade física já demonstra acesso suficiente.', 'A falta de uso comprova que o coletivo perdeu interesse cultural.', 'Somente instituições de saúde podem sediar encontros comunitários.', 'Distância é apenas uma dimensão. Condições de acesso e relações locais podem mudar a possibilidade de utilizar o espaço.']
    ],
    'to-caps': [
      ['Qual ação ilustra a articulação do CAPS com a vida comunitária?', 'Apoiar, com a pessoa, o vínculo com um coletivo cultural que ela deseja frequentar.', 'Restringir todos os objetivos às atividades dentro do serviço.', 'Usar presença nas consultas como único indicador de vida comunitária.', 'Transferir a definição dos projetos de vida integralmente à equipe.', 'Os CAPS integram uma rede territorial. A ação descrita articula cuidado e oportunidades valorizadas pela pessoa em seu cotidiano.'],
      ['A prioridade de uma participante da oficina de rádio é voltar a entrevistar pessoas no bairro. Qual registro permite acompanhar esse projeto?', 'Relato sobre as entrevistas desejadas e realizadas e condições encontradas no bairro.', 'Número de canetas compradas no mês pela unidade.', 'Total de profissionais inscritos em uma capacitação interna.', 'Tamanho da sala em que a equipe guardou o gravador.', 'A finalidade escolhida envolve circulação e interação. O registro acompanha esses acontecimentos e os obstáculos sentidos pela participante.'],
      ['Dois participantes da mesma oficina de música descrevem objetivos diferentes. Como avaliar os resultados?', 'Pactuar indicadores ligados ao que cada pessoa e o grupo consideram importante.', 'Usar apenas a duração das canções para ambos.', 'Considerar que objetivos diferentes tornam a oficina inviável.', 'Tratar presença como substituto de toda experiência relatada.', 'Uma mesma atividade pode apoiar objetivos distintos, como criação, convivência ou circulação. Indicadores precisam refletir essa diversidade.']
    ],
    'to-pts': [
      ['Qual plano reúne elementos de um Projeto Terapêutico Singular?', 'Metas pactuadas com o usuário, responsabilidades distribuídas e reunião para reavaliar.', 'Uma lista de encaminhamentos impressos sem retorno combinado.', 'Um horário padrão idêntico para pessoas com o mesmo diagnóstico.', 'A soma de procedimentos registrados sem discussão entre participantes.', 'O PTS articula compreensão da situação, metas, responsabilidades e revisão com participação da pessoa e da equipe.'],
      ['Duas equipes fizeram o mesmo contato e ninguém verificou o transporte acordado. Que problema de organização está mais evidente?', 'As responsabilidades e o acompanhamento das ações ficaram indefinidos.', 'As equipes precisavam necessariamente ter a mesma profissão.', 'O usuário deveria ter sido retirado do planejamento.', 'A existência de duas equipes impede um objetivo comum.', 'Explicitar responsáveis, prazos e retorno reduz duplicação e ajuda a identificar ações que ficaram sem acompanhamento.'],
      ['Um encaminhamento não levou ao retorno às aulas, e a pessoa relata incompatibilidade de horário. Qual é o próximo passo mais coerente?', 'Reexaminar o obstáculo com ela e renegociar as alternativas do plano.', 'Registrar abandono sem ouvir como foi a tentativa.', 'Repetir o mesmo encaminhamento sem verificar as condições.', 'Encerrar o acompanhamento ao confirmar que o papel foi entregue.', 'O objetivo era voltar a estudar. A entrega do encaminhamento é uma ação intermediária e a nova barreira orienta a revisão do PTS.']
    ],
    'to-autonomia': [
      ['Um adulto pede que o irmão marque os horários, mas quer decidir pessoalmente as atividades. O que essa situação ilustra?', 'Autonomia para escolher como distribuir tarefas e receber apoio.', 'Incapacidade decisória confirmada pela ajuda no agendamento.', 'Necessidade de retirar o adulto da discussão sobre metas.', 'Obrigação de decidir sem consultar outras pessoas.', 'Apoio para executar uma tarefa pode fazer parte de uma decisão autônoma. Capacidade de escolher e execução sem ajuda são dimensões diferentes.'],
      ['Uma participante pede mais tempo antes de aderir a um grupo. Qual resposta respeita o consentimento?', 'Oferecer esclarecimentos e combinar se e quando ela deseja voltar ao assunto.', 'Tratar o silêncio como concordância e registrar a inscrição.', 'Dizer que a pergunta compromete o vínculo com a equipe.', 'Convidar um familiar a decidir no lugar dela sem discutir sua vontade.', 'A decisão informada inclui oportunidade para compreender, fazer perguntas, recusar ou adiar uma escolha.'],
      ['Em uma explicação importante, qual pergunta ajuda a verificar compreensão?', '“Com suas palavras, como você entendeu as opções e o que aconteceria em cada uma?”', '“Posso considerar que você entendeu porque assinou a lista?”', '“Seu acompanhante pode ouvir por vocês dois?”', '“O material contém termos técnicos, então podemos encerrar?”', 'A reformulação pela pessoa revela dúvidas e permite adaptar a explicação de maneira respeitosa.']
    ],
    'to-registro': [
      ['Qual registro separa adequadamente relato e observação?', '“Relatou usar o ônibus com uma amiga. Hoje, foi observada consultando o mapa do trajeto.”', '“Certamente usa qualquer linha sozinha, pois sabe ler.”', '“É dependente, como toda pessoa que pede companhia.”', '“Seu relato prova que realiza todos os trajetos sem dificuldade.”', 'O primeiro registro identifica a origem de cada informação e evita generalizar a partir de uma ação pontual.'],
      ['Qual reescrita de “paciente resistente” mantém o acontecimento em termos verificáveis?', '“Recusou a atividade em grupo e pediu conversar sobre opções individuais.”', '“Possui personalidade que dificulta todo o acompanhamento.”', '“Não reconhece que o grupo é a única alternativa.”', '“Mostrou desinteresse por qualquer proposta presente ou futura.”', 'Descrever a recusa e o pedido apresenta fatos pertinentes e preserva a possibilidade de investigar as razões com a pessoa.'],
      ['Um colega precisa dar continuidade à meta de voltar à biblioteca. Que evolução é mais informativa?', 'Descrever o trajeto tentado, o apoio utilizado, a experiência relatada e o próximo acordo.', 'Registrar apenas “atendimento realizado” e o nome da sala.', 'Transcrever assuntos familiares sem relação com o objetivo.', 'Copiar um texto genérico usado no mês anterior sem verificar os fatos.', 'Uma evolução contextualizada comunica desempenho, condições e próximos passos, sustentando a continuidade do cuidado.']
    ],
    'to-sigilo': [
      ['Em uma cidade pequena, qual informação pode identificar uma pessoa mesmo com o nome retirado?', 'A combinação de ocupação rara, bairro e data de um evento conhecido.', 'O nome de uma técnica descrita em um livro-texto.', 'Uma pergunta fictícia sobre planejamento de estudos.', 'O total nacional de serviços em uma tabela agregada.', 'Detalhes indiretos combinados podem permitir reconhecimento. O cuidado com confidencialidade considera o contexto de quem recebe a informação.'],
      ['Para ensinar uma dúvida frequente, o professor não precisa do caso real. Qual material é mais adequado?', 'Um caso inteiramente ficcional que preserve o problema de aprendizagem.', 'Uma foto do prontuário com o nome coberto, mantendo todos os outros detalhes.', 'Uma gravação pessoal do atendimento encaminhada ao grupo da turma.', 'O endereço da família para tornar a descrição mais concreta.', 'O caso ficcional permite discutir o raciocínio e elimina a necessidade de expor dados de uma pessoa atendida.'],
      ['O que deve orientar a troca de informações sobre uma pessoa entre serviços envolvidos no seu cuidado?', 'Finalidade assistencial, pertinência, destinatários adequados e regras de confidencialidade aplicáveis.', 'Disponibilidade do canal usado pela maior quantidade de pessoas.', 'Interesse informal de profissionais sem vínculo com o acompanhamento.', 'Desejo de encaminhar o arquivo completo para evitar selecionar dados.', 'A articulação da rede exige definir o que é necessário, para quem e em quais condições a comunicação é legítima e segura.']
    ],
    'to-pico': [
      ['Em “agenda visual versus agenda convencional para melhorar a entrega de tarefas por estudantes”, qual é o O do PICO?', 'Entrega de tarefas pelos estudantes.', 'Estudantes participantes.', 'Agenda visual.', 'Agenda convencional.', 'O corresponde ao desfecho escolhido para avaliar mudança. Estudantes são a população e os dois tipos de agenda formam a comparação.'],
      ['Qual pergunta é mais adequada ao formato PICO de intervenção?', 'Entre estudantes, planejamento em grupo comparado ao individual muda a participação nas aulas?', 'Qual é a história da criação de uma associação de bairro?', 'O que significa voltar à escola para uma pessoa específica?', 'Como um grupo descreve sua identidade em relatos de vida?', 'A primeira pergunta define população, duas abordagens e um desfecho. As demais perguntas podem exigir métodos históricos ou qualitativos.'],
      ['Usando uma base que aceita operadores booleanos, o que OR faz entre dois sinônimos?', 'Recupera registros que contenham pelo menos um dos termos.', 'Exige que os dois apareçam juntos em todos os registros.', 'Exclui automaticamente o segundo termo dos resultados.', 'Ordena os artigos pela certeza metodológica.', 'OR amplia o conjunto dentro de um conceito. AND pode combinar esse conjunto a outro conceito, como a população estudada.']
    ],
    'to-vies': [
      ['Um grupo sem comparação melhora após várias reuniões. Qual conclusão os dados permitem?', 'Houve melhora observada no grupo, com incerteza sobre a contribuição exclusiva das reuniões.', 'As reuniões explicam necessariamente toda a mudança.', 'Sem grupo comparador é impossível até descrever o que foi observado.', 'Todas as diferenças entre participantes deixaram de ter importância.', 'Antes e depois descrevem uma mudança temporal. Outras mudanças concomitantes e a evolução natural impedem atribuição causal segura.'],
      ['Em um estudo, desistiram sobretudo as pessoas que acharam a atividade difícil. Como isso pode afetar o relato dos concluintes?', 'A avaliação final pode representar de forma desproporcional quem teve melhor experiência.', 'As perdas tornam garantida a equivalência entre respondentes e desistentes.', 'A satisfação dos desistentes passa a ser conhecida indiretamente.', 'Aumentar o número de casas decimais corrige o problema.', 'Se a saída se relaciona ao resultado, a amostra final pode diferir sistematicamente da inicial, criando risco de viés.'],
      ['Uma estimativa tem intervalo de confiança estreito, mas a seleção dos grupos foi tendenciosa. O que se deve considerar?', 'Há precisão estatística aparente, mas o viés sistemático continua relevante.', 'A precisão exclui automaticamente qualquer viés de seleção.', 'Um intervalo estreito prova aplicabilidade universal.', 'O intervalo informa sozinho se a mudança vale a pena para a pessoa.', 'Precisão e validade são dimensões diferentes. Reduzir a incerteza aleatória não corrige uma comparação sistematicamente distorcida.']
    ],
    'to-transferir': [
      ['Uma pesquisa usou internet estável e encontros no horário comercial. O serviço local atende pessoas sem conexão contínua que trabalham nesse período. Qual questão ganha prioridade?', 'Viabilidade e aplicabilidade da intervenção no contexto local.', 'Número de páginas do relatório publicado.', 'Quantidade de logotipos presentes no material de divulgação.', 'Posição do estudo em uma busca por ordem alfabética.', 'Recursos e horários podem mudar tanto o acesso quanto o modo de entregar a intervenção e precisam ser discutidos com quem participaria.'],
      ['A revisão mediu velocidade de execução, mas a comunidade valoriza participação em reuniões. Qual limitação é mais pertinente?', 'O desfecho estudado pode representar apenas indiretamente a participação valorizada.', 'Velocidade e participação serão sempre equivalentes.', 'A revisão passa a não conter dado algum sobre velocidade.', 'Qualquer desfecho mensurável deve substituir a prioridade local.', 'Uma mudança em um teste pode não se traduzir no envolvimento cotidiano desejado. Procure medidas diretas e discuta a incerteza.'],
      ['Ao discutir um resultado médio promissor com um coletivo, qual estratégia integra evidências e valores?', 'Apresentar efeitos, incertezas e custos, ouvir prioridades e acordar como rever a escolha.', 'Adotar o programa antes de investigar se o resultado importa ao coletivo.', 'Usar a média do estudo como previsão exata para cada participante.', 'Ignorar experiências locais sempre que houver uma revisão publicada.', 'A decisão combina evidência disponível, contexto, preferências e acompanhamento dos resultados que importam.']
    ]
  };
  const questions = [];
  // A fixed mixed key keeps answers reproducible after a saved attempt is resumed.
  const answerPositions = [1, 3, 0, 2, 3, 1, 2, 0, 2, 0, 3, 1];
  for (const area of subjects) {
    for (const item of area.lessons) {
      const rows = questionGroups[item.id];
      rows.forEach(([prompt, answer, first, second, third, explanation], index) => {
        const correct = answerPositions[questions.length % answerPositions.length];
        const options = [first, second, third];
        options.splice(correct, 0, answer);
        questions.push({id: item.id + '-q' + (index + 1), subject: area.id, lesson: item.id, prompt, options, correct, explanation});
      });
    }
  }
  window.STUDY_CONTENT = {
    subjects, questions, sources: Object.values(sources),
    exam: {
      title: 'Simulado integrado de Terapia Ocupacional',
      minutes: 60,
      distribution: {fundamentos: 5, analise: 5, participacao: 5, redes: 5, etica: 5, evidencia: 5},
      note: 'Avaliação autoral de aprendizagem com 30 questões de quatro alternativas. São cinco questões por disciplina e 60 minutos para resolver os casos e revisar as respostas.',
      source: sources.usp
    }
  };
})();

(() => {
  'use strict';
  const course = window.STUDY_CONTENT;
  const ref = (title, url) => ({title, url});
  const additionalSources = {
    escola: ref('CREFITO-3 · Terapia Ocupacional em contextos escolares', 'https://www.crefito3.org.br/dsn/pdfs/acervo-publicacoes/2025/cartilha-to-contextos-escolares.pdf'),
    envelhecer: ref('OPAS/OMS · Envelhecimento saudável', 'https://www.paho.org/pt/envelhecimento-saudavel'),
    trabalho: ref('Revista de Terapia Ocupacional da USP · Retorno e permanência no trabalho', 'https://revistas.usp.br/rto/pt_BR/article/view/119231'),
    cultura: ref('UFSCar · Acesso da população idosa ao território da cultura', 'https://www.cadernosdeterapiaocupacional.ufscar.br/index.php/cadernos/article/view/486'),
    economia: ref('IdeiaSUS Fiocruz · Experiências de economia solidária e saúde mental', 'https://ideiasus.fiocruz.br/postagem/sonhar-coletivo-experiencias-de-economia-solidaria-na-reinvencao-da-vida/'),
    resultados: ref('AOTA · Avaliação de resultados em Terapia Ocupacional (em inglês)', 'https://www.aota.org/practice/domain-and-process/outcomes')
  };
  course.sources.push(...Object.values(additionalSources));
  const existing = Object.fromEntries(course.subjects.flatMap(area => area.lessons.map(item => [item.id, item])));
  const watch = (title, id) => ref(title, 'https://www.youtube.com/watch?v=' + id);
  const schoolVideo = watch('Atuação do terapeuta ocupacional no contexto escolar', 'wMu6nGqqmDI');
  const ageingVideo = watch('O papel da Terapia Ocupacional no dia a dia das pessoas idosas', 'pSXc2teoB6A');
  const workVideo = watch('Terapia Ocupacional na saúde do trabalhador · Natalia Alonso', 'RRFidMF2_-0');
  const outcomesVideo = watch('Como mensurar desfechos em saúde relevantes para o paciente', 'xKd9B8T0wZ0');
  function add(areaId, id, title, level, minutes, summary, sections, example, task, answer, video, source) {
    course.subjects.find(area => area.id === areaId).lessons.push({
      id, title, level, minutes, summary, sections: sections.map(([title, text]) => ({title, text})),
      example, task, answer, video, source
    });
  }
  add('fundamentos', 'to-envelhecer', 'Envelhecer e escolher como viver o dia', 'Intermediário', 17,
    'Reconstrua o cotidiano de uma pessoa idosa após uma mudança de papel na família.',
    [
      ['Escutar a história de hoje', 'A idade informa há quantos anos alguém vive e diz pouco sobre o cotidiano que deseja. Comece por algo que acontece de fato, como as compras de sexta-feira. Pergunte por que esse momento importa, como mudou ao longo dos anos e qual parte a pessoa quer fazer ou dividir. Registre também o que ela continua ensinando, oferecendo ou organizando.'],
      ['Negociar ajuda sem apagar autoria', 'A família pode priorizar rapidez enquanto a pessoa valoriza escolher, socializar ou manter uma tradição. Reconstrua um episódio sob esses diferentes pontos de vista. Depois procure alternativas que preservem as escolhas consideradas importantes e reconheçam o tempo e os limites das pessoas de apoio. Uma solução escolhida hoje pode ser revista se os horários ou interesses mudarem.']
    ],
    'Depois que o neto passou a fazer todas as compras pelo celular, Cida economizou tempo. Ela sente falta de escolher os temperos e conversar com o feirante. Quer comprar alimentos pesados pelo aplicativo e ir à feira escolher temperos quando desejar. O neto prefere ajudá-la nas compras on-line.',
    'Registre uma preferência de Cida, uma preferência do neto e uma pergunta para reavaliar o arranjo.',
    'Cida quer escolher os temperos presencialmente. O neto prefere ajudar nas compras digitais. Uma pergunta de revisão seria “Nas últimas semanas, conseguiu ir à feira nas ocasiões que escolheu e a divisão das compras funcionou para vocês?”',
    ageingVideo, additionalSources.envelhecer);
  add('analise', 'to-trabalho', 'Analisar o trabalho prescrito e o real', 'Avançado', 22,
    'Use a narrativa de uma trabalhadora para examinar interrupções, cooperação e permanência.',
    [
      ['Ver o trabalho acontecer', 'Uma descrição de cargo enumera atribuições. O trabalho real inclui imprevistos, decisões e acordos entre colegas. Pergunte sobre um turno concreto, as horas de maior movimento e os recursos disponíveis. Descreva a sequência, as demandas simultâneas e a margem para pedir apoio. Em uma avaliação profissional, a observação do posto e a escuta da trabalhadora complementam o documento formal.'],
      ['Considerar a organização', 'Retornar em um dia combinado responde a uma pergunta administrativa. Permanecer no trabalho em condições sustentáveis exige acompanhar o que acontece depois. Compare turnos e tarefas equivalentes, pergunte se os ajustes são viáveis para a trabalhadora e os colegas e examine mudanças na organização. Dificuldades de ordem coletiva podem afetar várias pessoas no mesmo posto.']
    ],
    'Na ficha de função, Rosa registra pedidos de locação. No turno da tarde, ela também atende telefone e confere devoluções enquanto o sistema exige confirmar cada pedido em tempo limitado. Nos dias em que outra pessoa cobre o telefone durante a conferência, Rosa relata menos interrupções. Esse relato sugere uma hipótese para comparar turnos semelhantes.',
    'Escreva uma hipótese sobre as interrupções e indique um dado que ajude a verificá-la.',
    'A simultaneidade entre telefone e conferência pode interromper a conclusão dos pedidos. Registrar em quais etapas chegam chamadas e quantos pedidos precisam ser retomados, ouvindo Rosa sobre o esforço e comparando turnos de volume semelhante, ajuda a investigar a hipótese.',
    workVideo, additionalSources.trabalho);
  add('analise', 'to-escola', 'Infância e autoria no trabalho em grupo', 'Intermediário', 17,
    'Analise os diferentes modos de participar de uma produção coletiva na escola.',
    [
      ['Situar a aprendizagem', 'Em uma atividade escolar, separe o que as crianças devem aprender da maneira como a atividade foi organizada. Se o objetivo é produzir uma narrativa, ilustrar, ditar e ordenar cenas podem compor o trabalho da turma. Observe quem decide a história, quem tem acesso aos materiais, quais turnos de fala existem e como cada criança comunica suas ideias.'],
      ['Construir com a comunidade escolar', 'Ouça a criança por meios acessíveis e pergunte à professora como a proposta se articula ao currículo. A família pode contribuir com modos de comunicação que funcionam em casa. A equipe escolar e a Terapia Ocupacional podem então analisar barreiras e experimentar formas de participação. Combine uma observação ligada ao que a criança contribui para a aula.']
    ],
    'Em uma turma que cria quadrinhos, Davi escolhe os personagens durante o recreio, mas o grupo só aceita sugestões escritas em post-its. Ao ouvir a proposta de receber também uma gravação de voz, ele pede que uma colega registre a fala de seu personagem. Os colegas querem decidir juntos em que cena ela entra.',
    'Identifique o objetivo curricular, uma barreira da organização e um indicador da participação de Davi.',
    'O objetivo é compor uma narrativa coletiva. Exigir sugestões exclusivamente escritas restringe como Davi pode contribuir. Registrar se ele conseguiu expressar sua ideia e participar da escolha da cena acompanha melhor a autoria do que contar post-its.',
    schoolVideo, additionalSources.escola);
  add('participacao', 'to-museu', 'Da inscrição ao passeio no museu', 'Avançado', 20,
    'Mapeie acesso à cultura com um coletivo de pessoas idosas e avalie o poder de escolha.',
    [
      ['Acompanhamento de um percurso', 'Desenhe o caminho desde saber da visita até chegar em casa. Identifique convite, inscrição, transporte, entrada, circulação, conversa e saída. Em cada etapa, pergunte “quem consegue escolher?” e “quem ficou de fora?”. Sugestões podem vir de quem não se inscreveu, além de quem compareceu. Distância, preço, comunicação e sensação de pertencimento influenciam as oportunidades.'],
      ['Distinguir entrada de participação', 'Uma contagem de ingressos mede presença. Para analisar a participação, escute o que o grupo quis fazer dentro do museu e se pôde decidir o roteiro, comentar as obras e encontrar seus pares. O coletivo pode preferir conhecer poucas salas com tempo para conversar. Organize a devolutiva de forma que participantes e ausentes possam opinar sobre a próxima visita.']
    ],
    'Doze de vinte convidados chegaram ao museu. Na conversa de volta, três participantes contam que desejavam permanecer na sala de fotografias, mas o grupo seguiu um roteiro rígido. Duas pessoas ausentes dizem que o único ponto de saída ficava longe. Os relatos indicam barreiras em momentos diferentes do percurso.',
    'Proponha uma medida para o trajeto e outra para a experiência dentro do museu.',
    'Acompanhar quantos interessados conseguem usar os pontos de embarque combinados, registrando motivos de ausência quando quiserem contá-los. Ao final, perguntar se cada participante teve oportunidade de escolher obras ou salas e conversar sobre elas.',
    ageingVideo, additionalSources.cultura);
  add('redes', 'to-coletivo', 'Saúde mental, trabalho e economia solidária', 'Avançado', 20,
    'Estude autogestão, distribuição de papéis e vínculo comunitário em uma feira.',
    [
      ['Investigar o projeto do coletivo', 'Em experiências de economia solidária, participantes podem planejar produção, vendas, divisão de tarefas e uso dos recursos em conjunto. Uma feira pode ter objetivos econômicos, culturais e de convivência. Pergunte quais objetivos foram escolhidos pelo grupo, quem participa das decisões e quais condições permitem que uma pessoa assuma tarefas diferentes, se assim desejar.'],
      ['Ouvir quem participa menos das decisões', 'Contar peças vendidas responde a uma pergunta sobre circulação do produto. Para examinar o poder de decidir, observe onde ocorrem reuniões, quem acessa as informações e quem consegue propor ou recusar funções. Discuta com o grupo como avaliar a própria experiência. O CAPS pode apoiar a ponte com o território preservando as escolhas e a autoria dos participantes.']
    ],
    'Um coletivo vende cadernos na feira do bairro. Iara gosta de receber os visitantes e quer aprender a negociar o preço com o grupo. A planilha só é apresentada na reunião de segunda-feira, quando ela trabalha. Ela propõe conhecer os custos antes da reunião e enviar sua proposta de preço.',
    'Identifique uma mudança organizacional e um resultado que mostre se Iara ganhou espaço nas decisões.',
    'O grupo pode combinar uma forma acessível e antecipada de compartilhar custos e recolher propostas. Verificar se Iara pôde conhecer os dados, formular sua opinião e ter a proposta discutida revela participação nas decisões sobre preço.',
    watch('Trabalho, saúde mental e economia solidária', '3jQ8dIoT4J0'), additionalSources.economia);
  add('redes', 'to-equipe', 'Integrar perspectivas em uma reunião de equipe', 'Avançado', 22,
    'Reconcilie informações de uma estudante, da escola e da saúde usando uma pergunta comum.',
    [
      ['Interpretar diferenças de cenário', 'Uma profissional observa leitura fluente em um ambiente silencioso. A professora observa poucas respostas em um debate de sala. As observações investigam tarefas e contextos diferentes. Especifique o que cada pessoa observou, em que condições e com qual oportunidade de participar. Ouça a estudante sobre o que desejava fazer antes de definir o problema em seu nome.'],
      ['Organizar a colaboração', 'Construa uma pergunta que a equipe possa investigar, escolha uma situação concreta e combine quem fará cada observação. Identifique quais informações precisam circular e com quem. Na revisão, relacione as contribuições das diferentes áreas à prioridade da estudante. Um relatório mais extenso não resolve por si a falta de uma oportunidade de fala na aula.']
    ],
    'Luna lê bem em duplas. Conta que deseja comentar um poema, mas os colegas mudam de assunto antes que ela consiga formular a resposta. Ela prefere preparar um comentário curto antes do debate e escolher se o lê ou pede que a professora leia. A professora e a profissional de TO discutem essa alternativa com ela.',
    'Defina uma tarefa para a professora, outra para a profissional de TO e uma pergunta comum para o retorno com Luna.',
    'A professora combina como oferecer os turnos de participação no debate. A profissional analisa com Luna os modos de preparar ou apresentar a contribuição. Na revisão, perguntar se ela conseguiu comentar o poema do modo escolhido e sentiu que sua opinião entrou na discussão.',
    existing['to-pts'].video, existing['to-pts'].source);
  add('etica', 'to-informar', 'Trabalho em rede e comunicação com terceiros', 'Avançado', 19,
    'Examine o que uma organização precisa saber para discutir ajustes de trabalho.',
    [
      ['Delimitar o pedido', 'Quando um terceiro pede “um relatório completo”, identifique quem solicita, para que decisão, qual relação tem com a situação e o que a pessoa atendida deseja. Discuta com a supervisão e a equipe responsável a base, as exigências e os limites aplicáveis. Se o objetivo é reorganizar horários, dados íntimos sem relação com horários exigem especial atenção à pertinência e ao sigilo.'],
      ['Pactuar escopo e destinatário', 'Na situação simulada, a trabalhadora quer discutir com a chefia a previsibilidade das reuniões. Com ela, formule uma descrição funcional relacionada a essa finalidade, identifique o destinatário apropriado e examine se a comunicação cabe nas regras pertinentes. Registre o acordo e esclareça dúvidas antes do envio. O pedido do destinatário, sozinho, não define o conteúdo necessário.']
    ],
    'A chefia de Carol pede o histórico de toda a família antes de discutir a mudança do horário de reuniões. Carol deseja compartilhar como a variação de horários afeta sua participação nas decisões e quer participar da conversa. Ela não autorizou o envio de um histórico familiar.',
    'Proponha uma pergunta à chefia e uma pergunta à trabalhadora para delimitar a conversa.',
    'À chefia, perguntar que decisão concreta precisa tomar em relação ao horário. A Carol, perguntar que informações relacionadas à participação ela deseja discutir, com quem e de que maneira. Examinar a finalidade e as regras aplicáveis antes de compartilhar qualquer documento.',
    existing['to-sigilo'].video, existing['to-sigilo'].source);
  add('evidencia', 'to-indicador', 'Escolher o denominador e interpretar resultados', 'Intermediário', 19,
    'Calcule duas proporções de participação e explique a pergunta que cada uma responde.',
    [
      ['Começar pela pergunta', 'Uma proporção relaciona um número de ocorrências a um conjunto de referência. Em uma oficina, “participou de uma apresentação” pode ser perguntado entre todos os inscritos ou apenas entre os presentes no último dia. Escreva numerador, denominador, período e condições. Ao relatar resultados pequenos, mostre as contagens junto com os percentuais.'],
      ['Reconhecer o dado ausente', 'Se alguém faltou à entrevista final, seu resultado pode ser desconhecido. Apresente quem respondeu e o que ficou sem resposta. Quando há motivos relacionados ao resultado, como dificuldades com o recurso, usar apenas respostas de quem ficou pode distorcer a interpretação. Regras sobre dados ausentes e perguntas sobre acesso devem ficar claras.']
    ],
    'Um grupo acompanhou as apresentações feitas no próprio evento. Doze pessoas se inscreveram, oito compareceram e seis apresentaram algo. Sabe-se que as quatro ausentes não apresentaram no evento. Entre os presentes, seis de oito apresentaram (75%). Entre os inscritos, seis de doze apresentaram (50%). O relato de satisfação das ausentes permanece desconhecido.',
    'Em outro evento, vinte pessoas se inscreveram, dezesseis compareceram e oito apresentaram. Calcule e interprete as duas proporções.',
    'Oito de dezesseis presentes apresentaram (50%). Oito de vinte inscritos apresentaram no evento (40%). O primeiro resultado descreve os presentes. O segundo inclui o efeito da ausência na participação possível no evento.',
    outcomesVideo, additionalSources.resultados);
  add('evidencia', 'to-acompanhar', 'Reavaliar quando as medidas discordam', 'Avançado', 23,
    'Integre observação, desempenho percebido e satisfação ao revisar um projeto.',
    [
      ['Comparar medidas que respondem a perguntas diferentes', 'Tempo de execução, tipo de apoio, escolha e satisfação descrevem aspectos diferentes do desempenho ocupacional. Defina o que cada medida representa antes de combiná-las. Se os resultados divergem, confira o período observado, os cenários e a origem dos dados. A discordância pode revelar que o objetivo valorizado mudou ou que o custo do esforço ficou maior.'],
      ['Representar a trajetória', 'Anote o ponto de partida, as condições de cada tentativa e as mudanças no apoio ou na rotina. Repita a medida em oportunidades relevantes, sem assumir que apenas uma observação representa todo o cotidiano. Devolva os resultados à pessoa ou ao grupo e permita que eles decidam quais ganhos querem preservar e qual pergunta merece acompanhamento.']
    ],
    'Um grupo de estudantes termina uma atividade coletiva em 22 minutos, depois em 17. Duas estudantes relatam menor satisfação, pois uma única pessoa passou a distribuir todos os papéis para ganhar tempo. A aula priorizava negociação de papéis e autoria coletiva.',
    'Redija uma conclusão e proponha uma nova observação que respeite a finalidade da atividade.',
    'O grupo ganhou rapidez nas duas observações, mas há relato de menor satisfação e concentração das decisões. No próximo encontro, registrar como as funções são escolhidas e perguntar a cada participante se pôde realizar o papel que desejava.',
    outcomesVideo, additionalSources.resultados);

  add('participacao', 'to-croche', 'Brincar e escolher com acessórios de crochê', 'Intermediário', 16,
    'Investigue como uma criança participa da criação de personagens e da brincadeira compartilhada.',
    [
      ['Olhar para o processo de criação', 'Em uma oficina escolar fictícia, a artesã prepara acessórios de crochê para personagens de uma história. Analise separadamente escolher o personagem, combinar cores, comparar texturas, sugerir um acessório e inventar a história. Fazer os pontos é uma das tarefas da artesã. A criança pode participar de outras etapas por fala, gesto, apontamento ou experimentação dos figurinos dos bonecos.'],
      ['Observar a autoria no brincar', 'Dê atenção a quem propõe mudanças e como os colegas respondem. Uma preferência expressa por gesto pode orientar o enredo de toda a turma se houver tempo para percebê-la. Pergunte também se a criança quer participar da brincadeira, assistir ou propor outra coisa. Materiais e propostas devem ser adequados à faixa etária, ao ambiente e às orientações da escola.']
    ],
    'Bia quer inventar uma personagem para um teatro de bonecos. Uma artesã leva duas capas de crochê grandes, com texturas diferentes. Bia escolhe a capa ondulada, diz que a personagem atravessa o mar e convida uma amiga a fazer o som das ondas. Outra criança prefere narrar o que acontece. O grupo incorpora as duas propostas.',
    'Encontre três escolhas observáveis de Bia e proponha uma forma de verificar se as escolhas mudaram a brincadeira.',
    'Bia escolheu uma textura, propôs a travessia do mar e convidou uma parceira. Observar se a capa escolhida, a cena e a participação da amiga entram no enredo permite acompanhar como a autoria foi acolhida. A quantidade de pontos feitos em crochê responderia a outra pergunta.',
    existing['to-brincar'].video, additionalSources.escola);
  const levelOrder = {Básico: 0, Intermediário: 1, Avançado: 2};
  course.subjects.forEach(area => area.lessons.sort((a, b) => levelOrder[a.level] - levelOrder[b.level]));
  const cases = {
    'to-envelhecer': [
      ['Carlos gosta de escolher o peixe aos sábados e deixa a parte do pagamento com a filha. O que uma entrevista deve esclarecer primeiro?', 'Quais partes da ida à feira ele valoriza e como quer distribuir as tarefas.', 'Se a filha está disposta a escolher o peixe sem consultá-lo.', 'Quanto tempo seria economizado cancelando a ida à feira.', 'Que meta foi usada para os outros clientes da mesma idade.', 'As preferências sobre escolha, encontro e divisão de tarefas ajudam a definir o que importa na saída.'],
      ['Uma avó ensina receitas por chamada de vídeo e recebe compras de um sobrinho. Como registrar seus papéis?', 'Descrever tanto o apoio que recebe quanto o conhecimento e o convívio que oferece.', 'Considerá-la apenas receptora de ajuda por receber compras.', 'Omitir o ensino de receitas porque ocorre em casa.', 'Presumir que a chamada substitui qualquer outro contato que ela deseje.', 'Os papéis podem coexistir. A narrativa do cotidiano permite reconhecer contribuições e relações em ambos os sentidos.'],
      ['Uma família organizou todas as compras pelo celular. A pessoa que antes ia ao mercado sente falta de conversar com conhecidos. Qual resultado não foi capturado pela economia de tempo?', 'A oportunidade de encontro que fazia parte do percurso.', 'A duração média de entrega do aplicativo.', 'O número de itens por pedido.', 'O custo de cada entrega digital.', 'A comparação de eficiência deixa de fora vínculos e experiências relevantes para a pessoa.'],
      ['O neto afirma que pode fazer as compras à noite, mas não consegue acompanhar a feira de manhã. Qual acordo acolhe as duas perspectivas?', 'Discutir quais compras podem ser divididas e que alternativas a pessoa deseja explorar para a feira.', 'Definir que o neto mudará o trabalho sem consultá-lo.', 'Eliminar a ida à feira sem ouvir a pessoa.', 'Registrar que família e pessoa têm exatamente a mesma preferência.', 'Reconhecer preferências e limites de quem oferece apoio permite construir uma alternativa praticável e revisável.'],
      ['Após mudança de bairro, uma pessoa idosa deseja voltar a organizar um encontro mensal. Qual dado inicial esclarece o papel que quer recuperar?', 'Quais decisões do encontro ela gostava de tomar e com quem se reunia.', 'O número médio de aniversariantes do bairro.', 'O total de vagas na unidade de saúde mais próxima.', 'O tempo necessário para comprar pratos descartáveis.', 'Investigar o papel de organizadora revela vínculos e responsabilidades valorizados que o número de eventos sozinho não mostra.'],
      ['Antes da revisão de uma divisão de tarefas, qual dado ajuda a saber se o arranjo atende a quem o escolheu?', 'O relato de como funcionaram as escolhas e os apoios em semanas concretas.', 'A idade como critério único de sucesso.', 'O número de formulários impressos para a família.', 'A confirmação de que o mesmo arranjo é usado por outros moradores.', 'O acompanhamento se apoia na rotina vivida e na experiência dos envolvidos. Pessoas da mesma idade podem priorizar coisas diferentes.']
    ],
    'to-escola': [
      ['A turma deve criar uma história em conjunto. Uma criança sugere cenas oralmente e uma colega escreve. Que evidência permite avaliar autoria?', 'As sugestões da criança são discutidas e ela participa das escolhas sobre a narrativa.', 'A criança fez sozinha todos os registros escritos.', 'O caderno contém mais páginas do que o da outra turma.', 'O grupo usou a mesma caneta do começo ao fim.', 'O objetivo curricular envolve criar a história. O modo de registrar é uma etapa que pode ser compartilhada.'],
      ['A professora observa poucas contribuições na roda. Em duplas, a criança propõe vários jogos. Qual comparação orienta a investigação?', 'Como convite, tempo de resposta e parceria mudam entre roda e duplas.', 'A cor das etiquetas nas duas salas, sem observar a atividade.', 'O número de alunos na cidade inteira.', 'O diagnóstico médio de crianças de outra unidade.', 'A diferença entre situações sugere examinar condições que favorecem ou dificultam que as propostas sejam ouvidas.'],
      ['Durante o teatro escolar, os adultos distribuem todos os personagens antes de ouvir a turma. O que mudaria diretamente a oportunidade de escolher?', 'Dar às crianças uma forma compreensível de propor e negociar os papéis antes da distribuição.', 'Usar fantasias mais caras para os mesmos papéis fixos.', 'Aumentar o tempo de apresentação depois de fixar todos os papéis.', 'Medir apenas os aplausos do público.', 'O obstáculo descrito está no momento da decisão. Participar da negociação permite influenciar quem fará o quê.']
    ],
    'to-trabalho': [
      ['Uma ficha diz “registrar pedidos”. No horário de pico, a trabalhadora atende chamadas e confere materiais ao mesmo tempo. Qual a melhor unidade de observação?', 'A sequência real de atividades, as interrupções e os apoios nesse turno.', 'A descrição do cargo tomada como relato exato de cada minuto.', 'O total de meses desde a abertura da empresa.', 'A lista de funções de um setor sem pedidos nem telefone.', 'O caso aponta uma diferença entre a prescrição e o trabalho real que só aparece ao analisar o turno concreto.'],
      ['O formulário confirma que uma pessoa voltou ao trabalho na terça-feira. O que ainda falta conhecer sobre a permanência?', 'Como ela participa das tarefas ao longo das semanas e se ajustes acordados se sustentam.', 'Se a data foi impressa em papel timbrado.', 'Se todos os colegas possuem o mesmo uniforme.', 'Se o sistema administrativo gravou o minuto exato do retorno.', 'A data marca o retorno. A permanência envolve acompanhar condições reais e a experiência de quem trabalha.'],
      ['O volume de pedidos dobra no mesmo dia em que muda a divisão do telefone. Como interpretar o aumento de interrupções?', 'O volume também mudou e é preciso considerar essa diferença ao comparar os turnos.', 'O novo arranjo foi necessariamente a causa de todas as interrupções.', 'O telefone deixou de ser uma condição relevante para qualquer turno.', 'O relato da trabalhadora deve ser descartado porque houve duas mudanças.', 'A mudança simultânea na demanda dificulta isolar o efeito da forma de dividir o telefone. Comparar condições semelhantes pode esclarecer.']
    ],
    'to-museu': [
      ['Doze convidados de um coletivo chegaram ao museu. Qual consulta examina uma barreira anterior à entrada?', 'Ouvir quem desejava ir e não compareceu sobre inscrição, transporte e horários.', 'Perguntar somente aos presentes qual obra acharam mais bonita.', 'Verificar o preço da moldura mais antiga do acervo.', 'Contar quantas fotografias a equipe fez ao final.', 'A ausência pode decorrer de barreiras no percurso. Consultar apenas quem entrou exclui essa perspectiva.'],
      ['Todos entraram no museu, mas ninguém pôde escolher a sala a visitar. Que dimensão permanece em questão?', 'Oportunidade de influenciar o roteiro e viver a visita conforme seus interesses.', 'Validade individual dos ingressos de entrada.', 'Quantidade de obras catalogadas pelo museu.', 'Número de pessoas do País que visitam museus por ano.', 'Entrada mede um aspecto de acesso. A participação também pode envolver decisão, interesse e interação durante a experiência.'],
      ['Uma participante deseja ver duas obras com calma, enquanto o monitor valoriza percorrer todas as salas. Qual devolutiva é mais informativa?', 'Comparar o que cada um valorizou e negociar opções de percurso para outra visita.', 'Atribuir avaliação máxima ao percurso mais longo por definição.', 'Concluir que a participante precisa abandonar visitas culturais.', 'Registrar só os quilômetros percorridos e encerrar o caso.', 'As perspectivas avaliam desfechos distintos. Explicitar o interesse permite redesenhar o percurso com o grupo.']
    ],
    'to-croche': [
      ['Uma criança escolhe a capa de crochê do boneco, inventa chuva para a cena e chama um amigo para criar o som. Qual descrição melhor representa sua participação?', 'Fez escolhas sobre figurino, enredo e parceria na brincadeira.', 'Apenas observou, pois não produziu os pontos de crochê.', 'Participou somente se a artesã aprovou a cor escolhida.', 'Desenvolveu automaticamente uma habilidade clínica específica.', 'A contribuição pode ser identificada nas decisões e relações que mudam a cena. Não há informação para inferir um efeito clínico.'],
      ['Na análise da criação de uma faixa de crochê, qual alternativa identifica uma exigência da tarefa da artesã?', 'Acompanhar a sequência do padrão e identificar o ponto em que muda a cor.', 'Conhecer o número de crianças matriculadas no município.', 'Participar obrigatoriamente de todas as falas dos bonecos.', 'Definir a preferência de textura de cada criança sem ouvi-la.', 'Manter a sequência e localizar a mudança de cor compõem a organização da produção da peça. O brincar das crianças pode ter outras exigências.'],
      ['Uma criança aponta para uma peça de crochê durante o teatro, mas os colegas seguem o enredo sem perceber. Qual observação examina se a barreira diminuiu?', 'Verificar se houve tempo para perceber o gesto e se a escolha entrou na construção da cena.', 'Contar quantos pontos formam a peça que ela indicou.', 'Registrar a quantidade de novelos guardados na escola.', 'Medir o comprimento da mesa da artesã sem observar o grupo.', 'A barreira relatada envolve comunicação e acolhimento das propostas. A observação deve acompanhar o que acontece com a escolha expressa.']
    ],
    'to-coletivo': [
      ['O coletivo quer estudar a participação nas decisões sobre preços. Qual indicador atende melhor ao objetivo?', 'Quem recebeu os dados de custo, apresentou propostas e participou da discussão do preço.', 'Quantidade total de peças vendidas no ano.', 'Número de toalhas usadas sobre as mesas da feira.', 'Distância entre o ateliê e a gráfica do cartaz.', 'Os dados de venda medem outro aspecto do projeto. O objetivo definido exige examinar acesso à informação e poder de decisão.'],
      ['Iara trabalha no horário da reunião sobre o caixa. Qual alternativa investiga sua participação no coletivo?', 'Pactuar como disponibilizar os dados e receber a proposta de Iara em momento possível.', 'Excluir Iara das decisões com base em sua ausência anterior.', 'Usar o comparecimento físico naquela reunião como única forma aceitável de opinar.', 'Entregar o resultado final das decisões sem permitir comentários.', 'A mudança incide sobre uma barreira concreta de horário, mantendo a possibilidade de influenciar a decisão.'],
      ['Uma artesã quer experimentar vender seus acessórios na feira, mas prefere delegar a divulgação. Qual leitura melhor respeita o projeto dela?', 'Ela pode escolher funções e negociar outras com o coletivo conforme seus interesses.', 'Participar exige executar igualmente todas as funções disponíveis.', 'Preferir delegar a divulgação anula sua autoria nas peças.', 'O coletivo deve escolher todas as funções em nome dela.', 'A divisão negociada de papéis permite participação com autonomia e diferentes contribuições.']
    ],
    'to-equipe': [
      ['A estudante lê fluentemente em dupla e comenta pouco em um debate rápido. Os registros da professora e da profissional de TO se contradizem necessariamente?', 'Não. Tarefa, tempo de resposta e forma de participação diferem entre os contextos.', 'Sim, porque qualquer leitura prevê participação igual em debate.', 'Sim, e por isso as observações devem ser anuladas.', 'Não, porque apenas a avaliação individual é válida.', 'Ler em dupla e participar do debate envolvem demandas e oportunidades diferentes. O contexto ajuda a interpretar os dois registros.'],
      ['Para revisar um ajuste de turnos de fala na aula, qual pergunta integra a perspectiva da estudante à observação da professora?', 'Ela conseguiu contribuir como escolheu e a turma incorporou sua opinião à discussão?', 'Quantas folhas a professora tinha na mesa naquele dia?', 'O texto entregue por uma profissional possui mais páginas que o outro?', 'A estudante repetiu uma frase proposta pelo adulto independentemente do que queria dizer?', 'A pergunta combina possibilidade de escolha e participação observada em torno de uma finalidade comum.'],
      ['Um encontro entre escola e saúde termina com “todos acompanharão o caso”. Que ajuste torna o plano verificável?', 'Definir quem observará cada situação, o que será registrado e quando a estudante participará da revisão.', 'Acrescentar mais uma assinatura sem definir tarefas.', 'Pedir relatórios completos de toda a turma por precaução.', 'Escolher uma meta sem saber o que a estudante quer.', 'Responsáveis, situações observáveis e momento de retorno traduzem a intenção de colaboração em acompanhamento concreto.']
    ],
    'to-informar': [
      ['A chefia pede prontuário integral para considerar um ajuste de reunião. Qual pergunta examina a pertinência desse pedido?', 'Que decisão sobre o horário precisa ser tomada e quais informações são necessárias para discuti-la?', 'Qual é o método mais rápido para copiar o arquivo integral?', 'Quem poderia receber cópias além da chefia, por curiosidade?', 'O prontuário tem páginas suficientes para demonstrar esforço?', 'Esclarecer finalidade e necessidade orienta a análise de escopo e confidencialidade antes de considerar qualquer compartilhamento.'],
      ['Uma trabalhadora aceita discutir o ritmo das tarefas e não autoriza enviar detalhes familiares. Qual alternativa respeita a situação descrita?', 'Delimitar com ela a comunicação pertinente e observar os requisitos éticos aplicáveis.', 'Interpretar a autorização para falar do ritmo como permissão para enviar qualquer dado.', 'Acrescentar detalhes familiares para tornar o relato mais convincente.', 'Enviar primeiro um resumo identificável e perguntar depois.', 'Concordar com determinada conversa não autoriza extrapolar sua finalidade. Escopo, destinatário e base aplicável precisam ser verificados.'],
      ['Ao preparar um relato funcional para uma reunião específica, qual informação tem relação mais direta com um ajuste de horário?', 'Reuniões marcadas sem antecedência impedem a participação da trabalhadora nas decisões de turno.', 'História íntima de um familiar sem relação com horários.', 'Relato de outro trabalhador que não participa do caso.', 'Endereço completo de todos os participantes da equipe.', 'A informação funcional apresentada se liga ao ajuste em discussão. A pertinência reduz exposição desnecessária.'],
      ['A trabalhadora deseja participar da conversa com a chefia. Qual pergunta favorece controle sobre o que será discutido?', '“Que aspectos do seu trabalho quer apresentar e quem deseja que participe dessa conversa?”', '“Podemos decidir os assuntos primeiro e informá-la ao final?”', '“Você aceita que todo terceiro receba a mesma cópia do prontuário?”', '“Podemos substituir sua fala por um histórico que você não viu?”', 'A pergunta abre espaço para escolher conteúdo e participação, considerando depois os requisitos profissionais pertinentes.'],
      ['Um relatório será debatido em reunião à qual comparecerão pessoas sem relação com o acompanhamento. Qual ponto precisa ser esclarecido?', 'A necessidade da presença e do acesso de cada participante às informações.', 'A ordem alfabética em que os convidados sentarão.', 'O tamanho do logotipo da instituição no convite.', 'A cor da pasta usada para apresentar o documento.', 'O conjunto de destinatários afeta a confidencialidade. Cabe delimitar quem precisa conhecer quais informações para a finalidade estabelecida.'],
      ['O que acrescenta rastreabilidade a um contato entre serviços dentro de um plano de cuidado?', 'Registrar finalidade, participantes autorizados, escopo pertinente da conversa e ações acordadas.', 'Guardar comentários informais sem indicar sua origem.', 'Acrescentar o maior número possível de informações pessoais anteriores.', 'Confiar apenas na lembrança de quem fez a ligação.', 'Um registro pertinente permite reconstruir por que a comunicação ocorreu e como as responsabilidades foram acordadas.']
    ],
    'to-indicador': [
      ['De 24 inscritos, 18 foram à oficina e 9 apresentaram um trabalho. Qual foi a proporção de apresentações entre os presentes?', '50%, pois 9 de 18 presentes apresentaram.', '37,5%, pois o denominador deve ser sempre os inscritos.', '75%, pois 18 de 24 compareceram.', '100%, pois todos os apresentadores estavam presentes.', 'A pergunta se refere aos presentes. O cálculo é 9 dividido por 18. Entre todos os inscritos a proporção seria 9 de 24.'],
      ['De quinze convidados para um evento, dez compareceram e oito responderam a uma pergunta de satisfação. Seis dos respondentes ficaram satisfeitos. Qual relato apresenta os dados observados?', 'Seis de oito respondentes (75%) relataram satisfação. A resposta dos demais é desconhecida.', 'Seis de quinze convidados satisfeitos provam que os demais ficaram insatisfeitos.', 'Todos os dez presentes responderam e seis ficaram satisfeitos.', 'O grupo inteiro teve o mesmo nível de satisfação dos seis respondentes positivos.', 'Pessoas sem resposta não podem ser classificadas como satisfeitas ou insatisfeitas apenas por sua ausência na coleta.'],
      ['Um projeto informa “a participação subiu para 80%”, mas omite contagens e período. O que pedir para interpretar o valor?', 'Quem foi contado, qual o conjunto de referência, os números absolutos e o intervalo de acompanhamento.', 'Apenas a cor usada no gráfico final.', 'Somente o nome de quem imprimiu o relatório.', 'O custo do transporte do coordenador, ainda que não se relacione ao indicador.', 'Para interpretar uma proporção, é necessário conhecer numerador, denominador e condições de medida.']
    ],
    'to-acompanhar': [
      ['O grupo concluiu o trabalho mais rápido, mas passou a decidir os papéis sem ouvir suas integrantes. Como descrever o resultado?', 'A rapidez aumentou, enquanto a autoria coletiva merece outra observação e escuta.', 'A rapidez comprova melhora em todas as dimensões da participação.', 'A satisfação relatada deve ser excluída para manter uma medida objetiva.', 'A diferença de tempo informa quem fez cada escolha.', 'Tempo e autoria respondem a perguntas diferentes. É possível mudar em direções distintas nesses dois aspectos.'],
      ['Uma atividade durou 20 minutos em um encontro e 14 no seguinte, quando vieram só metade dos participantes. Qual cuidado a comparação exige?', 'Registrar a mudança na composição, que pode influenciar o tempo e a dinâmica das decisões.', 'Tratar os encontros como idênticos pelo simples fato de terem o mesmo nome.', 'Concluir que todos os participantes ficaram seis minutos mais rápidos.', 'Ignorar o número de participantes para evitar contextualizar o resultado.', 'A condição de realização mudou. O dado de tempo pode ser preservado sem atribuir a diferença a aprendizagem individual.'],
      ['Após discutir resultados, um grupo prefere manter a divisão compartilhada de papéis mesmo se a atividade levar mais tempo. Qual indicador corresponde à prioridade escolhida?', 'Oportunidades reais de propor papéis, negociar escolhas e avaliar a satisfação com a divisão.', 'A conclusão no menor tempo possível em qualquer condição.', 'O maior número de materiais comprados com o orçamento.', 'A redução automática do número de reuniões futuras.', 'A medida segue o valor priorizado pelo coletivo. Velocidade pode continuar registrada como informação complementar.']
    ]
  };
  const positions = [2, 0, 3, 1, 0, 2, 1, 3, 1, 3, 0, 2];
  let count = 0;
  for (const [lessonId, rows] of Object.entries(cases)) {
    const area = course.subjects.find(subject => subject.lessons.some(lesson => lesson.id === lessonId));
    rows.forEach(([prompt, answer, a, b, c, explanation], i) => {
      const options = [a, b, c];
      const correct = positions[count++ % positions.length];
      options.splice(correct, 0, answer);
      course.questions.push({id: lessonId + '-q' + (i + 1), subject: area.id, lesson: lessonId, prompt, options, correct, explanation});
    });
  }
})();
