/* Bahgat Ayman — portfolio v2. Progressive enhancement only: the site works without JS. */
(function () {
  'use strict';

  var doc = document;

  /* Mobile menu */
  var toggle = doc.querySelector('.menu-toggle');
  var menu = doc.getElementById('mobile-nav');
  if (toggle && menu) {
    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', open);
      doc.documentElement.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 761px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* The ID card. Once the full card has scrolled away, the small one appears and
     says which side of Bahgat this section shows. It leaves when a section has no
     data-as (the contact section, where the back of the card is). */
  var root = doc.documentElement;
  var card = doc.querySelector('[data-id-card]');
  var rooms = doc.querySelectorAll('.room');
  var companion = doc.querySelector('.companion');
  if (card && companion && 'IntersectionObserver' in window) {
    var asText = companion.querySelector('[data-as-text]');
    var spyLinks = doc.querySelectorAll('[data-spy] a[href^="#"]');
    var room = null;

    var update = function () {
      var as = room && room.getAttribute('data-as');
      var cardGone = card.getBoundingClientRect().bottom < 60;
      if (as) {
        asText.textContent = as;
        companion.style.setProperty('--dot', room.getAttribute('data-dot'));
      }
      root.classList.toggle('card-away', cardGone && !!as);
      root.classList.toggle('past-hero', !!room && room !== rooms[0]);
      root.classList.toggle('at-contact', !!room && room.id === 'contact');
    };

    new IntersectionObserver(update, { rootMargin: '-60px 0px 0px 0px' }).observe(card);

    var roomWatch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        room = e.target;
        var nav = room.getAttribute('data-nav');
        spyLinks.forEach(function (a) {
          if (nav && a.getAttribute('href') === '#' + nav) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
        update();
      });
    }, { rootMargin: '-35% 0px -64% 0px' });
    rooms.forEach(function (r) { roomWatch.observe(r); });
  }

  /* Contact form: validates, sends to FormSubmit's AJAX endpoint, shows loading / success / error.
     Without JS the form still posts to FormSubmit's standard endpoint (its own thank-you page). */
  var form = doc.getElementById('contact-form');
  if (form && window.fetch) {
    var fields = {
      name: doc.getElementById('cf-name'),
      mobile: doc.getElementById('cf-mobile'),
      message: doc.getElementById('cf-message')
    };
    var honey = doc.getElementById('cf-company');
    var alertBox = doc.getElementById('cf-alert');
    var submit = form.querySelector('.btn-submit');
    var label = submit.querySelector('.btn-label');
    var success = doc.getElementById('cf-success');
    var successText = doc.getElementById('cf-success-text');
    var count = doc.getElementById('cf-count');
    var sending = false;
    var attempted = false;

    var rules = {
      name: function (v) {
        if (!v) return 'Please enter your name.';
        if (v.length < 2) return 'Your name looks too short.';
        return '';
      },
      mobile: function (v) {
        if (!v) return 'Please enter your mobile number.';
        var digits = v.replace(/[\s\-().]/g, '');
        if (!/^\+?\d{8,15}$/.test(digits)) return 'Please enter a valid mobile number, for example +20 10 1234 5678.';
        return '';
      },
      message: function (v) {
        if (!v) return 'Please write a short message.';
        if (v.length < 10) return 'Please add a little more detail (at least 10 characters).';
        return '';
      }
    };

    var check = function (key) {
      var input = fields[key];
      var msg = rules[key](input.value.trim());
      var err = doc.getElementById(input.id + '-error');
      err.textContent = msg;
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      return !msg;
    };

    Object.keys(fields).forEach(function (key) {
      fields[key].addEventListener('blur', function () { if (attempted || fields[key].value) check(key); });
      fields[key].addEventListener('input', function () { if (fields[key].hasAttribute('aria-invalid')) check(key); });
    });
    if (count) {
      var updateCount = function () { count.textContent = fields.message.value.length + ' / 2000'; };
      fields.message.addEventListener('input', updateCount);
      updateCount();
    }

    var setSending = function (on) {
      sending = on;
      submit.disabled = on;
      submit.setAttribute('aria-busy', String(on));
      label.textContent = on ? 'Sending…' : 'Send Message';
    };

    var showError = function () {
      var name = fields.name.value.trim();
      var body = encodeURIComponent(fields.message.value.trim() + '\n\n' + name + '\n' + fields.mobile.value.trim());
      alertBox.innerHTML =
        '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg>' +
        '<span>Your message couldn\u2019t be sent right now. Please try again in a moment, or reach me directly by ' +
        '<a href="mailto:bahgatayman10@gmail.com?subject=' + encodeURIComponent('Message from bahgatayma.me') + '&body=' + body + '">email</a> or ' +
        '<a href="https://wa.me/201210801600?text=' + encodeURIComponent(fields.message.value.trim()) + '" target="_blank" rel="noopener">WhatsApp</a>. Your text is still in the form.</span>';
      alertBox.hidden = false;
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      attempted = true;
      alertBox.hidden = true;

      var invalid = Object.keys(fields).filter(function (key) { return !check(key); });
      if (invalid.length) { fields[invalid[0]].focus(); return; }

      var name = fields.name.value.trim();
      var done = function () {
        form.reset();
        if (count) count.textContent = '0 / 2000';
        attempted = false;
        successText.textContent = 'Thanks, ' + name.split(/\s+/)[0] + '. I\u2019ll get back to you on the number you left.';
        form.hidden = true;
        success.hidden = false;
        success.focus();
      };

      // Bots fill the hidden field: pretend it worked, send nothing.
      if (honey && honey.value) { done(); return; }

      setSending(true);
      var controller = 'AbortController' in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (controller) controller.abort(); }, 15000);

      fetch(form.getAttribute('data-endpoint'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          'Name': name,
          'Mobile number': fields.mobile.value.trim(),
          'Message': fields.message.value.trim(),
          '_subject': 'New message from bahgatayma.me — ' + name,
          '_template': 'table',
          '_captcha': 'false'
        }),
        signal: controller ? controller.signal : undefined
      })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; }); })
        .then(function (r) {
          if (r.ok && String(r.data.success) === 'true') done();
          else showError();
        })
        .catch(showError)
        .then(function () { clearTimeout(timer); setSending(false); });
    });

    doc.getElementById('cf-again').addEventListener('click', function () {
      success.hidden = true;
      form.hidden = false;
      fields.name.focus();
    });
  }
})();
