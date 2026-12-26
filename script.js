(function () {
  'use strict';

  const CV_URL = 'assets/cv/Tamer_Mohamed_Hafez_Master_CV_Ar_Eng.pdf';
  const LANGUAGE_KEY = 'tamer_portfolio_language_v1';
  // Storage can throw in private / restricted browsing modes. Read and write
  // defensively so the page still boots (and still records the visit) there.
  function readStoredLanguage() {
    try { return localStorage.getItem(LANGUAGE_KEY); } catch (error) { return null; }
  }

  // sessionStorage throws in the same modes that block localStorage. The CV
  // preview flag used it unguarded inside initCV(), which runs BEFORE
  // initAnalytics(): the whole DOMContentLoaded handler died there, so no
  // visit was ever recorded in private mode even though analytics-core had
  // already been hardened against the same failure.
  function readSessionFlag(key) {
    try { return sessionStorage.getItem(key) === 'true'; } catch (error) { return false; }
  }

  function writeSessionFlag(key) {
    try { sessionStorage.setItem(key, 'true'); } catch (error) { /* private mode */ }
  }
  let currentLanguage = readStoredLanguage() === 'ar' ? 'ar' : 'en';
  let currentProject = null;

  const projectData = {
    erp: {
      image: 'assets/images/project-erp.svg',
      category: { en: 'Professional Experience Project', ar: 'مشروع خبرة مهنية' },
      title: { en: 'ERP & Operations Transformation', ar: 'تحويل ERP والعمليات' },
      overview: {
        en: 'Odoo ERP implementation and operational process improvement connecting inventory, production and management reporting.',
        ar: 'تنفيذ Odoo ERP وتحسين العمليات لربط المخزون والإنتاج وتقارير الإدارة.'
      },
      challenge: {
        en: 'Create a single operational source of truth, improve inventory data accuracy and give leadership real-time visibility of production performance.',
        ar: 'إنشاء مصدر تشغيلي موحد للبيانات وتحسين دقة المخزون ومنح القيادة رؤية فورية لأداء الإنتاج.'
      },
      role: {
        en: 'Executive sponsor and operational lead; process design, cross-functional alignment, implementation governance and dashboard requirements.',
        ar: 'راعٍ تنفيذي وقائد تشغيلي؛ تصميم العمليات ومواءمة الفرق وحوكمة التنفيذ ومتطلبات لوحات المعلومات.'
      },
      stack: {
        en: 'Odoo ERP · Power BI · SOPs · Inventory Controls · Production KPIs',
        ar: 'Odoo ERP · Power BI · إجراءات التشغيل · ضبط المخزون · مؤشرات الإنتاج'
      },
      impact: {
        en: 'Inventory accuracy improved to 95%+, with executive visibility into production KPIs, machine downtime and plant output.',
        ar: 'تحسن دقة المخزون لتتجاوز 95%، مع رؤية تنفيذية لمؤشرات الإنتاج وتوقفات الماكينات وإنتاج المصنع.'
      }
    },
    powerbi: {
      image: 'assets/images/project-powerbi.svg',
      category: { en: 'Professional Experience Project', ar: 'مشروع خبرة مهنية' },
      title: { en: 'Power BI Executive Dashboard', ar: 'لوحة معلومات Power BI التنفيذية' },
      overview: {
        en: 'Management reporting for KPIs, inventory, production and operational performance.',
        ar: 'تقارير إدارية للمؤشرات والمخزون والإنتاج والأداء التشغيلي.'
      },
      challenge: {
        en: 'Replace fragmented reporting with a consistent executive view of operational performance and vendor / supply chain metrics.',
        ar: 'استبدال التقارير المتفرقة برؤية تنفيذية متسقة للأداء التشغيلي ومؤشرات الموردين وسلسلة الإمداد.'
      },
      role: {
        en: 'Business owner and requirements lead; KPI definition, data model oversight, dashboard design and executive review cadence.',
        ar: 'مالك الأعمال وقائد المتطلبات؛ تعريف المؤشرات والإشراف على نموذج البيانات وتصميم لوحات المعلومات وإيقاع المراجعة التنفيذية.'
      },
      stack: {
        en: 'Power BI · Odoo ERP · KPI Frameworks · Operational Analytics',
        ar: 'Power BI · Odoo ERP · أطر المؤشرات · التحليلات التشغيلية'
      },
      impact: {
        en: 'Real-time visibility of production KPIs, downtime and output, plus consistent monitoring of vendor performance, lead times and OTIF.',
        ar: 'رؤية فورية لمؤشرات الإنتاج والتوقفات والإنتاج، مع متابعة متسقة لأداء الموردين ومهلة التوريد وOTIF.'
      }
    },
    ai: {
      image: 'assets/images/project-ai.svg',
      category: { en: 'Personal Project', ar: 'مشروع شخصي' },
      title: { en: 'AI & Business Automation', ar: 'الذكاء الاصطناعي وأتمتة الأعمال' },
      overview: {
        en: 'Practical AI applications and automation workflows for business operations.',
        ar: 'تطبيقات عملية للذكاء الاصطناعي ومسارات أتمتة للأعمال والعمليات.'
      },
      challenge: {
        en: 'Explore how AI and automation can reduce repetitive operational work and improve access to business information.',
        ar: 'استكشاف كيف يمكن للذكاء الاصطناعي والأتمتة تقليل العمل التشغيلي المتكرر وتحسين الوصول إلى معلومات الأعمال.'
      },
      role: {
        en: 'Product design, workflow architecture, AI integration and prototype development.',
        ar: 'تصميم المنتج وهندسة مسارات العمل وتكامل الذكاء الاصطناعي وتطوير النماذج الأولية.'
      },
      stack: {
        en: 'AI Strategy · Automation · CRM Workflows · Business Analytics · Python',
        ar: 'استراتيجية الذكاء الاصطناعي · الأتمتة · مسارات CRM · تحليلات الأعمال · Python'
      },
      impact: {
        en: 'Working exploration of AI-enabled business operations. No client outcome or commercial deployment is claimed.',
        ar: 'استكشاف عملي للعمليات المدعومة بالذكاء الاصطناعي، دون ادعاء نتيجة لعميل أو نشر تجاري.'
      }
    },
    dija: {
      image: 'assets/images/project-dija.svg',
      category: { en: 'Personal Project', ar: 'مشروع شخصي' },
      title: { en: 'DIJA Business Hub', ar: 'DIJA Business Hub' },
      overview: {
        en: 'Business and AI solutions platform presenting services and digital capabilities.',
        ar: 'منصة حلول أعمال وذكاء اصطناعي تعرض الخدمات والقدرات الرقمية.'
      },
      challenge: {
        en: 'Create a clear digital presence for business and AI solutions with a modern, accessible user experience.',
        ar: 'إنشاء حضور رقمي واضح لحلول الأعمال والذكاء الاصطناعي بتجربة حديثة وسهلة الوصول.'
      },
      role: {
        en: 'Platform concept, product direction, content architecture and digital experience design.',
        ar: 'تصور المنصة واتجاه المنتج وهندسة المحتوى وتصميم التجربة الرقمية.'
      },
      stack: {
        en: 'Web Platform · AI Solutions · Business Services · Digital Experience',
        ar: 'منصة ويب · حلول ذكاء اصطناعي · خدمات أعمال · تجربة رقمية'
      },
      impact: {
        en: 'Live platform available through the DIJA Business Hub link in the Contact section. Presented as a personal project, not a client case study.',
        ar: 'المنصة المباشرة متاحة عبر رابط DIJA Business Hub في قسم التواصل. تُعرض كمشروع شخصي وليس دراسة حالة لعميل.'
      }
    }
  };

  function applyLanguage(language) {
    currentLanguage = language;
    document.body.dataset.lang = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-ar]').forEach(function (element) {
      const value = element.getAttribute(language === 'ar' ? 'data-ar' : 'data-en');
      if (value !== null) element.textContent = value;
    });
    const toggle = document.getElementById('language-toggle');
    if (toggle) toggle.textContent = language === 'ar' ? 'English' : 'العربية';
    document.title = language === 'ar'
      ? 'تامر محمد حافظ | الملف التنفيذي'
      : 'Tamer Mohamed Hafez | Executive Portfolio';
    if (currentProject) renderProject(currentProject);
  }

  function initHeader() {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (!header) return;

    const updateHeader = function () {
      header.classList.toggle('scrolled', window.scrollY > 24);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', function () {
        const open = header.classList.toggle('menu-open');
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      });
      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          header.classList.remove('menu-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && header.classList.contains('menu-open')) {
          header.classList.remove('menu-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.setAttribute('aria-label', 'Open menu');
          menuToggle.focus();
        }
      });
      document.addEventListener('click', function (event) {
        if (header.classList.contains('menu-open') && !header.contains(event.target)) {
          header.classList.remove('menu-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.setAttribute('aria-label', 'Open menu');
        }
      });
    }
  }

  function renderProject(key) {
    const project = projectData[key];
    if (!project) return;
    currentProject = key;
    document.getElementById('project-dialog-image').src = project.image;
    document.getElementById('project-dialog-image').alt = project.title[currentLanguage];
    document.getElementById('project-dialog-category').textContent = project.category[currentLanguage];
    document.getElementById('project-dialog-title').textContent = project.title[currentLanguage];
    document.getElementById('project-dialog-overview').textContent = project.overview[currentLanguage];
    document.getElementById('project-dialog-challenge').textContent = project.challenge[currentLanguage];
    document.getElementById('project-dialog-role').textContent = project.role[currentLanguage];
    document.getElementById('project-dialog-stack').textContent = project.stack[currentLanguage];
    document.getElementById('project-dialog-impact').textContent = project.impact[currentLanguage];
  }

  function initProjects() {
    const dialog = document.getElementById('project-dialog');
    if (!dialog) return;
    document.querySelectorAll('[data-project]').forEach(function (card) {
      card.addEventListener('click', function () {
        renderProject(card.dataset.project);
        dialog._returnFocus = card;
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      });
    });
    document.querySelectorAll('[data-close-dialog]').forEach(function (button) {
      button.addEventListener('click', function () { dialog.close(); });
    });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      if (dialog._returnFocus && typeof dialog._returnFocus.focus === 'function') dialog._returnFocus.focus();
      dialog._returnFocus = null;
    });
  }

  function initQualification() {
    const dialog = document.getElementById('qualification-dialog');
    const openButton = document.getElementById('open-qualification');
    if (!dialog || !openButton) return;
    openButton.addEventListener('click', function () {
      dialog._returnFocus = openButton;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
    document.querySelectorAll('[data-close-qualification]').forEach(function (button) {
      button.addEventListener('click', function () { dialog.close(); });
    });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      if (dialog._returnFocus && typeof dialog._returnFocus.focus === 'function') dialog._returnFocus.focus();
      dialog._returnFocus = null;
    });
  }

  function initCV() {
    const status = document.getElementById('cv-status');
    const preview = document.getElementById('cv-preview');
    const fullscreenDialog = document.getElementById('cv-dialog');
    let previewLogged = readSessionFlag('portfolio_cv_preview_logged');
    let previewVisible = false;
    let previewLoaded = false;

    function logPreview() {
      if (previewLogged || !previewVisible || !previewLoaded) return;
      if (window.PortfolioAnalytics) window.PortfolioAnalytics.logEvent('cv_preview', { section: 'cv' });
      previewLogged = true;
      writeSessionFlag('portfolio_cv_preview_logged');
    }

    if (preview) {
      preview.addEventListener('load', function () {
        previewLoaded = true;
        logPreview();
      });
      // Some browsers do not expose a reliable load event for embedded PDFs.
      // The local PDF is still considered previewed once the viewer has had time to initialize.
      window.setTimeout(function () {
        previewLoaded = true;
        logPreview();
      }, 1200);
    }

    if ('IntersectionObserver' in window && document.getElementById('cv')) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          previewVisible = entry.isIntersecting;
          if (previewVisible) logPreview();
        });
      }, { threshold: 0.25 });
      observer.observe(document.getElementById('cv'));
    } else {
      previewVisible = true;
      previewLoaded = true;
      logPreview();
    }

    document.querySelectorAll('[data-download-cv]').forEach(function (button) {
      button.addEventListener('click', async function () {
        if (status) status.textContent = currentLanguage === 'ar' ? 'جارٍ تجهيز الملف…' : 'Preparing file…';
        if (window.location.protocol === 'file:') {
          const directLink = document.createElement('a');
          directLink.href = CV_URL;
          directLink.download = 'Tamer_Mohamed_Hafez_Master_CV_Ar_Eng.pdf';
          document.body.appendChild(directLink);
          directLink.click();
          directLink.remove();
          if (status) status.textContent = currentLanguage === 'ar'
            ? 'بدأ التحميل المباشر. لم يُسجل حدث في وضع الملف المحلي.'
            : 'Direct download started. No event was recorded in local file mode.';
          return;
        }
        try {
          const response = await fetch(CV_URL, { cache: 'no-store' });
          if (!response.ok) throw new Error('PDF request failed');
          const blob = await response.blob();
          if (!blob.size) throw new Error('Empty PDF');
          const objectUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = objectUrl;
          link.download = 'Tamer_Mohamed_Hafez_Master_CV_Ar_Eng.pdf';
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 1500);
          if (window.PortfolioAnalytics) window.PortfolioAnalytics.logEvent('cv_download', { section: 'cv' });
          if (status) status.textContent = currentLanguage === 'ar' ? 'تم تجهيز ملف PDF وبدء التحميل.' : 'PDF prepared and download started.';
        } catch (error) {
          if (status) status.textContent = currentLanguage === 'ar'
            ? 'تعذر تأكيد التحميل الآمن. استخدم رابط PDF المباشر من المعاينة؛ لم يتم تسجيل حدث تحميل.'
            : 'Secure download could not be confirmed. Use the direct PDF link in the preview; no download event was recorded.';
        }
      });
    });

    const openFullscreen = document.getElementById('open-cv-fullscreen');
    if (openFullscreen && fullscreenDialog) {
      openFullscreen.addEventListener('click', function () {
        fullscreenDialog._returnFocus = openFullscreen;
        if (typeof fullscreenDialog.showModal === 'function') fullscreenDialog.showModal();
        else fullscreenDialog.setAttribute('open', '');
      });
    }
    document.querySelectorAll('[data-close-cv-dialog]').forEach(function (button) {
      button.addEventListener('click', function () { fullscreenDialog.close(); });
    });
    if (fullscreenDialog) {
      fullscreenDialog.addEventListener('click', function (event) {
        if (event.target === fullscreenDialog) fullscreenDialog.close();
      });
      fullscreenDialog.addEventListener('close', function () {
        if (fullscreenDialog._returnFocus && typeof fullscreenDialog._returnFocus.focus === 'function') fullscreenDialog._returnFocus.focus();
        fullscreenDialog._returnFocus = null;
      });
    }

    const printButton = document.getElementById('print-cv');
    if (printButton) {
      printButton.addEventListener('click', function () {
        const frame = document.createElement('iframe');
        frame.style.position = 'fixed';
        frame.style.right = '0';
        frame.style.bottom = '0';
        frame.style.width = '1px';
        frame.style.height = '1px';
        frame.style.opacity = '0';
        frame.src = CV_URL;
        frame.onload = function () {
          try {
            frame.contentWindow.focus();
            frame.contentWindow.print();
          } catch (error) {
            window.open(CV_URL, '_blank');
          }
          setTimeout(function () { frame.remove(); }, 60000);
        };
        document.body.appendChild(frame);
      });
    }
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('contact-status');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const data = new FormData(form);
      const subject = String(data.get('subject') || '').trim();
      const body = [
        'Name: ' + String(data.get('name') || '').trim(),
        'Email: ' + String(data.get('email') || '').trim(),
        'Company: ' + String(data.get('company') || '').trim(),
        '',
        String(data.get('message') || '').trim()
      ].join('\n');
      const mailto = 'mailto:tamer.m.hafez@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      // This site opens an email draft; it cannot observe whether the email is sent.
      if (window.PortfolioAnalytics) window.PortfolioAnalytics.logEvent('contact_form_draft', { section: 'contact' });
      if (status) status.textContent = currentLanguage === 'ar'
        ? 'تم تجهيز مسودة البريد. راجعها وأرسلها من تطبيق البريد لإكمال الاستفسار.'
        : 'Your email draft is ready. Review and send it from your email application to complete the inquiry.';
      window.location.href = mailto;
    });
  }

  function initCopyEmail() {
    const button = document.getElementById('copy-email');
    if (!button) return;
    const fallbackCopy = function (text) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); } catch (error) { /* clipboard unavailable */ }
      document.body.removeChild(area);
    };
    const confirmCopied = function () {
      const label = button.querySelector('strong');
      if (label) {
        const original = label.getAttribute(currentLanguage === 'ar' ? 'data-ar' : 'data-en');
        label.textContent = currentLanguage === 'ar' ? 'تم النسخ ✓' : 'Copied ✓';
        window.setTimeout(function () {
          label.textContent = original;
        }, 2000);
      }
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.logEvent('email_copy', { section: 'contact' });
      }
    };
    button.addEventListener('click', function () {
      const email = button.getAttribute('data-email') || 'tamer.m.hafez@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(confirmCopied).catch(function () {
          fallbackCopy(email);
          confirmCopied();
        });
      } else {
        fallbackCopy(email);
        confirmCopied();
      }
    });
  }

  function initContactLinkTracking() {
    document.querySelectorAll('a[href]').forEach(function (link) {
      const href = String(link.getAttribute('href') || '').trim().toLowerCase();
      let type = '';
      if (href.startsWith('https://wa.me/') || href.includes('api.whatsapp.com/')) type = 'whatsapp_click';
      else if (href.startsWith('mailto:')) type = 'email_click';
      else if (href.startsWith('tel:')) type = 'phone_click';
      if (!type) return;
      link.addEventListener('click', function () {
        if (window.PortfolioAnalytics) window.PortfolioAnalytics.logEvent(type, { section: 'contact' });
      });
    });
  }

  function initAnalytics() {
    if (!window.PortfolioAnalytics) return;
    // Retry events that were stored locally during an earlier connection failure.
    window.PortfolioAnalytics.syncPendingEvents();
    // Capture timezone/locale/campaign hints for company-VPN visitors. These
    // are server-validated fallbacks; Cloudflare IP country still wins for EG/Gulf.
    const visitSignals = window.PortfolioAnalytics.getVisitGeoSignals();
    // Count each real page load. Repeated loads keep the same visitor/session IDs.
    window.PortfolioAnalytics.logEvent('visit', Object.assign({ section: 'overview' }, visitSignals));

    if ('IntersectionObserver' in window) {
      const seen = new Set();
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || seen.has(entry.target.id)) return;
          seen.add(entry.target.id);
          if (entry.target.id !== 'overview' && entry.target.id !== 'cv') {
            window.PortfolioAnalytics.logEvent('section_view', { section: entry.target.id });
          }
        });
      }, { threshold: 0.35 });
      ['profile', 'experience', 'projects', 'expertise', 'credentials', 'contact'].forEach(function (id) {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLanguage(currentLanguage);
    initHeader();
    initProjects();
    initQualification();
    initCV();
    initContactForm();
    initCopyEmail();
    initContactLinkTracking();
    initAnalytics();
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    const languageToggle = document.getElementById('language-toggle');
    if (languageToggle) {
      languageToggle.addEventListener('click', function () {
        currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
        try { localStorage.setItem(LANGUAGE_KEY, currentLanguage); } catch (error) { /* private mode */ }
        applyLanguage(currentLanguage);
      });
    }
  });
})();
