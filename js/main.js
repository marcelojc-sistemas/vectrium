/* VECTRIUM — V1 · interações leves, sem dependências */
(function () {
  'use strict';
  var topo = document.getElementById('topo');
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');

  // cabeçalho ganha fundo ao rolar
  function aoRolar() { topo.classList.toggle('rolou', window.scrollY > 30); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  // menu no celular
  function fecharMenu() { menu.classList.remove('aberto'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Abrir menu'); }
  btn.addEventListener('click', function () {
    var abrir = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrir);
    btn.setAttribute('aria-expanded', String(abrir));
    btn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) fecharMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fecharMenu(); fecharLightbox(); } });

  // ano do rodapé
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // entrada suave das seções e contadores
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var alvos = document.querySelectorAll('.secao h2, .card, .caso, .publico li, .ideia, .marco, .degrau, .citacao, .contato__lista');
  function contar(el) {
    var fim = parseFloat(el.dataset.conta), dec = parseInt(el.dataset.dec || '0', 10), t0 = null;
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1), v = fim * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toFixed(dec).replace('.', ',');
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
  if ('IntersectionObserver' in window && !reduzir) {
    alvos.forEach(function (el) { el.classList.add('revelar'); });
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('visivel');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    alvos.forEach(function (el) { io.observe(el); });

    var nums = document.querySelectorAll('[data-conta]');
    var ioN = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { contar(en.target); ioN.unobserve(en.target); } });
    }, { threshold: .6 });
    nums.forEach(function (el) { ioN.observe(el); });
  }

  // lightbox: abre a foto e navega entre as fotos da mesma seção
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img'), lbLeg = lb.querySelector('.lightbox__legenda');
  var lbCont = lb.querySelector('.lightbox__cont');
  var btAnt = lb.querySelector('.lightbox__nav--ant'), btProx = lb.querySelector('.lightbox__nav--prox');
  var grupo = [], pos = 0;
  function mostrar(i) {
    pos = (i + grupo.length) % grupo.length;
    var fig = grupo[pos], img = fig.querySelector('img'), cap = fig.querySelector('figcaption');
    lbImg.onerror = function () { lbImg.onerror = null; lbImg.src = img.currentSrc || img.src; };
    lbImg.src = img.dataset.grande || img.src; lbImg.alt = img.alt;
    lbLeg.textContent = cap ? cap.textContent : img.alt;
    var varias = grupo.length > 1;
    btAnt.hidden = btProx.hidden = !varias;
    lbCont.textContent = varias ? (pos + 1) + ' / ' + grupo.length : '';
  }
  function fecharLightbox() { lb.hidden = true; lbImg.src = ''; }
  document.addEventListener('click', function (e) {
    var fig = e.target.closest('.foto');
    if (!fig || !fig.querySelector('img') || lb.contains(fig)) return;
    var sec = fig.closest('section') || document.body;
    grupo = [].slice.call(sec.querySelectorAll('.foto')).filter(function (f) { return f.querySelector('img'); });
    mostrar(grupo.indexOf(fig));
    lb.hidden = false;
  });
  btAnt.addEventListener('click', function (e) { e.stopPropagation(); mostrar(pos - 1); });
  btProx.addEventListener('click', function (e) { e.stopPropagation(); mostrar(pos + 1); });
  lbImg.addEventListener('click', function (e) {
    if (grupo.length < 2) return;
    var r = lbImg.getBoundingClientRect();
    mostrar(e.clientX < r.left + r.width / 2 ? pos - 1 : pos + 1);
  });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lightbox__fechar')) fecharLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden || grupo.length < 2) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(pos - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(pos + 1); }
  });
  // toque: deslizar para os lados
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null || grupo.length < 2) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) mostrar(dx > 0 ? pos - 1 : pos + 1);
  });
})();
