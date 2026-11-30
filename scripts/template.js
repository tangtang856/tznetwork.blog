/**
 * TZ Network Blog - Static Site Generator
 * Generates pure static HTML with 100% relative paths
 * Offline & file:// compatible, zero external dependencies
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DOMAIN = 'https://tznetwork.blog';
const AIRPORTS = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'src', 'data', 'airports.json'), 'utf8'));

// Helper: Ensure directory exists
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Helper: Calculate relative path from page to root
function getRelRoot(pagePath) {
  // e.g. 'index.html' -> './'
  // 'recommend/budget/index.html' -> '../../'
  // 'about/index.html' -> '../'
  const segments = pagePath.split('/').filter(Boolean);
  if (segments.length <= 1) return './';
  return '../'.repeat(segments.length - 1);
}

// Navigation structure
function getNavMenu(relRoot, activeKey = '') {
  const items = [
    { key: 'home', title: '首页', href: `${relRoot}index.html` },
    { key: 'recommend', title: '机场推荐', href: `${relRoot}recommend/budget/index.html` },
    { key: 'ranking', title: '机场排行', href: `${relRoot}ranking/overall/index.html` },
    { key: 'review', title: '机场评测', href: `${relRoot}review/flowercloud/index.html` },
    { key: 'compare', title: '机场对比', href: `${relRoot}compare/index.html` },
    { key: 'guides', title: '使用教程', href: `${relRoot}guides/windows/index.html` },
    { key: 'blog', title: '博客文章', href: `${relRoot}blog/index.html` },
    { key: 'glossary', title: '知识百科', href: `${relRoot}glossary/index.html` }
  ];

  return items.map(it => {
    const activeClass = (activeKey === it.key) ? ' active' : '';
    return `<li><a href="${it.href}" class="nav-link${activeClass}">${it.title}</a></li>`;
  }).join('\n            ');
}

// Base HTML Template
function renderPage({
  relPath,
  canonicalUrl,
  title,
  description,
  keywords,
  activeNav,
  breadcrumbs = [],
  bodyHtml,
  schemaJson = null
}) {
  const relRoot = getRelRoot(relPath);
  const fullTitle = title.includes('TZ网络实验室') ? title : `${title} - TZ网络实验室`;

  let breadcrumbsHtml = '';
  if (breadcrumbs.length > 0) {
    const crumbItems = breadcrumbs.map((b, idx) => {
      if (idx === breadcrumbs.length - 1) {
        return `<li aria-current="page">${b.name}</li>`;
      }
      return `<li><a href="${b.href}">${b.name}</a></li>`;
    }).join('\n          ');

    breadcrumbsHtml = `
  <div class="breadcrumb-bar">
    <div class="container">
      <ol class="breadcrumbs" itemscope itemtype="https://schema.org/BreadcrumbList">
        ${breadcrumbs.map((b, idx) => `
        <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
          <a itemprop="item" href="${b.href}"><span itemprop="name">${b.name}</span></a>
          <meta itemprop="position" content="${idx + 1}" />
        </li>`).join('')}
      </ol>
    </div>
  </div>`;
  }

  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": fullTitle,
    "description": description,
    "url": canonicalUrl,
    "publisher": {
      "@type": "Organization",
      "name": "TZ网络实验室",
      "url": `${DOMAIN}/`
    }
  };

  const finalSchema = schemaJson || defaultSchema;

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <meta name="keywords" content="${keywords}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="robots" content="index, follow">
  
  <!-- Open Graph -->
  <meta property="og:locale" content="zh_CN">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="TZ网络实验室">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${fullTitle}">
  <meta name="twitter:description" content="${description}">

  <!-- CSS Style strictly relative -->
  <link rel="stylesheet" href="${relRoot}css/style.css">

  <!-- Schema.org JSON-LD -->
  <script type="application/ld+json">
${JSON.stringify(finalSchema, null, 2)}
  </script>
</head>
<body>
  <!-- Header -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="${relRoot}index.html" class="site-logo">
        <span class="logo-badge">TZ</span>
        <span>TZ网络实验室</span>
      </a>

      <button class="menu-toggle" id="menuToggle" aria-label="切换菜单">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>

      <ul class="nav-menu" id="navMenu">
        ${getNavMenu(relRoot, activeNav)}
      </ul>

      <div class="header-actions">
        <a href="${relRoot}compare/index.html" class="btn-header-cta">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>
          <span>横向对比</span>
        </a>
      </div>
    </div>
  </header>

  ${breadcrumbsHtml}

  <!-- Main Content -->
  <main>
    ${bodyHtml}
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="site-logo" style="margin-bottom: 12px;">
            <span class="logo-badge">TZ</span>
            <span>TZ网络实验室</span>
          </div>
          <p style="color: var(--text-muted); font-size: 0.85rem; line-height: 1.6;">
            TZ网络实验室是一个专注于全球网络拓扑、优质机场推荐、梯子推荐与VPN节点性能横评的第三方客观资讯平台。坚持“真实实测、公开透明、杜绝虚构”原则，为科研工作者、跨境出海团队及广大网民提供可信赖的选购指南。
          </p>
        </div>

        <div class="footer-col">
          <h4>推荐与排行</h4>
          <ul class="footer-links">
            <li><a href="${relRoot}recommend/budget/index.html">高性价比机场</a></li>
            <li><a href="${relRoot}recommend/premium/index.html">高端专线机场</a></li>
            <li><a href="${relRoot}recommend/stable/index.html">高稳定VPN机场</a></li>
            <li><a href="${relRoot}ranking/overall/index.html">综合排行榜</a></li>
            <li><a href="${relRoot}ranking/value/index.html">性价比排行榜</a></li>
            <li><a href="${relRoot}compare/index.html">机场参数对比</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>客户端与教程</h4>
          <ul class="footer-links">
            <li><a href="${relRoot}guides/windows/index.html">Windows 配置教程</a></li>
            <li><a href="${relRoot}guides/android/index.html">Android 手机教程</a></li>
            <li><a href="${relRoot}guides/ios/index.html">iOS 小火箭配置</a></li>
            <li><a href="${relRoot}guides/macos/index.html">macOS 电脑教程</a></li>
            <li><a href="${relRoot}glossary/vpn-vs-airport/index.html">VPN与机场区别</a></li>
            <li><a href="${relRoot}glossary/iepl-line/index.html">IEPL专线科普</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>政策与关于</h4>
          <ul class="footer-links">
            <li><a href="${relRoot}about/index.html">关于我们</a></li>
            <li><a href="${relRoot}editorial-policy/index.html">编辑与测评政策</a></li>
            <li><a href="${relRoot}contact/index.html">联系与勘误</a></li>
            <li><a href="${relRoot}privacy-policy/index.html">隐私政策</a></li>
            <li><a href="${relRoot}disclaimer/index.html">免责声明</a></li>
            <li><a href="${relRoot}sitemap.xml">站点地图 Sitemap</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2026 TZ网络实验室 (tznetwork.blog) - 保留所有权利。内容仅供学术科研与合法网络技术交流。</p>
        <div class="footer-legal-links">
          <a href="${relRoot}editorial-policy/index.html">测评准则</a>
          <a href="${relRoot}disclaimer/index.html">免责条款</a>
          <a href="${relRoot}privacy-policy/index.html">隐私权保护</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Native Lightweight JS strictly relative -->
  <script src="${relRoot}js/main.js"></script>
</body>
</html>`;
}

module.exports = {
  ROOT_DIR,
  DOMAIN,
  AIRPORTS,
  ensureDir,
  getRelRoot,
  renderPage
};
