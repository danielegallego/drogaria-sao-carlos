/* =====================================================================
   Drogaria São Carlos — comportamento das páginas (sem bibliotecas)
   Todos os componentes seguem os padrões do WAI-ARIA Authoring Practices.
   ===================================================================== */
(function () {
  'use strict';

  var DADOS = window.SERENA || { produtos: [], categorias: [], departamentos: [], frete: 0 };
  var raiz = document.documentElement;

  /* ---------------------------------------------------------------
     Armazenamento seguro (localStorage pode falhar em alguns contextos)
     --------------------------------------------------------------- */
  var memoria = {};
  var guardar = {
    ler: function (chave, padrao) {
      try {
        var v = localStorage.getItem('serena:' + chave);
        if (v !== null) return JSON.parse(v);
      } catch (e) { /* usa a memória */ }
      return Object.prototype.hasOwnProperty.call(memoria, chave) ? memoria[chave] : padrao;
    },
    salvar: function (chave, valor) {
      memoria[chave] = valor;
      try { localStorage.setItem('serena:' + chave, JSON.stringify(valor)); } catch (e) { /* ignora */ }
    },
    apagar: function (chave) {
      delete memoria[chave];
      try { localStorage.removeItem('serena:' + chave); } catch (e) { /* ignora */ }
    }
  };

  /* ---------------------------------------------------------------
     Utilidades
     --------------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function brl(v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function semAcento(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); }
  function produtoPorId(id) { return DADOS.produtos.filter(function (p) { return p.id === id; })[0]; }
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function departamentoPorId(id) { return DADOS.departamentos.filter(function (d) { return d.id === id; })[0]; }
  function categoriaPorId(id) { return DADOS.categorias.filter(function (c) { return c.id === id; })[0]; }
  /* Nome com a dose (remédios) ou só o nome (demais produtos) */
  function nomeProduto(p) { return p.dose ? p.nome + ' ' + p.dose : p.nome; }
  function apresDe(p, qtd) { return p.apresentacoes.filter(function (a) { return a.qtd === qtd; })[0] || p.apresentacoes[0]; }
  /* Unidade de venda de cada produto: caixa, frasco, tubo, pote... (com o gênero, para "um"/"uma") */
  function unidades(p, n) { return plural(n, p.unidade[0], p.unidade[1]); }
  function umaUnidade(p) { return (p.unidade[2] === 'f' ? 'Uma ' : 'Um ') + p.unidade[0]; }
  function precisaReceita(c) { return c.some(function (i) { var p = produtoPorId(i.id); return p && p.receita; }); }

  var ICONES = {
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    erro: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.4" fill="currentColor"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.5" r="1.4" fill="currentColor"/></svg>'
  };

  /* Região de anúncios para leitores de tela (aria-live) */
  var anuncio = $('#anuncio');
  function anunciar(msg) {
    if (!anuncio) return;
    anuncio.textContent = '';
    window.setTimeout(function () { anuncio.textContent = msg; }, 60);
  }

  /* ---------------------------------------------------------------
     1. Barra de acessibilidade (role="toolbar", setas ← →)
     --------------------------------------------------------------- */
  var NIVEIS = ['90%', '100%', '115%', '130%', '150%', '175%', '200%'];
  var PADRAO = 1;

  function nivelAtual() {
    var n = parseInt(raiz.getAttribute('data-fonte'), 10);
    return isNaN(n) ? PADRAO : n;
  }
  function aplicarFonte(n, avisar) {
    n = Math.max(0, Math.min(NIVEIS.length - 1, n));
    raiz.setAttribute('data-fonte', String(n));
    guardar.salvar('fonte', n);
    var rotulo = $('#nivel-fonte');
    if (rotulo) rotulo.textContent = 'Texto: ' + NIVEIS[n];
    var menos = $('[data-acao="diminuir"]'), mais = $('[data-acao="aumentar"]');
    if (menos) menos.setAttribute('aria-disabled', String(n === 0));
    if (mais) mais.setAttribute('aria-disabled', String(n === NIVEIS.length - 1));
    if (avisar) anunciar('Tamanho do texto: ' + NIVEIS[n] + '.');
  }
  function aplicarContraste(ligado, avisar) {
    if (ligado) raiz.setAttribute('data-contraste', 'alto'); else raiz.removeAttribute('data-contraste');
    guardar.salvar('contraste', ligado);
    var b = $('[data-acao="contraste"]');
    if (b) b.setAttribute('aria-pressed', String(ligado));
    if (avisar) anunciar(ligado ? 'Alto contraste ligado.' : 'Alto contraste desligado.');
  }

  function iniciarBarraAcessibilidade() {
    var barra = $('.barra-acess[role="toolbar"]');
    if (!barra) return;
    var botoes = $$('button', barra);
    aplicarFonte(nivelAtual(), false);
    aplicarContraste(raiz.getAttribute('data-contraste') === 'alto', false);

    // tabindex móvel: só um botão da barra entra na ordem do Tab
    function focar(i) {
      botoes.forEach(function (b, j) { b.tabIndex = j === i ? 0 : -1; });
      botoes[i].focus();
    }
    botoes.forEach(function (b, j) { b.tabIndex = j === 0 ? 0 : -1; });
    barra.addEventListener('keydown', function (e) {
      var i = botoes.indexOf(document.activeElement);
      if (i < 0) return;
      var n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % botoes.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + botoes.length) % botoes.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = botoes.length - 1;
      if (n !== null) { e.preventDefault(); focar(n); }
    });
    barra.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      botoes.forEach(function (x) { x.tabIndex = x === b ? 0 : -1; });
      var acao = b.getAttribute('data-acao');
      if (acao === 'diminuir') {
        if (nivelAtual() === 0) anunciar('O texto já está no menor tamanho.'); else aplicarFonte(nivelAtual() - 1, true);
      } else if (acao === 'aumentar') {
        if (nivelAtual() === NIVEIS.length - 1) anunciar('O texto já está no maior tamanho.'); else aplicarFonte(nivelAtual() + 1, true);
      } else if (acao === 'padrao') {
        aplicarFonte(PADRAO, true);
      } else if (acao === 'contraste') {
        aplicarContraste(raiz.getAttribute('data-contraste') !== 'alto', true);
      } else if (acao === 'libras') {
        var vl = document.querySelector('[vw-access-button]');
        if (vl && window.VLibras) { vl.click(); anunciar('Tradutor de Libras aberto.'); }
        else anunciar('O tradutor de Libras ainda não carregou. Verifique a internet e tente de novo em alguns segundos.');
      }
    });
  }

  /* ---------------------------------------------------------------
     2. Menu Categorias: padrão "disclosure" de navegação (WAI-ARIA APG).
     O botão tem aria-expanded e aria-controls. O painel tem uma lista de
     departamentos; cada um é um link seguido de uma lista aninhada rotulada
     pelo link (aria-labelledby). Não usamos role="menu": o APG o reserva
     para menus de aplicativo, e em navegação de site ele muda o modo de
     leitura dos leitores de tela.
     Teclado: ↓ no botão abre e vai ao primeiro link; ↑/↓ andam pelos links;
     ←/→ pulam de departamento; Home/End vão ao primeiro e ao último link;
     Esc fecha e devolve o foco ao botão; Tab segue a ordem normal e, ao
     sair do painel, ele fecha.
     --------------------------------------------------------------- */
  function iniciarSubmenus() {
    $$('[data-submenu]').forEach(function (botao) {
      var painel = document.getElementById(botao.getAttribute('aria-controls'));
      if (!painel) return;
      function links() { return $$('a', painel); }
      function inicios() { return $$('.link-dep', painel); }
      function abrir(focarPrimeiro) {
        botao.setAttribute('aria-expanded', 'true');
        painel.hidden = false;
        if (focarPrimeiro) links()[0].focus();
      }
      function fechar(devolverFoco) {
        botao.setAttribute('aria-expanded', 'false');
        painel.hidden = true;
        if (devolverFoco) botao.focus();
      }
      botao.addEventListener('click', function () {
        if (botao.getAttribute('aria-expanded') === 'true') fechar(false); else abrir(false);
      });
      botao.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); abrir(true); }
        else if (e.key === 'Escape') fechar(true);
      });
      painel.addEventListener('keydown', function (e) {
        var ls = links(), i = ls.indexOf(document.activeElement);
        if (e.key === 'Escape') { e.preventDefault(); fechar(true); return; }
        if (i < 0) return;
        var cab = inicios(), atual = 0;
        cab.forEach(function (c, k) { if (ls.indexOf(c) <= i) atual = k; });
        var alvo = null;
        if (e.key === 'ArrowDown') alvo = ls[(i + 1) % ls.length];
        else if (e.key === 'ArrowUp') alvo = ls[(i - 1 + ls.length) % ls.length];
        else if (e.key === 'ArrowRight') alvo = cab[(atual + 1) % cab.length];
        else if (e.key === 'ArrowLeft') alvo = cab[(atual - 1 + cab.length) % cab.length];
        else if (e.key === 'Home') alvo = ls[0];
        else if (e.key === 'End') alvo = ls[ls.length - 1];
        if (!alvo) return;
        e.preventDefault();
        alvo.focus();
      });
      document.addEventListener('click', function (e) {
        if (!botao.contains(e.target) && !painel.contains(e.target)) fechar(false);
      });
      painel.addEventListener('focusout', function (e) {
        if (e.relatedTarget && !painel.contains(e.relatedTarget) && e.relatedTarget !== botao) fechar(false);
      });
    });
  }

  /* ---------------------------------------------------------------
     3. Grupo de opções personalizado (role="radiogroup" / role="radio")
     Setas movem e marcam; Espaço e Enter marcam; Tab sai do grupo.
     --------------------------------------------------------------- */
  function iniciarRadiogroup(grupo, aoMudar) {
    var radios = $$('[role="radio"]', grupo);
    function marcar(r, focar, avisar) {
      radios.forEach(function (x) {
        var sim = x === r;
        x.setAttribute('aria-checked', String(sim));
        x.tabIndex = sim ? 0 : -1;
      });
      if (focar) r.focus();
      grupo.removeAttribute('aria-invalid');
      if (aoMudar) aoMudar(r.getAttribute('data-valor'), r, avisar);
    }
    var marcado = radios.filter(function (r) { return r.getAttribute('aria-checked') === 'true'; })[0];
    radios.forEach(function (r) { r.tabIndex = -1; });
    (marcado || radios[0]).tabIndex = 0;

    grupo.addEventListener('click', function (e) {
      var r = e.target.closest('[role="radio"]');
      if (r) marcar(r, true, true);
    });
    grupo.addEventListener('keydown', function (e) {
      var r = e.target.closest('[role="radio"]');
      if (!r) return;
      var i = radios.indexOf(r), n = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % radios.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + radios.length) % radios.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = radios.length - 1;
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); marcar(r, false, true); return; }
      if (n !== null) { e.preventDefault(); marcar(radios[n], true, true); }
    });
    return {
      valor: function () {
        var m = radios.filter(function (r) { return r.getAttribute('aria-checked') === 'true'; })[0];
        return m ? m.getAttribute('data-valor') : null;
      },
      primeiro: function () { return radios.filter(function (r) { return r.tabIndex === 0; })[0] || radios[0]; },
      marcarValor: function (v) {
        var r = radios.filter(function (x) { return x.getAttribute('data-valor') === v; })[0];
        if (r) marcar(r, false, false);
      }
    };
  }

  /* ---------------------------------------------------------------
     4. Abas (tablist / tab / tabpanel) — ativação automática pelas setas
     --------------------------------------------------------------- */
  function iniciarAbas() {
    $$('[role="tablist"]').forEach(function (lista) {
      var abas = $$('[role="tab"]', lista);
      function ativar(aba, focar) {
        abas.forEach(function (a) {
          var sim = a === aba;
          a.setAttribute('aria-selected', String(sim));
          a.tabIndex = sim ? 0 : -1;
          document.getElementById(a.getAttribute('aria-controls')).hidden = !sim;
        });
        if (focar) aba.focus();
      }
      lista.addEventListener('click', function (e) {
        var a = e.target.closest('[role="tab"]');
        if (a) ativar(a, false);
      });
      lista.addEventListener('keydown', function (e) {
        var i = abas.indexOf(document.activeElement), n = null;
        if (i < 0) return;
        if (e.key === 'ArrowRight') n = (i + 1) % abas.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + abas.length) % abas.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = abas.length - 1;
        if (n !== null) { e.preventDefault(); ativar(abas[n], true); }
      });
    });
  }

  /* ---------------------------------------------------------------
     5. Sanfona (botão com aria-expanded + aria-controls)
     --------------------------------------------------------------- */
  function iniciarSanfonas() {
    $$('[data-sanfona]').forEach(function (b) {
      var painel = document.getElementById(b.getAttribute('aria-controls'));
      b.addEventListener('click', function () {
        var aberto = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', String(!aberto));
        painel.hidden = aberto;
      });
    });
  }

  /* ---------------------------------------------------------------
     6. Leitura em voz alta (Web Speech API) com controles de mídia
     --------------------------------------------------------------- */
  function iniciarLeitura() {
    var grupo = $('[data-leitura]');
    if (!grupo) return;
    var bOuvir = $('[data-ler="ouvir"]', grupo), bPausa = $('[data-ler="pausar"]', grupo), bParar = $('[data-ler="parar"]', grupo);
    var status = $('.leitura-status', grupo);
    var sintese = window.speechSynthesis;
    if (!sintese || typeof window.SpeechSynthesisUtterance !== 'function') {
      [bOuvir, bPausa, bParar].forEach(function (b) { b.disabled = true; });
      status.textContent = 'Seu navegador não tem leitura em voz alta. Você pode usar o tradutor de Libras ou o leitor de tela do seu aparelho.';
      return;
    }
    var estado = 'parado';
    function atualizar(novo, msg) {
      estado = novo;
      bOuvir.disabled = estado !== 'parado';
      bPausa.disabled = estado === 'parado';
      bParar.disabled = estado === 'parado';
      bPausa.textContent = estado === 'pausado' ? 'Continuar' : 'Pausar';
      status.textContent = msg || '';
    }
    function textoDaPagina() {
      var main = $('#conteudo');
      var partes = [];
      $$('h1, h2, h3, p, li, dt, dd, legend, label, [role="radio"], th, td', main).forEach(function (el) {
        if (el.closest('[data-leitura], [data-nao-ler], [hidden]')) return;
        if (el.offsetParent === null) return;
        if (el.parentElement && el.parentElement.closest('p, li, dt, dd, label, [role="radio"], td, th, h1, h2, h3') ) return;
        var t = (el.innerText || '').replace(/\s+/g, ' ').trim();
        if (t) partes.push(t);
      });
      return partes;
    }
    function vozPortugues() {
      var vozes = sintese.getVoices();
      return vozes.filter(function (v) { return /^pt[-_]BR/i.test(v.lang); })[0] ||
             vozes.filter(function (v) { return /^pt/i.test(v.lang); })[0] || null;
    }
    bOuvir.addEventListener('click', function () {
      sintese.cancel();
      var partes = textoDaPagina();
      var voz = vozPortugues();
      partes.forEach(function (t, i) {
        var u = new SpeechSynthesisUtterance(t);
        u.lang = 'pt-BR';
        u.rate = 0.95;
        if (voz) u.voice = voz;
        if (i === partes.length - 1) u.onend = function () { if (estado !== 'parado') atualizar('parado', 'Leitura terminada.'); };
        sintese.speak(u);
      });
      atualizar('lendo', voz ? 'Lendo a página.' : 'Lendo a página. Seu aparelho pode não ter voz em português.');
    });
    bPausa.addEventListener('click', function () {
      if (estado === 'lendo') { sintese.pause(); atualizar('pausado', 'Leitura pausada.'); }
      else if (estado === 'pausado') { sintese.resume(); atualizar('lendo', 'Lendo a página.'); }
    });
    bParar.addEventListener('click', function () { sintese.cancel(); atualizar('parado', 'Leitura parada.'); bOuvir.focus(); });
    window.addEventListener('pagehide', function () { sintese.cancel(); });
    atualizar('parado', '');
  }

  /* ---------------------------------------------------------------
     7. Interruptor (role="switch")
     --------------------------------------------------------------- */
  function iniciarInterruptor(botao, aoMudar) {
    botao.addEventListener('click', function () {
      var ligado = botao.getAttribute('aria-checked') !== 'true';
      botao.setAttribute('aria-checked', String(ligado));
      $('.estado', botao).textContent = ligado ? 'Ligado' : 'Desligado';
      if (aoMudar) aoMudar(ligado);
    });
  }

  /* ---------------------------------------------------------------
     Conta opcional: o menu mostra "Minha conta" quando a pessoa entrou
     --------------------------------------------------------------- */
  function contaAtual() { return guardar.ler('conta', null); }
  function iniciarConta() {
    var c = contaAtual();
    $$('[data-conta-rotulo]').forEach(function (el) { el.textContent = c ? 'Minha conta' : 'Entrar'; });
  }

  /* ---------------------------------------------------------------
     8. Carrinho
     --------------------------------------------------------------- */
  var MAX_CAIXAS = 6;
  function lerCarrinho() { return guardar.ler('carrinho', []); }
  function salvarCarrinho(c) { guardar.salvar('carrinho', c); atualizarContador(); }
  function precoDe(item) {
    var p = produtoPorId(item.id);
    return p ? apresDe(p, item.apres).preco : 0;
  }
  function totalCaixas(c) { return c.reduce(function (s, i) { return s + i.caixas; }, 0); }
  function subtotal(c) { return c.reduce(function (s, i) { return s + precoDe(i) * i.caixas; }, 0); }
  function nomeItem(item) {
    var p = produtoPorId(item.id);
    return nomeProduto(p) + ' (' + apresDe(p, item.apres).rotulo + ')';
  }
  function atualizarContador() {
    var n = totalCaixas(lerCarrinho());
    $$('[data-contador]').forEach(function (el) { el.textContent = String(n); });
    $$('[data-contador-rotulo]').forEach(function (el) { el.textContent = n === 1 ? 'item' : 'itens'; });
  }

  function htmlResumo(c, comFrete) {
    var sub = subtotal(c);
    var h = '<h2 id="titulo-resumo">Resumo do pedido</h2><ul class="mini-itens">';
    c.forEach(function (i) { h += '<li>' + i.caixas + ' × ' + esc(nomeItem(i)) + '</li>'; });
    h += '</ul><dl class="linhas-valor"><dt>Produtos</dt><dd>' + brl(sub) + '</dd>' +
         '<dt>Entrega (valor fixo)</dt><dd>' + brl(DADOS.frete) + '</dd>' +
         '<dt class="total">Total</dt><dd class="total">' + brl(sub + (comFrete === false ? 0 : DADOS.frete)) + '</dd></dl>';
    return h;
  }
  function preencherResumoLateral() {
    var r = $('[data-resumo]');
    if (r) r.innerHTML = htmlResumo(lerCarrinho());
  }

  /* Bloqueia as etapas da compra quando o carrinho está vazio */
  function exigirItens() {
    var vazio = lerCarrinho().length === 0;
    var aviso = $('[data-sem-itens]'), conteudo = $('[data-conteudo-etapa]');
    if (aviso) aviso.hidden = !vazio;
    if (conteudo) conteudo.hidden = vazio;
    return !vazio;
  }

  /* ---------------------------------------------------------------
     9. Máscaras e validações de campos
     --------------------------------------------------------------- */
  function aplicarMascara(valor, padrao) {
    var d = valor.replace(/\D/g, ''), out = '', i = 0;
    for (var k = 0; k < padrao.length && i < d.length; k++) {
      out += padrao[k] === '0' ? d[i++] : padrao[k];
    }
    return out;
  }
  function ligarMascara(input, padrao) {
    input.addEventListener('input', function () {
      var pos = input.selectionStart || 0;
      var digitosAntes = input.value.slice(0, pos).replace(/\D/g, '').length;
      input.value = aplicarMascara(input.value, padrao);
      var p = 0, vistos = 0;
      while (p < input.value.length && vistos < digitosAntes) { if (/\d/.test(input.value[p])) vistos++; p++; }
      try { input.setSelectionRange(p, p); } catch (e) { /* ignora */ }
    });
  }
  function ligarMascaraMoeda(input) {
    input.addEventListener('input', function () {
      var d = input.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 7);
      input.value = d ? 'R$ ' + (parseInt(d, 10) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '';
    });
  }
  function valorMoeda(txt) { var d = String(txt || '').replace(/\D/g, ''); return d ? parseInt(d, 10) / 100 : 0; }

  function cpfValido(c) {
    c = c.replace(/\D/g, '');
    if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
    var s = 0, d1, d2, i;
    for (i = 0; i < 9; i++) s += +c[i] * (10 - i);
    d1 = (s * 10) % 11; if (d1 === 10) d1 = 0;
    if (d1 !== +c[9]) return false;
    s = 0;
    for (i = 0; i < 10; i++) s += +c[i] * (11 - i);
    d2 = (s * 10) % 11; if (d2 === 10) d2 = 0;
    return d2 === +c[10];
  }

  function mostrarErro(campo, msg) {
    var el = document.getElementById('erro-' + campo.id) || document.getElementById('erro-' + campo.getAttribute('data-campo'));
    if (msg) {
      campo.setAttribute('aria-invalid', 'true');
      if (el) { el.hidden = false; $('span', el).textContent = msg; }
    } else {
      campo.removeAttribute('aria-invalid');
      if (el) { el.hidden = true; $('span', el).textContent = ''; }
    }
  }
  function mostrarResumoErros(caixa, erros) {
    if (!erros.length) { caixa.hidden = true; caixa.innerHTML = ''; return; }
    var h = ICONES.erro + '<div class="caixa-corpo"><h2 id="titulo-erros">' +
      (erros.length === 1 ? 'Corrija 1 campo para continuar' : 'Corrija ' + erros.length + ' campos para continuar') +
      '</h2><ul>';
    erros.forEach(function (e) { h += '<li><a href="#' + e.alvo + '">' + esc(e.msg) + '</a></li>'; });
    caixa.innerHTML = h + '</ul></div>';
    caixa.hidden = false;
    $$('a', caixa).forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var alvo = document.getElementById(a.getAttribute('href').slice(1));
        if (alvo) alvo.focus();
      });
    });
    caixa.focus();
  }

  /* ---------------------------------------------------------------
     10. Páginas
     --------------------------------------------------------------- */
  var paginas = {};

  /* Busca, departamentos e filtros.
     Os filtros são caixas de marcar nativas dentro de <fieldset>/<legend>.
     A lista só muda quando a pessoa aperta "Aplicar filtros" (nada muda
     sozinho ao marcar uma caixa). Depois de aplicar, o foco vai para o
     título dos resultados, que diz quantos produtos foram encontrados. */
  function etiquetaProduto(p) {
    if (p.receita) return '<p class="etiqueta-receita">' + ICONES.info + ' Precisa de receita</p>';
    if (p.tipo === 'medicamento') return '<p class="etiqueta-livre">Venda sem receita</p>';
    return '';
  }
  paginas.busca = function () {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get('q') || '').trim();
    var cats = params.getAll('categoria').filter(categoriaPorId);
    var dep = departamentoPorId(params.get('departamento'));
    // Endereços antigos (busca.html?categoria=pressao) continuam funcionando
    if (!dep && cats.length) dep = departamentoPorId(categoriaPorId(cats[0]).departamento);
    if (dep) cats = cats.filter(function (c) { return categoriaPorId(c).departamento === dep.id; });
    var receitas = params.getAll('receita').filter(function (r) { return r === 'sim' || r === 'nao'; });
    if (q) dep = null;
    var titulo = $('#titulo-busca'), descricao = $('#descricao-busca'), contagem = $('#contagem');
    var lista = $('#resultados'), tituloRes = $('#titulo-resultados'), ativos = $('#filtros-ativos');
    var semRes = $('#sem-resultados'), semFiltro = $('#sem-filtro');
    var form = $('#filtros'), grupos = $('#grupos-filtro'), trilha = $('#trilha-busca');
    var campo = $('#campo-busca');
    if (campo && q) campo.value = q;

    function nomesFiltros() {
      var n = cats.map(function (c) { return categoriaPorId(c).nome; });
      if (receitas.indexOf('sim') >= 0) n.push('Precisa de receita');
      if (receitas.indexOf('nao') >= 0) n.push('Não precisa de receita');
      return n;
    }
    function caixaFiltro(nome, valor, rotulo, n) {
      var id = 'filtro-' + nome + '-' + valor;
      return '<div class="caixa-marcar"><input type="checkbox" id="' + id + '" name="' + nome + '" value="' + valor + '">' +
        '<label for="' + id + '">' + esc(rotulo) + ' <span class="qtd-filtro">(' + plural(n, 'produto', 'produtos') + ')</span></label></div>';
    }
    function montarFiltros() {
      $('#filtro-departamento').value = dep.id;
      var doDep = DADOS.produtos.filter(function (p) { return p.departamento === dep.id; });
      var h = '<fieldset><legend>' + esc(dep.rotuloFiltro) + '</legend>';
      dep.categorias.forEach(function (c) {
        h += caixaFiltro('categoria', c.id, c.nome, doDep.filter(function (p) { return p.categoria === c.id; }).length);
      });
      h += '</fieldset>';
      var com = doDep.filter(function (p) { return p.receita; }).length;
      if (com > 0 && com < doDep.length) {
        h += '<fieldset><legend>Receita</legend>' + caixaFiltro('receita', 'sim', 'Precisa de receita', com) +
          caixaFiltro('receita', 'nao', 'Não precisa de receita', doDep.length - com) + '</fieldset>';
      }
      grupos.innerHTML = h;
      form.hidden = false;
    }
    function sincronizarCaixas() {
      $$('input[type="checkbox"]', form).forEach(function (cb) {
        cb.checked = (cb.name === 'categoria' ? cats : receitas).indexOf(cb.value) >= 0;
      });
    }
    function atualizarEndereco() {
      var u = new URLSearchParams();
      u.set('departamento', dep.id);
      cats.forEach(function (c) { u.append('categoria', c); });
      receitas.forEach(function (r) { u.append('receita', r); });
      try { window.history.replaceState(null, '', 'busca.html?' + u.toString()); } catch (e) { /* ignora */ }
    }
    function marcarMenuAtual() {
      $$('#submenu-categorias a').forEach(function (a) { a.removeAttribute('aria-current'); });
      var alvo = null;
      if (dep && !receitas.length && cats.length === 0) alvo = $('#submenu-categorias [data-dep="' + dep.id + '"]');
      else if (dep && !receitas.length && cats.length === 1) alvo = $('#submenu-categorias [data-cat="' + cats[0] + '"]');
      else if (!dep && !params.has('q')) alvo = $('#submenu-categorias [data-todos]');
      if (alvo) alvo.setAttribute('aria-current', 'page');
    }
    function render(focar) {
      var termo = semAcento(q);
      var res = DADOS.produtos.filter(function (p) {
        if (q) return semAcento(p.nome + ' ' + p.dose + ' ' + p.busca).indexOf(termo) >= 0;
        if (dep && p.departamento !== dep.id) return false;
        if (cats.length && cats.indexOf(p.categoria) < 0) return false;
        if (receitas.length && receitas.indexOf(p.receita ? 'sim' : 'nao') < 0) return false;
        return true;
      });
      var filtros = dep ? nomesFiltros() : [];
      tituloRes.textContent = res.length ? plural(res.length, 'produto encontrado', 'produtos encontrados') : 'Nenhum produto encontrado';
      ativos.hidden = !filtros.length;
      ativos.textContent = filtros.length ? 'Filtros em uso: ' + filtros.join(', ') + '.' : '';
      semFiltro.hidden = !(dep && !res.length);
      semRes.hidden = !(q && !res.length);
      if (q && !res.length) $('#termo-vazio').textContent = q;
      lista.innerHTML = res.map(function (p) {
        var menor = p.apresentacoes[0];
        return '<li class="resultado"><img src="img/' + p.imagem + '" alt="' + esc(p.alt) + '" width="480" height="360">' +
          '<div><h3>' + esc(nomeProduto(p)) + '</h3>' + etiquetaProduto(p) +
          '<p>' + esc(p.resumo) + '</p>' +
          '<p><strong>' + esc(menor.desc) + ': ' + brl(menor.preco) + '</strong></p>' +
          '<a class="botao-sec botao-pequeno" href="produto-' + p.id + '.html">Ver detalhes de ' + esc(nomeProduto(p)) + '</a></div></li>';
      }).join('');
      if (dep) document.title = dep.nome + (filtros.length ? ': ' + filtros.join(', ').toLowerCase() : '') + ' — Drogaria São Carlos';
      marcarMenuAtual();
      if (focar) tituloRes.focus();
    }

    var atual;
    if (q) {
      atual = 'Busca por “' + q + '”';
      titulo.textContent = 'Resultado da busca por “' + q + '”';
      document.title = 'Busca por “' + q + '” — Drogaria São Carlos';
    } else if (dep) {
      atual = dep.nome;
      titulo.textContent = dep.nome;
      descricao.textContent = dep.descricao;
      descricao.hidden = false;
      montarFiltros();
      sincronizarCaixas();
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        cats = $$('input[name="categoria"]:checked', form).map(function (cb) { return cb.value; });
        receitas = $$('input[name="receita"]:checked', form).map(function (cb) { return cb.value; });
        atualizarEndereco();
        render(true);
      });
      $('#limpar-filtros').addEventListener('click', function () {
        cats = []; receitas = [];
        sincronizarCaixas();
        atualizarEndereco();
        render(true);
      });
    } else {
      atual = 'Todos os produtos';
      titulo.textContent = 'Todos os produtos';
      document.title = 'Todos os produtos — Drogaria São Carlos';
    }
    $('ol', trilha).innerHTML = '<li><a href="index.html">Início</a></li><li aria-current="page">' + esc(atual) + '</li>';
    trilha.hidden = false;
    if (params.has('q') && !q) contagem.textContent = 'Você não digitou o nome do produto. Abaixo estão todos os produtos.';
    render(false);
  };

  /* Produto */
  paginas.produto = function () {
    var area = $('[data-produto]');
    var p = produtoPorId(area.getAttribute('data-produto'));
    var qtdEl = $('#qtd'), totalEl = $('#total-produto');
    var caixas = 1, apres = parseInt(area.getAttribute('data-apres'), 10) || p.apresentacoes[0].qtd;
    var bMenos = $('[data-qtd="menos"]'), bMais = $('[data-qtd="mais"]');

    function precoAtual() { return apresDe(p, apres).preco; }
    function atualizar(avisar) {
      qtdEl.textContent = String(caixas);
      totalEl.textContent = brl(precoAtual() * caixas);
      bMenos.setAttribute('aria-disabled', String(caixas === 1));
      bMais.setAttribute('aria-disabled', String(caixas === MAX_CAIXAS));
      if (avisar) anunciar(unidades(p, caixas) + ' de ' + apresDe(p, apres).rotulo + '. Total: ' + brl(precoAtual() * caixas) + '.');
    }
    var grupo = $('#grupo-caixa');
    if (grupo) iniciarRadiogroup(grupo, function (v, r, avisar) { apres = parseInt(v, 10); atualizar(avisar); });
    bMenos.addEventListener('click', function () {
      if (caixas === 1) { anunciar('O mínimo é 1 ' + p.unidade[0] + '.'); return; }
      caixas--; atualizar(true);
    });
    bMais.addEventListener('click', function () {
      if (caixas === MAX_CAIXAS) { anunciar('O máximo por pedido é ' + MAX_CAIXAS + ' ' + p.unidade[1] + '.'); return; }
      caixas++; atualizar(true);
    });
    $('#adicionar').addEventListener('click', function () {
      var c = lerCarrinho();
      var existente = c.filter(function (i) { return i.id === p.id && i.apres === apres; })[0];
      if (existente) existente.caixas = Math.min(MAX_CAIXAS, existente.caixas + caixas);
      else c.push({ id: p.id, apres: apres, caixas: caixas });
      salvarCarrinho(c);
      var n = totalCaixas(c);
      var caixa = $('#confirmacao-adicao');
      $('#texto-adicao').textContent = 'Você colocou ' + unidades(p, caixas) + ' de ' + nomeProduto(p) +
        ' (' + apresDe(p, apres).rotulo + ') no carrinho. Agora o carrinho tem ' + plural(n, 'item', 'itens') + '.';
      caixa.hidden = false;
      anunciar('Adicionado ao carrinho. O carrinho tem ' + plural(n, 'item', 'itens') + '.');
    });
    atualizar(false);
  };

  /* Etapa 1 — Carrinho */
  paginas.carrinho = function () {
    var lista = $('#itens'), vazio = $('#carrinho-vazio'), conteudo = $('#carrinho-cheio');
    var desfazer = null;
    var status = $('#status-carrinho');

    function render() {
      var c = lerCarrinho();
      vazio.hidden = c.length > 0;
      conteudo.hidden = c.length === 0;
      lista.innerHTML = c.map(function (i, idx) {
        var p = produtoPorId(i.id), nome = nomeItem(i);
        return '<li class="item-carrinho">' +
          '<img src="img/' + p.imagem + '" alt="' + esc(p.alt) + '" width="480" height="360">' +
          '<div><h2>' + esc(nomeProduto(p)) + '</h2><p>' + esc(apresDe(p, i.apres).desc) + ' · ' + brl(precoDe(i)) + ' cada</p>' +
          '<div class="item-acoes"><span class="rotulo sr-only" id="rq-' + idx + '">Quantidade de ' + p.unidade[1] + ' de ' + esc(nome) + '</span>' +
          '<div class="quantidade" role="group" aria-labelledby="rq-' + idx + '">' +
          '<button type="button" data-acao-item="menos" data-idx="' + idx + '" aria-label="' + umaUnidade(p) + ' a menos de ' + esc(nome) + '" aria-disabled="' + (i.caixas === 1) + '">−</button>' +
          '<span class="qtd-valor" aria-hidden="true">' + i.caixas + '</span>' +
          '<button type="button" data-acao-item="mais" data-idx="' + idx + '" aria-label="' + umaUnidade(p) + ' a mais de ' + esc(nome) + '" aria-disabled="' + (i.caixas === MAX_CAIXAS) + '">+</button></div>' +
          '<span class="sr-only">' + unidades(p, i.caixas) + '</span>' +
          '<button type="button" class="botao-texto" data-acao-item="remover" data-idx="' + idx + '" aria-label="Remover ' + esc(nome) + '">Remover</button></div></div>' +
          '<p class="item-preco">' + brl(precoDe(i) * i.caixas) + '</p></li>';
      }).join('');
      $('[data-resumo]').innerHTML = htmlResumo(c);
    }

    lista.addEventListener('click', function (e) {
      var b = e.target.closest('[data-acao-item]');
      if (!b) return;
      var c = lerCarrinho(), idx = parseInt(b.getAttribute('data-idx'), 10), item = c[idx], pi = produtoPorId(item.id);
      var acao = b.getAttribute('data-acao-item');
      if (acao === 'menos') {
        if (item.caixas === 1) { anunciar('O mínimo é 1 ' + pi.unidade[0] + '. Para tirar do carrinho, use o botão Remover.'); return; }
        item.caixas--;
      } else if (acao === 'mais') {
        if (item.caixas === MAX_CAIXAS) { anunciar('O máximo por pedido é ' + MAX_CAIXAS + ' ' + pi.unidade[1] + '.'); return; }
        item.caixas++;
      } else if (acao === 'remover') {
        desfazer = { item: item, idx: idx };
        c.splice(idx, 1);
        salvarCarrinho(c);
        render();
        status.innerHTML = ICONES.ok + '<div class="caixa-corpo"><p>Você removeu ' + esc(nomeItem(item)) + ' do carrinho.</p>' +
          '<button type="button" class="botao-sec botao-pequeno" id="desfazer">Desfazer: colocar de volta</button></div>';
        status.hidden = false;
        $('#desfazer').focus();
        anunciar('Item removido. Use o botão Desfazer para colocar de volta.');
        return;
      }
      salvarCarrinho(c);
      render();
      var mesmo = $('[data-acao-item="' + acao + '"][data-idx="' + idx + '"]');
      if (mesmo) mesmo.focus();
      anunciar(unidades(pi, item.caixas) + ' de ' + nomeItem(item) + '. Total do pedido: ' + brl(subtotal(c) + DADOS.frete) + '.');
    });
    status.addEventListener('click', function (e) {
      if (e.target.id !== 'desfazer' || !desfazer) return;
      var c = lerCarrinho();
      c.splice(Math.min(desfazer.idx, c.length), 0, desfazer.item);
      salvarCarrinho(c);
      var nome = nomeItem(desfazer.item);
      desfazer = null;
      render();
      status.innerHTML = ICONES.ok + '<div class="caixa-corpo"><p>' + esc(nome) + ' voltou para o carrinho.</p></div>';
      $('#titulo-carrinho').focus();
      anunciar(nome + ' voltou para o carrinho.');
    });
    render();
  };

  /* Etapa 2 — Receita */
  paginas.receita = function () {
    if (!exigirItens()) return;
    preencherResumoLateral();
    var carrinho = lerCarrinho();
    // Sem item que exija receita, a etapa só avisa e oferece seguir (as 5 etapas continuam iguais)
    if (!precisaReceita(carrinho)) {
      $('#receita-necessaria').hidden = true;
      $('#receita-dispensada').hidden = false;
      return;
    }
    var nomes = [];
    carrinho.forEach(function (i) {
      var p = produtoPorId(i.id);
      if (p.receita && nomes.indexOf(nomeProduto(p)) < 0) nomes.push(nomeProduto(p));
    });
    $('#itens-receita').innerHTML = nomes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    var pedido = guardar.ler('pedido', {});
    var input = $('#arquivo-receita'), escolhido = $('#arquivo-escolhido'), form = $('#form-receita');
    var TIPOS = ['image/jpeg', 'image/png', 'application/pdf'];
    var arquivoValido = null;
    function tamanho(b) { return b < 1024 * 1024 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1024 / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' MB'; }
    if (pedido.receita) {
      escolhido.textContent = 'Arquivo já escolhido: ' + pedido.receita.nome + ' (' + pedido.receita.tamanho + '). Você pode continuar ou escolher outro arquivo.';
    }
    function validar(f) {
      if (!f) return pedido.receita ? '' : 'Escolha a foto ou o arquivo da receita para continuar.';
      var ext = (f.name.split('.').pop() || '').toLowerCase();
      if (TIPOS.indexOf(f.type) < 0 && ['jpg', 'jpeg', 'png', 'pdf'].indexOf(ext) < 0) return 'O arquivo “' + f.name + '” não é foto nem PDF. Escolha um arquivo JPG, PNG ou PDF.';
      if (f.size > 10 * 1024 * 1024) return 'O arquivo tem ' + tamanho(f.size) + '. O limite é 10 MB. Tire uma foto com menos resolução ou envie um PDF.';
      return '';
    }
    input.addEventListener('change', function () {
      var f = input.files[0];
      var msg = validar(f);
      mostrarErro(input, msg);
      if (!msg && f) {
        arquivoValido = { nome: f.name, tamanho: tamanho(f.size) };
        escolhido.textContent = 'Arquivo escolhido: ' + f.name + ' (' + tamanho(f.size) + ').';
        anunciar('Arquivo escolhido: ' + f.name + '.');
      } else {
        arquivoValido = null;
        escolhido.textContent = '';
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = validar(input.files[0]);
      mostrarErro(input, msg);
      if (msg) { input.focus(); return; }
      if (arquivoValido) pedido.receita = arquivoValido;
      guardar.salvar('pedido', pedido);
      window.location.href = 'entrega.html';
    });
  };

  /* Etapa 3 — Entrega */
  function janelasEntrega() {
    var hoje = new Date(), dias = [], d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    while (dias.length < 2) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) dias.push(new Date(d)); }
    var fmt = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    var amanha = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + 1);
    function nome(dt) {
      var s = fmt.format(dt);
      if (dt.getTime() === amanha.getTime()) return 'Amanhã, ' + s;
      return s.charAt(0).toUpperCase() + s.slice(1);
    }
    function id(dt, turno) { return dt.toISOString().slice(0, 10) + '-' + turno; }
    return [
      { id: id(dias[0], 'manha'), dia: nome(dias[0]), faixa: 'Das 8h às 12h' },
      { id: id(dias[0], 'tarde'), dia: nome(dias[0]), faixa: 'Das 13h às 18h' },
      { id: id(dias[1], 'manha'), dia: nome(dias[1]), faixa: 'Das 8h às 12h' }
    ];
  }

  paginas.entrega = function () {
    if (!exigirItens()) return;
    preencherResumoLateral();
    var pedido = guardar.ler('pedido', {});
    var form = $('#form-entrega'), resumoErros = $('#resumo-erros');
    var f = {
      nome: $('#nome'), cpf: $('#cpf'), celular: $('#celular'), cep: $('#cep'), rua: $('#rua'),
      numero: $('#numero'), complemento: $('#complemento'), bairro: $('#bairro'), cidade: $('#cidade'), uf: $('#uf')
    };
    ligarMascara(f.cpf, '000.000.000-00');
    ligarMascara(f.celular, '(00) 00000-0000');
    ligarMascara(f.cep, '00000-000');

    // horários de entrega (radiogroup personalizado)
    var janelas = janelasEntrega();
    var grupo = $('#grupo-janela');
    grupo.innerHTML = janelas.map(function (j) {
      return '<div class="opcao" role="radio" aria-checked="false" data-valor="' + j.id + '">' +
        '<span class="marcador" aria-hidden="true"></span><span class="opcao-titulo">' + esc(j.dia) + '</span>' +
        '<span class="opcao-desc">' + esc(j.faixa) + '</span></div>';
    }).join('');
    var rg = iniciarRadiogroup(grupo, function (v, r, avisar) {
      var erro = $('#erro-janela'); erro.hidden = true; $('span', erro).textContent = '';
      if (avisar) anunciar('Escolhido: ' + r.innerText.replace(/\s+/g, ' ') + '.');
    });

    // preenche o que já foi digitado antes (voltar não apaga nada);
    // com conta, usa o endereço da última compra quando ainda não há nada digitado
    var salvo = pedido.entrega || {};
    var ultimo = guardar.ler('ultimoPedido', null);
    if (!pedido.entrega && contaAtual() && ultimo && ultimo.entrega) {
      salvo = ultimo.entrega;
      var aviso = $('#status-conta');
      if (aviso) { aviso.hidden = false; $('p', aviso).textContent = 'Você entrou na sua conta, então preenchemos com os dados da sua última compra. Confira antes de continuar.'; }
    }
    Object.keys(f).forEach(function (k) { if (salvo[k]) f[k].value = salvo[k]; });
    if (salvo.janela) rg.marcarValor(salvo.janela.id);

    // busca do endereço pelo CEP, só quando a pessoa pede (sem mudança inesperada)
    var statusCep = $('#status-cep');
    $('#buscar-cep').addEventListener('click', function () {
      var cep = f.cep.value.replace(/\D/g, '');
      if (cep.length !== 8) {
        mostrarErro(f.cep, 'O CEP tem 8 números. Exemplo: 13560-970.');
        f.cep.focus();
        return;
      }
      mostrarErro(f.cep, '');
      statusCep.textContent = 'Buscando o endereço…';
      var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      var tempo = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
      fetch('https://viacep.com.br/ws/' + cep + '/json/', ctrl ? { signal: ctrl.signal } : {})
        .then(function (r) { return r.json(); })
        .then(function (d) {
          clearTimeout(tempo);
          if (d.erro) { statusCep.textContent = 'Não encontramos este CEP. Confira os números ou preencha o endereço abaixo.'; return; }
          if (d.logradouro) f.rua.value = d.logradouro;
          if (d.bairro) f.bairro.value = d.bairro;
          if (d.localidade) f.cidade.value = d.localidade;
          if (d.uf) f.uf.value = d.uf;
          statusCep.textContent = 'Endereço preenchido: ' + [d.logradouro, d.bairro, d.localidade + '/' + d.uf].filter(Boolean).join(', ') + '. Confira e digite o número.';
        })
        .catch(function () {
          clearTimeout(tempo);
          statusCep.textContent = 'Não foi possível buscar o endereço agora. Preencha os campos abaixo.';
        });
    });

    var tentou = false;
    var regras = {
      nome: function (v) {
        if (!v.trim()) return 'Digite o nome completo de quem vai receber.';
        if (v.trim().split(/\s+/).length < 2) return 'Digite também o sobrenome.';
        return '';
      },
      cpf: function (v) {
        var d = v.replace(/\D/g, '');
        if (!d) return 'Digite o CPF.';
        if (d.length !== 11) return 'O CPF tem 11 números. Você digitou ' + plural(d.length, 'número', 'números') + '.';
        if (!cpfValido(d)) return 'Este número de CPF não é válido. Confira no seu documento.';
        return '';
      },
      celular: function (v) {
        var d = v.replace(/\D/g, '');
        if (!d) return 'Digite o número do celular com DDD.';
        if (d.length !== 11 || d[2] !== '9') return 'O celular tem 11 números com o DDD e começa com 9 depois do DDD. Exemplo: (16) 99123-4567.';
        return '';
      },
      cep: function (v) {
        var d = v.replace(/\D/g, '');
        if (!d) return 'Digite o CEP.';
        if (d.length !== 8) return 'O CEP tem 8 números. Exemplo: 13560-970.';
        return '';
      },
      rua: function (v) { return v.trim() ? '' : 'Digite o nome da rua ou avenida.'; },
      numero: function (v) { return v.trim() ? '' : 'Digite o número da casa ou do prédio. Se não tiver número, escreva S/N.'; },
      bairro: function (v) { return v.trim() ? '' : 'Digite o bairro.'; },
      cidade: function (v) { return v.trim() ? '' : 'Digite a cidade.'; },
      uf: function (v) { return v ? '' : 'Escolha o estado.'; }
    };
    function validarCampo(k) { var m = regras[k](f[k].value); mostrarErro(f[k], m); return m; }
    Object.keys(regras).forEach(function (k) {
      f[k].addEventListener('blur', function () { if (tentou) validarCampo(k); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      tentou = true;
      var erros = [];
      Object.keys(regras).forEach(function (k) {
        var m = validarCampo(k);
        if (m) erros.push({ alvo: f[k].id, msg: m });
      });
      var jv = rg.valor(), erroJanela = $('#erro-janela');
      if (!jv) {
        grupo.setAttribute('aria-invalid', 'true');
        erroJanela.hidden = false;
        $('span', erroJanela).textContent = 'Escolha quando você quer receber.';
        var alvo = rg.primeiro();
        if (!alvo.id) alvo.id = 'primeira-janela';
        erros.push({ alvo: alvo.id, msg: 'Escolha quando você quer receber.' });
      } else {
        grupo.removeAttribute('aria-invalid');
        erroJanela.hidden = true;
        $('span', erroJanela).textContent = '';
      }
      if (erros.length) { mostrarResumoErros(resumoErros, erros); return; }
      resumoErros.hidden = true;
      var dados = {};
      Object.keys(f).forEach(function (k) { dados[k] = f[k].value.trim(); });
      dados.janela = janelas.filter(function (j) { return j.id === jv; })[0];
      pedido.entrega = dados;
      guardar.salvar('pedido', pedido);
      window.location.href = 'pagamento.html';
    });
  };

  /* Etapa 4 — Pagamento */
  var FORMAS = {
    pix: 'Pix',
    cartao: 'Cartão na entrega (débito ou crédito)',
    dinheiro: 'Dinheiro na entrega'
  };
  paginas.pagamento = function () {
    if (!exigirItens()) return;
    preencherResumoLateral();
    var pedido = guardar.ler('pedido', {});
    var total = subtotal(lerCarrinho()) + DADOS.frete;
    var blocoTroco = $('#bloco-troco'), troco = $('#troco'), erroForma = $('#erro-forma');
    ligarMascaraMoeda(troco);
    var grupo = $('#grupo-forma');
    var rg = iniciarRadiogroup(grupo, function (v, r, avisar) {
      erroForma.hidden = true;
      $('span', erroForma).textContent = '';
      blocoTroco.hidden = v !== 'dinheiro';
      if (avisar) anunciar('Escolhido: ' + FORMAS[v] + '.' + (v === 'dinheiro' ? ' Apareceu um campo opcional para troco, logo abaixo.' : ''));
    });
    if (pedido.pagamento) {
      rg.marcarValor(pedido.pagamento.forma);
      if (pedido.pagamento.troco) troco.value = pedido.pagamento.troco;
    }
    $('#form-pagamento').addEventListener('submit', function (e) {
      e.preventDefault();
      var forma = rg.valor();
      if (!forma) {
        grupo.setAttribute('aria-invalid', 'true');
        erroForma.hidden = false;
        $('span', erroForma).textContent = 'Escolha uma forma de pagamento.';
        rg.primeiro().focus();
        return;
      }
      if (forma === 'dinheiro' && troco.value) {
        var v = valorMoeda(troco.value);
        if (v <= total) {
          mostrarErro(troco, 'O valor para troco precisa ser maior que o total do pedido (' + brl(total) + '). Se não precisar de troco, deixe em branco.');
          troco.focus();
          return;
        }
      }
      mostrarErro(troco, '');
      pedido.pagamento = { forma: forma, troco: forma === 'dinheiro' ? troco.value : '' };
      guardar.salvar('pedido', pedido);
      window.location.href = 'revisao.html';
    });
  };

  /* Etapa 5 — Revisão */
  function cpfParcial(c) { var d = c.replace(/\D/g, ''); return d.length === 11 ? '***.' + d.slice(3, 6) + '.' + d.slice(6, 9) + '-**' : c; }
  paginas.revisao = function () {
    if (!exigirItens()) return;
    var pedido = guardar.ler('pedido', {});
    var c = lerCarrinho();
    var faltando = [];
    var exigeReceita = precisaReceita(c);
    if (exigeReceita && !pedido.receita) faltando.push('<a href="receita.html">Etapa 2: enviar a receita</a>');
    if (!pedido.entrega) faltando.push('<a href="entrega.html">Etapa 3: dados e endereço de entrega</a>');
    if (!pedido.pagamento) faltando.push('<a href="pagamento.html">Etapa 4: forma de pagamento</a>');
    var aviso = $('#falta-etapa');
    if (faltando.length) {
      aviso.innerHTML = ICONES.erro + '<div class="caixa-corpo"><h2>Ainda falta preencher</h2><ul>' +
        faltando.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
      aviso.hidden = false;
      $('#revisao').hidden = true;
      return;
    }
    var en = pedido.entrega, pg = pedido.pagamento;
    var sub = subtotal(c);
    $('#rev-itens').innerHTML = '<ul class="mini-itens">' + c.map(function (i) {
      return '<li>' + i.caixas + ' × ' + esc(nomeItem(i)) + ' — ' + brl(precoDe(i) * i.caixas) + '</li>';
    }).join('') + '</ul><dl class="linhas-valor"><dt>Produtos</dt><dd>' + brl(sub) + '</dd><dt>Entrega (valor fixo)</dt><dd>' +
      brl(DADOS.frete) + '</dd><dt class="total">Total a pagar</dt><dd class="total">' + brl(sub + DADOS.frete) + '</dd></dl>';
    if (exigeReceita) {
      $('#rev-receita').innerHTML = '<p>' + esc(pedido.receita.nome) + ' (' + esc(pedido.receita.tamanho) + ')</p>';
    } else {
      $('#rev-receita').innerHTML = '<p>Não é necessária: nenhum item do pedido precisa de receita.</p>';
      $('#alterar-receita').hidden = true;
    }
    $('#rev-entrega').innerHTML = '<dl class="dados-revisao">' +
      '<dt>Quem recebe</dt><dd>' + esc(en.nome) + '</dd>' +
      '<dt>CPF</dt><dd>' + esc(cpfParcial(en.cpf)) + '</dd>' +
      '<dt>Celular</dt><dd>' + esc(en.celular) + '</dd>' +
      '<dt>Endereço</dt><dd>' + esc(en.rua + ', ' + en.numero + (en.complemento ? ' — ' + en.complemento : '')) + '<br>' +
      esc(en.bairro + ', ' + en.cidade + '/' + en.uf + ' — CEP ' + en.cep) + '</dd>' +
      '<dt>Quando</dt><dd>' + esc(en.janela.dia + ', ' + en.janela.faixa.toLowerCase()) + '</dd></dl>';
    $('#rev-pagamento').innerHTML = '<p>' + esc(FORMAS[pg.forma]) + (pg.troco ? ' — troco para ' + esc(pg.troco) : '') + '</p>';
    $('#confirmar').addEventListener('click', function () {
      var numero = 'DSC-' + String(Date.now()).slice(-6);
      guardar.salvar('ultimoPedido', {
        numero: numero, itens: c, total: sub + DADOS.frete, entrega: en, pagamento: pg, receita: exigeReceita
      });
      guardar.salvar('carrinho', []);
      guardar.apagar('pedido');
      window.location.href = 'confirmacao.html';
    });
  };

  /* Confirmação */
  paginas.confirmacao = function () {
    var ped = guardar.ler('ultimoPedido', null);
    if (!ped) { $('#sem-pedido').hidden = false; $('#com-pedido').hidden = true; return; }
    $('#numero-pedido').textContent = ped.numero;
    $('#quando-entrega').textContent = ped.entrega.janela.dia + ', ' + ped.entrega.janela.faixa.toLowerCase();
    $('#celular-aviso').textContent = ped.entrega.celular;
    if (ped.receita === false) $('#texto-conferencia').textContent = 'conferimos o seu pedido';
    $('#total-final').textContent = brl(ped.total);
    $('#forma-final').textContent = FORMAS[ped.pagamento.forma] + (ped.pagamento.troco ? ' (troco para ' + ped.pagamento.troco + ')' : '');
    if (ped.pagamento.forma === 'pix') {
      $('#bloco-pix').hidden = false;
      $('#codigo-pix').textContent = '00020126PROTOTIPO.DSC.SEM.VALOR.' + ped.numero + '5303986540' + ped.total.toFixed(2);
      $('#copiar-pix').addEventListener('click', function () {
        var txt = $('#codigo-pix').textContent, st = $('#status-pix');
        function ok() { st.textContent = 'Código copiado. Agora abra o aplicativo do seu banco e cole na opção Pix Copia e Cola.'; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(ok, function () { st.textContent = 'Não foi possível copiar. Selecione o código e copie manualmente.'; });
        } else { st.textContent = 'Seu navegador não permite copiar automaticamente. Selecione o código e copie manualmente.'; }
      });
    }
    var lembrete = $('#lembrete');
    var ligado = guardar.ler('lembrete', false);
    lembrete.setAttribute('aria-checked', String(ligado));
    $('.estado', lembrete).textContent = ligado ? 'Ligado' : 'Desligado';
    iniciarInterruptor(lembrete, function (v) {
      guardar.salvar('lembrete', v);
      $('#status-lembrete').textContent = v ? 'Lembrete ligado. Você vai receber uma mensagem no celular 25 dias depois da entrega.' : 'Lembrete desligado. Você não vai receber mensagem.';
    });
    $('#imprimir').addEventListener('click', function () { window.print(); });
  };

  /* Entrar (opcional) */
  paginas.entrar = function () {
    var semConta = $('[data-sem-conta]'), comConta = $('[data-com-conta]');
    var email = $('#email'), senha = $('#senha'), mostrar = $('#mostrar-senha');
    // "Continuar" volta para a página de onde a pessoa veio, se for deste site
    try {
      var ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.origin === window.location.origin && !/entrar\.html$/.test(ref.pathname)) {
        $$('[data-voltar]').forEach(function (a) { a.href = ref.href; });
      }
    } catch (e) { /* mantém o início */ }
    function mostrarEstado(focar) {
      var c = contaAtual();
      semConta.hidden = !!c;
      comConta.hidden = !c;
      if (c) $('#email-conta').textContent = c.email;
      iniciarConta();
      if (focar) $('#titulo-entrar').focus();
    }
    mostrar.addEventListener('click', function () {
      var ver = mostrar.getAttribute('aria-pressed') !== 'true';
      mostrar.setAttribute('aria-pressed', String(ver));
      senha.type = ver ? 'text' : 'password';
      anunciar(ver ? 'Senha visível.' : 'Senha escondida.');
    });
    $('#form-entrar').addEventListener('submit', function (e) {
      e.preventDefault();
      var erros = [];
      var v = email.value.trim();
      var mEmail = !v ? 'Digite o seu e-mail.' : (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Este e-mail parece incompleto. Exemplo: nome@email.com.' : '');
      var mSenha = !senha.value ? 'Digite a sua senha.' : (senha.value.length < 6 ? 'A senha tem pelo menos 6 caracteres.' : '');
      mostrarErro(email, mEmail); mostrarErro(senha, mSenha);
      if (mEmail) erros.push(email);
      if (mSenha) erros.push(senha);
      if (erros.length) { erros[0].focus(); return; }
      guardar.salvar('conta', { email: v });   // a senha nunca é guardada
      senha.value = '';
      $('#titulo-entrar').setAttribute('tabindex', '-1');
      mostrarEstado(true);
      anunciar('Você entrou como ' + v + '.');
    });
    $('#sair-conta').addEventListener('click', function () {
      guardar.apagar('conta');
      mostrarEstado(false);
      email.focus();
      anunciar('Você saiu da conta.');
    });
    mostrarEstado(false);
  };

  /* ---------------------------------------------------------------
     Inicialização
     --------------------------------------------------------------- */
  function iniciar() {
    iniciarBarraAcessibilidade();
    iniciarSubmenus();
    iniciarAbas();
    iniciarSanfonas();
    iniciarLeitura();
    iniciarConta();
    atualizarContador();
    var pagina = document.body.getAttribute('data-pagina');
    if (paginas[pagina]) paginas[pagina]();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
