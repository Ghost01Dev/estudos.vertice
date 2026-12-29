/* Aulas adicionais: conceito e aplicação defensiva em ambientes autorizados. */
const expansionCatalog = [
['digital','Literacia e segurança pessoal','Iniciante','⌘','fund',`
Inventário de dispositivos|Mapeia computadores, celulares e equipamentos conectados, seus responsáveis e seu estado.|Compare o inventário com os equipamentos de uma sala e marque dispositivos sem dono.
Atualização automática|Instala correções aprovadas regularmente, reduzindo o tempo de exposição a falhas conhecidas.|Verifique a data da última atualização em uma estação fictícia.
Conta de recuperação|Permite recuperar uma conta por um canal previamente validado.|Confirme se o telefone e o e-mail de recuperação continuam sob controle do titular.
Gerenciador de senhas|Gera e armazena segredos únicos protegidos por uma credencial principal.|Identifique duas contas que reutilizam uma senha e planeje a troca.
Frase-senha|Combina palavras difíceis de adivinhar para formar um segredo longo.|Compare uma frase aleatória longa com uma sequência previsível.
Bloqueio de tela|Restringe o uso local de um equipamento quando o usuário se afasta.|Defina um tempo de bloqueio coerente com o ambiente de trabalho.
Criptografia de disco|Protege dados em repouso se a mídia for acessada fora do sistema autorizado.|Ao avaliar um notebook perdido, verifique se a unidade estava criptografada.
Permissões de aplicativo|Controlam quais recursos como câmera, contatos e localização um aplicativo pode usar.|Revise concessões que não correspondem à função do aplicativo.
Perfil de navegador|Separa históricos, sessões e configurações entre contextos de uso.|Mantenha atividades de trabalho separadas das contas pessoais.
Extensões confiáveis|Extensões têm acesso variável ao navegador e exigem análise de origem e permissões.|Revise a lista de extensões e remova as que não são necessárias.
Cópia offline|Mantém uma versão dos dados separada da rede ou equipamento em uso.|Confirme que o backup não fica continuamente conectado à fonte.
Compartilhamento por link|Concede acesso a um recurso por endereço e política definidos.|Revise o alcance e validade de um link de documento.
Verificação de destinatário|Confirma que uma informação será enviada à pessoa e ao canal pretendidos.|Antes de enviar uma planilha confidencial, confira destinatários e anexos.
Descarte seguro|Remove dados de mídias conforme sua classificação e procedimento aprovado.|Registre o método utilizado ao aposentar um equipamento.
Rede de visitantes|Separa equipamentos de convidados dos recursos internos de uma organização.|Confira se a rede de convidados alcança somente serviços autorizados.
Consciência de phishing|Identifica sinais de fraude e confirma pedidos por canais independentes.|Uma mensagem exige ação urgente: contate a instituição por um canal conhecido.
Notificação de incidente|Comunica suspeitas ao responsável por um canal definido, sem divulgar dados desnecessários.|Reúna horário e descrição de um evento antes de reportá-lo.
Plano de emergência digital|Define contatos, métodos de recuperação e procedimentos em caso de perda de acesso.|Simule a perda do celular e verifique como recuperar as contas sem ele.`],
['os-core','Sistemas e arquitetura','Iniciante','>_','linux',`
Kernel e espaço de usuário|Separam componentes privilegiados do sistema de aplicações comuns.|Compare o impacto de uma falha em um aplicativo com uma falha no kernel.
Chamadas de sistema|São interfaces controladas para solicitar recursos ao sistema operacional.|Reconheça a abertura de um arquivo como uma operação mediada pelo sistema.
Memória virtual|Fornece espaços de endereçamento individuais aos processos.|Observe como a separação de memória reduz interferências entre aplicativos.
Paginação|Organiza a memória em blocos que podem ser gerenciados pelo sistema.|Interprete indicadores de memória e disco durante pressão de recursos.
Processo pai e filho|Representam relações de criação e execução entre processos.|Em uma árvore fictícia, confirme o processo responsável por iniciar um aplicativo.
Threads|Permitem múltiplos fluxos de execução em um processo compartilhando recursos.|Distinga uma aplicação com vários threads de vários processos independentes.
Estado de processo|Indica se um processo executa, espera, termina ou está pronto para execução.|Compare um serviço em espera normal com um processo encerrado inesperadamente.
Sistema de arquivos|Organiza nomes, diretórios, metadados e armazenamento de conteúdo.|Examine o inventário de volumes sem alterar o conteúdo.
Montagem de volume|Disponibiliza um sistema de arquivos em um ponto da árvore de diretórios.|Verifique se um volume de evidências foi montado somente para leitura.
Link simbólico|É uma referência a outro caminho, não necessariamente uma cópia do arquivo.|Antes de alterar um caminho, confira para onde a referência aponta.
Metadados de arquivo|Descrevem atributos como tamanho, proprietário e datas.|Colete tamanho e horário junto ao arquivo para contextualizar sua análise.
Identificador de usuário|Representa uma conta no sistema operacional, independentemente do nome exibido.|Compare os identificadores registrados em duas fontes de log.
Grupo de usuários|Agrupa identidades para atribuição coletiva de permissões.|Revise membros de um grupo que possui acesso a relatórios.
Serviço do sistema|Executa uma função em segundo plano com configuração e identidade definidas.|Verifique o proprietário e a finalidade de um serviço desconhecido.
Variável de ambiente|Fornece configurações a processos sem alterar o código da aplicação.|Confira se valores sensíveis não são incluídos em logs ou capturas.
Inicialização segura|Verifica componentes confiáveis durante a sequência de inicialização.|Verifique o estado da proteção em um inventário autorizado.
Isolamento por virtualização|Separa sistemas convidados por meio de uma camada de virtualização.|Use uma máquina de laboratório sem acesso a dados pessoais.
Instantâneo de máquina virtual|Captura um estado específico para recuperação ou repetição de treinamento.|Crie um ponto de retorno antes de modificar o laboratório.`],
['linux-admin','Administração Linux defensiva','Intermediário','>_','linux',`
pwd|Exibe o diretório de trabalho atual.|Confirme o caminho antes de manipular arquivos.
ls -l|Lista itens com metadados de permissões, tamanho e propriedade.|Leia a coluna de permissões de um arquivo fictício.
cat|Mostra o conteúdo de arquivos de texto.|Leia uma política local sem modificá-la.
head e tail|Exibem o início ou fim de um arquivo de texto.|Examine somente os registros mais recentes de um log de treino.
grep|Localiza linhas que correspondem a um padrão em texto local.|Filtre a palavra ERROR em um arquivo de log sintético.
wc|Conta linhas, palavras ou bytes de arquivos.|Compare a quantidade de registros coletados com a esperada.
sha256sum|Calcula um resumo SHA-256 de um arquivo local.|Compare o resultado de uma cópia com um hash confiável.
stat|Exibe metadados detalhados de um arquivo.|Registre permissões e datas em uma coleta autorizada.
df|Mostra utilização do espaço dos sistemas de arquivos montados.|Investigue um alerta de disco quase cheio.
du|Estima o uso de espaço por arquivos e diretórios.|Identifique qual pasta de logs ocupa mais espaço sem excluir dados.
ps|Lista processos e atributos em execução.|Compare a lista de processos com o inventário esperado.
top|Mostra uma visão dinâmica do consumo de recursos.|Observe se um processo conhecido apresenta uso elevado de CPU.
id|Mostra identificadores de usuário e grupos de uma conta.|Confirme quais grupos pertencem à conta de análise.
umask|Define permissões a retirar das permissões iniciais de arquivos criados.|Revise a política padrão de arquivos de um serviço.
sudo|Permite ações autorizadas sob outra identidade conforme uma política.|Confira se a elevação tem justificativa e registro.
journalctl|Consulta eventos do journal em sistemas que utilizam systemd.|Examine registros de um serviço de treino no período relevante.
systemctl status|Consulta o estado de serviços gerenciados pelo systemd.|Verifique se um serviço esperado está ativo sem reiniciá-lo.
Logrotate|Organiza rotação e retenção de arquivos de log segundo política.|Confirme se registros de auditoria são preservados pelo período definido.`],
['windows','Windows e proteção de endpoints','Intermediário','▣','linux',`
Conta local|Identidade gerenciada no próprio computador.|Diferencie acesso local de uma conta central de diretório.
Conta de domínio|Identidade administrada por um serviço central de diretório.|Revise políticas de acesso de um usuário corporativo.
SID|Identificador de segurança usado para representar uma entidade no Windows.|Correlacione um registro com a identidade correta apesar de mudança no nome.
ACL de NTFS|Lista permissões aplicáveis a arquivos e diretórios.|Revise se uma pasta de RH é visível apenas ao grupo autorizado.
UAC|Solicita elevação para ações administrativas conforme a política.|Confirme o motivo de uma solicitação inesperada de privilégio.
Serviços Windows|Processos em segundo plano administrados pelo sistema.|Verifique a conta sob a qual um serviço conhecido opera.
Registro do Windows|Armazena configurações do sistema e dos aplicativos.|Documente a origem de uma configuração sem modificá-la.
Visualizador de Eventos|Permite consultar logs organizados em canais.|Inspecione eventos de segurança de uma estação fictícia.
Canal Security|Registra eventos de auditoria quando a política está configurada.|Correlacione eventos de autenticação com outros registros.
Canal System|Registra eventos relativos a componentes e serviços do sistema.|Investigue a indisponibilidade de um serviço.
Canal Application|Contém eventos emitidos por aplicativos.|Compare erros de aplicação com horários de reclamações.
Microsoft Defender|Componente de proteção que detecta e responde a ameaças conforme configuração.|Verifique status, atualização e alertas, sem desativar proteções.
BitLocker|Proteção criptográfica de volumes no Windows.|Examine o estado de proteção de um equipamento inventariado.
Windows Firewall|Aplica políticas de conexões de entrada e saída.|Revise regras permitidas para um serviço específico.
Política de Grupo|Mecanismo central para distribuir configurações de segurança.|Confira se a política de bloqueio de tela foi aplicada.
PowerShell administrativo|Interface de automação e consulta do Windows.|Prefira consultas de inventário somente leitura em um laboratório.
Restauração de sistema|Mantém pontos de recuperação de certas configurações do sistema.|Diferencie recuperação de configuração de backup dos documentos.
Atualização de endpoint|Processo de verificar, testar e aplicar atualizações no dispositivo.|Compare a versão instalada com a linha de base aprovada.`],
['network-ip','Endereçamento e protocolos IP','Iniciante','⌗','network',`
IPv4|Identifica uma interface com endereço de 32 bits.|Reconheça 192.0.2.10 como endereço de exemplo.
IPv6|Utiliza endereços de 128 bits e notação hexadecimal.|Reconheça 2001:db8::1 como endereço reservado para documentação.
CIDR|Expressa o tamanho do prefixo de rede por uma barra seguida de número.|Compare os prefixos /24 e /26 sem confundir tamanho com host.
Endereço de rede|Identifica o prefixo que agrupa um conjunto de endereços.|Separe rede e host em um exercício de sub-redes.
Gateway padrão|Encaminha destinos não abrangidos por rotas mais específicas.|Identifique o caminho para uma outra sub-rede em um diagrama.
Tabela de rotas|Associa prefixos de destino a interfaces ou próximos saltos.|Compare a rota mais específica com a rota padrão.
Loopback|Interface que permite comunicação local com o próprio host.|Reconheça um serviço limitado a 127.0.0.1.
ARP|Resolve endereços IPv4 em endereços de enlace numa rede local.|Examine associações IP-MAC registradas em uma captura fictícia.
Neighbor Discovery|Usa mensagens IPv6 para descobrir vizinhos e roteadores.|Verifique a correspondência de uma interface com seu vizinho.
DHCP|Distribui parâmetros de rede como endereço, gateway e DNS.|Analise a concessão de um endereço a um dispositivo cadastrado.
Lease DHCP|Concessão temporária de parâmetros de rede a um cliente.|Compare o instante de expiração com a duração configurada.
ICMP|Transporta informações de controle e diagnósticos IP.|Interprete uma mensagem de destino inalcançável em laboratório.
TTL e Hop Limit|Limitam o número de saltos de um pacote para evitar circulação indefinida.|Compare a diminuição do contador em uma rota simulada.
Porta de transporte|Identifica um ponto de comunicação de uma aplicação em TCP ou UDP.|Separe endereço do host e número da porta em um fluxo.
Handshake TCP|Estabelece uma conexão por troca inicial de mensagens de controle.|Identifique uma conexão iniciada e uma já estabelecida em registros.
Retransmissão TCP|Envia novamente dados que não foram confirmados.|Relacione perda de pacotes a atraso observado em uma sessão fictícia.
MTU|Limita o tamanho de um pacote ou quadro na camada correspondente.|Investigue incompatibilidade de tamanho em um diagnóstico de conectividade.
NAT|Traduz endereços e eventualmente portas conforme política do equipamento.|Correlacione o endereço interno ao mapeamento registrado.`],
['network-design','Arquitetura de redes seguras','Intermediário','⌗','network',`
Camada de acesso|Conecta equipamentos finais à infraestrutura local.|Indique onde ficam os computadores em uma topologia.
Camada de distribuição|Agrega conexões de acesso e políticas de roteamento.|Identifique o ponto de interligação de setores.
VLAN|Separa logicamente redes de enlace em uma infraestrutura compartilhada.|Separe equipamentos de escritório e laboratório em segmentos.
Trunk VLAN|Transporta quadros associados a múltiplas VLANs autorizadas.|Confira quais VLANs precisam cruzar um enlace.
DMZ|Segmento intermediário para serviços expostos sob controles específicos.|Coloque um servidor público longe do segmento de dados internos.
Firewall stateful|Considera o estado de uma conexão ao aplicar regras.|Distinga uma resposta permitida de uma nova conexão não autorizada.
Regra de entrada|Controla fluxos que chegam a um recurso ou segmento.|Revise origem, destino, serviço e justificativa da permissão.
Regra de saída|Controla fluxos originados em um recurso ou segmento.|Verifique se um servidor precisa comunicar apenas com dependências definidas.
Negação por padrão|Bloqueia fluxos não explicitamente permitidos.|Teste em uma simulação se um destino fora da política é recusado.
Lista de controle de acesso de rede|Conjunto de critérios para permitir ou negar tráfego.|Documente a ordem e o propósito de regras.
Proxy|Intermedeia conexões de clientes a serviços conforme configuração.|Compare registros de acesso direto com os do intermediário.
Proxy reverso|Recebe solicitações em nome de serviços internos.|Verifique quais aplicações podem ser publicadas por ele.
Balanceador de carga|Distribui solicitações entre instâncias de serviço.|Simule a indisponibilidade de uma instância e o redirecionamento.
VPN|Cria um túnel protegido entre origens autorizadas.|Revise identidades e rotas permitidas para acesso remoto.
NAC|Controla a admissão de dispositivos em uma rede.|Avalie o tratamento de um equipamento fora do inventário.
Rede de gerenciamento|Reserva caminhos de administração para recursos autorizados.|Exclua acesso administrativo da rede de visitantes.
Microsegmentação|Estabelece regras de comunicação entre recursos em granularidade fina.|Limite um serviço de aplicação às dependências documentadas.
Zero Trust de rede|Exige verificação contínua e acesso limitado, sem presumir confiança pela localização.|Revise identidade, estado do dispositivo e autorização de uma conexão.`],
['dns-http','DNS, HTTP e serviços','Intermediário','</>','web',`
Registro A|Associa um nome DNS a endereço IPv4.|Identifique a resolução IPv4 de um serviço fictício.
Registro AAAA|Associa um nome DNS a endereço IPv6.|Separe respostas IPv4 e IPv6 em registros.
Registro CNAME|Cria um alias para outro nome DNS.|Rastreie o nome canônico de um serviço de treino.
Registro MX|Indica os servidores responsáveis por receber email de um domínio.|Compare as prioridades de servidores de email.
Registro TXT|Publica valores textuais usados inclusive para algumas políticas de domínio.|Identifique uma política de email em registros fictícios.
TTL DNS|Indica o período pelo qual uma resposta pode permanecer em cache.|Explique por que uma mudança pode não ser visível imediatamente.
DNS recursivo|Consulta outros servidores para obter uma resposta em nome do cliente.|Distinga o resolvedor da autoridade de um domínio.
DNS autoritativo|Fornece respostas para uma zona sob sua responsabilidade.|Identifique de onde vem o registro oficial da zona.
DNSSEC|Autentica dados DNS por assinaturas, sem criptografar a consulta.|Diferencie autenticidade de confidencialidade de DNS.
Método GET|Solicita representação de um recurso sem a intenção de alterar estado.|Identifique uma leitura em uma tabela de requisições.
Método POST|Envia dados para processamento conforme o recurso.|Reconheça a operação de envio de formulário.
Status HTTP 200|Indica sucesso no processamento da solicitação.|Correlacione a resposta com a operação registrada.
Status HTTP 401|Indica ausência de credenciais válidas para o recurso.|Diferencie falha de autenticação de erro de servidor.
Status HTTP 403|Indica que o servidor recusa atender à solicitação.|Verifique se a política de autorização explica a recusa.
Status HTTP 404|Indica que o recurso não foi encontrado, ou não é revelado.|Evite concluir que houve comprometimento apenas pelo código.
Status HTTP 429|Indica excesso de solicitações no contexto da política de limites.|Analise se o volume observado excede o limite documentado.
Cabeçalho Content-Type|Descreve o tipo de mídia do conteúdo da mensagem.|Confirme se a API entrega JSON quando esperado.
Cookie de sessão|Transporta um identificador de sessão conforme políticas de segurança.|Revise escopo, duração e atributos de um cookie fictício.`],
['web-security','Segurança de aplicações web','Intermediário','</>','web',`
Validação de entrada|Confere dados recebidos por regras de formato, tamanho e domínio.|Defina os valores aceitáveis para um campo de quantidade.
Codificação de saída|Representa dados não confiáveis de forma apropriada ao contexto de renderização.|Revise como um comentário é exibido como texto.
Consultas parametrizadas|Separam os valores fornecidos da estrutura da instrução de banco de dados.|Verifique se uma consulta usa parâmetros em vez de concatenar campos.
Autorização por objeto|Confere acesso ao recurso específico em cada solicitação.|Analise se um pedido pertence à conta que tenta consultá-lo.
Autorização por função|Restringe operações conforme permissões associadas a um papel.|Compare ações de leitura com as de administração.
Validação no servidor|Impõe regras no lado confiável, independentemente da interface do usuário.|Confirme que restrições do formulário também existem no servidor.
Sessão expirada|Limita o período de validade de uma identidade autenticada.|Verifique se uma sessão inativa é recusada após o prazo configurado.
Rotação de sessão|Renova identificadores ao mudar contextos de autenticação.|Revise a transição de visitante para usuário autenticado.
Atributo Secure|Restringe o envio de cookie a conexões seguras.|Confira o atributo em uma configuração de sessão de treino.
Atributo HttpOnly|Impede acesso ao cookie por scripts de páginas compatíveis.|Identifique cookies de sessão que devem ter o atributo.
Atributo SameSite|Restringe em certos contextos o envio de cookies entre sites.|Avalie a configuração junto aos fluxos legítimos de login.
Proteção CSRF|Verifica a legitimidade de solicitações que alteram estado.|Revise presença de token ou proteção adequada no formulário.
Content Security Policy|Restringe fontes de recursos que o navegador pode carregar ou executar.|Compare uma política de recursos com dependências aprovadas.
Restrição de origem CORS|Controla a leitura de respostas por scripts em outras origens.|Revise quais origens realmente necessitam ler dados autenticados.
HSTS|Instrui navegadores compatíveis a preferir HTTPS para um domínio.|Confirme se a estratégia de HTTPS é adequada antes de habilitar a política.
Upload seguro|Verifica tamanho, tipo e armazenamento de arquivos recebidos.|Defina limites e isolamento para anexos de usuários.
Pagamento idempotente|Evita que repetições da mesma operação autorizada dupliquem um efeito.|Simule o reenvio de uma confirmação de compra e verifique o resultado.
Tratamento de erros|Retorna informações úteis ao usuário sem expor segredos ou detalhes internos.|Substitua mensagens de pilha detalhadas por um identificador de suporte.`],
['api','Segurança de APIs e dados','Avançado','</>','web',`
Contrato de API|Define formatos, operações e resultados esperados da interface.|Compare o esquema documentado com uma resposta fictícia.
Esquema JSON|Descreve a estrutura e restrições de dados JSON.|Verifique se campos obrigatórios e tipos são conferidos.
Versionamento de API|Mantém interfaces compatíveis durante mudanças controladas.|Registre quais clientes ainda usam a versão anterior.
Escopo de token|Limita ações permitidas a uma credencial de acesso.|Confira se um token de leitura não concede escrita.
Audience de token|Identifica o serviço para o qual a credencial foi emitida.|Rejeite em simulação um token destinado a outro serviço.
Issuer de token|Identifica o emissor que deve ser confiável para validação.|Confira se o emissor coincide com a configuração aprovada.
Expiração de token|Define quando a credencial deixa de ser válida.|Compare o horário de validade com o horário de uma requisição.
Validação de assinatura|Comprova autenticidade e integridade conforme chaves e algoritmo confiáveis.|Revise os metadados de validação de um token fictício.
Paginação controlada|Limita volume retornado por conjuntos de dados grandes.|Defina um máximo de registros por página.
Filtro por organização|Restringe dados ao contexto organizacional autorizado.|Analise uma resposta de uma organização sem expor objetos de outra.
Limite de taxa|Controla a quantidade de operações por intervalo e contexto.|Compare o uso de um cliente com a cota acordada.
Limite de payload|Restringe o tamanho de mensagens aceitas.|Estabeleça limites para evitar consumo desnecessário de recursos.
Timeout de serviço|Impõe um tempo máximo de espera por uma operação.|Revise cadeias de dependências com tempo de resposta elevado.
Circuit breaker|Interrompe temporariamente chamadas repetidas a uma dependência problemática.|Simule falha de dependência e observe a recuperação controlada.
Identificador de correlação|Permite relacionar eventos de uma mesma operação em vários serviços.|Agrupe logs fictícios pelo mesmo identificador.
Mascaramento de logs|Oculta informações sensíveis antes de registrar eventos.|Revise se tokens e dados pessoais foram excluídos do log.
Inventário de endpoints|Mantém uma lista de interfaces, versões, proprietários e acesso.|Encontre uma versão sem responsável no inventário.
Desativação de API|Encerra uma interface obsoleta com comunicação e remoção de acesso.|Planeje substituição e confirme que dependências foram migradas.`],
['identity-advanced','Identidade, autenticação e acesso','Intermediário','▣','fund',`
IAM|Conjunto de processos e sistemas para administrar identidades e permissões.|Mapeie usuários, grupos e recursos de uma plataforma fictícia.
RBAC|Concede permissões de acordo com papéis associados a responsabilidades.|Crie papéis distintos para leitura e aprovação.
ABAC|Aplica políticas segundo atributos da identidade, recurso e contexto.|Avalie acesso restrito a um departamento e ambiente.
Menor privilégio|Concede somente as permissões necessárias à tarefa.|Remova privilégios administrativos de uma conta que só lê dados.
Separação de funções|Distribui ações críticas entre identidades diferentes.|Separe aprovação de solicitação e execução de pagamento.
Ciclo JML|Gerencia acessos na entrada, mudança de função e saída de pessoas.|Revise as permissões de um colaborador que mudou de setor.
Conta de serviço|Identidade técnica usada por uma aplicação ou tarefa.|Restrinja o acesso aos recursos necessários à aplicação.
PAM|Administra contas e sessões privilegiadas com controles adicionais.|Revise autorização, duração e auditoria de uma sessão administrativa.
Elevação just-in-time|Concede privilégios temporários somente quando necessários.|Defina uma janela limitada para manutenção aprovada.
MFA resistente a phishing|Usa mecanismos vinculados ao serviço legítimo para reduzir fraudes de autenticação.|Compare uma chave de segurança com códigos enviados por mensagem.
Passkey|Credencial baseada em criptografia de chave pública para autenticação.|Revise o processo de recuperação em caso de perda de dispositivo.
SSO|Permite autenticação centralizada para vários serviços.|Mapeie quais aplicações dependem do provedor de identidade.
SAML|Padrão de troca de declarações de identidade entre partes confiáveis.|Identifique os papéis do provedor de identidade e do serviço.
OAuth|Estrutura de autorização delegada para acesso limitado a recursos.|Distinga concessão de acesso de comprovação de identidade.
OpenID Connect|Camada de identidade que complementa OAuth para autenticação.|Verifique para quem se destina a informação de identidade.
Revogação|Invalida uma credencial ou permissão antes do término normal.|Planeje retirar acesso após saída de um colaborador.
Revisão de acesso|Avalia periodicamente se permissões continuam necessárias.|Encontre grupos sem responsáveis e solicite validação.
Conta de emergência|Identidade controlada para recuperação em situações excepcionais.|Revise monitoramento, custódia e testes do procedimento de acesso.`],
['crypto-advanced','Criptografia aplicada','Intermediário','◇','crypto',`
Criptografia simétrica|Usa segredo compartilhado para operações de proteção e recuperação.|Identifique onde a chave precisa ser mantida em segurança.
Criptografia assimétrica|Usa um par de chaves com funções complementares.|Diferencie o material público do material privado.
AES|Família de criptografia simétrica amplamente utilizada.|Identifique a necessidade de modo e parâmetros seguros além do algoritmo.
Criptografia autenticada|Protege confidencialidade e permite detectar alteração indevida.|Verifique se uma construção protege também a integridade.
Nonce|Valor que deve atender aos requisitos de unicidade ou aleatoriedade do esquema.|Identifique risco de reutilização quando o modo exige unicidade.
Hash criptográfico|Produz resumo de tamanho fixo para representar conteúdo.|Compare resumos de arquivos para verificar integridade.
Colisão de hash|Ocorre quando conteúdos diferentes resultam no mesmo resumo.|Não use algoritmos obsoletos para evidência que exige resistência a colisões.
HMAC|Combina um hash com uma chave secreta para autenticar mensagens.|Distinga resumo público de autenticação com chave.
Assinatura digital|Permite verificar autenticidade e integridade com uma chave pública confiável.|Confirme a assinatura de um artefato de distribuição.
Salt de senha|Valor geralmente único incorporado ao processamento de cada senha.|Confira se hashes de senhas iguais não produzem registros idênticos.
KDF|Deriva chaves ou verificadores de segredos com parâmetros específicos.|Revise se parâmetros adequados são utilizados para armazenamento de senhas.
Entropia|Caracteriza a imprevisibilidade de uma fonte de valores.|Compare segredos gerados aleatoriamente com padrões humanos.
Gerador criptográfico|Fornece valores aleatórios adequados a finalidades de segurança.|Evite geradores comuns para criar tokens de autenticação.
Ciclo de vida de chaves|Abrange criação, distribuição, uso, rotação e destruição de chaves.|Estabeleça responsáveis e procedimentos para chaves vencidas.
KMS|Serviço para gerenciar chaves e operações relacionadas com controle de acesso.|Revise quais aplicações podem solicitar operações de chave.
Certificado digital|Vincula uma identidade a uma chave pública por declaração assinada.|Confira nome, emissor e validade de um certificado de treino.
Cadeia de confiança|Relaciona certificados até uma âncora confiável.|Identifique um certificado intermediário ausente.
TLS|Protege comunicação em trânsito por autenticação e criptografia negociadas.|Revise validade e nome do certificado antes de confiar na sessão.`],
['data-security','Classificação e proteção de informação','Intermediário','◇','crypto',`
Inventário de dados|Mapeia conjuntos de informações, responsáveis e locais de armazenamento.|Liste onde os dados de clientes fictícios são mantidos.
Dados públicos|Informações classificadas para divulgação sem restrições específicas.|Confirme que a divulgação foi autorizada pelo proprietário.
Dados internos|Informações destinadas a uso organizacional limitado.|Revise restrição de compartilhamento de documentos operacionais.
Dados confidenciais|Informações que exigem controles adicionais contra divulgação indevida.|Identifique grupos autorizados a consultar contratos.
Dados pessoais|Informações relacionadas a pessoa identificada ou identificável.|Reconheça identificadores presentes em um relatório.
Minimização|Limita coleta e processamento ao necessário para a finalidade.|Remova campos irrelevantes de um cadastro de treino.
Retenção|Define quanto tempo cada conjunto de informações deve ser mantido.|Compare o prazo previsto com a idade dos registros.
Exclusão controlada|Remove dados conforme autorização, retenção e preservação aplicáveis.|Documente aprovação e resultado de descarte.
Pseudonimização|Substitui identificadores por referências associáveis sob controles definidos.|Separe o mapa de correspondência do conjunto de análise.
Anonimização|Busca inviabilizar identificação de pessoas considerando riscos de reidentificação.|Avalie combinações de atributos que poderiam revelar identidades.
Mascaramento|Reduz exposição de valores no contexto de exibição ou uso.|Mostre somente os últimos caracteres de um identificador quando necessário.
Tokenização|Substitui valores por tokens, preservando correspondência quando requerida.|Restrinja acesso ao repositório que mantém o vínculo.
DLP|Detecta ou controla transferências indevidas de informações sensíveis.|Analise uma política para anexos confidenciais.
Criptografia em repouso|Protege conteúdo armazenado por meio de chaves.|Confira se objetos e cópias usam a proteção prevista.
Criptografia em trânsito|Protege dados durante comunicação entre componentes.|Verifique se a transferência ocorre por canal protegido.
Controle de compartilhamento|Limita usuários, grupos e validade de acesso colaborativo.|Revise links públicos e convites externos.
Registro de acesso a dados|Documenta operações de consulta, alteração e transferência.|Correlacione quem acessou um documento e quando.
Proprietário da informação|Responsável por definir finalidade, acesso adequado e classificação.|Encaminhe uma dúvida de acesso ao responsável cadastrado.`],
['cloud-sec','Segurança de nuvem','Avançado','▥','network',`
Responsabilidade compartilhada|Distribui deveres de segurança entre provedor e cliente conforme o serviço.|Mapeie quem aplica atualizações em uma máquina virtual.
IaaS|Oferece infraestrutura virtualizada com configuração do sistema pelo cliente.|Identifique quem administra a proteção do sistema convidado.
PaaS|Oferece uma plataforma gerenciada para executar aplicações.|Revise responsabilidades de configuração do aplicativo.
SaaS|Disponibiliza software hospedado com configuração e uso pelo cliente.|Confira permissões e políticas de dados de uma conta.
Região de nuvem|Agrupa infraestrutura em uma área geográfica definida pelo provedor.|Compare requisitos de latência e localização de dados.
Zona de disponibilidade|Representa uma área de infraestrutura separada dentro de uma região.|Planeje distribuição para reduzir falha isolada.
Rede virtual privada|Define limites de endereçamento e comunicação de recursos na nuvem.|Separe sub-redes públicas e privadas de um ambiente fictício.
Grupo de segurança|Aplica regras de rede a recursos conforme o modelo do provedor.|Revise origem e destino dos serviços permitidos.
IAM de nuvem|Controla identidades, papéis e permissões sobre recursos.|Limite uma identidade de aplicação ao armazenamento necessário.
Identidade de workload|Identifica um serviço ou tarefa sem exigir segredo estático no código.|Revise a concessão de acesso temporário para processamento.
Armazenamento de objetos|Guarda dados como objetos com metadados e políticas.|Confira se um recipiente de relatórios restringe acesso público.
Política de bucket|Define acesso a um conjunto de objetos.|Compare a configuração com a classificação dos dados.
Log de plano de controle|Registra ações administrativas sobre recursos.|Investigue quem alterou uma política em cenário de treino.
Log de plano de dados|Registra operações realizadas sobre dados quando habilitado.|Confira se consultas a objetos críticos podem ser auditadas.
Inventário de recursos de nuvem|Mapeia serviços, configurações e responsáveis.|Identifique instâncias sem proprietário ou finalidade.
Detecção de desvio|Compara configuração atual com uma linha de base aprovada.|Encontre uma regra alterada sem mudança registrada.
Infraestrutura como código|Representa configuração de infraestrutura em arquivos versionados.|Revise a diferença proposta antes de implantação.
Recuperação entre zonas|Distribui e recupera serviços conforme requisitos de disponibilidade.|Simule indisponibilidade de uma zona e verifique o plano.`],
['containers','Containers e cadeia de software','Avançado','▥','linux',`
Imagem de container|Artefato com sistema de arquivos e metadados necessários à execução.|Identifique versão e origem de uma imagem.
Container em execução|Instância de uma imagem com recursos e contexto específicos.|Compare configuração da imagem com identidade do processo em execução.
Namespace|Isola certas visões de recursos entre processos Linux.|Verifique limites de processos e rede do ambiente de treino.
Cgroup|Organiza e limita consumo de recursos por grupos de processos.|Defina limites de CPU e memória adequados ao serviço.
Registro de imagens|Repositório de artefatos versionados para distribuição de containers.|Revise quem pode publicar imagens aprovadas.
Digest|Identificador baseado no conteúdo de um artefato.|Compare digest esperado com a versão efetivamente implantada.
Imagem mínima|Inclui somente componentes necessários para a função.|Remova dependências não utilizadas durante a construção.
Usuário não privilegiado|Executa o processo com menos permissões que uma conta administrativa.|Confira a identidade configurada para uma aplicação.
Sistema de arquivos somente leitura|Restringe alterações durante a execução, quando aplicável.|Separe diretórios que exigem escrita dos demais.
Segredo de implantação|Informação sensível fornecida ao serviço por mecanismo controlado.|Verifique se credenciais não estão incorporadas à imagem.
SBOM|Lista componentes e versões utilizados para produzir um software.|Use o inventário para identificar dependências que precisam de revisão.
Assinatura de artefato|Relaciona o artefato a uma entidade confiável usando assinatura verificável.|Confira assinatura antes de implantar uma imagem.
Proveniência de build|Documenta como, onde e a partir de quais entradas um artefato foi produzido.|Revise a origem declarada de uma compilação.
Dependência transitiva|Componente incorporado indiretamente por outra dependência.|Encontre versões vulneráveis no inventário completo.
Pipeline CI|Automatiza verificações e construção durante integração de código.|Exija testes antes da publicação do artefato.
Pipeline CD|Automatiza etapas de entrega ou implantação controlada.|Configure aprovação e retorno para ambientes críticos.
Ambiente de staging|Ambiente separado para validação de mudanças antes da produção.|Execute verificações com dados fictícios.
Rollback de implantação|Retorna a uma configuração ou versão anterior após decisão autorizada.|Defina critérios e teste o procedimento de retorno.`],
['vulnerability','Gestão de vulnerabilidades','Intermediário','⚑','fund',`
Vulnerabilidade|Condição que pode facilitar um impacto adverso em contexto específico.|Documente a falha e o ativo afetado.
Exposição|Situação em que um recurso fica alcançável ou acessível em determinado contexto.|Compare alcance interno e externo de um serviço.
CVE|Identificador de uma vulnerabilidade divulgada publicamente.|Relacione um aviso a seu identificador e produto afetado.
CWE|Classificação de tipos de fraqueza de software e hardware.|Agrupe achados conforme a categoria de erro.
CVSS|Sistema de pontuação de características de severidade de vulnerabilidades.|Combine severidade com contexto e importância do negócio.
Probabilidade contextual|Avalia a chance de ocorrência dadas condições e controles existentes.|Considere alcance e controles antes de priorizar.
Impacto de negócio|Expressa consequências para processos, pessoas e informação.|Compare impactos de indisponibilidade em dois serviços.
Triagem de achado|Valida relevância, contexto e duplicidade de uma observação.|Elimine falsos positivos com evidência documentada.
Falso positivo|Indicação de problema quando a condição relevante não está presente.|Confirme a versão e configuração antes de registrar um achado.
Falso negativo|Falha em indicar um problema que efetivamente existe.|Combine verificações independentes quando o risco justificar.
Linha de base de configuração|Estado aprovado que serve como referência de comparação.|Encontre divergências de permissões em inventário simulado.
Janela de manutenção|Período aprovado para mudanças com redução do impacto operacional.|Planeje uma atualização respeitando dependências.
Teste de correção|Confirma que uma alteração resolve a condição observada.|Compare evidências antes e depois em homologação.
Controle compensatório|Reduz risco enquanto o controle principal não pode ser aplicado.|Documente restrição temporária e data de revisão.
Exceção de segurança|Aceitação formal e temporária de condição fora da política.|Registre responsável, justificativa e validade.
SLA de correção|Define prazos acordados para tratar achados por prioridade.|Revise os itens que ultrapassaram o prazo.
Reincidência|Reaparecimento do mesmo tipo de falha após tratamento.|Investigue causa sistêmica e qualidade do processo.
Relatório de vulnerabilidades|Comunica contexto, evidências, impacto e medidas recomendadas.|Produza um registro objetivo sem dados sensíveis desnecessários.`],
['soc-analysis','SOC e análise de alertas','Intermediário','⬡','soc',`
Evento|Registro de uma ocorrência observável em sistema ou processo.|Identifique horário, fonte, identidade e resultado.
Alerta|Sinal de uma condição que merece avaliação segundo uma regra.|Classifique uma notificação sem presumir incidente.
Incidente|Ocorrência que compromete ou ameaça objetivos de segurança conforme critérios definidos.|Acione o processo de resposta após determinar contexto.
SIEM|Centraliza e correlaciona registros para monitoramento e investigação.|Agrupe eventos de fontes distintas pelo mesmo identificador.
SOAR|Orquestra atividades e respostas segundo fluxos definidos.|Revise quais ações exigem confirmação humana.
EDR|Coleta sinais e apoia investigação e resposta em endpoints.|Compare sequência de atividades de uma estação fictícia.
NDR|Usa telemetria de rede para identificar condições que merecem investigação.|Analise comunicações fora do padrão esperado.
Normalização de eventos|Converte campos de fontes diferentes para um formato comum.|Mapeie campos de horário e usuário em registros sintéticos.
Enriquecimento|Acrescenta contexto de ativos, usuários ou indicadores a eventos.|Acrescente criticidade do equipamento ao alerta.
Correlação|Relaciona eventos que compartilham tempo, identidade ou outro contexto.|Vincule um alerta a um chamado existente.
Linha de base|Representa comportamento esperado de um ambiente ou ativo.|Compare volume habitual com variação observada.
Severidade de alerta|Representa gravidade atribuída à condição detectada.|Revise a classificação após receber novas evidências.
Prioridade de atendimento|Ordena casos considerando contexto, urgência e impacto.|Selecione primeiro o caso que afeta serviço crítico.
Escalonamento|Encaminha caso para equipe ou responsável com competência adequada.|Inclua resumo, evidências e ação pendente no encaminhamento.
Regra de detecção|Define condição observável que gera sinal de segurança.|Teste a regra com exemplos positivos e negativos.
Ajuste de detecção|Melhora utilidade de alertas sem perder cobertura necessária.|Revise ocorrências legítimas recorrentes antes de alterar a regra.
Cobertura de monitoramento|Indica quais ativos e eventos são efetivamente observados.|Identifique sistemas críticos sem registros disponíveis.
Passagem de turno|Transfere contexto, pendências e prioridades entre responsáveis.|Prepare um resumo de casos em aberto para a próxima equipe.`],
['incident','Resposta e recuperação de incidentes','Avançado','⬡','soc',`
Preparação|Define recursos, contatos e procedimentos antes de incidentes.|Confirme que responsáveis podem ser contatados.
Identificação|Reconhece e classifica condições com potencial de impacto.|Compare evidências com os critérios de incidente.
Escopo de incidente|Delimita ativos, pessoas, dados e processos afetados com evidências disponíveis.|Registre o que foi confirmado e o que permanece incerto.
Contenção|Limita a propagação ou impacto conforme plano autorizado.|Escolha medida reversível considerando sistemas críticos.
Preservação|Protege evidências e registros necessários à análise.|Documente origem e mantenha cópias protegidas.
Erradicação|Remove a condição responsável por um incidente após avaliação.|Confirme que a causa foi tratada antes de restaurar o serviço.
Recuperação|Restabelece operações de forma controlada e monitorada.|Valide integridade e funcionalidades essenciais.
Lições aprendidas|Revisa causas, eficácia e melhorias após o encerramento.|Defina responsáveis e prazos para ações futuras.
Playbook|Descreve passos e decisões para uma categoria de incidente.|Revise critérios de escalonamento de um cenário fictício.
Runbook|Documenta tarefas operacionais repetíveis e aprovadas.|Verifique dependências e critérios de sucesso.
Canal de crise|Meio de comunicação definido para coordenar resposta excepcional.|Confirme participantes e proteção das informações.
Registro de decisão|Documenta decisão, justificativa, responsável e horário.|Registre por que determinada medida foi selecionada.
Indicador de comprometimento|Observação que pode contribuir para identificar atividade maliciosa.|Valide contexto e confiabilidade antes de tomar ação.
Indicador de comportamento|Sinal baseado em atividade observável em vez de apenas um valor fixo.|Relacione eventos sequenciais a uma hipótese.
Impacto confirmado|Consequência sustentada por evidência da investigação.|Separe fatos observados de cenários possíveis.
Hipótese de investigação|Explicação provisória que deve ser testada com evidências.|Formule hipótese alternativa para um alerta incomum.
Tempo de detecção|Intervalo entre evento relevante e sua identificação.|Compare incidentes considerando como o início foi definido.
Tempo de recuperação|Intervalo entre a condição de impacto e retorno ao critério de operação.|Defina marco mensurável para encerrar recuperação.`],
['forensic','Forense digital e evidências','Avançado','◇','crypto',`
Cadeia de custódia|Documenta responsáveis, transferências e condições de uma evidência.|Verifique lacunas de identificação e horário em um formulário.
Imagem forense|Cópia documentada de uma mídia conforme método adequado ao caso.|Compare integridade da cópia com o valor de referência.
Aquisição lógica|Coleta objetos acessíveis pelo sistema ou aplicativo conforme escopo.|Documente pastas coletadas e limitações.
Aquisição física|Coleta dados de mídia em nível mais baixo quando aplicável e autorizado.|Registre o dispositivo e método utilizado.
Bloqueador de escrita|Reduz risco de alterar uma mídia durante leitura forense.|Verifique o modo de acesso antes de coletar.
Hash de evidência|Resumo usado para comparar integridade de conteúdo coletado.|Valide o hash de uma cópia antes da análise.
Original preservado|Evidência mantida protegida para reduzir alterações.|Trabalhe em cópia verificada em vez de editar o original.
Identificador de evidência|Código único que relaciona objeto a sua documentação.|Confira se arquivo e formulário usam o mesmo identificador.
Time zone|Contextualiza horários que podem vir de fusos diferentes.|Normalize eventos mantendo o valor original.
Desvio de relógio|Diferença entre horários de sistemas e uma referência.|Documente o desvio antes de ordenar eventos.
Linha do tempo forense|Organiza registros temporalmente com fonte e confiança.|Monte sequência de eventos de um caso fictício.
Artefato digital|Vestígio armazenado ou registrado que pode fornecer contexto.|Relacione um arquivo de log à sua origem.
Metadado de criação|Data registrada para criação de determinado objeto conforme o sistema.|Verifique significado e possíveis alterações da data.
Metadado de modificação|Data registrada para alteração de conteúdo ou atributo conforme o sistema.|Compare com outros registros antes de inferir atividade humana.
Evidência volátil|Informação que pode desaparecer com desligamento ou mudança do sistema.|Avalie prioridade de preservação conforme plano autorizado.
Reprodutibilidade|Capacidade de repetir um procedimento e obter resultado consistente.|Registre ferramenta, versão e entradas utilizadas.
Limitação de análise|Condição que restringe conclusões possíveis a partir das fontes.|Declare a ausência de registros de determinado intervalo.
Relatório forense|Comunica método, evidências, conclusões e limitações de modo rastreável.|Separe observações de interpretações e inclua identificadores.`],
['threat-intel','Inteligência de ameaças defensiva','Avançado','⬡','soc',`
Inteligência estratégica|Contextualiza tendências e riscos relevantes para decisões de longo prazo.|Relacione mudanças de exposição com prioridades de investimento defensivo.
Inteligência operacional|Contextualiza atividades e campanhas relevantes para equipes de resposta.|Prepare um resumo de risco com ações de monitoramento.
Inteligência tática|Descreve comportamentos e padrões para orientar controles defensivos.|Mapeie padrões observáveis em registros de laboratório.
Inteligência técnica|Organiza indicadores técnicos com contexto e validade.|Revise indicadores expirados ou sem fonte confiável.
Requisito de inteligência|Define a pergunta que a análise precisa responder.|Estabeleça objetivo antes de coletar informações.
Fonte primária|Fornece observação ou informação diretamente da origem.|Distinga relatório original de comentário sobre ele.
Confiabilidade de fonte|Avalia histórico, método e transparência da fonte.|Registre por que uma referência merece confiança.
Confiança analítica|Expressa grau de suporte de uma conclusão pela evidência disponível.|Classifique uma hipótese como baixa confiança quando faltam registros.
Indicador de endereço|Valor de rede que pode ser correlacionado com atividade observada.|Verifique validade temporal e uso compartilhado antes de bloquear.
Indicador de domínio|Nome relacionado a uma observação e seu contexto.|Compare com registros de resolução sem presumir propriedade maliciosa.
Indicador de arquivo|Resumo ou metadado associado a um arquivo de interesse.|Confirme associação e proveniência antes de classificar.
TTP|Abrevia táticas, técnicas e procedimentos usados para descrever comportamentos.|Agrupe observações defensivas por tipo de atividade.
Mapeamento comportamental|Relaciona eventos observados a categorias conhecidas de comportamento.|Registre evidências que sustentam cada associação.
Hipótese alternativa|Explicação concorrente para um conjunto de observações.|Considere manutenção legítima antes de concluir ameaça.
Validade temporal|Considera quando uma observação era relevante e por quanto tempo.|Encontre indicadores antigos que exigem revisão.
Compartilhamento responsável|Distribui informação conforme autorização e restrições de uso.|Remova dados pessoais desnecessários de um boletim.
Feedback de inteligência|Avalia se a informação produziu decisões melhores.|Registre quais indicadores foram úteis para detecção.
Boletim de ameaças|Comunica observações, contexto, recomendações e grau de confiança.|Crie um resumo defensivo de um caso fictício.`],
['secure-dev','Engenharia e desenvolvimento seguro','Intermediário','</>','web',`
Requisito de segurança|Define uma propriedade de proteção verificável.|Especifique quem pode acessar um relatório.
Modelagem de ameaças|Explora ativos, limites de confiança, riscos e medidas de proteção.|Desenhe componentes e examine fluxos de dados.
Limite de confiança|Ponto em que informações passam entre contextos com confiança distinta.|Marque a fronteira entre navegador e servidor.
Diagrama de fluxo de dados|Representa fontes, destinos e processamento de informações.|Mostre quais serviços manipulam dados pessoais.
Design seguro|Incorpora princípios de proteção ao projetar componentes.|Opte por permissões mínimas por padrão.
Revisão de código|Examina alterações por critérios funcionais e de segurança.|Revise validação e tratamento de erros com checklist.
Teste unitário de segurança|Valida uma propriedade de proteção em unidade isolada.|Teste se uma função rejeita valores inválidos.
Teste de integração de segurança|Verifica controles que dependem de múltiplos componentes.|Teste a autorização entre API e serviço de dados.
Teste de regressão|Confirma que uma alteração não reintroduz problema conhecido.|Adicione teste para uma falha de autorização corrigida.
SAST|Analisa código ou representação estática em busca de fraquezas.|Valide o contexto de uma indicação automatizada.
DAST|Analisa comportamento de uma aplicação em execução dentro de escopo autorizado.|Utilize homologação fictícia e documente resultados.
SCA|Avalia componentes de software e suas dependências.|Compare versões com o inventário e avisos aplicáveis.
Segredo em código|Credencial incorporada ao código ou histórico, criando exposição.|Remova o segredo do fluxo aprovado e solicite rotação.
Revisão de dependências|Avalia origem, manutenção e necessidade de componentes externos.|Remova pacotes não utilizados antes da publicação.
Ambiente segregado|Mantém desenvolvimento, teste e produção separados.|Evite copiar dados reais para demonstrações.
Observabilidade segura|Inclui métricas e logs úteis sem expor dados sensíveis.|Defina registros de erro com identificadores e sem tokens.
Mudança controlada|Exige planejamento, validação e registro para alterações significativas.|Confirme aprovação e teste antes de implantação.
Aceitação de release|Conjunto de critérios que devem ser cumpridos antes de publicar.|Revise testes, dependências, aprovação e estratégia de retorno.`],
['resilience','Continuidade, backup e resiliência','Intermediário','▥','fund',`
Análise de impacto|Identifica consequências de interrupção em processos ao longo do tempo.|Priorize serviços essenciais em um cenário de indisponibilidade.
RTO|Meta de intervalo para restaurar uma função após interrupção.|Defina prazo de retorno aceitável para serviço fictício.
RPO|Meta de perda de dados aceitável medida em tempo.|Compare frequência de backup com a meta de perda.
Backup completo|Copia todos os dados definidos no escopo.|Planeje uma cópia integral e verifique restauração.
Backup incremental|Copia alterações desde a referência de backup anterior.|Identifique a cadeia necessária à restauração.
Backup diferencial|Copia mudanças desde o último backup completo.|Compare o conjunto necessário para recuperar uma versão.
Regra 3-2-1|Estratégia de múltiplas cópias em diferentes mídias com uma cópia fora do local.|Verifique se uma única falha pode atingir todas as cópias.
Backup imutável|Mantém cópia protegida contra alterações pelo período configurado.|Confirme controles de retenção e acesso administrativo.
Teste de restauração|Verifica que cópias podem recuperar dados e serviços.|Restaure amostra fictícia e compare integridade.
Redundância|Duplica capacidade ou componentes para reduzir impacto de falha.|Identifique o que permanece disponível após falha de uma instância.
Failover|Transfere serviço para recurso alternativo quando ocorre falha.|Simule mudança controlada para ambiente de recuperação.
Ponto único de falha|Componente cuja indisponibilidade interrompe uma função sem alternativa.|Marque dependências que não possuem caminho substituto.
Capacidade de reserva|Recursos disponíveis para absorver aumento de carga ou falha.|Verifique se o ambiente alternativo suporta o volume esperado.
Plano de continuidade|Orienta como manter processos essenciais durante interrupção.|Defina responsáveis, comunicação e operação alternativa.
Plano de recuperação de desastre|Orienta restauração de infraestrutura e dados após evento grave.|Documente ordem de recuperação e critérios de sucesso.
Exercício de mesa|Simula decisões e comunicação sem interromper serviços reais.|Reúna responsáveis para discutir um cenário fictício.
Dependência crítica|Serviço ou recurso indispensável para uma função.|Mapeie identidades, rede e armazenamento necessários.
Validação pós-recuperação|Confirma que serviço restaurado atende requisitos funcionais e de segurança.|Verifique acesso, integridade e monitoramento antes do encerramento.`],
['grc-advanced','Governança, risco e auditoria','Avançado','▤','fund',`
Política|Documento que estabelece princípios e expectativas aprovados.|Identifique qual norma interna define o acesso a dados.
Padrão|Define requisitos específicos e mensuráveis dentro de uma política.|Confirme os parâmetros exigidos para configuração segura.
Procedimento|Descreve ações, ordem e responsáveis para cumprir uma atividade.|Revise o fluxo de aprovação de acesso.
Diretriz|Oferece recomendação de prática com flexibilidade conforme contexto.|Distinga orientação recomendada de requisito obrigatório.
Apetite de risco|Define a quantidade e tipo de risco que uma organização aceita buscar.|Compare uma decisão com objetivos e limites definidos.
Tolerância a risco|Expressa limites aceitáveis de variação em um contexto mensurável.|Defina o máximo de indisponibilidade aceito em serviço fictício.
Risco inerente|Risco avaliado sem considerar os controles existentes relevantes.|Documente ameaças e impacto antes de aplicar controles.
Risco residual|Risco que permanece após controles e medidas de tratamento.|Revise se o resultado atende aos limites estabelecidos.
Registro de risco|Reúne descrição, impacto, responsável, tratamento e situação de riscos.|Atualize prazo de uma medida corretiva.
Tratamento de risco|Seleciona ações para reduzir, evitar, transferir ou aceitar riscos.|Justifique a opção escolhida e sua aprovação.
Controle preventivo|Busca evitar a ocorrência de condição indesejada.|Associe uma permissão restrita ao objetivo de prevenção.
Controle detectivo|Busca identificar ocorrências ou condições relevantes.|Associe um alerta de autenticação ao objetivo de detecção.
Controle corretivo|Busca restaurar ou mitigar após um evento.|Associe recuperação de backups à resposta.
Evidência de auditoria|Informação que sustenta uma avaliação contra critérios.|Colete registros relevantes com origem e período definidos.
Amostragem|Seleciona parte de uma população para avaliar características.|Documente método de seleção e limitações.
Não conformidade|Descumprimento de requisito ou critério aplicável.|Registre requisito, evidência e ação planejada.
Plano de ação|Define atividade, responsável, prazo e critério de conclusão.|Acompanhe a correção de uma deficiência até validação.
Indicador de desempenho|Mede resultado ou funcionamento de processo conforme objetivo.|Calcule a proporção de revisões de acesso concluídas no prazo.`],
['mobile-iot','Dispositivos móveis e IoT','Intermediário','⌘','network',`
MDM|Gerencia configurações e políticas em dispositivos móveis cadastrados.|Verifique conformidade de uma frota fictícia.
Perfil de trabalho|Separa dados e aplicativos profissionais de outros contextos móveis.|Revise quais dados podem ser compartilhados entre perfis.
Aplicativo assinado|Possui assinatura que permite verificar origem e integridade conforme plataforma.|Confirme o editor esperado antes de instalar.
Sandbox móvel|Restringe aplicativos a recursos autorizados pelo sistema.|Avalie pedidos de acesso fora da finalidade declarada.
Armazenamento seguro móvel|Usa mecanismos da plataforma para proteger dados sensíveis.|Revise o armazenamento de credenciais de um aplicativo.
Bloqueio remoto autorizado|Medida de proteção de dispositivo perdido conforme política e identidade.|Confirme titular, situação e procedimento de contenção.
Limpeza remota|Remove dados de dispositivo gerenciado após decisão autorizada.|Avalie impacto e preservação antes de aprovar uma limpeza.
Dispositivo não gerenciado|Equipamento sem as proteções e visibilidade de gerenciamento esperadas.|Restrinja acesso de acordo com política de admissão.
Firmware|Software de controle associado a hardware específico.|Confira versão e suporte do fabricante em inventário.
Atualização assinada de firmware|Permite verificar autenticidade do pacote de atualização.|Verifique o mecanismo antes de aprovar um pacote.
Credencial inicial|Segredo configurado na fase de entrega de equipamentos.|Confirme substituição ou configuração individual conforme o fabricante.
Vida útil de suporte|Período durante o qual equipamento recebe manutenção e correções.|Planeje substituição de dispositivos sem suporte.
Telemetria de IoT|Registros de funcionamento e estado de dispositivos conectados.|Compare frequência esperada de mensagens com observação.
Broker de mensagens|Intermedeia publicação e consumo de mensagens entre dispositivos.|Revise quais identidades podem publicar e consumir tópicos.
MQTT|Protocolo de mensagens frequentemente usado em dispositivos conectados.|Mapeie o fluxo entre sensor, intermediário e consumidor.
Segmentação de IoT|Separa dispositivos conectados de redes sensíveis e restringe fluxos.|Permita comunicação apenas com dependências aprovadas.
Controle físico|Protege equipamento e interfaces contra acesso não autorizado.|Revise local de instalação e responsável pela custódia.
Desativação de IoT|Retira equipamento do inventário, remove acessos e trata dados.|Confirme revogação de identidade antes do descarte.`],
['professional','Prática profissional e comunicação','Iniciante','▤','soc',`
Escopo de trabalho|Define objetivo, limites, entregas e responsáveis de uma atividade.|Documente o ambiente de treinamento permitido.
Termo de autorização|Formaliza aprovação para executar atividade definida.|Confirme o responsável autorizado antes de começar.
Critério de interrupção|Define condições em que a atividade deve parar e ser comunicada.|Planeje reação a impacto inesperado em homologação.
Comunicação executiva|Apresenta resultados, impactos e decisões sem detalhes técnicos desnecessários.|Resuma um caso em três pontos acionáveis.
Comunicação técnica|Apresenta detalhes verificáveis necessários para reproduzir análise autorizada.|Inclua fontes, critérios e limitações.
Resumo executivo|Sintetiza objetivo, conclusão e recomendações de um relatório.|Escreva parágrafo que um gestor consiga entender.
Achado de segurança|Descrição documentada de condição relevante, evidência e risco.|Registre uma permissão excessiva em um serviço fictício.
Recomendação corretiva|Propõe medida alinhada à causa e ao contexto do achado.|Defina ação verificável e um responsável.
Priorização de tarefas|Ordena trabalho por risco, urgência, dependência e capacidade.|Compare duas atividades com impactos diferentes.
Ticket de incidente|Registra situação, atividades, responsáveis e pendências de um caso.|Abra um chamado com descrição objetiva de um alerta.
Handoff técnico|Transfere contexto suficiente para outra pessoa continuar a tarefa.|Liste decisões já tomadas, evidências e próximas ações.
Portfólio de treinamento|Reúne resultados de atividades educacionais sem fingir experiência de emprego.|Selecione relatório e certificado próprios sem dados sensíveis.
Entrevista técnica|Avalia raciocínio, comunicação e fundamentos em situações profissionais.|Explique como diferenciaria alerta de incidente.
Método STAR|Organiza exemplos em situação, tarefa, ação e resultado.|Descreva uma investigação simulada usando as quatro etapas.
Aprendizado deliberado|Combina objetivos, prática, feedback e revisão de dificuldades.|Transforme erros recorrentes em metas para a semana.
Diário de laboratório|Registra hipóteses, ações autorizadas, resultados e aprendizados.|Anote por que uma decisão foi revista durante uma simulação.
Revisão por pares|Solicita avaliação independente de raciocínio e resultados.|Peça conferência da evidência que sustenta uma conclusão.
Código de conduta|Define comportamentos e responsabilidades esperados na atuação técnica.|Recuse uma atividade sem autorização e ofereça alternativa de treino.`]
];
const expansionCourses=expansionCatalog.map(([id,name,lvl,icon,track,body])=>{
 const rows=body.trim().split('\n').map(x=>x.split('|'));
 const lessons=rows.map(([name,concept,application],i)=>{
  const other=rows[(i+5)%rows.length], other2=rows[(i+11)%rows.length];
  const options=[concept,other[1],other2[1]], correct=i%3;[options[0],options[correct]]=[options[correct],options[0]];
  return {id:'pro-'+id+'-'+(i+1),title:name,body:concept+' Aplicação prática: '+application+' Em exercícios, registre a observação, explique o controle e descreva como verificaria o resultado sem afetar sistemas reais.',concept,application,question:'Qual afirmativa descreve corretamente '+name+'?',answer:concept,options,correct,minutes:5};
 });
 return {id:'pro-'+id,title:name,level:lvl,icon,color:track==='soc'?'red':track==='web'?'purple':track==='crypto'?'gold':'blue',desc:'Curso de aprofundamento com '+rows.length+' microunidades, aplicações e revisões de '+name.toLowerCase()+'.',trackId:track,modules:['Conceitos e mecanismos','Aplicação e controles','Verificação e prática'],moduleSize:6,lessons};
});
courses.push(...expansionCourses);

totalAcademyLessons=courses.reduce((n,c)=>n+c.lessons.length,0);
