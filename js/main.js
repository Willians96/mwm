/**
 * scioTI — Scripts
 * Menu mobile, sombra do header no scroll, ano no rodapé e formulário de contato
 */

(function () {
  'use strict';

  const HEADER = document.getElementById('header');
  const NAV_TOGGLE = document.querySelector('.nav__toggle');
  const NAV_MENU = document.getElementById('nav-menu');
  const NAV_LINKS = document.querySelectorAll('.nav__menu a');
  const YEAR_EL = document.querySelector('[data-year]');
  const FORM = document.querySelector('.contact-form');

  /** Abre ou fecha o menu mobile */
  function setMenu(open) {
    if (!NAV_TOGGLE || !NAV_MENU) return;
    NAV_TOGGLE.setAttribute('aria-expanded', String(open));
    NAV_TOGGLE.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    NAV_MENU.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function toggleMenu() {
    setMenu(NAV_TOGGLE.getAttribute('aria-expanded') !== 'true');
  }

  /** Fecha o menu ao clicar em um link (mobile) ou ao apertar Esc */
  function initMenuClosing() {
    NAV_LINKS.forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 767px)').matches) setMenu(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /** Sombra no header quando a página é rolada */
  function initHeaderScroll() {
    if (!HEADER) return;
    function onScroll() {
      HEADER.classList.toggle('scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /** Ano atual no rodapé */
  function setFooterYear() {
    if (YEAR_EL) YEAR_EL.textContent = new Date().getFullYear();
  }

  /** Envio do formulário via FormSubmit (AJAX), com aviso na própria página */
  function initForm() {
    if (!FORM) return;
    const status = FORM.querySelector('.form-status');

    function show(message, type) {
      if (!status) return;
      status.textContent = message;
      status.className = 'form-status form-status--' + type;
    }

    FORM.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = FORM.querySelector('button[type="submit"]');
      const originalText = btn ? btn.textContent : '';
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Enviando...';
      }
      show('', 'ok');

      const formData = new FormData(FORM);
      fetch('https://formsubmit.co/ajax/scioinformatica@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: 'Novo contato pelo site scioTI',
          Nome: formData.get('name'),
          Email: formData.get('email'),
          WhatsApp: formData.get('phone'),
          Mensagem: formData.get('message')
        })
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Falha no envio');
          return res.json();
        })
        .then(function () {
          show('Mensagem enviada. Retornamos em breve.', 'ok');
          FORM.reset();
        })
        .catch(function () {
          show('Não foi possível enviar. Fale conosco pelo WhatsApp ou e-mail.', 'error');
        })
        .finally(function () {
          if (btn) {
            btn.disabled = false;
            btn.textContent = originalText;
          }
        });
    });
  }

  /** Inicialização */
  if (NAV_TOGGLE && NAV_MENU) {
    NAV_TOGGLE.addEventListener('click', toggleMenu);
    initMenuClosing();
  }
  initHeaderScroll();
  setFooterYear();
  initForm();
})();
