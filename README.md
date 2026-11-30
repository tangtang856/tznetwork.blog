# TZ网络实验室 · 中文机场博客 (tznetwork.blog)

> 2026 优质机场推荐 · 机场节点 · 梯子推荐与科学上网专业资讯系统

## 🌟 项目亮点

1. **极致秒开性能**：纯原生静态 HTML + 原生现代 CSS + 轻量 JavaScript，不依赖任何笨重前端框架，首屏加载达到毫秒级。
2. **100% 相对路径**：完全支持本地双击（`file://` 协议）直接打开浏览，同时完美兼容生产域名上线部署。
3. **Bing SEO 深度优化**：
   - 围绕主攻关键词：`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐` 科学布局 Pillar-Cluster 内容集群。
   - 每个页面具备独立 SEO Title、高转化 Meta Description、唯一 H1、Canonical 规范链接及 Schema.org JSON-LD。
   - 自动生成 `sitemap.xml`、`robots.txt`、IndexNow 验证文件及主动推送脚本。
4. **统一数据源管理**：全站机场数据维护于 `src/data/airports.json`，杜绝重复改动与信息不一致。
5. **本地离线比对工具**：`/compare/index.html` 支持用户同时挑选 2-4 家机场进行 12 个维度的动态横向参数对比。

---

## 📁 目录结构

```text
tznetwork.blog/
├── index.html                   # 网站首页 (13大内容模块)
├── 404.html                     # 404 自定义错误页面
├── css/
│   └── style.css                # 统一原生 CSS 样式表 (响应式、现代科技媒体风格)
├── js/
│   └── main.js                  # 原生轻量 JS (移动端菜单折叠、在线横向对比引擎)
├── recommend/                   # 场景专题推荐
│   ├── budget/index.html        # 性价比低预算
│   ├── premium/index.html       # 高端专线
│   ├── beginner/index.html      # 新手入门
│   ├── stable/index.html        # 稳定优先
│   ├── ai/index.html            # ChatGPT/AI专线
│   └── streaming/index.html     # 流媒体4K解锁
├── ranking/                     # 多维排行榜单
│   ├── overall/index.html       # 综合排行榜
│   ├── value/index.html         # 性价比排行榜
│   ├── budget/index.html        # 低预算排行榜
│   └── stable/index.html        # 稳定性排行榜
├── airport/                     # 机场参数档案库
│   ├── tag-internet/index.html
│   ├── flowercloud/index.html
│   ├── kuromis/index.html
│   ├── flyingbird/index.html
│   └── feimaocloud/index.html
├── review/                      # 独立深度实测报告
│   ├── tag-internet/index.html
│   ├── flowercloud/index.html
│   ├── kuromis/index.html
│   ├── flyingbird/index.html
│   └── feimaocloud/index.html
├── compare/
│   └── index.html               # 机场参数横向对比工具
├── guides/                      # 全平台客户端配置教程
│   ├── windows/index.html
│   ├── android/index.html
│   ├── ios/index.html
│   └── macos/index.html
├── blog/                        # 深度博文与避坑指南
│   ├── index.html
│   ├── how-to-choose-airport/index.html
│   ├── airport-risk-prevention/index.html
│   ├── peak-hour-lag-solution/index.html
│   ├── proxy-protocols-comparison/index.html
│   └── streaming-unlock-explained/index.html
├── glossary/                    # 术语知识百科
│   ├── index.html
│   ├── vpn-vs-airport/index.html
│   ├── node-types/index.html
│   ├── node-multiplier/index.html
│   ├── iepl-line/index.html
│   └── subscription-converter/index.html
├── about/index.html             # 关于我们
├── editorial-policy/index.html  # 编辑与测评准则
├── contact/index.html           # 联系与数据勘误
├── privacy-policy/index.html    # 隐私政策
├── disclaimer/index.html        # 免责声明
├── sitemap.xml                  # 搜索引擎 Sitemap
├── robots.txt                   # 爬虫规则
├── indexnow.json                # IndexNow 配置文件
├── 9f8e7d6c5b4a3a2b1c.txt       # Bing IndexNow 校验密钥
├── src/
│   └── data/
│       └── airports.json        # 统一核心机场数据库
├── scripts/
│   ├── template.js              # 页面模板与公用组件
│   ├── build-site.js            # 自动化全站构建脚本
│   ├── check-links.js           # 链接与相对路径检查
│   ├── audit-seo.js             # 自动化技术 SEO 审计
│   ├── validate-content.js      # 数据库与内容一致性核验
│   └── indexnow.js              # IndexNow 主动提交程序
└── docs/
    ├── keyword-map.csv          # SEO 关键词布局映射表
    └── final-audit.md           # 终审 QA 验收报告
```

---

## 🛠️ 本地开发与管理命令

```bash
# 执行全站静态页面构建
npm run build

# 执行自动化完整验收测试（死链检查 + SEO审计 + 内容一致性）
npm run test

# 单独检查站内相对路径与有效性
npm run check:links

# 单独执行 SEO 规范审计
npm run audit:seo

# 提交核心更新页面至 Bing IndexNow 管道
npm run indexnow
```

---

## 🚀 部署指南 (Cloudflare Pages)

1. 将代码推送到 GitHub 远程仓库：`https://github.com/tangtang856/tznetwork.blog`
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 **Workers & Pages** -> **Create application** -> **Pages**。
3. 选择 **Connect to Git** 并连接仓库 `tangtang856/tznetwork.blog`。
4. 构建设置：
   - **Framework preset**: None
   - **Build command**: `npm run build`
   - **Build output directory**: `/` (或留空表示根目录)
5. 点击 **Save and Deploy**，完成后即可通过正式域名 `tznetwork.blog` 访问。
