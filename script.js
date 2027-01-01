(() => {
  const languageButton = document.querySelector('#language');
  const strings = {
    skip: '跳到正文', navWork: '精选项目', navExperience: '经历', navAbout: '关于', connect: '联系我 ↗',
    eyebrow: '市场营销 · 人与协作 · 运营', heroTitle: '细节到位，想法才能真正被看见。',
    heroIntro: '我喜欢用社交媒体内容支持营销活动，也擅长协调项目与线下体验。目前正在寻找吉隆坡的学期内实习机会。',
    marketing: '市场营销', people: '人事与运营', explore: '浏览精选项目 ↓', linkedin: '通过 LinkedIn 联系 ↗',
    location: '马来西亚吉隆坡 · 寻找学期内实习', artLabel: '把想法落地', artSmall: '关于我的实践',
    shortVideos: '条短视频', eventCount: '场线下活动<br>协调执行', artBottom: '保持好奇 · 重视落地',
    metric1: '条短视频制作', metric2: '三个月新增粉丝', metric3: '活动参与者', metric4: '问卷满意度',
    workEyebrow: '精选项目', workTitle: '一些由我参与推进的事情。', workAside: '覆盖内容、社群与项目协作。',
    contentOps: '内容运营', contentTitle: '为信息流创作短视频内容。',
    contentDesc: '将直播片段剪辑成短视频、设计封面，并协助 TikTok 个人账号保持稳定更新。',
    tracking: '内容表现跟踪', readNotes: '查看项目说明',
    contentDetail: '制作约 40 条短视频，并观察内容表现与受众趋势。账号背景数据：约 52,000 名粉丝、累计获赞超过 110 万。这是账号整体数据，并非仅由我个人工作带来的结果。',
    growthLabel: '新增粉丝 · 三个月', communityTag: '社媒增长与活动',
    communityTitle: '在线上与线下连接社群。',
    communityDesc: '参与社媒内容与线下活动协调，通过传播结果和参与者反馈了解哪些内容真正有效。',
    followers: '粉丝增长', events: '场活动', satisfaction: '满意度',
    communityDetail: '参与品牌社媒账号运营；账号在三个月内新增约 8,000 名粉丝，五条活动内容累计约 12,000 次浏览。协调 12 场线下活动，累计 550 多人参与。300 份问卷中，满意度为 92%，重复参与率超过 38%。为活动运营与品牌发展筹得人民币 10 万元启动资金，并协助三场活动收回运营成本。',
    researchTag: '用户调研与团队协作', conceptCaption: '从校园需求出发，形成团队方案。',
    quickTitle: '一个校园点餐平台构想。',
    quickDesc: '在校内商业竞赛中带领五人团队调研学生需求，并完善校园点餐平台构想。',
    studentNeeds: '学生需求', valueProp: '价值主张', marketingPlan: '营销计划',
    quickDetail: '带领五人团队，调研学生需求、梳理平台价值主张，并协调营销计划与项目任务。',
    confirmed: '已确认', inProgress: '处理中', followUp: '待跟进', crossBorder: '跨境业务运营',
    opsTitle: '让细节清晰，让事情继续向前。',
    opsDesc: '协调供应商、海外客户、业务记录与物流更新，并用 Excel 跟踪待办事项。',
    records: '资料管理', followUpTag: '多方跟进',
    opsDetail: '支持每年约 50 笔进出口订单跟进；维护供应商记录，并用 Excel 跟踪订单状态、交期、物流更新和待处理事项。',
    experienceEyebrow: '经历', experienceTitle: '在实践中积累。',
    experienceAside: '内容工作、业务支持与校园项目。',
    roleContent: '内容运营助理 · 远程', roleGM: '总经理助理 · 远程', roleFounding: '创始团队成员',
    operations: '运营', community: '社群', aboutEyebrow: '关于 Quinn',
    aboutTitle: '认真对待沟通，也认真处理细节。',
    aboutDesc: '我在马来西亚国立大学学习工商管理，并积累了内容运营、活动执行和跨境业务支持经验。我喜欢需要沟通、创意与可靠执行力的工作。',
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
