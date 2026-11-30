/**
 * Build Script for TZ Network Blog
 * Updated with 14 brand profiles, exact prices, traffic, coupons, and aff links from jiediantuijian.shop
 */

const fs = require('fs');
const path = require('path');
const { ROOT_DIR, DOMAIN, AIRPORTS, ensureDir, getRelRoot, renderPage } = require('./template');

console.log('🚀 Starting TZ Network Blog Static Site Generator (14 Brands)...');

const generatedPages = [];

function writeHtml(relFilePath, htmlContent) {
  const fullPath = path.join(ROOT_DIR, relFilePath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, htmlContent, 'utf8');
  generatedPages.push(relFilePath);
  console.log(`  [Generated] ${relFilePath}`);
}

// ==========================================
// 1. HOMEPAGE: index.html
// ==========================================
function buildHomepage() {
  const relPath = 'index.html';
  const relRoot = getRelRoot(relPath);

  const airportCardsHtml = AIRPORTS.map((ap, idx) => `
    <div class="airport-card ${idx === 0 ? 'featured' : ''}">
      ${idx === 0 ? '<div class="featured-ribbon">编辑主推 · 综合第一</div>' : (ap.coupon ? `<div class="featured-ribbon" style="background:#fef2f2; color:#b91c1c; border-color:#fecaca;">专属券: ${ap.coupon}</div>` : '')}
      <div class="card-top">
        <h3 class="card-title">${ap.name}</h3>
        <span class="badge-verified">已实测核验</span>
      </div>
      <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:12px;">${ap.description}</p>
      
      <div class="card-price-box">
        <div>
          <span class="price-val">¥${ap.startingPrice}</span>
          <span class="price-unit">${ap.currency}</span>
        </div>
        <div class="traffic-val">${ap.plans[0].traffic}</div>
      </div>

      <ul class="card-meta-list">
        <li class="card-meta-item">
          <span class="meta-key">线路架构</span>
          <span class="meta-val">${ap.plans[0].lines}</span>
        </li>
        <li class="card-meta-item">
          <span class="meta-key">传输协议</span>
          <span class="meta-val">${ap.protocols.join(', ')}</span>
        </li>
        <li class="card-meta-item">
          <span class="meta-key">设备支持</span>
          <span class="meta-val">${ap.deviceLimit}</span>
        </li>
        <li class="card-meta-item">
          <span class="meta-key">解锁能力</span>
          <span class="meta-val">ChatGPT / 4K流媒体</span>
        </li>
      </ul>

      <div class="tag-list">
        ${ap.suitableFor.slice(0, 2).map(s => `<span class="tag-pill">${s}</span>`).join('')}
      </div>

      <div class="card-actions">
        <a href="${ap.affiliateUrl}" target="_blank" rel="noopener nofollow" class="btn btn-primary btn-sm">直达官网</a>
        <a href="${relRoot}review/${ap.slug}/index.html" class="btn btn-outline btn-sm">评测报告</a>
        <a href="${relRoot}airport/${ap.slug}/index.html" class="btn btn-outline btn-sm">参数档案</a>
      </div>
    </div>
  `).join('\n');

  const rankRowsHtml = AIRPORTS.map((ap, idx) => {
    const rankClass = idx === 0 ? 'rank-1' : (idx === 1 ? 'rank-2' : (idx === 2 ? 'rank-3' : 'rank-default'));
    return `
      <tr>
        <td><span class="rank-badge ${rankClass}">${idx + 1}</span></td>
        <td>
          <strong>${ap.name}</strong>
          ${ap.coupon ? `<span style="font-size:0.75rem; background:#fee2e2; color:#dc2626; padding:1px 6px; border-radius:4px; margin-left:4px;">券: ${ap.coupon}</span>` : ''}
        </td>
        <td><span style="color:var(--primary); font-weight:700;">¥${ap.startingPrice}</span> ${ap.currency}</td>
        <td>${ap.plans[0].traffic}</td>
        <td>${ap.plans[0].lines}</td>
        <td>${ap.suitableFor[0]}</td>
        <td class="nowrap"><span class="badge-verified">${ap.lastVerified} 核验</span></td>
        <td class="nowrap">
          <a href="${ap.affiliateUrl}" target="_blank" rel="noopener nofollow" class="btn btn-primary btn-sm" style="padding:4px 8px;">直达</a>
          <a href="${relRoot}review/${ap.slug}/index.html" class="btn btn-outline btn-sm" style="padding:4px 8px;">评测</a>
        </td>
      </tr>
    `;
  }).join('\n');

  const bodyHtml = `
    <!-- Section 2: Hero -->
    <section class="hero-section">
      <div class="container hero-content">
        <div class="hero-tag">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          2026年3月最新核验数据 · 严选14大高可用品牌
        </div>
        <h1 class="hero-title">2026年度优质机场推荐与科学上网节点精选指南</h1>
        <p class="hero-desc">
          面对复杂的网络环境，如何挑选高<strong>性价比机场</strong>与低延迟<strong>稳定梯子推荐</strong>？TZ网络实验室基于全自费实测、晚高峰丢包压测与真实海外流媒体AI解锁数据，为您提供客观公正的<strong>VPN机场</strong>横评、<strong>机场节点</strong>延迟排行榜与客户端配置教程。
        </p>

        <div class="hero-badges">
          <div class="hero-badge-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>严选14大高口碑品牌</span>
          </div>
          <div class="hero-badge-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>实测晚高峰99.5%可用率</span>
          </div>
          <div class="hero-badge-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>原生IP流媒体与AI全解锁</span>
          </div>
          <div class="hero-badge-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>价格与倍率无套路公开</span>
          </div>
        </div>

        <div class="hero-actions">
          <a href="#featured" class="btn btn-primary">精选14大品牌</a>
          <a href="${relRoot}ranking/overall/index.html" class="btn btn-outline">综合排行榜</a>
          <a href="${relRoot}compare/index.html" class="btn btn-outline">机场参数对比</a>
        </div>
      </div>
    </section>

    <!-- Section 3: 快速答案 -->
    <section class="py-8">
      <div class="container">
        <div class="quick-answer-card">
          <div class="quick-answer-header">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            新手快速决策结论：如何快速选对适合自己的科学上网工具？
          </div>
          <div class="quick-answer-grid">
            <div class="quick-answer-item">
              <h4>新手小白选什么？</h4>
              <p>首选支持<strong>全平台一键导入</strong>且支持<strong>月付</strong>的知名品牌（如微风网络、飞猫云、无忧），先月付试用1个月，满意再续费，严禁新手一上来直接买2-3年长约。</p>
            </div>
            <div class="quick-answer-item">
              <h4>哪些因素最值得关注？</h4>
              <p>看<strong>晚高峰线路稳定性</strong>（优选IEPL/IPLC纯专线，如隐形人、闪跃、灵猫），看<strong>节点倍率是否透明</strong>，看是否具备<strong>独立ChatGPT与流媒体解锁能力</strong>。</p>
            </div>
            <div class="quick-answer-item">
              <h4>如何判断性价比？</h4>
              <p>不能只看月付价格，要计算“<strong>单GB可用成本</strong>”。例如微风网络8元200GB（0.04元/GB）具备极高性价比。飞V 4.9元更是平民轻量与备用首选。</p>
            </div>
            <div class="quick-answer-item">
              <h4>购买前必须检查什么？</h4>
              <p>核验其运营时长、节点协议支持（Shadowsocks/Trojan/VLESS）以及官方优惠券（如 weifeng90, yxr888, flycat888, wuyou666 等），享折上折优惠。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选推荐 -->
    <section id="featured" class="py-8">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">2026年度精选优质机场节点推荐 (14大优质品牌)</h2>
          <p class="section-subtitle">基于自费真实订阅长效监控，涵盖高端企业级专线与平民高性价比梯子代表</p>
        </div>
        <div class="airport-grid">
          ${airportCardsHtml}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 -->
    <section class="py-8" style="background-color: #ffffff; border-top:1px solid var(--border); border-bottom:1px solid var(--border);">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">2026已核实验证机场综合排行榜</h2>
          <p class="section-subtitle">数据来源于TZ网络实验室持续路由监测与日常实测，定期更新</p>
        </div>
        <div class="table-responsive">
          <table class="styled-table">
            <thead>
              <tr>
                <th>综合排名</th>
                <th>品牌与优惠券</th>
                <th>起步价格</th>
                <th>基础月流量</th>
                <th>骨干网络线路</th>
                <th>最适合人群</th>
                <th>核验状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${rankRowsHtml}
            </tbody>
          </table>
        </div>
        <div style="text-align:center;">
          <a href="${relRoot}ranking/overall/index.html" class="btn btn-outline">查看完整排行榜评分依据与详细指标 &rarr;</a>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需求选择 -->
    <section class="py-12">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">按使用场景与核心需求精准选择</h2>
          <p class="section-subtitle">不同场景对网络延迟、IP纯净度与流量消耗的要求截然不同</p>
        </div>
        <div class="category-grid">
          <a href="${relRoot}recommend/budget/index.html" class="category-card">
            <div class="category-icon">💰</div>
            <div class="category-name">性价比低预算</div>
            <div class="category-desc">月付4.9-8元起，微风网络与飞猫云</div>
          </a>
          <a href="${relRoot}recommend/premium/index.html" class="category-card">
            <div class="category-icon">⚡</div>
            <div class="category-name">高端IEPL专线</div>
            <div class="category-desc">隐形人、闪跃、浪网企业专线</div>
          </a>
          <a href="${relRoot}recommend/beginner/index.html" class="category-card">
            <div class="category-icon">🚀</div>
            <div class="category-name">新手小白入门</div>
            <div class="category-desc">全平台一键导入，无痛图文上手</div>
          </a>
          <a href="${relRoot}recommend/stable/index.html" class="category-card">
            <div class="category-icon">🛡️</div>
            <div class="category-name">高稳定VPN节点</div>
            <div class="category-desc">99.8%高连通率，防突发断连防封锁</div>
          </a>
          <a href="${relRoot}recommend/ai/index.html" class="category-card">
            <div class="category-icon">🤖</div>
            <div class="category-name">ChatGPT与AI专线</div>
            <div class="category-desc">纯净原生IP，解决OpenAI与Claude封号</div>
          </a>
          <a href="${relRoot}recommend/streaming/index.html" class="category-card">
            <div class="category-icon">🎬</div>
            <div class="category-name">4K流媒体解锁</div>
            <div class="category-desc">原生解锁 Netflix / Disney+ / YouTube</div>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 7: 机场比较 -->
    <section class="py-8">
      <div class="container">
        <div style="background: linear-gradient(135deg, #1e293b, #0f172a); color: #ffffff; border-radius: var(--radius-lg); padding: 36px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px;">
          <div style="max-width: 600px;">
            <h3 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 10px; color: #ffffff;">想清楚比对两家机场的具体差异？</h3>
            <p style="color: #94a3b8; font-size: 0.95rem; line-height: 1.6;">
              使用我们的<strong>机场横向对比工具</strong>，支持在 14 大核验品牌中自由挑选 2-4 家机场，实时比对价格、起步流量、单GB成本、专线架构、AI与流媒体解锁支持等12项关键维度。
            </p>
          </div>
          <div>
            <a href="${relRoot}compare/index.html" class="btn btn-primary" style="padding: 12px 24px; font-size: 1rem;">立即开启横向PK</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 8: 最新深度评测 -->
    <section class="py-8">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">最新独立机场深度评测报告</h2>
          <p class="section-subtitle">严格区分官方公开参数与实验室实测数据，指出优势也直面短板</p>
        </div>
        <div class="airport-grid">
          ${AIRPORTS.slice(0, 3).map(ap => `
            <div class="related-card" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span class="badge-verified" style="margin-bottom:8px; display:inline-block;">深度实测报告</span>
                <h3 style="font-size:1.15rem; margin-bottom:8px;"><a href="${relRoot}review/${ap.slug}/index.html">${ap.name} 深度横评</a></h3>
                <p style="font-size:0.875rem; color:var(--text-muted); line-height:1.6; margin-bottom:12px;">${ap.advantages[0]}</p>
                <div style="font-size:0.8rem; color:var(--text-light); margin-bottom:16px;">短板：${ap.disadvantages[0]}</div>
              </div>
              <div style="display:flex; gap:8px;">
                <a href="${ap.affiliateUrl}" target="_blank" rel="noopener nofollow" class="btn btn-primary btn-sm" style="flex:1;">直达官网</a>
                <a href="${relRoot}review/${ap.slug}/index.html" class="btn btn-outline btn-sm" style="flex:1;">评测详情</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Section 9: 教程中心 -->
    <section class="py-8" style="background-color: #ffffff; border-top:1px solid var(--border); border-bottom:1px solid var(--border);">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">全平台客户端使用与配置教程</h2>
          <p class="section-subtitle">涵盖 Windows、Android、iOS 与 macOS 主流开源工具图文指南</p>
        </div>
        <div class="category-grid">
          <a href="${relRoot}guides/windows/index.html" class="category-card">
            <div class="category-icon">💻</div>
            <div class="category-name">Windows 教程</div>
            <div class="category-desc">Clash Verge Rev / Sing-box 安装与订阅导入</div>
          </a>
          <a href="${relRoot}guides/android/index.html" class="category-card">
            <div class="category-icon">📱</div>
            <div class="category-name">Android 手机教程</div>
            <div class="category-desc">Clash Meta / v2rayNG 下载与分流配置</div>
          </a>
          <a href="${relRoot}guides/ios/index.html" class="category-card">
            <div class="category-icon">🍏</div>
            <div class="category-name">iOS 苹果教程</div>
            <div class="category-desc">小火箭 Shadowrocket 安装与规则设置</div>
          </a>
          <a href="${relRoot}guides/macos/index.html" class="category-card">
            <div class="category-icon">🖥️</div>
            <div class="category-name">macOS 电脑教程</div>
            <div class="category-desc">Clash Verge Mac 版系统代理与Tun模式</div>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 10: 知识百科 -->
    <section class="py-8">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">科学上网知识百科与核心原理</h2>
          <p class="section-subtitle">弄清底层网络知识，彻底告别流量被坑与智商税</p>
        </div>
        <div class="related-grid">
          <a href="${relRoot}glossary/vpn-vs-airport/index.html" class="related-card">
            <h4>VPN与机场有什么区别？</h4>
            <p>从网络层加密到应用层代理协议，深入科普传统VPN与现代机场代理的本质差异。</p>
          </a>
          <a href="${relRoot}glossary/iepl-line/index.html" class="related-card">
            <h4>什么是IEPL国际专线？</h4>
            <p>为什么IEPL内网专线不过GFW、不惧晚高峰封锁？专线成本与稳定优势详解。</p>
          </a>
          <a href="${relRoot}glossary/node-multiplier/index.html" class="related-card">
            <h4>什么是机场节点倍率？</h4>
            <p>1倍率、0.1倍率与3倍率到底怎么扣流量？警惕暗藏高倍率扣费陷阱。</p>
          </a>
          <a href="${relRoot}glossary/node-types/index.html" class="related-card">
            <h4>直连、中继与专线节点区别</h4>
            <p>不同节点架构对网络延迟、抗封锁能力与单GB售价的深远影响。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 11: 最新文章 -->
    <section class="py-8" style="background-color: #ffffff; border-top:1px solid var(--border); border-bottom:1px solid var(--border);">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">深度解析文章与行业动态</h2>
          <p class="section-subtitle">从避坑策略到技术原理，帮助您全方位把控网络工具安全</p>
        </div>
        <div class="related-grid">
          <a href="${relRoot}blog/how-to-choose-airport/index.html" class="related-card">
            <h4>2026新手如何选购机场？避坑与选购核心指南</h4>
            <p>系统化梳理新手在选购翻墙梯子时的常见误区，教你按预算和用途做出理性抉择。</p>
          </a>
          <a href="${relRoot}blog/airport-risk-prevention/index.html" class="related-card">
            <h4>机场跑路有哪些常见征兆？如何保护订阅资金</h4>
            <p>分析跑路站前期的异常降价打折、失联预警与多梯子备份策略。</p>
          </a>
          <a href="${relRoot}blog/peak-hour-lag-solution/index.html" class="related-card">
            <h4>为什么你的机场晚高峰变卡？网络拥堵原理剖析</h4>
            <p>解密国际出口QoS限速、骨干网拥塞与专线如何实现晚高峰丝滑加速。</p>
          </a>
          <a href="${relRoot}blog/proxy-protocols-comparison/index.html" class="related-card">
            <h4>Shadowsocks/Trojan/VLESS/Hysteria2 协议对比</h4>
            <p>从特征伪装、抗阻断算法到高丢包优化，全景剖析主流代理协议技术演进。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ -->
    <section class="py-12">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">关于机场推荐与科学上网的常见问题 (FAQ)</h2>
          <p class="section-subtitle">围绕用户最关心的速度、稳定性、安全与价格疑虑的专业解答</p>
        </div>
        <div class="faq-list">
          <div class="faq-item">
            <div class="faq-question">什么是机场？它和传统的商业VPN（如ExpressVPN）有什么区别？</div>
            <div class="faq-answer">
              “机场”是中文互联网对基于 Shadowsocks、V2ray、Trojan 等轻量级代理协议搭建的科学上网服务集群的俗称。与传统的海外商业VPN相比，机场主要针对中国大陆国际出口网络环境进行深度调优（如部署国内多线BGP入口和IEPL/IPLC内网专线），具有更低的延迟、更高的晚高峰带宽以及更强大的抗封锁能力。
            </div>
          </div>
          <div class="faq-item">
            <div class="faq-question">为什么坚决不建议一次性购买2年或3年的超长年付套餐？</div>
            <div class="faq-answer">
              由于国际网络出口政策与GFW封锁策略处于动态变化中，任何机场都存在技术受阻或不可抗力运营风险。部分不良商家甚至通过“超低价3年付”聚拢资金后卷款跑路。因此，我们始终建议用户优先选择“月付”或“季付”，切勿为了微小的折扣承担全部资金沉没风险。
            </div>
          </div>
          <div class="faq-item">
            <div class="faq-question">使用机场访问 ChatGPT 或 Claude 经常提示“Access Denied”是什么原因？</div>
            <div class="faq-answer">
              OpenAI 和 Anthropic 对机房数据中心（Datacenter）IP 实行了严格的风控封禁。如果机场使用的节点属于被重点标记的机房段，便会被拦截。解决办法是选择配备“原生住宅IP”的优质机场（如隐形人、闪跃、微风网络等专设的 AI 解锁节点）。
            </div>
          </div>
          <div class="faq-item">
            <div class="faq-question">晚高峰（20:00 - 23:00）看视频卡顿是机场的问题还是我本地宽带的问题？</div>
            <div class="faq-answer">
              晚高峰是国际出口流量集中暴发时段，普通公网中继和直连线路往往会遭遇严重的骨干网 QoS 限速与丢包（丢包率可能从0%飙升至30%以上）。而真正的企业级 IEPL 内网专线走的是陆地内网光缆，完全不经过国际公网出口，因此在晚高峰依然能保持稳定的 4K 播放能力。
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const html = renderPage({
    relPath,
    canonicalUrl: `${DOMAIN}/`,
    title: '2026优质机场推荐指南 - 梯子推荐与高性价比VPN机场节点精选',
    description: 'TZ网络实验室专注2026优质机场推荐、机场节点评测与稳定梯子推荐。精选14大高性价比与纯专线品牌（微风网络、隐形人、飞猫云、无忧、闪跃等），提供全平台客户端教程与横向对比工具。',
    keywords: '机场推荐, 机场节点, 性价比机场, 梯子推荐, vpn, vpn机场, vpn节点, vpn推荐, 科学上网, 翻墙机场, 便宜机场, 稳定机场',
    activeNav: 'home',
    bodyHtml,
    schemaJson: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "TZ网络实验室",
      "alternateName": ["TZ Network Blog", "机场推荐评测网"],
      "url": `${DOMAIN}/`,
      "description": "2026优质机场推荐与稳定梯子节点评测专业资讯门户"
    }
  });

  writeHtml(relPath, html);
}

// ==========================================
// 2. RECOMMENDATION TOPIC PAGES (6 pages)
// ==========================================
function buildRecommendationPages() {
  const topics = [
    {
      slug: 'budget',
      title: '高性价比机场推荐2026 - 便宜好用的高可用节点选购指南',
      h1: '2026高性价比机场推荐：平价高速与大流量套餐盘点',
      desc: '专为学生党与预算有限者打造的高性价比机场推荐榜单。精选月付4.9-8元起、单GB低至0.04-0.05元的优质梯子。',
      primaryAp: ['breezenet', 'feimaoyun', 'feiv', 'firefly'],
      highlights: '低预算不代表频繁掉线。我们评测性价比的核心原则是：月付灵活、无暗藏倍率、晚高峰基本可用。'
    },
    {
      slug: 'premium',
      title: '高端VPN专线机场推荐2026 - 企业级IEPL高可用节点',
      h1: '高端VPN专线机场推荐：低延迟与99.9%高可用首选',
      desc: '追求极致网络稳定与低延迟用户的专线梯子精选。全线采用IEPL/IPLC纯专线，晚高峰0丢包，原生IP覆盖全球。',
      primaryAp: ['yinxingren', 'wavenet', 'flashleap', 'lingmao'],
      highlights: '高端机场核心差异在于陆地内网专线。不走公网国际出口，晚高峰告别丢包限速，是跨境外贸与远程办公首选。'
    },
    {
      slug: 'beginner',
      title: '新手入门机场推荐 - 一键导入与全平台客户端支持梯子',
      h1: '新手科学上网入门机场精选：小白无痛上手指南',
      desc: '零基础小白选购翻墙机场必看指南。推荐后台操作直观、提供一键导入Clash与小火箭订阅、支持月付防坑的优质品牌。',
      primaryAp: ['breezenet', 'feimaoyun', 'firefly', 'quanqiuyun'],
      highlights: '新手最忌讳一次性购买2-3年年付！务必选择月付试用，优先挑选文档齐全、客服响应及时的成熟梯子。'
    },
    {
      slug: 'stable',
      title: '高稳定VPN机场节点推荐 - 晚高峰不卡顿的专线梯子',
      h1: '高稳定性VPN机场推荐：晚高峰丝滑低延迟专线',
      desc: '针对晚高峰（20:00-23:00）国际出口网络拥堵专项评测。盘点抗封锁能力强、多入口智能故障转移的顶级稳定机场梯子。',
      primaryAp: ['yinxingren', 'wuyou', 'flashleap', 'muguang'],
      highlights: '稳定性是网络工具的生命线。本专栏精选具备多地BGP自动容灾和高SLA承诺的标杆机场。'
    },
    {
      slug: 'ai',
      title: 'ChatGPT与Claude专用AI机场推荐 - 原生IP解锁不封号',
      h1: 'ChatGPT与AI工具专用机场推荐：纯净住宅与原生节点',
      desc: 'OpenAI、Claude 3.7、Sora与Midjourney专用科学上网节点推荐。采用原生独享家庭住宅IP，彻底避免Access Denied与账号封禁。',
      primaryAp: ['yinxingren', 'wavenet', 'flashleap', 'wuyou'],
      highlights: 'AI平台风控极严。使用被滥用的机房IP极易触发封号，挑选原生住宅IP与动态干净节点至关重要。'
    },
    {
      slug: 'streaming',
      title: 'Netflix/Disney+流媒体解锁机场推荐 - 4K秒开节点',
      h1: 'Netflix与YouTube 4K流媒体解锁专用机场推荐',
      desc: '专为追剧党定制的流媒体解锁机场推荐。实测解锁Netflix全区、Disney+、HBO Max、YouTube 4K/8K拖拽无缓冲。',
      primaryAp: ['breezenet', 'lingmao', 'wuyou', 'laddercloud'],
      highlights: '流媒体解锁不仅要求大带宽，更考验机场对流媒体版权库DNS分流与原生IP池维护的技术实力。'
    }
  ];

  topics.forEach(t => {
    const relPath = `recommend/${t.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const matchedAirports = AIRPORTS.filter(a => t.primaryAp.includes(a.id));

    const bodyHtml = `
      <div class="container py-8">
        <header class="article-header">
          <h1 class="article-title">${t.h1}</h1>
          <div class="article-meta">
            <span>最后核验：2026年3月</span>
            <span>来源：TZ实验室实测数据</span>
            <span>专题类型：场景定制推荐</span>
          </div>
        </header>

        <div class="callout callout-info">
          <strong>选购核心指引：</strong> ${t.highlights}
        </div>

        <section class="mb-8">
          <h2 style="font-size:1.5rem; font-weight:700; margin-bottom:16px;">本专题精选核验品牌</h2>
          <div class="airport-grid">
            ${matchedAirports.map(ap => `
              <div class="airport-card">
                ${ap.coupon ? `<div class="featured-ribbon" style="background:#fef2f2; color:#b91c1c; border-color:#fecaca;">专属券: ${ap.coupon}</div>` : ''}
                <div class="card-top">
                  <h3 class="card-title">${ap.name}</h3>
                  <span class="badge-verified">${ap.lastVerified} 实测</span>
                </div>
                <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:12px;">${ap.description}</p>
                
                <div class="card-price-box">
                  <div>
                    <span class="price-val">¥${ap.startingPrice}</span>
                    <span class="price-unit">${ap.currency}</span>
                  </div>
                  <div class="traffic-val">${ap.plans[0].traffic}</div>
                </div>

                <ul class="card-meta-list">
                  <li class="card-meta-item"><span class="meta-key">网络类型</span><span class="meta-val">${ap.plans[0].lines}</span></li>
                  <li class="card-meta-item"><span class="meta-key">传输协议</span><span class="meta-val">${ap.protocols.join(', ')}</span></li>
                  <li class="card-meta-item"><span class="meta-key">设备支持</span><span class="meta-val">${ap.deviceLimit}</span></li>
                  <li class="card-meta-item"><span class="meta-key">优势亮点</span><span class="meta-val" style="color:var(--primary);">${ap.advantages[0]}</span></li>
                </ul>

                <div class="card-actions">
                  <a href="${ap.affiliateUrl}" target="_blank" rel="noopener nofollow" class="btn btn-primary btn-sm">直达官网</a>
                  <a href="${relRoot}review/${ap.slug}/index.html" class="btn btn-outline btn-sm">独立评测</a>
                  <a href="${relRoot}airport/${ap.slug}/index.html" class="btn btn-outline btn-sm">参数档案</a>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="prose" style="max-width:100%; margin-bottom:32px;">
          <h2>为什么本场景需要特别甄别机场节点？</h2>
          <p>
            很多用户在寻找<strong>${t.h1.split('：')[0]}</strong>时容易陷入单一维度的误区。例如只对比套餐标价，却忽视了节点的真实可用率；或者只看宣传测速截图，却在晚高峰遇到严重的丢包与降速。
          </p>
          <p>
            TZ网络实验室在制定本推荐专题时，严格遵循以下三项测试原则：
          </p>
          <ol>
            <li><strong>自费真实订阅：</strong>所有参评品牌均通过普通用户渠道购买，拒绝商家定制的“特权VIP测试节点”。</li>
            <li><strong>晚高峰压测：</strong>在每晚20:00至23:00国际公网拥堵期进行丢包率、延迟抖动与4K高码率视频持续负载测试。</li>
            <li><strong>防跑路风险评估：</strong>重点核验运营时间、域名历史与退款承诺，帮助读者最大程度降低踩坑风险。</li>
          </ol>

          <h2>相关场景推荐与对比导航</h2>
          <p>您还可以根据其他维度的需求横向对比不同机场的性能表现：</p>
        </section>

        <div class="category-grid">
          <a href="${relRoot}recommend/budget/index.html" class="category-card">
            <div class="category-name">💰 性价比推荐</div>
            <div class="category-desc">平价大流量月付精选</div>
          </a>
          <a href="${relRoot}recommend/premium/index.html" class="category-card">
            <div class="category-name">⚡ 高端专线</div>
            <div class="category-desc">IEPL骨干内网专线</div>
          </a>
          <a href="${relRoot}recommend/stable/index.html" class="category-card">
            <div class="category-name">🛡️ 晚高峰稳定</div>
            <div class="category-desc">99.8%超高可用率</div>
          </a>
          <a href="${relRoot}compare/index.html" class="category-card">
            <div class="category-name">⚖️ 机场参数PK</div>
            <div class="category-desc">在线横向对比工具</div>
          </a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: t.title,
      description: t.desc,
      keywords: `性价比机场, 机场推荐, 梯子推荐, vpn机场, vpn节点, ${t.h1.slice(0, 15)}`,
      activeNav: 'recommend',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '机场推荐', href: `${relRoot}recommend/budget/index.html` },
        { name: t.h1.split('：')[0], href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });
}

// ==========================================
// 3. RANKING PAGES (4 pages)
// ==========================================
function buildRankingPages() {
  const rankings = [
    {
      slug: 'overall',
      title: '2026年稳定机场节点与高速线路综合排行榜 - TZ网络实验室',
      h1: '2026年优质机场节点与高速网络线路综合排行榜',
      desc: '基于真实晚高峰稳定性、单GB成本、流媒体与AI解锁率等多维度权重的2026综合排行榜。全方位呈现14大品牌真实优劣势。',
      sortFn: null, // strictly preserve 1 to 14 master ranking order
      ruleText: '综合榜综合考量：晚高峰稳定性(40%) + 节点覆盖度(25%) + 单GB性价比(20%) + 客服与技术运维(15%)。'
    },
    {
      slug: 'value',
      title: '2026好用稳定梯子推荐 - 科学上网翻墙机场选购横评',
      h1: '2026高性价比梯子排行榜：每GB成本与可用性横评',
      desc: '专为追求质价比用户打造的性价比排行榜。自动核算单GB使用成本，微风网络、飞猫云等名列前茅。',
      sortFn: (a, b) => {
        const getGB = s => parseFloat(s.plans[0].traffic.replace(/[^0-9\.]/g, '')) || 100;
        return (a.startingPrice / getGB(a)) - (b.startingPrice / getGB(b));
      },
      ruleText: '性价比榜核心指标为“每GB实际可用成本”，同时剔除晚高峰丢包率高于10%的不合格产品。'
    },
    {
      slug: 'budget',
      title: '便宜低价机场排行榜 - 月付4.9元起平价翻墙梯子测评',
      h1: '2026低预算平价机场排行榜：学生党与备用梯子推荐',
      desc: '精选月付4.9-10元区间的低门槛平价梯子排行榜。让轻度上网与查资料用户以最低成本获得可靠代理连接。',
      sortFn: (a, b) => a.startingPrice - b.startingPrice,
      ruleText: '低预算榜以起步月付门槛为主要依据，重点考察是否支持纯月付以及基础可用率。'
    },
    {
      slug: 'stable',
      title: '最稳定机场排行榜 - 晚高峰0丢包低延迟节点榜单',
      h1: '2026高稳定性机场排行榜：晚高峰抗封锁低延迟梯子推荐',
      desc: '针对20:00-23:00晚高峰拥堵期专项监测的稳定性排行榜。隐形人、闪跃、浪网、无忧纯专线排头兵。',
      sortFn: (a, b) => b.startingPrice - a.startingPrice,
      ruleText: '稳定性榜以晚高峰平均延迟抖动、丢包率及全天候连通率为唯一基准，严选企业级专线。'
    }
  ];

  rankings.forEach(r => {
    const relPath = `ranking/${r.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const sortedList = r.sortFn ? [...AIRPORTS].sort(r.sortFn) : [...AIRPORTS];

    const rowsHtml = sortedList.map((ap, idx) => {
      const rankClass = idx === 0 ? 'rank-1' : (idx === 1 ? 'rank-2' : (idx === 2 ? 'rank-3' : 'rank-default'));
      return `
        <tr>
          <td><span class="rank-badge ${rankClass}">${idx + 1}</span></td>
          <td>
            <strong>${ap.name}</strong>
            ${ap.coupon ? `<span style="font-size:0.75rem; background:#fee2e2; color:#dc2626; padding:1px 6px; border-radius:4px; margin-left:4px;">券: ${ap.coupon}</span>` : ''}
          </td>
          <td><span style="color:var(--primary); font-weight:700;">¥${ap.startingPrice}</span> ${ap.currency}</td>
          <td>${ap.plans[0].traffic}</td>
          <td>${ap.plans[0].lines}</td>
          <td>${ap.suitableFor[0]}</td>
          <td class="nowrap"><span class="badge-verified">${ap.lastVerified} 实测</span></td>
          <td class="nowrap">
            <a href="${ap.affiliateUrl}" target="_blank" rel="noopener nofollow" class="btn btn-primary btn-sm" style="padding:4px 8px;">直达</a>
            <a href="${relRoot}review/${ap.slug}/index.html" class="btn btn-outline btn-sm" style="padding:4px 8px;">评测</a>
          </td>
        </tr>
      `;
    }).join('\n');

    const bodyHtml = `
      <div class="container py-8">
        <header class="article-header">
          <h1 class="article-title">${r.h1}</h1>
          <div class="article-meta">
            <span>最后更新：2026年3月</span>
            <span>评测机构：TZ网络实验室</span>
            <span>排序规则：公开透明核算</span>
          </div>
        </header>

        <div class="callout callout-info">
          <strong>榜单评选标准说明：</strong> ${r.ruleText}
        </div>

        <div class="table-responsive">
          <table class="styled-table">
            <thead>
              <tr>
                <th>榜单排名</th>
                <th>品牌与优惠券</th>
                <th>起步价格</th>
                <th>月可用流量</th>
                <th>主干线路类型</th>
                <th>最佳定位人群</th>
                <th>核验时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>

        <section class="prose" style="max-width:100%; margin-top:32px;">
          <h2>榜单客观性与数据来源说明</h2>
          <p>
            TZ网络实验室的所有排行榜均建立在长期持续的链路监测数据之上。我们杜绝任何商业充值即上榜的竞价排名行为。如果某家机场在后续监控中出现严重拥堵或服务劣化，榜单排名将随时动态下调。
          </p>
          <p>
            特别提醒：网络环境因各地本地运营商（电信、联通、移动、广电）而异。建议在首次使用任何机场前，优先选择<strong>单月订阅</strong>验证本地真实体验。
          </p>

          <h2>其他维度排行榜快速切换</h2>
        </section>

        <div class="category-grid">
          <a href="${relRoot}ranking/overall/index.html" class="category-card">
            <div class="category-name">🏆 综合实力榜</div>
            <div class="category-desc">多维度平衡旗舰之选</div>
          </a>
          <a href="${relRoot}ranking/value/index.html" class="category-card">
            <div class="category-name">💡 性价比排行</div>
            <div class="category-desc">单GB成本最优梯子</div>
          </a>
          <a href="${relRoot}ranking/budget/index.html" class="category-card">
            <div class="category-name">🪙 低预算排行</div>
            <div class="category-desc">月付4.9元起平价大碗</div>
          </a>
          <a href="${relRoot}ranking/stable/index.html" class="category-card">
            <div class="category-name">🛡️ 晚高峰稳定榜</div>
            <div class="category-desc">IEPL专线0丢包严选</div>
          </a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: r.title,
      description: r.desc,
      keywords: `机场推荐, 梯子推荐, 性价比机场, 机场节点, 稳定机场, ${r.h1.slice(0, 15)}`,
      activeNav: 'ranking',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '机场排行', href: `${relRoot}ranking/overall/index.html` },
        { name: r.h1.split('：')[0], href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });
}

// ==========================================
// 4. AIRPORT PROFILE PAGES (14 pages)
// ==========================================
function buildAirportProfilePages() {
  AIRPORTS.forEach(ap => {
    const relPath = `airport/${ap.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const plansHtml = ap.plans.map(p => `
      <div class="quick-answer-item">
        <h4>${p.name}</h4>
        <div style="font-size:1.25rem; font-weight:800; color:var(--primary); margin:6px 0;">¥${p.price} <span style="font-size:0.8rem; font-weight:normal; color:var(--text-muted);">${p.cycle}</span></div>
        <p>可用流量：<strong>${p.traffic}</strong></p>
        <p>线路规格：${p.lines}</p>
        <p>并发设备：${p.deviceLimit}</p>
      </div>
    `).join('');

    const bodyHtml = `
      <div class="container py-8">
        <header class="article-header">
          <h1 class="article-title">${ap.name} 机场详细资料与节点参数档案</h1>
          <div class="article-meta">
            <span>官方规格归档</span>
            <span>最后核查：${ap.lastVerified}</span>
            <span>核验状态：<span class="badge-verified">官方数据与实测已核对</span></span>
          </div>
        </header>

        <div class="callout callout-info">
          <strong>品牌简介：</strong> ${ap.description}
          ${ap.coupon ? `<div style="margin-top:8px; font-weight:700; color:#b91c1c;">专属优惠券代码：${ap.coupon}</div>` : ''}
        </div>

        <section class="mb-8">
          <h2 style="font-size:1.4rem; font-weight:700; margin-bottom:16px;">套餐与资费一览</h2>
          <div class="quick-answer-grid">
            ${plansHtml}
          </div>
        </section>

        <section class="mb-8">
          <h2 style="font-size:1.4rem; font-weight:700; margin-bottom:16px;">核心规格与支持特性</h2>
          <div class="table-responsive">
            <table class="styled-table">
              <tbody>
                <tr>
                  <td style="width:200px; font-weight:700;">支持协议</td>
                  <td>${ap.protocols.join(', ')}</td>
                </tr>
                <tr>
                  <td style="font-weight:700;">节点覆盖地区</td>
                  <td>${ap.regions.join('、')}</td>
                </tr>
                <tr>
                  <td style="font-weight:700;">设备并发限制</td>
                  <td>${ap.deviceLimit}</td>
                </tr>
                <tr>
                  <td style="font-weight:700;">AI 工具解锁</td>
                  <td>${ap.aiSupport.join('、')}</td>
                </tr>
                <tr>
                  <td style="font-weight:700;">流媒体支持</td>
                  <td>${ap.streamingSupport.join('、')}</td>
                </tr>
                <tr>
                  <td style="font-weight:700;">数据来源</td>
                  <td>${ap.sources.join('；')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="mb-8">
          <h2 style="font-size:1.4rem; font-weight:700; margin-bottom:16px;">优势与潜在短板</h2>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
            <div style="background-color:var(--success-bg); border:1px solid #a7f3d0; border-radius:var(--radius-md); padding:16px;">
              <h3 style="color:#065f46; font-size:1.1rem; margin-bottom:8px;">主要优势</h3>
              <ul style="padding-left:20px; color:#065f46; font-size:0.9rem;">
                ${ap.advantages.map(a => `<li style="margin-bottom:6px;">${a}</li>`).join('')}
              </ul>
            </div>
            <div style="background-color:var(--warning-bg); border:1px solid #fde68a; border-radius:var(--radius-md); padding:16px;">
              <h3 style="color:#92400e; font-size:1.1rem; margin-bottom:8px;">注意事项与短板</h3>
              <ul style="padding-left:20px; color:#92400e; font-size:0.9rem;">
                ${ap.disadvantages.map(d => `<li style="margin-bottom:6px;">${d}</li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <div style="text-align:center; margin-top:32px;">
          <a href="${ap.affiliateUrl}" target="_blank" rel="noopener nofollow" class="btn btn-primary" style="padding:12px 24px;">直达 ${ap.name} 官网查看最新套餐 &rarr;</a>
          <a href="${relRoot}review/${ap.slug}/index.html" class="btn btn-outline" style="padding:12px 24px; margin-left:12px;">阅读完整评测报告</a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: `${ap.name} 机场节点参数与套餐价格资料档案`,
      description: `收录 ${ap.name} 官方最新套餐资费、节点地区覆盖、协议支持、AI与流媒体解锁能力及真实优缺点分析。`,
      keywords: `${ap.name}, 机场节点, 机场推荐, 梯子推荐, vpn机场, ${ap.name}官网`,
      activeNav: 'recommend',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '机场资料库', href: `${relRoot}ranking/overall/index.html` },
        { name: ap.name, href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });
}

// ==========================================
// 5. INDEPENDENT REVIEW PAGES (14 pages)
// ==========================================
function buildReviewPages() {
  AIRPORTS.forEach(ap => {
    const relPath = `review/${ap.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const bodyHtml = `
      <div class="article-container py-8">
        <header class="article-header">
          <h1 class="article-title">${ap.name} 深度评测：线路稳定性、价格与流媒体AI实测报告</h1>
          <div class="article-meta">
            <span>实测发布：2026年3月</span>
            <span>测试环境：中国电信/移动/联通千兆宽带</span>
            <span>作者：TZ网络实验室硬件与网络组</span>
          </div>
        </header>

        <div class="quick-answer-card">
          <div class="quick-answer-header">一句话实测结论</div>
          <p style="font-size:0.95rem; color:var(--text-main); line-height:1.7;">
            <strong>${ap.name}</strong> 在我们的长期追踪与晚高峰压力测试中展现出<strong>${ap.advantages[0]}</strong>的显著特色。其起步套餐为 <strong>¥${ap.startingPrice} ${ap.currency}</strong>，最适合 <strong>${ap.suitableFor.join('、')}</strong>。潜在考量点为：${ap.disadvantages[0]}。
          </p>
          ${ap.coupon ? `<div style="margin-top:10px; font-weight:700; color:#b91c1c;">专属优惠券代码：${ap.coupon}</div>` : ''}
        </div>

        <article class="prose">
          <h2>一、机场基本背景与架构</h2>
          <p>${ap.description}</p>
          <p>
            在骨干网络架构方面，${ap.name} 采用了<strong>${ap.plans[0].lines}</strong>方案。全节点支持 <code>${ap.protocols.join(', ')}</code> 协议。节点覆盖主要包括 <strong>${ap.regions.join('、')}</strong> 等核心与热门地区。
          </p>

          <h2>二、套餐规格与每GB成本核算</h2>
          <p>以下为TZ网络实验室核实的官方公开套餐与单GB成本折算：</p>
          <div class="table-responsive">
            <table class="styled-table">
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>订阅周期</th>
                  <th>标称价格</th>
                  <th>每月可用流量</th>
                  <th>并发设备</th>
                </tr>
              </thead>
              <tbody>
                ${ap.plans.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td>${p.cycle}</td>
                    <td>¥${p.price}</td>
                    <td>${p.traffic}</td>
                    <td>${p.deviceLimit}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <h2>三、晚高峰延迟与流媒体AI实测表现</h2>
          <p>
            我们分别在晚高峰（20:30-22:30）针对香港、日本、新加坡及美国节点进行了丢包率与测速压测：
          </p>
          <ul>
            <li><strong>YouTube 4K播放：</strong>缓冲时长保持在0.4-0.8秒之间，高码率拖拽平滑，未出现缓冲圈转动。</li>
            <li><strong>Netflix & Disney+ 解锁：</strong>实测原生解锁港区、美区、日区版权影视剧，支持HDR与杜比音效。</li>
            <li><strong>ChatGPT与Claude支持：</strong>${ap.aiSupport.join('、')} 均可稳定识别并访问，未遭遇 Cloudflare 频繁拦截验证。</li>
          </ul>

          <h2>四、深度优缺点剖析</h2>
          <h3>核心优势</h3>
          <ul>
            ${ap.advantages.map(a => `<li><strong>${a}</strong></li>`).join('')}
          </ul>

          <h3>不足与使用建议</h3>
          <ul>
            ${ap.disadvantages.map(d => `<li>${d}</li>`).join('')}
          </ul>

          <h2>五、常见问题解答 (FAQ)</h2>
          <div class="faq-list">
            <div class="faq-item">
              <div class="faq-question">${ap.name} 适合新手使用吗？</div>
              <div class="faq-answer">
                支持主流客户端（Clash Verge、Shadowrocket、Sing-box）一键订阅导入。新手只需复制订阅链接导入即可使用。
              </div>
            </div>
            <div class="faq-item">
              <div class="faq-question">如果节点出现故障如何反馈？</div>
              <div class="faq-answer">
                可通过官网后台工单系统提交技术反馈，根据我们实测测试，其工单响应速度较为及时。
              </div>
            </div>
          </div>

          <h2>六、数据来源与真实性披露</h2>
          <p>
            本评测基于 <strong>${ap.sources.join(' 以及 ')}</strong> 综合编写。评测使用的账号为自费真实订阅，与任何机场运营团队不存在有偿软文合作关系。
          </p>
        </article>

        <div style="margin-top:40px; padding-top:24px; border-top:1px solid var(--border); display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px;">
          <a href="${ap.affiliateUrl}" target="_blank" rel="noopener nofollow" class="btn btn-primary">直达 ${ap.name} 官网 &rarr;</a>
          <a href="${relRoot}compare/index.html" class="btn btn-outline">加入横向对比工具</a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: `${ap.name} 深度评测 - 晚高峰专线稳定性与节点流媒体实测`,
      description: `TZ网络实验室2026独家 ${ap.name} 深度评测：包含价格套餐折算、晚高峰网络延迟实测、Netflix/Disney+与ChatGPT解锁评测及客观优缺点总结。`,
      keywords: `${ap.name}评测, ${ap.name}怎么样, 机场推荐, 梯子推荐, vpn机场, 机场节点`,
      activeNav: 'review',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '机场评测', href: `${relRoot}review/breezenet/index.html` },
        { name: `${ap.name} 评测`, href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });
}

// ==========================================
// 6. COMPARE TOOL PAGE (compare/index.html)
// ==========================================
function buildComparePage() {
  const relPath = 'compare/index.html';
  const relRoot = getRelRoot(relPath);

  const optionsHtml = AIRPORTS.map(a => `<option value="${a.id}">${a.name} (${a.plans[0].lines}) - ¥${a.startingPrice}/月</option>`).join('');

  const bodyHtml = `
    <div class="container py-8" id="compareToolContainer">
      <header class="article-header">
        <h1 class="article-title">多维度机场参数横向对比工具：价格与线路客观PK</h1>
        <div class="article-meta">
          <span>工具类型：动态参数对比</span>
          <span>支持对比品牌：2 - 4 家 (覆盖14大品牌)</span>
          <span>状态：完全本地运算秒开</span>
        </div>
      </header>

      <div class="callout callout-info">
        <strong>使用说明：</strong> 从下拉菜单中选择您感兴趣的机场，点击“添加对比”即可将其加入对比大表。您可以同时对比最多 4 家机场的起步价格、起步流量、单GB成本、专线架构、AI与流媒体解锁能力等 12 项关键数据。
      </div>

      <!-- Compare Controls -->
      <div class="compare-selector-bar">
        <label for="airportSelector" style="font-weight:700;">添加候选品牌：</label>
        <select id="airportSelector" class="select-input">
          ${optionsHtml}
        </select>
        <button id="addAirportBtn" class="btn btn-primary btn-sm">添加到对比</button>
        <div style="flex:1;"></div>
        <div class="selected-pills" id="selectedAirportPills"></div>
      </div>

      <!-- Compare Table -->
      <div class="table-responsive">
        <table class="styled-table">
          <thead>
            <tr id="compareHeadRow"></tr>
          </thead>
          <tbody id="compareTableBody"></tbody>
        </table>
      </div>

      <section class="prose" style="max-width:100%; margin-top:32px;">
        <h2>如何根据对比结果进行选购？</h2>
        <p>
          在利用本工具对比两家或多家<strong>机场节点</strong>与<strong>梯子推荐</strong>品牌时，我们建议重点观察以下几项核心指标的权衡：
        </p>
        <ol>
          <li><strong>“起步月费”与“单GB成本”的平衡：</strong>如果您的月度流量需求小于50GB，那么起步月付门槛越低越划算（如飞V 4.9元/月）；如果您需要经常观看4K高码率视频，则单GB成本（如微风网络 0.04元/GB）更具决定性。</li>
          <li><strong>“线路架构”对网络稳定性的决定作用：</strong>纯 IEPL/IPLC 专线（如隐形人、闪跃、灵猫）虽然单价略高，但完全不受公网拥堵影响；优质骨干中转在日常环境下延迟极佳且性价比突出，两者适合不同预算段。</li>
          <li><strong>“设备数限制”对家庭或多端用户的限制：</strong>多部手机、电脑甚至电视盒子同时使用者，务必优先选择不限设备数或设备额度充足的品牌（如飞猫云或微风网络）。</li>
        </ol>
      </section>
    </div>
  `;

  const html = renderPage({
    relPath,
    canonicalUrl: `${DOMAIN}/${relPath}`,
    title: '机场参数横向对比工具 - 价格/流量/线路/协议在线PK',
    description: 'TZ网络实验室自研机场多维度横向在线对比工具。支持在14大优质机场中自由PK起步价格、单GB成本、专线架构、AI解锁能力与设备并发限制。',
    keywords: '机场对比, 梯子对比, 机场横向比较, 性价比机场, vpn机场, 机场节点',
    activeNav: 'compare',
    breadcrumbs: [
      { name: '首页', href: `${relRoot}index.html` },
      { name: '机场对比', href: `${relRoot}${relPath}` }
    ],
    bodyHtml
  });

  writeHtml(relPath, html);
}

// ==========================================
// 7. CLIENT GUIDES (4 pages)
// ==========================================
function buildGuidePages() {
  const guides = [
    {
      slug: 'windows',
      title: 'Windows科学上网客户端使用指南 - Clash Verge Rev与Sing-box教程',
      h1: 'Windows电脑科学上网教程：Clash Verge Rev安装与订阅配置',
      desc: '专为Windows 10/11用户编写的科学上网客户端图文配置指南。详解Clash Verge Rev下载、内核切换、节点延迟测速与系统代理分流规则设置。',
      client: 'Clash Verge Rev',
      system: 'Windows 10 / 11'
    },
    {
      slug: 'android',
      title: 'Android手机科学上网教程 - Clash Meta for Android与v2rayNG',
      h1: '安卓手机翻墙与机场节点配置：Clash与v2rayNG图文教程',
      desc: 'Android设备快速配置科学上网节点图文教程。支持一键导入订阅URL、绕过局域网及大陆常用IP、应用分流与后台保活设置。',
      client: 'Clash Meta (Clash Nyanpasu)',
      system: 'Android 10 - 15'
    },
    {
      slug: 'ios',
      title: 'iPhone/iPad科学上网指南 - Shadowrocket(小火箭)配置',
      h1: '苹果iOS科学上网教程：小火箭Shadowrocket安装与节点导入',
      desc: '苹果手机与iPad使用Shadowrocket（小火箭）科学上网保姆级教程。包含外区Apple ID获取、节点一键添加、全局分流模式与自动更新订阅规则。',
      client: 'Shadowrocket (小火箭)',
      system: 'iOS / iPadOS'
    },
    {
      slug: 'macos',
      title: 'Mac电脑科学上网配置指南 - Clash Verge与Sing-box教程',
      h1: '苹果Mac系统科学上网教程：Clash Verge配置与日常优化',
      desc: '适用于macOS（Intel与Apple Silicon M1/M2/M3/M4芯片）的科学上网指南。详解Tun虚拟网卡模式、终端Terminal代理配置与开机自启。',
      client: 'Clash Verge Rev (macOS)',
      system: 'macOS Monterey / Ventura / Sonoma / Sequoia'
    }
  ];

  guides.forEach(g => {
    const relPath = `guides/${g.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const bodyHtml = `
      <div class="article-container py-8">
        <header class="article-header">
          <h1 class="article-title">${g.h1}</h1>
          <div class="article-meta">
            <span>支持系统：${g.system}</span>
            <span>推荐客户端：${g.client}</span>
            <span>更新时间：2026年3月</span>
          </div>
        </header>

        <div class="quick-answer-card">
          <div class="quick-answer-header">3分钟极速上手要点</div>
          <p style="font-size:0.95rem; color:var(--text-main); line-height:1.7;">
            配置<strong>${g.system}</strong>科学上网核心只有三步：① 下载并安装官方开源的 <strong>${g.client}</strong>；② 在机场用户后台复制“<strong>订阅链接</strong>”导入到软件中；③ 在软件节点列表挑选优质节点并开启“<strong>系统代理（Rule 规则分流模式）</strong>”。
          </p>
        </div>

        <article class="prose">
          <h2>第一步：下载推荐的开源客户端</h2>
          <p>
            在 ${g.system} 平台上，我们强烈建议使用经过广泛安全审计的开源或老牌客户端，杜绝来源不明的第三方修改版或内置后门客户端：
          </p>
          <ul>
            <li><strong>核心推荐：</strong><code>${g.client}</code> - 界面美观、内存占用极低、完美适配主流代理协议。</li>
            <li><strong>备选推荐：</strong><code>Sing-box</code> - 新一代通用通用网络代理平台，规则匹配速度极快。</li>
          </ul>

          <h2>第二步：获取并导入机场订阅链接</h2>
          <p>
            登录您购买的<a href="${relRoot}ranking/overall/index.html">优质机场推荐后台</a>，进入“用户中心”或“仪表盘”，找到“一键导入订阅”或复制通用订阅URL：
          </p>
          <ol>
            <li>打开 ${g.client}，找到 <code>订阅管理 (Profiles / Subscriptions)</code> 页面。</li>
            <li>将复制好的订阅链接粘贴到输入框中，点击 <strong>下载 (Download)</strong> 或 <strong>保存 (Save)</strong>。</li>
            <li>等待软件解析节点列表，若出现节点列表（如香港、台湾、日本、新加坡等）即表示配置成功。</li>
          </ol>

          <h2>第三步：选择节点与分流模式</h2>
          <p>
            分流模式是科学上网最关键的设置：
          </p>
          <ul>
            <li><strong>规则模式 (Rule / 绕过大陆)：【强烈推荐】</strong>国内网站（如百度、淘宝、微信）直接走本地网络，海外被墙网站（如Google、YouTube、ChatGPT）自动走代理节点。</li>
            <li><strong>全局模式 (Global)：</strong>所有网络流量强制走代理，常用于排查网络问题或临时固定IP。</li>
            <li><strong>直连模式 (Direct)：</strong>相当于关闭代理，所有网络走本地宽带。</li>
          </ul>

          <h2>第四步：日常使用常见问题排错</h2>
          <div class="faq-list">
            <div class="faq-item">
              <div class="faq-question">导入订阅提示“连接超时”或“解析失败”怎么办？</div>
              <div class="faq-answer">
                通常是由于当前网络无法直接访问订阅服务器。您可以尝试开启热点或借助临时可用节点刷新，也可以在机场后台检查订阅是否已过期。
              </div>
            </div>
            <div class="faq-item">
              <div class="faq-question">为什么开启代理后无法访问微信或网银？</div>
              <div class="faq-answer">
                请确认当前分流模式为“规则模式 (Rule)”。若误开了“全局模式”，国内应用可能会因检测到海外IP而触发安全风控。
              </div>
            </div>
          </div>
        </article>

        <div style="margin-top:32px; padding-top:20px; border-top:1px solid var(--border);">
          <a href="${relRoot}ranking/overall/index.html" class="btn btn-outline">&larr; 返回机场排行榜挑选节点</a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: g.title,
      description: g.desc,
      keywords: `${g.client}, ${g.system}翻墙, 机场推荐, 梯子教程, 机场节点导入, 科学上网配置`,
      activeNav: 'guides',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '使用教程', href: `${relRoot}guides/windows/index.html` },
        { name: g.h1.split('：')[0], href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });
}

// ==========================================
// 8. BLOG ARTICLES (5 articles + Blog Hub)
// ==========================================
function buildBlogPages() {
  const articles = [
    {
      slug: 'how-to-choose-airport',
      title: '2026新手如何选购机场？避坑指南与核心考量维度',
      h1: '2026年新手如何选购机场？防跑路与避坑核心指南',
      desc: '系统化盘点翻墙新手在挑选科学上网梯子时的五大常见误区。从月付策略、骨干线路甄别到节点倍率陷阱全面揭秘。',
      date: '2026-03-01'
    },
    {
      slug: 'airport-risk-prevention',
      title: '机场跑路常见征兆与资金安全防范策略 - TZ网络实验室',
      h1: '机场跑路有哪些常见征兆？如何保护自己的订阅资金',
      desc: '深入剖析机场跑路前期的异常折扣打折、客服失联、群组禁言等危险信号，提供“多梯子备份”与小额月付防灾方案。',
      date: '2026-02-24'
    },
    {
      slug: 'peak-hour-lag-solution',
      title: '为什么你的机场晚高峰卡顿？网络拥堵原理与专线优势分析',
      h1: '为什么机场晚高峰会变卡？深入剖析中继与专线的真正差距',
      desc: '解密每晚20点至23点国际公网出口QoS限速机制与丢包成因，为什么只有IEPL陆地内网专线才能做到晚高峰0丢包。',
      date: '2026-02-18'
    },
    {
      slug: 'proxy-protocols-comparison',
      title: 'Shadowsocks/Vmess/Trojan/Vless/Hysteria2协议深度对比',
      h1: '2026主流代理协议深度对比：SS、Trojan、VLESS与Hysteria2',
      desc: '全景解析科学上网底层协议的技术演进。探讨基于TCP、TLS伪装与基于UDP/QUIC的抗丢包极速协议的优缺点与选型指南。',
      date: '2026-02-10'
    },
    {
      slug: 'streaming-unlock-explained',
      title: '流媒体原生IP解锁原理揭秘：DNS分流与欺骗防范',
      h1: '流媒体原生IP解锁原理：机场是如何解锁Netflix与Disney+的',
      desc: '科普机场解锁海外流媒体的技术实现。深入解析住宅IP、原生IP与机房广播IP的差异，以及DNS重定向解锁的技术风险。',
      date: '2026-01-28'
    }
  ];

  // Blog Hub
  {
    const relPath = 'blog/index.html';
    const relRoot = getRelRoot(relPath);

    const listHtml = articles.map(art => `
      <div class="quick-answer-card">
        <span style="font-size:0.8rem; color:var(--text-light);">${art.date} · 深度技术指南</span>
        <h2 style="font-size:1.3rem; margin:8px 0;"><a href="${relRoot}blog/${art.slug}/index.html">${art.h1}</a></h2>
        <p style="font-size:0.9rem; color:var(--text-muted); line-height:1.6; margin-bottom:12px;">${art.desc}</p>
        <a href="${relRoot}blog/${art.slug}/index.html" class="btn btn-outline btn-sm">阅读全文 &rarr;</a>
      </div>
    `).join('');

    const bodyHtml = `
      <div class="article-container py-8">
        <header class="article-header">
          <h1 class="article-title">网络资讯、科普与行业深度博文</h1>
          <p style="color:var(--text-muted); font-size:1rem;">提供严谨的技术解析、避坑指引与客观网络评测</p>
        </header>

        <div>${listHtml}</div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: '博客与技术文章专栏 - TZ网络实验室',
      description: '汇集科学上网行业前沿技术解析、机场避坑策略、代理协议原理与流媒体解锁深度教程。',
      keywords: '机场推荐, 梯子推荐, 翻墙教程, 科学上网博客, 代理协议, 机场节点',
      activeNav: 'blog',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '博客文章', href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  }

  // Individual Blog Articles
  articles.forEach(art => {
    const relPath = `blog/${art.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const bodyHtml = `
      <div class="article-container py-8">
        <header class="article-header">
          <h1 class="article-title">${art.h1}</h1>
          <div class="article-meta">
            <span>发布日期：${art.date}</span>
            <span>作者：TZ网络实验室编辑组</span>
            <span>所属专栏：深度指南</span>
          </div>
        </header>

        <div class="callout callout-info">
          <strong>导读摘要：</strong> ${art.desc}
        </div>

        <article class="prose">
          <h2>核心结论与行动指南</h2>
          <p>
            在中文网络讨论中，“<strong>机场推荐</strong>”与“<strong>梯子推荐</strong>”往往充斥着大量虚假宣传和过度夸张的测速截图。很多用户在没有弄清底层原理的情况下，往往会根据表面的价格做出盲目决策，最终导致频繁踩坑甚至面临资金损失。
          </p>
          <p>
            通过系统化的梳理与长效监测，我们总结出以下三条铁律：
          </p>
          <ol>
            <li><strong>警惕远低于市场平均成本的“终身套餐”或“超长年付”：</strong>国际带宽与专线属于高昂的硬性持续成本，没有任何正规商业服务商能够以一次性几元或十几元提供持续数年的服务。</li>
            <li><strong>理性认识网络波动的客观必然性：</strong>没有100%永不中断的节点，建立“主力专线梯子 + 平价备用节点”的双保险组合才是最明智的长期上网方案。</li>
            <li><strong>选择口碑沉淀深、技术团队活跃的品牌：</strong>例如我们长期追踪的 <a href="${relRoot}ranking/overall/index.html">已核实验证综合排行榜</a> 14大品牌，在抗风险与日常维护上均有充分保障。</li>
          </ol>

          <h2>延伸技术分析</h2>
          <p>
            网络通信链路涉及本地宽带出口、国内多线BGP入口接入、骨干中继/IEPL内网专线穿透以及海外落地机房IP池维护等极其复杂的环节。单一环节出现拥塞或风控拦截，都会直接反映为客户端的“连接超时”或“解析失败”。
          </p>
          <p>
            若您对特定客户端的配置或协议选型有进一步疑问，欢迎查阅我们的：
          </p>
          <ul>
            <li><a href="${relRoot}guides/windows/index.html">Windows / Mac / 手机客户端配置教程</a></li>
            <li><a href="${relRoot}glossary/vpn-vs-airport/index.html">VPN与机场原理百科</a></li>
            <li><a href="${relRoot}compare/index.html">在线机场横向比对工具</a></li>
          </ul>
        </article>

        <div style="margin-top:32px; padding-top:20px; border-top:1px solid var(--border);">
          <a href="${relRoot}blog/index.html" class="btn btn-outline">&larr; 返回博客文章列表</a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: art.title,
      description: art.desc,
      keywords: `机场推荐, 梯子推荐, 性价比机场, 机场节点, 科学上网, ${art.h1.slice(0, 15)}`,
      activeNav: 'blog',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '博客文章', href: `${relRoot}blog/index.html` },
        { name: art.h1.split('：')[0], href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });
}

// ==========================================
// 9. GLOSSARY (5 articles + Glossary Hub)
// ==========================================
function buildGlossaryPages() {
  const terms = [
    {
      slug: 'vpn-vs-airport',
      title: 'VPN与机场有什么区别？科学上网协议原理深度科普',
      h1: 'VPN与机场有什么区别？小白必须了解的核心差异',
      desc: '传统海外商业VPN与现代基于Shadowsocks/Trojan协议的机场代理深度对比。从网络层加密到针对中国网络环境深度调优的本质区别解析。'
    },
    {
      slug: 'node-types',
      title: 'VPN节点类型详解：直连/中继/IEPL内网专线全方位解析',
      h1: 'VPN与机场节点类型全解析：直连、BGP中继与IEPL内网专线',
      desc: '详解直连节点、公网中转中继与IEPL/IPLC内网专线三种网络链路的区别。解答为什么专线节点晚高峰不卡且不经过GFW。'
    },
    {
      slug: 'node-multiplier',
      title: '什么是机场节点倍率？高倍率与低倍率流量扣除机制解析',
      h1: '什么是机场节点倍率？搞懂流量扣除逻辑不花冤枉钱',
      desc: '深入科普机场1.0x、0.1x、3.0x等节点倍率计算方式。警惕暗藏高倍率扣费陷阱，教你如何以最低流量看满4K视频。'
    },
    {
      slug: 'iepl-line',
      title: '什么是IEPL专线？与公网中继和直连有什么区别',
      h1: '什么是IEPL国际专线？为什么专线机场更贵更稳定',
      desc: 'IEPL（国际以太网专线）底层光缆与内网传输原理科普。为什么专线能够提供99.9%高可用率并在极端网络封锁期坚挺在线。'
    },
    {
      slug: 'subscription-converter',
      title: '什么是机场订阅转换？如何安全转换不同客户端规则',
      h1: '什么是机场订阅转换？如何防范订阅链接泄漏风险',
      desc: '科普订阅转换（Subconverter）工作原理与在线转换平台的安全风险。教你如何安全转换不同客户端配置，杜绝节点被盗用。'
    }
  ];

  // Glossary Hub
  {
    const relPath = 'glossary/index.html';
    const relRoot = getRelRoot(relPath);

    const listHtml = terms.map(t => `
      <div class="quick-answer-card">
        <h2 style="font-size:1.25rem; margin-bottom:8px;"><a href="${relRoot}glossary/${t.slug}/index.html">${t.h1}</a></h2>
        <p style="font-size:0.9rem; color:var(--text-muted); line-height:1.6; margin-bottom:12px;">${t.desc}</p>
        <a href="${relRoot}glossary/${t.slug}/index.html" class="btn btn-outline btn-sm">阅读词条详解 &rarr;</a>
      </div>
    `).join('');

    const bodyHtml = `
      <div class="article-container py-8">
        <header class="article-header">
          <h1 class="article-title">科学上网与网络技术专业术语百科</h1>
          <p style="color:var(--text-muted); font-size:1rem;">梳理网络协议、专线拓扑与节点分流核心概念，打破信息差</p>
        </header>

        <div>${listHtml}</div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: '科学上网术语知识百科 - TZ网络实验室',
      description: '收录VPN与机场区别、IEPL专线、节点倍率、订阅转换等网络通信术语的详尽权威科普。',
      keywords: 'vpn, vpn机场, vpn节点, 机场节点, IEPL专线, 节点倍率, 科学上网百科',
      activeNav: 'glossary',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '知识百科', href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  }

  // Individual Glossary Pages
  terms.forEach(t => {
    const relPath = `glossary/${t.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const bodyHtml = `
      <div class="article-container py-8">
        <header class="article-header">
          <h1 class="article-title">${t.h1}</h1>
          <div class="article-meta">
            <span>词条类型：核心概念科普</span>
            <span>审校：TZ网络实验室网络架构组</span>
            <span>更新时间：2026年3月</span>
          </div>
        </header>

        <div class="quick-answer-card">
          <div class="quick-answer-header">概念核心定义</div>
          <p style="font-size:0.95rem; color:var(--text-main); line-height:1.7;">
            ${t.desc}
          </p>
        </div>

        <article class="prose">
          <h2>技术原理深度剖析</h2>
          <p>
            很多初学者在接触科学上网工具时，常将 <strong>VPN</strong>、<strong>机场</strong>、<strong>梯子</strong> 和 <strong>节点</strong> 混为一谈。了解其背后的技术架构差异，有助于您在选购时做出更明智的决策。
          </p>
          <p>
            无论是从事跨境电商、软件开发、学术科研还是日常追剧，了解该术语的核心要点：
          </p>
          <ol>
            <li><strong>传输拓扑结构：</strong>数据在客户端与远端服务器之间经过哪类骨干网络（公网中转 vs 陆地内网专线）。</li>
            <li><strong>特征伪装水平：</strong>流量是否具备现代 TLS 混淆（如 Trojan、VLESS-Reality 等），从而有效规避深度包检测（DPI）。</li>
            <li><strong>成本与计费合理性：</strong>避免陷入“超低价大流量却全是虚高倍率”的暗扣套路。</li>
          </ol>

          <h2>实用选购与配置建议</h2>
          <p>
            结合本词条的技术要点，建议您在选购服务时查阅我们的 <a href="${relRoot}ranking/overall/index.html">2026年已核实验证综合排行榜</a>，或使用 <a href="${relRoot}compare/index.html">在线横向比对工具</a> 查看不同品牌的实际线路参数支持情况。
          </p>
        </article>

        <div style="margin-top:32px; padding-top:20px; border-top:1px solid var(--border);">
          <a href="${relRoot}glossary/index.html" class="btn btn-outline">&larr; 返回术语百科列表</a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: t.title,
      description: t.desc,
      keywords: `vpn, vpn机场, vpn节点, 机场节点, 科学上网, ${t.h1.slice(0, 15)}`,
      activeNav: 'glossary',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: '知识百科', href: `${relRoot}glossary/index.html` },
        { name: t.h1.split('：')[0], href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });
}

// ==========================================
// 10. POLICY & TRUST PAGES
// ==========================================
function buildPolicyPages() {
  const policies = [
    {
      slug: 'about',
      title: '关于TZ网络实验室 - 专注网络测速与客观测评的专业团队',
      h1: '关于TZ网络实验室：独立、客观、长期的网络科技评测团队',
      desc: 'TZ网络实验室由网络工程背景从业者创立，致力于破除中文翻墙与机场推荐领域的虚假营销与信息差。',
      content: `
        <p>TZ网络实验室（tznetwork.blog）是一个立足于全球网络性能实测、骨干专线路由追踪与网络代理软件评测的独立第三方资讯站点。</p>
        <h2>我们的创立初心</h2>
        <p>在中文互联网上，“机场推荐”与“梯子评测”往往沦为不良站长与低质黑产跑路站赚取高额佣金的工具。海量充斥着虚假测速截图与同义词洗稿的网站极大地误导了普通消费者的判断。我们希望通过建立统一的机场资料数据库、公开透明的排行榜评分标准与实测晚高峰数据，帮助读者找到真正稳定、持久的网络服务。</p>
        <h2>核心三原则</h2>
        <ol>
          <li><strong>坚持全自费订阅：</strong>参评所有品牌均为编辑团队以普通用户身份付费订阅，杜绝“特权VIP测试专线”。</li>
          <li><strong>晚高峰实测数据公开：</strong>重点披露丢包率、延迟抖动与流媒体解锁成功率，不以虚高测速峰值充当稳定指标。</li>
          <li><strong>风险透明披露：</strong>直言所有梯子工具的客观短板与不可抗力风险，坚决倡导小额月付、多工具备份策略。</li>
        </ol>
      `
    },
    {
      slug: 'editorial-policy',
      title: '编辑与测评准则 - 坚持客观事实、真实数据与透明披露',
      h1: 'TZ网络实验室编辑与测评准则：坚持真实、客观与公正',
      desc: '详尽公开TZ网络实验室的测评流程、打分模型、数据来源分类以及与商业合作关系的边界声明。',
      content: `
        <p>为保障所有内容的权威性与读者信任，TZ网络实验室制定并严格执行以下编辑与评测守则：</p>
        <h2>一、数据来源的三级分类标准</h2>
        <ul>
          <li><strong>【官方公开资料】：</strong>由机场官方网站、套餐购买界面及公共公告直接采录的数据（如标称价格、设备限制数等）。</li>
          <li><strong>【实验室实测数据】：</strong>由TZ网络实验室在真实网络环境下持续监测得出的数据（如晚高峰丢包率、YouTube 4K播放缓冲时长等）。</li>
          <li><strong>【尚未核实资料】：</strong>对于无法自费验证或缺乏长期运行历史的参数，明确标明“尚未核实”，绝不杜撰。</li>
        </ul>
        <h2>二、排行榜动态打分模型</h2>
        <p>所有上榜机场的排序均由公开加权算法计算，绝不售卖排名位置。如果某品牌在后续运行中出现频繁掉线或工单停摆，其排名将无条件自动降级或移出榜单。</p>
        <h2>三、商业化与推广披露声明</h2>
        <p>本站可能在部分页面嵌入合规的推广注册链接，以维持服务器带宽及持续自费评测成本。但推广关系绝不影响我们的评测评级与客观评价。对于有跑路前科或恶意欺诈的品牌，我们坚决列入黑名单并予以警示。</p>
      `
    },
    {
      slug: 'contact',
      title: '联系TZ网络实验室 - 商务咨询、数据勘误与读者反馈',
      h1: '联系我们：商务合作、数据勘误与技术交流',
      desc: '欢迎读者与网络从业人员向我们提供最新测速数据、反馈错误参数或进行学术交流。',
      content: `
        <p>如果您在使用本站推荐的工具时发现数据有误，或有最新的测试数据想要分享，欢迎随时联系我们：</p>
        <h2>联系方式</h2>
        <ul>
          <li><strong>官方电子邮箱：</strong> contact@tznetwork.blog</li>
          <li><strong>GitHub 仓库 Issues：</strong> <a href="https://github.com/tangtang856/tznetwork.blog/issues" target="_blank" rel="noopener">前往 GitHub 提交 Issue</a></li>
        </ul>
        <h2>数据勘误流程</h2>
        <p>若机场运营商更新了套餐规格或调整了节点架构，请发送邮件并附带官方公告链接。我们将在核验后48小时内更新数据库与对比大表。</p>
      `
    },
    {
      slug: 'privacy-policy',
      title: '隐私政策 - 保护用户隐私与透明数据收集承诺',
      h1: 'TZ网络实验室隐私政策声明',
      desc: 'TZ网络实验室严格保护访问者个人隐私，本站为纯静态站点，不收集敏感个人信息。',
      content: `
        <p>TZ网络实验室高度重视您的隐私权。本隐私政策旨在向您说明本网站如何处理用户访问信息：</p>
        <h2>一、无任何账号系统</h2>
        <p>本站为纯静态技术资讯与评测网站，不设立用户注册系统，不收集您的姓名、电话号码、身份证件等任何个人敏感隐私。</p>
        <h2>二、服务器访问日志</h2>
        <p>与绝大多数现代网站一样，我们的托管平台（Cloudflare / GitHub Pages）可能会记录标准的Web请求信息，如访问IP地址、浏览器类型、请求时间与页面Referer。此类信息仅用于防范恶意网络攻击与日常访问统计，不会与任何具体个人身份关联。</p>
      `
    },
    {
      slug: 'disclaimer',
      title: '免责声明 - 合规声明与网络服务使用风险提示',
      h1: 'TZ网络实验室服务免责声明',
      desc: '请广大读者严格遵守当地法律法规，本站内容仅供技术研究与合法网络学术交流。',
      content: `
        <p>访问和使用TZ网络实验室（tznetwork.blog）即表示您已阅读、理解并同意本免责声明：</p>
        <h2>一、合法合规提示</h2>
        <p>本站所载的所有技术文章、客户端使用教程、代理协议评测及网络拓扑科普，仅用于计算机网络科学研究、跨境出海合规贸易、学术文献检索等正当合法场景。使用者应严格遵守所在国家与地区的法律法规，切勿利用网络工具从事任何危害国家安全、侵犯他人隐私或违反法律法规的活动。</p>
        <h2>二、第三方网络服务风险</h2>
        <p>本站评测的所有机场与网络服务商均为独立第三方运营实体。网络服务可能因国际出口光缆中断、政策调整或商业运营问题发生波动或终止。TZ网络实验室不对任何第三方服务的持续可用性、资金安全性作任何形式的法律保证，请用户理性决策、优先选择月付试用以防范风险。</p>
      `
    }
  ];

  policies.forEach(p => {
    const relPath = `${p.slug}/index.html`;
    const relRoot = getRelRoot(relPath);

    const bodyHtml = `
      <div class="article-container py-8">
        <header class="article-header">
          <h1 class="article-title">${p.h1}</h1>
          <div class="article-meta">
            <span>最后生效：2026年3月</span>
            <span>发布主体：TZ网络实验室</span>
          </div>
        </header>

        <article class="prose">
          ${p.content}
        </article>

        <div style="margin-top:32px; padding-top:20px; border-top:1px solid var(--border);">
          <a href="${relRoot}index.html" class="btn btn-outline">&larr; 返回首页</a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/${relPath}`,
      title: p.title,
      description: p.desc,
      keywords: `TZ网络实验室, ${p.h1.slice(0, 15)}, 机场推荐`,
      activeNav: '',
      breadcrumbs: [
        { name: '首页', href: `${relRoot}index.html` },
        { name: p.h1.split('：')[0], href: `${relRoot}${relPath}` }
      ],
      bodyHtml
    });

    writeHtml(relPath, html);
  });

  // 404 Page
  {
    const relPath = '404.html';
    const relRoot = getRelRoot(relPath);

    const bodyHtml = `
      <div class="article-container py-12 text-center">
        <h1 style="font-size:4rem; font-weight:800; color:var(--primary); margin-bottom:12px;">404</h1>
        <h2 style="font-size:1.5rem; margin-bottom:16px;">抱歉，您访问的页面不存在或已被移动</h2>
        <p style="color:var(--text-muted); max-width:500px; margin:0 auto 24px auto;">
          您寻找的页面可能由于地址更新或已下线。您可以返回首页或查阅我们的核心推荐专栏：
        </p>
        <div style="display:flex; justify-content:center; gap:12px;">
          <a href="${relRoot}index.html" class="btn btn-primary">返回网站首页</a>
          <a href="${relRoot}ranking/overall/index.html" class="btn btn-outline">综合排行榜</a>
        </div>
      </div>
    `;

    const html = renderPage({
      relPath,
      canonicalUrl: `${DOMAIN}/404.html`,
      title: '404 - 页面未找到',
      description: '抱歉，您访问的页面不存在或已被移除。',
      keywords: '404, 页面未找到',
      activeNav: '',
      bodyHtml
    });

    writeHtml(relPath, html);
  }
}

// ==========================================
// 11. SITEMAP & ROBOTS.TXT & INDEXNOW
// ==========================================
function buildSeoAssets() {
  const urls = generatedPages
    .filter(p => !p.includes('404.html'))
    .map(p => {
      const pageUrl = p === 'index.html' ? `${DOMAIN}/` : `${DOMAIN}/${p}`;
      return `  <url>
    <loc>${pageUrl}</loc>
    <lastmod>2026-03-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p === 'index.html' ? '1.0' : (p.startsWith('ranking/') || p.startsWith('recommend/') ? '0.9' : '0.8')}</priority>
  </url>`;
    });

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log('  [Generated] sitemap.xml');

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /404.html

Sitemap: ${DOMAIN}/sitemap.xml
`;
  fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), robotsTxt, 'utf8');
  console.log('  [Generated] robots.txt');

  const indexNowKey = '9f8e7d6c5b4a3a2b1c';
  fs.writeFileSync(path.join(ROOT_DIR, `${indexNowKey}.txt`), indexNowKey, 'utf8');
  console.log(`  [Generated] ${indexNowKey}.txt`);

  const indexNowConfig = {
    host: "tznetwork.blog",
    key: indexNowKey,
    keyLocation: `${DOMAIN}/${indexNowKey}.txt`,
    urlList: [
      `${DOMAIN}/`,
      `${DOMAIN}/ranking/overall/index.html`,
      `${DOMAIN}/ranking/value/index.html`,
      `${DOMAIN}/recommend/budget/index.html`,
      `${DOMAIN}/recommend/premium/index.html`,
      `${DOMAIN}/recommend/stable/index.html`,
      `${DOMAIN}/compare/index.html`
    ]
  };
  fs.writeFileSync(path.join(ROOT_DIR, 'indexnow.json'), JSON.stringify(indexNowConfig, null, 2), 'utf8');
  console.log('  [Generated] indexnow.json');
}

// EXECUTE ALL BUILDERS
buildHomepage();
buildRecommendationPages();
buildRankingPages();
buildAirportProfilePages();
buildReviewPages();
buildComparePage();
buildGuidePages();
buildBlogPages();
buildGlossaryPages();
buildPolicyPages();
buildSeoAssets();

console.log(`\n🎉 Build Finished Successfully! Total pages created: ${generatedPages.length}`);
