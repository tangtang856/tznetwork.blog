/**
 * TZ Network Blog (tznetwork.blog)
 * Pure Native Lightweight JavaScript
 * Offline & file:// compatible, zero external dependencies
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Menu Toggle
  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('open');
    });
  }

  // 2. Comparison Tool Logic (if on compare page)
  initCompareTool();
});

// Airport Database for Comparison Tool (14 brands from jiediantuijian.shop)
var AIRPORT_DATA = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    startingPrice: 8,
    currency: "¥/月",
    monthlyPrice: 8,
    traffic: "200GB/月",
    trafficGB: 200,
    costPerGB: "¥0.04 /GB",
    lineType: "IEPL/IPLC内网专线",
    protocols: "Shadowsocks / V2ray / Trojan",
    deviceLimit: "3-5个设备",
    aiSupport: "原生解锁 ChatGPT/Claude 3.7/Sora",
    streamingSupport: "支持 Netflix 4K / Disney+ / YouTube 4K",
    advantages: "月付8元起低至0.04元/GB，全专线架构，专属券【weifeng90】",
    disadvantages: "超高性价比用户基数大，建议挑选亚太低负载节点",
    suitableFor: "新手小白入门首选、学生党与大流量视频用户",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC"
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    startingPrice: 24,
    currency: "¥/月",
    monthlyPrice: 24,
    traffic: "144GB/月",
    trafficGB: 144,
    costPerGB: "¥0.167 /GB",
    lineType: "IEPL纯专线",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "5-12个设备",
    aiSupport: "深度解锁 ChatGPT Plus / Claude 3.7 / Sora",
    streamingSupport: "全线解锁 Netflix / Disney+ / BBC / Hulu",
    advantages: "全链路IEPL纯专线，晚高峰0丢包低延迟，专属券【yxr888】",
    disadvantages: "中高端专线定位，起步价格稍高于普通中转",
    suitableFor: "跨境电商团队、外贸商务办公、AI开发重度用户",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD"
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    startingPrice: 7,
    currency: "¥/月",
    monthlyPrice: 7,
    traffic: "150GB/月",
    trafficGB: 150,
    costPerGB: "¥0.047 /GB",
    lineType: "IEPL/中转混合",
    protocols: "Shadowsocks / Trojan / Vmess",
    deviceLimit: "3-5个设备或不限",
    aiSupport: "常用节点解锁 ChatGPT / Claude",
    streamingSupport: "流畅支持 YouTube 4K / Netflix",
    advantages: "7元起月付极低门槛，配额充沛，专属券【flycat888】",
    disadvantages: "高峰期部分中转节点抗极端波动略次于千元旗舰专线",
    suitableFor: "极低预算学生党、平民大流量、稳定备用梯子",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx"
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    startingPrice: 4.9,
    currency: "¥/月",
    monthlyPrice: 4.9,
    traffic: "100GB/月",
    trafficGB: 100,
    costPerGB: "¥0.049 /GB",
    lineType: "优化骨干线路 (提供不限时套餐)",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "3-5个设备",
    aiSupport: "常用节点支持 ChatGPT / Copilot",
    streamingSupport: "支持 YouTube 1080P/4K 播放",
    advantages: "4.9元超低门槛，提供罕见不限时流量套餐，不用不扣",
    disadvantages: "单线高峰期承载能力偏大众化",
    suitableFor: "低频查资料、需要长效备用梯子防失联者",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    startingPrice: 8,
    currency: "¥/月",
    monthlyPrice: 8,
    traffic: "60GB/月",
    trafficGB: 60,
    costPerGB: "¥0.133 /GB",
    lineType: "优质优化线路",
    protocols: "Shadowsocks / Vmess",
    deviceLimit: "2-8个设备",
    aiSupport: "支持 ChatGPT / Claude / Gemini",
    streamingSupport: "支持 Netflix / YouTube 4K / Disney+",
    advantages: "月付8元起，专属优惠码【firefly】，线路干净低延迟",
    disadvantages: "基础档60GB流量偏向轻度使用",
    suitableFor: "轻度科研查阅文献、上班族日常交流、学生群体",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC"
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    startingPrice: 19,
    currency: "¥/月",
    monthlyPrice: 19,
    traffic: "100GB/月",
    trafficGB: 100,
    costPerGB: "¥0.19 /GB",
    lineType: "IPLC纯专线",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "3-10个设备",
    aiSupport: "支持 ChatGPT Plus / Claude 3.7 / Sora",
    streamingSupport: "全线解锁 Netflix / Disney+ / YouTube 4K/8K",
    advantages: "纯IPLC专线架构，晚高峰丢包率<0.3%，专属券【wuyou666】",
    disadvantages: "基础套餐100GB适合常规办公与中度影音",
    suitableFor: "20元以内预算必须使用优质专线用户、外企涉外办公",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    startingPrice: 24,
    currency: "¥/月",
    monthlyPrice: 24,
    traffic: "150GB/月",
    trafficGB: 150,
    costPerGB: "¥0.16 /GB",
    lineType: "IPLC纯专线",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "5-12个设备",
    aiSupport: "100% 解锁 ChatGPT / Claude 3.7 / Copilot",
    streamingSupport: "全区解锁 Netflix / Disney+ / YouTube 4K/8K",
    advantages: "香港节点延迟低至11ms，外服游戏联机低延迟，专属券【shanyue】",
    disadvantages: "高峰期偶尔实行配额制注册以保专线余量",
    suitableFor: "外服游戏联机加速、对晚高峰延迟极度敏感的技术极客",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3"
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    startingPrice: 20,
    currency: "¥/月",
    monthlyPrice: 20,
    traffic: "120GB/月",
    trafficGB: 120,
    costPerGB: "¥0.167 /GB",
    lineType: "纯专线节点架构",
    protocols: "VLESS / Shadowsocks / Trojan",
    deviceLimit: "4-8个设备",
    aiSupport: "支持 ChatGPT / Claude / Gemini",
    streamingSupport: "支持 Netflix / Disney+ / YouTube 4K",
    advantages: "率先支持高效VLESS协议，抗检测强，专线架构稳定",
    disadvantages: "暂无公开满减优惠券，以平价透明为主",
    suitableFor: "追求VLESS抗封锁协议、学生党与大流量日常办公",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT"
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    slug: "kuajiecloud",
    startingPrice: 20,
    currency: "¥/月",
    monthlyPrice: 20,
    traffic: "120GB/月",
    trafficGB: 120,
    costPerGB: "¥0.167 /GB",
    lineType: "全专线架构",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "5-15个设备",
    aiSupport: "支持 ChatGPT / Claude / Gemini / Sora",
    streamingSupport: "支持 Netflix / Disney+ / YouTube 4K",
    advantages: "全专线多入口冗余，支持5台并发设备，单GB仅0.167元",
    disadvantages: "节点以主流国家为主，冷门小众地区较少",
    suitableFor: "跨境电商多任务多设备办公、涉外商贸团队",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://vip02.kuajieaff.com/#/?code=CpJKZicY"
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    startingPrice: 25,
    currency: "¥/月",
    monthlyPrice: 25,
    traffic: "150GB/月",
    trafficGB: 150,
    costPerGB: "¥0.167 /GB",
    lineType: "IPLC纯专线",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "5-8个设备或不限",
    aiSupport: "支持 ChatGPT Plus / Claude 3.7 / Grok",
    streamingSupport: "全线解锁 Netflix / Disney+ / YouTube 4K/8K",
    advantages: "香港延迟低至12ms吞吐879Mbps，150GB入门配额大",
    disadvantages: "起步月付25元适合对专线品质有较高需求者",
    suitableFor: "高稳定性白领办公、4K高码率影音剧迷、外企视频会议",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://vip02.civetaff.com/#/?code=SXY8qyrG"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    startingPrice: 25,
    currency: "¥/月",
    monthlyPrice: 25,
    traffic: "125GB/月",
    trafficGB: 125,
    costPerGB: "¥0.2 /GB",
    lineType: "优化中转/专线",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "5-15个设备",
    aiSupport: "支持 ChatGPT / Claude / Copilot",
    streamingSupport: "支持 Netflix / Disney+ / YouTube 4K",
    advantages: "优化中转与专线混合调度，带宽吞吐大，多端并发强",
    disadvantages: "单GB单价处于中等水准",
    suitableFor: "大流量下载、多设备家庭分享、日常重度视频消费",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    startingPrice: 30,
    currency: "¥/月",
    monthlyPrice: 30,
    traffic: "150GB/月",
    trafficGB: 150,
    costPerGB: "¥0.2 /GB",
    lineType: "自研客户端优化专线",
    protocols: "Shadowsocks / Trojan / 自研协议",
    deviceLimit: "6-10个设备或不限",
    aiSupport: "100% 解锁 ChatGPT Plus / Claude 3.7 / Sora",
    streamingSupport: "全区解锁 Netflix / Disney+ / YouTube 4K/8K",
    advantages: "自研客户端零配置体验，实测下载吞吐高达995Mbps",
    disadvantages: "起步月付30元在14个品牌中相对最高",
    suitableFor: "追求极致自研专线与千兆满速体验的极客、高码率视频党",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy"
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    startingPrice: 20,
    currency: "¥/月",
    monthlyPrice: 20,
    traffic: "100GB/月",
    trafficGB: 100,
    costPerGB: "¥0.2 /GB",
    lineType: "优化节点架构",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "3-8个设备",
    aiSupport: "支持 ChatGPT常用节点 / Claude",
    streamingSupport: "支持 Netflix / Disney+ / YouTube 4K",
    advantages: "月付20元大众甜点价位，操作直观省心，连通率长效维持99.1%",
    disadvantages: "高峰期个别非核心节点稍有抖动",
    suitableFor: "日常办公查资料、影音轻度娱乐、稳定实用派",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr"
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    startingPrice: 20,
    currency: "¥/月",
    monthlyPrice: 20,
    traffic: "120GB/月",
    trafficGB: 120,
    costPerGB: "¥0.167 /GB",
    lineType: "中转优化线路",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "3-10个设备",
    aiSupport: "支持 ChatGPT / Claude / Gemini / Perplexity",
    streamingSupport: "支持 Netflix / Disney+ / YouTube 4K / Spotify",
    advantages: "提供专属优惠券【tt88】，香港延迟12ms吞吐848Mbps",
    disadvantages: "中转优化架构抗极端海缆阻断稍弱于纯IEPL专线",
    suitableFor: "中等流量需求的上班族、大学生与流媒体视频用户",
    status: "已实测核验",
    lastVerified: "2026-03",
    aff: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo"
  }
];

function initCompareTool() {
  var container = document.getElementById('compareToolContainer');
  if (!container) return;

  var selectedAirports = ["breezenet", "yinxingren"]; // default comparison

  var selector = document.getElementById('airportSelector');
  var addBtn = document.getElementById('addAirportBtn');
  var pillsContainer = document.getElementById('selectedAirportPills');
  var tableBody = document.getElementById('compareTableBody');
  var tableHeadRow = document.getElementById('compareHeadRow');

  function render() {
    // 1. Render pills
    if (pillsContainer) {
      pillsContainer.innerHTML = '';
      selectedAirports.forEach(function (id) {
        var ap = AIRPORT_DATA.find(function (a) { return a.id === id; });
        if (!ap) return;
        var pill = document.createElement('div');
        pill.className = 'airport-pill';
        pill.innerHTML = '<span>' + ap.name + '</span><button class="remove-btn" data-id="' + ap.id + '" title="移除">&times;</button>';
        pillsContainer.appendChild(pill);
      });

      // Bind remove events
      var removeBtns = pillsContainer.querySelectorAll('.remove-btn');
      removeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var removeId = this.getAttribute('data-id');
          if (selectedAirports.length <= 1) {
            alert('至少保留 1 个机场进行查看比较');
            return;
          }
          selectedAirports = selectedAirports.filter(function (id) { return id !== removeId; });
          render();
        });
      });
    }

    // 2. Render table
    if (tableHeadRow && tableBody) {
      // Headers
      var headHtml = '<th>对比维度</th>';
      selectedAirports.forEach(function (id) {
        var ap = AIRPORT_DATA.find(function (a) { return a.id === id; });
        headHtml += '<th>' + (ap ? ap.name : id) + '</th>';
      });
      tableHeadRow.innerHTML = headHtml;

      // Rows
      var dimensions = [
        { label: "起步价格", key: function (a) { return a.startingPrice + " " + a.currency; } },
        { label: "起步月流量", key: function (a) { return a.traffic; } },
        { label: "单 GB 成本", key: function (a) { return a.costPerGB; } },
        { label: "线路架构", key: function (a) { return a.lineType; } },
        { label: "传输协议", key: function (a) { return a.protocols; } },
        { label: "设备限制", key: function (a) { return a.deviceLimit; } },
        { label: "AI 工具解锁", key: function (a) { return a.aiSupport; } },
        { label: "流媒体 4K", key: function (a) { return a.streamingSupport; } },
        { label: "突出优势", key: function (a) { return a.advantages; } },
        { label: "潜在短板", key: function (a) { return a.disadvantages; } },
        { label: "推荐适合人群", key: function (a) { return a.suitableFor; } },
        { label: "核验状态", key: function (a) { return '<span class="badge-verified">' + a.status + ' (' + a.lastVerified + ')</span>'; } },
        {
          label: "直达与评测",
          key: function (a) {
            return '<div style="display:flex; flex-direction:column; gap:6px;">' +
                   '<a href="' + a.aff + '" target="_blank" rel="noopener nofollow" class="btn btn-primary btn-sm">直达官网</a>' +
                   '<a href="../review/' + a.slug + '/index.html" class="btn btn-outline btn-sm">独立评测</a>' +
                   '</div>';
          }
        }
      ];

      var bodyHtml = '';
      dimensions.forEach(function (dim) {
        bodyHtml += '<tr><td style="font-weight:700; background-color: var(--bg-alt); white-space:nowrap;">' + dim.label + '</td>';
        selectedAirports.forEach(function (id) {
          var ap = AIRPORT_DATA.find(function (a) { return a.id === id; });
          bodyHtml += '<td>' + (ap ? dim.key(ap) : '-') + '</td>';
        });
        bodyHtml += '</tr>';
      });
      tableBody.innerHTML = bodyHtml;
    }
  }

  if (addBtn && selector) {
    addBtn.addEventListener('click', function () {
      var val = selector.value;
      if (!val) return;
      if (selectedAirports.indexOf(val) !== -1) {
        alert('该机场已在对比列表中');
        return;
      }
      if (selectedAirports.length >= 4) {
        alert('最多同时支持 4 家机场进行横向对比，请先移除已有品牌');
        return;
      }
      selectedAirports.push(val);
      render();
    });
  }

  render();
}
