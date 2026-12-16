/* QUSEIT SKILLHUB 官网 · 三语切换与交互脚本（无第三方依赖） */
(function () {
  "use strict";

  var STORAGE_KEY = "quseit-skillstore-locale";
  var SUPPORTED = ["zh-CN", "zh-TW", "en"];

  var I18N = {
    "zh-CN": {
      "meta.home.title": "QUSEIT SKILLHUB · 开源智能体技能商店",
      "meta.home.desc": "QUSEIT SKILLHUB（QUSEIT 技能商店）是开源的企业级智能体技能资产管理后端，帮助团队与机构自建非公开的技能商店。",
      "meta.docs.title": "部署与提交指南 · QUSEIT SKILLHUB",
      "meta.docs.desc": "QUSEIT SKILLHUB 的获取与部署方式，以及技能包从提交到审核发布每一步的规则与常见问题。",

      "brand.name": "QUSEIT SKILLHUB",
      "nav.capabilities": "它能做什么",
      "nav.flow": "工作流",
      "nav.agents": "智能体适配",
      "nav.build": "开源与路线",
      "nav.get": "获取与部署",
      "nav.guide": "指南",
      "common.openMenu": "打开菜单",
      "common.closeMenu": "关闭菜单",
      "common.copy": "复制",
      "common.copied": "已复制",

      "hero.eyebrow": "开源项目 · QUSEIT SKILLHUB",
      "hero.title": "<span class=\"nb\">企业</span>&#8203;<span class=\"nb hl\">自主掌控</span>&#8203;<span class=\"nb\">的智能体技能商店</span>",
      "hero.lead": "QUSEIT SKILLHUB（QUSEIT 技能商店）是开源的企业级智能体技能资产管理后端，用于集中管理团队的智能体技能；现已支持 <span class=\"hl\">DeepSeek Harness</span>，可部署为团队或机构自有的内部技能商店。",
      "hero.ctaPrimary": "获取与部署",
      "hero.ctaSecondary": "阅读部署与提交指南",
      "hero.note1": "开源 · 可自行部署",
      "hero.note2": "三类角色与审核流程",
      "hero.note3": "源码与路线公开",

      "mock.title": "技能库",
      "mock.role": "管理员视图",
      "mock.all": "全部",
      "mock.legal": "法务",
      "mock.finance": "财务",
      "mock.education": "教育",
      "mock.office": "办公",
      "mock.general": "通用",
      "mock.g1": "办",
      "mock.s1name": "招投标要点提取",
      "mock.s1meta": "自建 · 办公 · v1.2.0",
      "mock.s1state": "已发布",
      "mock.g2": "法",
      "mock.s2name": "合同条款审阅",
      "mock.s2meta": "自建 · 法务 · v1.1.0",
      "mock.s2state": "已发布",
      "mock.g3": "财",
      "mock.s3name": "月度经营分析简报",
      "mock.s3meta": "自建 · 财务 · v0.9.0",
      "mock.s3state": "已发布",
      "mock.g4": "通",
      "mock.s4name": "客户工单归类",
      "mock.s4meta": "自建 · 通用 · v0.4.0",
      "mock.s4state": "已发布",
      "mock.caption": "界面示意，字段以实际产品为准。",
      "mock.queueTag": "待审队列",
      "mock.queueName": "会议纪要整理",
      "mock.approve": "通过",
      "mock.reject": "驳回",

      "facts.eyebrow": "它能做什么",
      "facts.title": "一套后端，集中管理团队的技能资产。",
      "facts.desc": "QUSEIT SKILLHUB 将技能资产的提交、审核、发布与使用集中在同一系统内，部署在团队自有环境中。",
      "facts.1t": "技能资产管理",
      "facts.1d": "集中管理团队或机构的智能体技能：草稿、审核、发布与版本，全生命周期有据可查。",
      "facts.2t": "角色与权限",
      "facts.2d": "管理员、审核员、成员三类角色分工明确，覆盖提交、审核与发布各环节。",
      "facts.3t": "智能体适配",
      "facts.3d": "现已支持 DeepSeek Harness，通过 dsh-bundle-qbuilder 插件接入技能商店。",
      "facts.4t": "单实例单机构",
      "facts.4d": "一套部署服务一个团队或机构；不包含多机构流程与订阅管理。",

      "flow.eyebrow": "工作流",
      "flow.title": "从提交到桌面端使用的四个环节。",
      "flow.desc": "从作者打包到成员在桌面端用上，覆盖提交、审核与发布的完整流程。",
      "flow.1t": "提交技能包",
      "flow.1d": "打包 .zip（顶层放 SKILL.md，或直接压缩整个目录）。提交页自动读取 frontmatter 并计算文件 sha256。",
      "flow.1m": ".zip · SKILL.md · sha256",
      "flow.2t": "审核把关",
      "flow.2d": "进入审核队列，审核员通过或驳回。驳回必须写明审核意见，作者修改后重新上传，覆盖当前版本再次入队。",
      "flow.2m": "审核队列 · 自审拦截",
      "flow.3t": "发布与版本",
      "flow.3d": "审核通过即发布到本机构技能库；之后每次升级都以新的版本号发布。",
      "flow.3m": "技能库 · 版本严格递增",
      "flow.4t": "桌面端使用",
      "flow.4d": "成员使用同一账号登录 AI+Dev Desktop，即可安装并使用本机构已发布的技能。",
      "flow.4m": "AI+Dev Desktop · 安装使用",
      "flow.more": "查看完整指南",

      "agents.eyebrow": "智能体适配",
      "agents.title": "在 DeepSeek Harness 中接入技能商店。",
      "agents.desc": "在 DeepSeek Harness 上安装 dsh-bundle-qbuilder 插件，即可连接 QUSEIT SKILLHUB：提交技能、浏览技能库，并在桌面端安装使用。",
      "agents.panelTitle": "dsh-bundle-qbuilder 插件",
      "agents.panelDesc": "连接 DeepSeek Harness 与 QUSEIT SKILLHUB 的插件，安装后即可在 DeepSeek Harness 上完成技能的提交、浏览与安装。",
      "agents.p1": "在 DeepSeek Harness 上安装使用",
      "agents.p2": "提交技能并浏览机构技能库",
      "agents.p3": "在包括 DeepSeek Harness 在内的桌面端智能体中安装",
      "agents.btn": "查看插件仓库",


      "build.eyebrow": "开源与路线",
      "build.title": "源代码与开发过程公开。",
      "build.desc": "QUSEIT SKILLHUB 公开源代码、路线图、更新记录与关键设计决策，随开发进度同步更新。",
      "build.1t": "源代码",
      "build.1d": "源代码托管在 GitHub，许可证、部署方式与更新记录见仓库。",
      "build.1s": "GitHub ↗",
      "build.2t": "构建过程",
      "build.2d": "路线图、版本更新与关键设计决策随开发进度公开，供评估与选型参考。",
      "build.2s": "持续更新",
      "build.3t": "参与共建",
      "build.3d": "通过 GitHub 组织与仓库提交 issue、反馈问题或参与贡献。",

      "get.eyebrow": "获取与部署",
      "get.title": "提供三种获取方式。",
      "get.desc": "推荐从开源版开始自行部署；不具备自维护条件时，可选择 SaaS 托管版或私有定制版。",
      "get.oss.tag": "开源版 · 自行部署",
      "get.oss.title": "QUSEIT SKILLHUB 开源版",
      "get.oss.desc": "基于开源仓库自行部署，一套实例服务一个团队或机构；包含管理员、审核员、成员三类角色与提交、审核、发布流程，不包含 SaaS 订阅管理与多机构流程。",
      "get.oss.p1": "单实例单机构",
      "get.oss.p2": "管理员、审核员、成员三类角色",
      "get.oss.p3": "不含订阅管理与多机构流程",
      "get.oss.btn": "前往 GitHub 仓库",
      "get.oss.guide": "阅读部署与提交指南",
      "get.oss.note": "部署方式与许可证信息见仓库 README。",
      "get.saas.tag": "托管版 · 注册即用",
      "get.saas.title": "QUSEIT 技能商店 SaaS",
      "get.saas.desc": "由 QUSEIT 托管运行，包含 SaaS 订阅管理与多机构流程。注册机构后获得专属机构域名，登录与成员注册入口位于该域名下。",
      "get.saas.btn": "注册机构",
      "get.custom.tag": "定制版 · 统一管理",
      "get.custom.title": "私有定制版",
      "get.custom.desc": "面向不想自己管理、但有大量企业技能资产需要沉淀与统一管理的机构，提供私有化部署与定制。",
      "get.custom.label": "联系邮箱",

      "footer.about": "面向团队与机构的开源智能体技能资产管理后端。可自行部署，现已支持 DeepSeek Harness。",
      "footer.colSite": "站点",
      "footer.colEntry": "入口",
      "footer.linkGithub": "开源仓库",
      "footer.rights": "© 2026 QUSEIT 优趣天下",

      "docs.eyebrow": "指南",
      "docs.title": "部署 QUSEIT SKILLHUB，并提交你的技能。",
      "docs.lead": "从获取方式到准备 SKILL.md、通过审核与版本发布，这一页说明每一步的规则与常见问题。",
      "docs.tocTitle": "本页目录",
      "docs.backHome": "← 返回首页",
      "docs.s1": "获取方式",
      "docs.s2": "开始之前",
      "docs.s3": "准备技能包",
      "docs.s4": "填写元数据",
      "docs.s5": "提交与审核",
      "docs.s6": "版本管理",
      "docs.s7": "常见问题",

      "docs.s1.p1": "QUSEIT SKILLHUB 有三种获取方式：自行部署开源版（主推）、使用 SaaS 托管版，或选择私有定制版。开源版为单实例单机构模型，包含管理员、审核员、成员三类角色与完整的提交、审核、发布流程。",
      "docs.s1.k1t": "开源版 · 自行部署",
      "docs.s1.k1d": "单实例单机构，自行部署开源版；不包含 SaaS 订阅管理与多机构流程。仓库见 github.com/quseit-ai/skillhub。",
      "docs.s1.k2t": "SaaS 托管版",
      "docs.s1.k2d": "由平台托管运行，包含 SaaS 订阅管理与多机构流程；注册机构后获得专属机构域名，登录与成员注册都在该域名下。",
      "docs.s1.k3t": "私有定制版",
      "docs.s1.k3d": "面向不想自己管理、但有大量企业技能资产需要沉淀与统一管理的机构，提供私有化部署与定制。",
      "docs.s1.calloutLabel": "入口",
      "docs.s1.callout": "SaaS 版注册机构：<a class=\"inline\" href=\"https://builder.quseit.cn/register-organization\" target=\"_blank\" rel=\"noopener noreferrer\">builder.quseit.cn/register-organization</a> · 私有定制：<a class=\"inline\" href=\"mailto:ceo@quseit.com\">ceo@quseit.com</a> · 开源仓库：<a class=\"inline\" href=\"https://github.com/quseit-ai/skillhub\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/quseit-ai/skillhub</a>。",

      "docs.s2.p1": "开源版为单实例单机构模型：一套部署服务一个团队或机构，包含管理员、审核员、成员三类角色；技能与插件都在管理后台的「提交」入口上传，上传后进入审核队列——提交人不能审核自己提交的技能。",
      "docs.s2.k1t": "技能包",
      "docs.s2.k1d": ".zip，单包不超过 50MB，解压后不超过 500MB。",
      "docs.s2.k2t": "清单文件",
      "docs.s2.k2d": "技能包顶层需含 SKILL.md；插件包需含 package.json（声明 dsh.bundle）或 plugin.json / extension.json。",
      "docs.s2.k3t": "提交前可改",
      "docs.s2.k3d": "表单自动读取清单，提交前可修改名称、分类、触发词；提交后以表单内容为准，包本身不被改写。",
      "docs.s2.calloutLabel": "提示",
      "docs.s2.callout": "机构成员可以从安装了<a class='inline' href='https://github.com/quseit-ai/dsh-bundle-qbuilder' target='_blank' rel='noopener noreferrer'>dsh-bundle-qbuilder插件</a>的DeepSeek Harness上提交技能。审核通过后，技能进入本机构技能库，成员即可在包括DeepSeek Harness在内的各种桌面端智能体中安装使用。",

      "docs.s3.p1": "一个技能包就是一份 SKILL.md 及其配套文件。直接压缩 SKILL.md 所在目录，或连同外层文件夹一起压缩都可以——服务端会自动剥离外层目录，并丢弃 __MACOSX、.DS_Store 等打包噪音。",
      "docs.s3.treeLabel": "目录结构",
      "docs.s3.h3": "SKILL.md 示例",
      "docs.s3.yaml": "---\nname: 招投标要点提取\ndescription: 从招标文件中提取关键条款、时间节点与响应要求。\ntriggers: [招投标, 投标, 标书]\ncategory: office\nversion: 1.0.0\nauthor: 张三\ntags: [招投标, 摘要]\n---\n\n正文：用 Markdown 写清适用场景、步骤与输出格式。",
      "docs.s3.p2": "SKILL.md 由 YAML frontmatter 与随后的 Markdown 正文组成。name 与 description 必填且必须可读；frontmatter 的语法问题会以提示列出，交审核员确认。",
      "docs.s3.calloutLabel": "打包建议",
      "docs.s3.callout": "只有损坏的压缩包、剥离外层目录后仍缺 SKILL.md、或读不出 name 与 description 才会被直接拦截。可执行文件、符号链接、大小写路径冲突等其余问题以提示形式交审核员确认。",

      "docs.s4.p1": "提交技能时，表单会读取 SKILL.md 的 frontmatter 并填入对应字段。下表是各字段的规则。",
      "docs.s4.thField": "字段",
      "docs.s4.thReq": "必填",
      "docs.s4.thNote": "说明",
      "docs.s4.reqYes": "必填",
      "docs.s4.reqNo": "可选",
      "docs.s4.r1n": "技能名称，非空字符串。",
      "docs.s4.r2n": "一句话说明技能用途，非空字符串。",
      "docs.s4.r3n": "触发词数组，用于检索与展示；缺失或为空不影响使用。",
      "docs.s4.r4n": "分类 key，内置 legal / finance / education / office / general；缺失时归入「未分类」。",
      "docs.s4.r5n": "版本号，缺省 0.0.0；已发布后发新版必须严格高于线上版本。",
      "docs.s4.r6n": "作者署名，缺省为当前账号姓名。",
      "docs.s4.r7n": "标签数组，用于说明与检索展示。",
      "docs.s4.p2": "提交页还会要求一个技能标识（slug）：由名称自动生成，可修改，创建后不可更改。",
      "docs.s4.p3": "可选上传 Logo（PNG / JPEG / WebP，最大 512KB）。表单里修改的内容以提交时为准，技能包本身不会被改写。",
      "docs.s4.calloutLabel": "分类",
      "docs.s4.callout": "内置分类为法务、财务、教育、办公、通用。机构管理员可以在后台新增、改名或删除自定义分类；删除分类不会删除技能，只会把它们显示为「未分类」。",

      "docs.s5.p1": "在机构管理后台打开「提交技能」（插件走「提交插件」），按以下步骤完成一次提交。",
      "docs.s5.step1": "<strong>选择技能包。</strong>选择 .zip 后，页面读取 SKILL.md、计算本地 sha256，并把名称、简介、分类、触发词填入表单。",
      "docs.s5.step2": "<strong>上传与校验。</strong>文件分三步直传对象存储（申请上传 → 上传 → 确认），服务端比对 sha256 并检查包结构；校验和与本地不一致会被拒绝。",
      "docs.s5.step3": "<strong>补充信息并提交审核。</strong>确认名称、分类、触发词、作者与单位。提交后技能进入审核队列，状态显示为待审核。",
      "docs.s5.step4": "<strong>查看审核结果。</strong>通过即发布到机构技能库；被驳回时在提交页展示审核意见，修改技能包后重新上传，覆盖当前草稿版本并再次入队。",
      "docs.s5.calloutLabel": "审核规则",
      "docs.s5.callout": "提交人不能审核自己的技能；驳回必须填写审核意见。审核通过后，技能出现在本机构技能库，成员可在 AI+Dev Desktop 中安装使用。",

      "docs.s6.p1": "技能的版本由 SKILL.md 的 version 决定（缺省 0.0.0）。草稿阶段和驳回后的重传都会覆盖当前版本；一旦发布，后续提交的新版本号必须严格高于当前线上版本，例如 1.0.0 → 1.0.1 或 1.1.0。",
      "docs.s6.h3a": "安装与使用",
      "docs.s6.p2": "成员使用同一账号登录 AI+Dev Desktop，即可安装并使用本机构已发布的技能；桌面端在安装时会校验版本包的 sha256。",
      "docs.s6.calloutLabel": "开源版边界",
      "docs.s6.callout": "开源版不包含 SaaS 版的订阅管理流程，也不包含多机构流程；如果需要多机构管理与托管服务，可选择 SaaS 版或私有定制版。",

      "docs.s7.q1": "压缩包需要套一层文件夹吗？",
      "docs.s7.a1": "不需要刻意处理。顶层直接放 SKILL.md，或连同外层文件夹一起压缩都可以，服务端会自动剥离外层目录。",
      "docs.s7.q2": "可以附带参考文件和辅助脚本吗？",
      "docs.s7.a2": "可以。包内可以带参考文档、模板或脚本；含可执行 / 二进制文件时系统只做提示并交审核员确认，不会直接拦截。但损坏的压缩包、缺少 SKILL.md，以及读不出 name 或 description 会被直接拒绝。",
      "docs.s7.q3": "triggers 是必填的吗？",
      "docs.s7.a3": "不是。triggers 缺失或为空不影响技能使用；它主要用于平台侧检索与展示，格式不合规的部分会被忽略或提示。",
      "docs.s7.q4": "提交后被驳回了怎么办？",
      "docs.s7.a4": "在提交页查看审核意见，按意见修改技能包，重新上传并提交。重传会覆盖当前草稿版本并再次进入审核队列。",
      "docs.s7.q5": "已发布的技能可以直接覆盖更新吗？",
      "docs.s7.a5": "不可以。已发布后，新版本号必须严格高于线上版本；草稿和驳回后的版本可以直接重传覆盖。",
      "docs.s7.q6": "谁可以审核我的技能？",
      "docs.s7.a6": "机构管理员或具备审核员角色的成员。提交人不能审核自己提交的技能。",
      "docs.s7.q7": "技能和插件有什么区别？",
      "docs.s7.a7": "技能是单一的 SKILL.md 包；插件是组合包（DSH 插件或 QBuilder 扩展），可以包含多个技能与 MCP 服务，经桌面端安装后加载使用。",
      "docs.cta.title": "选好获取方式了吗？",
      "docs.cta.desc": "回到首页的「获取与部署」区，比较开源版、SaaS 版与私有定制版。",
      "docs.cta.btn": "查看获取与部署"
    },

    "zh-TW": {
      "meta.home.title": "QUSEIT SKILLHUB · 開源智慧體技能商店",
      "meta.home.desc": "QUSEIT SKILLHUB（QUSEIT 技能商店）是開源的企業級智慧體技能資產管理後端，協助團隊與機構自建非公開的技能商店。",
      "meta.docs.title": "部署與提交指南 · QUSEIT SKILLHUB",
      "meta.docs.desc": "QUSEIT SKILLHUB 的取得與部署方式，以及技能包從提交到審核發布每一步的規則與常見問題。",

      "brand.name": "QUSEIT SKILLHUB",
      "nav.capabilities": "它能做什麼",
      "nav.flow": "工作流",
      "nav.agents": "智慧體適配",
      "nav.build": "開源與路線",
      "nav.get": "取得與部署",
      "nav.guide": "指南",
      "common.openMenu": "開啟選單",
      "common.closeMenu": "關閉選單",
      "common.copy": "複製",
      "common.copied": "已複製",

      "hero.eyebrow": "開源專案 · QUSEIT SKILLHUB",
      "hero.title": "<span class=\"nb\">企業</span>&#8203;<span class=\"nb hl\">自主掌控</span>&#8203;<span class=\"nb\">的智慧體技能商店</span>",
      "hero.lead": "QUSEIT SKILLHUB（QUSEIT 技能商店）是開源的企業級智慧體技能資產管理後端，用於集中管理團隊的智慧體技能；現已支援 <span class=\"hl\">DeepSeek Harness</span>，可部署為團隊或機構自有的內部技能商店。",
      "hero.ctaPrimary": "取得與部署",
      "hero.ctaSecondary": "閱讀部署與提交指南",
      "hero.note1": "開源 · 可自行部署",
      "hero.note2": "三類角色與審核流程",
      "hero.note3": "原始碼與路線公開",

      "mock.title": "技能庫",
      "mock.role": "管理員檢視",
      "mock.all": "全部",
      "mock.legal": "法務",
      "mock.finance": "財務",
      "mock.education": "教育",
      "mock.office": "辦公",
      "mock.general": "通用",
      "mock.g1": "辦",
      "mock.s1name": "招投標要點擷取",
      "mock.s1meta": "自建 · 辦公 · v1.2.0",
      "mock.s1state": "已發布",
      "mock.g2": "法",
      "mock.s2name": "合約條款審閱",
      "mock.s2meta": "自建 · 法務 · v1.1.0",
      "mock.s2state": "已發布",
      "mock.g3": "財",
      "mock.s3name": "月度經營分析簡報",
      "mock.s3meta": "自建 · 財務 · v0.9.0",
      "mock.s3state": "已發布",
      "mock.g4": "通",
      "mock.s4name": "客戶工單歸類",
      "mock.s4meta": "自建 · 通用 · v0.4.0",
      "mock.s4state": "已发布",
      "mock.caption": "介面示意，欄位以實際產品為準。",
      "mock.queueTag": "待審佇列",
      "mock.queueName": "會議紀要整理",
      "mock.approve": "通過",
      "mock.reject": "駁回",

      "facts.eyebrow": "它能做什麼",
      "facts.title": "一套後端，集中管理團隊的技能資產。",
      "facts.desc": "QUSEIT SKILLHUB 將技能資產的提交、審核、發布與使用集中在同一系統內，部署在團隊自有環境中。",
      "facts.1t": "技能資產管理",
      "facts.1d": "集中管理團隊或機構的智慧體技能：草稿、審核、發布與版本，全生命週期有據可查。",
      "facts.2t": "角色與權限",
      "facts.2d": "管理員、審核員、成員三類角色分工明確，涵蓋提交、審核與發布各環節。",
      "facts.3t": "智慧體適配",
      "facts.3d": "現已支援 DeepSeek Harness，透過 dsh-bundle-qbuilder 外掛接入技能商店。",
      "facts.4t": "單實例單機構",
      "facts.4d": "一套部署服務一個團隊或機構；不包含多機構流程與訂閱管理。",

      "flow.eyebrow": "工作流",
      "flow.title": "從提交到桌面端使用的四個環節。",
      "flow.desc": "從作者打包到成員在桌面端用上，涵蓋提交、審核與發布的完整流程。",
      "flow.1t": "提交技能包",
      "flow.1d": "打包 .zip（頂層放 SKILL.md，或直接壓縮整個目錄）。提交頁自動讀取 frontmatter 並計算檔案 sha256。",
      "flow.1m": ".zip · SKILL.md · sha256",
      "flow.2t": "審核把關",
      "flow.2d": "進入審核佇列，審核員通過或駁回。駁回必須寫明審核意見，作者修改後重新上傳，覆蓋目前版本再次入隊。",
      "flow.2m": "審核佇列 · 自審攔截",
      "flow.3t": "發布與版本",
      "flow.3d": "審核通過即發布到本機構技能庫；之後每次升級都以新的版本號發布。",
      "flow.3m": "技能庫 · 版本嚴格遞增",
      "flow.4t": "桌面端使用",
      "flow.4d": "成員使用同一帳號登入 AI+Dev Desktop，即可安裝並使用本機構已發布的技能。",
      "flow.4m": "AI+Dev Desktop · 安裝使用",
      "flow.more": "查看完整指南",

      "agents.eyebrow": "智慧體適配",
      "agents.title": "在 DeepSeek Harness 中接入技能商店。",
      "agents.desc": "在 DeepSeek Harness 上安裝 dsh-bundle-qbuilder 外掛，即可連接 QUSEIT SKILLHUB：提交技能、瀏覽技能庫，並在桌面端安裝使用。",
      "agents.panelTitle": "dsh-bundle-qbuilder 外掛",
      "agents.panelDesc": "連接 DeepSeek Harness 與 QUSEIT SKILLHUB 的外掛，安裝後即可在 DeepSeek Harness 上完成技能的提交、瀏覽與安裝。",
      "agents.p1": "在 DeepSeek Harness 上安裝使用",
      "agents.p2": "提交技能並瀏覽機構技能庫",
      "agents.p3": "在包括 DeepSeek Harness 在內的桌面端智慧體中安裝",
      "agents.btn": "查看外掛倉庫",


      "build.eyebrow": "開源與路線",
      "build.title": "原始碼與開發過程公開。",
      "build.desc": "QUSEIT SKILLHUB 公開原始碼、路線圖、更新記錄與關鍵設計決策，隨開發進度同步更新。",
      "build.1t": "原始碼",
      "build.1d": "原始碼託管在 GitHub，授權條款、部署方式與更新記錄見倉庫。",
      "build.1s": "GitHub ↗",
      "build.2t": "建構過程",
      "build.2d": "路線圖、版本更新與關鍵設計決策隨開發進度公開，供評估與選型參考。",
      "build.2s": "持續更新",
      "build.3t": "參與共建",
      "build.3d": "透過 GitHub 組織與倉庫提交 issue、回饋問題或參與貢獻。",

      "get.eyebrow": "取得與部署",
      "get.title": "提供三種取得方式。",
      "get.desc": "推薦從開源版開始自行部署；不具備自維護條件時，可選擇 SaaS 託管版或私有定製版。",
      "get.oss.tag": "開源版 · 自行部署",
      "get.oss.title": "QUSEIT SKILLHUB 開源版",
      "get.oss.desc": "基於開源倉庫自行部署，一套實例服務一個團隊或機構；包含管理員、審核員、成員三類角色與提交、審核、發布流程，不包含 SaaS 訂閱管理與多機構流程。",
      "get.oss.p1": "單實例單機構",
      "get.oss.p2": "管理員、審核員、成員三類角色",
      "get.oss.p3": "不含訂閱管理與多機構流程",
      "get.oss.btn": "前往 GitHub 倉庫",
      "get.oss.guide": "閱讀部署與提交指南",
      "get.oss.note": "部署方式與授權條款資訊見倉庫 README。",
      "get.saas.tag": "託管版 · 註冊即用",
      "get.saas.title": "QUSEIT 技能商店 SaaS",
      "get.saas.desc": "由 QUSEIT 託管運行，包含 SaaS 訂閱管理與多機構流程。註冊機構後獲得專屬機構網域，登入與成員註冊入口位於該網域下。",
      "get.saas.btn": "註冊機構",
      "get.custom.tag": "定製版 · 統一管理",
      "get.custom.title": "私有定製版",
      "get.custom.desc": "面向不想自己管理、但有大量企業技能資產需要沉澱與統一管理的機構，提供私有化部署與定製。",
      "get.custom.label": "聯絡信箱",

      "footer.about": "面向團隊與機構的開源智慧體技能資產管理後端。可自行部署，現已支援 DeepSeek Harness。",
      "footer.colSite": "站點",
      "footer.colEntry": "入口",
      "footer.linkGithub": "開源倉庫",
      "footer.rights": "© 2026 QUSEIT 優趣天下",

      "docs.eyebrow": "指南",
      "docs.title": "部署 QUSEIT SKILLHUB，並提交你的技能。",
      "docs.lead": "從取得方式到準備 SKILL.md、通過審核與版本發布，這一頁說明每一步的規則與常見問題。",
      "docs.tocTitle": "本頁目錄",
      "docs.backHome": "← 返回首頁",
      "docs.s1": "取得方式",
      "docs.s2": "開始之前",
      "docs.s3": "準備技能包",
      "docs.s4": "填寫中繼資料",
      "docs.s5": "提交與審核",
      "docs.s6": "版本管理",
      "docs.s7": "常見問題",

      "docs.s1.p1": "QUSEIT SKILLHUB 有三種取得方式：自行部署開源版（主推）、使用 SaaS 託管版，或選擇私有定製版。開源版為單實例單機構模型，包含管理員、審核員、成員三類角色與完整的提交、審核、發布流程。",
      "docs.s1.k1t": "開源版 · 自行部署",
      "docs.s1.k1d": "單實例單機構，自行部署開源版；不包含 SaaS 訂閱管理與多機構流程。倉庫見 github.com/quseit-ai/skillhub。",
      "docs.s1.k2t": "SaaS 託管版",
      "docs.s1.k2d": "由平台託管運行，包含 SaaS 訂閱管理與多機構流程；註冊機構後獲得專屬機構網域，登入與成員註冊都在該網域下。",
      "docs.s1.k3t": "私有定製版",
      "docs.s1.k3d": "面向不想自己管理、但有大量企業技能資產需要沉澱與統一管理的機構，提供私有化部署與定製。",
      "docs.s1.calloutLabel": "入口",
      "docs.s1.callout": "SaaS 版註冊機構：<a class=\"inline\" href=\"https://builder.quseit.cn/register-organization\" target=\"_blank\" rel=\"noopener noreferrer\">builder.quseit.cn/register-organization</a> · 私有定製：<a class=\"inline\" href=\"mailto:ceo@quseit.com\">ceo@quseit.com</a> · 開源倉庫：<a class=\"inline\" href=\"https://github.com/quseit-ai/skillhub\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/quseit-ai/skillhub</a>。",

      "docs.s2.p1": "開源版為單實例單機構模型：一套部署服務一個團隊或機構，包含管理員、審核員、成員三類角色；技能與外掛都在管理後台的「提交」入口上傳，上傳後進入審核佇列——提交人不能審核自己提交的技能。",
      "docs.s2.k1t": "技能包",
      "docs.s2.k1d": ".zip，單包不超過 50MB，解壓後不超過 500MB。",
      "docs.s2.k2t": "清單檔案",
      "docs.s2.k2d": "技能包頂層需含 SKILL.md；外掛包需含 package.json（宣告 dsh.bundle）或 plugin.json / extension.json。",
      "docs.s2.k3t": "提交前可改",
      "docs.s2.k3d": "表單自動讀取清單，提交前可修改名稱、分類、觸發詞；提交後以表單內容為準，包本身不被改寫。",
      "docs.s2.calloutLabel": "提示",
      "docs.s2.callout": "機構成員可以從安裝了<a class='inline' href='https://github.com/quseit-ai/dsh-bundle-qbuilder' target='_blank' rel='noopener noreferrer'>dsh-bundle-qbuilder 外掛</a>的 DeepSeek Harness 上提交技能。審核通過後，技能進入本機構技能庫，成員即可在包括 DeepSeek Harness 在內的各種桌面端智慧體中安裝使用。",

      "docs.s3.p1": "一個技能包就是一份 SKILL.md 及其配套檔案。直接壓縮 SKILL.md 所在目錄，或連同外層資料夾一起壓縮都可以——伺服端會自動剝除外層目錄，並丟棄 __MACOSX、.DS_Store 等打包噪音。",
      "docs.s3.treeLabel": "目錄結構",
      "docs.s3.h3": "SKILL.md 範例",
      "docs.s3.yaml": "---\nname: 招投標要點擷取\ndescription: 從招標文件中擷取關鍵條款、時間節點與回應要求。\ntriggers: [招投標, 投標, 標書]\ncategory: office\nversion: 1.0.0\nauthor: 張三\ntags: [招投標, 摘要]\n---\n\n正文：用 Markdown 寫清適用場景、步驟與輸出格式。",
      "docs.s3.p2": "SKILL.md 由 YAML frontmatter 與隨後的 Markdown 正文組成。name 與 description 必填且必須可讀；frontmatter 的語法問題會以提示列出，交審核員確認。",
      "docs.s3.calloutLabel": "打包建議",
      "docs.s3.callout": "只有損壞的壓縮檔、剝除外層目錄後仍缺 SKILL.md、或讀不出 name 與 description 才會被直接攔截。可執行檔、符號連結、大小寫路徑衝突等其餘問題以提示形式交審核員確認。",

      "docs.s4.p1": "提交技能時，表單會讀取 SKILL.md 的 frontmatter 並填入對應欄位。下表是各欄位的規則。",
      "docs.s4.thField": "欄位",
      "docs.s4.thReq": "必填",
      "docs.s4.thNote": "說明",
      "docs.s4.reqYes": "必填",
      "docs.s4.reqNo": "可選",
      "docs.s4.r1n": "技能名稱，非空字串。",
      "docs.s4.r2n": "一句話說明技能用途，非空字串。",
      "docs.s4.r3n": "觸發詞陣列，用於檢索與展示；缺失或為空不影響使用。",
      "docs.s4.r4n": "分類 key，內建 legal / finance / education / office / general；缺失時歸入「未分類」。",
      "docs.s4.r5n": "版本號，預設 0.0.0；已發布後發新版必須嚴格高於線上版本。",
      "docs.s4.r6n": "作者署名，預設為目前帳號姓名。",
      "docs.s4.r7n": "標籤陣列，用於說明與檢索展示。",
      "docs.s4.p2": "提交頁還會要求一個技能標識（slug）：由名稱自動產生，可修改，建立後不可更改。",
      "docs.s4.p3": "可選上傳 Logo（PNG / JPEG / WebP，最大 512KB）。表單裡修改的內容以提交時為準，技能包本身不會被改寫。",
      "docs.s4.calloutLabel": "分類",
      "docs.s4.callout": "內建分類為法務、財務、教育、辦公、通用。機構管理員可以在後台新增、改名或刪除自訂分類；刪除分類不會刪除技能，只會把它們顯示為「未分類」。",

      "docs.s5.p1": "在機構管理後台開啟「提交技能」（外掛走「提交外掛」），按以下步驟完成一次提交。",
      "docs.s5.step1": "<strong>選擇技能包。</strong>選擇 .zip 後，頁面讀取 SKILL.md、計算本地 sha256，並把名稱、簡介、分類、觸發詞填入表單。",
      "docs.s5.step2": "<strong>上傳與校驗。</strong>檔案分三步直傳物件儲存（申請上傳 → 上傳 → 確認），伺服端比對 sha256 並檢查包結構；校驗和與本地不一致會被拒絕。",
      "docs.s5.step3": "<strong>補充資訊並提交審核。</strong>確認名稱、分類、觸發詞、作者與單位。提交後技能進入審核佇列，狀態顯示為待審核。",
      "docs.s5.step4": "<strong>查看審核結果。</strong>通過即發布到機構技能庫；被駁回時在提交頁顯示審核意見，修改技能包後重新上傳，覆蓋目前草稿版本並再次入隊。",
      "docs.s5.calloutLabel": "審核規則",
      "docs.s5.callout": "提交人不能審核自己的技能；駁回必須填寫審核意見。審核通過後，技能出現在本機構技能庫，成員可在 AI+Dev Desktop 中安裝使用。",

      "docs.s6.p1": "技能的版本由 SKILL.md 的 version 決定（預設 0.0.0）。草稿階段和駁回後的重傳都會覆蓋目前版本；一旦發布，後續提交的新版本號必須嚴格高於目前線上版本，例如 1.0.0 → 1.0.1 或 1.1.0。",
      "docs.s6.h3a": "安裝與使用",
      "docs.s6.p2": "成員使用同一帳號登入 AI+Dev Desktop，即可安裝並使用本機構已發布的技能；桌面端在安裝時會校驗版本包的 sha256。",
      "docs.s6.calloutLabel": "開源版邊界",
      "docs.s6.callout": "開源版不包含 SaaS 版的訂閱管理流程，也不包含多機構流程；如果需要多機構管理與託管服務，可選擇 SaaS 版或私有定製版。",

      "docs.s7.q1": "壓縮檔需要多包一層資料夾嗎？",
      "docs.s7.a1": "不需要刻意處理。頂層直接放 SKILL.md，或連同外層資料夾一起壓縮都可以，伺服端會自動剝除外層目錄。",
      "docs.s7.q2": "可以附帶參考檔案和輔助腳本嗎？",
      "docs.s7.a2": "可以。包內可以帶參考文件、範本或腳本；含可執行 / 二進位檔案時系統只做提示並交審核員確認，不會直接攔截。但損壞的壓縮檔、缺少 SKILL.md，以及讀不出 name 或 description 會被直接拒絕。",
      "docs.s7.q3": "triggers 是必填的嗎？",
      "docs.s7.a3": "不是。triggers 缺失或為空不影響技能使用；它主要用於平台側檢索與展示，格式不合規的部分會被忽略或提示。",
      "docs.s7.q4": "提交後被駁回了怎麼辦？",
      "docs.s7.a4": "在提交頁查看審核意見，按意見修改技能包，重新上傳並提交。重傳會覆蓋目前草稿版本並再次進入審核佇列。",
      "docs.s7.q5": "已發布的技能可以直接覆蓋更新嗎？",
      "docs.s7.a5": "不可以。已發布後，新版本號必須嚴格高於線上版本；草稿和駁回後的版本可以直接重傳覆蓋。",
      "docs.s7.q6": "誰可以審核我的技能？",
      "docs.s7.a6": "機構管理員或具備審核員角色的成員。提交人不能審核自己提交的技能。",
      "docs.s7.q7": "技能和外掛有什麼區別？",
      "docs.s7.a7": "技能是單一的 SKILL.md 包；外掛是組合包（DSH 外掛或 QBuilder 擴充），可以包含多個技能與 MCP 服務，經桌面端安裝後載入使用。",
      "docs.cta.title": "選好取得方式了嗎？",
      "docs.cta.desc": "回到首頁的「取得與部署」區，比較開源版、SaaS 版與私有定製版。",
      "docs.cta.btn": "查看取得與部署"
    },

    "en": {
      "meta.home.title": "QUSEIT SkillHub · Open-source agent skill store",
      "meta.home.desc": "QUSEIT SkillHub (QUSEIT Skill Store) is an open-source, enterprise-grade agent skill asset backend that helps teams and organizations build a private skill store.",
      "meta.docs.title": "Deployment & submission guide · QUSEIT SkillHub",
      "meta.docs.desc": "How to get and deploy QUSEIT SkillHub, plus the rules and common questions for every step from package to review and release.",

      "brand.name": "QUSEIT SKILLHUB",
      "nav.capabilities": "What it does",
      "nav.flow": "Workflow",
      "nav.agents": "Agent support",
      "nav.build": "Open source & roadmap",
      "nav.get": "Get & deploy",
      "nav.guide": "Guide",
      "common.openMenu": "Open menu",
      "common.closeMenu": "Close menu",
      "common.copy": "Copy",
      "common.copied": "Copied",

      "hero.eyebrow": "Open source · QUSEIT SKILLHUB",
      "hero.title": "The agent skill store your enterprise <span class=\"hl\">owns and controls</span>.",
      "hero.lead": "QUSEIT SkillHub (QUSEIT Skill Store) is an open-source, enterprise-grade backend for managing agent skill assets. It centralizes a team's agent skills and now supports <span class=\"hl\">DeepSeek Harness</span>, and can be deployed as a private internal skill store for a team or organization.",
      "hero.ctaPrimary": "Get & deploy",
      "hero.ctaSecondary": "Read the deployment & submission guide",
      "hero.note1": "Open source · Self-hostable",
      "hero.note2": "Three roles & review flow",
      "hero.note3": "Source & roadmap public",

      "mock.title": "Skill library",
      "mock.role": "Admin view",
      "mock.all": "All",
      "mock.legal": "Legal",
      "mock.finance": "Finance",
      "mock.education": "Education",
      "mock.office": "Office",
      "mock.general": "General",
      "mock.g1": "O",
      "mock.s1name": "Tender highlight extractor",
      "mock.s1meta": "Internal · Office · v1.2.0",
      "mock.s1state": "Published",
      "mock.g2": "L",
      "mock.s2name": "Contract clause review",
      "mock.s2meta": "Internal · Legal · v1.1.0",
      "mock.s2state": "Published",
      "mock.g3": "F",
      "mock.s3name": "Monthly ops briefing",
      "mock.s3meta": "Internal · Finance · v0.9.0",
      "mock.s3state": "Published",
      "mock.g4": "G",
      "mock.s4name": "Support ticket triage",
      "mock.s4meta": "Internal · General · v0.4.0",
      "mock.s4state": "Published",
      "mock.caption": "Illustrative UI; fields reflect the shipped product.",
      "mock.queueTag": "Review queue",
      "mock.queueName": "Meeting minutes",
      "mock.approve": "Approve",
      "mock.reject": "Reject",

      "facts.eyebrow": "What it does",
      "facts.title": "One backend for centrally managing a team's skill assets.",
      "facts.desc": "QUSEIT SkillHub brings the submitting, reviewing, releasing and using of skill assets into one system deployed in a team's own environment.",
      "facts.1t": "Skill asset management",
      "facts.1d": "Centralize your team's or organization's agent skills: drafts, reviews, releases and versions are tracked through their full lifecycle.",
      "facts.2t": "Roles & permissions",
      "facts.2d": "Admin, reviewer and member roles are clearly separated, covering submission, review and release.",
      "facts.3t": "Agent support",
      "facts.3d": "DeepSeek Harness is supported today, connected through the dsh-bundle-qbuilder plugin.",
      "facts.4t": "Single instance, single organization",
      "facts.4d": "One deployment serves one team or organization; no multi-organization flow and no subscription management.",

      "flow.eyebrow": "Workflow",
      "flow.title": "Four steps from submission to desktop use.",
      "flow.desc": "From packaging to the desktop, it covers the full submit, review and release flow.",
      "flow.1t": "Package a skill",
      "flow.1d": "Zip the skill with SKILL.md at the top level (or zip the whole folder). The submit page reads the frontmatter and hashes the archive.",
      "flow.1m": ".zip · SKILL.md · sha256",
      "flow.2t": "Human review",
      "flow.2d": "The skill enters the review queue. Reviewers approve, or reject with a required note; authors revise and re-upload to replace the current version and re-enter the queue.",
      "flow.2m": "Review queue · No self-review",
      "flow.3t": "Release & version",
      "flow.3d": "Approval publishes the skill to your organization's library. Each later upgrade is released under a new version number.",
      "flow.3m": "Skill library · Strictly increasing versions",
      "flow.4t": "Use on desktop",
      "flow.4d": "Members sign in to AI+Dev Desktop with the same account to install and use the skills released by their organization.",
      "flow.4m": "AI+Dev Desktop · Install & use",
      "flow.more": "Read the full guide",

      "agents.eyebrow": "Agent support",
      "agents.title": "Connect the skill store in DeepSeek Harness.",
      "agents.desc": "Install the dsh-bundle-qbuilder plugin on DeepSeek Harness to connect QUSEIT SkillHub: submit skills, browse the library, and install them on the desktop.",
      "agents.panelTitle": "dsh-bundle-qbuilder plugin",
      "agents.panelDesc": "The bridge between DeepSeek Harness and QUSEIT SkillHub — once installed, submit, browse and install skills from DeepSeek Harness.",
      "agents.p1": "Install and use on DeepSeek Harness",
      "agents.p2": "Submit skills and browse your organization's library",
      "agents.p3": "Install across desktop agents, including DeepSeek Harness",
      "agents.btn": "View plugin repository",


      "build.eyebrow": "Open source & roadmap",
      "build.title": "Source code and development process are public.",
      "build.desc": "QUSEIT SkillHub publishes source code, roadmap, release notes and key design decisions, updated as development progresses.",
      "build.1t": "Source code",
      "build.1d": "Source code is hosted on GitHub; license, deployment details and release notes live in the repository.",
      "build.1s": "GitHub ↗",
      "build.2t": "Build process",
      "build.2d": "Roadmap, release notes and key design decisions are shared as development advances, for evaluation and selection.",
      "build.2s": "Ongoing",
      "build.3t": "Join the build",
      "build.3d": "File issues, give feedback or contribute through the GitHub organization and repository.",

      "get.eyebrow": "Get & deploy",
      "get.title": "Three ways to get it.",
      "get.desc": "Start with the open-source edition for self-hosting; when self-maintenance is not an option, choose the SaaS hosted edition or private customization.",
      "get.oss.tag": "Open source · Self-hosted",
      "get.oss.title": "QUSEIT SkillHub Open Source",
      "get.oss.desc": "Deploy the open-source repository yourself, with one instance serving one team or organization; it includes the admin, reviewer and member roles plus the submit, review and release flow, and does not include SaaS subscription management or multi-organization flows.",
      "get.oss.p1": "Single instance, single organization",
      "get.oss.p2": "Admin, reviewer and member roles",
      "get.oss.p3": "No subscription management or multi-org flow",
      "get.oss.btn": "Go to GitHub repository",
      "get.oss.guide": "Read the deployment & submission guide",
      "get.oss.note": "Deployment details and license information live in the repository README.",
      "get.saas.tag": "SaaS · Hosted",
      "get.saas.title": "QUSEIT Skill Store SaaS",
      "get.saas.desc": "Hosted by QUSEIT, including SaaS subscription management and multi-organization flows. Once an organization registers, it receives a dedicated organization domain where sign-in and member registration live.",
      "get.saas.btn": "Register organization",
      "get.custom.tag": "Custom · Unified management",
      "get.custom.title": "Private customization",
      "get.custom.desc": "For organizations that would rather not run it themselves but have large skill assets to consolidate and manage centrally — private deployment and customization.",
      "get.custom.label": "Contact email",

      "footer.about": "An open-source agent skill asset backend for teams and organizations. Self-hostable, and now supporting DeepSeek Harness.",
      "footer.colSite": "Site",
      "footer.colEntry": "Access",
      "footer.linkGithub": "Open-source repository",
      "footer.rights": "© 2026 QUSEIT",

      "docs.eyebrow": "Guide",
      "docs.title": "Deploy QUSEIT SkillHub and submit your skills.",
      "docs.lead": "From getting started to preparing SKILL.md, passing review and releasing versions — the rules and common questions for each step.",
      "docs.tocTitle": "On this page",
      "docs.backHome": "← Back to home",
      "docs.s1": "Get started",
      "docs.s2": "Before you start",
      "docs.s3": "Prepare the package",
      "docs.s4": "Metadata fields",
      "docs.s5": "Submit and review",
      "docs.s6": "Versions",
      "docs.s7": "FAQ",

      "docs.s1.p1": "QUSEIT SkillHub comes in three ways: self-host the open-source edition (recommended), use the hosted SaaS edition, or choose private customization. The open-source edition is single-instance, single-organization, with admin, reviewer and member roles and the full submit, review and release process.",
      "docs.s1.k1t": "Open source · Self-hosted",
      "docs.s1.k1d": "Single instance for a single organization, deployed from the open-source repository. It does not include SaaS subscription management or multi-organization flows. Repository: github.com/quseit-ai/skillhub.",
      "docs.s1.k2t": "SaaS (hosted)",
      "docs.s1.k2d": "Hosted by the platform, including SaaS subscription management and multi-organization flows. After registering, your organization gets a dedicated domain where sign-in and member registration live.",
      "docs.s1.k3t": "Private customization",
      "docs.s1.k3d": "For organizations that would rather not run it themselves but have large skill assets to consolidate and manage centrally — private deployment and customization.",
      "docs.s1.calloutLabel": "Access",
      "docs.s1.callout": "SaaS organization registration: <a class=\"inline\" href=\"https://builder.quseit.cn/register-organization\" target=\"_blank\" rel=\"noopener noreferrer\">builder.quseit.cn/register-organization</a> · Private customization: <a class=\"inline\" href=\"mailto:ceo@quseit.com\">ceo@quseit.com</a> · Open-source repository: <a class=\"inline\" href=\"https://github.com/quseit-ai/skillhub\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/quseit-ai/skillhub</a>.",

      "docs.s2.p1": "The open-source edition is single-instance, single-organization: one deployment serves one team or organization, with admin, reviewer and member roles. Skills and plugins are uploaded from the “Submit” entry in the console and enter the review queue — you cannot review your own submission.",
      "docs.s2.k1t": "Skill package",
      "docs.s2.k1d": ".zip, up to 50 MB per package and 500 MB unpacked.",
      "docs.s2.k2t": "Manifest",
      "docs.s2.k2d": "Skill packages need SKILL.md at the top level; plugin packages need package.json (declaring dsh.bundle) or plugin.json / extension.json.",
      "docs.s2.k3t": "Editable before submit",
      "docs.s2.k3d": "The form reads the manifest automatically. You can adjust name, category and triggers before submitting; afterwards the form values win and the package itself is not rewritten.",
      "docs.s2.calloutLabel": "Note",
      "docs.s2.callout": "Members can submit skills from DeepSeek Harness with the <a class='inline' href='https://github.com/quseit-ai/dsh-bundle-qbuilder' target='_blank' rel='noopener noreferrer'>dsh-bundle-qbuilder plugin</a> installed. Once approved, a skill enters your organization's library, and members can install and use it in desktop agents including DeepSeek Harness.",

      "docs.s3.p1": "A skill package is a SKILL.md plus its supporting files. Zip the folder that holds SKILL.md, or zip the parent folder along with it — the server strips the wrapper folder and drops packaging noise such as __MACOSX and .DS_Store.",
      "docs.s3.treeLabel": "Directory layout",
      "docs.s3.h3": "SKILL.md example",
      "docs.s3.yaml": "---\nname: Tender highlight extractor\ndescription: Extracts key clauses, deadlines and response requirements from tender documents.\ntriggers: [tender, bid, RFP]\ncategory: office\nversion: 1.0.0\nauthor: Zhang San\ntags: [tender, summary]\n---\n\nBody: Markdown notes describing when to use the skill, its steps and output format.",
      "docs.s3.p2": "SKILL.md consists of YAML frontmatter followed by a Markdown body. name and description are required and must be readable; frontmatter syntax issues are listed as notices for the reviewer.",
      "docs.s3.calloutLabel": "Packaging tips",
      "docs.s3.callout": "Only a corrupt archive, a package still missing SKILL.md after wrapper stripping, or unreadable name / description values are hard-blocked. Executables, symlinks, case-insensitive path conflicts and similar findings are surfaced as notices for the reviewer to confirm.",

      "docs.s4.p1": "When submitting a skill, the form reads the SKILL.md frontmatter and fills in the fields below. The table lists the rules for each field.",
      "docs.s4.thField": "Field",
      "docs.s4.thReq": "Required",
      "docs.s4.thNote": "Notes",
      "docs.s4.reqYes": "Required",
      "docs.s4.reqNo": "Optional",
      "docs.s4.r1n": "Skill name, a non-empty string.",
      "docs.s4.r2n": "One sentence describing what the skill does, a non-empty string.",
      "docs.s4.r3n": "Array of trigger words for search and display; may be omitted or empty.",
      "docs.s4.r4n": "Category key; built-ins are legal / finance / education / office / general. Missing values fall into “Uncategorized”.",
      "docs.s4.r5n": "Version, defaults to 0.0.0; once published, a new release must exceed the live version.",
      "docs.s4.r6n": "Author credit, defaults to the current account's display name.",
      "docs.s4.r7n": "Array of tags for description and search display.",
      "docs.s4.p2": "The submit page also asks for a skill identifier (slug): generated from the name, editable, and locked once created.",
      "docs.s4.p3": "Optionally upload a logo (PNG / JPEG / WebP, up to 512 KB). Values edited in the form are what get submitted; the package itself is not rewritten.",
      "docs.s4.calloutLabel": "Categories",
      "docs.s4.callout": "Built-in categories are Legal, Finance, Education, Office and General. Organization admins can add, rename or remove custom categories in the console; deleting a category does not delete skills — they simply show as “Uncategorized”.",

      "docs.s5.p1": "Open “Submit skill” in the organization console (or “Submit plugin” for plugins) and follow these steps.",
      "docs.s5.step1": "<strong>Pick the package.</strong> After choosing a .zip, the page reads SKILL.md, computes a local SHA-256 and fills name, description, category and triggers into the form.",
      "docs.s5.step2": "<strong>Upload and verify.</strong> The file is uploaded directly to object storage in three steps (init → upload → commit). The server compares the SHA-256 and validates the package structure; a mismatch with the local checksum is rejected.",
      "docs.s5.step3": "<strong>Complete details and submit.</strong> Confirm name, category, triggers, author and unit. On submission the skill enters the review queue with a pending status.",
      "docs.s5.step4": "<strong>Check the review outcome.</strong> Approval publishes the skill to your organization library; if rejected, the reviewer's note appears on the submit page — revise the package and re-upload to replace the current draft and re-enter the queue.",
      "docs.s5.calloutLabel": "Review rules",
      "docs.s5.callout": "You cannot review a skill you submitted, and rejections must include a reviewer note. Once approved, the skill appears in your organization library and members can install it in AI+Dev Desktop.",

      "docs.s6.p1": "A skill's version comes from SKILL.md's version (default 0.0.0). Drafts and post-rejection re-uploads replace the current version; once published, any new submission must carry a version strictly higher than the live one — for example 1.0.0 → 1.0.1 or 1.1.0.",
      "docs.s6.h3a": "Install and use",
      "docs.s6.p2": "Members sign in to AI+Dev Desktop with the same account to install and use skills released by their organization; the desktop client verifies the package's SHA-256 at install time.",
      "docs.s6.calloutLabel": "Open-source scope",
      "docs.s6.callout": "The open-source edition does not include the SaaS edition's subscription management flow or multi-organization flows. For multi-organization management and hosting, choose SaaS or private customization.",

      "docs.s7.q1": "Do I need a wrapper folder in the archive?",
      "docs.s7.a1": "No need to fuss over it. Put SKILL.md at the top level, or zip the parent folder as well — the server strips the wrapper folder automatically.",
      "docs.s7.q2": "Can I include reference files and helper scripts?",
      "docs.s7.a2": "Yes. The package may contain reference documents, templates or scripts. Executables or binaries produce a notice for the reviewer rather than a block. However, a corrupt archive, a missing SKILL.md, or unreadable name / description values are rejected outright.",
      "docs.s7.q3": "Is triggers required?",
      "docs.s7.a3": "No. Missing or empty triggers do not affect usage; they are mainly used for search and display on the platform. Malformed entries are ignored or reported as notices.",
      "docs.s7.q4": "What if my submission is rejected?",
      "docs.s7.a4": "Read the reviewer's note on the submit page, revise the package accordingly, then re-upload and resubmit. The re-upload replaces the current draft and re-enters the review queue.",
      "docs.s7.q5": "Can a published skill be overwritten directly?",
      "docs.s7.a5": "No. Once published, a new version must be strictly higher than the live version; drafts and rejected versions can be re-uploaded to replace in place.",
      "docs.s7.q6": "Who can review my skill?",
      "docs.s7.a6": "An organization admin or a member with the reviewer role. Submitters cannot review their own skills.",
      "docs.s7.q7": "What is the difference between a skill and a plugin?",
      "docs.s7.a7": "A skill is a single SKILL.md package. A plugin is a composite package (a DSH plugin or QBuilder extension) that may contain multiple skills and MCP servers; it is installed through the desktop client and loaded for use.",
      "docs.cta.title": "Picked how to get it?",
      "docs.cta.desc": "Head back to the “Get & deploy” section on the home page to compare open source, SaaS and private customization.",
      "docs.cta.btn": "See get & deploy"
    }
  };

  var BASE = I18N["zh-CN"];

  function loadSavedLocale() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) { /* storage may be blocked */ }
    var nav = (navigator.language || "").toLowerCase();
    if (nav.indexOf("zh-tw") === 0 || nav.indexOf("zh-hk") === 0 || nav.indexOf("zh-hant") === 0) return "zh-TW";
    if (nav.indexOf("zh") === 0) return "zh-CN";
    if (nav.indexOf("en") === 0) return "en";
    return "zh-CN";
  }

  var currentLocale = loadSavedLocale();

  function t(key) {
    var dict = I18N[currentLocale] || BASE;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(BASE, key)) return BASE[key];
    return null;
  }

  function applyLocale(locale) {
    if (SUPPORTED.indexOf(locale) === -1) locale = "zh-CN";
    currentLocale = locale;

    document.documentElement.lang = locale;
    document.documentElement.setAttribute("data-locale", locale);

    var textEls = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textEls.length; i++) {
      var val = t(textEls[i].getAttribute("data-i18n"));
      if (val !== null) textEls[i].textContent = val;
    }

    var htmlEls = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlEls.length; j++) {
      var hval = t(htmlEls[j].getAttribute("data-i18n-html"));
      if (hval !== null) htmlEls[j].innerHTML = hval;
    }

    var contentEls = document.querySelectorAll("[data-i18n-content]");
    for (var k = 0; k < contentEls.length; k++) {
      var cval = t(contentEls[k].getAttribute("data-i18n-content"));
      if (cval !== null) contentEls[k].setAttribute("content", cval);
    }

    var ariaEls = document.querySelectorAll("[data-i18n-aria]");
    for (var m = 0; m < ariaEls.length; m++) {
      var aval = t(ariaEls[m].getAttribute("data-i18n-aria"));
      if (aval !== null) ariaEls[m].setAttribute("aria-label", aval);
    }

    var langButtons = document.querySelectorAll(".lang-switch button[data-lang]");
    for (var n = 0; n < langButtons.length; n++) {
      var active = langButtons[n].getAttribute("data-lang") === locale;
      langButtons[n].setAttribute("aria-pressed", active ? "true" : "false");
    }

    try { localStorage.setItem(STORAGE_KEY, locale); } catch (e) { /* ignore */ }

    updateMenuAria();
  }

  /* ---------- 顶部导航 ---------- */

  var header = document.getElementById("site-header");
  var toggle = header ? header.querySelector(".nav-toggle") : null;

  function isMenuOpen() {
    return !!(header && header.classList.contains("nav-open"));
  }

  function updateMenuAria() {
    if (!toggle) return;
    var label = isMenuOpen() ? (t("common.closeMenu") || "Close menu") : (t("common.openMenu") || "Open menu");
    toggle.setAttribute("aria-label", label);
  }

  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    updateMenuAria();
  }

  if (header && toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    var navLinks = header.querySelectorAll("#site-nav a");
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener("click", function () { setMenu(false); });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (isMenuOpen() && !header.contains(e.target)) setMenu(false);
    });

    var onScroll = function () {
      if (window.scrollY > 6) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 语言切换 ---------- */

  var languageButtons = document.querySelectorAll(".lang-switch button[data-lang]");
  for (var b = 0; b < languageButtons.length; b++) {
    (function (btn) {
      btn.addEventListener("click", function () {
        applyLocale(btn.getAttribute("data-lang"));
      });
    })(languageButtons[b]);
  }

  /* ---------- 占位链接（href="#"）保持原地 ---------- */

  var placeholderLinks = document.querySelectorAll('a[href="#"]');
  for (var p = 0; p < placeholderLinks.length; p++) {
    placeholderLinks[p].addEventListener("click", function (e) {
      e.preventDefault();
    });
  }

  /* ---------- 入场动效 ---------- */

  var revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      for (var r = 0; r < revealEls.length; r++) revealEls[r].classList.add("is-visible");
    } else {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            window.requestAnimationFrame(function () { el.classList.add("is-visible"); });
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });

      for (var q = 0; q < revealEls.length; q++) {
        revealEls[q].classList.add("reveal");
        revealObserver.observe(revealEls[q]);
      }
    }
  }

  /* ---------- 指南页：目录高亮 ---------- */

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.docs-toc a[href^="#"]'));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var sectionToLink = new Map();
    tocLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (section) sectionToLink.set(section, link);
    });

    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          tocLinks.forEach(function (link) { link.classList.remove("active"); });
          var link = sectionToLink.get(entry.target);
          if (link) link.classList.add("active");
        }
      });
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });

    sectionToLink.forEach(function (_link, section) { tocObserver.observe(section); });
  }

  /* ---------- 代码块复制 ---------- */

  var copyButtons = document.querySelectorAll(".copy-btn[data-copy-target]");
  for (var c = 0; c < copyButtons.length; c++) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!target) return;
        var text = target.textContent || "";

        var done = function () {
          btn.textContent = t("common.copied") || "Copied";
          if (btn._timer) window.clearTimeout(btn._timer);
          btn._timer = window.setTimeout(function () {
            btn.textContent = t("common.copy") || "Copy";
          }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            fallbackCopy(text);
            done();
          });
        } else {
          fallbackCopy(text);
          done();
        }
      });
    })(copyButtons[c]);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ---------- 启动 ---------- */

  applyLocale(currentLocale);
})();
