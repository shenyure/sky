/* ==========================================================================
   沈屹 · 光遇三恋 —— 站点交互
   功能：配置注入 / 吸顶导航 / 滚动进度 / 入场动效 / 复制与文字面板 /
        三恋速配测试 / 移动端吸底 CTA
   说明：全部使用原生 JavaScript，无任何外部依赖；不支持的旧浏览器会优雅降级。
   ========================================================================== */
(function () {
  'use strict';

  // 标记 JS 可用：只有带 .js 时，.reveal 才会先隐藏再入场，避免脚本失败时内容不可见
  document.documentElement.classList.add('js');

  var config = window.SITE_CONFIG || {};

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function on(el, type, handler) {
    if (el) el.addEventListener(type, handler);
  }

  /* ------------------------------------------------------------------------
     1. 站点配置注入
     ------------------------------------------------------------------------ */
  function applyConfig() {
    if (config.groupText) {
      $all('[data-group-text]').forEach(function (el) {
        el.textContent = config.groupText;
      });
    }
    if (config.wechatId) {
      $all('[data-wechat-row]').forEach(function (el) {
        el.hidden = false;
      });
      $all('[data-wechat-id]').forEach(function (el) {
        el.textContent = config.wechatId;
      });
      $all('[data-copy-wechat]').forEach(function (btn) {
        on(btn, 'click', function () {
          handleCopy(config.wechatId, '微信号已复制');
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. 顶部导航状态与阅读进度
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    var head = $('.site-head');
    var bar = $('.progress span');
    var ticking = false;

    function update() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (head) head.classList.toggle('is-scrolled', y > 12);
      if (bar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        bar.style.width = (ratio * 100).toFixed(2) + '%';
      }
      ticking = false;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(update);
      } else {
        update();
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     3. 滚动入场动效（尊重 prefers-reduced-motion）
     ------------------------------------------------------------------------ */
  function initReveal() {
    var items = $all('.reveal');
    if (!items.length) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ------------------------------------------------------------------------
     4. 移动端吸底 CTA：滚出首屏后再出现，首屏保持干净
     ------------------------------------------------------------------------ */
  function initStickyCta() {
    var sticky = $('.sticky-cta');
    var hero = $('.p-hero');
    if (!sticky) return;

    if (!hero || !('IntersectionObserver' in window)) {
      sticky.classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      sticky.classList.toggle('is-visible', !entry.isIntersecting);
    }, { threshold: 0.04 });

    observer.observe(hero);
  }

  /* ------------------------------------------------------------------------
     5. Toast 与复制面板
     ------------------------------------------------------------------------ */
  var toastTimer = null;
  var toastEl = null;
  var sheetEl = null;
  var sheetText = null;
  var lastFocus = null;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    // 强制重排，保证连续点击时动画可以重新触发
    void toastEl.offsetWidth;
    toastEl.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-show');
    }, 2400);
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;font-size:16px;';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, area.value.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () {
          resolve(true);
        }, function () {
          resolve(legacyCopy(text));
        });
      } else {
        resolve(legacyCopy(text));
      }
    });
  }

  function ensureSheet() {
    if (sheetEl) return;

    sheetEl = document.createElement('div');
    sheetEl.className = 'sheet';
    sheetEl.setAttribute('aria-hidden', 'true');
    sheetEl.innerHTML =
      '<div class="sheet-backdrop" data-sheet-close></div>' +
      '<div class="sheet-panel" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
        '<div class="sheet-head">' +
          '<h2 id="sheetTitle">长按复制</h2>' +
          '<button class="sheet-close" type="button" aria-label="关闭复制面板" data-sheet-close>&times;</button>' +
        '</div>' +
        '<p class="sheet-desc">当前浏览器没有自动复制成功。内容已经帮你填好，长按下面的文字全选复制，或点“全选文字”后再复制。</p>' +
        '<textarea class="sheet-text" id="sheetText" readonly></textarea>' +
        '<div class="sheet-actions">' +
          '<button class="btn btn-primary btn-sm" type="button" data-sheet-copy>再试一次复制</button>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-sheet-select>全选文字</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(sheetEl);

    sheetText = $('#sheetText', sheetEl);

    $all('[data-sheet-close]', sheetEl).forEach(function (el) {
      on(el, 'click', closeSheet);
    });

    on($('[data-sheet-copy]', sheetEl), 'click', function () {
      var text = sheetText.value;
      copyText(text).then(function (ok) {
        if (ok) {
          closeSheet();
          showToast('已复制，粘贴发给派派即可');
        } else {
          selectSheetText();
          showToast('请长按上方文字，手动全选复制');
        }
      });
    });

    on($('[data-sheet-select]', sheetEl), 'click', selectSheetText);
  }

  function selectSheetText() {
    if (!sheetText) return;
    sheetText.focus();
    sheetText.select();
    try {
      sheetText.setSelectionRange(0, sheetText.value.length);
    } catch (err) {
      /* 忽略：部分浏览器不支持 setSelectionRange */
    }
    showToast('已全选，长按或按 Ctrl+C 复制');
  }

  function openSheet(text) {
    ensureSheet();
    sheetText.value = text;
    lastFocus = document.activeElement;
    sheetEl.classList.add('is-open');
    sheetEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.setTimeout(selectSheetText, 80);
  }

  function closeSheet() {
    if (!sheetEl) return;
    sheetEl.classList.remove('is-open');
    sheetEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  }

  function handleCopy(text, successMessage) {
    copyText(text).then(function (ok) {
      if (ok) {
        showToast(successMessage || '已复制，粘贴发给派派即可');
      } else {
        openSheet(text);
      }
    });
  }

  // 面板内 Tab 焦点循环 + Esc 关闭
  function initSheetKeyboard() {
    document.addEventListener('keydown', function (event) {
      if (!sheetEl || !sheetEl.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        closeSheet();
        return;
      }

      if (event.key !== 'Tab') return;

      var focusable = $all('button, textarea, a[href]', sheetEl).filter(function (el) {
        return !el.disabled && el.offsetParent !== null;
      });
      if (!focusable.length) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. 生成基本情况（复制后粘贴发给派派）
     ------------------------------------------------------------------------ */
  function buildBasicText() {
    return [
      '我想了解一下三恋～',
      '想选的风格：（虚恋 / 病恋 / 虐恋，或让沈屹帮我选）',
      '称呼：',
      '喜点：',
      '雷点：',
      '期望时间：',
      '备注：已读须知'
    ].join('\n');
  }

  function initCopyButtons() {
    $all('[data-copy-general]').forEach(function (btn) {
      on(btn, 'click', function () {
        handleCopy(buildBasicText(), '基本情况已复制，粘贴发给派派即可');
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. 三恋速配测试
     ------------------------------------------------------------------------ */
  var QUIZ_RESULTS = {
    xu: {
      name: '虚恋',
      title: '你今晚适合被雾慢慢裹住。',
      desc: '你不想要太用力的关系，更吃若即若离的分寸感。虚恋里的沈屹会用钓系、日常和引导，让你在不知不觉间想靠近更多。',
      href: 'xulian.html'
    },
    bing: {
      name: '病恋',
      title: '你今晚想被看穿，也被牢牢攥住。',
      desc: '你要的不是轻飘飘的甜，而是高浓度的拉扯与掌控。病恋里的沈屹会剖析你、逼视你，用偏执和反差把情绪推到边缘。',
      href: 'binglian.html'
    },
    nue: {
      name: '虐恋',
      title: '你心里有一封没寄出的旧信。',
      desc: '你想认认真真疼一场，把没说完的话说完。虐恋里的沈屹会用剖析、白话、微文与引导，陪你走完这场清醒的酸涩。',
      href: 'nuelian.html'
    }
  };

  function scrollIntoCenter(el) {
    if (!el) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(function () {
      try {
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      } catch (err) {
        el.scrollIntoView();
      }
    }, 60);
  }

  function initQuiz() {
    var shell = $('#quizShell');
    if (!shell) return;

    var steps = $all('.quiz-step', shell);
    var progress = $all('.quiz-progress span', shell);
    var resultEl = $('[data-quiz-result]', shell);
    var nameEl = $('[data-result-name]', shell);
    var titleEl = $('[data-result-title]', shell);
    var descEl = $('[data-result-desc]', shell);
    var linkEl = $('[data-result-link]', shell);
    var restartBtn = $('[data-quiz-restart]', shell);

    if (!steps.length || !resultEl) return;

    var answers = [];
    var current = 0;

    function showStep(index) {
      steps.forEach(function (step, i) {
        step.classList.toggle('is-active', i === index);
      });
      progress.forEach(function (bar, i) {
        bar.classList.toggle('is-done', i < index);
      });
      resultEl.classList.remove('is-active');

      var heading = $('.quiz-q', steps[index]);
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }

    function computeResult() {
      var scores = { xu: 0, bing: 0, nue: 0 };
      answers.forEach(function (choice) {
        if (Object.prototype.hasOwnProperty.call(scores, choice)) scores[choice] += 1;
      });

      // 出现平票时，以最后一题的选择为准，更贴近当下的直觉
      var lastChoice = answers[answers.length - 1];
      var best = lastChoice;
      Object.keys(scores).forEach(function (key) {
        if (scores[key] > scores[best]) best = key;
      });
      return best;
    }

    function showResult() {
      var key = computeResult();
      var data = QUIZ_RESULTS[key];

      steps.forEach(function (step) { step.classList.remove('is-active'); });
      progress.forEach(function (bar) { bar.classList.add('is-done'); });

      resultEl.setAttribute('data-result', key);
      nameEl.textContent = data.name;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      linkEl.setAttribute('href', data.href);
      linkEl.setAttribute('aria-label', '推开' + data.name + '的门');
      resultEl.classList.add('is-active');
      resultEl.focus({ preventScroll: true });

      // 结果出现后卡片高度会变化，把结果平稳带回视野中央
      scrollIntoCenter(resultEl);
    }

    function restart() {
      answers = [];
      current = 0;
      showStep(0);
      scrollIntoCenter(shell);
    }

    $all('.quiz-opt', shell).forEach(function (btn) {
      on(btn, 'click', function () {
        var choice = btn.getAttribute('data-choice');
        answers[current] = choice;
        current += 1;

        if (current >= steps.length) {
          showResult();
        } else {
          showStep(current);
        }
      });
    });

    $all('[data-quiz-back]', shell).forEach(function (btn) {
      on(btn, 'click', function () {
        if (current <= 0) return;
        current -= 1;
        answers = answers.slice(0, current);
        showStep(current);
      });
    });

    on(restartBtn, 'click', restart);

    // 初始焦点样式：避免首屏自动聚焦导致页面跳动
    resultEl.setAttribute('tabindex', '-1');
    progress.forEach(function (bar) { bar.classList.remove('is-done'); });
  }

  /* ------------------------------------------------------------------------
     启动
     ------------------------------------------------------------------------ */
  function init() {
    applyConfig();
    initScrollEffects();
    initReveal();
    initStickyCta();
    initSheetKeyboard();
    initCopyButtons();
    initQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
