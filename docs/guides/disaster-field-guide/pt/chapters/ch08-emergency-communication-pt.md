# Capítulo 8, Comunicação de emergência

## O problema que ninguém antecipa

Quando o desastre acontece, a comunicação é a primeira vítima. As antenas de celular caem, as redes saturam, as linhas fixas são cortadas, a internet desaparece. E, no entanto, é justamente o momento em que a comunicação se torna vital: saber quem está a salvo, o que fazer, para onde ir, quem precisa de ajuda.

Um clube que não estruturou suas comunicações antes da crise se vê no escuro no momento em que deveria estar agindo. Os associados que não recebem instruções ficam em casa. As equipes de campo que não repassam informações criam duplicação. Os parceiros que não são informados não podem ajudar.

Este capítulo expõe a arquitetura completa de comunicação de um clube Rotary em modo de desastre. Tudo o que aqui se descreve é preparado em tempos de paz.

---

## Os três fluxos de comunicação

A comunicação de um clube em uma crise flui em três direções. Cada uma tem seus próprios destinatários, seu próprio ritmo e seus próprios canais.

### Fluxo ascendente: do clube ao distrito e ao RI

O clube repassa a informação para cima em sua hierarquia rotária. É o fluxo que aciona a ajuda externa, o Subsídio de Resposta a Desastres, a mobilização dos clubes vizinhos, a ativação dos RAGs.

| Elemento | Detalhe |
|---|---|
| **Destinatários** | Governador de Distrito, DRO, DRFC, DNA-RAG |
| **Conteúdo** | Situação de campo, necessidades identificadas, recursos disponíveis, pedidos de ajuda |
| **Formato** | SITREP estruturado (ver capítulo 24) |
| **Frequência** | A cada 6 horas na fase aguda (H+0 a H+72), depois diária, depois semanal (cadência harmonizada com o cap. 00) |
| **Canal principal** | E-mail + grupo de WhatsApp do distrito |
| **Canal reserva** | Ligação telefônica direta ao DRO |

**Regra fundamental:** O distrito não pode ajudar aquilo que não conhece. Um clube em silêncio é um clube esquecido. Mesmo que você não tenha todos os dados, envie uma primeira mensagem dentro de 6 horas: « Fomos atingidos, eis o que sabemos, eis o que ainda não sabemos. »

### Fluxo descendente: do clube aos seus associados

O clube transmite instruções aos seus associados. É o fluxo que mobiliza os voluntários e organiza a ação.

| Elemento | Detalhe |
|---|---|
| **Destinatários** | Todos os associados do clube |
| **Conteúdo** | Alerta inicial, instruções de ação, pontos de encontro, rodízios |
| **Formato** | Mensagens curtas e diretas, call-down list |
| **Frequência** | Contínua na fase aguda, depois 2x/dia |
| **Canal principal** | Árvore de chamadas telefônicas (call-down list) + WhatsApp |
| **Canal reserva** | SMS em grupo, mensageiro físico |

**Regra fundamental:** A informação descendente deve ser inequívoca. Uma mensagem, uma fonte autorizada (o Coordenador de Desastres ou seu suplente). Os associados não devem receber instruções contraditórias de duas pessoas diferentes.

### Fluxo lateral: do clube aos parceiros

O clube se comunica com as organizações locais, a prefeitura, a Cruz Vermelha, os bombeiros, as ONGs, a mídia. É o fluxo que evita a duplicação e constrói a coordenação.

| Elemento | Detalhe |
|---|---|
| **Destinatários** | Autoridades locais, ONGs parceiras, mídia, doadores |
| **Conteúdo** | Capacidades do clube, ações em curso, necessidades de coordenação |
| **Formato** | Conforme o interlocutor: verbal (reunião de coordenação), escrito (e-mail/mensagem), formal (comunicado à imprensa) |
| **Frequência** | Diária com os parceiros operacionais, semanal com a mídia e os doadores |
| **Canal principal** | Reunião de coordenação + e-mail |
| **Canal reserva** | Ligação telefônica direta |

**Regra fundamental:** Designe um único agente de ligação para cada parceiro importante. A prefeitura tem um contato Rotary identificado. A Cruz Vermelha também. Os bombeiros também. Nada de comunicação difusa: um contato, um interlocutor.

---

<!-- pagebreak -->

## Os três níveis de informação

Toda a informação que circula em um clube em crise se enquadra em três níveis. Misturar esses níveis afoga o campo em relatórios estratégicos e priva a liderança dos dados operacionais.

### Nível 1, Operacional (campo)

| Característica | Detalhe |
|---|---|
| **Quem** | Equipes de campo, voluntários, avaliadores, líderes de equipe |
| **Frequência** | Contínua, em tempo real |
| **Formato** | Mensagens curtas: NOME, LOCAL, SITUAÇÃO, NECESSIDADES, AÇÃO |
| **Canal** | Grupo de WhatsApp de campo, walkie-talkie |
| **Exemplo** | « MARTIN, Escola Sul: 45 famílias, água insuficiente, precisa de 500 L antes das 18 h. » |

### Nível 2, Tático (coordenação)

| Característica | Detalhe |
|---|---|
| **Quem** | Coordenador de Desastres, líderes de equipe, responsáveis de logística/finanças/comunicações |
| **Frequência** | 2-3 vezes por dia |
| **Formato** | Mini-SITREP: resumo dos relatórios de campo, decisões tomadas, instruções |
| **Canal** | WhatsApp da célula de crise, e-mail |
| **Exemplo** | « Atualização das 14 h: 3 PODs ativos, 280 famílias atendidas, estoque de água crítico, reabastecimento solicitado para as 16 h, equipe noturna confirmada com 6 pessoas. » |

### Nível 3, Estratégico (liderança e exterior)

| Característica | Detalhe |
|---|---|
| **Quem** | Presidente do clube, distrito (DG, DRO), RI, doadores, mídia |
| **Frequência** | Uma vez por dia ou menos |
| **Formato** | SITREP formal, comunicado à imprensa, relatório aos doadores |
| **Canal** | E-mail, site, redes sociais |
| **Exemplo** | SITREP completo com números consolidados, necessidades financeiras, plano de ação para as próximas 48 h |

**Regra de ouro:** A informação sobe bruta, ela desce sintetizada. O campo envia os fatos como são. A coordenação filtra, cruza, sintetiza. A liderança comunica o quadro geral.

---

## Arquitetura de WhatsApp de emergência

O WhatsApp é, de fato, a ferramenta de comunicação de emergência na maioria dos países. Funciona em redes degradadas (basta um SMS de dados), permite texto, voz, foto, geolocalização. Mas, mal estruturado, ele se torna um inferno de notificações inúteis.

### Os 5 grupos a criar ANTES do desastre

Crie estes grupos agora. Não amanhã. Não « quando tivermos tempo ». Agora. Um grupo de WhatsApp vazio e pronto para uso não custa nada. Um grupo a ser criado durante a crise custa horas.

| # | Nome do grupo | Convenção de nomenclatura | Membros | Administradores |
|---|---|---|---|---|
| 1 | **Célula de crise** | `[CLUBE]-CRISE-[ANO]` | Presidente, Coordenador, comitê DRC (5-7 pessoas no máx.) | Coordenador + Presidente |
| 2 | **Campo** | `[CLUBE]-CAMPO-[EVENTO]` | Voluntários mobilizados, líderes de equipe | Líder de equipe + Coordenador |
| 3 | **Logística** | `[CLUBE]-LOGISTICA-[EVENTO]` | Responsáveis de depósito, transporte, suprimentos | Responsável de logística |
| 4 | **Comunicação externa** | `[CLUBE]-COMEXT-[EVENTO]` | Responsável de comunicação, presidente, ligação com a mídia | Responsável de comunicação |
| 5 | **Todos os associados** | `[CLUBE]-INFO-DESASTRE` | Todos os associados do clube | Coordenador + Presidente |

**Exemplos concretos:**
- `ROTARY-LYON-SUL-CRISE-2026`
- `ROTARY-LYON-SUL-CAMPO-ENCHENTE-DEZ2026`
- `ROTARY-LYON-SUL-INFO-DESASTRE`

### Regras de administração a fixar em cada grupo

Ao criar o grupo, fixe a mensagem seguinte (adapte o nome):

```
REGRAS — [NOME DO GRUPO]

1. RESERVADO ÀS COMUNICAÇÕES OPERACIONAIS
2. FORMATO: NOME — LOCAL: mensagem
   Ex.: « DUPONT — Setor Norte: distribuição concluída, 120 famílias atendidas »
3. PROIBIDO:
   - Boatos não verificados
   - Mensagens pessoais / fora de tema
   - Fotos de vítimas identificáveis
   - Encaminhamento não autorizado de mensagens
4. EMERGÊNCIA VITAL: LIGAR diretamente (nada de mensagem de texto)
5. ADMINISTRADORES: [Nome 1], [Nome 2]
```

### Grupo 5: canal de informação, não de discussão

O grupo « Todos os associados » é crítico e mal gerido pela maioria dos clubes. Ele **não** é um fórum de discussão. É um canal de difusão. Configure-o como « somente administradores podem publicar ». Os associados recebem a informação oficial do clube sem o ruído de 30 pessoas comentando, questionando, compartilhando boatos.

Se os associados quiserem fazer perguntas ou oferecer ajuda, eles contatam o Coordenador diretamente por mensagem privada.

---

## Canais reserva: quando o celular cai

Um plano de comunicação que repousa unicamente na rede móvel é um plano que vai falhar nos desastres mais graves, justamente aqueles em que a comunicação é mais vital.

### Hierarquia de degradação

| Nível de degradação | O que ainda funciona | Ação |
|---|---|---|
| **Rede saturada** (ligações bloqueadas, dados lentos) | SMS (priorizado na rede), texto de WhatsApp (baixa largura de banda) | Passar somente para SMS. Sem fotos, sem vídeos, sem ligações. |
| **Dados móveis cortados** (sem internet) | SMS, ligações de voz (se as antenas estiverem de pé) | Ativar a call-down list telefônica. SMS em grupo para instruções curtas. |
| **Rede móvel totalmente fora do ar** | Rádio (PMR446, amador), telefone satelital | Passar para os walkie-talkies para a coordenação local. Telefone satelital para a ligação com o distrito. |
| **Sem infraestrutura de comunicação** | Mensageiros físicos, bilhetes em papel | Mobilizar mensageiros entre as equipes. Usar formulários de mensagem em papel padronizados. |

### SMS: o canal mais resiliente

O SMS usa o canal de sinalização da rede móvel, não o canal de dados. Quando 10 000 pessoas tentam ligar ao mesmo tempo e saturam a rede, os SMS muitas vezes ainda passam, com atraso, mas passam.

**Preparação:**
- Crie uma lista de difusão de SMS no seu telefone com todos os associados do clube
- Redija 3 mensagens de SMS pré-formatadas e salve-as como rascunhos:

```
ALERTA 1 — Ativação:
« ROTARY [CIDADE] ALERTA. Desastre [TIPO].
Reunião em [LOCAL] às [HORA]. Confirme por SMS 'OK'.
Se inacessível, contate [NOME] no [NÚMERO]. »

ALERTA 2 — Cancelamento:
« ROTARY [CIDADE]: SEM ativação do clube.
Fique em casa. Proteja sua família.
Aguarde instruções. »

ALERTA 3 — Atualização da situação:
« ROTARY [CIDADE] — Atualização [HORA]:
[SITUAÇÃO em no máx. 20 palavras].
Próximas instruções às [HORA]. »
```

> **Para o Brasil:** Inscreva-se nos alertas oficiais por SMS da Defesa Civil (envie seu CEP por SMS para o número 40199) e acompanhe os alertas de risco do CEMADEN e do INPE. Estes alertas oficiais complementam, sem substituir, o sistema de comunicação interno do clube.

### WhatsApp em modo degradado

Mesmo quando a rede está lenta, o texto do WhatsApp muitas vezes passa. Algumas regras:
- **Desative o download automático de mídia** (configurações > armazenamento e dados)
- **Envie apenas texto**, sem fotos, sem mensagens de voz, sem vídeos
- **Mensagens curtas**: no máximo 3 linhas
- **O WhatsApp funciona no WiFi**: se houver um hotspot disponível (gerador + roteador), ele funciona sem rede móvel

### Rádio: PMR446 e radioamadorismo

Os walkie-talkies PMR446 (isentos de licença na Europa) têm um alcance de 1 a 5 km em terreno aberto. São o meio de coordenação local quando todo o resto está fora do ar.

| Equipamento | Alcance | Licença | Custo | Uso |
|---|---|---|---|---|
| Walkie-talkie PMR446 | 1-5 km | Nenhuma | 30-80 EUR o par | Coordenação local de campo |
| Rádio amador VHF/UHF | 10-50 km (via repetidoras) | Licença obrigatória | 100-300 EUR | Comunicação local a regional |
| Rádio amador HF | Nacional a global | Licença obrigatória | 300-1000 EUR | Quando tudo está fora do ar |
| Telefone satelital (Iridium, Thuraya) | Global | Nenhuma | 500-1500 EUR + assinatura | Ligação distrito/RI a partir de zona isolada |

**Ação concreta:** O clube deve possuir pelo menos 4 walkie-talkies PMR446 carregados, guardados na sede do clube com pilhas sobressalentes. Se um associado for radioamador licenciado, designe-o como responsável de comunicações reserva e formalize seu papel.

**Dica:** Os radioamadores locais costumam estar organizados em uma rede de emergência (ADRASEC na França, ARES nos EUA; no Brasil, as associações de radioamadores e o RADAMER). O contato com essa rede é um trunfo importante, um único radioamador pode restabelecer a ligação entre seu clube e o mundo exterior quando todo o resto está morto.

### Internet via satélite: Starlink

Um telefone satelital (Iridium, Thuraya) restabelece a voz e o SMS lento. Ele não restabelece a internet. Contudo, desde 2022, a internet é muitas vezes exatamente o que se precisa: para coordenar por mensagem, compartilhar um mapa de danos, enviar fotos a um doador, receber uma transferência, fazer uma videochamada com o distrito. É esse o papel da internet via satélite de órbita baixa, da qual a **Starlink** é hoje o ator dominante.

Nas zonas de desastre recentes, a Starlink tornou-se uma grande ferramenta de reconexão. Após a erupção que rompeu o único cabo submarino de Tonga em janeiro de 2022, a SpaceX doou cinquenta terminais ao governo, ao lado dos ativos satelitais mobilizados por outros operadores. Em **Mayotte**, após o ciclone Chido, em dezembro de 2024, o Estado francês implantou duzentas antenas Starlink, fornecidas gratuitamente por três meses, para reabrir pontos de acesso Wi-Fi (ligações, SMS, internet) em prefeituras e comunas atingidas. Nos **Estados Unidos**, após o furacão Helene (setembro de 2024), milhares de terminais foram enviados aos condados afetados e instalados em prédios públicos, prefeituras e quartéis de bombeiros; o serviço chegou a ativar um modo de alerta de emergência e SMS direto para os telefones (Direct to Cell), sob autorização regulatória excepcional, enquanto quase três quartos das antenas de celular estavam fora do ar. Cada vez mais autoridades passam a incorporar esse tipo de conectividade em seus planos de comunicação de emergência.

Um terminal portátil, o **Starlink Mini**, cabe numa mochila (cerca de 1,2 kg, do tamanho de um livro grande). É o modelo relevante para um clube: coloque-o em um veículo, implante-o em poucos minutos em um trecho de céu aberto.

| Critério | Starlink Mini | Telefone satelital (Iridium) |
|---|---|---|
| Serviço restabelecido | Internet de banda larga (50-200 Mbps) | Apenas voz + SMS lento |
| Custo do terminal | ~300-500 EUR | 500-1500 EUR |
| Assinatura | A partir de ~50 EUR/mês, **pausável** mês a mês | Assinatura + minutos faturados |
| Energia | 15-40 watts (USB-C, bateria, solar, gerador) | Bateria interna |
| Alcance | Global (onde o serviço é autorizado) | Global |
| Tempo até o serviço | Alguns minutos | Imediato |

**Ação concreta:** Se o orçamento do clube permitir, um terminal Starlink Mini com uma bateria portátil (uma estação de 300 Wh dá de 8 a 9 horas de autonomia) e um pequeno painel solar forma o posto de comando digital do clube em zona de desastre. A assinatura « roaming » pode ser suspensa fora dos períodos de emergência: você só paga quando precisa. Na falta de uma compra, identifique de antemão quem, em sua rede (uma empresa, a prefeitura, um clube vizinho), já possui um terminal que possa ser mobilizado.

**Atenção — não dependa de um único provedor.** A Starlink é um serviço comercial privado. Exige eletricidade contínua, não é autorizada em todos os países, e seu operador pode decidir unilateralmente restringir ou cortar o serviço — como documentado no contexto do conflito ucraniano. O serviço gratuito oferecido às vítimas do furacão Helene também passou automaticamente para uma assinatura paga após trinta dias, o que observadores consideraram enganoso. A Starlink é um acelerador formidável, não uma rede de segurança: ela vem **somada** ao rádio e aos telefones satelitais, nunca **em substituição** a eles. Existe uma alternativa para as organizações humanitárias, o terminal **BGAN (Inmarsat)**, do tamanho de um laptop, bem mais lento (até ~500 kbps) e bem mais caro por unidade de dados, mas com tarifas dedicadas ao trabalho de socorro e fama de robustez.

### Mensageiros físicos: o último recurso

Quando nada eletrônico funciona, ainda restam as pernas. O sistema de mensageiro físico usa formulários de papel padronizados:

**FORMULÁRIO DE MENSAGEM DE EMERGÊNCIA, Clube Rotary de [CIDADE]**

| Campo | A preencher |
|---|---|
| Mensagem nº | _________ |
| Data | ___ / ___ / ______ |
| Hora de envio | ___ h ___ |
| De | ____________________________________________ |
| Para | ____________________________________________ |
| Via mensageiro | ____________________________________________ |
| Prioridade | ☐ URGENTE ☐ NORMAL |
| Mensagem | ____________________________________________ |
| | ____________________________________________ |
| | ____________________________________________ |
| Resposta solicitada | ☐ SIM ☐ NÃO |
| Hora de recebimento | ___ h ___ |
| Recebido por | ____________________________________________ |
| Assinatura | ____________________________________________ |

Imprima 50 cópias deste formulário e guarde-as no kit de comunicação do clube.

---

## Redes sociais: preparar em tempos de paz

As redes sociais são um canal estratégico, não operacional. Servem para informar o público geral, os doadores, a mídia e a comunidade rotária estendida. Não servem para coordenar o campo.

### Contas a pré-configurar

| Plataforma | Uso em desastre | Configuração necessária |
|---|---|---|
| **Facebook** (página do clube) | Anúncios públicos, apelos de doação, fotos das ações | 2 administradores no mínimo, dados de contato atualizados, capa de reserva pronta |
| **Instagram** | Fotos de campo (com consentimento), visibilidade | 2 administradores, banco de imagens Rotary pronto |
| **X / Twitter** | Mensagens curtas em tempo real, repasse de informação oficial | 2 administradores, hashtags pré-definidas |
| **LinkedIn** | Apelos por competências profissionais e doações | Página do clube com administradores identificados |

### A regra do mínimo de 2 administradores

Cada conta de rede social do clube deve ter **pelo menos 2 administradores** com credenciais completas (e-mail e senha). Razões:
- Se um administrador for atingido pelo desastre, o outro pode publicar
- Se um administrador estiver inacessível, o outro pode agir
- Em caso de invasão, o segundo administrador pode recuperar a conta

Guarde as credenciais em um documento compartilhado seguro (gerenciador de senhas do clube) E em papel na casa do Coordenador.

### Mensagens pré-redigidas

Prepare três modelos prontos para publicar:

**Modelo 1, Alerta inicial:**
> Nossa comunidade foi atingida por [TIPO DE DESASTRE]. O Clube Rotary de [CIDADE] está ativando sua resposta de emergência. Nossos associados estão a salvo e se mobilizam para ajudar as pessoas afetadas. Mais informações em breve. #RotaryResponds #[Cidade]

**Modelo 2, Chamado à ação:**
> O Clube Rotary de [CIDADE] está distribuindo [O QUÊ] em [ONDE]. Precisamos de [NECESSIDADE ESPECÍFICA]. Para ajudar: [LINK OU CONTATO]. Cada contribuição conta. #RotaryResponds

**Modelo 3, Relatório de atualização:**
> Dia [X] da nossa resposta a [DESASTRE]. Balanço: [NÚMEROS-CHAVE, famílias ajudadas, refeições servidas, kits distribuídos]. Agradecemos aos nossos parceiros [NOMES] e a todos os doadores. A resposta continua. #RotaryResponds

### O que NUNCA publicar

| Proibido | Razão |
|---|---|
| Fotos de vítimas identificáveis sem consentimento | Dignidade humana, responsabilidade legal |
| Números não verificados | Credibilidade do clube, pânico potencial |
| Críticas às autoridades ou a outras organizações | Coordenação comprometida, reputação |
| Apelos diretos de doação em dinheiro nas redes sociais | Risco de fraude, sem rastreabilidade |
| Localização precisa de estoques ou pontos de distribuição ainda não abertos | Risco de saque, segurança |

---

## Protocolo de verificação da informação

Em um desastre, os boatos se espalham mais rápido que a água. Um rotariano que repassa uma informação falsa causa mais dano que um rotariano que não diz nada. Estabeleça a regra das 3 fontes.

### Matriz de verificação

| Fontes concordantes | Ação |
|---|---|
| 3 fontes independentes concordantes | Repassar com confiança |
| 2 fontes concordantes, 1 ausente | Repassar com a nota « a confirmar » |
| Apenas 1 fonte, ou fontes contraditórias | **NÃO repassar.** Verificar no terreno. |
| Nenhuma fonte verificável | **BLOQUEAR.** Sinalizar como possível boato. |

### Os 3 tipos de fontes

| Tipo | Exemplos | Confiabilidade |
|---|---|---|
| **Primária (campo)** | Voluntário Rotary no local, associado que viu com os próprios olhos | Alta |
| **Oficial** | Defesa Civil, autoridade estadual, prefeitura, bombeiros | Alta |
| **Cruzada** | Outra ONG, mídia confiável, testemunha independente | Média a alta |

**Na prática:** Quando um associado envia uma mensagem « ouvi dizer que a ponte está interditada », a resposta do Coordenador é: « Fonte? Você viu a ponte? Quem lhe disse? » Enquanto a informação não for verificada, ela não circula nos canais do clube.

---

## Calendário de distribuição dos SITREP

O SITREP (Situation Report) é o documento formal que estrutura a comunicação ascendente e estratégica. Seu calendário de distribuição segue as fases da resposta.

| Fase | Período | Frequência do SITREP | Destinatários |
|---|---|---|---|
| Alerta / primeira resposta | H+0 a H+72 | A cada 6 horas | Comitê DRC, distrito (DRO, DG) |
| Resposta ativa | Dia 4 a 14 | 1x/dia (18 h) | Comitê, distrito, doadores |
| Estabilização | Dia 15 a 30 | A cada 3 dias | Distrito, doadores, associados |
| Reconstrução | Dia 31+ | 1x/semana (sexta-feira) | Todos |
| Encerramento | Fim da missão | SITREP final único | Todos + arquivamento |

---

## Kit de comunicação de emergência

Prepare uma maleta física, guardada na sede do clube, contendo tudo o que é necessário para se comunicar em modo degradado. Verifique-a trimestralmente.

| Item | Quantidade | Observações |
|---|---|---|
| Walkie-talkies PMR446 | 4 no mínimo | Carregados, com pilhas sobressalentes |
| Bateria externa (power bank) | 2 × 20 000 mAh | Carregadas |
| Carregador solar portátil | 1 | Testado e funcional |
| Formulários de mensagem de emergência em papel | 50 cópias | Pré-impressos |
| Marcadores permanentes | 4 | |
| Bloco de notas à prova d'água | 1 | |
| Call-down list plastificada | 2 cópias | Atualizada |
| Diretório de contatos externos plastificado | 2 cópias | Atualizado |
| Mapa local impresso | 1 | Independente do GPS |
| Pen drive | 1 | Contém: modelos de SITREP, logotipos Rotary, contatos, plano do clube |
| Apito | 2 | Para sinalizar a posição |

---

<!-- pagebreak -->

## Checklist de preparação anual, Comunicação

A ser concluída no início do ano rotário (julho-setembro):

- [ ] Todos os números e e-mails da call-down list verificados e atualizados
- [ ] Árvore telefônica testada com um exercício real (cronometrado)
- [ ] 5 grupos de WhatsApp de emergência criados / verificados (membros atualizados, regras fixadas)
- [ ] Grupo « Todos os associados » configurado no modo somente administradores
- [ ] Walkie-talkies recarregados e testados
- [ ] Bateria externa e carregador solar recarregados
- [ ] Formulários de mensagem em papel reabastecidos
- [ ] Modelos de SMS de alerta redigidos e salvos como rascunhos
- [ ] Contas de redes sociais verificadas (2 administradores, credenciais atualizadas)
- [ ] Mensagens pré-redigidas de redes sociais atualizadas
- [ ] Modelos de SITREP atualizados no pen drive e na nuvem
- [ ] Listas de distribuição de e-mail testadas (envio de teste)
- [ ] Treinamento de 30 minutos para os novos associados sobre o protocolo de comunicação
- [ ] Contato local de radioamador verificado (se aplicável)

> **A comunicação de emergência não é uma questão de tecnologia. É uma questão de disciplina.** O melhor telefone satelital do mundo é inútil se ninguém sabe o que dizer, a quem, em que formato. O sistema mais básico, um mensageiro com um formulário de papel, funciona perfeitamente se o protocolo for claro, praticado e respeitado. Invista em procedimentos antes de investir em equipamento.
