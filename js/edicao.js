/* Página da edição: edicao.html?ano=AAAA&aba=documentos|programacao|executivo|congresso
   Lê window.ATL, window.ATL_REGISTROS, window.TEXTOS e window.Site. Nenhum número é escrito aqui:
   tudo sai dos dados. Todo texto vindo dos dados passa por esc(). */
(function () {
  'use strict';

  var ABAS = ['documentos', 'programacao', 'executivo', 'congresso'];
  var PERFIL = ['tema', 'destinatario', 'etapa', 'tom'];
  var POR_PAGINA = 20;
  var LINHAS_TABELA = 25;

  var UI = {
    pt: {
      titulo: 'Acampamento Terra Livre {ano}', titulo_mob: 'Mobilização nacional de {ano}', sel_ano: 'Edição',
      anterior: 'Edição anterior', proxima: 'Próxima edição', nav: 'Navegação entre edições',
      ficha: 'Ficha da edição', edicao: 'Edição', tema_ed: 'Tema da edição', datas: 'Datas', local: 'Local', governo: 'Governo',
      modalidade: 'Modalidade', presencial: 'presencial', virtual: 'virtual',
      participantes: 'Participantes declarados', povos: 'Povos declarados', notas: 'Notas',
      declarado: 'Participantes e povos são os números divulgados pela organização ou pela imprensa, sem verificação da pesquisa.',
      sem_numero: 'numeração não confirmada', sem_info: 'sem informação', sem_fonte: 'sem fonte',
      abas: 'Dados da edição', documentos: 'Documentos', programacao: 'Programação', executivo: 'Executivo', congresso: 'Congresso',
      docs_t: 'Documentos do ATL nesta edição', sem_link: 'sem link público', abre: 'abre em nova aba',
      perfil_t: 'Perfil dos trechos', perfil_sub: 'Trechos dos documentos desta edição, contados uma vez em cada quadro. A barra mostra a parte do total; o número é a contagem de trechos.',
      perfil_n: 'n = {n} trechos', tema_filtro: 'Tema, principal ou secundário', perfil_poucos: 'Esta edição tem {t} trechos. Quanto menor esse total, mais um único trecho muda o tamanho e a ordem das barras.',
      perfil_zero: 'Categorias que não aparecem aqui não têm trecho nesta edição.',
      g_tema: 'Tema principal', g_destinatario: 'A quem se dirige', g_etapa: 'Etapa da política', g_tom: 'Tom',
      trechos_t: 'Trechos dos documentos', buscar: 'Buscar', buscar_trecho: 'Palavra no trecho ou no documento',
      buscar_prog: 'Título, tenda, tipo ou finalidade', buscar_exec: 'Órgão', documento: 'Documento',
      todos: 'Todos', todas: 'Todas', limpar: 'Limpar filtros', achados: '{n} de {t} trechos', achadas: '{n} de {t} atividades',
      nada: 'Nenhum registro com esses filtros.', mais: 'Mostrar mais {n}', tudo: 'Mostrar todas as {n} linhas',
      outros_temas: 'Outros temas',
      prog_t: 'Atividades previstas, por dia', prog_sub: '{n} atividades na programação divulgada.',
      hora: 'Hora', atividade: 'Atividade', tenda: 'Tenda', tipo: 'Tipo', finalidade: 'Finalidade', sem_data: 'Sem data',
      tipos_t: 'Tipo de atividade', fins_t: 'Finalidade',
      exec_t: 'Encontros de autoridades federais com o movimento indígena',
      acampamento: 'No acampamento', fora_atl: 'Fora dele, semana do ATL', fora_controle: 'Fora dele, semana comum',
      dias: '{n} dias úteis', dias1: '{n} dia útil',
      zero_exec: 'O zero significa que as agendas cobrem o período e nenhum encontro desse tipo foi encontrado. Não prova que nenhum tenha acontecido.',
      enc_t: 'Encontros por data e órgão', enc_sub: 'Só o órgão é mostrado, sem nomes de pessoas. Linhas iguais no mesmo dia foram somadas.',
      semana_atl: 'Semana do ATL', semana_controle: 'Semana comum', periodo_controle: 'Controle (período próximo)',
      data: 'Data', orgao: 'Órgão', onde: 'Onde', encontros: 'Encontros', no_acamp: 'no acampamento', fora: 'fora do acampamento',
      nenhum_enc: 'Nenhum encontro encontrado nesta semana.',
      cong_t: 'Atividades da Câmara e do Senado', interlocucao: 'Interlocução', deliberacao: 'Deliberação',
      relacao: 'Relação', eventos_t: 'Eventos, um a um', nenhum_ev: 'Nenhum evento encontrado neste período.',
      zero_cong: 'O zero significa que a fonte cobre o ano e nenhum evento foi encontrado.',
      cancelado: 'cancelado ou não realizado', ver_fonte: 'Ver na fonte', evento: 'Evento', casa: 'Casa', link: 'Link',
      invalido_t: 'Edição não encontrada', invalido: 'Não há edição de {ano} nos dados. Escolha uma das edições abaixo.',
      sem_ano_t: 'Escolha uma edição', sem_ano: 'O endereço não traz um ano. Escolha uma das edições abaixo.',
      sem_dados_t: 'Dados não carregados', sem_dados: 'Não foi possível carregar os dados. Verifique se a pasta "dados" está ao lado desta página.',
      ordinal: '{n}ª', edicoes: 'Edições', dia_todo: 'dia todo',
      semana_def: 'A semana do ATL começa três dias antes da edição e termina três dias depois. Por isso há registros fora das datas da ficha.',
      semana_metod: 'Ver a metodologia', original: '',
      volta: 'Voltar à visão geral', hlbl: 'Dados por edição', menu: 'Menu principal',
      m_sobre: 'Sobre', m_geral: 'Visão geral', m_pede: 'O que o ATL pede', m_contexto: 'Contexto', m_trechos: 'Trechos', m_metod: 'Metodologia', m_equipe: 'Equipe'
    },
    en: {
      titulo: 'Free Land Camp (ATL) {ano}', titulo_mob: 'National mobilization of {ano}', sel_ano: 'Edition',
      anterior: 'Previous edition', proxima: 'Next edition', nav: 'Navigation between editions',
      ficha: 'Edition summary', edicao: 'Edition', tema_ed: 'Theme of the edition', datas: 'Dates', local: 'Place', governo: 'Government',
      modalidade: 'Format', presencial: 'in person', virtual: 'online',
      participantes: 'Reported participants', povos: 'Reported peoples', notas: 'Notes',
      declarado: 'Participants and peoples are the figures released by the organizers or the press, not verified by this research.',
      sem_numero: 'numbering not confirmed', sem_info: 'no information', sem_fonte: 'no source',
      abas: 'Edition data', documentos: 'Documents', programacao: 'Program', executivo: 'Executive', congresso: 'Congress',
      docs_t: 'ATL documents in this edition', sem_link: 'no public link', abre: 'opens in a new tab',
      perfil_t: 'Profile of the passages', perfil_sub: 'Passages from this edition’s documents, counted once in each panel. The bar shows the share of the total; the number is the count of passages.',
      perfil_n: 'n = {n} passages', tema_filtro: 'Theme, main or secondary', perfil_poucos: 'This edition has {t} passages. The smaller this total, the more a single passage changes the size and order of the bars.',
      perfil_zero: 'Categories not shown here have no passage in this edition.',
      g_tema: 'Main theme', g_destinatario: 'Addressee', g_etapa: 'Policy stage', g_tom: 'Tone',
      trechos_t: 'Document passages', buscar: 'Search', buscar_trecho: 'Word in the passage or document',
      buscar_prog: 'Title, tent, type or purpose', buscar_exec: 'Agency', documento: 'Document',
      todos: 'All', todas: 'All', limpar: 'Clear filters', achados: '{n} of {t} passages', achadas: '{n} of {t} activities',
      nada: 'No records match these filters.', mais: 'Show {n} more', tudo: 'Show all {n} rows',
      outros_temas: 'Other themes',
      prog_t: 'Planned activities, by day', prog_sub: '{n} activities in the published program.',
      hora: 'Time', atividade: 'Activity', tenda: 'Tent', tipo: 'Type', finalidade: 'Purpose', sem_data: 'No date',
      tipos_t: 'Type of activity', fins_t: 'Purpose',
      exec_t: 'Meetings of federal officials with the Indigenous movement',
      acampamento: 'At the camp', fora_atl: 'Outside it, ATL week', fora_controle: 'Outside it, ordinary week',
      dias: '{n} working days', dias1: '{n} working day',
      zero_exec: 'Zero means that the public agendas cover the period and no meeting of this kind was found. It does not prove that none took place.',
      enc_t: 'Meetings by date and agency', enc_sub: 'Only the agency is shown, with no personal names. Identical rows on the same day were added together.',
      semana_atl: 'ATL week', semana_controle: 'Ordinary week', periodo_controle: 'Control (nearby period)',
      data: 'Date', orgao: 'Agency', onde: 'Where', encontros: 'Meetings', no_acamp: 'at the camp', fora: 'outside the camp',
      nenhum_enc: 'No meeting found in this week.',
      cong_t: 'Activities in the Chamber and the Senate', interlocucao: 'Dialogue', deliberacao: 'Deliberation',
      relacao: 'Relation', eventos_t: 'Events, one by one', nenhum_ev: 'No event found in this period.',
      zero_cong: 'Zero means that the source covers the year and no event was found.',
      cancelado: 'cancelled or not held', ver_fonte: 'See source', evento: 'Event', casa: 'House', link: 'Link',
      invalido_t: 'Edition not found', invalido: 'There is no {ano} edition in the data. Choose one of the editions below.',
      sem_ano_t: 'Choose an edition', sem_ano: 'The address does not include a year. Choose one of the editions below.',
      sem_dados_t: 'Data not loaded', sem_dados: 'The data could not be loaded. Check that the "dados" folder is next to this page.',
      ordinal: 'No. {n}', edicoes: 'Editions', dia_todo: 'all day',
      semana_def: 'The ATL week starts three days before the edition and ends three days after it. This is why some records fall outside the dates in the summary.',
      semana_metod: 'See the methodology', original: 'Document texts, activity titles and agency names are kept in the original Portuguese.',
      volta: 'Back to the overview', hlbl: 'Data by edition', menu: 'Main menu',
      m_sobre: 'About', m_geral: 'Overview', m_pede: 'What the ATL asks', m_contexto: 'Context', m_trechos: 'Passages', m_metod: 'Methodology', m_equipe: 'Team',
      'documento final': 'final document', 'carta aberta': 'open letter', carta: 'letter', 'carta/nota': 'letter/statement', manifesto: 'manifesto', 'declaração': 'declaration',
      'Câmara': 'Chamber of Deputies', Senado: 'Senate', 'Congresso Nacional': 'National Congress (joint session)'
    }
  };

  var D = window.ATL, R = window.ATL_REGISTROS || {}, S = window.Site;
  var $ = function (id) { return document.getElementById(id); };
  var est = { ano: '', aba: 'documentos', q: '', doc: '', tema: '', destinatario: '', etapa: '', tom: '', qp: '', qe: '' };
  var mostrados = POR_PAGINA, abertas = {};

  /* ---------- utilitários ---------- */
  function idioma() { return S.idioma() === 'en' ? 'en' : 'pt'; }
  function u(chave, v) {
    var L = UI[idioma()], s = L[chave] != null ? L[chave] : UI.pt[chave] != null ? UI.pt[chave] : String(chave);
    return s.replace(/\{(\w+)\}/g, function (_, k) { return v && v[k] != null ? v[k] : ''; });
  }
  var esc = S.esc;
  function url(x) { return /^https?:\/\//i.test(x || '') ? x : null; }
  function num(n) { return typeof n === 'number' ? S.num(n) : String(n); }
  function rot(g, id) { return id == null || id === '' ? u('sem_info') : (S.rotulo(g, id) || id); }
  var texto = S.t; /* HTML escrito pela equipe em textos.js, não vem dos dados */
  /* texto que fica em português também na versão em inglês */
  function orig(html) { return idioma() === 'en' ? '<span lang="pt-BR">' + html + '</span>' : html; }
  function nota(html) { return html ? '<div class="nota">' + html + '</div>' : ''; }
  /* tira acento letra a letra, para manter as posições e poder marcar o achado no original */
  function plano(s) {
    return Array.from(String(s == null ? '' : s)).map(function (c) {
      var b = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      return b.length === c.length ? b : c;
    }).join('');
  }
  function contem(campos, q) { return !q || plano(campos.join(' ')).indexOf(plano(q.trim())) >= 0; }
  function marca(s, q) {
    s = String(s == null ? '' : s); q = plano((q || '').trim());
    if (!q) return esc(s);
    var p = plano(s), out = '', i = 0, j;
    while ((j = p.indexOf(q, i)) >= 0) {
      out += esc(s.slice(i, j)) + '<mark>' + esc(s.slice(j, j + q.length)) + '</mark>';
      i = j + q.length;
    }
    return out + esc(s.slice(i));
  }
  function dia(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    return m ? new Date(Date.UTC(+m[1], m[2] - 1, +m[3])) : null;
  }
  function fmt(d, op) {
    op.timeZone = 'UTC';
    return new Intl.DateTimeFormat(idioma() === 'en' ? 'en-GB' : 'pt-BR', op).format(d);
  }
  function dataLonga(iso) { var d = dia(iso); return d ? fmt(d, { weekday: 'long', day: 'numeric', month: 'long' }) : u('sem_data'); }
  function dataCurta(iso) { var d = dia(iso); return d ? fmt(d, idioma() === 'en' ? { weekday: 'short', day: 'numeric', month: 'short' } : { weekday: 'short', day: '2-digit', month: '2-digit' }) : (iso || u('sem_data')); }
  function periodo(a, b) {
    var i = dia(a), f = dia(b), op = { day: 'numeric', month: 'long', year: 'numeric' };
    if (!i && !f) return null;
    if (!i || !f || a === b) return fmt(i || f, op);
    var sep = idioma() === 'en' ? ' to ' : ' a ';
    if (i.getUTCFullYear() !== f.getUTCFullYear()) return fmt(i, op) + sep + fmt(f, op);
    var ini = i.getUTCMonth() === f.getUTCMonth() ? { day: 'numeric' } : { day: 'numeric', month: 'long' };
    return fmt(i, ini) + sep + fmt(f, op);
  }
  function edicao(ano) { return D.edicoes.filter(function (e) { return String(e.ano) === String(ano); })[0]; }
  function doAno(lista) { return (R[lista] || []).filter(function (r) { return String(r.ano) === String(est.ano); }); }
  function mobilizacao(e) { return (e.notas || []).indexOf('mobilizacao') >= 0; }
  function nomeEdicao(e) { return u(mobilizacao(e) ? 'titulo_mob' : 'titulo', { ano: e.ano }); }

  /* ---------- estado na URL ---------- */
  function endereco(muda) {
    var p = new URLSearchParams(), v = Object.assign({}, est, muda || {});
    p.set('ano', v.ano);
    if (v.aba !== 'documentos') p.set('aba', v.aba);
    ['q', 'doc', 'tema', 'destinatario', 'etapa', 'tom', 'qp', 'qe'].forEach(function (k) { if (v[k]) p.set(k, v[k]); });
    if (idioma() === 'en') p.set('lang', 'en');
    return '?' + p.toString();
  }
  var LIMPO = { q: '', doc: '', tema: '', destinatario: '', etapa: '', tom: '', qp: '', qe: '' };
  function linkAno(ano) { return 'edicao.html' + endereco(Object.assign({ ano: ano }, LIMPO)); }
  function grava(novo) {
    /* alguns navegadores recusam mudar o endereço de um arquivo local; a página segue funcionando */
    try { history[novo ? 'pushState' : 'replaceState'](null, '', endereco()); } catch (e) { /* sem efeito */ }
  }
  function le() {
    var p = new URLSearchParams(location.search);
    Object.keys(est).forEach(function (k) { est[k] = (p.get(k) || '').trim(); });
    if (ABAS.indexOf(est.aba) < 0) est.aba = 'documentos';
    mostrados = POR_PAGINA; abertas = {};
  }

  /* ---------- peças ---------- */
  function link(href, html) {
    return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + html +
      '<span class="so-leitor"> (' + u('abre') + ')</span></a>';
  }
  function barras(grupo, cont, total) {
    var ordem = Object.keys((D.rotulos || {})[grupo] || {});
    var ids = Object.keys(cont || {}).filter(function (k) { return cont[k] > 0; });
    ids.sort(function (a, b) { return cont[b] - cont[a] || ordem.indexOf(a) - ordem.indexOf(b); });
    return '<ul class="bh">' + ids.map(function (id) {
      return '<li class="bi"><span class="bil"><span>' + esc(rot(grupo, id)) + '</span> <span class="bva">' + num(cont[id]) + '</span></span>' +
        '<span class="btr" aria-hidden="true"><span class="bfi" style="width:' + (total ? (100 * cont[id] / total).toFixed(1) : 0) + '%"></span></span></li>';
    }).join('') + '</ul>';
  }
  function soma(o) { return Object.keys(o || {}).reduce(function (s, k) { return s + o[k]; }, 0); }
  function ausente(e, chave) {
    var v = e.modalidade === 'virtual' && chave !== 'sem_fonte_documentos';
    return '<div class="blk ed-ausente"><p class="ed-selo ' + (v ? 'virtual' : 'semfonte') + '">' + u(v ? 'virtual' : 'sem_fonte') + '</p><div>' +
      texto(v ? 'nota_virtual' : chave) + '</div></div>';
  }
  function semanaDef() {
    return '<p class="ssub">' + u('semana_def') + ' <a href="index.html' + (idioma() === 'en' ? '?lang=en' : '') + '#metod">' + u('semana_metod') + '</a>.</p>';
  }
  function th(chaves) { return '<thead><tr>' + chaves.map(function (c) { return '<th scope="col">' + u(c) + '</th>'; }).join('') + '</tr></thead>'; }
  function td(chave, html) { return '<td data-l="' + esc(u(chave)) + '"><div>' + html + '</div></td>'; }
  function campoBusca(id, valor, dica) {
    return '<div class="campo ed-busca"><label for="' + id + '">' + u('buscar') + '</label><input class="entrada" type="search" id="' + id +
      '" value="' + esc(valor) + '" placeholder="' + esc(u(dica)) + '" autocomplete="off"></div>';
  }

  /* ---------- ficha ---------- */
  function ficha(e) {
    var it = [
      ['tema_ed', e.tema_edicao ? orig(esc(e.tema_edicao)) : null, 'sem_info', true],
      ['edicao', e.numero != null ? esc(u('ordinal', { n: num(e.numero) })) : null, 'sem_numero'],
      ['datas', periodo(e.inicio, e.fim), 'sem_info'],
      ['local', e.local ? esc(rot('local', e.local)) : null, 'sem_info'],
      ['governo', e.governo ? esc(rot('governo', e.governo)) : null, 'sem_info'],
      ['modalidade', e.modalidade ? u(e.modalidade) : null, 'sem_info'],
      ['participantes', e.participantes != null ? esc(num(e.participantes)) : null, 'sem_fonte'],
      ['povos', e.povos != null ? esc(num(e.povos)) : null, 'sem_fonte']
    ];
    var notas = (e.notas || []).map(function (n) { return texto('nota_' + n); }).filter(Boolean);
    $('edFicha').innerHTML = '<h2 class="btit">' + u('ficha') + '</h2><dl class="ed-dl">' + it.map(function (i) {
      return '<div' + (i[3] ? ' class="ed-largo"' : '') + '><dt>' + u(i[0]) + '</dt><dd>' + (i[1] || '<span class="ed-falta">' + u(i[2]) + '</span>') + '</dd></div>';
    }).join('') + '</dl><p class="ed-peq">' + u('declarado') + '</p>' +
      (notas.length ? '<h3 class="ed-h3">' + u('notas') + '</h3>' + notas.map(nota).join('') : '');
  }

  function navegacao(e) {
    var i = D.edicoes.indexOf(e), a = D.edicoes[i - 1], p = D.edicoes[i + 1];
    $('edNav').setAttribute('aria-label', u('nav'));
    $('edNav').innerHTML =
      (a ? '<a class="botao" rel="prev" href="' + esc(linkAno(a.ano)) + '"><span aria-hidden="true">←</span> ' + a.ano + '<span class="so-leitor"> ' + u('anterior') + '</span></a>' : '<span></span>') +
      '<div class="campo ed-ano"><label for="edAno">' + u('sel_ano') + '</label><select class="selec" id="edAno">' + D.edicoes.map(function (x) {
        return '<option value="' + esc(x.ano) + '"' + (x === e ? ' selected' : '') + '>' + esc(x.ano) + '</option>';
      }).join('') + '</select></div>' +
      (p ? '<a class="botao" rel="next" href="' + esc(linkAno(p.ano)) + '">' + p.ano + '<span class="so-leitor"> ' + u('proxima') + '</span> <span aria-hidden="true">→</span></a>' : '<span></span>');
  }

  /* ---------- abas ---------- */
  function abas() {
    $('edTabs').setAttribute('aria-label', u('abas'));
    $('edTabs').innerHTML = ABAS.map(function (a) {
      var on = a === est.aba;
      return '<button type="button" class="pill" role="tab" id="tab-' + a + '" aria-controls="painel-' + a + '" aria-selected="' + on +
        '" tabindex="' + (on ? 0 : -1) + '">' + u(a) + '</button>';
    }).join('');
    ABAS.forEach(function (a) { $('painel-' + a).hidden = a !== est.aba; });
  }
  function trocaAba(a, foco) {
    if (a !== est.aba) { est.aba = a; grava(true); }
    ABAS.forEach(function (x) {
      var b = $('tab-' + x), on = x === a;
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      $('painel-' + x).hidden = !on;
      if (on && foco) b.focus();
    });
    navegacao(edicao(est.ano)); /* os links de edição levam a aba atual */
  }

  /* ---------- documentos ---------- */
  function documentos(e) {
    var docs = e.documentos || [], t = doAno('trechos'), h = '';
    if (!docs.length && !e.n_trechos) { $('painel-documentos').innerHTML = ausente(e, 'sem_fonte_documentos'); return; }
    h += '<section class="blk"><h2 class="btit">' + u('docs_t') + '</h2><ul class="ed-docs">' + docs.map(function (d) {
      var href = url(d.url);
      return '<li>' + (href ? link(href, orig(esc(d.titulo))) : '<span>' + orig(esc(d.titulo)) + '</span>') +
        '<span class="ed-peq">' + esc(d.tipo ? u(d.tipo) : '') + (href ? '' : (d.tipo ? ' · ' : '') + u('sem_link')) + '</span></li>';
    }).join('') + '</ul></section>';
    if (!e.n_trechos) { $('painel-documentos').innerHTML = h + ausente(e, 'sem_fonte_documentos'); return; }

    h += '<section><h2 class="stit">' + u('perfil_t') + '</h2><p class="ssub">' + u('perfil_sub') + '</p>' +
      nota('<p>' + u('perfil_poucos', { t: num(e.n_trechos) }) + ' ' + u('perfil_zero') + '</p>') + '<div class="g2">' +
      PERFIL.map(function (g) {
        var n = soma(e[g]);
        return '<div class="blk"><h3 class="btit">' + u('g_' + g) + '</h3><p class="ed-peq ed-n">' + u('perfil_n', { n: num(n) }) + '</p>' +
          (e[g] ? barras(g, e[g], n) : '<p class="ed-falta">' + u('sem_fonte') + '</p>') + (g === 'tom' ? nota(texto('tom_nota')) : '') + '</div>';
      }).join('') + '</div></section>';

    function sel(k, rotulo, ops) {
      return '<div class="campo"><label for="f-' + k + '">' + rotulo + '</label><select class="selec" id="f-' + k + '" data-f="' + k + '"><option value="">' + u('todos') + '</option>' +
        ops.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (est[k] === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>';
    }
    function presentes(g) {
      return Object.keys((D.rotulos || {})[g] || {}).filter(function (id) {
        return t.some(function (r) { return r[g] === id || (g === 'tema' && (r.temas || []).indexOf(id) >= 0); });
      }).map(function (id) { return [id, rot(g, id)]; });
    }
    h += '<section><h2 class="stit">' + u('trechos_t') + '</h2><form class="blk ed-filtros" id="edFiltros" role="search">' +
      campoBusca('f-q', est.q, 'buscar_trecho') +
      (docs.length > 1 ? sel('doc', u('documento'), docs.map(function (d) { return [d.id, d.titulo]; })) : '') +
      PERFIL.map(function (g) { return sel(g, u(g === 'tema' ? 'tema_filtro' : 'g_' + g), presentes(g)); }).join('') +
      '<button type="button" class="botao" id="edLimpa">' + u('limpar') + '</button></form>' +
      nota(texto('trechos_nota')) + '<p class="ed-peq ed-conta" id="edConta" role="status"></p><div id="edTrechos"></div></section>';
    $('painel-documentos').innerHTML = h;
    trechos(e);
  }
  function trechos(e) {
    var todos = doAno('trechos'), nomes = {};
    (e.documentos || []).forEach(function (d) { nomes[d.id] = d; });
    var l = todos.filter(function (r) {
      return (!est.doc || String(r.doc) === est.doc) && (!est.destinatario || r.destinatario === est.destinatario) &&
        (!est.etapa || r.etapa === est.etapa) && (!est.tom || r.tom === est.tom) &&
        (!est.tema || r.tema === est.tema || (r.temas || []).indexOf(est.tema) >= 0) &&
        contem([r.texto, nomes[r.doc] ? nomes[r.doc].titulo : ''], est.q);
    });
    $('edConta').textContent = u('achados', { n: num(l.length), t: num(todos.length) });
    var resta = l.length - mostrados;
    $('edTrechos').innerHTML = !l.length ? '<p class="ed-vazio">' + u('nada') + '</p>' : l.slice(0, mostrados).map(function (r) {
      var d = nomes[r.doc], outros = (r.temas || []).filter(function (x) { return x !== r.tema; });
      var href = d && url(d.url), tit = d ? orig(marca(d.titulo, est.q)) : '';
      return '<article class="blk ed-trecho"><blockquote' + (idioma() === 'en' ? ' lang="pt-BR"' : '') + '>' + marca(r.texto, est.q) + '</blockquote><dl class="ed-tags">' +
        PERFIL.map(function (g) { return '<div><dt>' + u('g_' + g) + '</dt><dd>' + esc(rot(g, r[g])) + '</dd></div>'; }).join('') +
        (outros.length ? '<div><dt>' + u('outros_temas') + '</dt><dd>' + outros.map(function (x) { return esc(rot('tema', x)); }).join('; ') + '</dd></div>' : '') +
        '</dl>' + (tit ? '<p class="ed-peq">' + (href ? link(href, tit) : tit) + '</p>' : '') + '</article>';
    }).join('') + (resta > 0 ? '<button type="button" class="botao" id="edMais">' + u('mais', { n: num(Math.min(resta, POR_PAGINA)) }) + '</button>' : '');
  }

  /* ---------- programação ---------- */
  function programacao(e) {
    var p = e.programacao;
    if (!p) { $('painel-programacao').innerHTML = ausente(e, 'sem_fonte_programacao'); return; }
    $('painel-programacao').innerHTML = '<section><h2 class="stit">' + u('prog_t') + '</h2><p class="ssub">' + u('prog_sub', { n: num(p.n) }) + '</p>' +
      nota(texto('programacao_nota')) + '<div class="g2"><div class="blk"><h3 class="btit">' + u('tipos_t') + '</h3>' + barras('tipo_evento', p.tipo_evento, p.n) +
      '</div><div class="blk"><h3 class="btit">' + u('fins_t') + '</h3>' + barras('finalidade', p.finalidade, p.n) + '</div></div>' +
      '<form class="blk ed-filtros" role="search">' + campoBusca('f-qp', est.qp, 'buscar_prog') + '</form>' +
      '<p class="ed-peq ed-conta" id="edContaP" role="status"></p><div id="edProg"></div></section>';
    atividades();
  }
  function atividades() {
    var todas = doAno('atividades'), dias = {};
    var l = todas.filter(function (r) { return contem([r.titulo, r.tenda, rot('tipo_evento', r.tipo_evento), rot('finalidade', r.finalidade)], est.qp); });
    l.forEach(function (r) { var k = r.data || ''; (dias[k] = dias[k] || []).push(r); });
    $('edContaP').textContent = u('achadas', { n: num(l.length), t: num(todas.length) });
    $('edProg').innerHTML = !l.length ? '<p class="ed-vazio">' + u('nada') + '</p>' : Object.keys(dias).sort(function (a, b) {
      return (a || '9') < (b || '9') ? -1 : 1;
    }).map(function (k) {
      var li = dias[k].slice().sort(function (a, b) { return minutos(a.hora) - minutos(b.hora); });
      return '<div class="blk ed-dia"><h3 class="ed-h3">' + esc(dataLonga(k)) + '</h3><table class="tb ed-tb">' + th(['hora', 'atividade', 'tenda', 'tipo', 'finalidade']) + '<tbody>' +
        li.map(function (r) {
          return '<tr>' + td('hora', r.hora ? esc(/^dia todo$/i.test(r.hora) ? u('dia_todo') : r.hora) : '<span class="ed-falta">' + u('sem_info') + '</span>') + td('atividade', orig(marca(r.titulo, est.qp))) +
            td('tenda', r.tenda ? marca(r.tenda, est.qp) : '<span class="ed-falta">' + u('sem_info') + '</span>') +
            td('tipo', marca(rot('tipo_evento', r.tipo_evento), est.qp)) + td('finalidade', marca(rot('finalidade', r.finalidade), est.qp)) + '</tr>';
        }).join('') + '</tbody></table></div>';
    }).join('');
  }
  function minutos(h) { var m = /(\d{1,2})\D+(\d{2})?/.exec((h || '') + ' '); return m ? +m[1] * 60 + (+m[2] || 0) : 1e9; }

  /* ---------- executivo ---------- */
  function executivo(e) {
    var x = e.executivo;
    if (!x) { $('painel-executivo').innerHTML = ausente(e, 'sem_fonte_executivo'); return; }
    function dias(n) { return n == null ? '' : u(n === 1 ? 'dias1' : 'dias', { n: num(n) }); }
    var c = [['acampamento', x.acampamento, x.dias_atl], ['fora_atl', x.fora_atl, x.dias_atl], ['fora_controle', x.fora_controle, x.dias_controle]];
    $('painel-executivo').innerHTML = '<section><h2 class="stit">' + u('exec_t') + '</h2><dl class="cards ed-nums">' + c.map(function (i) {
      return '<div class="card"><dt class="clbl">' + u(i[0]) + '</dt><dd><span class="cnum">' + (i[1] == null ? u('sem_fonte') : num(i[1])) + '</span><span class="cdet">' + dias(i[2]) + '</span></dd></div>';
    }).join('') + '</dl>' + (c.some(function (i) { return i[1] === 0; }) ? '<p class="ssub">' + u('zero_exec') + '</p>' : '') +
      nota(texto('executivo_nota')) + '</section><section><h2 class="stit">' + u('enc_t') + '</h2><p class="ssub">' + u('enc_sub') + '</p>' + semanaDef() +
      '<form class="blk ed-filtros" role="search">' + campoBusca('f-qe', est.qe, 'buscar_exec') + '</form><div id="edEnc" aria-live="polite"></div></section>';
    encontros();
  }
  function encontros() {
    var l = doAno('encontros');
    $('edEnc').innerHTML = ['atl', 'controle'].map(function (s) {
      var g = {}, da = l.filter(function (r) { return r.semana === s; });
      da.filter(function (r) { return contem([r.orgao], est.qe); }).forEach(function (r) {
        var k = [r.data, r.local, r.orgao].join('|');
        (g[k] = g[k] || { r: r, n: 0 }).n++;
      });
      var li = Object.keys(g).sort().map(function (k) { return g[k]; }), tot = li.reduce(function (a, b) { return a + b.n; }, 0);
      var corta = !abertas[s] && li.length > LINHAS_TABELA;
      return '<div class="blk ed-dia"><h3 class="ed-h3">' + u('semana_' + s) + ' <span class="ed-peq">(' + num(tot) + ')</span></h3>' +
        (!li.length ? '<p class="ed-vazio">' + u(da.length ? 'nada' : 'nenhum_enc') + '</p>' :
          '<table class="tb ed-tb">' + th(['data', 'orgao', 'onde', 'encontros']) + '<tbody>' + (corta ? li.slice(0, LINHAS_TABELA) : li).map(function (i) {
            return '<tr>' + td('data', esc(dataCurta(i.r.data))) + td('orgao', i.r.orgao ? orig(marca(i.r.orgao, est.qe)) : u('sem_info')) +
              td('onde', '<span class="ed-junto">' + u(i.r.local === 'acampamento' ? 'no_acamp' : 'fora') + '</span>') + td('encontros', num(i.n)) + '</tr>';
          }).join('') + '</tbody></table>' + (corta ? '<button type="button" class="botao" data-abre="' + s + '">' + u('tudo', { n: num(li.length) }) + '</button>' : '')) + '</div>';
    }).join('');
  }

  /* ---------- congresso ---------- */
  function congresso(e) {
    var c = e.congresso;
    if (!c) { $('painel-congresso').innerHTML = ausente(e, 'sem_fonte_congresso'); return; }
    var l = doAno('congresso'), rel = ['interlocucao', 'deliberacao'];
    var v = function (r, s) { var n = c[r + '_' + s]; return n == null ? '<span class="ed-falta">' + u('sem_fonte') + '</span>' : num(n); };
    var zero = rel.some(function (r) { return c[r + '_atl'] === 0 || c[r + '_controle'] === 0; });
    $('painel-congresso').innerHTML = '<section><h2 class="stit">' + u('cong_t') + '</h2><p class="ssub">' + texto('congresso_sub') + '</p><div class="blk"><table class="tb ed-cont"><thead><tr><th scope="col">' + u('relacao') +
      '</th><th scope="col">' + u('semana_atl') + '</th><th scope="col">' + u('periodo_controle') + '</th></tr></thead><tbody>' + rel.map(function (r) {
        return '<tr><th scope="row">' + u(r) + '</th><td>' + v(r, 'atl') + '</td><td>' + v(r, 'controle') + '</td></tr>';
      }).join('') + '</tbody></table>' + (zero ? '<p class="ed-peq">' + u('zero_cong') + '</p>' : '') + '</div>' + nota(texto('congresso_nota')) +
      '</section><section><h2 class="stit">' + u('eventos_t') + '</h2>' + semanaDef() + ['atl', 'controle'].map(function (s) {
        var li = l.filter(function (r) { return r.semana === s; }).sort(function (a, b) { return (a.data || '') < (b.data || '') ? -1 : 1; });
        return '<div class="blk ed-dia"><h3 class="ed-h3">' + u(s === 'atl' ? 'semana_atl' : 'periodo_controle') + ' <span class="ed-peq">(' + num(li.length) + ')</span></h3>' +
          (!li.length ? '<p class="ed-vazio">' + u('nenhum_ev') + '</p>' : '<table class="tb ed-tb">' + th(['data', 'evento', 'casa', 'relacao', 'link']) + '<tbody>' + li.map(function (r) {
            var h = url(r.url), nome = r.titulo || r.orgao || u('sem_info');
            return '<tr>' + td('data', esc(dataCurta(r.data))) +
              td('evento', orig(esc(nome)) + (r.cancelado ? ' <span class="etq ed-cancel">' + u('cancelado') + '</span>' : '') + (r.orgao && r.titulo ? '<span class="ed-peq ed-bloco">' + orig(esc(r.orgao)) + '</span>' : '')) +
              td('casa', esc(r.casa ? u(r.casa) : '')) + td('relacao', esc(UI.pt[r.relacao] ? u(r.relacao) : r.relacao || '')) +
              td('link', h ? link(h, u('ver_fonte') + '<span class="so-leitor">: ' + orig(esc(nome)) + '</span>') : u('sem_link')) + '</tr>';
          }).join('') + '</tbody></table>') + '</div>';
      }).join('') + '</section>';
  }

  /* ---------- página ---------- */
  function aviso(t, msg, lista) {
    document.title = t + ' · ATL';
    $('edTitulo').textContent = t; $('edResumo').textContent = '';
    $('edCorpo').hidden = true; $('edNav').innerHTML = ''; $('edOriginal').textContent = ''; $('edAviso').hidden = false;
    $('edAviso').innerHTML = '<p>' + esc(msg) + '</p>' + (lista ? '<h2 class="btit">' + u('edicoes') + '</h2><ul class="ed-lista">' + D.edicoes.map(function (e) {
      return '<li><a href="' + esc(linkAno(e.ano)) + '">' + esc(e.ano) + '</a></li>';
    }).join('') + '</ul>' : '');
  }
  function desenha() {
    document.querySelectorAll('[data-ui]').forEach(function (x) { x.textContent = u(x.getAttribute('data-ui')); });
    $('menu').setAttribute('aria-label', u('menu'));
    document.querySelectorAll('a[href^="index.html"]').forEach(function (a) {
      a.setAttribute('href', 'index.html' + (idioma() === 'en' ? '?lang=en' : '') + (a.hash || ''));
    });
    $('edOriginal').textContent = u('original');
    if (!D || !D.edicoes) { aviso(u('sem_dados_t'), u('sem_dados'), false); return; }
    var e = edicao(est.ano);
    if (!e) { aviso(u(est.ano ? 'invalido_t' : 'sem_ano_t'), u(est.ano ? 'invalido' : 'sem_ano', { ano: est.ano }), true); return; }
    $('edAviso').hidden = true; $('edCorpo').hidden = false;
    document.title = nomeEdicao(e) + ' · ' + u('ficha');
    $('edTitulo').textContent = nomeEdicao(e);
    $('edResumo').textContent = [periodo(e.inicio, e.fim), e.local ? rot('local', e.local) : null].filter(Boolean).join(' · ');
    navegacao(e); ficha(e); abas(); documentos(e); programacao(e); executivo(e); congresso(e);
  }

  function eventos() {
    $('edTabs').addEventListener('click', function (ev) {
      var b = ev.target.closest('[role=tab]'); if (b) trocaAba(b.id.slice(4), true);
    });
    $('edTabs').addEventListener('keydown', function (ev) {
      var i = ABAS.indexOf(est.aba), n = ABAS.length;
      var j = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[ev.key];
      if (j != null && !ev.ctrlKey && !ev.altKey && !ev.metaKey) { ev.preventDefault(); trocaAba(ABAS[j], true); }
    });
    $('edNav').addEventListener('change', function (ev) {
      if (ev.target.id !== 'edAno') return;
      Object.assign(est, LIMPO, { ano: ev.target.value }); mostrados = POR_PAGINA; abertas = {};
      grava(true); desenha(); $('edAno').focus();
    });
    var c = $('edCorpo');
    c.addEventListener('submit', function (ev) { ev.preventDefault(); });
    c.addEventListener('input', function (ev) {
      var id = ev.target.id;
      if (id === 'f-q') { est.q = ev.target.value; mostrados = POR_PAGINA; trechos(edicao(est.ano)); }
      else if (id === 'f-qp') { est.qp = ev.target.value; atividades(); }
      else if (id === 'f-qe') { est.qe = ev.target.value; encontros(); }
      else return;
      grava(false);
    });
    c.addEventListener('change', function (ev) {
      var f = ev.target.getAttribute('data-f'); if (!f) return;
      est[f] = ev.target.value; mostrados = POR_PAGINA; grava(false); trechos(edicao(est.ano));
    });
    c.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.id === 'edLimpa') {
        ['q', 'doc'].concat(PERFIL).forEach(function (k) { est[k] = ''; if ($('f-' + k)) $('f-' + k).value = ''; });
        mostrados = POR_PAGINA; grava(false); trechos(edicao(est.ano)); $('f-q').focus();
      } else if (b.id === 'edMais') {
        var antes = mostrados; mostrados += POR_PAGINA; trechos(edicao(est.ano));
        var a = $('edTrechos').querySelectorAll('.ed-trecho')[antes]; if (a) { a.tabIndex = -1; a.focus({ preventScroll: true }); }
      } else if (b.hasAttribute('data-abre')) {
        var qual = b.getAttribute('data-abre'); abertas[qual] = true; encontros();
        var nova = $('edEnc').children[qual === 'atl' ? 0 : 1].querySelectorAll('tbody tr')[LINHAS_TABELA];
        if (nova) { nova.tabIndex = -1; nova.focus({ preventScroll: true }); }
      }
    });
    window.addEventListener('popstate', function () { le(); desenha(); });
  }

  le();
  eventos();
  S.aoTrocarIdioma(function () { if (D && edicao(est.ano)) grava(false); desenha(); });
  S.iniciar();
})();
