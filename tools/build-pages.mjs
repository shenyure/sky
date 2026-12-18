/* ==========================================================================
   沈屹 · 光遇三恋 —— 三恋子页生成脚本（可选工具）
   --------------------------------------------------------------------------
   用法：在项目根目录执行 `node tools/build-pages.mjs`
   会重新生成 xulian.html / binglian.html / nuelian.html。
   站点是纯静态 HTML，不运行本脚本也可以直接部署；直接改生成后的 HTML 即可。
   ========================================================================== */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const arrow =
  '<svg class="arrow-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const arrowSm =
  '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const ART = {
  xu: { src: 'assets/img/xulian.webp', w: 900, h: 870, alt: '淡紫薄雾中的湖面与天鹅' },
  bing: { src: 'assets/img/binlian.webp', w: 596, h: 900, alt: '暗红光线下交叠的双手与十字阴影' },
  nue: { src: 'assets/img/nuelian.webp', w: 635, h: 800, alt: '蓝色调的树影与枝叶' }
};

const STYLES = {
  xu: {
    key: 'xu',
    num: '01',
    name: '虚恋',
    en: 'Illusory Love',
    enUpper: 'ILLUSORY LOVE',
    page: 'xulian.html',
    cardDesc: '不必声张 · 钓系、日常、引导的靠近'
  },
  bing: {
    key: 'bing',
    num: '02',
    name: '病恋',
    en: 'Obsessive Love',
    enUpper: 'OBSESSIVE LOVE',
    page: 'binglian.html',
    cardDesc: '悲噬入骨 · 浓烈、掌控与偏执张力'
  },
  nue: {
    key: 'nue',
    num: '03',
    name: '虐恋',
    en: 'Angst Love',
    enUpper: 'ANGST LOVE',
    page: 'nuelian.html',
    cardDesc: '庭花空待归窗人 · 克制、酸涩、走心'
  }
};

const PAGES = [
  /* ------------------------------------------------------------------ 虚恋 */
  {
    ...STYLES.xu,
    metaTitle: '虚恋｜不必声张，我自会循着你的气息而来｜沈屹 · 光遇三恋',
    metaDescription:
      '沈屹的光遇虚恋自介：钓系、日常、引导。像雾里若即若离的靠近，在轻松暧昧的日常里带一点控制欲。含风格说明与须知。',
    metaKeywords: '光遇虚恋,光遇三恋,沈屹,虚恋自介,光遇陪伴,钓系,日常,引导',
    themeColor: '#faf9fe',
    colorScheme: 'light',
    ogTitle: '虚恋｜不必声张，我自会循着你的气息而来',
    ogDescription: '钓系、日常、引导——像雾一样慢慢靠近。沈屹 · 光遇三恋。',
    hero: {
      eyebrow: '01 / 虚恋 · ILLUSORY LOVE',
      title: '<h1 id="pageTitle">不必声张，<br><em>我自会循着</em><br>你的气息而来。</h1>',
      en: '<p class="p-hero-en">No need to speak aloud. I will follow your scent to you.</p>',
      lead: '<p class="p-hero-lead">像雾里若即若离的靠近：不急着给答案，只用一点分寸、一点留白，让你一步步想靠近更多。</p>',
      tags: ['钓系', '日常', '引导', '一点点控制欲'],
      artCaption: 'Fig. 01 — 雾里看花'
    },
    idQuote: '深海不语，却容纳所有潮汐与心事。',
    facts: [
      ['性别 / 年龄', '女 · 20'],
      ['星座 / 属性', '天蝎 · T'],
      ['MBTI', 'ENFP/ISFP'],
      ['音色', '不定 · 可调整'],
      ['性格底色', '温柔 · 控制欲']
    ],
    aboutHeading: '像雾一样，<br>不急着让你看清。',
    aboutParagraphs: [
      '我是<strong>沈屹</strong>。虚恋里的我，不靠用力证明什么，更擅长用分寸和留白让你自己走近。可以陪你聊日常、接住情绪，也会在合适的时候轻轻推你一把。',
      '白与黑同时存在：可以开玩笑、挑逗、欢喜冤家，也带一点点控制欲。但请记得——<strong>在恋爱过程中我们是正常的恋爱关系，不是变态，不会搞颜色。</strong>'
    ],
    aboutNote:
      '<strong>开始前请准备好：</strong>你的称呼、喜点、雷点，以及希望我保持或避开的风格。资料会持续更新，仅作参考，真实的我仍需你亲自探索。',
    styleHeading: '你会遇到的，<br>是这样的我。',
    styleIntro: '三种关键词，不是三段表演，而是同一种温柔的不同侧面。',
    styleCols: 'cols-3',
    styleCards: [
      ['钓系', '若即若离，不一次给满。像雾里看花，越想看清，越会不自觉地靠近。'],
      ['日常', '把陪伴放进琐碎里：一句晚安、一段闲聊、一次认真回应。不轰烈，但一直在。'],
      ['引导', '在你犹豫时给方向，在你失控前轻轻收线。不是命令，是让你愿意跟着走。']
    ],
    styleExtra:
      '<blockquote class="pull-quote reveal"><p>“白与黑同时存在：可以开玩笑、挑逗、欢喜冤家，也带一点点控制欲。但我们是正常的恋爱关系，不搞颜色。”</p><cite>—— 虚恋 · 相处基调</cite></blockquote>',
    rulesHeading: '开始前，<br>请先读我。',
    rulesIntro: '虚恋默认已读以下须知。有边界，暧昧才好玩。',
    ruleHighlight:
      '<div class="rule-highlight"><p class="rh-label">开始前请准备好</p><p>称呼 · 喜点 · 雷点 · 期望时间，以及你希望我保持或避开的风格。</p></div>',
    rules: [
      '开始前请告诉我你的<strong>喜点、雷点以及称呼</strong>，便于我更好地了解你。',
      '不提前标明风格时，我会按自己的风格走。',
      '若有他人进入我们的恋爱关系，请提前告知。',
      '相处过程中若有不舒服的部分，请<strong>及时告知</strong>，否则会继续。',
      '约会中不建议恶搞（未说明的情况下），否则可能给我们的约会带来不愉快。',
      '白与黑同时存在：可开玩笑、挑逗、欢喜冤家，带一点点控制欲。',
      '在恋爱过程中我们是正常的恋爱关系，不是变态，不会搞颜色。',
      '一旦开始，请正确对待我们的关系——不是利益关系；我的爱人，给我展示最真实的你。',
      '所有资料都会持续更新，且只具参考性，真实的我仍需你亲自探索。',
      '<strong>聊完有清理好友的习惯</strong>，介意请慎加。'
    ],
    ctaTitle: '雾已经起了，<br>要不要进来？'
  },

  /* ------------------------------------------------------------------ 病恋 */
  {
    ...STYLES.bing,
    metaTitle: '病恋｜悲噬入骨｜沈屹 · 光遇三恋',
    metaDescription:
      '沈屹的光遇病恋自介：掌控、剖析、偏执张力与暗黑美学。含风格说明与须知。',
    metaKeywords: '光遇病恋,光遇三恋,沈屹,病恋自介,光遇陪伴,掌控,剖析,偏执张力',
    themeColor: '#0b0506',
    colorScheme: 'dark',
    ogTitle: '病恋｜悲噬入骨',
    ogDescription: '掌控、剖析、偏执张力——高浓度的情绪拉扯。沈屹 · 光遇三恋。',
    hero: {
      eyebrow: '02 / 病恋 · OBSESSIVE LOVE',
      title: '<h1 id="pageTitle" class="h1-big">悲噬入骨</h1>',
      quote:
        '<p class="p-hero-quote-cn">我的灵魂有一块形状与你完美契合的缺损。不是由你来填满，就是让这空洞永远嘶吼着穿堂风。</p>',
      lead: '<p class="p-hero-lead">高浓度、强掌控、带暗黑张力的情绪拉扯。被看穿，被剖析，被一点点收进掌心——直到分不清，到底是谁囚禁了谁。</p>',
      tags: ['掌控', '剖析', '偏执张力', '暗黑美学'],
      artCaption: 'Fig. 02 — 血色月食'
    },
    idQuote: '直到我们彼此交融，分不清是谁囚禁了谁。',
    facts: [
      ['性别 / 年龄', '女 · 20'],
      ['星座 / 属性', '天蝎 · T'],
      ['MBTI', 'ENFP/ISFP'],
      ['音色', '不定 · 可调整'],
      ['性格底色', '毒舌又温柔']
    ],
    aboutHeading: '越是浓烈，<br>越要看得清楚。',
    aboutParagraphs: [
      '我是<strong>沈屹</strong>。病恋里的我，习惯掌握节奏，也享受你在我面前慢慢卸下防备。我会剖析你的动机、犹疑和口是心非，用逻辑把你一层层拆开。',
      '平时可以伪下位，但随机掉落的上位感，会让偏执与占有欲突然露出来。嘴上不饶人，底线却是专一——<strong>锋利是真的，温柔也是真的。</strong>'
    ],
    aboutNote:
      '<strong>关于尺度：</strong>“掌控”“偏执”等均为虚构演绎标签，不代表现实中的控制或伤害。具体能接受到哪一步，请提前与我沟通确认。',
    styleHeading: '温柔是饵，<br>掌控才是底色。',
    styleIntro: '四种切面，随机掉落。你永远不知道下一秒被看穿，还是被放过。',
    styleCols: '',
    styleCards: [
      ['掌控与上位', '习惯掌握节奏，也享受你在我面前慢慢卸下防备。上位感不是吼出来的，是让你自己愿意交出主导权。'],
      ['剖析与逻辑', '不止陪你演，还会把你的动机、犹疑和口是心非一层层拆开，让你无处可藏。'],
      ['偏执与反差', '平时可以伪下位，但随机掉落的上位感，会让占有欲和偏执突然露出来。'],
      ['毒舌与温柔', '嘴上不饶人，底线却是专一。可以锋利地拆穿你，也可以在你真的难受时放轻声音。']
    ],
    styleExtra: `
          <div class="spectrum-card reveal">
            <div>
              <h4>主风格 · MAIN</h3>
              <ul class="tag-list">
                <li>掌控感</li><li>心理剖析</li><li>情绪引导</li><li>上位感</li><li>高浓度依恋</li><li>逻辑推演</li><li>微文艺</li>
              </ul>
            </div>
            <div>
              <h4>副风格 · 随机掉落</h3>
              <ul class="tag-list">
                <li>伪下位</li><li>反差上位</li><li>偏执</li><li>暗黑向</li>
              </ul>
            </div>
            <p class="spectrum-note">以上为虚构演绎中的风格光谱；所有强张力桥段仅限双方同意的剧情设定，具体尺度提前沟通确认。</p>
          </div>`,
    rulesHeading: '先把规则，<br>说在前面。',
    rulesIntro: '病恋张力高，所以更需要清楚的边界。开始前请读完以下须知。',
    ruleHighlight: `
          <div class="rule-highlight">
            <p class="rh-label">提前说好</p>
            <div class="refund-row">
              <div><strong>开始前</strong><span>提前确认风格与边界</span></div>
              <div><strong>过程中</strong><span>不舒服随时喊停</span></div>
            </div>
            <p class="rh-note">演绎不是现实，边界永远优先。</p>
          </div>`,
    rules: [
      '<strong>开始前可提前确认好风格</strong>。',
      '开始前请告诉我你的称呼、喜点、雷点，以及可接受的尺度；不提前标明风格时，我会按自己的风格走。',
      '演绎过程中若感到任何不适，请直接说安全语句 <span class="mark">沈屹，我不喜欢这样</span>，我会立刻停下并调整。',
      '若有他人进入我们的恋爱关系，请提前告知；相处过程中若有容易踩雷的部分，也请提前说明。',
      '所有掌控、偏执、暗黑向桥段仅存在于虚构剧情中，不涉及现实伤害；拒绝违法、自伤自杀诱导内容。',
      '<strong>聊完有清理好友的习惯</strong>，介意请慎加。',
      '资料会持续更新，仅作参考；真实的我，仍需你亲自探索。'
    ],
    ctaTitle: '黑暗里，<br>我已经在看你。'
  },

  /* ------------------------------------------------------------------ 虐恋 */
  {
    ...STYLES.nue,
    metaTitle: '虐恋｜庭花空待归窗人｜沈屹 · 光遇三恋',
    metaDescription:
      '沈屹的光遇虐恋自介：剖析、白话、微文、引导。我仍按时栽花，守着旧日念想。含风格说明、须知与安全语句。',
    metaKeywords: '光遇虐恋,光遇三恋,沈屹,虐恋自介,光遇陪伴,剖析,白话,微文,引导',
    themeColor: '#edf3f7',
    colorScheme: 'light',
    ogTitle: '虐恋｜庭花空待归窗人',
    ogDescription: '我仍按时栽花，守着旧日念想。沈屹 · 光遇三恋。',
    hero: {
      eyebrow: '03 / 虐恋 · ANGST LOVE',
      title: '<h1 id="pageTitle" class="h1-nue">庭花空待归窗人</h1>',
      en: '<p class="p-hero-en">I still plant flowers on time, keeping the old thoughts.</p>',
      lead: '<p class="p-hero-lead">我仍按时栽花，守着旧日念想。老树又抽出新芽，从前开窗的人远走。克制、酸涩、走心——把旧约重新走一遍，在认真而清醒的疼里，把没说完的话说完。</p>',
      tags: ['剖析', '白话', '微文', '引导'],
      artCaption: 'Fig. 03 — 老树新芽'
    },
    idQuote: '繁花开了又谢，循环往复；蝶绕枯枝，日日空等。',
    facts: [
      ['性别 / 年龄', '女 · 20'],
      ['星座 / 属性', '天蝎 · T'],
      ['MBTI', 'ENFP/ISFP'],
      ['音色', '不定 · 可调整'],
      ['关系基调', '虐你虐我一体']
    ],
    aboutHeading: '把旧约走一遍，<br>把话说完。',
    aboutParagraphs: [
      '我是<strong>沈屹</strong>。虐恋里的我，不靠夸张的戏剧感，而是用剖析、白话、微文与引导，把关系里的迟疑、口是心非和旧伤慢慢说透。',
      '有时是一句不绕弯子的真话，有时是一点旧式书信的余韵。不是单方面折磨，而是彼此牵着走完这一场——<strong>虐你与虐我，本是一体。</strong>'
    ],
    aboutNote:
      '<strong>关于安全：</strong>过程中若感到不适，请发送安全语句「沈屹，我不喜欢这样」。结束后可以给建议，接受差评；但请勿将我们的聊天截图外传。',
    styleHeading: '不像演的，<br>像真的疼过。',
    styleIntro: '四种笔触，写出同一场旧梦。',
    styleCols: '',
    styleCards: [
      ['剖析', '把关系里的迟疑、口是心非和旧伤，慢慢说透。不是审判你，是让你终于看清自己。'],
      ['白话', '不绕弯子，把该讲的话摊开讲。真话有时比刀更疼，但也最让人清醒。'],
      ['微文', '带一点旧式书信的克制与余韵。话不说满，留白给回忆，也留给没说出口的人。'],
      ['引导', '不是单方面折磨，而是彼此牵着走完这一场。你愿意说，我就愿意听；你想停，我们就停。']
    ],
    styleExtra:
      '<blockquote class="pull-quote reveal"><p>“虐你与虐我，本是一体。”</p><cite>—— 虐恋 · 风格备注</cite></blockquote>',
    rulesHeading: '花会再开，<br>但有些话要先说。',
    rulesIntro: '虐恋详情，默认已读。请认真看完每一条，再决定要不要推开这扇窗。',
    ruleHighlight: `
          <div class="rule-highlight">
            <p class="rh-label">安全语句 · SAFE WORD</p>
            <p class="safe-line">「沈屹，我不喜欢这样」</p>
            <p class="rh-note">过程中若感到不适，请发送这句话，我会立刻停下并调整。</p>
          </div>`,
    rules: [
      '虐恋详情，<strong>默认已读</strong>（聊完有清理好友习惯）。',
      '开始前请提前告诉我你的<strong>喜点、雷点和姓名</strong>，让我更好地了解你；不提前标明风格，会自主按自己的风格走。',
      '若有他人进入我们的恋爱关系，请提前告知。',
      '过程中若感到不适，请发送安全语句 <span class="mark">沈屹，我不喜欢这样</span>。',
      '若有串线，原地乖乖等我，我会第一时间传送你。',
      '有自己的想法、不喜欢时请及时通知我，我会换风格；风格不定，<strong>虐你与虐我为一体</strong>。',
      '结束后可以给建议，接受差评——你的差评是我进步的源泉。',
      '切勿背后吐槽，直接说出来就好；<strong>勿将我们的聊天截图外传</strong>。'
    ],
    ctaTitle: '花又开了，<br>你还不来吗？'
  }
];

function brand(href = 'index.html') {
  return `<a class="brand" href="${href}">
        <span class="brand-mark" aria-hidden="true"><i>屹</i></span>
        <span class="brand-text"><strong>沈屹</strong><small>光遇 · 三恋</small></span>
      </a>`;
}

function header(page) {
  const nav = Object.values(STYLES)
    .map((s) => {
      const active = s.key === page.key;
      return `<a href="${s.page}"${active ? ' class="is-active" aria-current="page"' : ''}>${s.name}</a>`;
    })
    .join('\n        ');

  return `<header class="site-head">
    <div class="head-inner">
      ${brand()}
      <nav class="site-nav" aria-label="主导航">
        ${nav}
        <a href="index.html#choose">怎么选</a>
      </nav>
      <a class="head-cta" href="index.html#order">联系派派</a>
    </div>
  </header>`;
}

function switchBar(page) {
  const tabs = Object.values(STYLES)
    .map((s) => {
      const active = s.key === page.key;
      return `<a class="sw-${s.key}${active ? ' is-active' : ''}" href="${s.page}"${active ? ' aria-current="page"' : ''}><i aria-hidden="true"></i>${s.name}</a>`;
    })
    .join('\n      ');

  return `<nav class="switch-bar" aria-label="首页与三恋切换">
    <div class="switch-inner">
      <a class="switch-home" href="index.html">← 首页</a>
      ${tabs}
    </div>
  </nav>`;
}

function hero(page) {
  const h = page.hero;
  const art = ART[page.key];
  const tags = h.tags.map((t) => `<li>${t}</li>`).join('');
  const middle = h.quote || h.en || '';
  return `<section class="p-hero" aria-labelledby="pageTitle">
      <div class="p-hero-bg" aria-hidden="true"></div>
      <div class="wrap p-hero-grid">
        <div class="p-hero-copy">
          <p class="eyebrow">${h.eyebrow}</p>
          ${h.title}
          ${middle}
          ${h.lead}
          <ul class="tag-list p-hero-tags" aria-label="${page.name}关键词">${tags}</ul>
          <div class="p-hero-actions">
            <a class="btn btn-primary" href="#rules">
              先看须知
              ${arrow}
            </a>
            <a class="btn btn-ghost" href="#style">看看风格</a>
          </div>
        </div>
        <div class="p-hero-art">
          <figure class="art-frame">
            <img src="${art.src}" alt="${art.alt}" width="${art.w}" height="${art.h}" decoding="async">
            <figcaption>${h.artCaption}</figcaption>
          </figure>
          <span class="art-stamp" aria-hidden="true">沈屹<br>三恋</span>
        </div>
      </div>
    </section>`;
}

function about(page) {
  const facts = page.facts
    .map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`)
    .join('\n              ');
  const paragraphs = page.aboutParagraphs.map((p) => `<p>${p}</p>`).join('\n            ');

  return `<section class="p-section" id="about" aria-labelledby="aboutTitle">
      <div class="wrap">
        <div class="about-grid">
          <aside class="id-card reveal" aria-label="沈屹的资料卡">
            <div class="id-top">
              <div>
                <p class="id-name">沈屹</p>
                <p class="id-en">Shen Yi</p>
              </div>
              <span class="id-badge" aria-hidden="true">No.${page.num}<br>${page.name}</span>
            </div>
            <blockquote class="id-quote">“${page.idQuote}”</blockquote>
            <dl class="id-facts">
              ${facts}
            </dl>
          </aside>

          <div class="about-copy reveal" style="--d:.08s">
            <p class="eyebrow">ABOUT ME / 关于我 · ${page.name}</p>
            <h2 id="aboutTitle">${page.aboutHeading}</h2>
            ${paragraphs}
            <div class="about-note">
              <span>${page.aboutNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function styleSection(page) {
  const cards = page.styleCards
    .map(
      ([title, desc], i) => `<article class="style-card reveal" style="--d:${(0.04 + i * 0.06).toFixed(2)}s">
            <span class="style-idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </article>`
    )
    .join('\n          ');

  return `<section class="p-section alt" id="style" aria-labelledby="styleTitle">
      <div class="wrap">
        <div class="sec-head reveal">
          <p class="eyebrow">STYLE / 风格光谱</p>
          <h2 id="styleTitle">${page.styleHeading}</h2>
          <p>${page.styleIntro}</p>
        </div>
        <div class="style-grid ${page.styleCols}">
          ${cards}
        </div>
        ${page.styleExtra.trim()}
      </div>
    </section>`;
}

function rulesSection(page) {
  const rules = page.rules.map((r) => `<li>${r}</li>`).join('\n          ');

  return `<section class="p-section" id="rules" aria-labelledby="rulesTitle">
      <div class="wrap">
        <div class="rules-grid">
          <div class="rules-intro reveal">
            <p class="eyebrow">RULES / 须知</p>
            <h2 id="rulesTitle">${page.rulesHeading}</h2>
            <p>${page.rulesIntro}</p>
            ${page.ruleHighlight.trim()}
          </div>
          <ol class="rule-list reveal" style="--d:.08s">
          ${rules}
          </ol>
        </div>

        <div class="boundary-note reveal">
          <p><strong>安全与边界：</strong>本站为光遇游戏内的虚拟情感演绎，不接受违法、自伤自杀诱导或现实伤害内容；所有掌控、偏执、疼感均为双方同意的剧情设定。任何不适，请立刻说安全词 <span class="mark">沈屹，我不喜欢这样</span>，无需理由。</p>
        </div>
      </div>
    </section>`;
}

function docsSection(page) {
  const others = Object.values(STYLES).filter((s) => s.key !== page.key);
  const cards = others
    .map(
      (s, i) => `<a class="cross-card cross-${s.key} reveal" href="${s.page}" style="--d:${i === 0 ? '0.04s' : '0.1s'}">
            <div>
              <small>${s.num} / ${s.enUpper}</small>
              <h3>${s.name}</h3>
              <p>${s.cardDesc}</p>
            </div>
            <span class="cross-go" aria-hidden="true">${arrowSm}</span>
          </a>`
    )
    .join('\n          ');

  return `<section class="p-section docs" id="docs" aria-labelledby="docsTitle">
      <div class="wrap">
        <div class="cross-head reveal">
          <h2 id="docsTitle">另一扇门</h2>
          <a href="index.html#doors">回到三恋总览 →</a>
        </div>
        <div class="cross-grid">
          ${cards}
        </div>
      </div>
    </section>`;
}

function ctaBand(page) {
  return `<section class="cta-band" aria-labelledby="ctaTitle">
      <div class="wrap cta-inner reveal">
        <p class="eyebrow">ENTER / 推门</p>
        <h2 id="ctaTitle">${page.ctaTitle}</h2>
        <p class="cta-lead">想了解【${page.name}】，<strong data-group-text>联系派派即可</strong>，把称呼与喜点发给我就好。</p>
        <div class="cta-actions">
          <a class="btn btn-primary" href="index.html#order">
            怎么联系
            ${arrow}
          </a>
          <a class="btn btn-ghost" href="#rules">再看一遍须知</a>
        </div>
      </div>
    </section>`;
}

function footer() {
  return `<footer class="site-foot">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        ${brand()}
        <p>沈屹的光遇三恋自介。虚恋、病恋、虐恋——三种靠近你的方式。推门之前，请先读须知。</p>
      </div>
      <div class="foot-col">
        <h3>三恋</h3>
        <a href="xulian.html">虚恋 · 钓系 / 日常 / 引导</a>
        <a href="binglian.html">病恋 · 掌控 / 剖析 / 偏执</a>
        <a href="nuelian.html">虐恋 · 剖析 / 白话 / 微文</a>
      </div>
      <div class="foot-col">
        <h3>了解</h3>
        <a href="index.html#about">认识沈屹</a>
        <a href="index.html#choose">三恋速选</a>
        <a href="index.html#quiz">三秒速配</a>
        <a href="index.html#order">须知与边界</a>
      </div>
      <div class="foot-col">
        <h3>联系</h3>
        <p data-group-text>联系派派即可</p>
        <p class="wechat-row" data-wechat-row hidden><span>微信号</span><code data-wechat-id></code><button type="button" data-copy-wechat>复制</button></p>
      </div>
    </div>
    <div class="wrap foot-bottom">
      <p>© 2026 沈屹 · 光遇三恋</p>
      <p>理性交流 · 拒绝违法与自伤引导</p>
    </div>
  </footer>`;
}

function buildPage(page) {
  const prefetch = ['index.html', ...PAGES.filter((p) => p.page !== page.page).map((p) => p.page)]
    .map((h) => `  <link rel="prefetch" href="${h}">`)
    .join('\n');
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${page.metaTitle}</title>
  <meta name="description" content="${page.metaDescription}">
  <meta name="keywords" content="${page.metaKeywords}">
  <meta name="author" content="沈屹">
  <meta name="theme-color" content="${page.themeColor}">
  <meta name="color-scheme" content="${page.colorScheme}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${page.ogTitle}">
  <meta property="og:description" content="${page.ogDescription}">
  <meta property="og:image" content="https://shenyure.github.io/sky/assets/img/og-cover.jpg">
  <meta property="og:url" content="https://shenyure.github.io/sky/${page.page}">
  <meta name="twitter:card" content="summary_large_image">
${prefetch}
  <script type="speculationrules">
  {"prerender":[{"where":{"and":[{"href_matches":"/sky/*"},{"not":{"href_matches":"/sky/"}},{"not":{"href_matches":"/sky/index.html"}}]},"eagerness":"moderate"}]}
  </script>
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/css/style.css">
  <script src="assets/js/config.js" defer></script>
  <script src="assets/js/main.js" defer></script>
</head>
<body class="page theme-${page.key} has-sticky">
  <a class="skip-link" href="#main">跳到正文</a>
  <div class="progress" aria-hidden="true"><span></span></div>

  ${header(page)}

  ${switchBar(page)}

  <main id="main">
    ${hero(page)}

    ${about(page)}

    ${styleSection(page)}

    ${rulesSection(page)}

    ${docsSection(page)}

    ${ctaBand(page)}
  </main>

  ${footer()}

  <div class="sticky-cta" role="region" aria-label="快捷入口">
    <div class="sticky-note">
      <span data-group-text>联系派派即可</span>
      <small>想了解【${page.name}】，先看看须知与边界</small>
    </div>
    <a class="btn btn-primary" href="#rules">先看须知</a>
  </div>
</body>
</html>
`;
}

let count = 0;
for (const page of PAGES) {
  const html = buildPage(page);
  writeFileSync(join(ROOT, page.page), html, 'utf8');
  count += 1;
  console.log(`generated ${page.page} (${html.length} chars)`);
}
console.log(`done: ${count} pages`);
