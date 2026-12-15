# quseit-cn-website

QUSEIT 技能商店官网（静态站点，GitHub Pages 托管，绑定 `www.quseit.cn`）。

- 首页：`index.html` —— 产品定位、平台能力、工作流、适用角色、包形态、CTA
- 提交指南：`docs.html` —— 从 SKILL.md 技能包到审核、发布与投放的规则说明
- 三语：简体中文（默认）/ 繁體中文 / English，切换状态存 `localStorage`
- 样式：`assets/styles.css`（设计令牌对齐 `D:\Workspace\qagent-manager\frontend\src\index.css` 的米黄 + 金体系）
- 脚本：`assets/site.js`（全部三语文案 + 语言切换、移动端导航、目录高亮、复制代码、入场动效）
- 品牌图标：`assets/favicon.svg`（复制自 `qagent-manager/frontend/public/favicon.svg`）
- 部署：`CNAME` → `www.quseit.cn`；`.nojekyll` 跳过 Jekyll 处理

## 本地预览

```bash
python -m http.server 8080
# 打开 http://localhost:8080/
```

也可以直接用浏览器打开 `index.html`。

## 上线前需要替换的占位链接

所有 CTA（申请开通 / 登录 / 获取 AI+Dev Desktop）目前为 `href="#"` 并带 `data-link` 标记，点击不会跳转。上线时在 `index.html` 与 `docs.html` 中把对应 `data-link` 的 `href` 换成真实地址即可：

| `data-link` | 位置 | 指向 |
|-|-|-|
| `apply` | 顶栏、首屏、机构面板、底部 CTA、指南页底部 CTA、页脚 | 机构开通 / 申请入口 |
| `login` | 页脚 | 登录页 |
| `desktop` | 页脚 | AI+Dev Desktop 下载页 |

## 修改文案

文案集中写在 `assets/site.js` 顶部的 `I18N` 对象里，按 `zh-CN` / `zh-TW` / `en` 三个字典平铺 key。HTML 里用 `data-i18n="key"`（纯文本）、`data-i18n-html="key"`（含 `<strong>` 等标记）、`data-i18n-content="key"`（meta content）、`data-i18n-aria="key"`（aria-label）挂接。

新增 key 时，三个字典都要补，否则非默认语言下会回退到 `zh-CN` 字典或保留 HTML 里的默认文本。

## 内容依据

页面中的能力、流程与规则描述均取自 `D:\Workspace\qagent-manager` 仓库（`docs/mvp-scope.md`、`docs/issues/T08`、`docs/issues/T11`、`frontend/src/locales/*`）：
技能包 ≤ 50MB（解压后 ≤ 500MB）、SKILL.md frontmatter 字段规则、提交三步直传与 sha256 校验、自审拦截与驳回备注、PUBLISHED 后版本严格递增、官方技能库发布为当前版本快照、投放范围 tag（企业 / 教育 / 开发者）、DSH 插件与 QBuilder 扩展包形态。未引入仓库中不存在的指标、价格或客户案例。
