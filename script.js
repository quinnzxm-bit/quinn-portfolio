(() => {
  const languageButton = document.querySelector('#language');
  const strings = {
    skip: '跳到正文', navWork: '精选项目', navExperience: '经历', navAbout: '关于', connect: '联系我',
    eyebrow: '市场营销 · 人与协作 · 运营', heroTitle: '细节到位，想法才能真正被看见。',
    heroIntro: '我喜欢用社交媒体内容支持营销活动，也擅长协调项目与线下体验。目前正在寻找吉隆坡的学期内实习机会。',
    marketing: '市场营销', people: '人事与运营', explore: '浏览精选项目 ↓', linkedin: '通过 LinkedIn 联系',
    location: '马来西亚吉隆坡 · 寻找学期内实习', artLabel: '把想法落地', artSmall: '关于我的实践',
    shortVideos: '视频与社媒内容', artBottom: '保持好奇 · 重视落地',
    metric1: '社媒内容', metric2: '活动支持', metric3: '活动宣传', metric4: '项目协作',
    workEyebrow: '精选项目', workTitle: '一些由我参与推进的事情。', workAside: '覆盖内容、社群与项目协作。',
    contentOps: '内容运营', contentTitle: '为信息流创作短视频内容。',
    contentDesc: '将直播片段剪辑成短视频、设计封面，并协助 TikTok 个人账号保持稳定更新。',
    tracking: '内容表现跟踪', readNotes: '查看项目说明',
    contentDetail: '为 TikTok 个人账号剪辑直播片段、设计封面，并协助整理内容。也会查看内容表现和受众反馈，支持后续更新。',
    growthLabel: '活动宣传案例', communityTag: '活动宣传案例',
    communityTitle: 'MyPlayer × DripKL 跨年派对',
    communityDesc: 'MYPLAYER 公开推文介绍了 MyPlayer × DripKL 跨年派对，呈现音乐阵容、活动内容和票价。',
    presale: '预售 RM88', door: '现场 RM130',
    communityDetail: '公开推文案例：MyPlayer × DripKL 跨年派对，活动时间为 12 月 31 日晚 8 点。推文介绍 DJBronny 和 DJ2ace、Trap/Rage/Drill/Jersey Club/R&B 音乐、飞镖、Cup Toss、Beer Pong、泳池和烧烤，并列出票价：预售 RM88、现场 RM130。',
    communityUgcCopy: '活动参与者发布的体验内容（UGC）聚焦餐饮、音乐与互动环节，以真实参与视角呈现活动，为后续传播提供口碑素材。',
    communityUgcLink: '查看微信活动体验分享 ↗',
    ugcLabel: '参与者体验分享 · 账号信息已隐藏',
    ugcCaption1: '活动现场与体验概览', ugcCaption2: '体验内容节选',
    researchTag: '用户调研与团队协作', conceptCaption: '从校园需求出发，形成团队方案。',
    quickTitle: '一个校园点餐平台构想。',
    quickDesc: '参与校内商业竞赛中的校园点餐构想，协助了解学生需求并完善服务方案。',
    studentNeeds: '学生需求', valueProp: '价值主张', marketingPlan: '营销计划',
    quickDetail: '协助调研学生需求、梳理平台价值主张，并整理营销想法和项目任务。',
    openQuick: '查看 QuickBite 项目网站 ↗',
    photoTag: '独立服务与营销', photoTitle: '从咨询、规划到交付，一手打造吉隆坡陪拍体验。',
    photoDesc: '独立经营吉隆坡城市陪拍服务，负责小红书与微信推广、客户沟通、行程与套餐规划、现场拍摄及成片返图。',
    photoViews: '内容浏览量', photoEngagement: '点赞与收藏', photoBookings: '付费预约',
    photoRevenue: '2026年11月20日至12月31日完成26笔付费预约，收入约人民币4,000元。',
    photoStage1: '客户咨询', photoStage2: '路线与套餐', photoStage3: '拍摄交付',
    routePlanning: '行程规划', openCase: '查看完整项目案例 ↗',
    experienceEyebrow: '经历', experienceTitle: '在实践中积累。',
    experienceAside: '独立服务实践、内容运营与校园项目。',
    rolePhoto: '独立服务项目运营', roleContent: '内容运营助理 · 远程', roleFounding: '创始团队成员',
    community: '社群', aboutEyebrow: '关于 Quinn',
    aboutTitle: '认真对待沟通，也认真处理细节。',
    aboutDesc: '我在马来西亚国立大学学习工商管理，并积累了内容运营、活动执行和独立客户服务经验。我喜欢需要沟通、创意与可靠执行力的工作。',
    study: '学习', interests: '关注方向', interestText: '市场营销 · 社媒内容 · 人事运营 · 活动',
    languages: '语言', languageText: '中文 · 母语<br>英语 · 流利<br>粤语 · 日常交流', tools: '工具',
    contactEyebrow: '保持联系', contactTitle: '好的合作，从一次交流开始。',
    contactDesc: '正在寻找马来西亚吉隆坡的学期内实习机会。',
    footer: '带着好奇与认真，也带一点 Canva。', backTop: '回到顶部 ↑'
  };
  const original = new Map([...document.querySelectorAll('[data-i18n]')].map(el => [el, el.innerHTML]));
  let language = 'en';
  let focus = 'marketing';

  function render() {
    document.documentElement.lang = language;
    for (const [element, english] of original) {
      element.innerHTML = language === 'zh' ? (strings[element.dataset.i18n] || english) : english;
    }
    languageButton.textContent = language === 'en' ? '中文' : 'EN';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Switch to Chinese' : '切换到英文');
    const note = document.querySelector('#focus-note');
    const languageKey = language === 'en' ? 'En' : 'Zh';
    const focusKey = focus === 'marketing' ? 'Marketing' : 'People';
    note.textContent = note.dataset[`focus${languageKey}${focusKey}`];
  }

  languageButton.addEventListener('click', () => {
    language = language === 'en' ? 'zh' : 'en';
    render();
  });
  document.querySelectorAll('[data-focus]').forEach(button => {
    button.addEventListener('click', () => {
      focus = button.dataset.focus;
      document.querySelectorAll('[data-focus]').forEach(item => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      render();
    });
  });
})();
