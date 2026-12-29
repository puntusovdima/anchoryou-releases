/* AnchorYou release page — no external requests, no analytics. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Quiet reveal for sections. Everything is visible without JS or with reduced motion.
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { observer.observe(el); });
    // Safety net so content can never stay hidden if the observer does not fire.
    window.setTimeout(function () {
      revealItems.forEach(function (el) { el.classList.add('is-in'); });
    }, 2200);
  }

  // Header: transparent over the hero, solid once scrolled, and folds away while
  // reading down so the page gets the full viewport. Any upward scroll brings it back.
  var header = document.querySelector('[data-header]');
  if (header) {
    var lastHeaderY = window.scrollY;
    var headerTicking = false;
    var updateHeader = function () {
      var y = Math.max(0, window.scrollY);
      var atTop = y <= 16;
      header.classList.toggle('is-scrolled', !atTop);
      if (reduceMotion || atTop) {
        header.classList.remove('is-hidden');
        lastHeaderY = y;
      } else if (y > lastHeaderY + 8 && y > 88) {
        header.classList.add('is-hidden');
        lastHeaderY = y;
      } else if (y < lastHeaderY - 8) {
        header.classList.remove('is-hidden');
        lastHeaderY = y;
      }
      headerTicking = false;
    };
    window.addEventListener('scroll', function () {
      if (!headerTicking) {
        headerTicking = true;
        window.requestAnimationFrame(updateHeader);
      }
    }, { passive: true });
    updateHeader();
  }

  // Clickable app preview tabs (keyboard + screen-reader accessible).
  var tablist = document.querySelector('[data-tabs]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    function selectTab(tab, moveFocus) {
      tabs.forEach(function (candidate) {
        var selected = candidate === tab;
        candidate.setAttribute('aria-selected', selected ? 'true' : 'false');
        candidate.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(candidate.getAttribute('aria-controls'));
        if (!panel) return;
        panel.hidden = !selected;
        panel.classList.remove('is-entering');
        if (selected && !reduceMotion) {
          // Restart the short fade without adding a dependency.
          void panel.offsetWidth;
          panel.classList.add('is-entering');
        }
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { selectTab(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === 'Home') next = tabs[0];
        else if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          selectTab(next, true);
        }
      });
    });
  }

  // Copy buttons for repo URL, fingerprint and certificate.
  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value).then(function () { return true; }, function () { return legacyCopy(value); });
    }
    return Promise.resolve(legacyCopy(value));
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy') || '';
      var live = document.getElementById(btn.getAttribute('data-live') || 'copy-status');
      var name = btn.getAttribute('data-label') || value;
      copyText(value).then(function (ok) {
        btn.textContent = ok ? 'Copied' : 'Copy failed';
        if (live) {
          live.textContent = ok
            ? 'Copied ' + name + ' to clipboard.'
            : 'Could not copy automatically. Select the text and copy it manually.';
        }
        window.setTimeout(function () { btn.textContent = label; }, 2000);
      });
    });
  });

  // Share this page (native share sheet where available, otherwise copy the link).
  var shareBtn = document.querySelector('[data-share]');
  if (shareBtn) {
    var shareLabel = shareBtn.textContent;
    shareBtn.addEventListener('click', function () {
      var url = shareBtn.getAttribute('data-share');
      if (navigator.share) {
        navigator.share({ title: 'AnchorYou — free app for free minds', url: url }).catch(function () {});
        return;
      }
      copyText(url).then(function (ok) {
        shareBtn.textContent = ok ? 'Link copied' : 'Copy failed';
        var live = document.getElementById('copy-status');
        if (live && ok) live.textContent = 'Page link copied to clipboard.';
        window.setTimeout(function () { shareBtn.textContent = shareLabel; }, 2000);
      });
    });
  }

  // Promo film: nothing is downloaded until the visitor presses play.
  var video = document.querySelector('video[data-promo]');
  var playBtn = document.querySelector('[data-play-promo]');
  if (video && playBtn) {
    playBtn.addEventListener('click', function () {
      video.controls = true;
      var attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(function () { /* native controls remain available */ });
      }
    });
    video.addEventListener('play', function () { playBtn.hidden = true; });
    video.addEventListener('ended', function () {
      playBtn.hidden = false;
      var label = playBtn.querySelector('.film-play-label');
      if (label) label.textContent = 'Play again';
    });
  }
})();
