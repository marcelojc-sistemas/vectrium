/* Cartão de contato: QR Code, compartilhar e copiar o endereço */
(function () {
  'use strict';
  var URL_CARTAO = 'https://www.vectrium.com.br/';
  var qr = document.getElementById('qr');
  var aviso = document.querySelector('.aviso');
  var espera;
  function avisar(texto) {
    (qr.open ? qr : document.body).appendChild(aviso);
    aviso.textContent = texto;
    clearTimeout(espera);
    espera = setTimeout(function () { aviso.textContent = ''; }, 2500);
  }
  function copiar() {
    var ok = function () { avisar('Endereço copiado'); };
    var falhou = function () { avisar(URL_CARTAO); };
    if (navigator.clipboard) navigator.clipboard.writeText(URL_CARTAO).then(ok, falhou); else falhou();
  }
  document.getElementById('abrir-qr').addEventListener('click', function () { qr.showModal(); });
  qr.querySelector('.fechar').addEventListener('click', function () { qr.close(); });
  qr.addEventListener('click', function (e) { if (e.target === qr) qr.close(); });
  document.getElementById('copiar').addEventListener('click', copiar);
  [].forEach.call(document.querySelectorAll('[data-compartilhar]'), function (b) {
    b.addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: 'Marcelo Jorge da Cunha | VECTRIUM', url: URL_CARTAO }).catch(function () {});
      else copiar();
    });
  });
})();
