/* Bahgat Ayman — portfolio v2. Progressive enhancement only: the site works without JS. */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header border once the page has scrolled */
  var header = doc.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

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

  /* Reveal on scroll. Siblings inside [data-stagger] enter one after another. */
  doc.querySelectorAll('[data-stagger]').forEach(function (group) {
    Array.prototype.forEach.call(group.querySelectorAll(':scope > .reveal'), function (el, i) {
      el.style.setProperty('--i', String(Math.min(i, 5)));
    });
  });
  var reveals = doc.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* Scroll-spy for in-page navigation (header nav, mobile nav, case study contents) */
  var spyLinks = doc.querySelectorAll('[data-spy] a[href*="#"]');
  if (spyLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    spyLinks.forEach(function (a) {
      var id = a.getAttribute('href').split('#')[1];
      var target = id && doc.getElementById(id);
      if (!target) return;
      (byId[id] = byId[id] || { el: target, links: [] }).links.push(a);
    });
    var setCurrent = function (id) {
      spyLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
      if (byId[id]) byId[id].links.forEach(function (a) { a.setAttribute('aria-current', 'true'); });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(byId).forEach(function (id) { spy.observe(byId[id].el); });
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
