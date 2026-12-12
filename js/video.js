/* Vídeo em janela flutuante (picture-in-picture da própria página), com ampliação */
(function () {
  'use strict';
  var pip = null, origem = null;
  function botao(texto, rotulo, acao) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = texto; b.setAttribute('aria-label', rotulo);
    b.addEventListener('click', acao);
    return b;
  }
  function fechar() {
    if (!pip) return;
    pip.remove(); pip = null;
    if (origem) origem.focus();
  }
  function abrir(capa) {
    fechar();
    origem = capa;
    var titulo = capa.dataset.titulo;
    pip = document.createElement('div');
    pip.className = 'pip';
    pip.setAttribute('role', 'dialog');
    pip.setAttribute('aria-label', titulo);
    var barra = document.createElement('div');
    barra.className = 'pip__barra';
    var nome = document.createElement('span');
    nome.className = 'pip__titulo'; nome.textContent = titulo;
    var ampliar = botao('Ampliar', 'Ampliar o vídeo', function () {
      var grande = pip.classList.toggle('pip--grande');
      ampliar.textContent = grande ? 'Reduzir' : 'Ampliar';
      ampliar.setAttribute('aria-label', grande ? 'Reduzir o vídeo' : 'Ampliar o vídeo');
    });
    barra.append(nome, ampliar, botao('✕', 'Fechar o vídeo', fechar));
    var tela = document.createElement('div');
    tela.className = 'pip__tela';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + capa.dataset.video + '?autoplay=1&rel=0&playsinline=1';
    f.title = titulo;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    f.allowFullscreen = true;
    tela.appendChild(f);
    pip.append(barra, tela);
    document.body.appendChild(pip);
    ampliar.focus();
  }
  [].forEach.call(document.querySelectorAll('[data-video]'), function (c) {
    c.addEventListener('click', function () { abrir(c); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });
})();
