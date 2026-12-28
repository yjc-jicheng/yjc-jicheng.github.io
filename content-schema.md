# 内容模型（Astro content collections）

`src/content.config.ts` 用 zod 定义，下面是字段与示例。原则：**一条论文只改一个 YAML**。

## publications（src/content/publications.yaml）
```yaml
id: series-2026                    # 唯一键，作为 URL slug
title: "SERIES: shared-field registration of serial thick sections for 3D single-cell analysis"
authors: ["Yang, J.", "…", "Senior, A."]   # 字符串数组；本人用 me: true 标记
me: "Yang, J."                     # 用于在列表里加粗本人
year: 2026
venue: "Nature Methods"            # 期刊/会议全称
venue_short: "Nat. Methods"
status: preprint | in-press | published
volume: "23"
pages: "1234-1245"
doi: "10.1038/s41592-026-xxxxx"
links:
  pdf: "/pdf/series-2026.pdf"      # 注意版权，优先放 accepted version
  code: "https://github.com/…"
  data: "https://zenodo.org/…"
  arxiv: "https://arxiv.org/abs/…"
selected: true                     # 首页只展示 selected
map:                             # 省略时归入 other，显示论文原题
  group: other                   # liver / heart / lung / skin / other
  label: { en: "Serial section registration", zh: "连续切片配准" }
tldr:
  en: "One shared XY field per slab plus a centre atlas; 5 µm sections reach ~2 µm P95 TRE."
  zh: "每层共享一个 XY 形变场加中心图谱；5 µm 切片的 P95 TRE 约 2 µm。"
```

## 其它
- `cv.yaml`：education / positions / awards / talks / teaching / service，字段都带 `en`/`zh`。
- `site.yaml`：name、affiliation、email（用 `name [at] domain` 防爬）、orcid、scholar、github、
  `og_default`（社交预览图）。
