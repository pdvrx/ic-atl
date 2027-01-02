# Acampamento Terra Livre e o Estado brasileiro, 2004–2026

Site com os dados da pesquisa sobre o Acampamento Terra Livre (ATL) e a sua relação com o Estado, em português e inglês.

**Site:** https://pdvrx.github.io/ic-atl/

## 1. Identificação

| Item | Descrição |
|---|---|
| Produto | Site e dados do projeto ATL (PIBIC/UFV 2026–2027). Pesquisador bolsista: Pedro Barbosa de Freitas. Orientador: Prof. Dr. Leonardo Barros Soares. |
| Objetivo | Descrever o que o ATL pede em seus documentos, a quem pede, o que acontece no acampamento e o que o executivo e o Congresso registram na mesma época. |
| Período | 2004 a 2026. Cada fonte cobre uma parte dele (seção 3). |
| Situação | **Dados preliminares**, de pesquisa em andamento. |

## 2. Números principais

| Item | Total | Descrição |
|---|---|---|
| Edições | 23 | Anos de 2004 a 2026. As de 2013 e 2014 não têm número, porque a Apib não o informa. |
| Documentos do ATL | 32 | Documentos finais, cartas, declarações e manifestos. |
| Trechos classificados | 779 | Cada trecho é um parágrafo ou um item de lista. |
| Atividades de programação | 235 | Edições de 2022 a 2025. |
| Encontros com o executivo | 503 | Só órgãos federais, na semana do ATL e na semana comum, em 2019 e de 2022 a 2026. |
| Atividades do Congresso | 282 | 102 entram nos gráficos: interlocução com o movimento e deliberação de normas. |
| Parágrafos das Mensagens | 1.281 | Sobre povos indígenas, nas Mensagens presidenciais de 2005 a 2026. |
| Normas | 63 | 37 delas combatidas pelo ATL. |

## 3. Fontes

| O que | Fonte | Período |
|---|---|---|
| Documentos do ATL | Apib, Mobilização Nacional Indígena, Cimi e ISA | 2004–2026 |
| Programação | Apib e Coiab | 2022–2025 |
| Encontros com o executivo | Agenda Transparente (Fiquem Sabendo), com apoio do e-Agendas (CGU) | 2019–2026 |
| Congresso | Dados abertos da Câmara e do Senado | 2004–2026 |
| Mensagens ao Congresso | Presidência da República | 2005–2026 |
| Orçamento | SIOP; inflação pelo IPCA, do IBGE | 2004–2026 |
| Normas | Câmara, Senado, STF, Planalto e Ministério da Saúde | Situação em dezembro de 2026 |

## 4. Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página principal, com todas as seções. |
| `edicao.html` | Ficha de uma edição; o ano vai no endereço, como em `edicao.html?ano=2023`. |
| `dados/atl.json` | Totais e contagens por edição, normas, Mensagens, orçamento e concordância. |
| `dados/atl.js` | O mesmo conteúdo de `atl.json`, no formato que as páginas leem. |
| `dados/registros.js` | Os registros um a um: trechos, atividades, encontros e atividades do Congresso. |
| `dados/csv/` | Seis tabelas para baixar: edições, trechos, programação, encontros, Congresso e normas. Separadas por ponto e vírgula. |
| `css/`, `js/` | Aparência, textos e gráficos das páginas. |

Para ver no computador, baixe o repositório e abra `index.html`. Sem internet, os gráficos podem não carregar.

## 5. Principais campos

| Campo | Significado |
|---|---|
| `tema`, `temas` | Tema principal do trecho ou do encontro e todos os temas presentes nele. Nos encontros, sem tema quer dizer que o registro não diz o assunto. |
| `destinatario` | A quem o trecho se dirige: executivo, Legislativo, Judiciário, entre outros. |
| `etapa` | Etapa da política pública: agenda, formulação e decisão, implementação ou avaliação. |
| `tom` | Reivindicativo, confrontacional ou cooperativo. |
| `tipo_evento`, `finalidade` | Tipo e finalidade de cada atividade da programação. |
| `semana` | `atl`: de três dias antes a três dias depois da edição. `controle`: período próximo, sem ATL, para comparação. |
| `local` | Se o encontro foi no acampamento ou fora dele. |
| `assunto`, `pauta` | Texto do encontro na agenda pública. Os nomes de pessoas foram retirados. |
| `quem` | Quem o registro cita: organização indígena (`org`), povo, comunidade ou liderança (`povo`), ou ninguém (`nao_diz`). |
| `relacao` | No Congresso: interlocução com o movimento ou deliberação de norma. |
| `grupo` | Situação atual da norma. |
| `proposta`, `pago` | Orçamento proposto pelo governo e valor pago, em milhões de reais de 2026. |

Os nomes por extenso de cada categoria estão em `rotulos`, no arquivo `dados/atl.json`.

## 6. Classificação e conferência

Parte dos dados foi classificada por inteligência artificial (Claude, da Anthropic), com livros de códigos. O pesquisador codificou amostras sem ver a resposta do modelo, e o kappa mede a concordância entre os dois: 0 equivale ao acaso e 1 à concordância total. Os valores vão de 0,79 (destinatário) a 0,98; a tabela completa está na metodologia do site. Os trechos de 2026 não tiveram conferência humana específica.

## 7. Limitações

- **Descrição, não causa.** Os dados não mostram que o ATL causou o que ocorreu na mesma época.
- **"Sem fonte" não é zero.** As agendas do executivo só existem desde 2019, e as programações, de 2022 a 2025.
- **Registros incompletos.** Só aparece o que foi registrado nas fontes.
- **Executivo e Congresso são contados de formas diferentes.** Não some os dois.
- **Documentos desiguais.** Eles variam em número, tamanho e finalidade de um ano para outro.

## 8. Como citar

FREITAS, Pedro Barbosa de; SOARES, Leonardo Barros (orientador). **Acampamento Terra Livre e o Estado**: banco de dados, 2004–2026 (dados preliminares). Viçosa, MG: Universidade Federal de Viçosa, 2026. Disponível em: https://pdvrx.github.io/ic-atl/. Acesso em: [data de acesso].

Para citar um documento do ATL, cite o próprio documento, e não este site.
