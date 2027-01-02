/* Textos do site, em português (pt) e inglês (en).
   Chaves: seção 6 de scripts/site/ESPECIFICACAO.md. Os dois idiomas têm as mesmas chaves.
   Os valores aceitam HTML. Nota vazia ("") quer dizer que a seção não precisa de cautela própria.
   Ao mudar um texto em pt, mude também o equivalente em en. */
window.TEXTOS = {
pt: {
site_titulo: `Acampamento Terra Livre e o Estado, 2004–2026`,
hero_titulo: `Acampamento Terra Livre<br><em>e o Estado brasileiro</em>`,
hero_sub: `O que esta mobilização nacional do movimento indígena brasileiro pede em seus documentos, quem do governo federal registrou encontros com o movimento e o que o Congresso fez nas mesmas semanas. Banco de dados de 2004 a 2026. <strong>Dados preliminares</strong>, de pesquisa em andamento.`,

achados_t: `Quatro achados`,
achados_sub: `O que os dados mostram até agora. São resultados preliminares; cada um leva ao gráfico de onde saiu.`,
sobre_t: `Sobre o ATL e este site`,
sobre_sub: `O que é o Acampamento Terra Livre, o que você encontra aqui e como ler os gráficos.`,
sobre_nota: ``,
sobre_atl_t: `O que é o Acampamento Terra Livre`,
sobre_atl: `<p>O Acampamento Terra Livre (ATL) é uma mobilização nacional dos povos indígenas no Brasil; seus documentos o apresentam como a maior do país. Desde 2004, lideranças e delegações de muitos povos se reúnem todos os anos, quase sempre em Brasília e em geral em abril, para debater, marchar, celebrar e apresentar reivindicações ao Estado.</p><p>O encontro é organizado pela Articulação dos Povos Indígenas do Brasil (Apib) e pelas organizações indígenas regionais. Costuma terminar com um documento público, dirigido a governos, ao Congresso, aos tribunais e à sociedade.</p>`,
sobre_mostra_t: `O que este site mostra`,
sobre_mostra: `<p>O site reúne bancos de dados de uma pesquisa de iniciação científica da Universidade Federal de Viçosa (UFV). A pesquisa pergunta se o ATL pode ser entendido como uma inovação democrática, isto é, uma forma nova de participação nas decisões públicas, e como ele se relaciona com o Estado.</p><p>Aqui estão os dados, sem a resposta:</p><ul><li>o que os documentos do ATL pedem e a quem;</li><li>o que estava na programação do acampamento;</li><li>os encontros com o movimento indígena registrados nas agendas do governo federal;</li><li>as atividades do Congresso na semana do ATL;</li><li>o que o executivo diz ao Congresso e propõe gastar com os povos indígenas;</li><li>as normas que o ATL combateu.</li></ul>`,
sobre_ler_t: `Como ler os dados`,
sobre_ler: `<ul><li><strong>Semana comum:</strong> um período próximo, sem ATL, que serve de comparação para saber se a semana do ATL foi diferente do habitual.</li><li><strong>“Sem fonte” não é zero:</strong> quer dizer que não há registro disponível para aquele ano. O zero aparece quando a fonte cobre o ano e nada foi encontrado.</li><li><strong>“Virtual”:</strong> as edições de 2020 e 2021 foram pela internet e ficam fora das comparações.</li><li><strong>Registro não é tudo o que aconteceu:</strong> os gráficos contam o que foi escrito em documentos, agendas e bases oficiais.</li><li><strong>Coincidir no tempo não é causar:</strong> um número maior na semana do ATL não prova, sozinho, que o ATL o causou.</li></ul>`,

geral_t: `Visão geral`,
geral_sub: `O tamanho dos bancos de dados e as edições do ATL, uma ficha para cada ano. Clique em uma edição para ver seus documentos, sua programação e seus registros.`,
geral_nota: `A chave é o ano, porque a numeração oficial das edições varia entre os próprios documentos. As edições de 2013 e 2014 aparecem sem número, porque a Apib não informa o número delas. O tema que lidera é o tema principal de mais trechos nos documentos do ano, sem contar os trechos “Sem tema”; em caso de empate, a ficha mostra todos os temas empatados.`,

pede_t: `O que o ATL pede`,
pede_sub: `Os documentos finais, cartas, declarações e manifestos do ATL, de 2004 a 2026, divididos em trechos. Cada trecho é um parágrafo ou um item de lista e recebeu um tema, um destinatário, uma etapa e um tom.`,
pede_nota: `A quantidade de texto muda muito de um ano para outro. Alguns anos têm poucos trechos (2017 tem 9), e neles um único parágrafo altera bastante a porcentagem. Confira sempre o número de trechos (n). Em 2026 são três cartas, e uma delas declara apoio, com exigências, à reeleição do presidente Lula. Os trechos desse ano foram classificados pelo mesmo modelo, sem conferência humana específica: a validação usou 150 trechos de 2004 a 2025.`,

temas_t: `Temas`,
temas_sub: `O assunto principal de cada trecho, por edição e no total. Cada trecho conta uma vez só, no tema que ocupa o centro do texto.`,
temas_nota: `Trechos que tratam de vários assuntos também contam só no principal. “Sem tema” reúne saudações, apresentações e trechos políticos sem assunto identificável.`,

destinatarios_t: `A quem o ATL se dirige`,
destinatarios_sub: `Quem deveria agir, ou com quem o trecho fala, por governo: ministérios, órgãos indigenistas, Congresso, tribunais, sociedade e outros.`,
destinatarios_nota: `Quando o trecho não diz a quem se dirige, foi considerado o poder que tem competência para agir. Um pedido de demarcação, por exemplo, conta como dirigido ao executivo federal. “Órgão indigenista” reúne a Funai, o Ministério dos Povos Indígenas, a saúde indígena federal e o conselho nacional da área. Há poucos documentos por governo.`,

etapas_t: `Em que etapa da política pública`,
etapas_sub: `Se o trecho põe um problema em pauta (agenda), pede ou rejeita uma lei ou política (formulação e decisão), cobra a execução do que já existe (implementação) ou avalia o que foi feito (avaliação). A tabela cruza a etapa com o destinatário.`,
etapas_nota: `Cada trecho conta em uma etapa só, a do pedido principal. “Não se aplica” reúne apresentações, mensagens aos próprios povos e palavras de ordem. Combinações com poucos trechos devem ser lidas com cuidado.`,

tom_t: `Tom diante do Estado`,
tom_sub: `Se o centro do trecho é apoiar ou propor parceria (cooperativo), pedir ou cobrar (reivindicativo) ou denunciar e repudiar (confrontacional).`,
tom_nota: `Há poucos documentos por governo, de 2 a 8, e as diferenças entre governos não se distinguem do acaso (p = 0,06). O tipo de texto também pesa: uma carta e uma declaração do mesmo ano podem ter tons muito diferentes. O gráfico não permite dizer que o tom muda conforme o governo.`,

programacao_t: `O que acontece no acampamento`,
programacao_sub: `As atividades das programações de 2022 a 2025, segundo a forma (plenária, marcha, ato cultural e outras) e a finalidade principal.`,
programacao_nota: `A fonte é a programação divulgada: mostra o que estava previsto, não o que foi realizado. Só há dados de 2022 a 2025. A cobertura também varia: 2024 e 2025 incluem tendas de organizações regionais, e 2022 e 2023 só a tenda principal. Por isso o total de atividades não deve ser comparado entre os anos.`,

executivo_t: `Encontros com o executivo federal`,
executivo_sub: `Encontros entre autoridades do governo federal e o movimento indígena registrados nas agendas públicas: no acampamento e fora dele, na semana do ATL e em uma semana comum.`,
executivo_nota: `As agendas são preenchidas pelas próprias autoridades, e um encontro não registrado não aparece aqui. Só há fonte desde 2019, mais completa a partir de 2022; a Funai só aparece nela a partir de outubro de 2022. Por isso, compare a semana do ATL com a semana comum do mesmo período, e não um governo com outro. A semana comum fica quatro semanas antes (cinco em 2024, para evitar feriado) e tem o mesmo número de dias úteis. Uma reunião com várias autoridades conta uma vez. Só contam órgãos federais: ficaram de fora 5 encontros de órgãos estaduais (Espírito Santo e Rondônia) que aparecem na mesma fonte. Indígenas em cargo público contam como autoridades, não como movimento. Não some estes números aos do Congresso.`,
executivo_quem_t: `Quem é recebido`,
executivo_quem_sub: `Se o registro cita uma organização indígena, um povo, comunidade ou liderança, ou se não diz quem estava presente. Dados de 2023 a 2026. O mesmo encontro pode citar organização e povo, então as categorias não somam 100%. São os mesmos encontros dos gráficos anteriores, somadas as quatro edições.`,

congresso_t: `Atividades do Congresso`,
congresso_sub: `Atividades oficiais da Câmara e do Senado na semana do ATL e em uma semana comum. Interlocução é a atividade que lista lideranças ou organizações indígenas entre os participantes; deliberação é a que trata de uma norma da lista da pesquisa, em geral citada pelo ATL, sem registro do movimento.`,
congresso_nota: `A semana comum é um período próximo, no mesmo mês, antes ou depois do ATL, e pode ter outro número de dias úteis. Por isso, compare a direção, não o tamanho exato. As fontes do Senado ficaram mais completas em 2012 (comissões) e em 2015 (plenário). Algumas atividades constam como canceladas ou não realizadas e estão na contagem: na semana do ATL, 2 das 33 de interlocução e 5 das 30 de deliberação; na semana comum, 2 das 33 de deliberação. As edições de 2010 e 2012 não foram em Brasília. Uma atividade do Congresso não é o mesmo que um encontro com o executivo: não some os dois. O banco tem 282 atividades, e só 102 entram aqui: ficam de fora as edições virtuais, as sessões sobre o próprio ATL e as atividades que tratam de povos indígenas sem o movimento nem uma norma da lista, entre outras.`,

contexto_t: `Contexto institucional`,
contexto_sub: `O que o executivo diz e propõe gastar com os povos indígenas, e as normas que o ATL combateu.`,
contexto_nota: `Estes dados mostram o que ocorreu nos mesmos anos do ATL. Eles não mostram que o ATL causou esses resultados. Governos, tribunais, o Congresso, outras mobilizações e processos que duram anos também explicam as datas.`,

mensagens_t: `Agenda do executivo: as Mensagens ao Congresso`,
mensagens_sub: `Todo ano, em fevereiro, o presidente envia ao Congresso uma Mensagem que presta contas do ano anterior e apresenta os planos do governo. Ela mostra quais assuntos o executivo escolhe destacar.`,
mensagens_nota: `A contagem inclui parágrafos que só citam os povos indígenas em uma lista. As Mensagens mudam muito de tamanho, de 578 a 4.557 parágrafos, e por isso o gráfico usa a proporção. As de 2019 e 2020 têm 5 e 2 parágrafos sobre o tema. Os encontros do governo com o movimento indígena estão na seção Executivo.`,

orcamento_t: `Orçamento do executivo`,
orcamento_sub: `O orçamento federal com identificação indígena: quanto o governo propôs ao Congresso para cada ano e quanto foi pago.`,
orcamento_nota: `O governo envia a proposta em agosto do ano anterior; a de 2023, por exemplo, é do governo Bolsonaro. O Congresso e os créditos abertos durante o ano podem mudar o valor. O pago de 2026 é parcial e só aparece na tabela. Em 2023 e 2024, parte do gasto com terra veio por medida provisória, ligada a decisões do STF e a operações das Forças Armadas, e não estava na proposta. Ações de outros órgãos ficam fora.`,
comparacao_nota: `Os três documentos têm funções diferentes, e nem todo pedido do ATL depende de dinheiro: o marco temporal, por exemplo, se decide em leis e tribunais. A comparação não mostra se o governo atendeu ao ATL. As somas pesam mais os anos com mais texto ou mais recursos. O orçamento aqui exclui pessoal, funcionamento e o que não pôde ser classificado. O traço marca categorias que só existem na classificação do executivo.`,

normas_t: `Normas que o ATL combateu`,
normas_sub: `As 37 leis, projetos, portarias e outras normas que os documentos do ATL rejeitam, e a situação atual de cada uma.`,
normas_nota: `A situação é a apurada em dezembro de 2026, não a do ano em que o ATL citou a norma. Os projetos do Congresso foram conferidos em 27/12/2026, e alguns podem ser arquivados na virada da legislatura. O PL 490/2007 e a lei em que ele se transformou contam como uma norma só. O quadro não é uma taxa de vitória e não diz por que cada norma teve esse destino. “Arquivada ou caducada, sem votação final” quer dizer que a proposta foi arquivada no fim da legislatura, perdeu a validade ou, em um caso (PDL 177/2021), perdeu a oportunidade, porque o prazo para o que ela propunha tinha acabado. “Em vigor ou convertida em lei” inclui projetos que viraram lei com vetos e duas portarias (2.498/2011 e 60/2015) ainda citadas por órgãos federais e sem revogação localizada; o Diário Oficial não pôde ser consultado. “Sem desfecho apurado” é o caso do PL 2699, que não pôde ser identificado. “Caso à parte” são dois: o PL 6.818/2013, arquivado porque a Câmara aprovou outro texto que o ATL também combatia, e a MP 870/2019, atendida só em parte.`,


trechos_t: `Leia os trechos`,
trechos_sub: `Todos os trechos classificados dos documentos do ATL. Busque uma palavra ou filtre por ano, tema, destinatário, etapa e tom.`,
trechos_nota: `Os trechos estão como nos documentos; as etiquetas são da pesquisa. Leia o documento completo antes de citar: um trecho fora do contexto pode enganar.`,
encontros_t: `Leia os encontros`,
encontros_sub: `Todos os encontros de órgãos federais com o movimento indígena contados na seção Executivo, um a um. Busque uma palavra ou filtre por edição, semana, local, quem foi recebido, órgão e tema.`,
encontros_nota: `O assunto está como a autoridade o escreveu na agenda, com erros de digitação e textos que já vêm cortados da fonte. <strong>Os nomes de pessoas foram retirados</strong> e aparecem como “[nome omitido]”. A linha “Pauta” só aparece quando acrescenta informação. As etiquetas são da pesquisa, e a maioria dos registros não diz o assunto. Um evento com várias autoridades pode aparecer mais de uma vez, se cada uma o registrou com outro texto ou em outro horário. A semana comum fica quatro semanas antes do ATL (cinco em 2024). As agendas são preenchidas pelas próprias autoridades, e um encontro não registrado não aparece aqui.`,

metod_t: `Notas metodológicas`,
metod_sub: `De onde vêm os dados, como foram classificados e o que os números não permitem dizer.`,
metod_nota: ``,
metod_fontes_t: `Fontes`,
metod_fontes: `<table class="tb"><thead><tr><th>O que</th><th>Fonte</th><th>Período</th></tr></thead><tbody>
<tr><td>Documentos do ATL</td><td>Apib, Mobilização Nacional Indígena, Cimi e Instituto Socioambiental (ISA)</td><td>2004–2026</td></tr>
<tr><td>Programação</td><td>Apib e Coiab</td><td>2022–2025</td></tr>
<tr><td>Executivo federal</td><td>Agenda Transparente (Fiquem Sabendo), com busca pelos termos indígena, indígenas, Funai, Sesai, Apib e Terra Livre. O e-Agendas (CGU) só ajudou a identificar quem estava em parte dos encontros</td><td>2019–2026</td></tr>
<tr><td>Congresso</td><td>Dados abertos da Câmara e do Senado</td><td>2004–2026</td></tr>
<tr><td>Mensagens ao Congresso</td><td>Presidência da República</td><td>2005–2026</td></tr>
<tr><td>Orçamento</td><td>Sistema de orçamento do governo federal (SIOP); inflação pelo IPCA, do IBGE</td><td>2004–2026</td></tr>
<tr><td>Normas</td><td>Câmara, Senado, STF, Planalto e Ministério da Saúde</td><td>Situação em dez. 2026</td></tr>
</tbody></table>`,
metod_ia_t: `Classificação e uso de inteligência artificial`,
metod_ia: `<p>O modelo Claude, da Anthropic, classificou parte dos dados seguindo livros de códigos. Para medir a qualidade, o pesquisador codificou amostras às cegas, sem ver a resposta do modelo; nelas, vale o código dele. Os trechos dos documentos de 2026 não tiveram conferência humana específica.</p>
<ul>
<li><strong>Documentos e agendas:</strong> Claude Sonnet 5.5; quem é recebido, Sonnet 5.6; local do encontro, regra de texto. Os nomes de pessoas foram retirados dos assuntos em uma leitura feita por inteligência artificial, com conferência automática.</li>
<li><strong>Mensagens e orçamento:</strong> Claude Sonnet 5.5; no orçamento, regras fixas para pessoal e funcionamento.</li>
<li><strong>Congresso:</strong> 151 das 282 atividades pelo pesquisador e 131 por inteligência artificial, com revisão dele nos casos de dúvida.</li>
<li><strong>Programação:</strong> regras de texto com correção manual; tendas regionais, só pelo pesquisador.</li>
<li><strong>Posição sobre as normas:</strong> pesquisador e inteligência artificial em separado; ele decidiu as divergências.</li>
</ul>
<p>O <strong>kappa</strong> mede a concordância entre a máquina e o pesquisador: 0 equivale ao acaso e 1 à concordância total. O mínimo exigido do Sonnet e da regra do local foi 0,70. A inteligência artificial também ajudou a escrever os programas, os resumos das normas e este site, e pode errar.</p>`,
metod_controle_t: `Semana do ATL e semana comum`,
metod_controle: `<p>A <strong>semana do ATL</strong> vai de três dias antes a três dias depois da edição. A <strong>semana comum</strong> é um período próximo sem ATL, com duração parecida:</p>
<ul>
<li><strong>Executivo:</strong> quatro semanas antes (cinco em 2024), com os mesmos dias úteis.</li>
<li><strong>Congresso:</strong> no mesmo mês, antes ou depois, com os mesmos dias corridos (menos em 2004, 2012 e 2022).</li>
</ul>
<p>Entre os poderes, compare a direção, não o tamanho da diferença.</p>`,
metod_limites_t: `Limites`,
metod_limites: `<ul>
<li><strong>Descrição, não causa.</strong> Os dados não isolam o efeito do ATL.</li>
<li><strong>Registros incompletos.</strong> Só aparece o que foi registrado, e as fontes melhoraram com o tempo.</li>
<li><strong>Documentos desiguais.</strong> Variam em número, tamanho e finalidade; um de 2004 só existe em versão resumida.</li>
<li><strong>Números declarados.</strong> Participantes e povos não têm contagem independente.</li>
<li><strong>Dados preliminares.</strong> A pesquisa está em andamento, e os números podem mudar.</li>
</ul>`,
baixar_t: `Baixar os dados`,
baixar_txt: `<p>As tabelas principais do site, em CSV, separadas por ponto e vírgula para abrir direto no Excel e no Google Planilhas. São dados preliminares: cite o site e a data de acesso.</p>`,
metod_citar_t: `Como citar`,
metod_citar: `<p>FREITAS, Pedro Barbosa de; SOARES, Leonardo Barros (orientador). <strong>Acampamento Terra Livre e o Estado</strong>: banco de dados, 2004–2026 (dados preliminares). Viçosa, MG: Universidade Federal de Viçosa, 2026. Disponível em: https://pdvrx.github.io/ic-atl/. Acesso em: [data de acesso].</p><p>Os dados podem mudar: informe sempre a data de acesso. Para citar um documento do ATL, cite o próprio documento, e não este site.</p>`,

equipe_t: `Equipe`,
equipe_sub: `Pesquisa de iniciação científica (PIBIC) da Universidade Federal de Viçosa, 2026–2027.`,
equipe_nota: ``,

rodape_dados: `Fontes: documentos e programações do ATL; agendas públicas do governo federal; dados abertos da Câmara e do Senado; Planalto; SIOP; IBGE; STF.`,
rodape_aviso: `Dados preliminares, de pesquisa em andamento. O site descreve registros públicos e não representa a posição da Apib, do movimento indígena ou de órgãos do governo.`,

nota_fora_brasilia: `Esta edição não foi em Brasília: a de 2010 aconteceu em Campo Grande (MS) e a de 2012, no Rio de Janeiro. Considere isso ao ler os dados do Congresso.`,
nota_sem_numero: `Edição sem número. Neste ano houve uma mobilização nacional indígena, e os documentos da época não a chamam de Acampamento Terra Livre. O histórico publicado depois pela Apib a inclui entre os ATLs, e a pesquisa segue esse histórico; a Apib não informa o número da edição. O documento de 2014 é uma carta de setembro; as datas de 2014 são as da mobilização de maio, as mesmas usadas para o Congresso.`,
nota_numeracao_2016: `A numeração varia nas fontes: a Apib chama esta edição de 13ª no título do manifesto, mas o texto do próprio manifesto diz 12ª.`,
nota_numeracao_2018_2019: `A numeração se repete nas fontes: tanto a edição de 2018 quanto a de 2019 foram chamadas de 15ª.`,
nota_virtual: `Edição pela internet, por causa da pandemia de covid-19. Fica fora das comparações de encontros, programação e Congresso.`,
nota_transicao_2016: `O governo mudou durante esta edição: Dilma Rousseff foi afastada em 12 de maio de 2016, e Michel Temer assumiu como interino. Os documentos do ano estão classificados no governo Temer.`,
sem_fonte_executivo: `Sem fonte. As agendas reunidas pela pesquisa começam em 2019. Isso não quer dizer que não houve encontros neste ano.`,
sem_fonte_programacao: `Sem fonte. A pesquisa reuniu as programações de 2022 a 2025. Isso não quer dizer que não houve atividades neste ano.`,
sem_fonte_congresso: `Sem dados para comparar a semana do ATL com a semana comum neste ano. Isso não quer dizer que o Congresso não teve atividades.`,
sem_fonte_documentos: `Nenhum documento desta edição está no banco. Isso não quer dizer que a edição não produziu documentos.`
},

en: {
site_titulo: `Free Land Camp and the Brazilian State, 2004–2026`,
hero_titulo: `The Free Land Camp<br><em>and the Brazilian State</em>`,
hero_sub: `What this national mobilization of Brazil’s Indigenous movement asks for in its documents, which federal officials recorded meetings with the movement, and what Congress did in the same weeks. A database covering 2004 to 2026. <strong>Preliminary data</strong> from ongoing research.`,

achados_t: `Four findings`,
achados_sub: `What the data show so far. These are preliminary results; each one links to the chart it comes from.`,
sobre_t: `About the camp and this site`,
sobre_sub: `What the Free Land Camp is, what you will find here and how to read the charts.`,
sobre_nota: ``,
sobre_atl_t: `What the Free Land Camp is`,
sobre_atl: `<p>The Free Land Camp (Acampamento Terra Livre, ATL) is a national mobilization of Indigenous peoples in Brazil; its documents describe it as the largest in the country. Every year since 2004, leaders and delegations from many peoples have gathered, almost always in Brasília and usually in April, to debate, march, celebrate and present their demands to the State.</p><p>The gathering is organized by the Articulation of Indigenous Peoples of Brazil (Apib) and by regional Indigenous organizations. It usually ends with a public document addressed to governments, Congress, the courts and society.</p>`,
sobre_mostra_t: `What this site shows`,
sobre_mostra: `<p>The site brings together databases from an undergraduate research project at the Federal University of Viçosa (UFV), Brazil. The project asks whether the ATL can be understood as a democratic innovation, that is, a new form of participation in public decisions, and how it relates to the State.</p><p>Here you will find the data, not the answer:</p><ul><li>what the ATL documents ask for, and from whom;</li><li>what was on the camp’s program;</li><li>meetings with the Indigenous movement recorded in federal government calendars;</li><li>activities in Congress during the ATL week;</li><li>what the executive tells Congress and proposes to spend on Indigenous peoples;</li><li>legal measures the ATL opposed.</li></ul>`,
sobre_ler_t: `How to read the data`,
sobre_ler: `<ul><li><strong>Ordinary week:</strong> a nearby period without the ATL, used as a comparison to see whether the ATL week was different from usual.</li><li><strong>“No source” is not zero:</strong> it means no records are available for that year. Zero appears when the source covers the year and nothing was found.</li><li><strong>“Virtual”:</strong> the 2020 and 2021 editions were held online and are left out of the comparisons.</li><li><strong>Records are not everything that happened:</strong> the charts count what was written down in documents, calendars and official databases.</li><li><strong>Happening at the same time is not causing:</strong> a higher number in the ATL week does not, on its own, prove that the ATL caused it.</li></ul>`,

geral_t: `Overview`,
geral_sub: `The size of the databases and the editions of the ATL, one card per year. Click an edition to see its documents, program and records.`,
geral_nota: `Editions are identified by year, because the official numbering varies between the documents themselves. The 2013 and 2014 editions appear without a number, because Apib does not state their numbers. The leading theme is the main theme of the most passages in that year’s documents, leaving out “No theme” passages; in case of a tie, the card shows all tied themes.`,

pede_t: `What the ATL asks for`,
pede_sub: `The final documents, letters, declarations and manifestos of the ATL, from 2004 to 2026, divided into passages. Each passage is a paragraph or a list item and was given a theme, an addressee, a stage and a tone.`,
pede_nota: `The amount of text varies greatly from year to year. Some years have few passages (2017 has 9), so a single paragraph can change the percentage considerably. Always check the number of passages (n). For 2026 there are three letters, one of which declares support, with demands, for President Lula’s reelection. That year’s passages were classified by the same model, without a specific human check: validation used 150 passages from 2004 to 2025.`,

temas_t: `Themes`,
temas_sub: `The main subject of each passage, by edition and overall. Each passage counts only once, under the theme at the center of the text.`,
temas_nota: `Passages that address several subjects also count only under the main one. “No theme” covers greetings, introductions and political passages with no identifiable subject.`,

destinatarios_t: `Whom the ATL addresses`,
destinatarios_sub: `Who should act, or whom the passage speaks to, by administration: ministries, Indigenous affairs agencies, Congress, the courts, society and others.`,
destinatarios_nota: `When a passage does not name its addressee, it was assigned to the branch of government with the power to act. A demand for land demarcation, for example, counts as addressed to the federal executive. “Indigenous affairs agency” covers Funai (the federal agency for Indigenous peoples), the Ministry of Indigenous Peoples, federal Indigenous health services and the national council in this area. There are few documents per administration.`,

etapas_t: `Which stage of public policy`,
etapas_sub: `Whether the passage raises a problem (agenda), asks for or rejects a law or policy (formulation and decision), demands that what already exists be carried out (implementation) or assesses what has been done (evaluation). The table crosses stage with addressee.`,
etapas_nota: `Each passage counts under a single stage, that of its main demand. “Not applicable” covers introductions, messages to Indigenous peoples themselves and slogans. Combinations with few passages should be read with care.`,

tom_t: `Tone toward the State`,
tom_sub: `Whether the passage centers on supporting or proposing partnership (cooperative), asking or pressing for something (demanding), or denouncing and repudiating (confrontational).`,
tom_nota: `There are few documents per administration, from 2 to 8, and the differences between administrations cannot be distinguished from chance (p = 0.06). The type of text also matters: a letter and a declaration from the same year can have very different tones. The chart does not support saying that tone changes with the administration.`,

programacao_t: `What happens at the camp`,
programacao_sub: `Activities listed in the 2022 to 2025 programs, by format (plenary, march, cultural event and others) and main purpose.`,
programacao_nota: `The source is the published program: it shows what was planned, not what took place. Data are available only for 2022 to 2025. Coverage also varies: 2024 and 2025 include tents run by regional organizations, while 2022 and 2023 include only the main tent. The total number of activities should therefore not be compared across years.`,

executivo_t: `Meetings with the federal executive`,
executivo_sub: `Meetings between federal government officials and the Indigenous movement recorded in public calendars: at the camp and elsewhere, in the ATL week and in an ordinary week.`,
executivo_nota: `Calendars are filled in by the officials themselves, and a meeting that was not recorded does not appear here. Sources exist only from 2019 and are more complete from 2022; Funai appears in them only from October 2022. For this reason, compare the ATL week with the ordinary week of the same period, not one administration with another. The ordinary week is four weeks earlier (five in 2024, to avoid a holiday) and has the same number of working days. A meeting with several officials counts once. Only federal agencies are counted: 5 meetings of state-level agencies (Espírito Santo and Rondônia) that appear in the same source were left out. Indigenous people in public office count as officials, not as the movement. Do not add these numbers to those for Congress.`,
executivo_quem_t: `Who is received`,
executivo_quem_sub: `Whether the record mentions an Indigenous organization, a people, community or leader, or does not say who was present. Data from 2023 to 2026. The same meeting can mention both an organization and a people, so the categories do not add up to 100%. These are the same meetings as in the previous charts, with the four editions added together.`,

congresso_t: `Activities in Congress`,
congresso_sub: `Official activities of the Chamber of Deputies and the Senate in the ATL week and in an ordinary week. Dialogue means an activity that lists Indigenous leaders or organizations among its participants; deliberation means one that deals with a legal measure on the project’s list, usually cited by the ATL, with no record of the movement.`,
congresso_nota: `The ordinary week is a nearby period in the same month, before or after the ATL, and may have a different number of working days. Compare the direction, not the exact size. Senate sources became more complete in 2012 (committees) and 2015 (floor sessions). Some activities are listed as canceled or not held and are still counted: in the ATL week, 2 of the 33 dialogue and 5 of the 30 deliberation activities; in the ordinary week, 2 of the 33 deliberation activities. The 2010 and 2012 editions were not held in Brasília. An activity in Congress is not the same as a meeting with the executive: do not add the two. The database has 282 activities, and only 102 are counted here: the virtual editions, sessions about the ATL itself, and activities on Indigenous peoples with neither the movement nor a listed measure, among others, are left out.`,

contexto_t: `Institutional context`,
contexto_sub: `What the executive says and proposes to spend on Indigenous peoples, and the legal measures the ATL opposed.`,
contexto_nota: `These data show what happened in the same years as the ATL. They do not show that the ATL caused these results. Administrations, courts, Congress, other mobilizations and procedures that take years also explain the dates.`,

mensagens_t: `Executive agenda: the Messages to Congress`,
mensagens_sub: `Every February, the president sends Congress a Message that reports on the previous year and presents the government’s plans. It shows which subjects the executive chooses to highlight.`,
mensagens_nota: `The count includes paragraphs that only mention Indigenous peoples in a list. The Messages vary greatly in length, from 578 to 4,557 paragraphs, so the chart uses a rate. Those of 2019 and 2020 have 5 and 2 paragraphs on the subject. Government meetings with the Indigenous movement are in the Executive section.`,

orcamento_t: `Executive budget`,
orcamento_sub: `The federal budget identified as Indigenous: how much the government proposed to Congress for each year and how much was paid.`,
orcamento_nota: `The government sends the proposal in August of the previous year; the one for 2023, for example, came from the Bolsonaro government. Congress and credits opened during the year can change the amount. The amount paid in 2026 is partial and appears only in the table. In 2023 and 2024, part of the spending on land came through provisional measures, linked to Supreme Federal Court decisions and Armed Forces operations, and was not in the proposal. Budget lines of other agencies are left out.`,
comparacao_nota: `The three documents have different purposes, and not every ATL demand depends on money: the marco temporal, for example, is decided in laws and courts. The comparison does not show whether the government met the ATL’s demands. The totals give more weight to years with more text or more money. The budget here leaves out staff, running costs and what could not be classified. The dash marks categories that exist only in the classification of the executive.`,

normas_t: `Legal measures the ATL opposed`,
normas_sub: `The 37 laws, bills, ministerial orders and other measures that ATL documents reject, and the current status of each.`,
normas_nota: `The status is the one found in December 2026, not in the year the ATL cited the measure. Bills in Congress were checked on December 27, 2026, and some may be shelved when the legislative term changes. Bill PL 490/2007 and the law it became count as one measure. The chart is not a success rate and does not say why each measure had this outcome. “Shelved or lapsed, without a final vote” means the proposal was shelved at the end of the legislative term, expired or, in one case (PDL 177/2021), was shelved because the deadline for what it proposed had passed. “In force or passed into law” includes bills that became law with vetoes and two ordinances (2.498/2011 and 60/2015) still cited by federal agencies and with no repeal found; the official gazette could not be consulted. “Outcome not established” is the case of bill PL 2699, which could not be identified. “Counted separately” covers two cases: bill PL 6.818/2013, shelved because the Chamber approved another text that the ATL also opposed, and provisional measure MP 870/2019, where demands were only partly met.`,


trechos_t: `Read the passages`,
trechos_sub: `All the classified passages from ATL documents. Search for a word or filter by year, theme, addressee, stage and tone.`,
trechos_nota: `Passages are in Portuguese, as in the documents; the labels were added by the research. Read the full document before quoting: a passage out of context can mislead.`,
encontros_t: `Read the meetings`,
encontros_sub: `Every meeting between federal agencies and the Indigenous movement counted in the Executive section, one by one. Search for a word or filter by edition, week, place, who was received, agency and theme.`,
encontros_nota: `The subject is in Portuguese, as the officials wrote it in their calendars, including typos and text cut off in the source. <strong>Names of people were removed</strong> and appear as “[nome omitido]”. The “Agenda” line appears only when it adds information. The labels were added by the research, and most records do not state the subject. An event attended by several officials can appear more than once, if each recorded it with different wording or at a different time. The ordinary week is four weeks before the ATL (five in 2024). Calendars are filled in by the officials themselves, and a meeting that was not recorded does not appear here.`,

metod_t: `Methodological notes`,
metod_sub: `Where the data come from, how they were classified and what the numbers cannot tell us.`,
metod_nota: ``,
metod_fontes_t: `Sources`,
metod_fontes: `<table class="tb"><thead><tr><th>What</th><th>Source</th><th>Period</th></tr></thead><tbody>
<tr><td>ATL documents</td><td>Apib, National Indigenous Mobilization, Cimi and Instituto Socioambiental (ISA)</td><td>2004–2026</td></tr>
<tr><td>Program</td><td>Apib and Coiab</td><td>2022–2025</td></tr>
<tr><td>Federal executive</td><td>Agenda Transparente (Fiquem Sabendo), searched with the terms indígena, indígenas, Funai, Sesai, Apib and Terra Livre. e-Agendas (CGU) only helped identify who was at some of the meetings</td><td>2019–2026</td></tr>
<tr><td>Congress</td><td>Open data from the Chamber of Deputies and the Senate</td><td>2004–2026</td></tr>
<tr><td>Messages to Congress</td><td>Presidency of the Republic</td><td>2005–2026</td></tr>
<tr><td>Budget</td><td>Federal government budget system (SIOP); inflation from the IPCA index (IBGE)</td><td>2004–2026</td></tr>
<tr><td>Legal measures</td><td>Chamber of Deputies, Senate, Supreme Federal Court (STF), Presidency and Ministry of Health</td><td>Status in Dec. 2026</td></tr>
</tbody></table>`,
metod_ia_t: `Classification and use of artificial intelligence`,
metod_ia: `<p>The model Claude, made by Anthropic, classified part of the data following codebooks. To measure quality, the researcher coded samples blind, without seeing the model’s answer; in those samples, the researcher’s code prevails. The passages from the 2026 documents had no specific human check.</p>
<ul>
<li><strong>Documents and calendars:</strong> Claude Sonnet 5.5; who is received, Sonnet 5.6; place of the meeting, text rule. Names of people were removed from the subjects in a reading done by artificial intelligence, with an automatic check.</li>
<li><strong>Messages and budget:</strong> Claude Sonnet 5.5; in the budget, fixed rules for staff and running costs.</li>
<li><strong>Congress:</strong> 151 of the 282 activities by the researcher and 131 by artificial intelligence, with the researcher reviewing the doubtful cases.</li>
<li><strong>Program:</strong> text rules with manual correction; regional tents, by the researcher alone.</li>
<li><strong>Position on legal measures:</strong> the researcher and artificial intelligence separately; the researcher settled the disagreements.</li>
</ul>
<p><strong>Kappa</strong> measures agreement between the machine and the researcher: 0 is equivalent to chance and 1 to full agreement. The minimum required of Sonnet and of the rule for place was 0.70. Artificial intelligence also helped write the programs, the summaries of the legal measures and this site, and it can make mistakes.</p>`,
metod_controle_t: `ATL week and ordinary week`,
metod_controle: `<p>The <strong>ATL week</strong> runs from three days before to three days after the edition. The <strong>ordinary week</strong> is a nearby period of similar length without the ATL:</p>
<ul>
<li><strong>Executive:</strong> four weeks earlier (five in 2024), with the same number of working days.</li>
<li><strong>Congress:</strong> in the same month, before or after, with the same number of calendar days (fewer in 2004, 2012 and 2022).</li>
</ul>
<p>Between branches, compare the direction, not the size of the difference.</p>`,
metod_limites_t: `Limitations`,
metod_limites: `<ul>
<li><strong>Description, not cause.</strong> The data do not isolate the effect of the ATL.</li>
<li><strong>Incomplete records.</strong> Only what was recorded appears, and the sources improved over time.</li>
<li><strong>Uneven documents.</strong> They vary in number, length and purpose; one from 2004 exists only in a summarized version.</li>
<li><strong>Declared numbers.</strong> Participants and peoples have no independent count.</li>
<li><strong>Preliminary data.</strong> The research is ongoing, and the numbers may change.</li>
</ul>`,
baixar_t: `Download the data`,
baixar_txt: `<p>The main tables of this site, in CSV files separated by semicolons. Column names and categories are in Portuguese. These are preliminary data: cite the site and the date of access.</p>`,
metod_citar_t: `How to cite`,
metod_citar: `<p>FREITAS, Pedro Barbosa de; SOARES, Leonardo Barros (orientador). <strong>Acampamento Terra Livre e o Estado</strong>: banco de dados, 2004–2026 (dados preliminares). Viçosa, MG: Universidade Federal de Viçosa, 2026. Disponível em: https://pdvrx.github.io/ic-atl/. Acesso em: [data de acesso].</p><p>The reference follows the Brazilian standard (ABNT); replace the brackets with your access date. The data may change, so always give the access date. To cite an ATL document, cite the document itself, not this site.</p>`,

equipe_t: `Team`,
equipe_sub: `Undergraduate research project (PIBIC program) at the Federal University of Viçosa, 2026–2027.`,
equipe_nota: ``,

rodape_dados: `Sources: ATL documents and programs; public calendars of the federal government; open data from the Chamber of Deputies and the Senate; Presidency of Brazil; SIOP; IBGE; STF.`,
rodape_aviso: `Preliminary data from ongoing research. The site describes public records and does not represent the position of Apib, the Indigenous movement or government agencies.`,

nota_fora_brasilia: `This edition was not held in Brasília: the 2010 edition took place in Campo Grande (state of Mato Grosso do Sul) and the 2012 edition in Rio de Janeiro. Keep this in mind when reading the data on Congress.`,
nota_sem_numero: `Edition without a number. This year there was a national Indigenous mobilization, and the documents from that time do not call it the Free Land Camp. The history Apib published later lists it among the camps, and the project follows that history; Apib does not state the edition number. The 2014 document is a letter from September; the 2014 dates are those of the May mobilization, the same ones used for Congress.`,
nota_numeracao_2016: `The numbering varies across sources: Apib calls this the 13th edition in the title of the manifesto, but the text of the manifesto itself says 12th.`,
nota_numeracao_2018_2019: `The numbering repeats in the sources: both the 2018 and the 2019 editions were called the 15th.`,
nota_virtual: `Held online because of the Covid-19 pandemic. It is left out of the comparisons of meetings, program and Congress.`,
nota_transicao_2016: `The administration changed during this edition: Dilma Rousseff was suspended from office on May 12, 2016, and Michel Temer took over as interim president. That year’s documents are classified under the Temer administration.`,
sem_fonte_executivo: `No source. The calendars gathered by the project start in 2019. This does not mean there were no meetings this year.`,
sem_fonte_programacao: `No source. The project gathered the programs from 2022 to 2025. This does not mean there were no activities this year.`,
sem_fonte_congresso: `No data to compare the ATL week with the ordinary week this year. This does not mean Congress had no activities.`,
sem_fonte_documentos: `No document from this edition is in the database. This does not mean the edition produced no documents.`
}
};
