/* comum.js: base das duas páginas do site (index.html e edicao.html).

   Ordem de carga: dados/atl.js, js/textos.js, js/comum.js e depois o JS da página.
   Uso: Site.aoTrocarIdioma(desenhar); Site.iniciar();
   iniciar() preenche os textos e chama as funções registradas uma vez;
   cada troca de idioma preenche e chama de novo.

   API: idioma(), t(chave), rotulo(grupo,id), num(n[,casas]), aoTrocarIdioma(fn), iniciar()
   Auxiliares: esc(txt), pct(parte,total[,casas]), url(u), data("AAAA-MM-DD"), dobrar(txt),
               tabela({legenda,colunas,linhas}), verTabela(html), dica(raiz)

   Marcação esperada (o que faltar no menu é criado):
   <nav id="menu"><button id="navToggle" class="nav-toggle"><span></span></button><div class="ni">links, .navdrop</div></nav>
   Elementos com data-i18n="chave" recebem o texto de textos.js; com data-i18n="chave" ausente, ficam como estão. */
(function () {
  'use strict';

  var CHAVE = 'atl_idioma';
  var ouvintes = [];
  var iniciado = false;
  var atual = lerIdioma();

  var UI = {
    pt: { menu: 'Abrir ou fechar o menu', idioma: 'Mudar para inglês (English)', ver_tabela: 'Ver tabela', pular: 'Ir para o conteúdo' },
    en: { menu: 'Open or close the menu', idioma: 'Switch to Portuguese (português)', ver_tabela: 'View table', pular: 'Skip to content' }
  };

  function lerIdioma() {
    var url = '', salvo = '';
    try { url = (new URLSearchParams(location.search).get('lang') || '').toLowerCase(); } catch (e) { /* segue */ }
    try { salvo = localStorage.getItem(CHAVE) || ''; } catch (e) { /* armazenamento bloqueado */ }
    var id = url.slice(0, 2) || salvo;
    return id === 'en' ? 'en' : 'pt';
  }

  function idioma() { return atual; }

  function t(chave) {
    var T = window.TEXTOS || {};
    if (T[atual] && typeof T[atual][chave] === 'string') return T[atual][chave];
    if (T.pt && typeof T.pt[chave] === 'string') return T.pt[chave];
    return '';
  }

  function rotulo(grupo, id) {
    var R = (window.ATL && window.ATL.rotulos) || {};
    var r = R[grupo] && R[grupo][id];
    if (!r) return id == null ? '' : String(id).replace(/_/g, ' ');
    return r[atual] || r.pt || String(id);
  }

  var formatos = {};
  function num(n, casas) {
    if (n === null || n === undefined || n === '' || isNaN(n)) return '';
    var ch = atual + '|' + (casas === undefined ? '' : casas);
    if (!formatos[ch]) {
      formatos[ch] = new Intl.NumberFormat(atual === 'en' ? 'en-US' : 'pt-BR',
        casas === undefined ? { maximumFractionDigits: 2, useGrouping: true } : { minimumFractionDigits: casas, maximumFractionDigits: casas });
    }
    return formatos[ch].format(n);
  }

  function pct(parte, total, casas) {
    if (!total) return '';
    var p = 100 * parte / total;
    if (casas === undefined) casas = p > 0 && p < 0.5 ? 1 : 0;   /* 1 de 235 é 0,4%, não 0% */
    return num(p, casas) + '%';
  }

  function esc(txt) {
    if (txt === null || txt === undefined) return '';
    return String(txt).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* só http(s): devolve o endereço já escapado, ou '' */
  function url(u) {
    return typeof u === 'string' && /^https?:\/\//i.test(u) ? esc(u) : '';
  }

  /* "2024-04-22" -> 22/04/2024 ou 22 Apr 2024; aceita "2024" e "2024-04" */
  function data(iso) {
    var p = String(iso || '').slice(0, 10).split('-');
    if (p.length < 3) return p.length === 2 ? p[1] + '/' + p[0] : esc(p[0]);
    if (atual === 'pt') return esc(p[2] + '/' + p[1] + '/' + p[0]);
    var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+p[1] - 1];
    return esc(+p[2] + ' ' + (m || p[1]) + ' ' + p[0]);
  }

  /* minúsculas e sem acento, para busca */
  function dobrar(txt) {
    return String(txt || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* colunas: [texto | {t, num:true}]; linhas: [[célula | {h:html} | {t, cls}]]. A 1ª célula vira cabeçalho da linha. */
  function tabela(o) {
    var cols = o.colunas.map(function (c) { return typeof c === 'object' ? c : { t: c }; });
    var h = '<div class="rolagem" tabindex="0" role="region" aria-label="' + esc(o.legenda) + '"><table class="tb">' +
      '<caption class="so-leitor">' + esc(o.legenda) + '</caption><thead><tr>' +
      cols.map(function (c) { return '<th scope="col"' + (c.num ? ' class="n"' : '') + '>' + esc(c.t) + '</th>'; }).join('') +
      '</tr></thead><tbody>';
    o.linhas.forEach(function (l) {
      h += '<tr>' + l.map(function (c, i) {
        var obj = c !== null && typeof c === 'object' ? c : { t: c };
        var cls = [(cols[i] && cols[i].num) ? 'n' : '', obj.cls || ''].join(' ').trim();
        var dentro = obj.h !== undefined ? obj.h : esc(obj.t);
        var tag = i === 0 ? 'th scope="row"' : 'td';
        return '<' + tag + (cls ? ' class="' + cls + '"' : '') + '>' + dentro + '</' + tag.slice(0, 2) + '>';
      }).join('') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }

  function verTabela(html, aberta) {
    return '<details class="ver-tabela"' + (aberta ? ' open' : '') + '><summary>' + UI[atual].ver_tabela + '</summary>' + html + '</details>';
  }

  /* Dica (tooltip): elementos com data-dica="html já escapado" dentro de raiz, no mouse e no foco do teclado. */
  var caixa = null;
  function esconder() { if (caixa) caixa.classList.remove('visivel'); }
  function mostrar(el) {
    if (!caixa) {
      caixa = document.createElement('div');
      caixa.className = 'mtt';
      caixa.setAttribute('aria-hidden', 'true');
      document.body.appendChild(caixa);
    }
    caixa.innerHTML = el.getAttribute('data-dica');
    caixa.classList.add('visivel');
    var r = el.getBoundingClientRect(), c = caixa.getBoundingClientRect();
    var larg = document.documentElement.clientWidth;
    var x = Math.max(8, Math.min(larg - c.width - 8, r.left + r.width / 2 - c.width / 2));
    var y = r.top - c.height - 8;
    if (y < 64) y = r.bottom + 8;
    caixa.style.left = Math.round(x) + 'px';
    caixa.style.top = Math.round(y) + 'px';
  }
  function dica(raiz) {
    if (!raiz || raiz.dataset.dicaLigada) return;
    raiz.dataset.dicaLigada = '1';
    function alvo(e) { return e.target.closest ? e.target.closest('[data-dica]') : null; }
    raiz.addEventListener('mouseover', function (e) { var a = alvo(e); if (a) mostrar(a); else esconder(); });
    raiz.addEventListener('mouseleave', esconder);
    raiz.addEventListener('focusin', function (e) { var a = alvo(e); if (a && a.matches(':focus-visible')) mostrar(a); });
    raiz.addEventListener('focusout', esconder);
    window.addEventListener('scroll', esconder, { passive: true });
  }

  function aplicar() {
    document.documentElement.setAttribute('lang', atual === 'en' ? 'en' : 'pt-BR');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.innerHTML = v;                 /* textos do próprio site, não dos dados */
    });
    var cod = document.getElementById('langbtn-code');
    if (cod) cod.textContent = atual === 'en' ? 'PT' : 'EN';
    var bt = document.getElementById('langbtn');
    if (bt) bt.setAttribute('aria-label', UI[atual].idioma);
    var tg = document.getElementById('navToggle');
    if (tg) tg.setAttribute('aria-label', UI[atual].menu);
    var pl = document.querySelector('.pular');
    if (pl) pl.textContent = UI[atual].pular;
    esconder();
    ouvintes.forEach(rodar);
  }

  function rodar(fn) {
    try { fn(atual); } catch (e) { console.error('Falha ao desenhar', e); }
  }

  function aoTrocarIdioma(fn) {
    ouvintes.push(fn);
    if (iniciado) rodar(fn);
  }

  function trocar() {
    atual = atual === 'en' ? 'pt' : 'en';
    try { localStorage.setItem(CHAVE, atual); } catch (e) { /* segue sem guardar */ }
    try {                                      /* ?lang= na barra não pode contradizer o botão */
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.set('lang', atual); history.replaceState(null, '', u); }
    } catch (e) { /* segue */ }
    aplicar();
  }

  function menu() {
    var nav = document.querySelector('nav.menu, nav#menu, nav');
    if (!nav) return;
    var ni = nav.querySelector('.ni');
    var tg = document.getElementById('navToggle');
    if (!tg) {
      tg = document.createElement('button');
      tg.type = 'button'; tg.id = 'navToggle'; tg.className = 'nav-toggle'; tg.innerHTML = '<span></span>';
      nav.insertBefore(tg, nav.firstChild);
    }
    if (ni && !ni.id) ni.id = 'nav-itens';
    if (ni) tg.setAttribute('aria-controls', ni.id);
    function abrir(sim) {
      nav.classList.toggle('nav-open', sim);
      tg.setAttribute('aria-expanded', sim ? 'true' : 'false');
    }
    abrir(false);
    tg.addEventListener('click', function () { abrir(!nav.classList.contains('nav-open')); });

    if (!document.getElementById('langbtn') && ni) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'langbtn'; b.className = 'langbtn';
      b.innerHTML = '<svg class="langbtn-globe" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg><span id="langbtn-code" class="langbtn-code" aria-hidden="true"></span>';
      ni.appendChild(b);
    }
    var lb = document.getElementById('langbtn');
    if (lb) lb.addEventListener('click', trocar);

    nav.querySelectorAll('.navdrop').forEach(function (d) {
      var tr = d.querySelector('.navdrop-trig');
      if (!tr) return;
      function estado(sim) { tr.setAttribute('aria-expanded', sim ? 'true' : 'false'); }
      estado(false);
      d.addEventListener('focusin', function () { if (!d.classList.contains('fechado')) estado(true); });
      d.addEventListener('focusout', function (e) {
        if (!d.contains(e.relatedTarget)) { d.classList.remove('fechado'); estado(false); }
      });
      d.addEventListener('mouseenter', function () { d.classList.remove('fechado'); estado(true); });
      d.addEventListener('mouseleave', function () { estado(d.contains(document.activeElement)); });
      d.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { tr.focus(); d.classList.add('fechado'); estado(false); }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          d.classList.remove('fechado'); estado(true);
          var its = Array.prototype.slice.call(d.querySelectorAll('a'));
          var i = its.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
          if (its[i]) { e.preventDefault(); its[i].focus(); }
        }
      });
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      abrir(false);
      var d = a.closest('.navdrop');
      if (d) d.classList.add('fechado');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      esconder();
      if (nav.classList.contains('nav-open')) { abrir(false); tg.focus(); }
    });

    /* marca no menu a seção que está na tela (só links internos) */
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var alvos = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    if (!links.length) return;
    var espera = false;
    function marcar() {
      espera = false;
      var ref = nav.offsetHeight + 40, i, melhor = -1, topo = -Infinity;
      for (i = 0; i < alvos.length; i++) {
        if (!alvos[i]) continue;
        var y = alvos[i].getBoundingClientRect().top;
        if (y <= ref && y >= topo) { topo = y; melhor = i; }
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) melhor = alvos.length - 1;   /* fim da página */
      links.forEach(function (a, k) {
        a.classList.toggle('on', k === melhor);
        if (k === melhor) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', function () {
      if (!espera) { espera = true; requestAnimationFrame(marcar); }
    }, { passive: true });
    marcar();
  }

  function iniciar() {
    if (iniciado) return;
    menu();
    iniciado = true;
    aplicar();
  }

  window.Site = {
    idioma: idioma, t: t, rotulo: rotulo, num: num, aoTrocarIdioma: aoTrocarIdioma, iniciar: iniciar,
    esc: esc, pct: pct, url: url, data: data, dobrar: dobrar, tabela: tabela, verTabela: verTabela, dica: dica
  };
})();
