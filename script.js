const TRACK_CONTENT = {
  ai: {
    title: 'Leila·求职个人主页',
    description: 'Leila 的 AI 产品作品集：To C AI 产品实习、直播间 AI 总结、Agent 与 LLM 评测，以及两个已上线的小红书小工具。',
    heroProof: ['To C AI产品实习', 'AI Coding快速原型', '2款小红书互动产品上线·单款3700+人使用'],
    profileInternship: ['AI产品实习', 'To C 直播间AI总结·商城售后能力接入·用户分层触达'],
    profilePractice: ['AI产品实践', 'Agent·AI Coding·LLM评测'],
    about: '具备 To C AI产品实习与从 0 到 1 产品上线经验，在工作场景深入使用AI；能够梳理用户路径、跨系统状态与异常规则，并通过交互原型验证方案。独立完成两款小红书互动产品上线，分别获得3700+、1900+人使用，熟练使用 Codex 进行 <span class="nowrap-token">AI Coding</span>，兼具产品策划、用户体验设计与快速原型能力。',
    direction: '<strong class="direction-label">职业方向</strong>希望继续从事 AI 产品相关工作，在真实业务场景中设计可控、可验证、可落地的 AI 产品方案。',
    experienceRole: 'AI产品经理实习生',
    experienceSummary: '参与直播间用户画像 AI 总结、学分商城售后能力接入及 APP 站内触达优化，重点负责提示词Prompt 设计、配置与结构化输出设计，以提升用户服务与转化效果。',
    experienceOrder: ['ai-summary', 'aftersales', 'engagement'],
    experienceDetails: {
      aftersalesFirst: '<strong>售后接入方案设计：</strong>针对学分商城缺乏用户自主售后能力的问题，梳理实物商品售后规则及 C 端售后申请、审核处理、状态流转与异常场景，输出含 C 端售后状态展示与 B 端售后状态展示的售后能力接入方案，覆盖 <strong>3 类售后能力、4 类订单场景</strong>，完成 <strong>10 个核心场景页面</strong>的可交互原型；将组件样式、状态操作及异常反馈规范固化为可复用 Skill。',
      aftersalesSecond: '<strong>状态映射表梳理：</strong>梳理业务边界、状态口径与流转规则，建立覆盖 <strong>8 个字段、32 条映射关系、17 种售后结果</strong>的字段映射表。',
      engagementTitle: 'APP 站内触达优化',
      engagementFirst: '<strong>用户分层与数据分析：</strong>基于课程类型、会员等级和学习深度拆解用户行为，梳理学习路径漏斗，识别首页触达率超 <strong>92%</strong>、实际学习页触达率仅 <strong>14.4%–24.8%</strong> 的路径断点，提出首页弹窗、任务卡片及学习入口前置的优化方案。'
    },
    projectOrder: ['agent', 'eval', 'xhs', 'literature'],
    skillOrder: ['ai', 'product', 'prototype', 'data'],
    productSkill: {
      title: '产品设计与推进',
      items: [
        '需求分析：从真实场景拆解需求，输出 PRD、功能定义与流程方案',
        '流程设计：梳理业务流程、页面信息、输入字段、跨系统状态映射与异常规则',
        '方案验证：通过交互原型、评测数据与运行案例验证核心路径，明确能力边界与后续指标',
        '协作推进：对接业务老师、UI、前后端与测试，跟踪优先级、负责人和实施状态'
      ]
    },
    prototypeSkill: {
      title: '原型与开发',
      items: [
        '原型工具：Figma（基础）；熟练使用 Codex 辅助 Vibe Coding',
        '前端实现：使用 HTML / CSS / JavaScript 搭建 Web 交互原型',
        '工作流开发：梳理运行逻辑、模型 API 接入与前后端联调，完成案例回放',
        '产品部署：完成 GitHub Pages、Render 与小红书小工具部署，将原型转化为可公开体验的产品'
      ]
    },
    dataSkill: {
      title: '数据分析与语言能力',
      items: [
        '数据处理：Excel、SQL；统计分析与可视化呈现',
        '分析验证：用户分层、漏斗分析、按质量维度与风险等级进行评测拆分及指标口径核对',
        '英语能力：中英文文本分析、术语核查；TEM-8、CET-6 604 分、国际人才英语高级证书',
        '竞赛荣誉：“外研社·国才杯”全国大学生英语辩论赛安徽省冠军、华东赛二等奖、国家级三等奖；全国大学生英语竞赛国家级三等奖；全国口译大赛全国决赛优秀奖；南京国际辩论迷你赛公开组最佳辩手'
      ]
    },
    xhsTitle: '小红书小工具上线与用户验证',
    xhsTag: 'AI Coding 产品实践',
    xhsRole: '产品设计与开发',
    xhsDescription: '独立完成 2 款小红书小工具的需求拆解、交互设计与开发上线，分别超3000+与1900+人使用，获得真实用户使用验证。',
    contact: '求职方向：AI 产品经理。欢迎通过邮件联系。',
    footer: 'Leila · AI 产品作品集',
    resumeHref: './assets/AI产品-汤嘉懿-中国海洋大学985-27届硕.pdf?v=20261209-01',
    resumeDownload: 'AI产品-汤嘉懿-中国海洋大学985-27届硕.pdf'
  },
  pm: {
    title: 'Leila·求职个人主页',
    description: 'Leila 的产品经理作品集：To C 产品实习、用户体验流程与跨系统规则设计，以及两个已上线的互动产品。',
    heroProof: ['To C 产品实习', 'AI Coding 快速原型', '2款小红书互动产品上线·单款3700+人使用'],
    profileInternship: ['产品实习', '售后能力·用户触达·AI总结'],
    profilePractice: ['产品实践', '小红书互动产品·Agent·评测看板'],
    about: '具备 To C 产品实习与从 0 到 1 产品上线经验，围绕学分商城售后、APP 站内触达和直播间 AI 总结参与需求拆解与方案设计；能够梳理用户路径、跨系统状态与异常规则，并通过交互原型验证方案。独立完成两款小红书互动产品上线，分别获得3700+、1900+人使用，熟练使用 Codex 进行 <span class="nowrap-token">AI Coding</span>，兼具产品策划、用户体验设计与快速原型能力。',
    direction: '<strong class="direction-label">职业方向</strong>希望继续从事产品经理相关工作，将复杂业务流程转化为清晰、可落地的产品方案。',
    experienceRole: '产品经理实习生',
    experienceSummary: '参与学分商城售后能力接入、APP 站内用户分层触达及直播间用户画像 AI 总结，梳理业务规则、状态映射与学习路径，输出产品及交互方案。',
    experienceOrder: ['aftersales', 'engagement', 'ai-summary'],
    experienceDetails: {
      aftersalesFirst: '<strong>售后接入方案设计：</strong>针对学分商城缺乏用户自主售后能力、月均约 <strong>110 单</strong>依赖人工处理的问题，梳理实物商品售后规则及 C 端售后申请、审核处理、状态流转与异常场景，输出含 C 端售后状态展示与 B 端售后状态展示的售后能力接入方案，覆盖 <strong>3 类售后能力、4 类订单场景</strong>，完成 <strong>10 个核心场景页面</strong>的可交互原型；将组件样式、状态操作及异常反馈规范固化为可复用 Skill。',
      aftersalesSecond: '<strong>状态映射表梳理：</strong>梳理业务边界、状态口径与流转规则，基于售后进度与结果自定义售后状态字段，建立覆盖 <strong>8 个字段、32 条映射关系、17 种售后结果</strong>的字段映射表。',
      engagementTitle: 'APP 站内用户分层触达策略设计',
      engagementFirst: '<strong>用户分层与触达策略：</strong>基于课程类型、会员等级和学习深度拆解用户行为，识别用户需求分化，参与制定“新手兴趣引导—中阶精准推荐—高阶履约与复购”的分层触达策略，明确不同人群的推荐内容。'
    },
    projectOrder: ['xhs', 'agent', 'eval', 'literature'],
    skillOrder: ['product', 'prototype', 'data', 'ai'],
    productSkill: {
      title: '产品设计与推进',
      items: [
        '需求分析：开展用户调研与业务场景拆解，输出 PRD 和功能方案',
        '流程设计：梳理业务流程、信息架构、跨系统状态映射与异常规则',
        '原型验证：明确页面结构、交互规则和状态权限，验证核心路径',
        '协作推进：对接业务老师、UI、前后端与测试，跟踪优先级、负责人和实施状态'
      ]
    },
    prototypeSkill: {
      title: '原型与开发',
      items: [
        '原型工具：Figma（基础）；熟练使用 Codex 辅助 Vibe Coding',
        '前端实现：使用 HTML / CSS / JavaScript 搭建 Web 交互原型',
        '工作流开发：梳理运行逻辑、模型 API 接入与前后端联调',
        '产品部署：完成 GitHub Pages、Render 与小红书互动产品上线'
      ]
    },
    dataSkill: {
      title: '数据分析与语言能力',
      items: [
        '数据处理：Excel、SQL；统计分析与可视化呈现',
        '分析验证：用户分层、漏斗分析、评测拆分与指标口径核对',
        '英语能力：TEM-8、CET-6 604 分、国际人才英语高级证书',
        '竞赛荣誉：全国大学生英语辩论赛安徽省冠军、国家级三等奖；全国大学生英语竞赛国家级三等奖；全国口译大赛全国决赛优秀奖；南京国际辩论迷你赛公开组最佳辩手'
      ]
    },
    xhsTitle: '小红书互动产品策划与开发上线',
    xhsTag: '产品实践',
    xhsRole: '产品策划与开发',
    xhsDescription: '独立完成 2 款小红书互动产品的用户需求拆解、产品方案、交互流程、前端页面实现与开发上线，分别获3700+与1900+人使用，获得真实用户使用验证。',
    contact: '求职方向：产品经理。欢迎通过邮件联系。',
    footer: 'Leila · 产品经理作品集',
    resumeHref: './assets/产品-汤嘉懿-中国海洋大学985-27届硕.pdf?v=20261209-01',
    resumeDownload: '产品-汤嘉懿-中国海洋大学985-27届硕.pdf'
  }
};

function getPortfolioTrack() {
  const requested = new URLSearchParams(window.location.search).get('track')?.toLowerCase();
  return ['pm', 'product', 'traditional'].includes(requested) ? 'pm' : 'ai';
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function reorderChildren(containerId, dataAttribute, order) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const children = [...container.children];
  order.forEach((key) => {
    const child = children.find((item) => item.dataset[dataAttribute] === key);
    if (child) container.appendChild(child);
  });
}

function applyPortfolioTrack() {
  const track = getPortfolioTrack();
  const content = TRACK_CONTENT[track];
  document.documentElement.dataset.track = track;
  document.body.dataset.track = track;
  document.title = content.title;

  const description = document.getElementById('page-description');
  if (description) description.setAttribute('content', content.description);

  ['primary', 'secondary', 'tertiary'].forEach((key, index) => {
    setText(`hero-proof-${key}`, content.heroProof[index]);
  });
  setText('profile-internship-title', content.profileInternship[0]);
  setText('profile-internship-copy', content.profileInternship[1]);
  setText('profile-practice-title', content.profilePractice[0]);
  setText('profile-practice-copy', content.profilePractice[1]);

  const about = document.getElementById('about-copy');
  if (about) about.innerHTML = content.about;
  const direction = document.getElementById('direction-copy');
  if (direction) direction.innerHTML = content.direction;

  setText('experience-role', content.experienceRole);
  setText('experience-summary', content.experienceSummary);
  reorderChildren('experience-modules', 'experience', content.experienceOrder);
  const aftersalesItems = document.querySelectorAll('[data-experience="aftersales"] .work-list li');
  if (aftersalesItems[0]) aftersalesItems[0].innerHTML = content.experienceDetails.aftersalesFirst;
  if (aftersalesItems[1]) aftersalesItems[1].innerHTML = content.experienceDetails.aftersalesSecond;
  const engagement = document.querySelector('[data-experience="engagement"]');
  if (engagement) {
    const heading = engagement.querySelector('h5');
    const firstItem = engagement.querySelector('.work-list li');
    if (heading) heading.dataset.title = content.experienceDetails.engagementTitle;
    if (firstItem) firstItem.innerHTML = content.experienceDetails.engagementFirst;
  }
  reorderChildren('portfolio-projects', 'project', content.projectOrder);
  reorderChildren('skills-grid', 'skill', content.skillOrder);

  document.querySelectorAll('#experience-modules > .experience-module').forEach((module, index) => {
    const heading = module.querySelector('h5');
    if (!heading) return;
    const labels = ['项目一', '项目二', '项目三'];
    heading.textContent = `${labels[index] || `项目${index + 1}`} ${heading.dataset.title || ''}`.trim();
  });

  [
    ['product', content.productSkill],
    ['prototype', content.prototypeSkill],
    ['data', content.dataSkill]
  ].forEach(([key, skillContent]) => {
    const skill = document.querySelector(`[data-skill="${key}"]`);
    if (!skill || !skillContent) return;
    const heading = skill.querySelector('h3');
    const list = skill.querySelector('.skill-list');
    if (heading) heading.textContent = skillContent.title;
    if (list) list.innerHTML = skillContent.items.map((item) => `<li>${item}</li>`).join('');
  });

  document.querySelectorAll('#portfolio-projects > .project').forEach((project, index) => {
    const number = project.querySelector('.project-number');
    if (number) number.textContent = String(index + 1).padStart(2, '0');
  });

  setText('project-xhs', content.xhsTitle);
  setText('xhs-project-tag', content.xhsTag);
  setText('xhs-project-role', content.xhsRole);
  const xhsDescription = document.querySelector('.xhs-project .project-description');
  if (xhsDescription) xhsDescription.textContent = content.xhsDescription;
  setText('contact-copy', content.contact);
  setText('site-footer', content.footer);

  document.querySelectorAll('a.js-resume').forEach((link) => {
    link.href = content.resumeHref;
    link.download = content.resumeDownload;
  });
}

applyPortfolioTrack();

const copyButton = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
const email = 'tjy18726041937@163.com';
let resetTimer;

function fallbackCopy() {
  const field = document.createElement('textarea');
  field.value = email;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, email.length);
  let copied = false;
  try { copied = document.execCommand('copy'); }
  finally { field.remove(); copyButton.focus({ preventScroll: true }); }
  return copied;
}

copyButton.addEventListener('click', async () => {
  if (copyButton.getAttribute('aria-busy') === 'true') return;
  clearTimeout(resetTimer);
  copyButton.setAttribute('aria-busy', 'true');
  copyButton.textContent = '复制中…';
  copyStatus.textContent = '';
  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
      copied = true;
    }
  } catch { /* Local files and denied clipboard permissions use the fallback. */ }
  if (!copied) {
    try { copied = fallbackCopy(); } catch { copied = false; }
  }
  copyButton.setAttribute('aria-busy', 'false');
  copyButton.textContent = copied ? '已复制 ✓' : '重试复制';
  copyStatus.dataset.state = copied ? 'success' : 'error';
  copyStatus.textContent = copied ? '邮箱已复制到剪贴板。' : '未能自动复制，请长按或选中上方邮箱手动复制。';
  if (copied) {
    resetTimer = setTimeout(() => {
      copyButton.textContent = '复制邮箱';
      copyStatus.textContent = '';
      delete copyStatus.dataset.state;
    }, 2500);
  }
});

// Product reviews use the same quick vertical reveal pattern as the reference site.
document.querySelectorAll('.review-toggle').forEach((toggle) => {
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!panel) return;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    panel.setAttribute('aria-hidden', String(!open));
  });
});

// Keep navigation state aligned with the section currently being read.
if ('IntersectionObserver' in window) {
  const navigationLinks = [...document.querySelectorAll('nav a')];
  const sectionObserver = new IntersectionObserver((entries) => {
    const active = entries.find((entry) => entry.isIntersecting);
    if (!active) return;
    navigationLinks.forEach((link) => {
      if (link.hash === `#${active.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id], .hero').forEach((section) => sectionObserver.observe(section));
}

// Compact mobile navigation: click, keyboard, outside click and breakpoint reset.
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.getElementById('main-nav');
const workDropdown = document.querySelector('.nav-dropdown');
const workDropdownTrigger = document.querySelector('.nav-dropdown-trigger');
function closeMenu(returnFocus = false) {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', '展开导航');
  mainNav.classList.remove('is-open');
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? '收起导航' : '展开导航');
  mainNav.classList.toggle('is-open', open);
});
mainNav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header-inner')) closeMenu();
});
window.matchMedia('(max-width: 760px)').addEventListener('change', () => closeMenu());

workDropdownTrigger?.addEventListener('click', () => {
  const open = workDropdownTrigger.getAttribute('aria-expanded') !== 'true';
  workDropdownTrigger.setAttribute('aria-expanded', String(open));
  workDropdown?.classList.toggle('is-open', open);
});
workDropdown?.addEventListener('mouseleave', () => {
  workDropdownTrigger?.setAttribute('aria-expanded', 'false');
  workDropdown.classList.remove('is-open');
});

// 平台使用数据：卡片里的截图点击后打开完整原图，便于 HR 放大核对具体数字。
const proofLightbox = document.getElementById('proof-lightbox');
const proofLightboxImage = document.getElementById('proof-lightbox-image');
const proofLightboxTitle = document.getElementById('proof-lightbox-title');
let proofTrigger = null;

document.querySelectorAll('.platform-data-stack .clickable-proof').forEach((proof) => {
  proof.addEventListener('click', () => {
    const source = proof.querySelector('img');
    if (!proofLightbox || !proofLightboxImage || !source) return;
    proofTrigger = proof;
    const alt = source.getAttribute('alt') || '平台使用数据';
    proofLightboxImage.removeAttribute('srcset');
    // 卡片和弹窗共用同一份高清证据图；弹窗尺寸由 CSS 放大，避免点开后反而更小。
    const hiRes = source.dataset.full || source.currentSrc || source.getAttribute('src');
    proofLightboxImage.src = hiRes;
    proofLightboxImage.width = source.naturalWidth || Number(source.getAttribute('width')) || 2170;
    proofLightboxImage.height = source.naturalHeight || Number(source.getAttribute('height')) || 549;
    proofLightboxImage.style.removeProperty('width');
    proofLightboxImage.alt = alt;
    if (proofLightboxTitle) {
      proofLightboxTitle.textContent = alt.split('，')[0].replace(/使用数据$/, '') + ' · 平台使用数据';
    }
    proofLightbox.showModal();
    requestAnimationFrame(() => proofLightbox.querySelector('.proof-lightbox-body')?.scrollTo(0, 0));
  });
});

proofLightbox?.querySelector('.proof-lightbox-close')?.addEventListener('click', () => proofLightbox.close());
proofLightbox?.addEventListener('click', (event) => {
  if (event.target === proofLightbox) proofLightbox.close();
});
proofLightbox?.addEventListener('close', () => proofTrigger?.focus());

/* 微信「手机端」内置浏览器（iOS WKWebView / 安卓 X5）不支持 <a download> 触发的文件下载：
   点击后不发起真实请求，只会落下一个 0KB 的空文件，并被微信按下载文件名缓存成
   「坏记录」（之后换了文件也不重新请求）。而微信内置查看器本身能正常渲染 PDF，
   所以这里不做任何弹层，只做两件事：
     ① 摘掉 download 属性 —— 按钮变成普通链接，点击直接在微信里「预览」PDF，
        预览页可用「··· / 用其他应用打开」保存到文件；
     ② 文案由「下载简历 PDF」改成「预览简历」，避免用户以为点了没反应。
   生效范围仅限「手机微信」：桌面浏览器、微信电脑版（WindowsWechat / MacWechat）
   以及手机自带浏览器一律不受影响，仍照常下载、保留中文文件名。 */
const ua = navigator.userAgent;
const isMobileWeChat = /MicroMessenger/i.test(ua) && /Android|iPhone|iPad|iPod/i.test(ua);
if (isMobileWeChat) {
  document.querySelectorAll('a.js-resume').forEach((link) => {
    link.removeAttribute('download');
    link.textContent = '预览简历';
  });
}
