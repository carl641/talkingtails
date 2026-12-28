/* Talking Tails — small progressive-enhancement layer.
   Nothing here is required for the content to work: the menus are <details>,
   the program cards are a plain grid, and every link is a real link. */
(function () {
  'use strict';

  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* Header menus ---------------------------------------------------------- */
  /* Each menu opens on its own (it is a <details>). This keeps one open at a
     time, closes it on an outside click, on Escape and when focus moves on,
     and on a phone slides the panel under its own tab. */
  var nav = document.getElementById('primary-nav');
  var groups = nav ? nav.querySelectorAll('details.nav__group') : [];
  var phone = window.matchMedia('(max-width: 760px)');

  var placeMenu = function (group) {
    var panel = group.querySelector('.nav__menu');
    var tab = group.querySelector('summary');
    if (!panel || !tab) return;

    if (!phone.matches) {            /* desktop: CSS centres it under the tab */
      panel.style.removeProperty('--menu-left');
      panel.style.removeProperty('--tip');
      panel.classList.remove('has-tip');
      return;
    }

    /* The panel is positioned against the nav row; centre it on the tab, keep
       it inside the row, and shift the tip by however far it had to move. */
    var row = nav.getBoundingClientRect();
    var box = tab.getBoundingClientRect();
    var width = panel.offsetWidth;
    var centre = box.left + box.width / 2 - row.left;
    var left = Math.max(0, Math.min(centre - width / 2, row.width - width));
    panel.style.setProperty('--menu-left', left + 'px');
    panel.style.setProperty('--tip', (centre - (left + width / 2)) + 'px');
    panel.classList.add('has-tip');
  };

  var closeMenus = function (except) {
    each(groups, function (group) {
      if (group !== except) group.removeAttribute('open');
    });
  };

  each(groups, function (group) {
    group.addEventListener('toggle', function () {
      if (!group.open) return;
      closeMenus(group);             /* for browsers without <details name> */
      placeMenu(group);
    });

    group.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !group.open) return;
      group.removeAttribute('open');
      group.querySelector('summary').focus();
    });

    group.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !group.contains(e.relatedTarget)) group.removeAttribute('open');
    });
  });

  if (groups.length) {
    document.addEventListener('click', function (e) {
      var inside = e.target.closest && e.target.closest('details.nav__group');
      /* A click on a link inside a menu closes it too: for an in-page link the
         page does not reload, so the panel would otherwise stay over it. */
      if (!inside || e.target.closest('.nav__menu a')) closeMenus(null);
    });

    window.addEventListener('resize', function () {
      each(groups, function (group) { if (group.open) placeMenu(group); });
    });
  }

  /* Program carousel ------------------------------------------------------ */
  /* Turns a [data-carousel] grid of cards into the carousel: the chosen card
     in front, its neighbours dimmed either side, arrows and dots beneath.
     Runs before the scroll reveals are collected, because it takes the cards'
     own reveal off them and reveals the carousel as one piece instead. */
  var ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
              'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  each(document.querySelectorAll('[data-carousel]'), function (stage) {
    var cards = stage.querySelectorAll('.card');
    var count = cards.length;
    if (count < 3) return;

    var flow = document.createElement('div');
    flow.className = 'flow reveal';
    flow.setAttribute('role', 'group');
    flow.setAttribute('aria-roledescription', 'carousel');
    if (stage.getAttribute('aria-label')) {
      flow.setAttribute('aria-label', stage.getAttribute('aria-label'));
      stage.removeAttribute('aria-label');
    }
    stage.parentNode.insertBefore(flow, stage);
    flow.appendChild(stage);
    stage.className = 'flow__stage';

    var controls = document.createElement('div');
    controls.className = 'flow__nav';

    var button = function (label, html) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', label);
      b.innerHTML = html || '';
      return b;
    };

    var prev = button('Previous', ARROW);
    prev.firstChild.style.transform = 'rotate(180deg)';
    var next = button('Next', ARROW);
    var dots = document.createElement('div');
    dots.className = 'flow__dots';

    var current = 0;

    var show = function (index) {
      current = (index + count) % count;
      each(cards, function (card, k) {
        var away = (k - current + count) % count;
        var place = away === 0 ? '0' : away === 1 ? '1' : away === count - 1 ? '-1' : null;
        if (place === null) card.removeAttribute('data-p');
        else card.setAttribute('data-p', place);
        /* Only the front card can be reached; the rest are scenery. */
        card.inert = place !== '0';
        if (place === '0') card.removeAttribute('aria-hidden');
        else card.setAttribute('aria-hidden', 'true');
      });
      each(dots.children, function (dot, k) {
        if (k === current) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };

    each(cards, function (card, k) {
      card.classList.remove('reveal');
      card.style.removeProperty('--delay');
      var heading = card.querySelector('h3');
      var dot = button(heading ? heading.textContent : 'Card ' + (k + 1));
      dot.addEventListener('click', function () { show(k); });
      dots.appendChild(dot);
    });

    prev.addEventListener('click', function () { show(current - 1); });
    next.addEventListener('click', function () { show(current + 1); });

    controls.appendChild(prev);
    controls.appendChild(dots);
    controls.appendChild(next);
    flow.appendChild(controls);

    flow.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      else if (e.key === 'ArrowRight') show(current + 1);
    });

    /* Swipe, or tap a neighbour, to bring it forward. The neighbours are inert,
       so a tap on one arrives here on the stage: read the side from where it
       landed relative to the front card. */
    var startX = null;
    /* A mouse drag that starts on a photo would otherwise become the browser's
       own image drag and cancel the swipe. */
    stage.addEventListener('dragstart', function (e) { e.preventDefault(); });
    stage.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    stage.addEventListener('pointercancel', function () { startX = null; });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var moved = e.clientX - startX;
      startX = null;
      if (Math.abs(moved) > 40) { show(current + (moved < 0 ? 1 : -1)); return; }
      var front = cards[current].getBoundingClientRect();
      if (e.clientX < front.left) show(current - 1);
      else if (e.clientX > front.right) show(current + 1);
    });

    show(0);
  });

  /* Newsletter dialog ----------------------------------------------------- */
  var newsletter = document.getElementById('newsletter');

  if (newsletter) {
    var openNewsletter = function () {
      if (typeof newsletter.showModal === 'function') {
        newsletter.showModal();
      } else {
        newsletter.setAttribute('open', '');  /* no <dialog> support */
      }
    };

    var closeNewsletter = function () {
      if (typeof newsletter.close === 'function') {
        newsletter.close();
      } else {
        newsletter.removeAttribute('open');
      }
    };

    each(document.querySelectorAll('[data-newsletter-open]'), function (btn) {
      btn.addEventListener('click', openNewsletter);
    });

    each(document.querySelectorAll('[data-newsletter-close]'), function (btn) {
      btn.addEventListener('click', closeNewsletter);
    });

    /* Clicking the backdrop closes. The click lands on the dialog itself, so
       compare against its box to avoid catching clicks on its own padding. */
    newsletter.addEventListener('click', function (e) {
      if (e.target !== newsletter) return;
      var box = newsletter.getBoundingClientRect();
      var inside = e.clientX >= box.left && e.clientX <= box.right &&
                   e.clientY >= box.top && e.clientY <= box.bottom;
      if (!inside) closeNewsletter();
    });
  }

  /* Scroll reveals -------------------------------------------------------- */
  var reveals = document.querySelectorAll('.reveal');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reveals.length) return;

  if (reduced || !('IntersectionObserver' in window)) {
    each(reveals, function (el) { el.classList.add('is-in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  each(reveals, function (el) { io.observe(el); });
})();
