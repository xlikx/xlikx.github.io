(() => {
  let currentLang = 'zh';

  // Bilingual Dictionary (Chinese & English)
  const i18n = {
    zh: {
      skip: '跳转到正文',
      brand: "徐浩轩",
      navWork: '精选作品',
      navAmazon: '亚马逊套图',
      navDtc: '独立站',
      navIndex: '项目索引',
      navSpecs: '履历与技能',
      dtcTitle: "独立站视觉与动态设计",
      dtcDesc: "围绕圣诞季和黑色星期五，把同一场促销延展到首页视频、横幅和邮件。",
      dtcVid1Title: "圣诞季",
      dtcVid1Meta: "首页短片 · C4D / After Effects",
      dtcVid2Title: "黑色星期五",
      dtcVid2Meta: "促销短片 · 剪辑与渲染",
      dtcMatTitle: "三防垫产品套图",
      dtcAs11Title: "AS11 家居场景",
      dtcEdmLongTitle: "EDM 邮件设计",
      dtcEdmLongSpec: "上下滚动或拖动长图",
      edmSync: "同步滚动",
      dtcEdm1Label: "促销邮件",
      dtcEdm2Label: "故事邮件",
      amzVidTitle: "手表充电线 · 产品动画",
      amzVidSpec: '16:9 · 00:30 · Cinema 4D 产品结构与材质表现',
      amzTitle: "亚马逊套图与 A+",
      amzDesc: "从智能宠物用品到数码配件，为亚马逊和沃尔玛设计产品主图、功能图与详情页。",
      suiteTab1: "AS12 双配色",
      suiteTab2: "AS12 安全",
      suiteTab3: "AS12 全灰",
      suiteTab4: "AS11 德国",
      suiteTab5: "AS11 极简",
      suiteTab6: "S17 手表",
      suiteTab7: "三星充电线",
      suiteTab8: "佳明二合一",
      suiteTab9: "冰箱置物架",
      slotGuide: '槽位标注',
      heroLead: "我是徐浩轩，常驻深圳的视觉与动态设计师，专注三维产品渲染、社媒海报和广告动画。",
      heroCta1: "浏览作品",
      heroCta2: "个人履历",
      workTitle: '精选作品',
      workDesc: "从一组客厅渲染，到节日海报、包装和社媒轮播。",
      case1Meta: "PETPIVOT   /   AutoScooper 12",
      case1Title: "客厅里的自动猫砂盆",
      case1Summary: "一台自动猫砂盆会占多少空间？我用沙发和壁炉作参照，再用树灯和木地板的反光，把白色机身融进圣诞夜的客厅。",
      specRoleLabel: "角色",
      case1Role: "视觉与动态设计师",
      specDelivLabel: "交付",
      case1Deliv: "三维渲染、场景合成、社媒海报与包装",
      specToolsLabel: "工具",
      case1Tools: 'C4D · KeyShot · Photoshop · Illustrator',
      inspectBtn: "查看案例",
      work2Title: "清洁方式对比",
      work2Meta: "对比海报系列 · 7 月",
      work3Title: "Confession",
      work3Meta: "社媒轮播 · 10 月 · 8 张",
      work4Title: "夏日养猫误区",
      work4Meta: "科普轮播 · 7 月",
      indexTitle: '项目索引',
      idxList: "列表",
      idxGrid: "图览",
      idx1Name: "暖光客厅",
      idx1Role: "AutoScooper 12 · 空间渲染",
      idx1Lead: "同一款猫砂盆在客厅里的四种摆放方式。窗影落在墙上，双机并排的构图让两种配色一目了然。",
      idx2Name: "白底产品精修",
      idx2Role: "AutoScooper 12 · 棚拍渲染",
      idx2Lead: "用 C4D 建模，在 KeyShot 里模拟棚拍布光。柔和的灰阶让白色外壳、内胆和踏板在浅色背景上依然清晰。",
      idx3Name: "微缩世界",
      idx3Role: "PoPoLitter · 包装与三维合成",
      idx3Lead: "把猫砂包装变成微缩场景，用攀爬的小猫、吊车和岩石表现颗粒与结团的细节。",
      idx4Name: "Confession",
      idx4Role: "PETPIVOT · 社媒轮播设计",
      idx4Lead: "以“为什么想换猫砂盆？”开场，用八张轮播图展开养猫人的日常烦恼。",
      idx5Name: "圣诞客厅",
      idx5Role: "PETPIVOT · 节日场景合成",
      idx5Lead: "从红丝绒沙发旁的圣诞树，到雪地里的姜饼屋，五幅画面用不同的节日布景呈现产品。",

      specsTitle: "履历与技能",
      specsDesc: "深耕跨境电商与消费电子 / 智能硬件视觉领域 4 年，擅长将 3D 建模渲染、动态视频与商业排版系统结合，打造高转化、强品牌感的产品视觉方案。",
      specExpLabel: '工作经历',
      specExpVal: "<div class=\"job\"><strong>深圳谷子科技有限公司</strong><span>2026 – PRESENT</span><small>高级电商视觉与品牌设计 · 主导 AS12 / AS11 智能猫砂盆亚马逊旗舰 A+ 系统、PetPivot 独立站白灰 UI、圣诞季官网 Banner、otoging 品牌故事、MitoX 信息图及 AIGC 社媒创意落地。</small></div><div class=\"job\"><strong>深圳市火星码头科技有限公司</strong><span>2025.02 – 2026.04</span><small>视觉动态设计 · CCD 相机 / 儿童手表 / 包装 · 负责全线产品 3D 建模渲染与亚马逊套图设计，主导产品外形 CMF 配色、4K 数码相机包装盒结构视觉，以及 AmazingOcean / EETNL 品牌礼品卡设计。</small></div><div class=\"job\"><strong>深圳市原点科技有限公司</strong><span>2022.05 – 2024.02</span><small>跨境美工设计 · 3C 数码 / 车载应急电源 / 家居 · 负责 JumpBolt 车载充气应急电源、三星 / Fitbit 磁吸无线充、Honeystar 磁吸调料架等产品建模渲染、亚马逊店铺套图、站内广告图及 3D 渲染动画视频广告。</small></div>",
      specEduLabel: '教育背景',
      specEduVal: "<div class=\"job\"><strong>河源职业技术学院</strong><span>2019.09 – 2022.06</span><small>工业设计专业</small></div>",
      specSoftLabel: '软件工具',
      specSoftVal: "Cinema 4D · KeyShot · Photoshop · Illustrator · After Effects · Premiere Pro",
      specScopeLabel: '擅长领域',
      specScopeVal: "三维建模与渲染、产品配色、包装与礼品卡、电商套图和视频广告",
      aboutBio: "<p>我是徐浩轩，毕业于河源职业技术学院工业设计专业。做产品图时，我会先想两件事。它放在家里有多大？人会怎么用它？</p><p>有时，沙发扶手就能交代尺寸，一束侧光就能让人看清材质。这也是我喜欢搭建三维场景的原因。</p><p>工作之外，我喜欢摄影、电影、音乐、游戏和美食。</p>",
      aboutStatus: "中国 · 广东深圳",
      contactTitle: '期待一起打造打动人心的视觉作品。',
      copyLabel: '复制',
      copiedLabel: '已复制',
      footerCopy: "© 2026 徐浩轩   Xu Haoxuan",
      backToTop: "返回顶部",
      drawerDerivTitle: "系列作品",
    },
    en: {
      skip: 'Skip to content',
      brand: "徐浩轩",
      navWork: 'Selected Work',
      navAmazon: 'Amazon Suites',
      navDtc: 'DTC Storefront',
      navIndex: 'Index',
      navSpecs: 'Experience',
      dtcTitle: "Storefront & motion",
      dtcDesc: "Seasonal campaigns across homepage films, banners and emails for Christmas and Black Friday.",
      dtcVid1Title: "Christmas",
      dtcVid1Meta: "Homepage film · C4D / After Effects",
      dtcVid2Title: "Black Friday",
      dtcVid2Meta: "Campaign film · Editing and rendering",
      dtcMatTitle: "Protective mats",
      dtcAs11Title: "AS11 interiors",
      dtcEdmLongTitle: "Email campaigns",
      dtcEdmLongSpec: "Scroll or drag to explore",
      edmSync: "Sync scrolling",
      dtcEdm1Label: "Promotion",
      dtcEdm2Label: "Story",
      amzVidTitle: "Watch charger · Product film",
      amzVidSpec: '16:9 · 00:30 · Cinema 4D Modeling & Material Animation',
      amzTitle: "Amazon listings & A+",
      amzDesc: "Listing images, feature callouts and detail pages for pet care and electronics on Amazon and Walmart.",
      suiteTab1: "AS12 Colours",
      suiteTab2: "AS12 Safety",
      suiteTab3: "AS12 Grey",
      suiteTab4: "AS11 DE",
      suiteTab5: "AS11 Minimal",
      suiteTab6: "S17 Watch",
      suiteTab7: "Samsung",
      suiteTab8: "Garmin",
      suiteTab9: "Fridge rack",
      slotGuide: 'Slot Guide',
      heroLead: "I’m a visual and motion designer in Shenzhen. I make product renders, posters and animated ads.",
      heroCta1: "View work",
      heroCta2: "Experience",
      workTitle: 'Selected Work',
      workDesc: "Interiors, holiday campaigns, packaging and social carousels.",
      case1Meta: "PETPIVOT   /   AutoScooper 12",
      case1Title: "At home with AutoScooper",
      case1Summary: "How much room does a litter box take up? The sofa and fireplace give a sense of scale. Light from the tree and reflections from the wood floor bring the white shell into the scene.",
      specRoleLabel: "Role",
      case1Role: "Visual & motion designer",
      specDelivLabel: "Scope",
      case1Deliv: "3D rendering, compositing, social and packaging",
      specToolsLabel: "Tools",
      case1Tools: 'C4D · KeyShot · Photoshop · Illustrator',
      inspectBtn: "View case",
      work2Title: "Before & after",
      work2Meta: "Comparison series · July",
      work3Title: "Confession",
      work3Meta: "Social carousel · October · 8 slides",
      work4Title: "Summer cat care myths",
      work4Meta: "Educational carousel · July",
      indexTitle: 'Project Index',
      idxList: "List",
      idxGrid: "Grid",
      idx1Name: "Sunlit interiors",
      idx1Role: "AutoScooper 12 · Interior CGI",
      idx1Lead: "Four living room arrangements for the AutoScooper 12. In the first, the two finishes sit side by side in the same window light.",
      idx2Name: "Studio study",
      idx2Role: "AutoScooper 12 · Studio CGI",
      idx2Lead: "Modelled in C4D and lit in KeyShot. Soft greys separate the white shell, tray and step from the studio background.",
      idx3Name: "Miniature worlds",
      idx3Role: "PoPoLitter · Packaging & CGI",
      idx3Lead: "Tiny cats climb the packaging. A crane and a miniature landscape show how the litter clumps.",
      idx4Name: "Confession",
      idx4Role: "PETPIVOT · Social carousel",
      idx4Lead: "An eight-slide social series opens with one question. Why do you want to upgrade the litter box?",
      idx5Name: "Home for Christmas",
      idx5Role: "PETPIVOT · Seasonal campaign",
      idx5Lead: "Five seasonal scenes, from a Christmas tree beside a red velvet sofa to a gingerbread house in the snow.",

      specsTitle: "Experience & tools",
      specsDesc: "4 years in cross-border e-commerce and consumer electronics / smart hardware visuals — combining 3D rendering, motion video, and commercial layout systems for high-converting brand experiences.",
      specExpLabel: 'Experience',
      specExpVal: "<div class=\"job\"><strong>Shenzhen Guzi Technology Co., Ltd.</strong><span>2026 – PRESENT</span><small>Senior E-Commerce &amp; Brand Designer · Led AS12 / AS11 Amazon flagship A+ systems, PetPivot storefront UI, Christmas homepage banners, otoging brand story, MitoX infographics, and AIGC social visuals.</small></div><div class=\"job\"><strong>Shenzhen Huoxing Matou Technology Co., Ltd.</strong><span>2025.02 – 2026.04</span><small>Visual &amp; Motion Designer · CCD Cameras / Kids’ Watches / Packaging · Led 3D rendering, Amazon suites, CMF colorways, 4K camera packaging structures, and AmazingOcean / EETNL gift cards.</small></div><div class=\"job\"><strong>Shenzhen Yuandian Technology Co., Ltd.</strong><span>2022.05 – 2024.02</span><small>Cross-Border E-Commerce Designer · 3C / Jump Starter / Home · Built 3D renders, Amazon listing suites, storefront ads, and 3D motion videos for JumpBolt, Samsung / Fitbit chargers, and Honeystar.</small></div>",
      specEduLabel: 'Education',
      specEduVal: "<div class=\"job\"><strong>Heyuan Polytechnic</strong><span>2019.09 – 2022.06</span><small>Industrial design</small></div>",
      specSoftLabel: 'Software',
      specSoftVal: "Cinema 4D · KeyShot · Photoshop · Illustrator · After Effects · Premiere Pro",
      specScopeLabel: 'Capabilities',
      specScopeVal: "3D modelling and rendering, colour design, packaging, gift cards, product imagery and video ads",
      aboutBio: "<p>I’m Xu Haoxuan. I studied industrial design at Heyuan Polytechnic. I start a product image with two questions. How much space does it take up at home? How will someone use it?</p><p>Sometimes the arm of a sofa is enough to show scale. Light from the side reveals a surface. That’s what I enjoy about building scenes in 3D.</p><p>Outside work I enjoy photography, film, music, games and food.</p>",
      aboutStatus: "Shenzhen, China",
      contactTitle: 'Let’s craft visuals that resonate.',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      footerCopy: "© 2026 Xu Haoxuan",
      backToTop: "Back to top",
      drawerDerivTitle: "Series",
    }
  };

  const applyLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = i18n[lang];
    frames.forEach((frame,i) => { frame.firstElementChild.alt = frameNames[lang][i]; });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('is-active', opt.dataset.lang === lang);
    });



    // Update active Amazon suite text
    if (typeof renderSuite === 'function') renderSuite(activeSuiteId);
  };

  // Language Toggle Button
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = currentLang === 'zh' ? 'en' : 'zh';
      langToggle.setAttribute('aria-pressed', String(nextLang === 'en'));
      applyLanguage(nextLang);
    });
  }

  // 1. Slot Guide removed — clean production view only

  // Keep off-screen posters and artwork out of the critical loading path.
  function loadNearby(el) {
    if (el.dataset.poster) el.poster = el.dataset.poster;
    if (el.dataset.near) el.src = el.dataset.near;
  }
  const nearby = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      loadNearby(entry.target);
      nearby.unobserve(entry.target);
    }
  }, {rootMargin:'155px 0px'});
  document.querySelectorAll('[data-near], video[data-poster]').forEach(el => nearby.observe(el));

  // Compact navigation, keyboard access and full-frame previews.
  const menu = document.getElementById('menu-toggle');
  const navigation = document.getElementById('navigation');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navigation.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
    if (e.target.matches('[role="button"]') && ['Enter',' '].includes(e.key)) {
      e.preventDefault();
      e.target.click();
    }
  });
  matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

  // Mark the section crossing the top third of the screen.
  const navLinks = [...navigation.querySelectorAll("a")];
  const sections = navLinks.map(a => document.querySelector(a.hash));
  function highlightSection() {
    const line = innerHeight * .33;
    sections.forEach((section,i) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line) navLinks[i].setAttribute("aria-current","location");
      else navLinks[i].removeAttribute("aria-current");
    });
  }
  const observer = new IntersectionObserver(highlightSection, {threshold: [0, .05, .15, .25, .35, .5, .75, 1]});
  sections.forEach(section => observer.observe(section));
  window.addEventListener("scrollend", highlightSection);
  window.addEventListener("resize", highlightSection);

  const frames = [...document.querySelectorAll('.triptych-frame')];
  const frameNames = {
    zh: frames.map(el => el.firstElementChild.alt),
    en: ['A cat in afternoon light', 'Cat on a gift box snowman', 'Gingerbread litter box in the snow']
  };
  const viewer = document.querySelector('#viewer');
  let activeFrame = 0;
  function showFrame(index) {
    activeFrame = (index + frames.length) % frames.length;
    const img = frames[activeFrame].firstElementChild;
    viewer.querySelector('img').src = img.src;
    viewer.querySelector('img').alt = img.alt;
    viewer.querySelector('output').textContent = '0' + (activeFrame + 1) + ' / 0' + frames.length;
  }
  frames.forEach((frame, i) => frame.addEventListener('click', () => {
    showFrame(i);
    viewer.showModal();
  }));
  viewer.querySelector('.viewer-close').onclick = () => viewer.close();
  viewer.querySelector('.viewer-tools button:first-child').onclick = () => showFrame(activeFrame - 1);
  viewer.querySelector('.viewer-tools button:last-child').onclick = () => showFrame(activeFrame + 1);
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') showFrame(activeFrame + 1);
    if (e.key === 'ArrowLeft') showFrame(activeFrame - 1);
  });


  // 2B. Interactive Amazon Listing Suites Switcher
  let activeSuiteId = 's1';
  const suitesData = {
    s1: {
      zh: { title: 'AS12 双配色系列', spec: '8 张主图 · 2000 × 2000 · 点开对比白灰与全灰款' },
      en: { title: 'AS12 in two finishes', spec: '8 images · 2000 × 2000 · Open to compare finishes' },
      aplus: null,
      isAplusGrid: false,
      images: [
        'assets/amazon/s1-white/01.jpg',
        'assets/amazon/s1-white/02.jpg',
        'assets/amazon/s1-white/03.jpg',
        'assets/amazon/s1-white/04.jpg',
        'assets/amazon/s1-white/05.jpg',
        'assets/amazon/s1-white/06.jpg',
        'assets/amazon/s1-white/07.jpg',
        'assets/amazon/s1-white/08.jpg'
      ],
      counterparts: [
        { src: 'assets/amazon/s1-grey/01.jpg', label: '全灰 · 01 主图' },
        { src: 'assets/amazon/s1-grey/02.jpg', label: '全灰 · 02 安全感应' },
        { src: 'assets/amazon/s1-grey/03.jpg', label: '全灰 · 03 占地与体型' },
        { src: 'assets/amazon/s1-grey/04.jpg', label: '全灰 · 04 大容量' },
        { src: 'assets/amazon/s1-grey/05.jpg', label: '全灰 · 05 踏板高度' },
        { src: 'assets/amazon/s1-grey/06.jpg', label: '全灰 · 06 静音运行' },
        { src: 'assets/amazon/s1-grey/07.jpg', label: '全灰 · 07 智能滤砂' },
        { src: 'assets/amazon/s1-grey/08.jpg', label: '全灰 · 08 配件清单' }
      ]
    },
    s2: {
      zh: { title: 'AS12 安全安心系列（全套 14 张）', spec: '2000×2000 全套 7 张主图与卖点附图 + 1464×600 全套 7 张桌面 A+ 横幅' },
      en: { title: 'AS12 Safety-First Series (Full 14-Asset Suite)', spec: '7 × 2000×2000 Listing Suite + 7 × 1464×600 Desktop A+ Banners' },
      aplus: null,
      aplusGrid1464: true,
      isAplusGrid: false,
      images: [
        'assets/amazon/s2/1.jpg',
        'assets/amazon/s2/2.jpg',
        'assets/amazon/s2/3.jpg',
        'assets/amazon/s2/4.jpg',
        'assets/amazon/s2/5.jpg',
        'assets/amazon/s2/6.jpg',
        'assets/amazon/s2/7.jpg'
      ],
      aplusGrid: [
        'assets/amazon/s2/aplus.jpg',
        'assets/amazon/s2/aplus-2.jpg',
        'assets/amazon/s2/aplus-3.jpg',
        'assets/amazon/s2/aplus-4.jpg',
        'assets/amazon/s2/aplus-5.jpg',
        'assets/amazon/s2/aplus-7.jpg',
        'assets/amazon/s2/aplus-8.jpg'
      ]
    },
    s3: {
      zh: { title: 'AS12 第二套全灰 A+ 全案', spec: '1464×650 桌面 A+ 品牌视觉 + 600×450 移动端适配' },
      en: { title: 'AS12 Series II Full-Grey A+ Suite', spec: '1464×650 Desktop A+ Modules + 600×450 Mobile Adaptation' },
      aplus: 'assets/amazon/s3/aplus.jpg',
      isAplusGrid: true,
      images: ['assets/amazon/s3/1.jpg', 'assets/amazon/s3/2.jpg', 'assets/amazon/s3/3.jpg', 'assets/amazon/s3/4.jpg']
    },
    s4: {
      zh: { title: 'AS11 德国站标白套图 (DE · 全套 7 张)', spec: '1600×1600 全套 7 张德语本地化套图 · 透明结构与传感器展示' },
      en: { title: 'AS11 Germany Marketplace Suite (DE · Full 7)', spec: '7 × 1600×1600 German Localization · Sensor & Structure Cutaways' },
      aplus: null,
      isAplusGrid: false,
      images: [
        'assets/amazon/s4/1.jpg',
        'assets/amazon/s4/2.jpg',
        'assets/amazon/s4/3.jpg',
        'assets/amazon/s4/4.jpg',
        'assets/amazon/s4/5.jpg',
        'assets/amazon/s4/6.jpg',
        'assets/amazon/s4/7.jpg'
      ]
    },
    s5: {
      zh: { title: 'AS11 全灰极简系列（全套 14 张）', spec: '2000×2000 全套 7 张极简灰调套图 + 1464×600 全套 7 张 A+ 横幅' },
      en: { title: 'AS11 Minimalist All-Grey Suite (Full 14)', spec: '7 × 2000×2000 Minimalist Gallery + 7 × 1464×600 A+ Banners' },
      aplus: null,
      aplusGrid1464: true,
      isAplusGrid: false,
      images: [
        'assets/amazon/s5/1.jpg',
        'assets/amazon/s5/2.jpg',
        'assets/amazon/s5/3.jpg',
        'assets/amazon/s5/4.jpg',
        'assets/amazon/s5/5.jpg',
        'assets/amazon/s5/6.jpg',
        'assets/amazon/s5/7.jpg'
      ],
      aplusGrid: [
        'assets/amazon/s5/aplus.jpg',
        'assets/amazon/s5/aplus-2.jpg',
        'assets/amazon/s5/aplus-3.jpg',
        'assets/amazon/s5/aplus-4.jpg',
        'assets/amazon/s5/aplus-6.jpg',
        'assets/amazon/s5/aplus-7.jpg',
        'assets/amazon/s5/aplus-8.jpg'
      ]
    },
    s6: {
      zh: { title: 'S17 儿童智能手表 · 蓝色沃尔玛套图', spec: '1000×1000 沃尔玛全套 7 张主图与卖点视觉 · 蓝色款' },
      en: { title: 'S17 Kids Smartwatch · Blue Walmart Suite', spec: '1000×1000 Full 7-Image Walmart Listing Suite · Blue Edition' },
      aplus: null,
      isAplusGrid: false,
      images: [
        'assets/amazon/s6/1.jpg',
        'assets/amazon/s6/2.jpg',
        'assets/amazon/s6/3.jpg',
        'assets/amazon/s6/4.jpg',
        'assets/amazon/s6/5.jpg',
        'assets/amazon/s6/6.jpg',
        'assets/amazon/s6/7.jpg'
      ]
    },
    s7: {
      zh: { title: 'Samsung Watch Charger · 亚马逊套图与 A+ 全案', spec: '1940×600 A+ 首图 + 1600×2400 主图套图 + 1940×1200 A+ 模块' },
      en: { title: 'Samsung Watch Charger · Amazon Suite & A+', spec: '1940×600 A+ Header + 1600×2400 Listing + 1940×1200 A+ Modules' },
      aplus: 'assets/amazon/s7/aplus-1.jpg',
      aplusWide1940: true,
      isAplusGrid: false,
      isPortraitGrid: true,
      images: [
        'assets/amazon/s7/1.jpg',
        'assets/amazon/s7/2.jpg',
        'assets/amazon/s7/3.jpg',
        'assets/amazon/s7/4.jpg',
        'assets/amazon/s7/6.jpg',
        'assets/amazon/s7/7.jpg',
        'assets/amazon/s7/8.jpg'
      ],
      aplusGrid: [
        'assets/amazon/s7/aplus-2.jpg',
        'assets/amazon/s7/aplus-3.jpg',
        'assets/amazon/s7/aplus-4.jpg',
        'assets/amazon/s7/aplus-4-1.jpg'
      ]
    },
    s8: {
      zh: { title: '佳明二合一充电线 · 亚马逊套图与 A+ 全案', spec: '1600×2080 主图套图 + 1940×1200 A+ 模块长图' },
      en: { title: 'Garmin 2-in-1 Charging Cable · Amazon Suite & A+', spec: '1600×2080 Listing Suite + 1940×1200 A+ Modules' },
      aplus: null,
      isAplusGrid: false,
      isGarminGrid: true,
      images: [
        'assets/amazon/s9/1.jpg',
        'assets/amazon/s9/2.jpg',
        'assets/amazon/s9/3.jpg',
        'assets/amazon/s9/4.jpg',
        'assets/amazon/s9/5.jpg',
        'assets/amazon/s9/6.jpg'
      ],
      aplusGrid: [
        'assets/amazon/s9/aplus-1.jpg',
        'assets/amazon/s9/aplus-2.jpg',
        'assets/amazon/s9/aplus-3.jpg',
        'assets/amazon/s9/aplus-4.jpg'
      ]
    },
    s9: {
      zh: { title: '磁吸冰箱置物架 · 亚马逊套图与 A+ 全案', spec: '1600×1600 全套 7 张主图与卖点视觉 + 1940×1200 全套 5 张 A+ 模块长图' },
      en: { title: 'Magnetic Fridge Rack · Amazon Suite & A+', spec: '1600×1600 Full 7-Image Listing + 1940×1200 Full 5-Module A+ Suite' },
      aplus: null,
      isAplusGrid: false,
      images: [
        'assets/amazon/s10/1.jpg',
        'assets/amazon/s10/2.jpg',
        'assets/amazon/s10/3.jpg',
        'assets/amazon/s10/4.jpg',
        'assets/amazon/s10/5.jpg',
        'assets/amazon/s10/6.jpg',
        'assets/amazon/s10/7.jpg'
      ],
      aplusGrid: [
        'assets/amazon/s10/aplus-1.jpg',
        'assets/amazon/s10/aplus-2.jpg',
        'assets/amazon/s10/aplus-3.jpg',
        'assets/amazon/s10/aplus-4.jpg',
        'assets/amazon/s10/aplus-5.jpg'
      ]
    }
  };

  const suiteTitleEl = document.getElementById('suite-meta-title');
  const suiteSpecEl = document.getElementById('suite-meta-spec');
  const suiteAplusWrap = document.getElementById('suite-aplus-wrap');
  const suiteAplusImg = document.getElementById('suite-aplus-img');
  const suiteAplusBtn = document.getElementById('suite-aplus-btn');
  const suiteGallery = document.getElementById('suite-gallery');
  const suiteAplusSubhead = document.getElementById('suite-aplus-subhead');
  const suiteAplusGrid = document.getElementById('suite-aplus-grid');
  const suiteTabs = document.querySelectorAll('.suite-tab');

  function renderSuite(id) {
    activeSuiteId = id;
    const suite = suitesData[id];
    if (!suite || !suiteGallery) return;
    const meta = suite[currentLang] || suite.zh;

    if (suiteTitleEl) suiteTitleEl.textContent = meta.title;
    if (suiteSpecEl) suiteSpecEl.textContent = meta.spec;

    suiteTabs.forEach((tab) => {
      const isSelected = tab.dataset.suite === id;
      tab.tabIndex = isSelected ? 0 : -1;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    if (suiteAplusWrap && suiteAplusImg) {
      if (suite.aplus) {
        suiteAplusImg.src = suite.aplus;
        suiteAplusImg.alt = meta.title;
        if (suiteAplusBtn) suiteAplusBtn.classList.toggle('is-wide-1940', Boolean(suite.aplusWide1940));
        suiteAplusWrap.hidden = false;
      } else {
        suiteAplusWrap.hidden = true;
      }
    }

    suiteGallery.classList.toggle('is-aplus-grid', Boolean(suite.isAplusGrid));
    suiteGallery.classList.toggle('is-portrait-grid', Boolean(suite.isPortraitGrid));
    suiteGallery.classList.toggle('is-garmin-grid', Boolean(suite.isGarminGrid));
    suiteGallery.classList.toggle('is-aplus-1940', Boolean(suite.isAplus1940));
    suiteGallery.classList.toggle('is-bento-7', !suite.isAplusGrid && suite.images.length === 7);
    suiteGallery.classList.toggle('is-grid-3', !suite.isAplusGrid && suite.images.length === 6);
    const grids = [suiteGallery, suiteAplusGrid].filter(Boolean);
    for (const grid of grids) {
      grid.querySelectorAll('img[data-near]').forEach(el => nearby.unobserve(el));
    }
    suiteGallery.innerHTML = suite.images
      .map(
        (src, idx) =>
          `<button type="button" class="suite-img-btn" data-zoom-src="${src}" data-idx="${idx}" aria-label="${meta.title} ${idx + 1}"><img data-near="${src}" alt="${meta.title} #${idx + 1}" loading="lazy" /></button>`
      )
      .join('');

    if (suiteAplusGrid) {
      if (suite.aplusGrid && suite.aplusGrid.length) {
        suiteAplusGrid.classList.toggle('is-hero-5', suite.aplusGrid.length % 2 === 1);
        suiteAplusGrid.classList.toggle('is-aplus-1464', Boolean(suite.aplusGrid1464));
        suiteAplusGrid.innerHTML = suite.aplusGrid
          .map(
            (src, idx) =>
              `<button type="button" class="suite-img-btn" data-zoom-src="${src}" aria-label="${meta.title} A+ ${idx + 1}"><img data-near="${src}" alt="${meta.title} A+ #${idx + 1}" loading="lazy" /></button>`
          )
          .join('');
        suiteAplusGrid.hidden = false;
        if (suiteAplusSubhead) {
          suiteAplusSubhead.textContent = currentLang === 'zh' ? 'A+ 详情模块 · A+ CONTENT' : 'A+ DETAIL MODULES · A+ CONTENT';
          suiteAplusSubhead.hidden = false;
        }
      } else {
        suiteAplusGrid.innerHTML = '';
        suiteAplusGrid.classList.remove('is-hero-5', 'is-aplus-1464');
        suiteAplusGrid.hidden = true;
        if (suiteAplusSubhead) suiteAplusSubhead.hidden = true;
      }
    }
    for (const grid of grids) {
      grid.querySelectorAll('img[data-near]').forEach(el => nearby.observe(el));
    }
  }

  suiteTabs.forEach((tab) => {
    tab.setAttribute('aria-controls', 'suite-stage');
    tab.addEventListener('click', () => renderSuite(tab.dataset.suite));
    tab.addEventListener('keydown', e => {
      const pos = Array.from(suiteTabs).indexOf(tab);
      const count = suiteTabs.length;
      const next = {ArrowLeft: (pos+count-1)%count, ArrowRight: (pos+1)%count, Home: 0, End: count-1}[e.key];
      if (typeof next !== 'number') return;
      e.preventDefault();
      const target = suiteTabs[next];
      renderSuite(target.dataset.suite);
      target.focus();
    });
  });

  if (suiteGallery) {
    renderSuite('s1');
    suiteGallery.addEventListener('click', (e) => {
      const btn = e.target.closest('.suite-img-btn');
      if (btn && btn.dataset.zoomSrc) {
        const suite = suitesData[activeSuiteId];
        const meta = suite[currentLang];
        const idx = parseInt(btn.dataset.idx || '0', 10);
        if (suite.counterparts && suite.counterparts[idx]) {
          present({
            tag: currentLang === 'zh' ? '白灰 / 全灰对照' : 'WHITE-GREY / ALL-GREY',
            title: currentLang === 'zh' ? 'AS12 双色主图对照' : 'AS12 Colorway Pair',
            lead: suite.counterparts[idx].label + ' · 2000×2000',
            src: btn.dataset.zoomSrc,
            series: [suite.counterparts[idx]]
          });
        } else {
          openImagePreview(btn.dataset.zoomSrc, meta.title, meta.spec);
        }
      }
    });
  }

  if (suiteAplusGrid) {
    suiteAplusGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.suite-img-btn');
      if (btn && btn.dataset.zoomSrc) {
        const suite = suitesData[activeSuiteId];
        const meta = suite[currentLang];
        openImagePreview(btn.dataset.zoomSrc, meta.title, meta.spec);
      }
    });
  }

  if (suiteAplusBtn) {
    suiteAplusBtn.addEventListener('click', () => {
      const suite = suitesData[activeSuiteId];
      if (suite && suite.aplus) {
        const meta = suite[currentLang];
        openImagePreview(suite.aplus, meta.title, meta.spec);
      }
    });
  }

  // DTC Banner & Lifestyle Zoom
  document.querySelectorAll('.dtc-banner-btn, .dtc-card-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = currentLang === 'zh' ? btn.dataset.zoomTitleZh : btn.dataset.zoomTitleEn;
      openImagePreview(btn.dataset.zoomSrc, title || 'DTC Visual', btn.dataset.zoomSpec || '');
    });
  });

  // Long emails use the browser's wheel, touch and keyboard physics.
  const emailGrid = document.querySelector('.dtc-edm-long-grid');
  const syncButton = document.querySelector('.edm-link');
  const reader = document.querySelector('.edm-reader');
  const overview = reader.querySelector('.edm-map');
  const wide = matchMedia('(min-width: 681px)');
  let linked = false;
  let lastRead, source;

  function setupEmail(root, onProgress) {
    const view = root.querySelector('.dtc-edm-scroll-viewport');
    const image = view.querySelector('img');
    const range = root.querySelector('.edm-range');
    const percent = root.querySelector('.edm-percent');
    let progress = 0;
    let paintedTop = -1;
    const extent = () => Math.max(0, view.scrollHeight - view.clientHeight);

    function paint() {
      paintedTop = view.scrollTop;
      progress = Math.max(0, Math.min(1, paintedTop / (extent() || 1)));
      const value = (100 * progress).toFixed(1);
      range.value = value;
      range.style.setProperty('--progress', value + '%');
      percent.textContent = Math.round(value) + '%';
      if (root === reader) {
        const fraction = view.clientHeight / (view.scrollHeight || 1);
        overview.style.setProperty('--visible', fraction * 100 + '%');
        overview.style.setProperty('--position', progress * (1 - fraction) * 100 + '%');
      }
    }
    function seek(ratio) {
      view.scrollTop = ratio * extent();
      paint();
    }
    function change(ratio) {
      seek(ratio);
      onProgress(progress);
    }
    view.addEventListener('scroll', () => {
      // A linked update has already been painted. Don't echo its rounded position.
      if (view.scrollTop === paintedTop) return;
      paint();
      onProgress(progress);
    }, {passive:true});
    range.addEventListener('input', () => change(range.valueAsNumber / 100));
    const resize = new ResizeObserver(() => {
      if (view.clientHeight) seek(progress);
    });
    resize.observe(view);
    resize.observe(image);

    let drag;
    view.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      view.focus({preventScroll:true});
      view.setPointerCapture(e.pointerId);
      drag = {top:view.scrollTop, y:e.clientY, id:e.pointerId};
      view.classList.add('is-dragging');
    });
    view.addEventListener('pointermove', e => {
      if (drag && e.pointerId === drag.id) view.scrollTop = drag.top + drag.y - e.clientY;
    });
    view.addEventListener('lostpointercapture', () => {
      drag = null;
      view.classList.remove('is-dragging');
    });
    return {root, view, image, seek, change, position:() => progress};
  }

  const cards = [...emailGrid.children].map(root => {
    const card = setupEmail(root, ratio => {
      lastRead = card;
      if (linked) cards.forEach(other => { if (other !== card) other.seek(ratio); });
    });
    root.querySelector('.dtc-edm-zoom-pill').addEventListener('click', () => openEmail(card));
    return card;
  });
  lastRead = cards[0];
  function setLinked(value) {
    linked = value;
    syncButton.setAttribute('aria-pressed', String(value));
    if (value) lastRead.change(lastRead.position());
  }
  syncButton.addEventListener('click', () => setLinked(!linked));
  wide.addEventListener('change', () => setLinked(false));

  // Keep page navigation available when only a sliver of a mail is visible.
  const exposure = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-partial', entry.intersectionRatio < .6);
    });
  }, {threshold: .6, rootMargin:'-60px 0px 0px'});
  cards.forEach(card => exposure.observe(card.view));

  const full = setupEmail(reader, () => {});
  function openEmail(card) {
    source = card;
    for (const name of ['h4', '.edm-kind']) {
      reader.querySelector(name).textContent = card.root.querySelector(name).textContent;
    }
    const {src, alt} = card.image;
    const width = Number(card.image.getAttribute('width'));
    const height = Number(card.image.getAttribute('height'));
    Object.assign(full.image, {width, height, src, alt});
    overview.style.setProperty('--ratio', width / height);
    overview.querySelector('img').src = src;
    reader.showModal();
    full.seek(card.position());
    full.view.focus({preventScroll:true});
  }
  reader.querySelector('.edm-close').onclick = () => reader.close();
  reader.addEventListener('close', () => source.change(full.position()));
  reader.addEventListener('click', e => {
    if (e.target !== reader) return;
    const r = reader.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) reader.close();
  });
  let grabOffset = 0;
  function moveMap(e) {
    const track = overview.getBoundingClientRect();
    const span = overview.querySelector('span').getBoundingClientRect();
    full.seek((e.clientY - track.top - grabOffset) / Math.max(1, track.height - span.height));
  }
  overview.addEventListener('pointerdown', e => {
    if (e.button !== 0 || !e.isPrimary) return;
    const span = overview.querySelector('span').getBoundingClientRect();
    grabOffset = e.target.matches('span') ? e.clientY - span.top : span.height / 2;
    overview.setPointerCapture(e.pointerId);
    moveMap(e);
  });
  overview.addEventListener('pointermove', e => {
    if (overview.hasPointerCapture(e.pointerId)) moveMap(e);
  });



  // 4. Project gallery
  const drawer = document.getElementById('case-drawer');
  const closeBtn = document.getElementById('drawer-close');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerLead = document.getElementById('drawer-lead');
  const drawerTag = document.getElementById('drawer-tag');
  const drawerVisualImg = document.getElementById('drawer-visual-img');
  const drawerDerivGrid = document.getElementById('drawer-deriv-grid');


  const dtcDerivativesMap = {
    'assets/dtc/xmas-banner-1.jpg': [
      { src: 'assets/dtc/xmas-banner-1.jpg', label: '21:9 主视觉 I' },
      { src: 'assets/dtc/xmas-1-m.jpg', label: '移动端竖版衍生' },
      { src: 'assets/dtc/xmas-3.jpg', label: '红黑礼盒舞台衍生' },
      { src: 'assets/dtc/xmas-4.jpg', label: '酒红玻璃礼盒衍生' },
      { src: 'assets/dtc/xmas-6.jpg', label: '红绿节日剪纸衍生' }
    ],
    'assets/dtc/xmas-banner-2.jpg': [
      { src: 'assets/dtc/xmas-banner-2.jpg', label: '21:9 主视觉 II' },
      { src: 'assets/dtc/xmas-2-m.jpg', label: '移动端竖版衍生' },
      { src: 'assets/dtc/xmas-5.jpg', label: '暖棕麻布圣诞树衍生' },
      { src: 'assets/dtc/xmas-7.jpg', label: '暖木地板晨光衍生' }
    ]
  };

  const caseData = {
    'case-01': {
      img: 'assets/work/as12-holiday.jpg',
      series: [
        { src: 'assets/work/case1/gingerbread-1.webp', label: '姜饼屋节日创意 I' },
        { src: 'assets/work/case1/box-snowman.jpg', label: '快递箱雪人圣诞创意' },
        { src: 'assets/work/case1/gingerbread-2.jpg', label: '姜饼屋雪景创意 II' },
        { src: 'assets/work/case1/gingerbread-3.jpg', label: '姜饼屋雪夜创意 III' },
        { src: 'assets/work/case1/aug-w1-1.jpg', label: '8 月社媒第一周 · 01' },
        { src: 'assets/work/case1/aug-w1-2.jpg', label: '8 月社媒第一周 · 02' },
        { src: 'assets/work/case1/aug-s5-1.jpg', label: '8 月社媒系列 5 · 01' },
        { src: 'assets/work/case1/aug-s5-2.jpg', label: '8 月社媒系列 5 · 02' },
        { src: 'assets/work/case1/aug-s5-3.jpg', label: '8 月社媒系列 5 · 03' }
      ],
      zh: {
        tag: 'CASE 01 · PETPIVOT AUTOSCOOPER 12',
        title: '客厅里的自动猫砂盆',
        lead: '从客厅里的产品渲染，到圣诞节创意海报和猫砂包装，系列中的十张图展示了同一产品线的不同面貌。'
      },
      en: {
        tag: 'CASE 01 · PETPIVOT AUTOSCOOPER 12',
        title: 'At home with AutoScooper',
        lead: 'Ten images span lifestyle renders, Christmas posters and litter packaging.'
      }
    },
    'case-02': {
      img: 'assets/work/july2/1.jpg',
      series: [
        { src: 'assets/work/july2/1.jpg', label: '夏日 Before & After' },
        { src: 'assets/work/july2/2.jpg', label: '手动 vs 自动 1' },
        { src: 'assets/work/july2/3.jpg', label: '手动 vs 自动 2' },
        { src: 'assets/work/july2/4.jpg', label: '无 App vs 有 App 1' },
        { src: 'assets/work/july2/5.jpg', label: '无 App vs 有 App 2' }
      ],
      zh: {
        tag: 'WORK 02 · 7 月第二周社媒系列',
        title: '清洁方式对比',
        lead: '五张对比海报，展示手动与自动清理的区别，以及手机应用怎样改变日常操作。'
      },
      en: {
        tag: 'WORK 02 · JULY WEEK 2 SERIES',
        title: 'Before & after',
        lead: 'Visual before-and-after comparisons highlighting automated convenience.'
      }
    },
    'case-03': {
      img: 'assets/work/oct4/1.jpg',
      series: [
        { src: 'assets/work/oct4/1.jpg', label: '01 · 封面' },
        { src: 'assets/work/oct4/2.jpg', label: '02' },
        { src: 'assets/work/oct4/3.jpg', label: '03' },
        { src: 'assets/work/oct4/4.jpg', label: '04' },
        { src: 'assets/work/oct4/5.jpg', label: '05' },
        { src: 'assets/work/oct4/6.jpg', label: '06' },
        { src: 'assets/work/oct4/7.jpg', label: '07' },
        { src: 'assets/work/oct4/8.jpg', label: '08' }
      ],
      zh: {
        tag: 'WORK 03 · 10 月社媒系列 4',
        title: 'Confession',
        lead: '“为什么想换猫砂盆？”八张轮播图，从养猫人每天遇到的问题聊起。'
      },
      en: {
        tag: 'WORK 03 · OCTOBER SERIES 4',
        title: 'Confession',
        lead: 'Complete 8-slide interactive social carousel with cohesive editorial typography.'
      }
    },
    'case-04': {
      img: 'assets/work/july/cover.jpg',
      series: [
        { src: 'assets/work/july/cover.jpg', label: '封面页' },
        { src: 'assets/work/july/p1.jpg', label: '误区 01' },
        { src: 'assets/work/july/p2.jpg', label: '误区 02' },
        { src: 'assets/work/july/p3.jpg', label: '误区 04' },
        { src: 'assets/work/july/p4.jpg', label: '误区 05' },
        { src: 'assets/work/july/p5.jpg', label: '误区 06' },
        { src: 'assets/work/july/end.jpg', label: '结尾页' }
      ],
      zh: {
        tag: 'WORK 04 · 7 月社媒系列轮播',
        title: '夏日养猫误区',
        lead: '从夏季养猫的五个常见误区出发，用七张社媒海报串起封面、科普内容和结尾。'
      },
      en: {
        tag: 'WORK 04 · JULY SOCIAL CAROUSEL',
        title: 'Summer cat care myths',
        lead: 'Cover card leading into a 7-slide editorial social carousel.'
      }
    }
  };

  // A series can include the cover, omit it, or contain only a comparison image.
  const stage = document.getElementById('gallery-stage');
  const caption = document.getElementById('gallery-label');
  const counter = document.getElementById('gallery-counter');
  const subtitle = document.getElementById('gallery-subtitle');
  const prev = document.getElementById('gallery-prev');
  const next = document.getElementById('gallery-next');
  const number = n => String(n).padStart(2, '0');
  let slides = [], selected = 0;
  const englishLabels = {
    'case-01': ['Christmas living room', 'Gingerbread house I', 'Cardboard snowman', 'Gingerbread house II', 'Gingerbread house III', 'Giveaway', 'Product benefits', 'Packaging', 'Clumping', 'Low tracking'],
    'case-02': ['Before & after', 'Manual vs automatic I', 'Manual vs automatic II', 'With and without the app I', 'With and without the app II'],
    'case-04': ['Cover', 'Myth 01', 'Myth 02', 'Myth 04', 'Myth 05', 'Myth 06', 'End card']
  };

  function revealThumb() {
    const thumb = drawerDerivGrid.children[selected];
    if (!thumb || !drawerDerivGrid.clientWidth) return;
    const item = thumb.getBoundingClientRect();
    const rail = drawerDerivGrid.getBoundingClientRect();
    if (item.left < rail.left + 4 || item.right > rail.right - 4)
      drawerDerivGrid.scrollLeft += item.left - rail.left + (item.width - rail.width) / 2;
  }

  function describeFeature(src) {
    const zh = currentLang === 'zh';
    const litter = src.includes('/aug-');
    drawerTag.textContent = 'Case 01  /  Petpivot';
    if (litter) {
      drawerTitle.textContent = 'PoPoLitter';
      subtitle.textContent = zh ? '猫砂包装与社媒海报' : 'Packaging & campaign artwork';
      drawerLead.textContent = zh ? '用微缩场景表现猫砂的结团效果与低带出特性。' : 'Miniature scenes illustrate clumping and low tracking.';
    } else {
      drawerTitle.replaceChildren('AutoScooper ', Object.assign(document.createElement('em'), {textContent:'12'}));
      subtitle.textContent = zh ? '家居场景渲染与社媒视觉' : 'Lifestyle renders & social campaigns';
      drawerLead.textContent = zh ? '沙发和猫让人一眼看出猫砂盆的大小。到了圣诞节，入口和踏板又变成了姜饼屋的门廊。' : 'The sofa and cat give a sense of scale. For Christmas, the entrance and step become a gingerbread porch.';
    }
    drawer.querySelector('.gallery-copy').scrollTop = 0;
  }

  function selectSlide(index) {
    selected = (index + slides.length) % slides.length;
    const item = slides[selected];
    if (drawer.classList.contains('is-featured')) describeFeature(item.src);
    drawerVisualImg.src = item.src;
    drawerVisualImg.alt = caption.textContent = item.label;
    counter.replaceChildren(Object.assign(document.createElement('b'), { textContent: number(selected + 1) }), ' / ' + number(slides.length));
    [...drawerDerivGrid.children].forEach((button,i) => {
      if (i === selected) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    revealThumb();
  }

  function expand(value) {
    drawer.classList.toggle('is-expanded', value);
    stage.setAttribute('aria-pressed', String(value));
    stage.setAttribute('aria-label', value ? '还原图片 / Fit image' : '放大作品 / Enlarge image');
    if (!value) revealThumb();
  }

  function present({tag, title, lead, src, series = [], project, cover, ratio}) {
    const zh = currentLang === 'zh';
    const featured = project === 'case-01';
    const paired = !project && series.length === 1;
    drawer.classList.toggle('is-featured', featured);
    drawerTag.textContent = tag;
    drawerTitle.textContent = title;
    subtitle.textContent = '';
    drawerLead.textContent = lead;
    if (paired) {
      drawerLead.textContent = zh ? '切换同一构图下的白灰与全灰配色。' : 'Compare the white and grey finishes in the same composition.';
    }
    const first = series.find(s => s.src === src);
    const coverLabel = featured ? '圣诞客厅' : paired ? (zh ? '白灰配色' : 'White and grey') : cover || title;
    slides = [first || {src, label: coverLabel}, ...series.filter(s => s.src !== src)].map((item,i) => ({
      src: item.src,
      label: (zh || project?.startsWith('index-')) ? (project === 'case-01' && i >= 5 ? ['抽奖活动', '产品特点', '包装主视觉', '快速结团', '减少带出'][i-5] : item.label) : englishLabels[project]?.[i] ||
        (paired ? (i ? 'All grey' : 'White and grey') : series.length ? 'Image ' + number(i+1) : title)
    }));
    drawer.classList.toggle('has-series', slides.length > 1);
    drawer.style.setProperty('--ratio', ratio || (project ? (featured ? '.753' : '.8') : '1'));
    drawerDerivGrid.replaceChildren(...(slides.length > 1 ? slides : []).map((item, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'drawer-deriv-btn';
      button.title = item.label;
      button.setAttribute('aria-label', number(i+1) + ' · ' + item.label);
      const image = new Image();
      image.alt = '';
      image.src = item.src;
      button.append(image);
      button.addEventListener('click', () => selectSlide(i));
      return button;
    }));
    expand(false);
    drawer.showModal();
    drawer.querySelector('.gallery-copy').scrollTop = 0;
    drawerDerivGrid.scrollLeft = 0;
    selectSlide(0);
    closeBtn.focus({preventScroll:true});
  }

  const openImagePreview = (src, title, lead) => present({
    tag: currentLang === 'zh' ? '作品详情' : 'Visual detail',
    title, lead, src, series: dtcDerivativesMap[src]
  });
  const openDrawer = (id) => {
    const entry = caseData[id];
    present({...entry[currentLang], src:entry.img, series:entry.series, project:id});
  };
  document.querySelectorAll('.open-drawer-btn').forEach(btn => {
    btn.setAttribute('aria-haspopup','dialog');
    btn.addEventListener('click', () => openDrawer(btn.dataset.project));
  });

  prev.onclick = () => selectSlide(selected - 1);
  next.onclick = () => selectSlide(selected + 1);
  closeBtn.onclick = () => drawer.close();
  drawer.addEventListener('click', e => {
    if (e.target !== drawer) return;
    const r = drawer.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) drawer.close();
  });
  drawer.addEventListener('cancel', e => {
    if (drawer.classList.contains('is-expanded')) {
      e.preventDefault();
      expand(false);
    }
  });
  drawer.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    selectSlide(selected + (e.key === 'ArrowRight' ? 1 : -1));
    if (drawerDerivGrid.contains(document.activeElement))
      drawerDerivGrid.children[selected].focus({preventScroll:true});
  });
  let touchStart, swiped = false;
  stage.addEventListener('touchstart', e => {
    touchStart = e.touches.length === 1 ? e.touches[0] : null;
    swiped = false;
  }, {passive:true});
  stage.addEventListener('touchend', e => {
    if (!touchStart || slides.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchStart.clientX;
    const dy = e.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)*1.5) {
      swiped = true;
      selectSlide(selected + (dx < 0 ? 1 : -1));
    }
    touchStart = null;
  }, {passive:true});
  stage.addEventListener('click', e => {
    if (swiped && e.pointerType === 'touch') return;
    expand(!drawer.classList.contains('is-expanded'));
  });
  window.addEventListener('resize', () => { if (drawer.open) revealThumb(); });



  // The index opens a dedicated selection of existing work for each cover.
  const archive = document.querySelector('.index-layout');
  const preview = document.getElementById('index-preview');
  const rows = [...archive.querySelectorAll('.index-row')];
  const views = [...archive.querySelectorAll('[data-view]')];
  const related = {
    interior: [
      ['assets/dtc/lifestyle-1.jpg', '斜阳与橘色沙发', 'Afternoon light'],
      ['assets/dtc/lifestyle-2.jpg', '窗边的猫', 'By the window'],
      ['assets/dtc/lifestyle-3.jpg', '壁炉旁', 'By the fireplace']
    ],
    package: [
      ['assets/work/case1/aug-s5-2.jpg', '快速结团', 'Tight clumping'],
      ['assets/work/case1/aug-s5-3.jpg', '减少粘连', 'Less sticking'],
      ['assets/work/popolitter-bundle.jpg', '组合包装', 'Bundle packaging']
    ],
    social: caseData['case-03'].series.slice(1).map((item,i) => [item.src, '第 ' + (i+2) + ' 页', 'Slide ' + (i+2)]),
    holiday: caseData['case-01'].series.slice(0,4).map((item,i) => [item.src, item.label, englishLabels['case-01'][i+1]])
  };

  let currentRow = null;
  const covers = rows.map((row, i) => {
    const cover = i === 0 ? preview.querySelector('img') : row.querySelector('img').cloneNode();
    cover.dataset.entry = row.dataset.entry;
    if (i) preview.append(cover);
    return cover;
  });
  function previewProject(row) {
    if (currentRow === row) return;
    currentRow = row;
    preview.setAttribute('aria-labelledby', row.getAttribute('aria-labelledby'));
    rows.forEach((item,i) => {
      item.classList.toggle('is-current', item === row);
      covers[i].classList.toggle('is-current', item === row);
    });
  }
  function openProject(row) {
    previewProject(row);
    const {entry, img} = row.dataset;
    const index = rows.indexOf(row) + 1;
    const title = row.querySelector('.idx-name').textContent;
    const links = related[entry] || [];
    const series = [{src:img, label:title}, ...links.map(([src, zh, en]) =>
      ({src, label:currentLang === 'zh' ? zh : en}))];
    present({
      tag: '2026  /  ' + number(index) + '   ·   ' + row.querySelector('.idx-role').textContent,
      title,
      lead:i18n[currentLang]['idx' + index + 'Lead'],
      project:'index-' + entry,
      src:img,
      ratio:entry === 'studio' ? '1' : entry === 'holiday' ? '.753' : '.8',
      series:series.length > 1 ? series : []
    });
  }
  views.forEach(button => button.addEventListener('click', () => {
    archive.dataset.layout = button.dataset.view;
    views.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  }));
  rows.forEach(row => {
    row.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch' && archive.dataset.layout === 'list') previewProject(row);
    });
    row.addEventListener('focus', () => previewProject(row));
    row.addEventListener('click', () => openProject(row));
    row.addEventListener('keydown', e => {
      if (archive.dataset.layout !== 'list' || !['ArrowUp','ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const step = e.key === 'ArrowUp' ? -1 : 1;
      rows[(rows.indexOf(row) + step + rows.length) % rows.length].focus();
    });
  });
  preview.addEventListener('click', () => openProject(currentRow));
  previewProject(rows[0]);

  // 5. One-Click Email Copy
  const emailBtn = document.getElementById('email-copy-btn');
  const copyBadge = document.getElementById('copy-badge');
  if (emailBtn && copyBadge) {
    emailBtn.addEventListener('click', async () => {
      const email = emailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBadge.textContent = i18n[currentLang].copiedLabel;
        setTimeout(() => {
          copyBadge.textContent = i18n[currentLang].copyLabel;
        }, 1800);
      } catch {
        copyBadge.textContent = email;
      }
    });
  }
  // 6. Editorial Custom Video Player
  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const icons = {
    play: '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.5 2.75a.75.75 0 0 1 1.14-.64l8 5.25a.75.75 0 0 1 0 1.28l-8 5.25A.75.75 0 0 1 4.5 13.25V2.75Z"/></svg>',
    centerPlay: '<svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style="margin-left:2px;"><path d="M4.5 2.75a.75.75 0 0 1 1.14-.64l8 5.25a.75.75 0 0 1 0 1.28l-8 5.25A.75.75 0 0 1 4.5 13.25V2.75Z"/></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="1"/><rect x="9.5" y="2.5" width="3" height="11" rx="1"/></svg>',
    muted: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.25h2.75L9 3v10L5.25 9.75H2.5v-3.5Z"/><path d="M11.5 5.75l3 4.5m0-4.5l-3 4.5"/></svg>',
    volume: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.25h2.75L9 3v10L5.25 9.75H2.5v-3.5Z"/><path d="M11.5 5.5a3.5 3.5 0 0 1 0 5"/><path d="M13.5 3.75a6 6 0 0 1 0 8.5"/></svg>',
    fullscreen: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>'
  };

  document.querySelectorAll('.amazon-video-frame, .dtc-video-frame').forEach((frame) => {
    const video = frame.querySelector('video');
    if (!video) return;
    video.removeAttribute('controls');
    frame.classList.add('editorial-player');
    frame.tabIndex = 0;

    const badgeText = frame.classList.contains('amazon-video-frame') ? 'C4D · 16:9' : 'MOTION · 16:9';
    frame.insertAdjacentHTML('beforeend', `
      <span class="ep-badge">${badgeText}</span>
      <button type="button" class="ep-center-play" aria-label="Play video">${icons.centerPlay}</button>
      <div class="ep-controls">
        <button type="button" class="ep-btn ep-play-btn" aria-label="Play / Pause">${icons.play}</button>
        <span class="ep-time">0:00 / 0:00</span>
        <div class="ep-progress" role="slider" aria-label="Seek video" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="ep-track"><div class="ep-fill"></div></div>
        </div>
        <button type="button" class="ep-btn ep-mute-btn" aria-label="Mute / Unmute">${video.muted ? icons.muted : icons.volume}</button>
        <button type="button" class="ep-btn ep-fs-btn" aria-label="Fullscreen">${icons.fullscreen}</button>
      </div>
    `);

    const centerPlay = frame.querySelector('.ep-center-play');
    const playBtn = frame.querySelector('.ep-play-btn');
    const timeEl = frame.querySelector('.ep-time');
    const progressEl = frame.querySelector('.ep-progress');
    const fillEl = frame.querySelector('.ep-fill');
    const muteBtn = frame.querySelector('.ep-mute-btn');
    const fsBtn = frame.querySelector('.ep-fs-btn');

    const syncState = () => {
      const playing = !video.paused && !video.ended;
      frame.classList.toggle('is-playing', playing);
      playBtn.innerHTML = playing ? icons.pause : icons.play;
      muteBtn.innerHTML = video.muted ? icons.muted : icons.volume;
    };

    const syncTime = () => {
      const cur = video.currentTime || 0;
      const dur = video.duration || Number(video.dataset.seconds) || 0;
      timeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
      fillEl.style.width = `${pct}%`;
      progressEl.setAttribute('aria-valuenow', String(Math.round(pct)));
    };

    const togglePlay = () => {
      if (video.paused || video.ended) video.play().catch(() => {});
      else video.pause();
    };

    const toggleMute = () => {
      video.muted = !video.muted;
      syncState();
    };

    const toggleFullscreen = () => {
      if (document.fullscreenElement === frame) {
        document.exitFullscreen().catch(() => {});
      } else if (frame.requestFullscreen) {
        frame.requestFullscreen().catch(() => {});
      }
    };

    const seekAt = (clientX) => {
      const rect = progressEl.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      if (Number.isFinite(video.duration)) {
        video.currentTime = ratio * video.duration;
      } else {
        video.dataset.seek = String(ratio);
        if (video.preload === 'none') video.preload = 'metadata';
      }
      syncTime();
    };

    frame.addEventListener('click', (e) => {
      if (e.target.closest('.ep-controls')) return;
      togglePlay();
    });
    frame.addEventListener('dblclick', (e) => {
      if (e.target.closest('.ep-controls')) return;
      toggleFullscreen();
    });
    playBtn.addEventListener('click', togglePlay);
    centerPlay.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay();
    });
    muteBtn.addEventListener('click', toggleMute);
    fsBtn.addEventListener('click', toggleFullscreen);

    let scrubbing = false;
    progressEl.addEventListener('pointerdown', (e) => {
      scrubbing = true;
      frame.classList.add('is-scrubbing');
      progressEl.setPointerCapture(e.pointerId);
      seekAt(e.clientX);
    });
    progressEl.addEventListener('pointermove', (e) => {
      if (scrubbing) seekAt(e.clientX);
    });
    progressEl.addEventListener('pointerup', (e) => {
      if (!scrubbing) return;
      scrubbing = false;
      frame.classList.remove('is-scrubbing');
      progressEl.releasePointerCapture(e.pointerId);
    });

    frame.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    });

    video.addEventListener('loadedmetadata', () => {
      if (video.dataset.seek) {
        video.currentTime = Number(video.dataset.seek) * video.duration;
        delete video.dataset.seek;
      }
      syncTime();
    });
    video.addEventListener('timeupdate', syncTime);
    video.addEventListener('play', syncState);
    video.addEventListener('pause', syncState);
    video.addEventListener('volumechange', syncState);
    syncTime();
    syncState();
  });

  // DTC Sub-nav Scroll Spy (Sticky Guide inside #dtc-storefront)
  const dtcJumpLinks = Array.from(document.querySelectorAll('.dtc-jumps a[href^="#"]'));
  const dtcTargets = dtcJumpLinks
    .map((a) => ({ link: a, el: document.querySelector(a.getAttribute('href')) }))
    .filter((item) => item.el);

  if (dtcTargets.length) {
    const updateDtcActive = () => {
      const offset = 180;
      let current = dtcTargets[0];
      for (const item of dtcTargets) {
        if (item.el.getBoundingClientRect().top <= offset) {
          current = item;
        }
      }
      dtcJumpLinks.forEach((a) => a.classList.toggle('is-active', a === current.link));
    };
    window.addEventListener('scroll', updateDtcActive, { passive: true });
    updateDtcActive();
  }
})();
