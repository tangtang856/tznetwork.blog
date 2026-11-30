const fs = require('fs');
const airports = require('../src/data/airports.json');
const guides = require('../src/data/guides.json');
const articles = require('../src/data/articles.json');

const rows = [
  ['Keyword', 'Intent', 'Target URL', 'Page Type', 'Priority', 'Title', 'H1'],
  ['机场推荐', 'Transactional / Informational', 'https://tznetwork.blog/', 'Homepage', 'P0', '2026优质机场推荐指南 - 梯子推荐与高性价比VPN机场节点精选', '2026年度优质机场推荐与科学上网节点精选指南'],
  ['机场节点', 'Informational / Transactional', 'https://tznetwork.blog/ranking/overall/index.html', 'Ranking Page', 'P0', '2026年稳定机场节点与高速线路综合排行榜 - TZ网络实验室', '2026年优质机场节点与高速网络线路综合排行榜'],
  ['性价比机场', 'Commercial / Transactional', 'https://tznetwork.blog/recommend/budget/index.html', 'Topic Page', 'P0', '高性价比机场推荐2026 - 便宜好用的高可用节点选购指南', '2026高性价比机场推荐：平价高速与大流量套餐盘点'],
  ['梯子推荐', 'Commercial / Transactional', 'https://tznetwork.blog/ranking/value/index.html', 'Ranking Page', 'P0', '2026好用稳定梯子推荐 - 科学上网翻墙机场选购横评', '2026高性价比梯子排行榜：每GB成本与可用性横评'],
  ['vpn', 'Informational / Navigational', 'https://tznetwork.blog/glossary/vpn-vs-airport/index.html', 'Glossary Page', 'P0', 'VPN与机场有什么区别？科学上网协议原理深度科普', 'VPN与机场有什么区别？小白必须了解的核心差异'],
  ['vpn机场', 'Transactional / Commercial', 'https://tznetwork.blog/recommend/stable/index.html', 'Topic Page', 'P0', '高稳定VPN机场节点推荐 - 晚高峰不卡顿的专线梯子', '高稳定性VPN机场推荐：晚高峰丝滑低延迟专线'],
  ['vpn节点', 'Informational / Transactional', 'https://tznetwork.blog/glossary/node-types/index.html', 'Glossary Page', 'P0', 'VPN节点类型详解：直连/中继/IEPL内网专线全方位解析', 'VPN与机场节点类型全解析：直连、BGP中继与IEPL内网专线'],
  ['vpn推荐', 'Commercial / Transactional', 'https://tznetwork.blog/recommend/premium/index.html', 'Topic Page', 'P0', '2026高端VPN专线机场推荐 - 企业级IEPL高可用节点', '高端VPN专线机场推荐：低延迟与99.9%高可用首选'],
  ['便宜机场推荐', 'Commercial / Transactional', 'https://tznetwork.blog/ranking/budget/index.html', 'Ranking Page', 'P1', '便宜低价机场排行榜 - 月付4.9元起平价翻墙梯子测评', '2026低预算平价机场排行榜：学生党与备用梯子推荐'],
  ['稳定机场推荐', 'Commercial / Transactional', 'https://tznetwork.blog/ranking/stable/index.html', 'Ranking Page', 'P1', '最稳定机场排行榜 - 晚高峰0丢包低延迟节点榜单', '2026高稳定性机场排行榜：晚高峰抗封锁低延迟梯子推荐'],
  ['新手入门机场推荐', 'Informational / Commercial', 'https://tznetwork.blog/recommend/beginner/index.html', 'Topic Page', 'P1', '新手入门机场推荐 - 一键导入与全平台客户端支持梯子', '新手科学上网入门机场精选：小白无痛上手指南'],
  ['ChatGPT AI机场推荐', 'Commercial / Informational', 'https://tznetwork.blog/recommend/ai/index.html', 'Topic Page', 'P1', 'ChatGPT与Claude专用AI机场推荐 - 原生IP解锁不封号', 'ChatGPT与AI工具专用机场推荐：纯净住宅与原生节点'],
  ['流媒体4K解锁机场推荐', 'Commercial / Informational', 'https://tznetwork.blog/recommend/streaming/index.html', 'Topic Page', 'P1', 'Netflix/Disney+流媒体解锁机场推荐 - 4K秒开节点', 'Netflix与YouTube 4K流媒体解锁专用机场推荐'],
  ['机场横向对比工具', 'Tool / Commercial', 'https://tznetwork.blog/compare/index.html', 'Interactive Tool', 'P1', '机场参数横向对比工具 - 价格/流量/线路/协议在线PK', '多维度机场参数横向对比工具：价格与线路客观PK']
];

// 14 Review Pages
airports.forEach(ap => {
  rows.push([
    `${ap.name}如何`,
    'Review / Commercial',
    `https://tznetwork.blog/review/${ap.slug}/index.html`,
    'Review Page',
    'P1',
    `${ap.name}如何？${ap.name}机场套餐价格、流量规格、线路节点与2026晚高峰测速实测报告 - TZ网络实验室`,
    `${ap.name}如何？${ap.name}机场套餐价格、流量规格、线路节点与2026测速实测报告`
  ]);
});

// 14 Airport Profile Pages
airports.forEach(ap => {
  rows.push([
    `${ap.name}怎么样`,
    'Commercial / Informational',
    `https://tznetwork.blog/airport/${ap.slug}/index.html`,
    'Airport Profile',
    'P1',
    `${ap.name}怎么样？${ap.name}机场套餐价格、流量参数、全球节点与测速信息档案 - TZ网络实验室`,
    `${ap.name}怎么样？${ap.name}机场套餐价格、流量与节点测速全面解析`
  ]);
});

// 4 Platform Category Hubs
rows.push(
  ['Windows客户端使用教程', 'Educational / Informational', 'https://tznetwork.blog/guides/windows/index.html', 'Guide Category', 'P1', 'Windows 电脑科学上网与客户端配置教程大全 - TZ网络实验室', 'Windows 平台科学上网与客户端配置指南'],
  ['Android客户端使用教程', 'Educational / Informational', 'https://tznetwork.blog/guides/android/index.html', 'Guide Category', 'P1', 'Android 安卓手机科学上网与代理客户端配置教程 - TZ网络实验室', 'Android 安卓平台科学上网配置指南'],
  ['iOS客户端使用教程', 'Educational / Informational', 'https://tznetwork.blog/guides/ios/index.html', 'Guide Category', 'P1', 'iOS 苹果手机科学上网与小火箭Shadowrocket配置教程 - TZ网络实验室', 'iOS / iPadOS 苹果生态科学上网配置指南'],
  ['macOS客户端使用教程', 'Educational / Informational', 'https://tznetwork.blog/guides/macos/index.html', 'Guide Category', 'P1', 'macOS 苹果电脑科学上网与客户端配置教程 - TZ网络实验室', 'macOS 苹果电脑科学上网配置指南']
);

// 30 Guides
guides.forEach(g => {
  const cleanTitle = (g.title || '').replace(/,/g, '，');
  const cleanH1 = (g.h1 || '').replace(/,/g, '，');
  rows.push([
    `${g.client}使用教程`,
    'Educational / Informational',
    `https://tznetwork.blog/guides/${g.slug}/index.html`,
    'Guide Page',
    'P2',
    cleanTitle,
    cleanH1
  ]);
});

// 100 Articles
articles.forEach(a => {
  const cleanTitle = (a.title || '').replace(/,/g, '，');
  const cleanH1 = (a.h1 || '').replace(/,/g, '，');
  const kw = cleanH1.slice(0, 15);
  rows.push([
    kw,
    'Informational / Technical',
    `https://tznetwork.blog/blog/${a.slug}/index.html`,
    'Blog Article',
    'P2',
    cleanTitle,
    cleanH1
  ]);
});

// Glossary
rows.push(
  ['什么是机场倍率', 'Glossary / Informational', 'https://tznetwork.blog/glossary/node-multiplier/index.html', 'Glossary Page', 'P2', '什么是机场节点倍率？高倍率与低倍率流量扣除机制解析', '什么是机场节点倍率？搞懂流量扣除逻辑不花冤枉钱'],
  ['什么是IEPL专线', 'Glossary / Informational', 'https://tznetwork.blog/glossary/iepl-line/index.html', 'Glossary Page', 'P2', '什么是IEPL内网专线？与公网中继和直连有什么区别', '什么是IEPL国际专线？为什么专线机场更贵更稳定'],
  ['什么是订阅转换', 'Glossary / Informational', 'https://tznetwork.blog/glossary/subscription-converter/index.html', 'Glossary Page', 'P2', '什么是机场订阅转换？如何安全转换不同客户端规则', '什么是机场订阅转换？如何防范订阅链接泄漏风险'],
  ['什么是分流规则', 'Glossary / Informational', 'https://tznetwork.blog/glossary/split-tunneling/index.html', 'Glossary Page', 'P2', '科学上网分流规则(Rule)详解：PAC/绕过大陆/全局模式', '分流规则详解：为什么国内网站直连而海外服务走代理']
);

// Trust & Policies
rows.push(
  ['关于我们', 'Entity / Authority', 'https://tznetwork.blog/about/index.html', 'Trust Page', 'P2', '关于TZ网络实验室 - 专注网络测速与客观测评的专业团队', '关于TZ网络实验室：独立、客观、长期的网络科技评测团队'],
  ['联系我们', 'Contact / Support', 'https://tznetwork.blog/contact/index.html', 'Trust Page', 'P2', '联系TZ网络实验室 - 商务咨询、数据勘误与读者反馈', '联系我们：商务合作、数据勘误与技术交流'],
  ['编辑与测评政策', 'Editorial / Trust', 'https://tznetwork.blog/editorial-policy/index.html', 'Trust Page', 'P2', '编辑与测评准则 - 坚持客观事实、真实数据与透明披露', 'TZ网络实验室编辑与测评准则：坚持真实、客观与公正'],
  ['隐私政策', 'Legal / Compliance', 'https://tznetwork.blog/privacy-policy/index.html', 'Trust Page', 'P2', '隐私政策 - 保护用户隐私与透明数据收集承诺', 'TZ网络实验室隐私政策声明'],
  ['免责声明', 'Legal / Compliance', 'https://tznetwork.blog/disclaimer/index.html', 'Trust Page', 'P2', '免责声明 - 合规声明与网络服务使用风险提示', 'TZ网络实验室服务免责声明']
);

const csvContent = rows.map(r => r.join(',')).join('\n') + '\n';
fs.writeFileSync('docs/keyword-map.csv', csvContent, 'utf8');
console.log('Keyword map re-generated! Total records:', rows.length - 1);
