(function () {
      'use strict';

      var TARGET_EMAIL = 'ruachagroclimate@gmail.com';

      /* Safe clipboard copy compatible with static hosting & iframes */
      function copyTextSafely(text, onSuccess) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-9999px';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        try {
          if (document.execCommand('copy') && typeof onSuccess === 'function') {
            onSuccess();
          }
        } catch (err) {
          // Ignore clipboard restrictions silently
        }
        document.body.removeChild(area);
      }

      /* 1. Mobile navigation toggle */
      var mobileToggle = document.getElementById('mobileMenuToggle');
      var mobileDrawer = document.getElementById('mobileDrawer');
      var mobileLinks = document.querySelectorAll('.mobile-nav-link');

      if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', function () {
          var isOpen = mobileDrawer.classList.toggle('is-open');
          mobileToggle.setAttribute('aria-expanded', String(isOpen));
        });

        mobileLinks.forEach(function (link) {
          link.addEventListener('click', function () {
            mobileDrawer.classList.remove('is-open');
            mobileToggle.setAttribute('aria-expanded', 'false');
          });
        });
      }

      /* 3. Copy email buttons (hero + scope check band) */
      function bindCopyEmail(btnId, feedbackId, message) {
        var btn = document.getElementById(btnId);
        var feedback = document.getElementById(feedbackId);
        if (!btn || !feedback) return;
        btn.addEventListener('click', function () {
          copyTextSafely(TARGET_EMAIL, function () {
            feedback.textContent = message;
            setTimeout(function () {
              feedback.textContent = '';
            }, 2600);
          });
        });
      }

      bindCopyEmail('heroCopyBtn', 'heroCopyFeedback', 'Copied');
      bindCopyEmail('scopeCopyEmailBtn', 'scopeCopyFeedback', 'Copied');

      /* 4. Client-side Scope-Check Brief Builder */
      var form = document.getElementById('scopeBriefForm');
      var nameInput = document.getElementById('briefName');
      var sectorSelect = document.getElementById('briefSector');
      var needSelect = document.getElementById('briefNeed');
      var corridorInput = document.getElementById('briefCorridor');
      var deadlineInput = document.getElementById('briefDeadline');
      var contextInput = document.getElementById('briefContext');
      var errorBox = document.getElementById('briefError');
      var copyBriefBtn = document.getElementById('copyBriefBtn');
      var copyBriefFeedback = document.getElementById('copyBriefFeedback');

      function validateBrief() {
        var name = nameInput ? nameInput.value.trim() : '';
        var context = contextInput ? contextInput.value.trim() : '';

        if (!name || !context) {
          if (errorBox) {
            errorBox.textContent = 'Please enter your name / organisation and a short context note.';
          }
          if (!name && nameInput) {
            nameInput.focus();
          } else if (contextInput) {
            contextInput.focus();
          }
          return false;
        }

        if (errorBox) {
          errorBox.textContent = '';
        }
        return true;
      }

      function buildBrief() {
        var name = nameInput.value.trim();
        var sector = sectorSelect.value;
        var need = needSelect.value;
        var corridor = corridorInput.value.trim() || 'Not specified';
        var deadline = deadlineInput.value.trim() || 'Not specified';
        var context = contextInput.value.trim();

        var subject = '15-Minute Scope Check — ' + need;
        var body = [
          'Hello Ruach AgroClimate,',
          '',
          'I would like to book a 15-minute scope check.',
          '',
          'Name / Organisation: ' + name,
          'Role / Sector: ' + sector,
          'Primary Need: ' + need,
          'Commodity / Value Chain or Corridor: ' + corridor,
          'Target Deadline / Timeframe: ' + deadline,
          '',
          'Short Context Note:',
          context,
          '',
          'Kind regards,',
          name
        ].join('\n');

        return { subject: subject, body: body };
      }

      if (form) {
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          if (!validateBrief()) return;
          var brief = buildBrief();
          window.location.href =
            'mailto:' +
            encodeURIComponent(TARGET_EMAIL) +
            '?subject=' +
            encodeURIComponent(brief.subject) +
            '&body=' +
            encodeURIComponent(brief.body);
        });
      }

      if (copyBriefBtn && copyBriefFeedback) {
        copyBriefBtn.addEventListener('click', function () {
          if (!validateBrief()) return;
          var brief = buildBrief();
          var fullText = 'To: ' + TARGET_EMAIL + '\nSubject: ' + brief.subject + '\n\n' + brief.body;
          copyTextSafely(fullText, function () {
            copyBriefFeedback.textContent = 'Brief text copied';
            setTimeout(function () {
              copyBriefFeedback.textContent = '';
            }, 2600);
          });
        });
      }
    
  /* 5. Highlight the section being read, and reveal sections on scroll */
  if ('IntersectionObserver' in window) {
    var navLinks = document.querySelectorAll('header a[href^="#"]:not(.brand-lockup)');
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-current', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('section[id]').forEach(function (section) { spy.observe(section); });

    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      });
    });
    document.querySelectorAll('section[id] > .container').forEach(function (block) {
      block.classList.add('reveal');
      reveal.observe(block);
    });
  }
})();
