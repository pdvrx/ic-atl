/* principal.js: página principal. Todo número exibido vem de window.ATL ou window.ATL_REGISTROS. */
(function () {
  'use strict';
  var S = window.Site, A = window.ATL, R = window.ATL_REGISTROS || {};
  var esc = S.esc, num = S.num;
  function el(id) { return document.getElementById(id); }

  /* ── Cores ───────────────────────────────────────────────────────────────
     Ordem conferida para daltonismo (pares vizinhos) e contraste no branco. */
  /* Cada cor tem um sentido: vermelho = semana do ATL; cinza = semana comum; ocre = no acampamento; azul-escuro = contagem simples.
     PAL colore temas e governos nas fichas; TONS, o gráfico de tom. Nenhuma das duas usa o vermelho. */
  var PAL = ['#A85B14', '#2F66A8', '#C98F00', '#8552B0', '#1B8461', '#D0609F'];
  var TONS = ['#00809A', '#C98F00', '#8A3A7A'];
  var ATLC = '#C8371F', CTRL = '#8794A3', ACAMP = '#C98F00', UNICA = '#1F3A68', NEUTRA = '#7C8896';
  var TINTA = '#0E1828', CINZA = '#4C596A', LINHA = '#E5EAF0';

  var UI = {
    pt: {
      m_sobre: 'Sobre', m_geral: 'Visão geral', m_pede: 'O que o ATL pede', m_temas: 'Temas', m_dest: 'Destinatários', m_etapas: 'Etapas', m_tom: 'Tom',
      m_prog: 'Programação', m_exec: 'Executivo', m_cong: 'Congresso', m_ctx: 'Contexto', m_mensagens: 'Agenda', m_orcamento: 'Orçamento', m_normas: 'Normas',
      m_trechos: 'Trechos', m_encontros: 'Encontros', m_metod: 'Metodologia', m_equipe: 'Equipe', marca: 'ATL e o Estado', nav: 'Seções do site',
      atualizado: 'Dados preliminares, atualizados em {0}', erro: 'Os dados não carregaram. Confira se a pasta "dados" está ao lado desta página.',
      edicoes: 'Edições', documentos: 'Documentos', trechos: 'Trechos classificados', atividades: 'Atividades de programação', eventos: 'Atividades do Congresso', par_mensagens: 'Parágrafos das Mensagens', normas: 'Normas acompanhadas',
      d_edicoes: 'de {0} a {1}', d_documentos: 'documentos finais, cartas, declarações e manifestos', d_trechos: 'parágrafos ou itens de lista', d_atividades: 'edições de {0}', d_eventos: 'semana do ATL e semana comum', d_par_mensagens: 'sobre povos indígenas, de {0} a {1}', d_normas: '{0} delas combatidas pelo ATL',
      grade_t: 'Edições do ATL', grade_sub: 'Escolha o que a cor mostra. Clique em uma ficha para abrir a edição. Os trechos sem tema não contam para o tema que lidera.', grade_sel: 'Colorir por',
      c_tema: 'Tema que lidera', c_governo: 'Governo', c_exec: 'Encontros com o executivo',
      presencial: 'presencial', virtual: 'virtual', sem_fonte: 'sem fonte', zero: 'zero', empate: 'empate', edicao_n: '{0}ª',
      n_encontros: '{0} encontros', n_encontro: '{0} encontro', no_acamp: 'no acampamento', fora: 'fora dele', participantes: 'participantes', povos: 'povos', 
      menos: 'menos', mais: 'mais', grade_leg_exec: 'Encontros na semana do ATL, no acampamento e fora dele',
      temas_total: 'Tema principal dos trechos, no total', temas_ed: 'Um tema ao longo das edições', temas_ed_sub: 'Porcentagem dos trechos de cada edição que têm este tema como principal. O n de cada edição está na tabela.',
      temas_mat: 'Tema principal por edição', temas_mat_sub: 'Número de trechos. Quanto mais escura a célula, maior a parte dos trechos daquela edição. A linha n traz o total de trechos do ano.',
      tema: 'Tema', destinatario: 'Destinatário', etapa: 'Etapa', tom: 'Tom', edicao: 'Edição', governo: 'Governo', ano: 'Ano', local: 'Local', todos: 'Todos', todas: 'Todas',
      n_total: '{0} trechos no total', n_gov: '{0}: {1} trechos em {2} documentos', n_gov1: '{0}: {1} trechos em {2} documento',
      dest_tot: 'Trechos por destinatário', dest_mat: 'Destinatário por governo', dest_mat_sub: 'Porcentagem dos trechos de cada governo. O n é o número de trechos.',
      etapas_tot: 'Trechos por etapa', etapas_mat: 'Destinatário e etapa', etapas_mat_sub: 'Número de trechos. Quanto mais escura a célula, maior a parte dos trechos dirigidos àquele destinatário.',
      tom_gov: 'Tom dos trechos por governo', tom_gov_sub: 'Porcentagem dos trechos. Ao lado de cada governo, o número de documentos (doc.) e de trechos (n).', doc: 'doc.',
      prog_tipo: 'Tipo de atividade', prog_fin: 'Finalidade da atividade', prog_mat: 'Tipo e finalidade, por edição', prog_mat_sub: 'Número de atividades previstas. Quanto mais escura a célula, maior a parte das atividades daquela edição.', n_ativ: '{0} atividades previstas', 
      ex_c_acamp: 'No acampamento', ex_c_fora: 'Fora dele, na semana do ATL', ex_c_ctrl: 'Fora dele, na semana comum', ex_c_razao: 'Semana do ATL em relação à semana comum', ex_periodo: 'encontros, edições de {0} a {1}', ex_razao: 'encontros por dia útil fora do acampamento, {2}. Intervalo de 95%: {0} a {1}', vezes: '{0} vezes',
      ex_acamp: 'Encontros no acampamento, por edição', ex_acamp_sub: 'Número de encontros registrados nas agendas.', ex_fora: 'Encontros fora do acampamento, por edição', ex_fora_sub: 'Semana do ATL e semana comum. Os dias úteis de cada uma estão na tabela.',
      s_atl: 'Semana do ATL', s_ctrl: 'Semana comum', s_acamp: 'No acampamento', dias_atl: 'Dias úteis, ATL', dias_ctrl: 'Dias úteis, comum', encontros: 'Encontros',
      org: 'Organização indígena', povo: 'Povo, comunidade ou liderança', nao_diz: 'Não diz', q_atl: 'Fora, semana do ATL', q_ctrl: 'Fora, semana comum', q_acamp: 'No acampamento', q_registro: 'Quem o registro cita', ex_quem_obs: 'Porcentagem dos encontros de cada grupo.',
      cg_int: 'Interlocução, no total', cg_del: 'Deliberação, no total', cg_int_ed: 'Interlocução, por edição', cg_del_ed: 'Deliberação, por edição', cg_ed_sub: 'Número de atividades. Os gráficos de interlocução e de deliberação usam a mesma escala.', cg_sub: 'Número de atividades em {0} edições', s_controle: 'Semana comum', 
      msg_g: 'Espaço dos povos indígenas na Mensagem', msg_g_sub: 'Parágrafos sobre povos indígenas a cada mil parágrafos, por ano da Mensagem.', por_mil: 'Por mil parágrafos', par_ind: 'Sobre povos indígenas', par_tot: 'Total de parágrafos',
      orc_g: 'Orçamento proposto e valor pago', orc_sub: 'Funai, Ministério dos Povos Indígenas e saúde indígena. Milhões de reais, em valores de 2026.', orc_terra: 'Orçamento de terra e território', orc_terra_sub: 'Só as ações cujo tema principal é terra. Milhões de reais, em valores de 2026. A escala é outra.',
      proposta: 'Proposta do governo', pago: 'Pago', parcial: 'parcial', milhoes: 'R$ milhões', gov_proposta: 'Governo que enviou a proposta',
      comp: 'Temas no ATL, na Mensagem e no orçamento', comp_sub: 'Parte de cada tema no total: {0} trechos do ATL (2004 a 2025), {1} parágrafos das Mensagens e R$ {2} bilhões propostos (2005 a 2026).', comp_atl: 'ATL', comp_mensagem: 'Mensagem', comp_orcamento: 'Orçamento proposto', nao_usada: 'categoria não usada no ATL', 
      placar: 'Situação atual das normas combatidas', placar_sub: '{0} normas', normas_lista: 'Lista das normas combatidas', kappa_ver: 'Ver a concordância em cada variável', ementa: 'Ementa oficial', normas_lista_sub: 'Escolha uma situação para filtrar.', desfecho: 'Situação', citada: 'Edições que a citam', abrir_norma: 'Abrir a norma', nova_aba: 'abre em nova aba',
      buscar: 'Buscar no texto', buscar_ex: 'Ex.: demarcação', limpar: 'Limpar filtros', achados: '{0} de {1} trechos', nada: 'Nenhum trecho com esses filtros. Tente outra palavra ou limpe os filtros.', anterior: 'Anterior', proxima: 'Próxima', pagina: 'Página {0} de {1}', ver_edicao: 'Ver a edição', ver_doc: 'Documento original', t_princ: 'tema principal',
      e_buscar: 'Buscar no assunto, na pauta e no órgão', e_buscar_ex: 'Ex.: saúde, Xavante, Funai', e_semana: 'Semana', e_orgao: 'Órgão', e_fora: 'Fora do acampamento', e_pauta: 'Pauta', e_sem_tema: 'O registro não diz o assunto', e_achados: '{0} de {1} encontros', e_nada: 'Nenhum encontro com esses filtros. Tente outra palavra ou limpe os filtros.', ex_ler: 'Ler os encontros um a um',
      kappa_leg: 'Concordância entre a classificação e o pesquisador', banco: 'Banco', variavel: 'Variável', casos: 'Casos', kappa: 'Kappa', ic: 'Intervalo de 95%', a: 'a',
      sem_antes: 'Sem fonte nas edições de {0} a {1}.', sem_grafico: 'O gráfico não carregou. Os mesmos dados estão na tabela.', carregando: 'Carregando o gráfico.', sem_numero: 'sem número', ac1_t: 'Terra é o tema que mais aparece nos documentos',
      ac1: 'É o tema principal de {0} dos {1} trechos. Lidera sozinha em {2} das {3} edições e divide a liderança em outras {4}.',
      ac2_t: 'O governo federal é o destinatário mais frequente do ATL',
      ac2: '{0} dos {1} trechos têm o executivo federal como destinatário principal.',
      ac3_t: 'Na semana do ATL, o executivo registra mais encontros com o movimento',
      ac3: 'Fora do acampamento, foram {0} encontros nas semanas do ATL e {1} nas semanas comuns, de {2} a {3}. O número acima compara a média por dia útil (intervalo de 95%: {4} a {5}).',
      ac3_r: 'Os encontros coincidem no tempo com o ATL. Isso não prova que ele os causou.',
      ac4_t: 'No Congresso, há mais atividades com lideranças indígenas; as deliberações quase não mudam',
      ac4_n: '{0} contra {1}',
      ac4: 'Atividades com lideranças ou organizações indígenas entre os participantes: {0} na semana do ATL e {1} na semana comum. Deliberações sobre as normas acompanhadas: {2} e {3}.',
      ac4_r: 'São números pequenos, somados em {0} edições.',
      ac_ver_temas: 'Ver os temas', ac_ver_destinatarios: 'Ver os destinatários', ac_ver_executivo: 'Ver os encontros', ac_ver_congresso: 'Ver o Congresso',
      bx_edicoes: 'Edições', bx_trechos: 'Trechos dos documentos', bx_atividades: 'Programação do acampamento', bx_encontros: 'Encontros com o executivo', bx_congresso: 'Atividades do Congresso', bx_normas: 'Normas combatidas', bx_linhas: '{0} linhas',
      arraste: 'Arraste a tabela para o lado para ver todas as colunas.',
      eq_orient: 'Orientador', eq_orient_af: 'Departamento de Ciências Sociais, Universidade Federal de Viçosa', eq_bols: 'Pesquisador bolsista (PIBIC)', eq_bols_af: 'Graduação, Universidade Federal de Viçosa', lattes: 'Currículo Lattes',
      
    },
    en: {
      m_sobre: 'About', m_geral: 'Overview', m_pede: 'What the ATL asks', m_temas: 'Themes', m_dest: 'Addressees', m_etapas: 'Stages', m_tom: 'Tone',
      m_prog: 'Program', m_exec: 'Executive', m_cong: 'Congress', m_ctx: 'Context', m_mensagens: 'Agenda', m_orcamento: 'Budget', m_normas: 'Legal measures',
      m_trechos: 'Passages', m_encontros: 'Meetings', m_metod: 'Methodology', m_equipe: 'Team', marca: 'The ATL and the State', nav: 'Site sections',
      atualizado: 'Preliminary data, updated on {0}', erro: 'The data did not load. Check that the "dados" folder is next to this page.',
      edicoes: 'Editions', documentos: 'Documents', trechos: 'Classified passages', atividades: 'Program activities', eventos: 'Congress activities', par_mensagens: 'Paragraphs in the Messages', normas: 'Legal measures tracked',
      d_edicoes: 'from {0} to {1}', d_documentos: 'final documents, letters, declarations and manifestos', d_trechos: 'paragraphs or list items', d_atividades: '{0} editions', d_eventos: 'ATL week and ordinary week', d_par_mensagens: 'on Indigenous peoples, from {0} to {1}', d_normas: '{0} of them opposed by the ATL',
      grade_t: 'ATL editions', grade_sub: 'Choose what the color shows. Click a tile to open the edition. Passages with no theme do not count toward the leading theme.', grade_sel: 'Color by',
      c_tema: 'Leading theme', c_governo: 'Government', c_exec: 'Meetings with the executive',
      presencial: 'in person', virtual: 'online', sem_fonte: 'no source', zero: 'zero', empate: 'tie', edicao_n: 'no. {0}',
      n_encontros: '{0} meetings', n_encontro: '{0} meeting', no_acamp: 'at the camp', fora: 'elsewhere', participantes: 'participants', povos: 'peoples', 
      menos: 'fewer', mais: 'more', grade_leg_exec: 'Meetings in the ATL week, at the camp and elsewhere',
      temas_total: 'Main theme of passages, overall', temas_ed: 'One theme across editions', temas_ed_sub: 'Percentage of each edition’s passages with this as the main theme. The n of each edition is in the table.',
      temas_mat: 'Main theme by edition', temas_mat_sub: 'Number of passages. The darker the cell, the larger its share of that edition’s passages. The n row gives the total number of passages in the year.',
      tema: 'Theme', destinatario: 'Addressee', etapa: 'Stage', tom: 'Tone', edicao: 'Edition', governo: 'Government', ano: 'Year', local: 'Place', todos: 'All', todas: 'All',
      n_total: '{0} passages in total', n_gov: '{0}: {1} passages in {2} documents', n_gov1: '{0}: {1} passages in {2} document',
      dest_tot: 'Passages by addressee', dest_mat: 'Addressee by government', dest_mat_sub: 'Percentage of each government’s passages. n is the number of passages.',
      etapas_tot: 'Passages by stage', etapas_mat: 'Addressee and stage', etapas_mat_sub: 'Number of passages. The darker the cell, the larger its share of the passages directed at that addressee.',
      tom_gov: 'Tone of passages by government', tom_gov_sub: 'Percentage of passages. Next to each government, the number of documents (doc.) and passages (n).', doc: 'doc.',
      prog_tipo: 'Type of activity', prog_fin: 'Purpose of activity', prog_mat: 'Type and purpose, by edition', prog_mat_sub: 'Number of scheduled activities. The darker the cell, the larger its share of that edition’s activities.', n_ativ: '{0} scheduled activities', 
      ex_c_acamp: 'At the camp', ex_c_fora: 'Elsewhere, ATL week', ex_c_ctrl: 'Elsewhere, ordinary week', ex_c_razao: 'ATL week relative to the ordinary week', ex_periodo: 'meetings, {0} to {1} editions', ex_razao: 'meetings per working day outside the camp, {2}. 95% interval: {0} to {1}', vezes: '{0} times',
      ex_acamp: 'Meetings at the camp, by edition', ex_acamp_sub: 'Number of meetings recorded in the public calendars.', ex_fora: 'Meetings outside the camp, by edition', ex_fora_sub: 'ATL week and ordinary week. The working days in each are in the table.',
      s_atl: 'ATL week', s_ctrl: 'Ordinary week', s_acamp: 'At the camp', dias_atl: 'Working days, ATL', dias_ctrl: 'Working days, ordinary', encontros: 'Meetings',
      org: 'Indigenous organization', povo: 'People, community or leader', nao_diz: 'Not stated', q_atl: 'Elsewhere, ATL week', q_ctrl: 'Elsewhere, ordinary week', q_acamp: 'At the camp', q_registro: 'Who the record names', ex_quem_obs: 'Percentage of the meetings in each group.',
      cg_int: 'Dialogue, overall', cg_del: 'Deliberation, overall', cg_int_ed: 'Dialogue, by edition', cg_del_ed: 'Deliberation, by edition', cg_ed_sub: 'Number of activities. The dialogue and deliberation charts share the same scale.', cg_sub: 'Number of activities in {0} editions', s_controle: 'Ordinary week', 
      msg_g: 'Space given to Indigenous peoples in the Message', msg_g_sub: 'Paragraphs on Indigenous peoples per thousand paragraphs, by year of the Message.', por_mil: 'Per thousand paragraphs', par_ind: 'On Indigenous peoples', par_tot: 'All paragraphs',
      orc_g: 'Proposed budget and amount paid', orc_sub: 'Funai, Ministry of Indigenous Peoples and Indigenous health. Millions of reais, at 2026 prices.', orc_terra: 'Budget for land and territory', orc_terra_sub: 'Only budget lines whose main theme is land. Millions of reais, at 2026 prices. The scale is different.',
      proposta: 'Government proposal', pago: 'Paid', parcial: 'partial', milhoes: 'R$ million', gov_proposta: 'Government that sent the proposal',
      comp: 'Themes in the ATL, the Message and the budget', comp_sub: 'Share of each theme in the total: {0} ATL passages (2004 to 2025), {1} paragraphs in the Messages and R$ {2} billion proposed (2005 to 2026).', comp_atl: 'ATL', comp_mensagem: 'Message', comp_orcamento: 'Proposed budget', nao_usada: 'category not used for the ATL',
      placar: 'Current status of the opposed measures', placar_sub: '{0} measures', normas_lista: 'List of opposed measures', kappa_ver: 'See the agreement for each variable', ementa: 'Official summary (in Portuguese)', normas_lista_sub: 'Choose a status to filter.', desfecho: 'Status', citada: 'Editions citing it', abrir_norma: 'Open the measure', nova_aba: 'opens in a new tab',
      buscar: 'Search the text (in Portuguese)', buscar_ex: 'E.g. demarcação', limpar: 'Clear filters', achados: '{0} of {1} passages', nada: 'No passages match these filters. Try another word or clear the filters.', anterior: 'Previous', proxima: 'Next', pagina: 'Page {0} of {1}', ver_edicao: 'View the edition', ver_doc: 'Original document', t_princ: 'main theme',
      e_buscar: 'Search subject, agenda and agency (in Portuguese)', e_buscar_ex: 'E.g. saúde, Xavante, Funai', e_semana: 'Week', e_orgao: 'Agency', e_fora: 'Outside the camp', e_pauta: 'Agenda', e_sem_tema: 'The record does not state the subject', e_achados: '{0} of {1} meetings', e_nada: 'No meetings match these filters. Try another word or clear the filters.', ex_ler: 'Read the meetings one by one',
      kappa_leg: 'Agreement between the classification and the researcher', banco: 'Database', variavel: 'Variable', casos: 'Cases', kappa: 'Kappa', ic: '95% interval', a: 'to',
      sem_antes: 'No source for the {0} to {1} editions.', sem_grafico: 'The chart did not load. The same data are in the table.', carregando: 'Loading the chart.', sem_numero: 'no number', ac1_t: 'Land is the most frequent topic in the documents',
      ac1: 'It is the main topic of {0} of the {1} passages. It leads alone in {2} of the {3} editions and shares the lead in another {4}.',
      ac2_t: 'The federal government is the ATL’s most frequent addressee',
      ac2: '{0} of the {1} passages have the federal executive as their main addressee.',
      ac3_t: 'In the ATL week, the executive records more meetings with the movement',
      ac3: 'Outside the camp, there were {0} meetings in ATL weeks and {1} in ordinary weeks, from {2} to {3}. The figure above compares the average per working day (95% interval: {4} to {5}).',
      ac3_r: 'The meetings coincide in time with the ATL. This does not prove that it caused them.',
      ac4_t: 'In Congress, there are more activities with Indigenous leaders; deliberations hardly change',
      ac4_n: '{0} versus {1}',
      ac4: 'Activities with Indigenous leaders or organizations among the participants: {0} in the ATL week and {1} in the ordinary week. Deliberations on the measures tracked: {2} and {3}.',
      ac4_r: 'These are small numbers, added up over {0} editions.',
      ac_ver_temas: 'See the topics', ac_ver_destinatarios: 'See the addressees', ac_ver_executivo: 'See the meetings', ac_ver_congresso: 'See Congress',
      bx_edicoes: 'Editions', bx_trechos: 'Passages from the documents', bx_atividades: 'Camp program', bx_encontros: 'Meetings with the executive', bx_congresso: 'Congress activities', bx_normas: 'Opposed measures', bx_linhas: '{0} rows',
      arraste: 'Drag the table sideways to see every column.',
      eq_orient: 'Advisor', eq_orient_af: 'Department of Social Sciences, Federal University of Viçosa (UFV)', eq_bols: 'Research fellow (PIBIC)', eq_bols_af: 'Undergraduate, Federal University of Viçosa (UFV)', lattes: 'Lattes CV',
      
    }
  };
  function u(k) {
    var s = UI[S.idioma()][k]; if (s === undefined) s = UI.pt[k] || k;
    for (var i = 1; i < arguments.length; i++) s = s.replace('{' + (i - 1) + '}', arguments[i]);
    return s;
  }
  /* campo dos dados que pode ser texto, {pt,en} ou chave de rótulo */
  function txt(v, grupo) {
    if (v === null || v === undefined) return '';
    if (typeof v === 'object') return v[S.idioma()] || v.pt || '';
    var r = grupo && A.rotulos[grupo] && A.rotulos[grupo][v];
    return r ? S.rotulo(grupo, v) : String(v);
  }
  /* campo com versão em inglês ao lado: evento e evento_en, banco e banco_nome */
  function lado(x, k) { return S.idioma() === 'en' && x[k + '_en'] ? x[k + '_en'] : txt(x[k]); }
  function chaves(grupo) { return Object.keys(A.rotulos[grupo] || {}); }
  function soma(o) { return Object.keys(o || {}).reduce(function (s, k) { return s + (o[k] || 0); }, 0); }
  function somar(lista, campo) {
    var r = {};
    lista.forEach(function (x) { var o = x[campo]; if (o) Object.keys(o).forEach(function (k) { r[k] = (r[k] || 0) + o[k]; }); });
    return r;
  }
  function pct(a, b) { return S.pct(a, b); }
  function virtual(e) { return e.modalidade === 'virtual'; }
  function linkEd(ano) { return 'edicao.html?ano=' + encodeURIComponent(ano) + (S.idioma() === 'en' ? '&lang=en' : ''); }

  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function mistura(a, b, f) { /* f=0 dá a; f=1 dá b */
    var x = rgb(a), y = rgb(b);
    return '#' + x.map(function (v, i) { return Math.round(v + (y[i] - v) * f).toString(16).padStart(2, '0'); }).join('');
  }
  function lum(h) {
    var c = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function sobre(h) { var l = lum(h); return 1.05 / (l + 0.05) >= (l + 0.05) / (lum(TINTA) + 0.05) ? '#FFFFFF' : TINTA; }

  /* ── Peças ─────────────────────────────────────────────────────────────── */
  function legenda(itens) {
    return itens.map(function (i) {
      return '<span class="mli"><span class="mlsq' + (i.cls ? ' ' + i.cls : '') + '"' + (i.cor ? ' style="background:' + i.cor + '"' : '') + '></span>' + esc(i.t) + '</span>';
    }).join('');
  }

  /* itens: [{t, v, cor}]; den = total da porcentagem (opcional) */
  function barras(alvo, itens, den, max) {
    max = max || Math.max.apply(null, itens.map(function (i) { return i.v; }).concat(1));
    el(alvo).innerHTML = '<div class="bh" role="list">' + itens.map(function (i) {
      return '<div class="bi" role="listitem"><div class="bil"><span>' + esc(i.t) + '</span><span class="bva">' + num(i.v) + (den ? ' (' + pct(i.v, den) + ')' : '') + '</span></div>' +
        '<div class="btr"><div class="bfi" style="width:' + (100 * i.v / max).toFixed(2) + '%' + (i.cor ? ';background:' + i.cor : '') + '"></div></div></div>';
    }).join('') + '</div>';
  }
  var RESTO = { sem_tema: 1, nao_se_aplica: 1, nao_identificavel: 1, outro: 1, outros: 1 };
  function ordenar(ids, v) {
    return ids.slice().sort(function (a, b) { return (RESTO[a] || 0) - (RESTO[b] || 0) || (v[b] || 0) - (v[a] || 0); });
  }

  /* Mapa de calor em tabela. colunas:[{t, n, falta:'semfonte'|'virtual'|null}]; linhas:[{t, vals:[n]}];
     sombra pela parte da coluna (ou da linha, se porLinha); mostra contagem ou %. */
  function calor(o) {
    var max = 0, curto = o.colunas.length > 10;
    function den(l, j) { return o.porLinha ? l.n : o.colunas[j].n; }
    o.linhas.forEach(function (l) { if (!l.titulo) l.vals.forEach(function (v, j) { var d = den(l, j); if (d) max = Math.max(max, (v || 0) / d); }); });
    var h = '<div class="rolagem" tabindex="0" role="region" aria-label="' + esc(o.legenda) + '"><table class="tb calor"><caption class="so-leitor">' + esc(o.legenda) + '</caption><thead><tr><th scope="col">' + esc(o.canto) + (curto ? '<small>n</small>' : '') + '</th>' +
      o.colunas.map(function (c) { return '<th scope="col">' + esc(c.t) + (c.n !== undefined && !o.porLinha ? '<small>' + (curto ? '' : 'n = ') + (c.falta ? '-' : num(c.n)) + '</small>' : '') + '</th>'; }).join('') + '</tr></thead><tbody>';
    o.linhas.forEach(function (l) {
      if (l.titulo) { h += '<tr><th scope="rowgroup" colspan="' + (o.colunas.length + 1) + '" style="font-weight:600;padding-top:16px">' + esc(l.t) + '</th></tr>'; return; }
      h += '<tr><th scope="row">' + esc(l.t) + (o.porLinha ? ' <small style="font-weight:400;color:' + CINZA + '">n = ' + num(l.n) + '</small>' : '') + '</th>' + l.vals.map(function (v, j) {
        var c = o.colunas[j];
        if (c.falta) return '<td class="' + c.falta + '"><span class="so-leitor">' + u(c.falta === 'virtual' ? 'virtual' : 'sem_fonte') + '</span></td>';
        v = v || 0;
        var d = den(l, j), p = d ? v / d : 0;
        if (!v) return '<td class="zero">0</td>';
        var dica = esc(esc(l.t) + ' · ' + esc(c.t) + '<br>' + num(v) + ' / ' + num(d) + ' (' + pct(v, d) + ')');
        return '<td style="background:' + mistura('#FFFFFF', '#7D9DCB', 0.08 + 0.92 * p / max) + '" data-dica="' + dica + '">' + (o.emPct ? pct(v, d) : num(v)) + '</td>';
      }).join('') + '</tr>';
    });
    return '<p class="arraste">' + u('arraste') + '</p>' + h + '</tbody></table></div>';
  }

  function pills(alvo, opcoes, atual, aoEscolher) {
    var c = el(alvo);
    c.innerHTML = opcoes.map(function (o) { return '<button type="button" class="pill" data-v="' + esc(o.v) + '" aria-pressed="' + (String(o.v) === String(atual)) + '">' + esc(o.t) + '</button>'; }).join('');
    c.onclick = function (e) {
      var b = e.target.closest('.pill'); if (!b) return;
      c.querySelectorAll('.pill').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      aoEscolher(b.getAttribute('data-v'));
    };
  }

  /* ── Gráficos ──────────────────────────────────────────────────────────── */
  var graficos = {};

  function padraoHachura(ctx) {
    var c = document.createElement('canvas'); c.width = c.height = 8;
    var g = c.getContext('2d'); g.fillStyle = '#F0F3F7'; g.fillRect(0, 0, 8, 8);
    g.strokeStyle = '#CCD6E1'; g.lineWidth = 1; g.beginPath(); g.moveTo(-2, 10); g.lineTo(10, -2); g.moveTo(-2, 2); g.lineTo(2, -2); g.moveTo(6, 10); g.lineTo(10, 6); g.stroke();
    return ctx.createPattern(c, 'repeat');
  }
  /* Faixa hachurada com texto onde não há dado, e "0" escrito onde o valor é zero. */
  var ausencia = {
    id: 'ausencia',
    beforeDatasetsDraw: function (ch, a, op) {
      if (!op || !op.marcas) return;
      var ctx = ch.ctx, ar = ch.chartArea, x = ch.scales.x, larg = ar.width / op.marcas.length;
      ctx.save();
      op.marcas.forEach(function (m, i) {
        if (!m) return;
        var cx = x.getPixelForValue(i);
        ctx.fillStyle = m === 'virtual' ? '#F0F3F7' : padraoHachura(ctx);
        ctx.fillRect(cx - larg / 2 + 1, ar.top, larg - 2, ar.height);
        if (m === 'virtual') { ctx.strokeStyle = '#94A3B5'; ctx.setLineDash([3, 3]); ctx.strokeRect(cx - larg / 2 + 2, ar.top + 1, larg - 4, ar.height - 2); ctx.setLineDash([]); }
        ctx.translate(cx, ar.top + ar.height / 2); ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = CINZA; ctx.font = '12px "IBM Plex Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(u(m === 'virtual' ? 'virtual' : 'sem_fonte'), 0, 0);
        ctx.setTransform(ch.currentDevicePixelRatio, 0, 0, ch.currentDevicePixelRatio, 0, 0);
      });
      ctx.restore();
    },
    afterDatasetsDraw: function (ch, a, op) {
      if (!op || !op.marcas) return;
      var ctx = ch.ctx; ctx.save();
      ctx.fillStyle = CINZA; ctx.font = '11px "IBM Plex Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ch.data.datasets.forEach(function (d, k) {
        ch.getDatasetMeta(k).data.forEach(function (b, i) { if (d.data[i] === 0 && ch.chartArea.width / d.data.length > 16) ctx.fillText('0', b.x, b.base - 2); });
      });
      ctx.restore();
    }
  };

  /* o: {id, titulo, tabela, altura, larguraMin, config} */
  function grafico(o) {
    var c = el(o.id);
    if (graficos[o.id]) { graficos[o.id].destroy(); delete graficos[o.id]; }
    var est = window.Chart ? 'ok' : window.chartEstado === 'falha' ? 'falha' : 'espera';
    var leg = o.legenda ? '<div class="mleg">' + legenda(o.legenda) + '</div>' : '';
    var antes = c.querySelector('details'), aberta = est === 'falha' || (antes && antes.open && !c.dataset.falha);
    c.dataset.falha = est === 'falha' ? '1' : '';
    var meio = est === 'ok'
      ? '<div class="rolagem"' + (o.larguraMin ? ' tabindex="0" role="region" aria-label="' + esc(o.titulo) + '"' : '') + '><div class="graf" style="height:' + (o.altura || 280) + 'px;--min:' + (o.larguraMin || 0) + 'px"><canvas role="img" aria-label="' + esc(o.titulo) + '"></canvas></div></div>'
      : '<p class="sem-chart"' + (est === 'espera' ? ' style="height:' + (o.altura || 280) + 'px"' : '') + '>' + u(est === 'falha' ? 'sem_grafico' : 'carregando') + '</p>';
    c.innerHTML = leg + meio + (o.obs ? '<p class="bsub" style="margin:8px 0 0">' + esc(o.obs) + '</p>' : '') + S.verTabela(o.tabela, aberta);
    if (est === 'ok') graficos[o.id] = new window.Chart(c.querySelector('canvas'), o.config);
  }

  var FONTE = { family: '"IBM Plex Sans", system-ui, sans-serif', size: 12 };
  var estreita = window.matchMedia ? matchMedia('(max-width: 620px)') : { matches: false };
  var semMov = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function dicaChart(cb) {
    return { backgroundColor: TINTA, titleColor: '#E4EAF1', bodyColor: '#E4EAF1', titleFont: FONTE, bodyFont: FONTE, padding: 10, cornerRadius: 8, boxPadding: 5, callbacks: cb || {} };
  }

  /* Colunas por ano. series: [{nome, cor, v:[n|null]}]; marcas: [null|'virtual'|'sem_fonte'] */
  function colunas(o) {
    var n = o.anos.length, k = o.series.length;
    var titulo = o.titulo + (o.series.length > 1 ? ': ' + o.series.map(function (s) { return s.nome; }).join(', ') : '');
    grafico({
      id: o.id, titulo: titulo, tabela: o.tabela, obs: o.obs, altura: o.altura || 280, larguraMin: n > 12 && !estreita.matches ? n * (k > 1 ? 28 : 19) : 0,
      legenda: k > 1 ? o.series.map(function (s) { return { t: s.nome, cor: s.cor }; }) : null,
      config: {
        type: 'bar', plugins: [ausencia],
        data: { labels: o.anos, datasets: o.series.map(function (s) { return { label: s.nome, data: s.v, backgroundColor: s.cor, borderRadius: 4, maxBarThickness: 24, categoryPercentage: 0.78, barPercentage: k > 1 ? 0.9 : 0.8 }; }) },
        options: {
          responsive: true, maintainAspectRatio: false, animation: semMov ? false : { duration: 350 }, interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false }, ausencia: { marcas: o.marcas },
            tooltip: dicaChart({ label: function (i) { return ' ' + i.dataset.label + ': ' + num(i.raw, o.pct ? 0 : undefined) + (o.pct ? '%' : '') + (o.extra ? o.extra(i.dataIndex) : ''); } })
          },
          scales: {
            x: { grid: { display: false }, border: { color: '#B5C1CE' }, ticks: { color: CINZA, font: FONTE, autoSkip: n > 12 && estreita.matches, autoSkipPadding: 10, maxRotation: n > 12 && !estreita.matches ? 90 : 0, minRotation: n > 12 && !estreita.matches ? 60 : 0 } },
            y: { beginAtZero: true, suggestedMax: o.max || 4, max: o.max, border: { display: false }, grid: { color: LINHA }, title: { display: !!o.eixo, text: o.eixo, color: CINZA, font: FONTE }, ticks: { color: CINZA, font: FONTE, precision: 0, maxTicksLimit: 6, callback: function (v) { return num(v) + (o.pct ? '%' : ''); } } }
          }
        }
      }
    });
  }
  function teto(v) { var p = v > 50 ? 10 : v > 20 ? 5 : 2; return Math.ceil(v * 1.05 / p) * p; }
  function celFalta(m) { return { t: u(m === 'virtual' ? 'virtual' : 'sem_fonte'), cls: m === 'virtual' ? 'virtual' : 'semfonte' }; }

  /* ── Seções ────────────────────────────────────────────────────────────── */
  var E = A ? A.edicoes : [];
  var estado = { cor: 'tema', gov: '', prog: '', tema: '', desf: '', pag: 1, pagEnc: 1 };

  function rotulosFixos() {
    document.title = S.t('site_titulo') || document.title;
    document.querySelectorAll('[data-ui]').forEach(function (x) { x.textContent = u(x.getAttribute('data-ui')); });
    document.querySelectorAll('[data-ui-rotulo]').forEach(function (x) { x.setAttribute('aria-label', u(x.getAttribute('data-ui-rotulo'))); });
  }

  function geral() {
    var T = A.meta.totais, anos = E.map(function (e) { return e.ano; });
    var progs = E.filter(function (e) { return e.programacao; }).map(function (e) { return e.ano; });
    var a0 = Math.min.apply(null, anos), a1 = Math.max.apply(null, anos);
    el('hero-aviso').textContent = u('atualizado', S.data(A.meta.atualizado));
    el('hero-meta').innerHTML = [['edicoes', 'edicoes'], ['documentos', 'documentos'], ['trechos', 'trechos'], ['atividades', 'atividades']].map(function (p) {
      return '<div class="hmi"><span class="hmn">' + num(T[p[0]]) + '</span><span class="hml">' + u(p[1]) + '</span></div>';
    }).join('');
    var intervalo = progs.length ? Math.min.apply(null, progs) + '–' + Math.max.apply(null, progs) : '';
    el('cartoes').innerHTML = [
      ['edicoes', 'edicoes', '', u('d_edicoes', a0, a1)], ['documentos', 'documentos', 'rev', u('d_documentos')], ['trechos', 'trechos', 'rev', u('d_trechos')],
      ['atividades', 'atividades', 'eco', u('d_atividades', intervalo)], ['eventos_congresso', 'eventos', 'ass', u('d_eventos')],
      ['paragrafos_mensagens', 'par_mensagens', 'eco', u('d_par_mensagens', A.mensagens[0].ano, A.mensagens[A.mensagens.length - 1].ano)], ['normas', 'normas', 'nao', u('d_normas', num(A.normas.total_combatidas))]
    ].map(function (c) {
      return '<div class="card ' + c[2] + '"><span class="clbl">' + u(c[1]) + '</span><span class="cnum">' + num(T[c[0]]) + '</span><span class="cdet">' + esc(c[3]) + '</span></div>';
    }).join('');
  }

  /* cores dos temas que lideram: fixas pela ordem do vocabulário */
  var corTema = {};
  if (A) {
    var lideram = chaves('tema').filter(function (t) { return t !== 'sem_tema' && E.some(function (e) { return (e.tema_lidera || []).indexOf(t) >= 0; }); });
    lideram.forEach(function (t, i) { corTema[t] = PAL[i] || '#3F4C5D'; });
    corTema.sem_tema = NEUTRA;
  }
  /* mandatos do mesmo presidente têm a mesma cor; o nome na ficha diz qual */
  var corGov = {};
  if (A) {
    var pres = [];
    chaves('governo').forEach(function (g) {
      var p = S.rotulo('governo', g).replace(/\s+[IVX\d]+$/, '');
      if (pres.indexOf(p) < 0) pres.push(p);
      corGov[g] = PAL[pres.indexOf(p) % PAL.length];
    });
  }
  function totExec(e) { return e.executivo ? (e.executivo.acampamento || 0) + (e.executivo.fora_atl || 0) : null; }

  function grade() {
    var maxEx = Math.max.apply(null, E.map(function (e) { return totExec(e) || 0; }).concat(1));
    function corEx(v) { return mistura('#CFDFF2', '#1B4B82', v / maxEx); }
    function encontros(v) { return u(v === 1 ? 'n_encontro' : 'n_encontros', num(v)); }
    pills('grade-sel', [{ v: 'tema', t: u('c_tema') }, { v: 'governo', t: u('c_governo') }, { v: 'exec', t: u('c_exec') }], estado.cor, function (v) { estado.cor = v; grade(); });

    var leg;
    if (estado.cor === 'tema') {
      leg = lideram.map(function (t) { return { t: S.rotulo('tema', t), cor: corTema[t] }; });
      if (E.some(function (e) { return (e.tema_lidera || []).indexOf('sem_tema') >= 0; })) leg.push({ t: S.rotulo('tema', 'sem_tema'), cor: NEUTRA });
      leg.push({ t: u('sem_fonte'), cls: 'semfonte' });
      el('grade-leg').innerHTML = legenda(leg);
    } else if (estado.cor === 'governo') {
      var vistos = {};
      chaves('governo').forEach(function (g) { (vistos[corGov[g]] = vistos[corGov[g]] || []).push(S.rotulo('governo', g)); });
      el('grade-leg').innerHTML = legenda(Object.keys(vistos).map(function (c) { return { t: vistos[c].join(', '), cor: c }; }));
    } else {
      el('grade-leg').innerHTML = '<span>' + u('grade_leg_exec') + ':</span><span class="mli">' + u('menos') + [0.02, 0.25, 0.5, 0.75, 1].map(function (f) { return '<span class="mlsq" style="background:' + corEx(f * maxEx) + '"></span>'; }).join('') + u('mais') + '</span>' +
        legenda([{ t: u('zero'), cls: 'zero', cor: '#fff' }, { t: u('sem_fonte'), cls: 'semfonte' }, { t: u('virtual'), cls: 'virtual' }]);
    }

    el('grade').innerHTML = E.map(function (e) {
      var temas = (e.tema_lidera || []), ex = totExec(e), cab = '', cls = '', cor = null, val, corpo = '#fff';
      if (estado.cor === 'tema') {
        if (temas.length) { cor = temas.map(function (t) { return corTema[t] || NEUTRA; }); val = temas.map(function (t) { return S.rotulo('tema', t); }).join(' / '); }
        else { cls = 'semfonte'; val = u('sem_fonte'); }
      } else if (estado.cor === 'governo') { cor = [corGov[e.governo] || NEUTRA]; val = S.rotulo('governo', e.governo); }
      else if (virtual(e)) { cls = 'virtual'; val = u('virtual'); }
      else if (ex === null) { cls = 'semfonte'; val = u('sem_fonte'); }
      else { val = encontros(ex); if (ex > 0) cor = [corEx(ex)]; }

      if (cor) {
        corpo = mistura('#FFFFFF', cor[0], 0.1);
        cab = cor.length > 1
          ? 'background:linear-gradient(105deg,' + cor.map(function (c, i) { return c + ' ' + (100 * i / cor.length) + '%,' + c + ' ' + (100 * (i + 1) / cor.length) + '%'; }).join(',') + ');color:' + sobre(cor[0])
          : 'background:' + cor[0] + ';color:' + sobre(cor[0]);
      } else if (!cls) cab = 'background:#fff;border-bottom:1px solid var(--areia)';

      var d = ['<strong>ATL ' + esc(e.ano) + '</strong>' + (e.tema_edicao ? '<br>' + esc(txt(e.tema_edicao)) : ''),
        u('governo') + ': ' + esc(S.rotulo('governo', e.governo)),
        temas.length ? u('c_tema') + ': ' + temas.map(function (t) { return esc(S.rotulo('tema', t)) + ' (' + num(e.tema[t]) + ' / ' + num(e.n_trechos) + ')'; }).join('; ') : u('trechos') + ': ' + u('sem_fonte'),
        u('c_exec') + ': ' + (virtual(e) ? u('virtual') : ex === null ? u('sem_fonte') : num(e.executivo.acampamento) + ' ' + u('no_acamp') + ', ' + num(e.executivo.fora_atl) + ' ' + u('fora'))];
      if (e.participantes) d.push(esc(typeof e.participantes === 'number' ? num(e.participantes) : txt(e.participantes)) + ' ' + u('participantes'));
      var notas = e.notas || [];
      var lado = e.numero ? u('edicao_n', num(e.numero)) : u('sem_numero');
      var loc = virtual(e) ? u('virtual') : txt(e.local, 'local');
      return '<li><a class="ficha" href="' + linkEd(e.ano) + '" data-dica="' + esc(d.join('<br>')) + '" style="background-color:' + corpo + '">' +
        '<span class="f-ano ' + cls + '" style="' + cab + '">' + esc(e.ano) + '<span class="f-num"' + (cor && cor.length > 1 ? ' style="color:' + sobre(cor[cor.length - 1]) + '"' : '') + '>' + esc(lado) + '</span></span>' +
        '<span class="f-corpo"><span class="f-val">' + esc(val) + '</span><span class="f-loc">' + esc(loc) + '</span></span></a></li>';
    }).join('');
    S.dica(el('grade'));

    var ab = el('grade-tab').querySelector('details');
    el('grade-tab').innerHTML = S.verTabela(S.tabela({
      legenda: u('grade_t'), colunas: [u('edicao'), u('local'), u('governo'), u('c_tema'), { t: u('trechos'), num: true }, { t: u('s_acamp'), num: true }, { t: u('ex_c_fora'), num: true }],
      linhas: E.map(function (e) {
        var f = virtual(e) ? celFalta('virtual') : celFalta('sem_fonte');
        return [{ h: '<a href="' + linkEd(e.ano) + '">' + esc(e.ano) + '</a>' }, virtual(e) ? u('virtual') : txt(e.local, 'local'), S.rotulo('governo', e.governo),
          (e.tema_lidera || []).map(function (t) { return S.rotulo('tema', t); }).join(' / ') || celFalta('sem_fonte'), e.n_trechos ? num(e.n_trechos) : celFalta('sem_fonte'),
          e.executivo ? num(e.executivo.acampamento) : f, e.executivo ? num(e.executivo.fora_atl) : f];
      })
    }), ab && ab.open);
  }

  var comDoc = E.filter(function (e) { return e.tema; });
  var totTema = somar(E, 'tema'), totDest = somar(E, 'destinatario'), totEtapa = somar(E, 'etapa');

  function temas() {
    var ids = ordenar(chaves('tema').filter(function (t) { return totTema[t]; }), totTema), n = soma(totTema);
    el('temas-total-sub').textContent = u('n_total', num(n));
    barras('temas-barras', ids.map(function (t) { return { t: S.rotulo('tema', t), v: totTema[t], cor: t === 'sem_tema' ? NEUTRA : UNICA }; }), n);
    if (!estado.tema) estado.tema = ids[0];
    el('tema-sel').innerHTML = ids.map(function (t) { return '<option value="' + esc(t) + '"' + (t === estado.tema ? ' selected' : '') + '>' + esc(S.rotulo('tema', t)) + '</option>'; }).join('');
    umTema();
    el('temas-mat').innerHTML = calor({
      legenda: u('temas_mat'), canto: u('tema'),
      colunas: E.map(function (e) { return { t: e.ano, n: e.n_trechos, falta: e.tema ? null : 'semfonte' }; }),
      linhas: ids.map(function (t) { return { t: S.rotulo('tema', t), vals: E.map(function (e) { return e.tema ? e.tema[t] : 0; }) }; })
    });
    S.dica(el('temas-mat'));
  }
  function umTema() {
    var t = estado.tema, max = 0;
    /* a mesma escala para todos os temas, para poder compará-los ao trocar */
    comDoc.forEach(function (e) { Object.keys(e.tema).forEach(function (k) { max = Math.max(max, 100 * e.tema[k] / e.n_trechos); }); });
    colunas({
      id: 'g-tema', titulo: u('temas_ed') + ': ' + S.rotulo('tema', t), anos: E.map(function (e) { return e.ano; }), pct: true, max: Math.min(100, teto(max)), altura: 320,
      series: [{ nome: S.rotulo('tema', t), cor: UNICA, v: E.map(function (e) { return e.tema ? 100 * (e.tema[t] || 0) / e.n_trechos : null; }) }],
      marcas: E.map(function (e) { return e.tema ? null : 'sem_fonte'; }),
      extra: function (i) { var e = E[i]; return e.tema ? ' (' + num(e.tema[t] || 0) + ' / ' + num(e.n_trechos) + ')' : ''; },
      tabela: S.tabela({
        legenda: S.rotulo('tema', t), colunas: [u('edicao'), { t: S.rotulo('tema', t), num: true }, { t: 'n', num: true }, { t: '%', num: true }],
        linhas: E.map(function (e) { return e.tema ? [e.ano, num(e.tema[t] || 0), num(e.n_trechos), pct(e.tema[t] || 0, e.n_trechos)] : [e.ano, celFalta('sem_fonte'), '', '']; })
      })
    });
  }

  function govs() { return A.governos.slice().sort(function (a, b) { var c = chaves('governo'); return c.indexOf(a.id) - c.indexOf(b.id); }); }

  function destinatarios() {
    pills('dest-sel', [{ v: '', t: u('todos') }].concat(govs().map(function (g) { return { v: g.id, t: S.rotulo('governo', g.id) }; })), estado.gov, function (v) { estado.gov = v; destBarras(); });
    destBarras();
    var ids = ordenar(chaves('destinatario').filter(function (d) { return totDest[d]; }), totDest), G = govs();
    el('dest-mat').innerHTML = calor({
      legenda: u('dest_mat'), canto: u('destinatario'), emPct: true,
      colunas: G.map(function (g) { return { t: S.rotulo('governo', g.id), n: g.n_trechos }; }),
      linhas: ids.map(function (d) { return { t: S.rotulo('destinatario', d), vals: G.map(function (g) { return g.destinatario[d]; }) }; })
    });
    S.dica(el('dest-mat'));
  }
  function destBarras() {
    var g = govs().filter(function (x) { return x.id === estado.gov; })[0], v = g ? g.destinatario : totDest, n = g ? g.n_trechos : soma(totDest);
    var ids = ordenar(chaves('destinatario').filter(function (d) { return totDest[d]; }), totDest);
    el('dest-sub').textContent = g ? u(g.n_documentos === 1 ? 'n_gov1' : 'n_gov', S.rotulo('governo', g.id), num(g.n_trechos), num(g.n_documentos)) : u('n_total', num(n));
    barras('dest-barras', ids.map(function (d) { return { t: S.rotulo('destinatario', d), v: v[d] || 0, cor: RESTO[d] ? NEUTRA : UNICA }; }), n);
  }

  function etapas() {
    var et = chaves('etapa').filter(function (k) { return totEtapa[k]; }), n = soma(totEtapa), X = A.destinatario_x_etapa;
    el('etapas-sub').textContent = u('n_total', num(n));
    barras('etapas-barras', et.map(function (k) { return { t: S.rotulo('etapa', k), v: totEtapa[k], cor: RESTO[k] ? NEUTRA : UNICA }; }), n);
    el('etapas-mat').innerHTML = calor({
      legenda: u('etapas_mat'), canto: u('destinatario'), porLinha: true, colunas: et.map(function (k) { return { t: S.rotulo('etapa', k) }; }),
      linhas: ordenar(chaves('destinatario').filter(function (d) { return X[d]; }), totDest).map(function (d) { return { t: S.rotulo('destinatario', d), n: soma(X[d]), vals: et.map(function (k) { return X[d][k]; }) }; })
    });
    S.dica(el('etapas-mat'));
  }

  function tom() {
    var ids = chaves('tom'), G = govs(), k = -1;
    var cores = ids.map(function (t) { return RESTO[t] ? '#AEB8C3' : TONS[++k]; });
    var nomes = G.map(function (g) { return [S.rotulo('governo', g.id), num(g.n_documentos) + ' ' + u('doc') + ', n = ' + num(g.n_trechos)]; });
    grafico({
      id: 'g-tom', titulo: u('tom_gov'), altura: G.length * 50 + 40, legenda: ids.map(function (t, i) { return { t: S.rotulo('tom', t), cor: cores[i] }; }),
      tabela: S.tabela({
        legenda: u('tom_gov'), colunas: [u('governo'), { t: u('documentos'), num: true }, { t: 'n', num: true }].concat(ids.map(function (t) { return { t: S.rotulo('tom', t), num: true }; })),
        linhas: G.map(function (g) { return [S.rotulo('governo', g.id), num(g.n_documentos), num(g.n_trechos)].concat(ids.map(function (t) { var v = g.tom[t] || 0; return num(v) + ' (' + pct(v, g.n_trechos) + ')'; })); })
      }),
      config: {
        type: 'bar',
        data: { labels: nomes, datasets: ids.map(function (t, i) { return { label: S.rotulo('tom', t), data: G.map(function (g) { return 100 * (g.tom[t] || 0) / g.n_trechos; }), backgroundColor: cores[i], borderColor: '#fff', borderWidth: { right: 2 }, borderSkipped: false, maxBarThickness: 22 }; }) },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: semMov ? false : { duration: 350 }, interaction: { mode: 'index', axis: 'y', intersect: false },
          plugins: { legend: { display: false }, tooltip: dicaChart({ title: function (i) { return nomes[i[0].dataIndex].join(', '); }, label: function (i) { var g = G[i.dataIndex]; return ' ' + i.dataset.label + ': ' + num(i.raw, 0) + '% (' + num(g.tom[ids[i.datasetIndex]] || 0) + ')'; } }) },
          scales: {
            x: { stacked: true, max: 100, border: { display: false }, grid: { color: LINHA }, ticks: { color: CINZA, font: FONTE, maxTicksLimit: 5, callback: function (v) { return v + '%'; } } },
            y: { stacked: true, grid: { display: false }, border: { color: '#B5C1CE' }, ticks: { color: TINTA, font: FONTE } }
          }
        }
      }
    });
  }

  function programacao() {
    var P = E.filter(function (e) { return e.programacao; });
    if (!P.length) return;
    pills('prog-sel', [{ v: '', t: u('todas') }].concat(P.map(function (e) { return { v: e.ano, t: e.ano }; })), estado.prog, function (v) { estado.prog = v; progBarras(P); });
    progBarras(P);
    var pr = P.map(function (e) { return e.programacao; }), linhas = [];
    [['tipo_evento', 'prog_tipo'], ['finalidade', 'prog_fin']].forEach(function (d) {
      var tot = somar(pr, d[0]);
      linhas.push({ titulo: true, t: u(d[1]) });
      ordenar(chaves(d[0]).filter(function (k) { return tot[k]; }), tot).forEach(function (k) { linhas.push({ t: S.rotulo(d[0], k), vals: pr.map(function (x) { return x[d[0]][k]; }) }); });
    });
    el('prog-mat').innerHTML = calor({ legenda: u('prog_mat'), canto: '', colunas: P.map(function (e) { return { t: e.ano, n: e.programacao.n }; }), linhas: linhas });
    S.dica(el('prog-mat'));
  }
  function progBarras(P) {
    var todos = P.map(function (e) { return e.programacao; }), sel = estado.prog ? P.filter(function (e) { return String(e.ano) === String(estado.prog); }).map(function (e) { return e.programacao; }) : todos;
    var n = sel.reduce(function (s, x) { return s + x.n; }, 0);
    document.querySelectorAll('.prog-sub').forEach(function (x) { x.textContent = (estado.prog || P[0].ano + '–' + P[P.length - 1].ano) + ': ' + u('n_ativ', num(n)); });
    [['tipo_evento', 'prog-tipo'], ['finalidade', 'prog-fin']].forEach(function (d) {
      var tot = somar(todos, d[0]), v = somar(sel, d[0]);
      barras(d[1], ordenar(chaves(d[0]).filter(function (k) { return tot[k]; }), tot).map(function (k) { return { t: S.rotulo(d[0], k), v: v[k] || 0, cor: RESTO[k] ? NEUTRA : UNICA }; }), n);
    });
  }

  function periodo(id) { return String(id).split('_'); }

  function executivo() {
    var r = A.executivo_razao, p = A.executivo_periodos.filter(function (x) { return x.id === r.periodo; })[0], q = periodo(r.periodo);
    function cartao(cls, t, v, d) { return '<div class="card ' + cls + '"><span class="clbl">' + esc(t) + '</span><span class="cnum">' + esc(v) + '</span><span class="cdet">' + esc(d) + '</span></div>'; }
    var det = u('ex_periodo', q[0], q[1]);
    el('exec-cartoes').innerHTML = cartao('rev', u('ex_c_acamp'), num(p.acampamento), det) + cartao('atl', u('ex_c_fora'), num(p.fora_atl), det) + cartao('comum', u('ex_c_ctrl'), num(p.fora_controle), det) +
      cartao('', u('ex_c_razao'), u('vezes', num(r.valor, 1)), u('ex_razao', num(r.ic_inf, 1), num(r.ic_sup, 1), q.join('–')));

    var ini = E.findIndex(function (e) { return e.executivo; }), L = E.slice(ini);
    var marcas = L.map(function (e) { return virtual(e) ? 'virtual' : e.executivo ? null : 'sem_fonte'; });
    var anos = L.map(function (e) { return e.ano; }), obs = ini > 0 ? u('sem_antes', E[0].ano, E[ini - 1].ano) : '';
    function serie(k) { return L.map(function (e) { return e.executivo ? e.executivo[k] : null; }); }
    function linhas(ks) { return L.map(function (e, i) { return [e.ano].concat(ks.map(function (k) { return e.executivo ? num(e.executivo[k]) : celFalta(marcas[i]); })); }); }
    colunas({
      id: 'g-acamp', titulo: u('ex_acamp'), anos: anos, marcas: marcas, obs: obs, series: [{ nome: u('s_acamp'), cor: ACAMP, v: serie('acampamento') }],
      tabela: S.tabela({ legenda: u('ex_acamp'), colunas: [u('edicao'), { t: u('encontros'), num: true }], linhas: linhas(['acampamento']) })
    });
    colunas({
      id: 'g-fora', titulo: u('ex_fora'), anos: anos, marcas: marcas, obs: obs, series: [{ nome: u('s_atl'), cor: ATLC, v: serie('fora_atl') }, { nome: u('s_ctrl'), cor: CTRL, v: serie('fora_controle') }],
      tabela: S.tabela({ legenda: u('ex_fora'), colunas: [u('edicao'), { t: u('s_atl'), num: true }, { t: u('s_ctrl'), num: true }, { t: u('dias_atl'), num: true }, { t: u('dias_ctrl'), num: true }], linhas: linhas(['fora_atl', 'fora_controle', 'dias_atl', 'dias_controle']) })
    });

    var Q = A.executivo_quem, gs = [['fora_atl', 'q_atl', ATLC], ['fora_controle', 'q_ctrl', CTRL], ['acampamento', 'q_acamp', ACAMP]].filter(function (g) { return Q[g[0]]; }), cs = ['org', 'povo', 'nao_diz'];
    var nm = gs.map(function (g) { return u(g[1]) + ' (n = ' + num(Q[g[0]].n) + ')'; });
    grafico({
      id: 'g-quem', titulo: S.t('executivo_quem_t'), altura: 290, legenda: gs.map(function (g, i) { return { t: nm[i], cor: g[2] }; }),
      tabela: S.tabela({ legenda: S.t('executivo_quem_t'), colunas: [u('q_registro')].concat(nm.map(function (t) { return { t: t, num: true }; })), linhas: cs.map(function (c) { return [u(c)].concat(gs.map(function (g) { var x = Q[g[0]]; return num(x[c]) + ' (' + pct(x[c], x.n) + ')'; })); }) }),
      config: {
        type: 'bar', data: { labels: cs.map(function (c) { var t = u(c); return t.length > 16 ? quebrar(t, 16) : t; }), datasets: gs.map(function (g, i) { return { label: nm[i], data: cs.map(function (c) { return 100 * Q[g[0]][c] / Q[g[0]].n; }), backgroundColor: g[2], borderRadius: 4, maxBarThickness: 20, categoryPercentage: 0.75, barPercentage: 0.88 }; }) },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: semMov ? false : { duration: 350 }, interaction: { mode: 'index', axis: 'y', intersect: false },
          plugins: { legend: { display: false }, tooltip: dicaChart({ title: function (i) { return u(cs[i[0].dataIndex]); }, label: function (i) { return ' ' + i.dataset.label + ': ' + num(i.raw, 0) + '% (' + num(Q[gs[i.datasetIndex][0]][cs[i.dataIndex]]) + ')'; } }) },
          scales: {
            x: { min: 0, max: 100, border: { display: false }, grid: { color: LINHA }, ticks: { color: CINZA, font: FONTE, maxTicksLimit: 5, callback: function (v) { return v + '%'; } } },
            y: { grid: { display: false }, border: { color: '#B5C1CE' }, ticks: { color: TINTA, font: FONTE } }
          }
        }
      }
    });
  }
  function quebrar(t, n) {
    var l = [''];
    t.split(' ').forEach(function (p) { var i = l.length - 1; if (l[i] && (l[i] + ' ' + p).length > n) l.push(p); else l[i] = (l[i] + ' ' + p).trim(); });
    return l;
  }

  function congresso() {
    var T = A.congresso_total, max = 0;
    document.querySelectorAll('.cg-sub').forEach(function (x) { x.textContent = u('cg_sub', num(T.edicoes)); });
    var mT = Math.max(T.interlocucao_atl, T.interlocucao_controle, T.deliberacao_atl, T.deliberacao_controle);
    [['interlocucao', 'cg-int-tot'], ['deliberacao', 'cg-del-tot']].forEach(function (d) {
      barras(d[1], [{ t: u('s_atl'), v: T[d[0] + '_atl'], cor: ATLC }, { t: u('s_controle'), v: T[d[0] + '_controle'], cor: CTRL }], null, mT);
    });
    E.forEach(function (e) { if (e.congresso) Object.keys(e.congresso).forEach(function (k) { max = Math.max(max, e.congresso[k] || 0); }); });
    var marcas = E.map(function (e) { return virtual(e) ? 'virtual' : e.congresso ? null : 'sem_fonte'; });
    [['interlocucao', 'g-cg-int', 'cg_int_ed'], ['deliberacao', 'g-cg-del', 'cg_del_ed']].forEach(function (d) {
      function v(e, s) { return e.congresso && !virtual(e) ? e.congresso[d[0] + s] : null; }
      colunas({
        id: d[1], titulo: u(d[2]), anos: E.map(function (e) { return e.ano; }), marcas: marcas, max: teto(max),
        series: [{ nome: u('s_atl'), cor: ATLC, v: E.map(function (e) { return v(e, '_atl'); }) }, { nome: u('s_controle'), cor: CTRL, v: E.map(function (e) { return v(e, '_controle'); }) }],
        tabela: S.tabela({ legenda: u(d[2]), colunas: [u('edicao'), { t: u('s_atl'), num: true }, { t: u('s_controle'), num: true }], linhas: E.map(function (e, i) { return marcas[i] ? [e.ano, celFalta(marcas[i]), celFalta(marcas[i])] : [e.ano, num(v(e, '_atl')), num(v(e, '_controle'))]; }) })
      });
    });
  }

  function mensagens() {
    var M = A.mensagens;
    colunas({
      id: 'g-msg', titulo: u('msg_g'), anos: M.map(function (m) { return m.ano; }), altura: 280, max: teto(Math.max.apply(null, M.map(function (m) { return m.por_mil; }))),
      series: [{ nome: u('por_mil'), cor: UNICA, v: M.map(function (m) { return m.por_mil; }) }],
      extra: function (i) { return ' (' + num(M[i].n_indigena) + ' / ' + num(M[i].n_paragrafos) + ')'; },
      tabela: S.tabela({
        legenda: u('msg_g'), colunas: [u('ano'), u('governo'), { t: u('par_ind'), num: true }, { t: u('par_tot'), num: true }, { t: u('por_mil'), num: true }],
        linhas: M.map(function (m) { return [m.ano, S.rotulo('governo', m.governo), num(m.n_indigena), num(m.n_paragrafos), num(m.por_mil, 1)]; })
      })
    });
  }

  function orcamento() {
    var O = A.orcamento;
    [['g-orc', 'orc_g', 'proposta', 'pago', 500], ['g-orc-terra', 'orc_terra', 'proposta_terra', 'pago_terra', 50]].forEach(function (d) {
      var maior = Math.max.apply(null, O.map(function (o) { return Math.max(o[d[2]], o.parcial ? 0 : o[d[3]]); }));
      colunas({
        id: d[0], titulo: u(d[1]), anos: O.map(function (o) { return o.ano; }), altura: 300, max: Math.ceil(maior * 1.02 / d[4]) * d[4], eixo: u('milhoes'),
        series: [{ nome: u('proposta'), cor: PAL[3], v: O.map(function (o) { return o[d[2]]; }) }, { nome: u('pago'), cor: PAL[4], v: O.map(function (o) { return o.parcial ? null : o[d[3]]; }) }],
        tabela: S.tabela({
          legenda: u(d[1]), colunas: [u('ano'), u('gov_proposta'), { t: u('proposta'), num: true }, { t: u('pago'), num: true }],
          linhas: O.map(function (o) { return [o.ano, S.rotulo('governo', o.governo_proposta), num(o[d[2]]), num(o[d[3]]) + (o.parcial ? ' (' + u('parcial') + ')' : '')]; })
        })
      });
    });
  }

  function comparacao() {
    var C = A.comparacao_temas, cols = ['atl', 'mensagem', 'orcamento'], max = 0;
    C.temas.forEach(function (t) { cols.forEach(function (k) { max = Math.max(max, t[k] || 0); }); });
    el('comp-sub').textContent = u('comp_sub', num(C.n_atl), num(C.n_mensagem), num(C.total_orcamento / 1000, 1));
    el('comp').innerHTML = '<div class="rolagem" tabindex="0" role="region" aria-label="' + esc(u('comp')) + '"><table class="tb calor"><caption class="so-leitor">' + esc(u('comp')) + '</caption><thead><tr><th scope="col">' + u('tema') + '</th>' +
      cols.map(function (k) { return '<th scope="col">' + esc(u('comp_' + k)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      C.temas.map(function (t) {
        var nome = S.rotulo((A.rotulos.tema_executivo || {})[t.tema] ? 'tema_executivo' : 'tema', t.tema);
        return '<tr><th scope="row">' + esc(nome) + '</th>' + cols.map(function (k) {
          var v = t[k];
          if (v === null) return '<td class="zero"><span aria-hidden="true">–</span><span class="so-leitor">' + u('nao_usada') + '</span></td>';
          return v ? '<td style="background:' + mistura('#FFFFFF', '#7D9DCB', 0.08 + 0.92 * v / max) + '">' + (v < 0.05 ? '&lt; ' + num(0.1, 1) : num(v, 1)) + '%</td>' : '<td class="zero">0</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  function ordemDesf() {
    var pl = A.normas.placar, c = chaves('desfecho').filter(function (k) { return k in pl; });
    Object.keys(pl).forEach(function (k) { if (c.indexOf(k) < 0) c.push(k); });
    return c;
  }
  function normas() {
    var pl = A.normas.placar, n = A.normas.total_combatidas;
    el('placar-sub').textContent = u('placar_sub', num(n));
    barras('placar', ordemDesf().map(function (k) { return { t: S.rotulo('desfecho', k), v: pl[k], cor: UNICA }; }), n);
    pills('normas-sel', [{ v: '', t: u('todas') + ' (' + num(A.normas.lista.length) + ')' }].concat(ordemDesf().map(function (k) { return { v: k, t: S.rotulo('desfecho', k) + ' (' + num(pl[k]) + ')' }; })), estado.desf, function (v) { estado.desf = v; listaNormas(); });
    listaNormas();
  }
  function listaNormas() {
    el('normas-ul').innerHTML = A.normas.lista.filter(function (x) { return !estado.desf || x.grupo === estado.desf; }).map(function (x) {
      var l = S.url(x.url);
      return '<li><div><p class="n-nome">' + esc(txt(x.nome)) + '</p><p class="n-em">' + esc(lado(x, 'resumo')) + '</p>' + (x.ementa ? '<details class="mais"><summary>' + u('ementa') + '</summary><p class="n-em" lang="pt-BR">' + esc(txt(x.ementa)) + '</p></details>' : '') + '</div><div class="n-lado"><span class="etq">' + esc(S.rotulo('desfecho', x.grupo)) + '</span><br>' +
        u('citada') + ': ' + (x.anos || []).map(function (a) { return '<a href="' + linkEd(a) + '">' + esc(a) + '</a>'; }).join(', ') +
        (l ? '<br><a href="' + l + '" target="_blank" rel="noopener" aria-label="' + esc(u('abrir_norma') + ': ' + txt(x.nome) + ' (' + u('nova_aba') + ')') + '">' + u('abrir_norma') + '</a>' : '') + '</div></li>';
    }).join('');
    el('normas-rol').scrollTop = 0;
  }

  /* achados do topo, escolhidos pelo pesquisador; os números saem dos dados */
  function achados() {
    var T = (window.ATL_REGISTROS || {}).trechos || [], n = T.length, C = A.congresso_total, r = A.executivo_razao;
    var p = A.executivo_periodos.filter(function (x) { return x.id === r.periodo; })[0], q = periodo(r.periodo);
    var terra = T.filter(function (t) { return t.tema === 'terra_territorio'; }).length, exec = T.filter(function (t) { return t.destinatario === 'executivo_federal'; }).length;
    var lidera = E.filter(function (e) { return e.tema_lidera.indexOf('terra_territorio') >= 0; }), so = lidera.filter(function (e) { return e.tema_lidera.length === 1; }).length;
    el('achados-lista').innerHTML = [
      ['temas', pct(terra, n), u('ac1_t'), u('ac1', num(terra), num(n), so, E.length, lidera.length - so), ''],
      ['destinatarios', pct(exec, n), u('ac2_t'), u('ac2', num(exec), num(n)), ''],
      ['executivo', u('vezes', num(r.valor, 1)), u('ac3_t'), u('ac3', num(p.fora_atl), num(p.fora_controle), q[0], q[1], num(r.ic_inf, 1), num(r.ic_sup, 1)), u('ac3_r')],
      ['congresso', u('ac4_n', C.interlocucao_atl, C.interlocucao_controle), u('ac4_t'), u('ac4', C.interlocucao_atl, C.interlocucao_controle, C.deliberacao_atl, C.deliberacao_controle), u('ac4_r', C.edicoes)]
    ].map(function (d) {
      return '<li class="achado"><span class="cnum">' + esc(d[1]) + '</span><h3>' + esc(d[2]) + '</h3><p>' + esc(d[3]) + '</p>' + (d[4] ? '<p class="ressalva">' + esc(d[4]) + '</p>' : '') + '<a href="#' + d[0] + '">' + u('ac_ver_' + d[0]) + '</a></li>';
    }).join('');
  }

  /* tabelas em CSV, gravadas por scripts/site/gerar_dados.py */
  function baixar() {
    var R = window.ATL_REGISTROS || {}, n = function (k) { return num((R[k] || []).length); };
    el('baixar-lista').innerHTML = [['edicoes', E.length], ['trechos', n('trechos')], ['atividades', n('atividades')], ['encontros', n('encontros')], ['congresso', n('congresso')], ['normas', A.normas.lista.length]].map(function (d) {
      return '<li><a href="dados/csv/' + d[0] + '.csv" download="atl_' + d[0] + '.csv">' + u('bx_' + d[0]) + '<small>CSV, ' + u('bx_linhas', d[1]) + '</small></a></li>';
    }).join('');
  }

  function validacao() {
    el('kappa').innerHTML = S.tabela({
      legenda: u('kappa_leg'), colunas: [u('variavel'), u('banco'), { t: u('casos'), num: true }, { t: u('kappa'), num: true }, { t: u('ic'), num: true }],
      linhas: A.validacao.map(function (v) { return [txt(v.variavel), txt(v.banco_nome || v.banco), num(v.n), num(v.kappa, 2), v.ic_inf === null || v.ic_inf === undefined ? '' : num(v.ic_inf, 2) + ' ' + u('a') + ' ' + num(v.ic_sup, 2)]; })
    });
  }

  /* ── Explorador de trechos ─────────────────────────────────────────────── */
  var POR_PAG = 15, TR = (R.trechos || []).map(function (t) {
    var limpo = String(t.texto || '').normalize('NFC');
    return { d: t, texto: limpo, busca: S.dobrar(limpo) };
  });
  var DOCS = {};
  E.forEach(function (e) { (e.documentos || []).forEach(function (d) { DOCS[d.id] = d; }); });
  var CAMPOS = ['ano', 'tema', 'destinatario', 'etapa', 'tom'];

  function filtrosTrechos() {
    var usados = {};
    CAMPOS.forEach(function (c) { usados[c] = {}; });
    TR.forEach(function (t) {
      CAMPOS.forEach(function (c) { usados[c][t.d[c]] = 1; });
      (t.d.temas || []).forEach(function (x) { usados.tema[x] = 1; });
    });
    CAMPOS.forEach(function (c) {
      var s = el('f-' + c), v = s.value, ids = c === 'ano' ? Object.keys(usados.ano) : chaves(c).filter(function (k) { return usados[c][k]; });
      s.innerHTML = '<option value="">' + u(c === 'etapa' || c === 'ano' ? 'todas' : 'todos') + '</option>' + ids.map(function (k) { return '<option value="' + esc(k) + '">' + esc(c === 'ano' ? k : S.rotulo(c, k)) + '</option>'; }).join('');
      s.value = v;
    });
    el('f-q').placeholder = u('buscar_ex');
    listar();
  }
  function realce(t, q) {
    if (!q || t.busca.length !== t.texto.length) return esc(t.texto);
    var h = '', i = 0, k;
    while ((k = t.busca.indexOf(q, i)) >= 0) { h += esc(t.texto.slice(i, k)) + '<mark>' + esc(t.texto.slice(k, k + q.length)) + '</mark>'; i = k + q.length; }
    return h + esc(t.texto.slice(i));
  }
  function listar() {
    var q = S.dobrar(el('f-q').value.trim()), f = {};
    CAMPOS.forEach(function (c) { f[c] = el('f-' + c).value; });
    var res = TR.filter(function (t) {
      var d = t.d;
      return (!f.ano || String(d.ano) === f.ano) && (!f.tema || d.tema === f.tema || (d.temas || []).indexOf(f.tema) >= 0) && (!f.destinatario || d.destinatario === f.destinatario) &&
        (!f.etapa || d.etapa === f.etapa) && (!f.tom || d.tom === f.tom) && (!q || t.busca.indexOf(q) >= 0);
    });
    var pags = Math.max(1, Math.ceil(res.length / POR_PAG));
    estado.pag = Math.min(Math.max(1, estado.pag), pags);
    el('t-conta').textContent = u('achados', num(res.length), num(TR.length));
    el('t-limpar').disabled = !q && CAMPOS.every(function (c) { return !f[c]; });
    el('t-lista').innerHTML = res.length ? res.slice((estado.pag - 1) * POR_PAG, estado.pag * POR_PAG).map(function (t) {
      var d = t.d, doc = DOCS[d.doc], l = doc && S.url(doc.url), outros = (d.temas || []).filter(function (x) { return x !== d.tema; });
      return '<li class="trecho"><p class="t-cab"><a href="' + linkEd(d.ano) + '" aria-label="' + esc(u('ver_edicao') + ' ' + d.ano) + '">' + esc(d.ano) + '</a> · ' + esc(doc ? txt(doc.titulo) : d.doc) +
        (l ? ' · <a href="' + l + '" target="_blank" rel="noopener">' + u('ver_doc') + '</a>' : '') + '</p><p class="t-txt" lang="pt-BR">' + realce(t, q) + '</p><p class="t-etq">' +
        '<span class="etq princ" title="' + u('t_princ') + '">' + esc(S.rotulo('tema', d.tema)) + '</span>' + outros.map(function (x) { return '<span class="etq">' + esc(S.rotulo('tema', x)) + '</span>'; }).join('') +
        [['destinatario', d.destinatario], ['etapa', d.etapa], ['tom', d.tom]].map(function (x) { return '<span class="etq" style="background:#fff">' + u(x[0]) + ': ' + esc(S.rotulo(x[0], x[1])) + '</span>'; }).join('') + '</p></li>';
    }).join('') : '<li class="trecho">' + u('nada') + '</li>';
    paginar('t-pag', estado.pag, pags);
  }
  function paginar(id, pag, pags) {
    el(id).innerHTML = pags > 1 ? '<button type="button" class="botao" data-p="-1"' + (pag === 1 ? ' disabled' : '') + '>' + u('anterior') + '</button><span>' + u('pagina', num(pag), num(pags)) + '</span><button type="button" class="botao" data-p="1"' + (pag === pags ? ' disabled' : '') + '>' + u('proxima') + '</button>' : '';
  }
  /* liga busca, filtros, limpar e páginas de um explorador; "pag" é o nome da página atual em "estado" */
  function ligarExplorador(d) {
    var relogio, form = el(d.form), q = el(d.q), pg = el(d.pagina);
    function voltar() { estado[d.pag] = 1; d.listar(); }
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') voltar(); });
    q.addEventListener('input', function () { clearTimeout(relogio); relogio = setTimeout(voltar, 150); });
    el(d.limpar).addEventListener('click', function () { form.reset(); voltar(); q.focus(); });
    pg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]'); if (!b) return;
      estado[d.pag] += +b.getAttribute('data-p'); d.listar();
      el(d.conta).scrollIntoView({ block: 'center', behavior: semMov ? 'auto' : 'smooth' });
      var alvo = pg.querySelector('[data-p="' + b.getAttribute('data-p') + '"]:not(:disabled)') || pg.querySelector('button:not(:disabled)');
      if (alvo) alvo.focus({ preventScroll: true });
    });
  }

  /* ── Explorador de encontros ───────────────────────────────────────────── */
  function campoTexto(s) { s = String(s || '').normalize('NFC'); return { texto: s, busca: S.dobrar(s) }; }
  var EN = (R.encontros || []).map(function (d) {
    return { d: d, assunto: campoTexto(d.assunto), pauta: campoTexto(d.pauta), orgao: campoTexto(d.orgao), orgaos: String(d.orgao || '').split('; ') };
  });
  var CAMPOS_E = ['ano', 'semana', 'local', 'quem', 'orgao', 'tema'];
  function rotTema(k) { return S.rotulo((A.rotulos.tema || {})[k] ? 'tema' : 'tema_executivo', k); }
  function rotEnc(c, k) {
    if (c === 'semana') return u(k === 'atl' ? 's_atl' : 's_ctrl');
    if (c === 'local') return u(k === 'acampamento' ? 's_acamp' : 'e_fora');
    if (c === 'quem') return u(k);
    if (c === 'tema') return k === '-' ? u('e_sem_tema') : rotTema(k);
    return k;
  }
  function valoresEnc(t, c) {
    var d = t.d;
    return c === 'orgao' ? t.orgaos : c === 'quem' ? d.quem : c === 'tema' ? (d.tema ? d.temas : ['-']) : [String(d[c])];
  }

  function filtrosEncontros() {
    var ordem = { semana: ['atl', 'controle'], local: ['acampamento', 'fora'], quem: ['org', 'povo', 'nao_diz'], tema: chaves('tema').concat(chaves('tema_executivo'), '-') };
    CAMPOS_E.forEach(function (c) {
      var usados = {}, s = el('e-' + c), v = s.value;
      EN.forEach(function (t) { valoresEnc(t, c).forEach(function (k) { usados[k] = 1; }); });
      var ids = ordem[c] ? ordem[c].filter(function (k) { return usados[k]; }) : Object.keys(usados).sort(function (a, b) { return a.localeCompare(b, 'pt'); });
      s.innerHTML = '<option value="">' + u(c === 'ano' || c === 'semana' ? 'todas' : 'todos') + '</option>' + ids.map(function (k) { return '<option value="' + esc(k) + '">' + esc(rotEnc(c, k)) + '</option>'; }).join('');
      s.value = v;
    });
    el('e-q').placeholder = u('e_buscar_ex');
    listarEncontros();
  }
  function listarEncontros() {
    var q = S.dobrar(el('e-q').value.trim()), f = {};
    CAMPOS_E.forEach(function (c) { f[c] = el('e-' + c).value; });
    var res = EN.filter(function (t) {
      return CAMPOS_E.every(function (c) { return !f[c] || valoresEnc(t, c).indexOf(f[c]) >= 0; }) &&
        (!q || [t.assunto, t.pauta, t.orgao].some(function (x) { return x.busca.indexOf(q) >= 0; }));
    });
    var pags = Math.max(1, Math.ceil(res.length / POR_PAG));
    estado.pagEnc = Math.min(Math.max(1, estado.pagEnc), pags);
    el('e-conta').textContent = u('e_achados', num(res.length), num(EN.length));
    el('e-limpar').disabled = !q && CAMPOS_E.every(function (c) { return !f[c]; });
    function ponto(cor) { return '<span class="ponto" style="background:' + cor + '"></span>'; }
    el('e-lista').innerHTML = res.length ? res.slice((estado.pagEnc - 1) * POR_PAG, estado.pagEnc * POR_PAG).map(function (t) {
      var d = t.d, outros = d.temas.filter(function (k) { return k !== d.tema; });
      return '<li class="trecho"><p class="t-cab"><a href="' + linkEd(d.ano) + '" aria-label="' + esc(u('ver_edicao') + ' ' + d.ano) + '">' + esc(d.ano) + '</a> · ' + esc(S.data(d.data)) + ' · <span lang="pt-BR">' + realce(t.orgao, q) + '</span></p>' +
        '<p class="t-txt" lang="pt-BR">' + realce(t.assunto, q) + '</p>' + (d.pauta ? '<p class="t-pauta">' + u('e_pauta') + ': <span lang="pt-BR">' + realce(t.pauta, q) + '</span></p>' : '') + '<p class="t-etq">' +
        (d.tema ? '<span class="etq princ" title="' + u('t_princ') + '">' + esc(rotTema(d.tema)) + '</span>' : '<span class="etq">' + u('e_sem_tema') + '</span>') +
        outros.map(function (k) { return '<span class="etq">' + esc(rotTema(k)) + '</span>'; }).join('') +
        '<span class="etq" style="background:#fff">' + ponto(d.semana === 'atl' ? ATLC : CTRL) + rotEnc('semana', d.semana) + '</span>' +
        '<span class="etq" style="background:#fff">' + (d.local === 'acampamento' ? ponto(ACAMP) : '') + rotEnc('local', d.local) + '</span>' +
        '<span class="etq" style="background:#fff">' + u('q_registro') + ': ' + d.quem.map(u).join(', ') + '</span></p></li>';
    }).join('') : '<li class="trecho">' + u('e_nada') + '</li>';
    paginar('e-pag', estado.pagEnc, pags);
  }

  /* ── Início ────────────────────────────────────────────────────────────── */
  S.aoTrocarIdioma(rotulosFixos);
  if (!A) {
    S.aoTrocarIdioma(function () { el('erro-dados').innerHTML = '<p class="nota">' + u('erro') + '</p>'; });
  } else {
    ligarExplorador({ form: 'filtros', q: 'f-q', limpar: 't-limpar', conta: 't-conta', pagina: 't-pag', pag: 'pag', listar: listar });
    ligarExplorador({ form: 'e-filtros', q: 'e-q', limpar: 'e-limpar', conta: 'e-conta', pagina: 'e-pag', pag: 'pagEnc', listar: listarEncontros });
    el('tema-sel').addEventListener('change', function () { estado.tema = this.value; umTema(); });
    /* cada seção é registrada à parte: um problema em uma não impede as outras */
    [geral, grade, temas, destinatarios, etapas, tom, programacao, executivo, congresso, mensagens, orcamento, comparacao, normas, validacao, baixar, achados, filtrosTrechos, filtrosEncontros].forEach(S.aoTrocarIdioma);
    if (estreita.addEventListener) estreita.addEventListener('change', function () { if (window.aoChart) window.aoChart(); });
    window.aoChart = function () { [umTema, tom, executivo, congresso, mensagens, orcamento].forEach(function (f) { f(); }); };
    if (window.chartEstado === 'espera') setTimeout(function () { if (window.chartEstado === 'espera') { window.chartEstado = 'falha'; window.aoChart(); } }, 8000);
  }
  S.iniciar();
  /* o conteúdo cresce depois da carga: volta à seção pedida no endereço */
  if (A && location.hash.length > 1) { var alvo = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (alvo) setTimeout(function () { alvo.scrollIntoView({ behavior: 'auto' }); }, 60); }
})();
