/* QUSEIT 技能商店官网 · 三语切换与交互脚本（无第三方依赖） */
(function () {
  "use strict";

  var STORAGE_KEY = "quseit-skillstore-locale";
  var SUPPORTED = ["zh-CN", "zh-TW", "en"];

  var I18N = {
    "zh-CN": {
      "meta.home.title": "QUSEIT 技能商店 · 机构智能体技能平台",
      "meta.home.desc": "QUSEIT 技能商店是面向机构的多租户智能体技能平台：自建技能提交、审核、发布，官方技能按范围投放，管理员一键启用，成员在 AI+Dev Desktop 里安装使用。",
      "meta.docs.title": "提交技能指南 · QUSEIT 技能商店",
      "meta.docs.desc": "从准备 SKILL.md 技能包到通过审核、发布与投放，说明每一步的规则与常见问题。",

      "brand.name": "QUSEIT 技能商店",
      "nav.capabilities": "平台能力",
      "nav.flow": "工作流",
      "nav.audiences": "适用角色",
      "nav.packages": "包形态",
      "nav.guide": "提交指南",
      "common.requestAccess": "申请开通",
      "common.openMenu": "打开菜单",
      "common.closeMenu": "关闭菜单",
      "common.copy": "复制",
      "common.copied": "已复制",

      "hero.eyebrow": "QUSEIT 技能商店 · 智能体技能平台",
      "hero.title": "让机构的智能体技能，被审核、被分发、被用起来。",
      "hero.lead": "QUSEIT 技能商店是面向机构的多租户智能体技能平台：自建技能提交、审核、发布，官方技能按范围投放，管理员一键启用，成员在 AI+Dev Desktop 里安装使用。",
      "hero.ctaPrimary": "申请机构开通",
      "hero.ctaSecondary": "阅读提交指南",
      "hero.note1": "多租户隔离",
      "hero.note2": "审核发布",
      "hero.note3": "桌面端安装校验",

      "mock.title": "机构技能市场",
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
      "mock.s2meta": "官方策展 · 法务",
      "mock.s2state": "已启用",
      "mock.g3": "财",
      "mock.s3name": "月度经营分析简报",
      "mock.s3meta": "官方策展 · 财务",
      "mock.s3state": "可启用",
      "mock.g4": "通",
      "mock.s4name": "油井生产动态分析",
      "mock.s4meta": "自建 · 通用 · 审核中",
      "mock.s4state": "审核中",
      "mock.caption": "界面示意，字段以实际产品为准。",
      "mock.queueTag": "待审队列",
      "mock.queueName": "招投标要点提取",
      "mock.approve": "通过",
      "mock.reject": "驳回",

      "facts.1t": "多租户隔离",
      "facts.1d": "租户上下文叠加数据库行级安全，机构之间的数据互不可见。",
      "facts.2t": "角色分权",
      "facts.2d": "机构管理员、审核员、成员各司其职，菜单与操作按角色收敛。",
      "facts.3t": "审核与留痕",
      "facts.3d": "不能审核自己提交的技能；驳回必须写明意见；关键操作写入只增审计流水。",
      "facts.4t": "完整性校验",
      "facts.4d": "上传时比对 sha256，桌面端安装时再校验一次版本包。",

      "flow.eyebrow": "工作流",
      "flow.title": "四个环节，一条链路。",
      "flow.desc": "从作者打包到成员在桌面端用上，技能始终走同一条提交、审核与分发路径。",
      "flow.1t": "提交技能包",
      "flow.1d": "打包 .zip（顶层放 SKILL.md，或直接压缩整个目录）。提交页自动读取 frontmatter 并计算文件 sha256。",
      "flow.1m": ".zip · SKILL.md · sha256",
      "flow.2t": "审核把关",
      "flow.2d": "进入审核队列，审核员通过或驳回。驳回必须写明审核意见，作者修改后重新上传，覆盖当前版本再次入队。",
      "flow.2m": "审核队列 · 自审拦截",
      "flow.3t": "发布与投放",
      "flow.3d": "审核通过即发布到机构技能库。被授权的机构可把已发布技能报到官方技能库，并按企业、教育、开发者选择投放范围。",
      "flow.3m": "官方技能库 · 投放范围",
      "flow.4t": "启用与安装",
      "flow.4d": "机构管理员在技能市场里启用官方技能；成员用同一机构账号登录 AI+Dev Desktop，即可安装并离线使用已启用的技能。",
      "flow.4m": "AI+Dev Desktop · 启用即用",
      "flow.more": "查看完整提交规范",

      "aud.eyebrow": "适用角色",
      "aud.title": "一边是治理，一边是创造。",
      "aud.desc": "机构需要可控的技能资产，作者希望经验被复用。QUSEIT 技能商店把两边接在同一条审核链路上。",
      "aud.org.tag": "面向机构",
      "aud.org.title": "把技能资产管起来",
      "aud.org.i1": "<strong>自建技能库</strong> —— 起草、提交、审核、发布全生命周期留痕，版本与文件清单可查。",
      "aud.org.i2": "<strong>官方技能市场</strong> —— 平台策展的技能按投放范围开放给机构，管理员一键启用或关闭。",
      "aud.org.i3": "<strong>成员与权限</strong> —— 管理员、审核员、成员分权；通过邀请链接或机构码加入，邀请链接 7 天内有效。",
      "aud.org.i4": "<strong>订阅与审计</strong> —— 席位按人头计算，订阅状态可控；关键操作写入只增审计流水。",
      "aud.org.link": "申请机构开通",
      "aud.author.tag": "面向技能作者",
      "aud.author.title": "把经验封装成技能",
      "aud.author.i1": "<strong>一份 SKILL.md</strong> —— name 与 description 必填，triggers、category、version 按需填写。",
      "aud.author.i2": "<strong>自动读取与提示</strong> —— 选包后自动解析清单并填入表单；外层文件夹与打包噪音自动处理，其余问题提示给审核员确认。",
      "aud.author.i3": "<strong>审核意见直达</strong> —— 驳回带备注，修改后重新上传即覆盖当前版本、再次进入队列。",
      "aud.author.i4": "<strong>版本严格递增</strong> —— 已发布版本发新版，版本号必须高于线上版本；发布内容为当前版本快照。",
      "aud.author.link": "阅读提交指南",

      "pkg.eyebrow": "包形态",
      "pkg.title": "技能、插件，一个商店。",
      "pkg.desc": "除了技能包，商店也接收 DSH 插件与 QBuilder 扩展，统一登记、审核与分发。",
      "pkg.1name": "技能",
      "pkg.1desc": "以 SKILL.md 为核心的 zip 包，frontmatter 至少包含名称与简介，可附带参考文件与辅助脚本。单包不超过 50MB，解压后不超过 500MB。",
      "pkg.2name": "DSH 插件",
      "pkg.2desc": "以 .tgz 或 .zip 提交：package.json 声明 dsh.bundle 的组合包，或根目录 plugin.json（Agent Plugins 1.0）；包内可带 skills/ 子技能与 MCP 服务。",
      "pkg.3name": "QBuilder 扩展",
      "pkg.3desc": "根目录含 extension.json 的 .zip 包，声明能力、权限、资源与可选 sidecar；上传时校验字段、资源路径与清单一致性。",

      "cta.eyebrow": "开始使用",
      "cta.title": "把下一项技能，放进商店。",
      "cta.desc": "机构开通、登录与桌面端下载入口将在这里接入。先读一遍提交规范，准备好你的第一个技能包。",
      "cta.primary": "申请机构开通",
      "cta.secondary": "阅读提交指南",

      "footer.about": "面向机构的多租户智能体技能平台。自建提交、审核发布、官方策展、桌面端安装。",
      "footer.colSite": "站点",
      "footer.colEntry": "入口",
      "footer.linkLogin": "登录",
      "footer.linkDesktop": "获取 AI+Dev Desktop",
      "footer.rights": "© 2026 QUSEIT 优趣天下",

      "docs.eyebrow": "提交指南",
      "docs.title": "把一项技能交给 QUSEIT 技能商店。",
      "docs.lead": "从准备 SKILL.md 到通过审核、发布与投放，这一页说明每一步的规则与常见问题。",
      "docs.tocTitle": "本页目录",
      "docs.backHome": "← 返回首页",
      "docs.s1": "开始之前",
      "docs.s2": "准备技能包",
      "docs.s3": "填写元数据",
      "docs.s4": "提交与审核",
      "docs.s5": "版本与投放",
      "docs.s6": "常见问题",

      "docs.s1.p1": "技能与插件都在管理后台的「提交」入口上传，上传后进入所在机构的审核队列。审核由机构管理员或独立审核员完成——提交人不能审核自己提交的技能。",
      "docs.s1.k1t": "技能包",
      "docs.s1.k1d": ".zip，单包不超过 50MB，解压后不超过 500MB。",
      "docs.s1.k2t": "清单文件",
      "docs.s1.k2d": "技能包顶层需含 SKILL.md；插件包需含 package.json（声明 dsh.bundle）或 plugin.json / extension.json。",
      "docs.s1.k3t": "提交前可改",
      "docs.s1.k3d": "表单自动读取清单，提交前可修改名称、分类、触发词；提交后以表单内容为准，包本身不被改写。",
      "docs.s1.calloutLabel": "提示",
      "docs.s1.callout": "机构成员可以从 AI+Dev Desktop 或管理后台提交技能。审核通过后，技能进入本机构技能库；管理员启用后，成员即可在桌面端安装。",

      "docs.s2.p1": "一个技能包就是一份 SKILL.md 及其配套文件。直接压缩 SKILL.md 所在目录，或连同外层文件夹一起压缩都可以——服务端会自动剥离外层目录，并丢弃 __MACOSX、.DS_Store 等打包噪音。",
      "docs.s2.treeLabel": "目录结构",
      "docs.s2.h3": "SKILL.md 示例",
      "docs.s2.yaml": "---\nname: 招投标要点提取\ndescription: 从招标文件中提取关键条款、时间节点与响应要求。\ntriggers: [招投标, 投标, 标书]\ncategory: office\nversion: 1.0.0\nauthor: 张三\ntags: [招投标, 摘要]\n---\n\n正文：用 Markdown 写清适用场景、步骤与输出格式。",
      "docs.s2.p2": "SKILL.md 由 YAML frontmatter 与随后的 Markdown 正文组成。name 与 description 必填且必须可读；frontmatter 的语法问题会以提示列出，交审核员确认。",
      "docs.s2.calloutLabel": "打包建议",
      "docs.s2.callout": "只有损坏的压缩包、剥离外层目录后仍缺 SKILL.md、或读不出 name 与 description 才会被直接拦截。可执行文件、符号链接、大小写路径冲突等其余问题以提示形式交审核员确认。",

      "docs.s3.p1": "提交技能时，表单会读取 SKILL.md 的 frontmatter 并填入对应字段。下表是各字段的规则。",
      "docs.s3.thField": "字段",
      "docs.s3.thReq": "必填",
      "docs.s3.thNote": "说明",
      "docs.s3.reqYes": "必填",
      "docs.s3.reqNo": "可选",
      "docs.s3.r1n": "技能名称，非空字符串。",
      "docs.s3.r2n": "一句话说明技能用途，非空字符串。",
      "docs.s3.r3n": "触发词数组，用于检索与展示；缺失或为空不影响使用。",
      "docs.s3.r4n": "分类 key，内置 legal / finance / education / office / general；缺失时归入「未分类」。",
      "docs.s3.r5n": "版本号，缺省 0.0.0；已发布后发新版必须严格高于线上版本。",
      "docs.s3.r6n": "作者署名，缺省为当前账号姓名。",
      "docs.s3.r7n": "标签数组，用于说明与检索展示。",
      "docs.s3.p2": "提交页还会要求一个技能标识（slug）：由名称自动生成，可修改，创建后不可更改。",
      "docs.s3.p3": "可选上传 Logo（PNG / JPEG / WebP，最大 512KB）。表单里修改的内容以提交时为准，技能包本身不会被改写。",
      "docs.s3.calloutLabel": "分类",
      "docs.s3.callout": "内置分类为法务、财务、教育、办公、通用。机构管理员可以在后台新增、改名或删除自定义分类；删除分类不会删除技能，只会把它们显示为「未分类」。",

      "docs.s4.p1": "在机构管理后台打开「提交技能」（插件走「提交插件」），按以下步骤完成一次提交。",
      "docs.s4.step1": "<strong>选择技能包。</strong>选择 .zip 后，页面读取 SKILL.md、计算本地 sha256，并把名称、简介、分类、触发词填入表单。",
      "docs.s4.step2": "<strong>上传与校验。</strong>文件分三步直传对象存储（申请上传 → 上传 → 确认），服务端比对 sha256 并检查包结构；校验和与本地不一致会被拒绝。",
      "docs.s4.step3": "<strong>补充信息并提交审核。</strong>确认名称、分类、触发词、作者与单位。提交后技能进入审核队列，状态显示为待审核。",
      "docs.s4.step4": "<strong>查看审核结果。</strong>通过即发布到机构技能库；被驳回时在提交页展示审核意见，修改技能包后重新上传，覆盖当前草稿版本并再次入队。",
      "docs.s4.calloutLabel": "审核规则",
      "docs.s4.callout": "提交人不能审核自己的技能；驳回必须填写审核意见。审核通过后，技能出现在本机构技能库，成员可在 AI+Dev Desktop 中安装使用。",

      "docs.s5.p1": "技能的版本由 SKILL.md 的 version 决定（缺省 0.0.0）。草稿阶段和驳回后的重传都会覆盖当前版本；一旦发布，后续提交的新版本号必须严格高于当前线上版本，例如 1.0.0 → 1.0.1 或 1.1.0。",
      "docs.s5.h3a": "发布到官方技能库",
      "docs.s5.p2": "被平台授权的机构可由机构管理员把已发布技能发布到官方技能库，并勾选投放范围：企业、教育、开发者。发布的是当前已发布版本的一份快照——之后本机构的改动不会自动同步，需要重新发布更新快照。",
      "docs.s5.p3": "投放范围决定哪些机构能在技能市场看到该技能：机构的可见范围与技能的投放范围取交集。撤回由平台管理员操作，撤回后技能立即从各机构技能市场消失，已安装的成员不受影响。",
      "docs.s5.h3b": "机构启用",
      "docs.s5.p4": "机构管理员在「技能市场」启用官方技能后，本机构成员即可在 AI+Dev Desktop 安装；关闭启用只阻止新安装，已安装的成员仍可继续使用。安装时由桌面端校验版本包的 sha256。",
      "docs.s5.calloutLabel": "版本规则",
      "docs.s5.callout": "版本号建议使用三段式 semver（如 1.2.0）。格式不合法时会按 0.0.0 处理并给出提示，因此不要依赖非法版本号区分发布。",

      "docs.s6.q1": "压缩包需要套一层文件夹吗？",
      "docs.s6.a1": "不需要刻意处理。顶层直接放 SKILL.md，或连同外层文件夹一起压缩都可以，服务端会自动剥离外层目录。",
      "docs.s6.q2": "可以附带参考文件和辅助脚本吗？",
      "docs.s6.a2": "可以。包内可以带参考文档、模板或脚本；含可执行 / 二进制文件时系统只做提示并交审核员确认，不会直接拦截。但损坏的压缩包、缺少 SKILL.md，以及读不出 name 或 description 会被直接拒绝。",
      "docs.s6.q3": "triggers 是必填的吗？",
      "docs.s6.a3": "不是。triggers 缺失或为空不影响技能使用；它主要用于平台侧检索与展示，格式不合规的部分会被忽略或提示。",
      "docs.s6.q4": "提交后被驳回了怎么办？",
      "docs.s6.a4": "在提交页查看审核意见，按意见修改技能包，重新上传并提交。重传会覆盖当前草稿版本并再次进入审核队列。",
      "docs.s6.q5": "已发布的技能可以直接覆盖更新吗？",
      "docs.s6.a5": "不可以。已发布后，新版本号必须严格高于线上版本；草稿和驳回后的版本可以直接重传覆盖。",
      "docs.s6.q6": "谁可以审核我的技能？",
      "docs.s6.a6": "机构管理员或具备审核员角色的成员。提交人不能审核自己提交的技能。",
      "docs.s6.q7": "技能和插件有什么区别？",
      "docs.s6.a7": "技能是单一的 SKILL.md 包；插件是组合包（DSH 插件或 QBuilder 扩展），可以包含多个技能与 MCP 服务，通过桌面端安装并在 DSH 宿主中加载。",
      "docs.cta.title": "准备好了？",
      "docs.cta.desc": "在提交页上传技能包，系统会自动读取 SKILL.md 并引导你完成填写。",
      "docs.cta.btn": "申请机构开通"
    },

    "zh-TW": {
      "meta.home.title": "QUSEIT 技能商店 · 機構智慧體技能平台",
      "meta.home.desc": "QUSEIT 技能商店是面向機構的多租戶智慧體技能平台：自建技能提交、審核、發布，官方技能按範圍投放，管理員一鍵啟用，成員在 AI+Dev Desktop 裡安裝使用。",
      "meta.docs.title": "提交技能指南 · QUSEIT 技能商店",
      "meta.docs.desc": "從準備 SKILL.md 技能包到通過審核、發布與投放，說明每一步的規則與常見問題。",

      "brand.name": "QUSEIT 技能商店",
      "nav.capabilities": "平台能力",
      "nav.flow": "工作流",
      "nav.audiences": "適用角色",
      "nav.packages": "套件形態",
      "nav.guide": "提交指南",
      "common.requestAccess": "申請開通",
      "common.openMenu": "開啟選單",
      "common.closeMenu": "關閉選單",
      "common.copy": "複製",
      "common.copied": "已複製",

      "hero.eyebrow": "QUSEIT 技能商店 · 智慧體技能平台",
      "hero.title": "讓機構的智慧體技能，被審核、被分發、被用起來。",
      "hero.lead": "QUSEIT 技能商店是面向機構的多租戶智慧體技能平台：自建技能提交、審核、發布，官方技能按範圍投放，管理員一鍵啟用，成員在 AI+Dev Desktop 裡安裝使用。",
      "hero.ctaPrimary": "申請機構開通",
      "hero.ctaSecondary": "閱讀提交指南",
      "hero.note1": "多租戶隔離",
      "hero.note2": "審核發布",
      "hero.note3": "桌面端安裝校驗",

      "mock.title": "機構技能市場",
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
      "mock.s2meta": "官方策展 · 法務",
      "mock.s2state": "已啟用",
      "mock.g3": "財",
      "mock.s3name": "月度經營分析簡報",
      "mock.s3meta": "官方策展 · 財務",
      "mock.s3state": "可啟用",
      "mock.g4": "通",
      "mock.s4name": "油井生產動態分析",
      "mock.s4meta": "自建 · 通用 · 審核中",
      "mock.s4state": "審核中",
      "mock.caption": "介面示意，欄位以實際產品為準。",
      "mock.queueTag": "待審佇列",
      "mock.queueName": "招投標要點擷取",
      "mock.approve": "通過",
      "mock.reject": "駁回",

      "facts.1t": "多租戶隔離",
      "facts.1d": "租戶上下文疊加資料庫資料列級安全，機構之間的資料互不可見。",
      "facts.2t": "角色分權",
      "facts.2d": "機構管理員、審核員、成員各司其職，選單與操作按角色收斂。",
      "facts.3t": "審核與留痕",
      "facts.3d": "不能審核自己提交的技能；駁回必須寫明意見；關鍵操作寫入只增審計流水。",
      "facts.4t": "完整性校驗",
      "facts.4d": "上傳時比對 sha256，桌面端安裝時再校驗一次版本包。",

      "flow.eyebrow": "工作流",
      "flow.title": "四個環節，一條鏈路。",
      "flow.desc": "從作者打包到成員在桌面端用上，技能始終走同一條提交、審核與分發路徑。",
      "flow.1t": "提交技能包",
      "flow.1d": "打包 .zip（頂層放 SKILL.md，或直接壓縮整個目錄）。提交頁自動讀取 frontmatter 並計算檔案 sha256。",
      "flow.1m": ".zip · SKILL.md · sha256",
      "flow.2t": "審核把關",
      "flow.2d": "進入審核佇列，審核員通過或駁回。駁回必須寫明審核意見，作者修改後重新上傳，覆蓋目前版本再次入隊。",
      "flow.2m": "審核佇列 · 自審攔截",
      "flow.3t": "發布與投放",
      "flow.3d": "審核通過即發布到機構技能庫。被授權的機構可把已發布技能報到官方技能庫，並按企業、教育、開發者選擇投放範圍。",
      "flow.3m": "官方技能庫 · 投放範圍",
      "flow.4t": "啟用與安裝",
      "flow.4d": "機構管理員在技能市場裡啟用官方技能；成員用同一機構帳號登入 AI+Dev Desktop，即可安裝並離線使用已啟用的技能。",
      "flow.4m": "AI+Dev Desktop · 啟用即用",
      "flow.more": "查看完整提交規範",

      "aud.eyebrow": "適用角色",
      "aud.title": "一邊是治理，一邊是創造。",
      "aud.desc": "機構需要可控的技能資產，作者希望經驗被重複使用。QUSEIT 技能商店把兩邊接在同一條審核鏈路上。",
      "aud.org.tag": "面向機構",
      "aud.org.title": "把技能資產管起來",
      "aud.org.i1": "<strong>自建技能庫</strong> —— 起草、提交、審核、發布全生命週期留痕，版本與檔案清單可查。",
      "aud.org.i2": "<strong>官方技能市場</strong> —— 平台策展的技能按投放範圍開放給機構，管理員一鍵啟用或關閉。",
      "aud.org.i3": "<strong>成員與權限</strong> —— 管理員、審核員、成員分權；透過邀請連結或機構碼加入，邀請連結 7 天內有效。",
      "aud.org.i4": "<strong>訂閱與審計</strong> —— 席次按人頭計算，訂閱狀態可控；關鍵操作寫入只增審計流水。",
      "aud.org.link": "申請機構開通",
      "aud.author.tag": "面向技能作者",
      "aud.author.title": "把經驗封裝成技能",
      "aud.author.i1": "<strong>一份 SKILL.md</strong> —— name 與 description 必填，triggers、category、version 按需填寫。",
      "aud.author.i2": "<strong>自動讀取與提示</strong> —— 選包後自動解析清單並填入表單；外層資料夾與打包噪音自動處理，其餘問題提示給審核員確認。",
      "aud.author.i3": "<strong>審核意見直達</strong> —— 駁回帶備註，修改後重新上傳即覆蓋目前版本、再次進入佇列。",
      "aud.author.i4": "<strong>版本嚴格遞增</strong> —— 已發布版本發新版，版本號必須高於線上版本；發布內容為目前版本快照。",
      "aud.author.link": "閱讀提交指南",

      "pkg.eyebrow": "套件形態",
      "pkg.title": "技能、外掛，一個商店。",
      "pkg.desc": "除了技能包，商店也接收 DSH 外掛與 QBuilder 擴充，統一登記、審核與分發。",
      "pkg.1name": "技能",
      "pkg.1desc": "以 SKILL.md 為核心的 zip 包，frontmatter 至少包含名稱與簡介，可附帶參考檔案與輔助腳本。單包不超過 50MB，解壓後不超過 500MB。",
      "pkg.2name": "DSH 外掛",
      "pkg.2desc": "以 .tgz 或 .zip 提交：package.json 宣告 dsh.bundle 的組合包，或根目錄 plugin.json（Agent Plugins 1.0）；包內可帶 skills/ 子技能與 MCP 服務。",
      "pkg.3name": "QBuilder 擴充",
      "pkg.3desc": "根目錄含 extension.json 的 .zip 包，宣告能力、權限、資源與可選 sidecar；上傳時校驗欄位、資源路徑與清單一致性。",

      "cta.eyebrow": "開始使用",
      "cta.title": "把下一項技能，放進商店。",
      "cta.desc": "機構開通、登入與桌面端下載入口將在這裡接入。先讀一遍提交規範，準備好你的第一個技能包。",
      "cta.primary": "申請機構開通",
      "cta.secondary": "閱讀提交指南",

      "footer.about": "面向機構的多租戶智慧體技能平台。自建提交、審核發布、官方策展、桌面端安裝。",
      "footer.colSite": "站點",
      "footer.colEntry": "入口",
      "footer.linkLogin": "登入",
      "footer.linkDesktop": "取得 AI+Dev Desktop",
      "footer.rights": "© 2026 QUSEIT 優趣天下",

      "docs.eyebrow": "提交指南",
      "docs.title": "把一項技能交給 QUSEIT 技能商店。",
      "docs.lead": "從準備 SKILL.md 到通過審核、發布與投放，這一頁說明每一步的規則與常見問題。",
      "docs.tocTitle": "本頁目錄",
      "docs.backHome": "← 返回首頁",
      "docs.s1": "開始之前",
      "docs.s2": "準備技能包",
      "docs.s3": "填寫中繼資料",
      "docs.s4": "提交與審核",
      "docs.s5": "版本與投放",
      "docs.s6": "常見問題",

      "docs.s1.p1": "技能與外掛都在管理後台的「提交」入口上傳，上傳後進入所在機構的審核佇列。審核由機構管理員或獨立審核員完成——提交人不能審核自己提交的技能。",
      "docs.s1.k1t": "技能包",
      "docs.s1.k1d": ".zip，單包不超過 50MB，解壓後不超過 500MB。",
      "docs.s1.k2t": "清單檔案",
      "docs.s1.k2d": "技能包頂層需含 SKILL.md；外掛包需含 package.json（宣告 dsh.bundle）或 plugin.json / extension.json。",
      "docs.s1.k3t": "提交前可改",
      "docs.s1.k3d": "表單自動讀取清單，提交前可修改名稱、分類、觸發詞；提交後以表單內容為準，包本身不被改寫。",
      "docs.s1.calloutLabel": "提示",
      "docs.s1.callout": "機構成員可以從 AI+Dev Desktop 或管理後台提交技能。審核通過後，技能進入本機構技能庫；管理員啟用後，成員即可在桌面端安裝。",

      "docs.s2.p1": "一個技能包就是一份 SKILL.md 及其配套檔案。直接壓縮 SKILL.md 所在目錄，或連同外層資料夾一起壓縮都可以——伺服端會自動剝除外層目錄，並丟棄 __MACOSX、.DS_Store 等打包噪音。",
      "docs.s2.treeLabel": "目錄結構",
      "docs.s2.h3": "SKILL.md 範例",
      "docs.s2.yaml": "---\nname: 招投標要點擷取\ndescription: 從招標文件中擷取關鍵條款、時間節點與回應要求。\ntriggers: [招投標, 投標, 標書]\ncategory: office\nversion: 1.0.0\nauthor: 張三\ntags: [招投標, 摘要]\n---\n\n正文：用 Markdown 寫清適用場景、步驟與輸出格式。",
      "docs.s2.p2": "SKILL.md 由 YAML frontmatter 與隨後的 Markdown 正文組成。name 與 description 必填且必須可讀；frontmatter 的語法問題會以提示列出，交審核員確認。",
      "docs.s2.calloutLabel": "打包建議",
      "docs.s2.callout": "只有損壞的壓縮檔、剝除外層目錄後仍缺 SKILL.md、或讀不出 name 與 description 才會被直接攔截。可執行檔、符號連結、大小寫路徑衝突等其餘問題以提示形式交審核員確認。",

      "docs.s3.p1": "提交技能時，表單會讀取 SKILL.md 的 frontmatter 並填入對應欄位。下表是各欄位的規則。",
      "docs.s3.thField": "欄位",
      "docs.s3.thReq": "必填",
      "docs.s3.thNote": "說明",
      "docs.s3.reqYes": "必填",
      "docs.s3.reqNo": "可選",
      "docs.s3.r1n": "技能名稱，非空字串。",
      "docs.s3.r2n": "一句話說明技能用途，非空字串。",
      "docs.s3.r3n": "觸發詞陣列，用於檢索與展示；缺失或為空不影響使用。",
      "docs.s3.r4n": "分類 key，內建 legal / finance / education / office / general；缺失時歸入「未分類」。",
      "docs.s3.r5n": "版本號，預設 0.0.0；已發布後發新版必須嚴格高於線上版本。",
      "docs.s3.r6n": "作者署名，預設為目前帳號姓名。",
      "docs.s3.r7n": "標籤陣列，用於說明與檢索展示。",
      "docs.s3.p2": "提交頁還會要求一個技能標識（slug）：由名稱自動產生，可修改，建立後不可更改。",
      "docs.s3.p3": "可選上傳 Logo（PNG / JPEG / WebP，最大 512KB）。表單裡修改的內容以提交時為準，技能包本身不會被改寫。",
      "docs.s3.calloutLabel": "分類",
      "docs.s3.callout": "內建分類為法務、財務、教育、辦公、通用。機構管理員可以在後台新增、改名或刪除自訂分類；刪除分類不會刪除技能，只會把它們顯示為「未分類」。",

      "docs.s4.p1": "在機構管理後台開啟「提交技能」（外掛走「提交外掛」），按以下步驟完成一次提交。",
      "docs.s4.step1": "<strong>選擇技能包。</strong>選擇 .zip 後，頁面讀取 SKILL.md、計算本地 sha256，並把名稱、簡介、分類、觸發詞填入表單。",
      "docs.s4.step2": "<strong>上傳與校驗。</strong>檔案分三步直傳物件儲存（申請上傳 → 上傳 → 確認），伺服端比對 sha256 並檢查包結構；校驗和與本地不一致會被拒絕。",
      "docs.s4.step3": "<strong>補充資訊並提交審核。</strong>確認名稱、分類、觸發詞、作者與單位。提交後技能進入審核佇列，狀態顯示為待審核。",
      "docs.s4.step4": "<strong>查看審核結果。</strong>通過即發布到機構技能庫；被駁回時在提交頁顯示審核意見，修改技能包後重新上傳，覆蓋目前草稿版本並再次入隊。",
      "docs.s4.calloutLabel": "審核規則",
      "docs.s4.callout": "提交人不能審核自己的技能；駁回必須填寫審核意見。審核通過後，技能出現在本機構技能庫，成員可在 AI+Dev Desktop 中安裝使用。",

      "docs.s5.p1": "技能的版本由 SKILL.md 的 version 決定（預設 0.0.0）。草稿階段和駁回後的重傳都會覆蓋目前版本；一旦發布，後續提交的新版本號必須嚴格高於目前線上版本，例如 1.0.0 → 1.0.1 或 1.1.0。",
      "docs.s5.h3a": "發布到官方技能庫",
      "docs.s5.p2": "被平台授權的機構可由機構管理員把已發布技能發布到官方技能庫，並勾選投放範圍：企業、教育、開發者。發布的是目前已發布版本的一份快照——之後本機構的改動不會自動同步，需要重新發布更新快照。",
      "docs.s5.p3": "投放範圍決定哪些機構能在技能市場看到該技能：機構的可見範圍與技能的投放範圍取交集。撤回由平台管理員操作，撤回後技能立即從各機構技能市場消失，已安裝的成員不受影響。",
      "docs.s5.h3b": "機構啟用",
      "docs.s5.p4": "機構管理員在「技能市場」啟用官方技能後，本機構成員即可在 AI+Dev Desktop 安裝；關閉啟用只阻止新安裝，已安裝的成員仍可繼續使用。安裝時由桌面端校驗版本包的 sha256。",
      "docs.s5.calloutLabel": "版本規則",
      "docs.s5.callout": "版本號建議使用三段式 semver（如 1.2.0）。格式不合法時會按 0.0.0 處理並給出提示，因此不要依賴非法版本號區分發布。",

      "docs.s6.q1": "壓縮檔需要多包一層資料夾嗎？",
      "docs.s6.a1": "不需要刻意處理。頂層直接放 SKILL.md，或連同外層資料夾一起壓縮都可以，伺服端會自動剝除外層目錄。",
      "docs.s6.q2": "可以附帶參考檔案和輔助腳本嗎？",
      "docs.s6.a2": "可以。包內可以帶參考文件、範本或腳本；含可執行 / 二進位檔案時系統只做提示並交審核員確認，不會直接攔截。但損壞的壓縮檔、缺少 SKILL.md，以及讀不出 name 或 description 會被直接拒絕。",
      "docs.s6.q3": "triggers 是必填的嗎？",
      "docs.s6.a3": "不是。triggers 缺失或為空不影響技能使用；它主要用於平台側檢索與展示，格式不合規的部分會被忽略或提示。",
      "docs.s6.q4": "提交後被駁回了怎麼辦？",
      "docs.s6.a4": "在提交頁查看審核意見，按意見修改技能包，重新上傳並提交。重傳會覆蓋目前草稿版本並再次進入審核佇列。",
      "docs.s6.q5": "已發布的技能可以直接覆蓋更新嗎？",
      "docs.s6.a5": "不可以。已發布後，新版本號必須嚴格高於線上版本；草稿和駁回後的版本可以直接重傳覆蓋。",
      "docs.s6.q6": "誰可以審核我的技能？",
      "docs.s6.a6": "機構管理員或具備審核員角色的成員。提交人不能審核自己提交的技能。",
      "docs.s6.q7": "技能和外掛有什麼區別？",
      "docs.s6.a7": "技能是單一的 SKILL.md 包；外掛是組合包（DSH 外掛或 QBuilder 擴充），可以包含多個技能與 MCP 服務，透過桌面端安裝並在 DSH 宿主中載入。",
      "docs.cta.title": "準備好了？",
      "docs.cta.desc": "在提交頁上傳技能包，系統會自動讀取 SKILL.md 並引導你完成填寫。",
      "docs.cta.btn": "申請機構開通"
    },

    "en": {
      "meta.home.title": "QUSEIT Skill Store · Agent skills for organizations",
      "meta.home.desc": "QUSEIT Skill Store is a multi-tenant agent skill platform for organizations: submit, review and publish your own skills, distribute curated skills by scope, and install them in AI+Dev Desktop.",
      "meta.docs.title": "Submission guide · QUSEIT Skill Store",
      "meta.docs.desc": "Rules and common questions for every step — from preparing a SKILL.md package to review, release and distribution.",

      "brand.name": "QUSEIT Skill Store",
      "nav.capabilities": "Capabilities",
      "nav.flow": "Workflow",
      "nav.audiences": "Who it's for",
      "nav.packages": "Package types",
      "nav.guide": "Submission guide",
      "common.requestAccess": "Request access",
      "common.openMenu": "Open menu",
      "common.closeMenu": "Close menu",
      "common.copy": "Copy",
      "common.copied": "Copied",

      "hero.eyebrow": "QUSEIT Skill Store · Agent skill platform",
      "hero.title": "Agent skills — reviewed, distributed, put to work.",
      "hero.lead": "QUSEIT Skill Store is a multi-tenant skill platform for organizations. Teams submit, review and publish their own skills; curated skills are distributed by scope; admins enable them in one click and members install them in AI+Dev Desktop.",
      "hero.ctaPrimary": "Request organization access",
      "hero.ctaSecondary": "Read the submission guide",
      "hero.note1": "Multi-tenant isolation",
      "hero.note2": "Review & publish",
      "hero.note3": "Install-time verification",

      "mock.title": "Organization skill catalog",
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
      "mock.s2meta": "Curated · Legal",
      "mock.s2state": "Enabled",
      "mock.g3": "F",
      "mock.s3name": "Monthly ops briefing",
      "mock.s3meta": "Curated · Finance",
      "mock.s3state": "Available",
      "mock.g4": "G",
      "mock.s4name": "Well performance analysis",
      "mock.s4meta": "Internal · General · In review",
      "mock.s4state": "In review",
      "mock.caption": "Illustrative UI; fields reflect the shipped product.",
      "mock.queueTag": "Review queue",
      "mock.queueName": "Tender highlight extractor",
      "mock.approve": "Approve",
      "mock.reject": "Reject",

      "facts.1t": "Multi-tenant isolation",
      "facts.1d": "Tenant context plus row-level security in the database keeps each organization's data separate.",
      "facts.2t": "Role-based access",
      "facts.2d": "Admins, reviewers and members each see only the menus and actions their role allows.",
      "facts.3t": "Review with an audit trail",
      "facts.3d": "No self-review; rejections require a note; key actions go into an append-only audit log.",
      "facts.4t": "Integrity checks",
      "facts.4d": "Uploads are verified by SHA-256, and the desktop client verifies the package again at install time.",

      "flow.eyebrow": "Workflow",
      "flow.title": "Four steps, one chain.",
      "flow.desc": "From packaging to the desktop, every skill follows one path: submit, review, distribute, install.",
      "flow.1t": "Package a skill",
      "flow.1d": "Zip the skill with SKILL.md at the top level (or zip the whole folder). The submit page reads the frontmatter and hashes the archive.",
      "flow.1m": ".zip · SKILL.md · sha256",
      "flow.2t": "Human review",
      "flow.2d": "The skill enters the review queue. Reviewers approve, or reject with a required note; authors revise and re-upload to replace the current version and re-enter the queue.",
      "flow.2m": "Review queue · No self-review",
      "flow.3t": "Publish & distribute",
      "flow.3d": "Approved skills enter the organization library. Authorized organizations can publish a released snapshot to the official catalog and choose its scope: Enterprise, Education or Developer.",
      "flow.3m": "Official catalog · Scope tags",
      "flow.4t": "Enable & install",
      "flow.4d": "Org admins enable curated skills in the catalog. Members sign in to AI+Dev Desktop with the same organization account, install enabled skills and use them offline.",
      "flow.4m": "AI+Dev Desktop · Ready once enabled",
      "flow.more": "Read the full submission rules",

      "aud.eyebrow": "Who it's for",
      "aud.title": "Governance on one side, craft on the other.",
      "aud.desc": "Organizations need governable skill assets; authors want their know-how reused. QUSEIT Skill Store connects both through one review pipeline.",
      "aud.org.tag": "For organizations",
      "aud.org.title": "Put skill assets under control",
      "aud.org.i1": "<strong>Your own skill library</strong> — trace the full lifecycle of draft, submission, review and release, with version history and file manifests.",
      "aud.org.i2": "<strong>Official catalog</strong> — curated skills open to your organization by scope; admins enable or turn them off in one click.",
      "aud.org.i3": "<strong>Members & permissions</strong> — separate admin, reviewer and member roles; join by invite link or org code, with invite links valid for 7 days.",
      "aud.org.i4": "<strong>Subscription & audit</strong> — seats counted per active member, subscription status under control; key actions go to an append-only audit log.",
      "aud.org.link": "Request organization access",
      "aud.author.tag": "For skill authors",
      "aud.author.title": "Package expertise as a skill",
      "aud.author.i1": "<strong>One SKILL.md</strong> — name and description are required; triggers, category and version are optional.",
      "aud.author.i2": "<strong>Read automatically, flagged clearly</strong> — selecting a zip parses the manifest and fills the form; wrapper folders and packaging noise are cleaned up automatically, and other findings are flagged for the reviewer.",
      "aud.author.i3": "<strong>Feedback that reaches you</strong> — rejections carry a note; re-upload after revising to replace the current draft and re-enter the queue.",
      "aud.author.i4": "<strong>Strictly increasing versions</strong> — a new release after publishing must exceed the live version; publishing sends a snapshot of the current version.",
      "aud.author.link": "Read the submission guide",

      "pkg.eyebrow": "Package types",
      "pkg.title": "Skills and plugins, one store.",
      "pkg.desc": "Besides skill packages, the store also accepts DSH plugins and QBuilder extensions — registered, reviewed and distributed in one place.",
      "pkg.1name": "Skill",
      "pkg.1desc": "A zip built around SKILL.md. The frontmatter includes at least a name and description, and the package may carry reference files and helper scripts. Up to 50 MB per package and 500 MB unpacked.",
      "pkg.2name": "DSH plugin",
      "pkg.2desc": "Submitted as .tgz or .zip: either a bundle whose package.json declares dsh.bundle, or a root-level plugin.json (Agent Plugins 1.0). It may include sub-skills under skills/ and MCP servers.",
      "pkg.3name": "QBuilder extension",
      "pkg.3desc": "A .zip with extension.json at the root, declaring capabilities, permissions, assets and an optional sidecar. Uploads validate fields, asset paths and manifest consistency.",

      "cta.eyebrow": "Get started",
      "cta.title": "Put your next skill on the shelf.",
      "cta.desc": "The entry points for organization access, sign-in and desktop downloads will be connected here. Start with the submission rules and get your first package ready.",
      "cta.primary": "Request organization access",
      "cta.secondary": "Read the submission guide",

      "footer.about": "A multi-tenant agent skill platform for organizations: submit, review, publish, curate and install.",
      "footer.colSite": "Site",
      "footer.colEntry": "Access",
      "footer.linkLogin": "Sign in",
      "footer.linkDesktop": "Get AI+Dev Desktop",
      "footer.rights": "© 2026 QUSEIT",

      "docs.eyebrow": "Submission guide",
      "docs.title": "Hand a skill to QUSEIT Skill Store.",
      "docs.lead": "Rules and common questions for every step — from preparing SKILL.md to passing review, release and distribution.",
      "docs.tocTitle": "On this page",
      "docs.backHome": "← Back to home",
      "docs.s1": "Before you start",
      "docs.s2": "Prepare the package",
      "docs.s3": "Metadata fields",
      "docs.s4": "Submit and review",
      "docs.s5": "Versions and distribution",
      "docs.s6": "FAQ",

      "docs.s1.p1": "Skills and plugins are uploaded from the “Submit” entry in the console and enter your organization's review queue. Reviews are handled by an organization admin or a dedicated reviewer — you cannot review your own submission.",
      "docs.s1.k1t": "Skill package",
      "docs.s1.k1d": ".zip, up to 50 MB per package and 500 MB unpacked.",
      "docs.s1.k2t": "Manifest",
      "docs.s1.k2d": "Skill packages need SKILL.md at the top level; plugin packages need package.json (declaring dsh.bundle) or plugin.json / extension.json.",
      "docs.s1.k3t": "Editable before submit",
      "docs.s1.k3d": "The form reads the manifest automatically. You can adjust name, category and triggers before submitting; afterwards the form values win and the package itself is not rewritten.",
      "docs.s1.calloutLabel": "Note",
      "docs.s1.callout": "Members can submit skills from AI+Dev Desktop or the console. Once approved, a skill enters your organization's library; once an admin enables it, members can install it in the desktop app.",

      "docs.s2.p1": "A skill package is a SKILL.md plus its supporting files. Zip the folder that holds SKILL.md, or zip the parent folder along with it — the server strips the wrapper folder and drops packaging noise such as __MACOSX and .DS_Store.",
      "docs.s2.treeLabel": "Directory layout",
      "docs.s2.h3": "SKILL.md example",
      "docs.s2.yaml": "---\nname: Tender highlight extractor\ndescription: Extracts key clauses, deadlines and response requirements from tender documents.\ntriggers: [tender, bid, RFP]\ncategory: office\nversion: 1.0.0\nauthor: Zhang San\ntags: [tender, summary]\n---\n\nBody: Markdown notes describing when to use the skill, its steps and output format.",
      "docs.s2.p2": "SKILL.md consists of YAML frontmatter followed by a Markdown body. name and description are required and must be readable; frontmatter syntax issues are listed as notices for the reviewer.",
      "docs.s2.calloutLabel": "Packaging tips",
      "docs.s2.callout": "Only a corrupt archive, a package still missing SKILL.md after wrapper stripping, or unreadable name / description values are hard-blocked. Executables, symlinks, case-insensitive path conflicts and similar findings are surfaced as notices for the reviewer to confirm.",

      "docs.s3.p1": "When submitting a skill, the form reads the SKILL.md frontmatter and fills in the fields below. The table lists the rules for each field.",
      "docs.s3.thField": "Field",
      "docs.s3.thReq": "Required",
      "docs.s3.thNote": "Notes",
      "docs.s3.reqYes": "Required",
      "docs.s3.reqNo": "Optional",
      "docs.s3.r1n": "Skill name, a non-empty string.",
      "docs.s3.r2n": "One sentence describing what the skill does, a non-empty string.",
      "docs.s3.r3n": "Array of trigger words for search and display; may be omitted or empty.",
      "docs.s3.r4n": "Category key; built-ins are legal / finance / education / office / general. Missing values fall into “Uncategorized”.",
      "docs.s3.r5n": "Version, defaults to 0.0.0; once published, a new release must exceed the live version.",
      "docs.s3.r6n": "Author credit, defaults to the current account's display name.",
      "docs.s3.r7n": "Array of tags for description and search display.",
      "docs.s3.p2": "The submit page also asks for a skill identifier (slug): generated from the name, editable, and locked once created.",
      "docs.s3.p3": "Optionally upload a logo (PNG / JPEG / WebP, up to 512 KB). Values edited in the form are what get submitted; the package itself is not rewritten.",
      "docs.s3.calloutLabel": "Categories",
      "docs.s3.callout": "Built-in categories are Legal, Finance, Education, Office and General. Organization admins can add, rename or remove custom categories in the console; deleting a category does not delete skills — they simply show as “Uncategorized”.",

      "docs.s4.p1": "Open “Submit skill” in the organization console (or “Submit plugin” for plugins) and follow these steps.",
      "docs.s4.step1": "<strong>Pick the package.</strong> After choosing a .zip, the page reads SKILL.md, computes a local SHA-256 and fills name, description, category and triggers into the form.",
      "docs.s4.step2": "<strong>Upload and verify.</strong> The file is uploaded directly to object storage in three steps (init → upload → commit). The server compares the SHA-256 and validates the package structure; a mismatch with the local checksum is rejected.",
      "docs.s4.step3": "<strong>Complete details and submit.</strong> Confirm name, category, triggers, author and unit. On submission the skill enters the review queue with a pending status.",
      "docs.s4.step4": "<strong>Check the review outcome.</strong> Approval publishes the skill to your organization library; if rejected, the reviewer's note appears on the submit page — revise the package and re-upload to replace the current draft and re-enter the queue.",
      "docs.s4.calloutLabel": "Review rules",
      "docs.s4.callout": "You cannot review a skill you submitted, and rejections must include a reviewer note. Once approved, the skill appears in your organization library and members can install it in AI+Dev Desktop.",

      "docs.s5.p1": "A skill's version comes from SKILL.md's version (default 0.0.0). Drafts and post-rejection re-uploads replace the current version; once published, any new submission must carry a version strictly higher than the live one — for example 1.0.0 → 1.0.1 or 1.1.0.",
      "docs.s5.h3a": "Publishing to the official catalog",
      "docs.s5.p2": "Authorized organizations can have an admin publish a released skill to the official catalog and select scope tags: Enterprise, Education, Developer. What gets published is a snapshot of the current released version — later changes in your organization do not sync automatically, so republish to refresh the snapshot.",
      "docs.s5.p3": "Scope decides which organizations see the skill in their catalog: the organization's visible tags and the skill's scope tags are intersected. Withdrawal is performed by a platform admin; once withdrawn the skill disappears from every organization's catalog immediately, while members who already installed it are unaffected.",
      "docs.s5.h3b": "Enabling in an organization",
      "docs.s5.p4": "After an org admin enables a catalog skill in the skill marketplace, members can install it in AI+Dev Desktop. Disabling only blocks new installs; members who already installed it can keep using it. At install time the desktop client verifies the package's SHA-256.",
      "docs.s5.calloutLabel": "Version rules",
      "docs.s5.callout": "Use three-part semver (e.g. 1.2.0). Invalid versions are treated as 0.0.0 with a notice, so never rely on an invalid version number to distinguish a release.",

      "docs.s6.q1": "Do I need a wrapper folder in the archive?",
      "docs.s6.a1": "No need to fuss over it. Put SKILL.md at the top level, or zip the parent folder as well — the server strips the wrapper folder automatically.",
      "docs.s6.q2": "Can I include reference files and helper scripts?",
      "docs.s6.a2": "Yes. The package may contain reference documents, templates or scripts. Executables or binaries produce a notice for the reviewer rather than a block. However, a corrupt archive, a missing SKILL.md, or unreadable name / description values are rejected outright.",
      "docs.s6.q3": "Is triggers required?",
      "docs.s6.a3": "No. Missing or empty triggers do not affect usage; they are mainly used for search and display on the platform. Malformed entries are ignored or reported as notices.",
      "docs.s6.q4": "What if my submission is rejected?",
      "docs.s6.a4": "Read the reviewer's note on the submit page, revise the package accordingly, then re-upload and resubmit. The re-upload replaces the current draft and re-enters the review queue.",
      "docs.s6.q5": "Can a published skill be overwritten directly?",
      "docs.s6.a5": "No. Once published, a new version must be strictly higher than the live version; drafts and rejected versions can be re-uploaded to replace in place.",
      "docs.s6.q6": "Who can review my skill?",
      "docs.s6.a6": "An organization admin or a member with the reviewer role. Submitters cannot review their own skills.",
      "docs.s6.q7": "What is the difference between a skill and a plugin?",
      "docs.s6.a7": "A skill is a single SKILL.md package. A plugin is a composite package (a DSH plugin or QBuilder extension) that may contain multiple skills and MCP servers; it is installed through the desktop client and loaded in the DSH host.",
      "docs.cta.title": "Ready to go?",
      "docs.cta.desc": "Upload your package on the submit page — the system reads SKILL.md automatically and guides you through the rest.",
      "docs.cta.btn": "Request organization access"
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

  /* ---------- 提交指南：目录高亮 ---------- */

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
