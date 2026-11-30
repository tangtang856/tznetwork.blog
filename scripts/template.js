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
    { key: 'review', title: '机场评测', href: `${relRoot}review/breezenet/index.html` },
    { key: 'compare', title: '机场对比', href: `${relRoot}compare/index.html` },
    { key: 'guides', title: '使用教程', href: `${relRoot}guides/index.html` },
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
        <!-- 联络我们 专业直通卡片 -->
        <div class="contact-dropdown-wrapper" id="contactDropdownWrapper">
          <button type="button" class="btn-contact-trigger" id="contactTriggerBtn" aria-expanded="false" aria-haspopup="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            <span>联络我们</span>
            <svg class="chevron-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>

          <div class="contact-popover-card" id="contactPopoverCard">
            <div class="contact-popover-header">
              <div class="badge-status">
                <span class="status-dot"></span>
                <span>官方客服与商务在线</span>
              </div>
              <h4 class="contact-popover-title">联系 TZ 网络实验室</h4>
              <p class="contact-popover-desc">欢迎商务合作洽谈、机场测速投稿、节点状态勘误或网络技术咨询。</p>
            </div>

            <!-- Gmail 通道 -->
            <div class="contact-channel-item">
              <div class="contact-channel-top">
                <div class="contact-channel-label">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#EA4335"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  <span>官方商务与咨询邮箱</span>
                </div>
              </div>
              <div class="contact-channel-value">xintangtang888@gmail.com</div>
              <div class="contact-channel-actions">
                <a href="mailto:xintangtang888@gmail.com?subject=【TZ网络实验室】咨询与商务合作" class="btn-contact-action btn-contact-primary-gmail">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  <span>发送邮件</span>
                </a>
                <button type="button" class="btn-contact-action btn-contact-copy" onclick="copyContactText('xintangtang888@gmail.com', this)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                  <span>复制邮箱</span>
                </button>
              </div>
            </div>

            <!-- Telegram 通道 -->
            <div class="contact-channel-item">
              <div class="contact-channel-top">
                <div class="contact-channel-label">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#0088cc"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.77-1.17 3.35-1.37 3.73-1.37.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
                  <span>Telegram 官方即时客服</span>
                </div>
              </div>
              <div class="contact-channel-value">@xintangtang</div>
              <div class="contact-channel-actions">
                <a href="https://t.me/xintangtang" target="_blank" rel="noopener nofollow" class="btn-contact-action btn-contact-primary-tg">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  <span>打开 Telegram</span>
                </a>
                <button type="button" class="btn-contact-action btn-contact-copy" onclick="copyContactText('@xintangtang', this)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                  <span>复制账号</span>
                </button>
              </div>
            </div>

            <div class="contact-popover-footer">
              <span>⚡ 商务洽谈优先推荐 Telegram</span>
              <a href="${relRoot}contact/index.html">详细联系政策 &rarr;</a>
            </div>
          </div>
        </div>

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
