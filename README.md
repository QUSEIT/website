# quseit-cn-website

QUSEIT SKILLHUB 官网（静态站点，GitHub Pages 托管，绑定 `www.quseit.cn`）。

QUSEIT SKILLHUB（QUSEIT 技能商店）是**开源**的企业级智能体技能资产管理后端：一套部署服务一个团队或机构（单实例单机构），现已支持 DeepSeek Harness（通过 dsh-bundle-qbuilder 插件接入）。官网主线围绕开源项目展开，SaaS 托管版与私有定制版只在「获取与部署」区作为分支出现。

- 开源仓库：https://github.com/quseit-ai/skillhub
- 首屏主张：企业自主掌控的智能体技能商店（「自主掌控」高亮）

## 页面与文件

- `index.html` —— 首页：首屏、它能做什么（能力带）、工作流、智能体适配、开源与路线、获取与部署（开源版主卡片 + SaaS / 私有定制两张次卡片）
- `docs.html` —— 部署与提交指南，7 节：获取方式 / 开始之前 / 准备技能包 / 填写元数据 / 提交与审核 / 版本管理 / 常见问题
- `assets/styles.css` —— 设计令牌对齐 `D:\Workspace\qagent-manager\frontend\src\index.css`（米黄 + 金体系）
- `assets/site.js` —— 三语文案（`I18N` 对象：`zh-CN` / `zh-TW` / `en`）与全部交互：语言切换、移动端导航、目录高亮、复制代码、入场动效
- `assets/favicon.svg` —— 复制自 `qagent-manager/frontend/public/favicon.svg`
- `CNAME` → `www.quseit.cn`；`.nojekyll` 跳过 Jekyll 处理

## 本地预览

```bash
python -m http.server 8080
# 打开 http://localhost:8080/
```

也可以直接用浏览器打开 `index.html`。

## 链接

| 入口 | 地址 | 状态 |
|-|-|-|
| 获取与部署（顶栏、首屏、页脚） | `#get` / `index.html#get` | 站内锚点 |
| 开源仓库 | `https://github.com/quseit-ai/skillhub` | 真实链接（新窗口）；首页「获取与部署」主卡片、开源与路线「源代码」、页脚、指南页入口均指向它 |
| SaaS 注册机构 | `https://builder.quseit.cn/register-organization` | 真实链接（新窗口）；注册后获得专属机构域名，登录与成员注册在该域名下 |
| 私有定制联系 | `mailto:ceo@quseit.com` | 真实链接（`ceo@quseit.com`，沿用旧官网联系方式） |
| 部署与提交指南 | `docs.html` | 站内页面 |

## 定位与边界（改文案前先看）

- 文案口吻：中性、客观的说明口吻（不用“你/我们”，版本差异不用“与 SaaS 版一致”作参照）。
- 首屏标题：**企业自主掌控的智能体技能商店**，「自主掌控」用 `data-i18n-html` 里的 `<span class="hl">` 高亮（金字号 + 浅金底色）。
- 开源版 = **单实例单机构**模型；角色与审核发布流程与 SaaS 版一致（管理员 `ORG_ADMIN` / 审核员 `SKILL_REVIEWER` / 成员 `MEMBER`，自审拦截、驳回必填意见、已发布后版本严格递增、上传三步 + sha256 校验）。
- 开源版 **不包含**：SaaS 订阅管理流程、多机构流程（含平台级「官方技能库投放范围 / 平台管理员撤回」）。这三类内容不要写进开源版卖点；它们只出现在 SaaS 卡片的描述里。
- SaaS 版 / 私有定制版是「获取与部署」区的分支选项，不在首屏或能力区抢主线。
- 智能体：现已支持 DeepSeek Harness，通过 dsh-bundle-qbuilder 插件接入；不要杜撰其它智能体或上线时间。
- 不编造用户量、价格、客户 logo、部署命令或架构细节。部署命令、许可证以开源仓库 README 为准。

## 修改文案

文案集中在 `assets/site.js` 顶部的 `I18N` 对象里，按 `zh-CN` / `zh-TW` / `en` 三个字典平铺 key。HTML 里用 `data-i18n="key"`（纯文本）、`data-i18n-html="key"`（含 `<strong>` / `<a>` / `<span class="nb/hl">` 等标记）、`data-i18n-content="key"`（meta content）、`data-i18n-aria="key"`（aria-label）挂接。

新增 key 时三个字典都要补；改完跑一遍 key 对齐检查（提取两个 HTML 的 `data-i18n*` key 与三个字典逐项比对）。

## 内容依据

- 技能包与审核规则取自 `D:\Workspace\qagent-manager`：`docs/mvp-scope.md`（§8.5 frontmatter、50MB / 500MB 上限）、`docs/issues/T08-skills-upload-review.md`、`docs/issues/T11-submit-page.md`、`frontend/src/locales/*`（角色、提交流程、插件包规则、zh-TW 术语）。
- 开源定位、三版本边界与智能体适配信息来自产品方（2026-12 调整）。
