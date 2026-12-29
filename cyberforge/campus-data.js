/* Cada etapa reúne dez oficinas, um projeto e uma prova. Os casos são fictícios. */
const campusBlocks=[
 {name:'Fundamentos e redes',focus:'Mapeie ativos e fluxos de dados de uma locadora fictícia.',project:'Mapa de proteção da filial',
 brief:'A filial tem seis estações, um caixa e uma rede de visitantes. O caixa depende de um serviço de contratos. Um tablet de inventário precisa apenas consultar estoque. Prepare a abertura da filial.',
 rubric:['Desenhei o caminho do contrato e identifiquei quem responde por ele.','Separei visitantes, inventário e caixa, indicando os fluxos necessários.','Defini como verificar o isolamento e como voltar à configuração anterior.'],
 units:[
 ['start','scope','','A locadora autoriza revisar apenas o inventário de treino. Escreva o objetivo, o limite e uma condição para interromper o trabalho.'],
 ['pro-digital','cia','','Um orçamento fica indisponível e um contrato tem o valor alterado. Associe cada problema ao princípio afetado e a um controle.'],
 ['pro-os-core','system-users','','Um assistente e um técnico usam a mesma estação. Separe as tarefas comuns das administrativas e justifique os privilégios.'],
 ['systems','first-shell','','O suporte recebe um arquivo de registros sem contexto. Proponha uma ficha de origem com horário, responsável e finalidade.'],
 ['networks','firewall','','Visitantes usam a internet e o balcão acessa o caixa. Crie uma tabela de origem, destino, necessidade e decisão para cada fluxo.'],
 ['pro-network-ip','net-baseline','','Uma filial passa de 12 para 18 dispositivos durante o inventário. Que dado distingue uma mudança prevista de uma anomalia?'],
 ['pro-dns-http','dns','','O nome interno do estoque falha, mas o portal público funciona. Descreva duas hipóteses e que informação pedir ao suporte.'],
 ['pro-network-design','net-segments','','O tablet precisa consultar o estoque sem alcançar o caixa. Desenhe duas zonas e explique onde restringir a comunicação.'],
 ['pro-mobile-iot','','CF-106','Uma impressora e um tablet saem da filial para manutenção. Registre os responsáveis, os dados locais e os critérios de devolução.'],
 ['','','CF-102','O setor de compras recebeu um pedido urgente de troca de dados bancários. Escreva uma resposta segura e um processo de confirmação independente.']
 ]},
 {name:'Identidade e aplicações',focus:'Projete acessos e regras de proteção para um portal de contratos.',project:'Revisão do portal de clientes',
 brief:'Dois clientes usam o mesmo portal. Cada um só pode consultar seus contratos. O suporte tem acesso temporário e precisa justificar cada consulta. Uma conta de estagiário ainda funciona após o fim do vínculo.',
 rubric:['Descrevi o acesso previsto para cliente, suporte e conta desligada.','Indiquei onde validar a permissão por contrato e expirar o acesso.','Cobri uma permissão e duas recusas esperadas com registros sem dados pessoais.'],
 units:[
 ['identity','mfa','','Uma pessoa perdeu o celular usado na autenticação. Elabore uma recuperação com verificação de identidade e revogação do aparelho antigo.'],
 ['pro-windows','permissions','','O financeiro lê contratos e altera apenas recibos. Descreva grupos, permissões e uma data para reavaliá-los.'],
 ['pro-linux-admin','linux-patch','','O servidor de impressão tem uma atualização pendente. Planeje uma janela, cópia de segurança, teste de retorno e responsável.'],
 ['pro-identity-advanced','','CF-101','O suporte cobre um turno extra. Defina quem aprova o acesso temporário, quando expira e que evento comprova a retirada.'],
 ['appsec','http','','Um contrato aparece em um histórico compartilhado. Decida quais campos não devem estar no endereço da página e por quê.'],
 ['pro-web-security','headers','','Um portal exibe conteúdo vindo de fornecedores. Faça um inventário das origens necessárias e explique como revisar mudanças.'],
 ['pro-api','web-acl','','Ana e Bia têm contratos diferentes. Monte uma matriz de acesso previsto para cada pessoa e cada contrato.'],
 ['pro-secure-dev','secure-query','','A equipe vai publicar um filtro de busca. Escreva dois critérios para revisar o tratamento de entradas e um para as mensagens de erro.'],
 ['pro-crypto-advanced','encoding','','Uma equipe confunde codificação com sigilo. Explique a diferença e proponha quem deve custodiar as chaves de um serviço gerenciado.'],
 ['','web-session','CF-103','Após a troca de função de uma pessoa, o portal ainda mostra dados antigos. Especifique como encerrar sessões e confirmar a correção.']
 ]},
 {name:'Detecção e resposta',focus:'Investigue evidências simuladas e comunique decisões de contenção.',project:'Relatório de incidente',
 brief:'Às 08h10, o monitor sinaliza uma estação do caixa. Às 08h12, o suporte confirma que havia uma atualização agendada. Às 08h16, a mesma estação para de registrar eventos. O caixa reserva está disponível.',
 rubric:['Organizei horários e fontes, separando fatos de hipóteses.','Defini um critério de contenção, o impacto no balcão e o responsável pela decisão.','Expliquei como preservar evidências e confirmar o retorno da telemetria.'],
 units:[
 ['blue','soc-alert','','Um alerta de baixa confiança envolve o caixa principal. Compare a prioridade com um alerta idêntico em uma máquina de demonstração.'],
 ['pro-soc-analysis','soc-correlation','','Dois registros descrevem o mesmo evento em fusos diferentes. Escolha um horário de referência e explique como evitar a contagem dupla.'],
 ['pro-threat-intel','network-event','','Uma fonte externa publicou um alerta sem data de validade. Indique como avaliar a relevância local e quando descartar a informação.'],
 ['dfir','chain','','Uma captura fictícia passa do suporte à análise. Crie uma ficha de transferência com origem, data e condições de armazenamento.'],
 ['pro-forensic','integrity','CF-105','Duas cópias de uma evidência têm registros divergentes. Explique como preservar as duas e documentar a incerteza sem tirar conclusões precipitadas.'],
 ['pro-incident','incident','','Uma estação crítica deixa de registrar eventos. Proponha um caminho de escalonamento e uma alternativa para manter o atendimento.'],
 ['pentest','soc-escalation','','A equipe recebe um relatório de avaliação autorizada. Redija um achado com limite de escopo, evidência fictícia, impacto e recomendação.'],
 ['pro-vulnerability','asset-risk','','Compare uma falha grave em um equipamento isolado com uma falha moderada em um serviço essencial. Justifique a prioridade e o prazo.'],
 ['','forensics-time','','Uma câmera marca 08h05 e está cinco minutos adiantada. Registre o horário original e o ajustado, com a justificativa da correção.'],
 ['','','CF-107','A diretoria precisa decidir se mantém a estação isolada. Escreva um resumo com evidências, risco residual e próximo ponto de decisão.']
 ]},
 {name:'Nuvem, risco e continuidade',focus:'Integre os três projetos em um plano de segurança para duas filiais.',project:'TCC · Plano de segurança e continuidade',
 brief:'Uma segunda filial vai compartilhar o portal de contratos. A direção aceita perder no máximo 30 minutos de dados e precisa voltar a operar em até 4 horas. Use o mapa, a matriz de acesso e o relatório das etapas anteriores para propor um plano de 90 dias.',
 rubric:['Usei evidências dos três projetos e defini os riscos prioritários das duas filiais.','Distribuí ações em 30, 60 e 90 dias com responsáveis e critérios de aceite.','Planejei um ensaio de restauração e medi os limites de 30 minutos de dados e 4 horas de parada.'],
 units:[
 ['cloud','cloud-iam','','Uma rotina envia comprovantes ao armazenamento. Delimite o que a conta de serviço precisa gravar e quais permissões deve dispensar.'],
 ['pro-cloud-sec','','CF-104','A equipe encontra uma pasta compartilhada além do necessário. Liste medidas de proteção imediatas e evidências para verificar a correção.'],
 ['pro-containers','','','Um fornecedor entrega uma nova versão do portal. Especifique quais evidências de procedência, inventário e revisão devem acompanhar a entrega.'],
 ['governance','','','Uma melhoria precisa aguardar orçamento. Registre o risco, o responsável pela decisão, a medida temporária e o prazo de revisão.'],
 ['pro-data-security','data-classification','','A área comercial pede uma planilha de contratos. Proponha os campos mínimos, as restrições de acesso e uma regra de descarte.'],
 ['pro-grc-advanced','','CF-108','Uma auditoria pede evidências de revisão de alertas. Selecione uma amostra sem dados pessoais e defina como registrar exceções.'],
 ['pro-resilience','recovery','','A cópia mais recente é de 08h30 e o serviço parou às 09h15. Compare a perda de dados com a meta de 30 minutos e proponha um ajuste.'],
 ['pro-professional','','','O teste de restauração durou cinco horas. Escreva uma nota à direção que informe impacto, diferença para a meta e a próxima decisão.'],
 ['','loglinux','','A filial reserva assumiu o atendimento. Planeje uma conferência dos registros antes e depois da retomada, identificando a pessoa responsável.'],
 ['','','','Compare seus três projetos anteriores. Liste uma dependência em comum, um controle que falta e um indicador mensal para acompanhá-lo.']
 ]}
];
