# 学术个人主页

Astro + 原生 CSS 的静态站，部署到 GitHub Pages。设计决策已固化在
`src/styles/tokens.css` 与 `AGENTS.md`，改内容不需要碰样式。

## 五分钟上线

```bash
npm install
npm run dev        # http://localhost:4321
```

1. **填信息**：`src/data/site.yaml`（姓名、单位、邮箱、链接、简介、动态）
   和 `src/data/cv.yaml`。两个文件里的 `TODO(...)` 全部替换掉。
2. **填论文**：`src/content/publications.yaml`，一篇一条。
3. **改站点地址**：`astro.config.mjs` 的 `SITE` 改成 `https://<你的用户名>.github.io`，
   以及 `public/robots.txt` 里的 sitemap 地址。
4. **检查没有漏填**：
   ```bash
   grep -rn "TODO(" src/ public/ astro.config.mjs
   ```
5. **部署**：仓库名必须是 `<你的用户名>.github.io`。当前仓库的 `main` 保存源码，
   `gh-pages` 保存构建产物；修改后运行 `npm run build`，把 `dist/` 内容推到 `gh-pages`。
   GitHub Pages 的 Source 设为 `gh-pages` 分支根目录。

## 日常维护

| 要做的事 | 改哪里 |
|---|---|
| 加一篇论文 | `src/content/publications.yaml` 加一条 |
| 换首页代表作 | 把该条的 `selected` 改成 `true`/`false` |
| 更新论文图谱 | 在论文条目中填写 `map.group` 和 `map.label`，分组、篇数和状态自动汇总 |
| 改最近动态 | `src/data/site.yaml` 的 `news`（只显示前 3 条） |

## 已经实现的、容易被忽略的部分

- 每篇论文详情页输出 Google Scholar 需要的 `citation_*` 元标签（没有它 Scholar 抓不到你的 PDF）
- 首页 JSON-LD `Person`、论文页 `ScholarlyArticle`
- 中英双语（`/` 与 `/zh`），同一份内容两种语言写在同一个 YAML 字段里
- 深浅色跟随系统 + 手动开关，首帧前设好属性，不闪白
- BibTeX 一键复制（剪贴板不可用时降级为选中文本）
- 首页论文图谱按器官分组，每条链接至对应的双语论文详情页
- `/cv` 的打印样式：隐藏导航，链接以脚注形式展开
- 跳转到正文的 skip-link、`prefers-reduced-motion`

## 自检

```bash
npm run build
# 页面数、产物体积
du -sh dist
# 组件里不应出现写死的颜色（只有 src/styles/*.css 允许）
grep -rlE '#[0-9a-fA-F]{3,6}' src/components src/layouts src/views
```
