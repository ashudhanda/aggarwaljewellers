// Mobile menu toggle: shows/hides the nav menu on small screens and keeps
// the button's aria-expanded state in sync for screen readers. The open
// state lives in a `.open` class (styled only inside the mobile media
// query), so inline styles can never leak onto the desktop layout when the
// viewport is resized while the menu is open.
(function () {
  'use strict';
  const btn = document.querySelector('.hamburger');
  const m = document.querySelector('.menu');
  if (!btn || !m) return;

  function setOpen(open) {
    m.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    // The label names the action the button will do next, so a screen
    // reader user hears "Close menu" while the menu is open, not "Menu".
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  }

  // Event targets are usually Elements, but a click can land on a node
  // without closest() (e.g. the document itself). Guard every lookup so
  // a stray target can never throw and kill the menu handlers.
  function closest(target, selector) {
    return target && typeof target.closest === 'function'
      ? target.closest(selector)
      : null;
  }

  btn.addEventListener('click', function () {
    setOpen(!m.classList.contains('open'));
  });

  // Tapping anywhere outside the open menu closes it, so a stray tap
  // doesn't leave the overlay covering the page. Clicks on the toggle
  // itself and inside the menu are excluded: the toggle has its own
  // handler above, and menu links close the menu via the handler below.
  document.addEventListener('click', function (e) {
    if (m.classList.contains('open') &&
        !closest(e.target, '.menu') && !closest(e.target, '.hamburger')) {
      setOpen(false);
    }
  });

  // Close the menu once a destination is chosen, so the user lands on the
  // section instead of staring at an open overlay.
  m.addEventListener('click', function (e) {
    if (closest(e.target, 'a')) setOpen(false);
  });

  // Escape closes the menu and returns focus to the toggle button. An
  // Escape that cancels an IME composition is aimed at the input method,
  // not the menu, so it leaves the menu and focus where they are.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !e.isComposing && m.classList.contains('open')) {
      setOpen(false);
      btn.focus();
    }
  });

  // Close the menu when keyboard focus leaves it (e.g. tabbing past the
  // last link onto page content), so an open menu never lingers behind
  // focus. Clicks already close it via the handlers above; this covers
  // the keyboard-only path, where no click fires. Focus moving between
  // links inside the menu, or back to the toggle button itself, leaves
  // it open: the button is the way back in.
  function closeIfFocusLeft(e) {
    if (m.classList.contains('open') &&
        !m.contains(e.relatedTarget) && e.relatedTarget !== btn) {
      setOpen(false);
    }
  }
  m.addEventListener('focusout', closeIfFocusLeft);

  // The toggle sits after the menu in the DOM, so tabbing forward from
  // it leaves the header entirely and the menu's own focusout above
  // never fires. Close the menu then too, unless focus is wrapping
  // back into the menu (Shift+Tab trap below).
  btn.addEventListener('focusout', closeIfFocusLeft);

  // Keep keyboard focus inside the open menu, so it never lands on page
  // content hidden behind the open overlay. The toggle sits after the
  // menu in the DOM, so natural tab order is links first, toggle last:
  // Tab from the toggle wraps to the first link and Shift+Tab from the
  // first link wraps to the toggle, while the other two ends already
  // move between link and toggle on their own. Only active while the
  // menu is open. The link list is static markup, so it is collected
  // once instead of on every Tab press.
  var menuLinks = Array.prototype.slice.call(m.querySelectorAll('a'));
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !m.classList.contains('open')) return;
    var focusables = menuLinks.concat(btn);
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var idx = focusables.indexOf(document.activeElement);
    if (idx === -1) {
      // Focus is outside the menu entirely (e.g. on <body> after tapping
      // the menu's padding): pull it back in instead of letting Tab walk
      // onto page content hidden behind the open overlay.
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (e.shiftKey && idx === 0) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && idx === focusables.length - 1) {
      e.preventDefault();
      first.focus();
    }
  });

  // Hash navigation that bypasses the menu links (browser Back/Forward,
  // or the brand link jumping to #main) fires no click inside the menu,
  // so close the overlay explicitly or it would keep covering the section
  // the user just navigated to.
  window.addEventListener('hashchange', function () {
    if (m.classList.contains('open')) setOpen(false);
  });

  // If the viewport grows past the mobile breakpoint (900px, see the
  // media query in style.css) while the menu is open, close it: the
  // desktop layout shows the menu inline, and a stale `.open` class
  // would leave aria-expanded="true" on a button that is now hidden.
  // The addListener branch is the Safari < 14 spelling of the same API.
  if (typeof window !== 'undefined' && window.matchMedia) {
    var mq = window.matchMedia('(min-width: 901px)');
    var onViewportChange = function (e) {
      if (e.matches && m.classList.contains('open')) setOpen(false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onViewportChange);
    else if (mq.addListener) mq.addListener(onViewportChange);
  }
})();

// Footer copyright year: keep it current without a yearly edit. The
// markup ships the current year as the no-JavaScript fallback; this only
// corrects it once the calendar moves on. Kept in its own IIFE so it
// still runs on a page where the menu elements are absent.
(function () {
  'use strict';
  var yearEl = document.getElementById('year');
  if (yearEl) {
    var printedYear = parseInt(yearEl.textContent, 10);
    var currentYear = new Date().getFullYear();
    // Only move the year forward: a visitor clock set to an earlier year
    // should not make the footer go backwards from the printed year.
    if (!isFinite(printedYear) || currentYear > printedYear) {
      yearEl.textContent = String(currentYear);
    }
  }
})();
